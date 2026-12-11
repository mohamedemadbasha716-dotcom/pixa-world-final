import {readFile} from 'node:fs/promises';
import {join} from 'node:path';

// Reads a private artwork file from disk. Vercel is the one production target and it
// has a filesystem; the Cloudflare assets-binding fallback went with the Cloudflare
// config. Routes still check login first.
export async function readArt(rel:string):Promise<Blob>{
  if(rel.includes('..'))throw Error('unknown_lesson');
  try{return new Blob([new Uint8Array(await readFile(join(process.cwd(),'artwork-source',rel)))])}
  catch{throw Error('unavailable')}
}
