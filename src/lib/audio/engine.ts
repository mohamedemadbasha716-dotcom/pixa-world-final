'use client';

/**
 * Pixa audio engine: one shared AudioContext for background music and UI sounds.
 *
 * Before this module every sound built its own AudioContext (src/lib/audio/sounds.ts,
 * selectionFeedback.ts, rewardSound.ts ...). Browsers cap how many contexts a page may
 * create and stop starting new ones once the cap is hit, so effects went quiet after a
 * handful of taps. Everything now shares one context with two buses:
 *
 *   master ─┬─ musicBus  (per-language, per-lesson loops, ducked while a voice plays)
 *           └─ sfxBus    (button tap, correct answer, wrong answer, combo, fanfare)
 *
 * One mute switch silences both buses and is remembered between visits. Music never
 * starts before the first tap (browser autoplay rules) and never plays over a voiceover:
 * Web Speech and every other <audio> element duck it automatically.
 */

const MUSIC_LEVEL = 0.2;
const MUSIC_DUCKED = 0.06;

/**
 * The English map's bed, measured against Leo's own takes rather than guessed.
 * The recorded stage lines sit at -20.1 dBFS mean and the English loop at
 * -22.9 dBFS mean, so a bus gain of 0.14 puts the bed 20 dB under the voice, and
 * 0.07 keeps a faint 26 dB under it while a line plays. Every other language
 * keeps the older levels until it is measured the same way.
 */
export const MEASURED_MUSIC = { level: 0.14, ducked: 0.07 };
const SFX_LEVEL = 0.85;
const MUTE_KEY = 'pixa-audio-muted';
const MUSIC_FADE_MS = 900;
const CLICK_DEDUPE_MS = 120;

export type SfxName = 'click' | 'correct' | 'wrong' | 'combo' | 'royal';

type AudioCtor = typeof AudioContext;

function nowMs(): number {
  return typeof performance !== 'undefined' ? performance.now() : Date.now();
}

function audioCtor(): AudioCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { AudioContext?: AudioCtor; webkitAudioContext?: AudioCtor };
  return w.AudioContext ?? w.webkitAudioContext ?? null;
}

class PixaAudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private music: HTMLAudioElement | null = null;
  private musicNode: MediaElementAudioSourceNode | null = null;
  private playingTrack: string | null = null;
  private wantedTrack: string | null = null;
  private muted = false;
  private unlocked = false;
  private speechHolds = 0;
  private musicLevel = MUSIC_LEVEL;
  private musicDucked = MUSIC_DUCKED;
  // A stage gate: music belongs to a stage that is actually open, so a lesson
  // can hold the bed until its stage is active and let go at the stage's end.
  private bedActive = true;
  private bedTimer: number | null = null;
  private lastSfxAt = 0;
  private sfxPlays = 0;
  private installed = false;
  private switchTimer: number | null = null;
  private subscribers = new Set<() => void>();
  private watchedMedia = new WeakSet<HTMLMediaElement>();
  private blocked: { el: HTMLMediaElement; at: number } | null = null;

  constructor() {
    if (typeof window === 'undefined') return;
    try {
      this.muted = window.localStorage.getItem(MUTE_KEY) === '1';
    } catch {
      /* storage may be blocked; stay unmuted */
    }
  }

  // ── state ────────────────────────────────────────────────────────────────

  subscribe(fn: () => void): () => void {
    this.subscribers.add(fn);
    return () => {
      this.subscribers.delete(fn);
    };
  }

  private emit() {
    this.subscribers.forEach((fn) => {
      try {
        fn();
      } catch {
        /* a listener must never break audio */
      }
    });
  }

  isMuted(): boolean {
    return this.muted;
  }

  isUnlocked(): boolean {
    return this.unlocked;
  }

  /** Live audio state, used by the settings panel and by signed-in checks. */
  stats() {
    const el = this.music;
    return {
      muted: this.muted,
      unlocked: this.unlocked,
      track: this.playingTrack,
      sfxPlays: this.sfxPlays,
      speechHolds: this.speechHolds,
      bed: this.bedActive,
      level: this.musicLevel,
      ducked: this.musicDucked,
      ctxState: this.ctx?.state ?? null,
      musicGain: this.musicBus ? Math.round(this.musicBus.gain.value * 1000) / 1000 : null,
      music: el
        ? {
            src: el.currentSrc || el.src,
            paused: el.paused,
            time: Math.round(el.currentTime * 10) / 10,
            loop: el.loop,
          }
        : null,
    };
  }

  currentTrack(): string | null {
    return this.playingTrack;
  }

  // ── graph ────────────────────────────────────────────────────────────────

  private ensureCtx(): AudioContext | null {
    if (this.ctx) return this.ctx;
    const Ctor = audioCtor();
    if (!Ctor) return null;
    try {
      const ctx = new Ctor();
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : 1;
      master.connect(ctx.destination);
      const musicBus = ctx.createGain();
      musicBus.gain.value = 0;
      musicBus.connect(master);
      const sfxBus = ctx.createGain();
      sfxBus.gain.value = SFX_LEVEL;
      sfxBus.connect(master);
      this.ctx = ctx;
      this.master = master;
      this.musicBus = musicBus;
      this.sfxBus = sfxBus;
      return ctx;
    } catch {
      return null;
    }
  }

  private ensureMusicElement(): HTMLAudioElement | null {
    if (this.music) return this.music;
    if (typeof window === 'undefined') return null;
    const el = new Audio();
    el.loop = true;
    el.preload = 'auto';
    el.volume = 1;
    el.dataset.pixaMusic = '1';
    this.music = el;
    const ctx = this.ensureCtx();
    if (ctx && this.musicBus) {
      try {
        this.musicNode = ctx.createMediaElementSource(el);
        this.musicNode.connect(this.musicBus);
      } catch {
        /* fall back to the element's own volume */
      }
    }
    return el;
  }

  // ── unlock ───────────────────────────────────────────────────────────────

  unlock() {
    if (typeof window === 'undefined') return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') void ctx.resume().catch(() => {});
    if (!this.unlocked) {
      try {
        const buffer = ctx.createBuffer(1, 1, 22050);
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(ctx.destination);
        source.start(0);
      } catch {
        /* iOS unlock is best effort */
      }
      this.unlocked = true;
      this.emit();
    }
    if (!this.muted && this.wantedTrack && this.bedActive) this.startWanted();
    this.replayBlocked();
  }

  /**
   * A lesson that speaks on mount (before any tap) is blocked by the browser's
   * autoplay rule and the child hears nothing. Keep the newest blocked clip and
   * play it as soon as the page gets its first real gesture.
   */
  queueBlocked(el: HTMLMediaElement) {
    if (el.dataset?.pixaMusic === '1') return;
    // The lesson guide retries its own lines on the first tap, in order; replaying
    // one clip from here would talk over the line the guide is about to speak.
    if (el.dataset?.pixaGuide === '1') return;
    this.blocked = { el, at: nowMs() };
  }

  private replayBlocked() {
    const item = this.blocked;
    this.blocked = null;
    if (!item || this.muted) return;
    if (nowMs() - item.at > 15000) return; // stale: the lesson has moved on
    try {
      item.el.currentTime = 0;
      const played = item.el.play();
      if (played) played.catch(() => {});
    } catch {
      /* nothing to replay */
    }
  }

  // ── music ────────────────────────────────────────────────────────────────

  setTrack(src: string | null) {
    if (typeof window === 'undefined') return;
    if (src === this.wantedTrack && (src === null || this.playingTrack === src)) return;
    this.wantedTrack = src;
    if (!src) {
      this.stopMusic();
      return;
    }
    if (!this.unlocked || this.muted || !this.bedActive) return; // starts on the first tap
    this.startWanted();
  }

  /**
   * Which bed this route plays, and how far under the voice it sits.
   * Pass null to go back to the shared defaults.
   */
  setMusicProfile(profile: { level: number; ducked: number } | null) {
    const level = profile ? profile.level : MUSIC_LEVEL;
    const ducked = profile ? profile.ducked : MUSIC_DUCKED;
    if (level === this.musicLevel && ducked === this.musicDucked) return;
    this.musicLevel = level;
    this.musicDucked = ducked;
    if (this.playingTrack) this.rampMusic(0.3);
    this.emit();
  }

  isBedActive(): boolean {
    return this.bedActive;
  }

  /**
   * Open or close the bed for the stage on screen. Closing fades the loop out and
   * stops it, so a stage that has ended never leaves music running under its
   * result screen; opening starts the loop from its first bar, so a stage never
   * begins in the middle of a phrase.
   */
  setBedActive(active: boolean) {
    if (typeof window === 'undefined') return;
    if (this.bedActive === active) return;
    this.bedActive = active;
    if (!active) {
      this.fadeMusicTo(0.0001, 0.6);
      if (this.bedTimer !== null) window.clearTimeout(this.bedTimer);
      this.bedTimer = window.setTimeout(() => {
        this.bedTimer = null;
        if (this.bedActive) return; // a stage reopened in the meantime
        const el = this.music;
        if (!el) return;
        el.pause();
        try {
          el.currentTime = 0;
        } catch {
          /* not seekable yet */
        }
        this.emit();
      }, 640);
      this.emit();
      return;
    }
    if (this.bedTimer !== null) {
      window.clearTimeout(this.bedTimer);
      this.bedTimer = null;
    }
    if (this.muted || !this.wantedTrack) {
      this.emit();
      return;
    }
    const el = this.ensureMusicElement();
    if (!el) return;
    if (this.playingTrack === this.wantedTrack) {
      try {
        el.currentTime = 0;
      } catch {
        /* not seekable yet */
      }
      const played = el.play();
      if (played) played.catch(() => {});
      this.rampMusic(0.5);
      this.emit();
      return;
    }
    this.startWanted();
  }

  private startWanted() {
    const src = this.wantedTrack;
    if (!src || this.muted || !this.bedActive) return;
    const el = this.ensureMusicElement();
    const ctx = this.ensureCtx();
    if (!el || !ctx || !this.musicBus) return;

    if (this.playingTrack === src) {
      if (el.paused) {
        void el.play().catch(() => {});
        this.rampMusic();
      }
      return;
    }

    if (this.switchTimer !== null) {
      window.clearTimeout(this.switchTimer);
      this.switchTimer = null;
    }

    const swap = () => {
      this.switchTimer = null;
      if (this.wantedTrack !== src || this.muted || !this.bedActive) return;
      el.src = src;
      this.playingTrack = src;
      try {
        el.currentTime = 0;
      } catch {
        /* not seekable yet */
      }
      const played = el.play();
      if (played) played.catch(() => {});
      this.rampMusic(0.4);
      this.emit();
    };

    if (!this.playingTrack) {
      swap();
      return;
    }
    // Fade the old loop out first so the change is never a click.
    this.fadeMusicTo(0.0001, 0.35);
    this.switchTimer = window.setTimeout(swap, 380);
  }

  stopMusic() {
    this.fadeMusicTo(0.0001, 0.5);
    const el = this.music;
    if (!el) return;
    window.setTimeout(() => {
      if (this.wantedTrack) return; // a new route already claimed the player
      el.pause();
      this.playingTrack = null;
      this.emit();
    }, 520);
  }

  private fadeMusicTo(value: number, seconds: number) {
    const ctx = this.ctx;
    const bus = this.musicBus;
    if (!ctx || !bus) return;
    const t = ctx.currentTime;
    bus.gain.cancelScheduledValues(t);
    bus.gain.setValueAtTime(Math.max(bus.gain.value, 0.0001), t);
    bus.gain.linearRampToValueAtTime(Math.max(value, 0.0001), t + seconds);
  }

  private rampMusic(seconds = 0.4) {
    if (!this.bedActive) return;
    this.fadeMusicTo(this.speechHolds > 0 ? this.musicDucked : this.musicLevel, seconds);
  }

  // ── ducking (voiceover, prompt audio, pronunciation clips) ───────────────

  holdSpeech() {
    this.speechHolds += 1;
    this.rampMusic();
  }

  releaseSpeech() {
    this.speechHolds = Math.max(0, this.speechHolds - 1);
    this.rampMusic();
  }

  releaseAllSpeech() {
    if (this.speechHolds === 0) return;
    this.speechHolds = 0;
    this.rampMusic();
  }

  // ── mute ─────────────────────────────────────────────────────────────────

  setMuted(next: boolean) {
    this.muted = next;
    try {
      window.localStorage.setItem(MUTE_KEY, next ? '1' : '0');
    } catch {
      /* ignore */
    }
    const ctx = this.ctx;
    if (ctx && this.master) {
      const t = ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), t);
      this.master.gain.linearRampToValueAtTime(next ? 0 : 1, t + 0.2);
    }
    if (next) {
      this.music?.pause();
    } else {
      this.unlocked = true;
      const resumed = this.ensureCtx();
      if (resumed && resumed.state === 'suspended') void resumed.resume().catch(() => {});
      if (this.wantedTrack && this.bedActive) this.startWanted();
    }
    this.emit();
  }

  toggleMuted() {
    this.setMuted(!this.muted);
  }

  // ── sound effects ────────────────────────────────────────────────────────

  playSfx(name: SfxName) {
    if (typeof window === 'undefined' || this.muted) return;
    const ctx = this.ensureCtx();
    const bus = this.sfxBus;
    if (!ctx || !bus) return;
    if (ctx.state === 'suspended') void ctx.resume().catch(() => {});
    this.lastSfxAt = nowMs();
    this.sfxPlays += 1;
    switch (name) {
      case 'click':
        this.click(ctx, bus);
        break;
      case 'correct':
        this.correct(ctx, bus);
        break;
      case 'wrong':
        this.wrong(ctx, bus);
        break;
      case 'combo':
        this.combo(ctx, bus);
        break;
      case 'royal':
        this.royal(ctx, bus);
        break;
    }
  }

  private tone(
    ctx: AudioContext,
    bus: GainNode,
    opts: {
      type?: OscillatorType;
      freq: number;
      to?: number;
      at?: number;
      dur: number;
      gain: number;
      attack?: number;
    },
  ) {
    const start = ctx.currentTime + (opts.at ?? 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = opts.type ?? 'sine';
    osc.frequency.setValueAtTime(opts.freq, start);
    if (opts.to && opts.to !== opts.freq) {
      osc.frequency.exponentialRampToValueAtTime(opts.to, start + opts.dur);
    }
    const attack = opts.attack ?? 0.008;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(opts.gain, 0.0002), start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + opts.dur);
    osc.connect(gain);
    gain.connect(bus);
    osc.start(start);
    osc.stop(start + opts.dur + 0.02);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
  }

  /** Soft woodblock tap: a short filtered noise tick plus a warm body. */
  private click(ctx: AudioContext, bus: GainNode) {
    const start = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.045);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i += 1) {
      const env = Math.pow(1 - i / len, 3);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2200;
    filter.Q.value = 1.1;
    const gain = ctx.createGain();
    gain.gain.value = 0.22;
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(bus);
    noise.start(start);
    noise.onended = () => {
      noise.disconnect();
      filter.disconnect();
      gain.disconnect();
    };
    this.tone(ctx, bus, { freq: 660, to: 520, dur: 0.09, gain: 0.09 });
  }

  /** Correct answer: a two-note bell with a soft shimmer on top. */
  private correct(ctx: AudioContext, bus: GainNode) {
    this.tone(ctx, bus, { freq: 1318.5, dur: 0.42, gain: 0.16, attack: 0.006 });
    this.tone(ctx, bus, { freq: 1975.5, dur: 0.5, gain: 0.12, at: 0.1, attack: 0.006 });
    this.tone(ctx, bus, { freq: 2637, dur: 0.3, gain: 0.05, at: 0.16, attack: 0.006 });
    this.tone(ctx, bus, { type: 'triangle', freq: 659.25, dur: 0.26, gain: 0.07 });
  }

  /** Wrong answer: a gentle low thud, never harsh for a child. */
  private wrong(ctx: AudioContext, bus: GainNode) {
    this.tone(ctx, bus, { type: 'sine', freq: 300, to: 175, dur: 0.26, gain: 0.14 });
    this.tone(ctx, bus, { type: 'triangle', freq: 150, to: 110, dur: 0.3, gain: 0.08 });
  }

  /** Combo: four rising notes. */
  private combo(ctx: AudioContext, bus: GainNode) {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      this.tone(ctx, bus, { freq, dur: 0.24, gain: 0.13, at: i * 0.075 });
    });
  }

  /** Lesson finished: a small fanfare. */
  private royal(ctx: AudioContext, bus: GainNode) {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
      this.tone(ctx, bus, { freq, dur: 0.36, gain: 0.12, at: i * 0.095 });
      this.tone(ctx, bus, { type: 'triangle', freq: freq / 2, dur: 0.3, gain: 0.06, at: i * 0.095 });
    });
  }

  // ── global wiring ────────────────────────────────────────────────────────

  install() {
    if (this.installed || typeof window === 'undefined') return;
    this.installed = true;

    const gesture = () => this.unlock();
    document.addEventListener('pointerdown', gesture, { capture: true, passive: true });
    document.addEventListener('keydown', gesture, { capture: true });
    document.addEventListener('touchstart', gesture, { capture: true, passive: true });

    document.addEventListener(
      'click',
      (event: MouseEvent) => {
        this.unlock();
        const target = event.target instanceof Element ? event.target : null;
        const control = target?.closest(
          'button, a, [role="button"], summary, label, input[type="checkbox"], input[type="radio"], input[type="submit"], select',
        );
        if (!control) return;
        if ((control as HTMLButtonElement).disabled) return;
        if (control.getAttribute('aria-disabled') === 'true') return;
        if (nowMs() - this.lastSfxAt < CLICK_DEDUPE_MS) return; // the page already voiced this tap
        this.playSfx('click');
      },
      { capture: true },
    );

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.music?.pause();
        return;
      }
      if (!this.muted && this.wantedTrack && this.music?.paused) {
        void this.music.play().catch(() => {});
        this.rampMusic();
      }
    });

    this.patchSpeechSynthesis();
    this.patchMediaPlayback();

    // QA hook: lets a signed-in check read the live audio state from the console.
    (window as unknown as { __pixaAudio?: PixaAudioEngine }).__pixaAudio = this;
  }

  /** Duck the music for the length of anything spoken through Web Speech. */
  private patchSpeechSynthesis() {
    const synth = window.speechSynthesis as (SpeechSynthesis & { __pixaPatched?: boolean }) | undefined;
    if (!synth || synth.__pixaPatched) return;
    synth.__pixaPatched = true;
    const engine = this;
    const speak = synth.speak.bind(synth);
    synth.speak = function patchedSpeak(utterance: SpeechSynthesisUtterance) {
      try {
        engine.holdSpeech();
        let done = false;
        const release = () => {
          if (done) return;
          done = true;
          engine.releaseSpeech();
        };
        utterance.addEventListener('end', release);
        utterance.addEventListener('error', release);
        const guess = Math.max(2500, (utterance.text?.length ?? 0) * 240);
        window.setTimeout(release, guess);
      } catch {
        /* ducking is cosmetic; never block speech */
      }
      speak(utterance);
    };
    const cancel = synth.cancel.bind(synth);
    synth.cancel = function patchedCancel() {
      cancel();
      engine.releaseAllSpeech();
    };
  }

  /** Duck the music while any other <audio> element (TTS clip, pronunciation) plays. */
  private patchMediaPlayback() {
    const proto = window.HTMLMediaElement?.prototype as
      | (HTMLMediaElement & { __pixaPatched?: boolean })
      | undefined;
    if (!proto || proto.__pixaPatched) return;
    proto.__pixaPatched = true;
    const engine = this;
    const play = proto.play;
    proto.play = function patchedPlay(this: HTMLMediaElement) {
      try {
        engine.watchMedia(this);
      } catch {
        /* ignore */
      }
      const result = play.call(this);
      if (result && typeof result.catch === 'function') {
        result.catch((err: DOMException) => {
          if (err?.name === 'NotAllowedError') engine.queueBlocked(this);
        });
      }
      return result;
    };
  }

  private watchMedia(el: HTMLMediaElement) {
    if (el.dataset?.pixaMusic === '1') return;
    if (this.watchedMedia.has(el)) return;
    this.watchedMedia.add(el);
    el.addEventListener('playing', () => {
      if (el.dataset.pixaDucked === '1') return;
      el.dataset.pixaDucked = '1';
      this.holdSpeech();
    });
    const release = () => {
      if (el.dataset.pixaDucked !== '1') return;
      delete el.dataset.pixaDucked;
      this.releaseSpeech();
    };
    el.addEventListener('pause', release);
    el.addEventListener('ended', release);
    el.addEventListener('emptied', release);
  }
}

export const audioEngine = new PixaAudioEngine();

/** Page code calls this on every tap target; the engine dedupes it against its own listener. */
export function playClickSound() {
  audioEngine.playSfx('click');
}

export function playCorrectSound() {
  audioEngine.playSfx('correct');
}

export function playWrongSound() {
  audioEngine.playSfx('wrong');
}

export function playCombo() {
  audioEngine.playSfx('combo');
}

export function playRoyal() {
  audioEngine.playSfx('royal');
}

/** Exposed for the settings panel and for QA. */
export function audioState() {
  return {
    muted: audioEngine.isMuted(),
    unlocked: audioEngine.isUnlocked(),
    track: audioEngine.currentTrack(),
  };
}
