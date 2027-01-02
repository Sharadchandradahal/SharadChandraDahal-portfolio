const J=(d,s=200)=>new Response(JSON.stringify(d),{status:s,headers:{'content-type':'application/json','cache-control':'no-store'}});
const TYPES=['image/jpeg','image/png','image/webp','image/gif','application/pdf'];
async function sign(msg,key){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(key),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 return [...new Uint8Array(await crypto.subtle.sign('HMAC',k,new TextEncoder().encode(msg)))].map(b=>b.toString(16).padStart(2,'0')).join('')}
async function authed(req,env){const [exp,sig]=(req.headers.get('authorization')||'').replace('Bearer ','').split('.');
 return !!env.ADMIN_PASSWORD&&+exp>Date.now()&&sig===await sign(exp,env.ADMIN_PASSWORD)}

export async function onRequest({request:req,env,params}){
 const [route,id]=params.path||[],m=req.method;
 if(!env.DB||!env.FILES||!env.ADMIN_PASSWORD)return J({error:'Setup incomplete: add DB, FILES and ADMIN_PASSWORD, then redeploy.'},500);
 await env.DB.prepare('CREATE TABLE IF NOT EXISTS site (id INTEGER PRIMARY KEY, data TEXT)').run();
 if(route==='login'&&m==='POST'){
  const {password}=await req.json().catch(()=>({}));
  if(password!==env.ADMIN_PASSWORD){await new Promise(r=>setTimeout(r,1500));return J({error:'Wrong password'},401)}
  const exp=String(Date.now()+8*3600e3);return J({token:exp+'.'+await sign(exp,env.ADMIN_PASSWORD)})}
 if(route==='content'&&m==='GET'){const r=await env.DB.prepare('SELECT data FROM site WHERE id=1').first();return J(r?JSON.parse(r.data):{items:[],text:{}})}
 if(route==='file'&&m==='GET'){
  const f=await env.FILES.getWithMetadata(id,'arrayBuffer');
  if(!f.value)return new Response('Not found',{status:404});
  return new Response(f.value,{headers:{'content-type':f.metadata.type,'x-content-type-options':'nosniff','cache-control':'public, max-age=31536000'}})}
 if(!await authed(req,env))return J({error:'Please log in again'},401);
 if(route==='content'&&m==='PUT'){const d=await req.text();
  try{if(!Array.isArray(JSON.parse(d).items))throw 0}catch{return J({error:'Bad data'},400)}
  await env.DB.prepare('INSERT OR REPLACE INTO site (id,data) VALUES (1,?)').bind(d).run();return J({ok:1})}
 if(route==='file'&&m==='POST'){const type=req.headers.get('content-type'),buf=await req.arrayBuffer();
  if(!TYPES.includes(type))return J({error:'Use JPG, PNG, WEBP, GIF or PDF'},400);
  if(buf.byteLength>20e6)return J({error:'File is over 20 MB'},400);
  const key=crypto.randomUUID();await env.FILES.put(key,buf,{metadata:{type}});return J({id:key,type})}
 if(route==='file'&&m==='DELETE'){await env.FILES.delete(id);return J({ok:1})}
 return J({error:'Not found'},404)}
