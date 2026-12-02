'use client';
let ctx:AudioContext|null=null;
/** Reward coin sound on one cached AudioContext: the shared playCoinSound opens a new context per call and the browser stops the sound after a few plays. */
export function playRewardCoinSound(){
 try{
  if(!ctx)ctx=new (window.AudioContext||(window as unknown as {webkitAudioContext:typeof AudioContext}).webkitAudioContext)();
  if(ctx.state==='suspended')void ctx.resume();
  const c=ctx,t=c.currentTime;
  const mk=(f:number,d:number)=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.22,t+0.015);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d)};
  mk(988,0.12);mk(1319,0.22);
 }catch{/* audio unavailable */}
}
