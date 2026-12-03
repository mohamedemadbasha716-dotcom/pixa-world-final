// Cloudflare Workers Builds only (WORKERS_CI=1): expose private artwork to the Worker's
// assets binding under /_art. Not run on Vercel, so Vercel never serves these files publicly.
import {cpSync,mkdirSync,existsSync} from 'node:fs';
if(process.env.WORKERS_CI==='1'||process.env.CF_ART==='1'){
  mkdirSync('public/_art',{recursive:true});
  for(const d of ['fr','it','ru','zh','ja','tr','identity']){if(existsSync('artwork-source/'+d))cpSync('artwork-source/'+d,'public/_art/'+d,{recursive:true});}
  console.log('cf-art: copied private artwork to public/_art');
}
