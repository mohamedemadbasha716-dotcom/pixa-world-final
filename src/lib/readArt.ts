import {readFile} from 'node:fs/promises';
import {join} from 'node:path';

// Reads a private artwork file. Node hosts (Vercel) read it from disk.
// On Cloudflare Workers there is no disk, so it is read from the Worker's static
// assets binding (copied to /_art at build time). Routes still check login first.
export async function readArt(rel:string):Promise<Blob>{
  if(rel.includes('..'))throw Error('unknown_lesson');
  try{return new Blob([new Uint8Array(await readFile(join(process.cwd(),'artwork-source',rel)))])}catch{}
  const {getCloudflareContext}=await import('@opennextjs/cloudflare');
  const ctx=await getCloudflareContext({async:true});
  const assets=(ctx.env as unknown as {ASSETS?:{fetch:(r:Request)=>Promise<Response>}}).ASSETS;
  if(!assets)throw Error('unavailable');
  const res=await assets.fetch(new Request('https://assets.local/_art/'+rel));
  if(!res.ok)throw Error('unavailable');
  return new Blob([await res.arrayBuffer()]);
}
