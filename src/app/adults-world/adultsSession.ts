'use client';
import {supabase} from '@/lib/supabase';

/** Exchanges the Supabase session for the Adults World API cookie. Safe to
 * call on every page mount; refreshes the 1h cookie. */
export async function adultsBootstrap():Promise<boolean>{
 try{
  const {data}=await supabase.auth.getSession();
  const token=data.session?.access_token;
  if(!token)return false;
  const r=await fetch('/api/adults-world/bootstrap',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:'{}',cache:'no-store'});
  return r.ok;
 }catch{return false}
}
