import {createClient} from '@supabase/supabase-js';

// Early-warning egress counter (plan 48165905). Fire-and-forget: failures are
// swallowed so audio serving never depends on the tracker. Uses the public
// publishable key - pixa_usage_track is increment-only and reads nothing.
export function trackAudioBytes(bytes:number):void{
 try{
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if(!url||!key||!Number.isFinite(bytes)||bytes<=0)return;
  const client=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
  void Promise.resolve(client.rpc('pixa_usage_track',{p_bytes:bytes})).then(()=>{}).catch(()=>{});
 }catch{/* never break audio for metrics */}
}
