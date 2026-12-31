# Two ways a line can be silent, and they look the same in a log

When the walk reports a take that did not play, read which of these it is before fixing anything.

1. **No take exists.** The card asks for a line, the take table has no row for it, the voice door
   falls through to `/api/tts`, and the browser refuses the returned blob. Log signature:
   `[voice] route <line>` and an `/api/tts` request. Fix: add the line as a row in the generator
   (`scripts/gen-guide-takes.mts`), never a hand-written file. Example: `listen-wrong`, `chair`, `desk`.

2. **A take exists but the browser refused to start it.** The file is on disk and in the map; the
   `play()` promise rejects because the page had no user activation yet (first paint, autoplay
   policy). Log signature: a blocked play whose `src` is a real file (`hello.mp3`), and **no**
   `/api/tts` request, no `[voice] route`. Fix: nothing to generate. The screen must offer the
   child an obvious way to start the sound.

The first screen of g1u1l1 does offer it: the card carries a large speaker button and the Leo bar
reads "ليو اسمع الكلمة دي ▶" with a visible play control. A walk should press that control like a
user would, and a blocked first play is then a walk problem, not a missing take.
