import {chromium} from 'playwright';
const br=await chromium.launch();let pass=0,fail=0;const ok=(c:boolean,m:string)=>{console.log((c?'PASS ':'FAIL ')+m);c?pass++:fail++};
const session={access_token:'a.b.c',refresh_token:'r',expires_in:3600,expires_at:Math.floor(Date.now()/1000)+3600,token_type:'bearer',user:{id:'u1',aud:'authenticated',email:'x@y.z',app_metadata:{},user_metadata:{},created_at:'2020-01-01'}};
const cookie='base64-'+Buffer.from(JSON.stringify(session)).toString('base64url');
async function run(name:string,owner:(r:any)=>any,loggedIn=true){
 const ctx=await br.newContext();if(loggedIn)await ctx.addCookies([{name:'sb-localhost-auth-token',value:cookie,url:'http://localhost:3114'}]);
 const pg=await ctx.newPage();const seen:string[]=[];
 await pg.route('**/api/english-adventure/owner',owner);
 await pg.route('**/api/english-adventure/**',(r:any)=>r.request().url().includes('/owner')?r.fallback():r.fulfill({status:200,contentType:'application/json',body:'{}'}));
 await pg.route('**/english-adventure?**',(r:any)=>r.request().isNavigationRequest()?r.fulfill({status:200,contentType:'text/html',body:'<html>adventure</html>'}):r.fallback());
 await pg.goto('http://localhost:3114/english-entry');await pg.waitForTimeout(3500);
 const url=pg.url(),text=await pg.locator('body').innerText();const html=await pg.content();
 await ctx.close();return {url,text,html};
}
let r=await run('owner',x=>x.fulfill({status:200,contentType:'application/json',body:'{"owner":true}'}));
ok(r.url.includes('/english-adventure?practice=1&map=1'),'owner 200 -> owner preview (practice=1)');
r=await run('learner',x=>x.fulfill({status:403,contentType:'application/json',body:'{"owner":false}'}));
ok(r.url.endsWith('/english-adventure?map=1')&&!r.url.includes('practice'),'403 ordinary learner -> /english-adventure?map=1 (server entitlement checks there), no practice');
for(const s of [401,500,503,404]){r=await run('s'+s,x=>x.fulfill({status:s,contentType:'application/json',body:'{}'}));
 ok(r.url.endsWith('/english-entry')&&!/english-adventure|english-character-and-map/.test(r.html.replace(/<script[\s\S]*?<\/script>/g,'')),`status ${s} does not masquerade as owner or authorized learner, no old/learner link`);}
r=await run('net',x=>x.abort());ok(r.url.endsWith('/english-entry')&&!/english-character-and-map/.test(r.html.replace(/<script[\s\S]*?<\/script>/g,'')),'network failure stays on entry with retry, no old fallback');
r=await run('nologin',x=>x.fulfill({status:200,body:'{}'}),false);ok(r.url.endsWith('/english-entry')&&r.text.includes('سجّل الدخول'),'no session -> sign-in prompt');
ok(!/معاينة خاصة بلا حفظ/.test(r.text),'no misleading no-save copy for ordinary users');

{const ctx=await br.newContext();const pg=await ctx.newPage();
 await pg.goto('http://localhost:3114/english-entry');await pg.waitForTimeout(3000);
 const h=await pg.locator('a:has-text("سجّل الدخول")').first().getAttribute('href');const t=await pg.locator('body').innerText();
 ok(h==='/login?next=english-entry','logged-out entry link -> /login?next=english-entry');
 ok(!/المالك|النسخة المحلية|معاينة|بلا حفظ/.test(t),'logged-out entry copy has no owner/local/preview wording');
 await pg.goto('http://localhost:3114/english-adventure?map=1');await pg.waitForTimeout(3000);
 const h2=await pg.locator('a:has-text("دخول المنصة")').getAttribute('href');const t2=await pg.locator('body').innerText();
 ok(h2==='/login?next=english-entry','logged-out ordinary adventure login link -> next=english-entry (not preview)');
 ok(!/أدمن|معاينة|بلا حفظ/.test(t2),'ordinary logged-out adventure copy has no admin/preview wording');
 await pg.goto('http://localhost:3114/english-adventure?practice=1&map=1');await pg.waitForTimeout(3000);
 ok(await pg.locator('a:has-text("دخول المنصة")').getAttribute('href')==='/login?next=english-preview','practice keeps next=english-preview');
 await ctx.close();
 const fs=await import('node:fs');const lg=fs.readFileSync('src/app/login/page.tsx','utf8');
 ok(/next'\)==='english-entry'\)\{router\.push\('\/english-entry'\)/.test(lg),'shared login routes next=english-entry to /english-entry (source check, login is owner-owned)');}
console.log(`${pass} passed, ${fail} failed`);await br.close();process.exit(fail?1:0);
