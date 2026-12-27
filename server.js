const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { promisify } = require('node:util');

const scrypt = promisify(crypto.scrypt);
const ROOT = __dirname;
const DATA_DIR = process.env.RUTIN_DATA || path.join(ROOT, 'data');
const DATA_FILE = path.join(DATA_DIR, 'users.json');
const LEGACY_FILE = path.join(DATA_DIR, 'rutin.json');
const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT || 4173);
const SESSION_MS = 1000 * 60 * 60 * 24 * 14;
const sessions = new Map();
const attempts = new Map();
const storage=require('./storage'), mail=require('./mail'), env=process.env;
if(env.RENDER_EXTERNAL_URL)env.PUBLIC_URL=env.RENDER_EXTERNAL_URL
if(env.NODE_ENV==='production' && (!storage.db || !mail.enabled || env.COOKIE_SECURE!=='true'||(env.ADMIN_PASSWORD||'').length<24||!/^https:\/\//.test(env.PUBLIC_URL||'')))throw Error('Yayın ayarları eksik');

async function pruneLogs(){
  for(const file of await fs.promises.readdir(DATA_DIR)){
    if(/^audit-\d{4}-\d{2}-\d{2}\.jsonl$/.test(file)&&Date.parse(file.slice(6,16))<Date.now()-30*86400000)await fs.promises.unlink(path.join(DATA_DIR,file))
  }
}
const BACKUP_DIR = path.join(DATA_DIR, 'backups');
const BACKUP_INTERVAL = Math.max(1, Number(process.env.BACKUP_INTERVAL_HOURS || 24));
const BACKUP_KEEP = Math.max(1, Number(process.env.BACKUP_KEEP || 14));
const MAX_RATE_KEYS = 10000;
let writeQueue = Promise.resolve();
let apiQueue = Promise.resolve();
const MIME = { '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json; charset=utf-8','.svg':'image/svg+xml' };

function send(res, status, data, headers = {}) {
  res.writeHead(status, { 'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','Permissions-Policy':'camera=(), microphone=(), geolocation=()','Content-Security-Policy':"default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; script-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'", ...headers });
  res.end(JSON.stringify(data));
}
function cookieOptions(req, maxAge = SESSION_MS) {
  const secure = process.env.COOKIE_SECURE === 'true' || !!req.socket.encrypted;
  return `Path=/; HttpOnly; SameSite=Strict; Max-Age=${Math.floor(maxAge / 1000)}${secure ? '; Secure' : ''}`;
}
function cookies(req) {
  return Object.fromEntries((req.headers.cookie || '').split(';').map(x=>x.trim()).filter(Boolean).map(x=>{const i=x.indexOf('=');return [x.slice(0,i),decodeURIComponent(x.slice(i+1))]}));
}
function cleanName(v) { return typeof v === 'string' ? v.trim().replace(/[<>\u0000-\u001f]/g,'').slice(0,32) : ''; }
function validState(s) { return s && Array.isArray(s.habits) && s.habits.length <= 300 && s.checks && typeof s.checks === 'object' && !Array.isArray(s.checks); }
async function readStore() {return storage.db?storage.load(storage.db):readLocal()}
async function readLocal() {
  try {
    const raw = JSON.parse(await fs.promises.readFile(DATA_FILE,'utf8'));
    if (raw && Array.isArray(raw.users)) return raw;
  } catch (e) { if (e.code !== 'ENOENT') throw e; }
  // Keep an older single-user file safe during the account-system upgrade.
  let legacy = null;
  try { legacy = JSON.parse(await fs.promises.readFile(LEGACY_FILE,'utf8')); }
  catch (e) { if (e.code !== 'ENOENT' && !(e instanceof SyntaxError)) throw e; }
  return { version:1, users:[], legacyState:validState(legacy)?legacy:null };
}
function writeStore(store) {
  if(storage.db)return storage.save(storage.db,store);
  writeQueue = writeQueue.catch(()=>{}).then(async()=>{
    await fs.promises.mkdir(DATA_DIR,{recursive:true});
    const tmp = DATA_FILE+'.tmp';
    await fs.promises.writeFile(tmp,JSON.stringify(store,null,2),{mode:0o600});
    await fs.promises.rename(tmp,DATA_FILE);
  });
  return writeQueue;
}
function audit(req, action, actor='anonymous', details={}) {
  const record=JSON.stringify({at:new Date().toISOString(),action,actor,ip:(req.headers['x-forwarded-for']||req.socket.remoteAddress||'unknown').toString().split(',')[0].trim().slice(0,80),details});
  writeQueue=writeQueue.catch(()=>{}).then(async()=>{await fs.promises.mkdir(DATA_DIR,{recursive:true});await fs.promises.appendFile(path.join(DATA_DIR,'audit-'+new Date().toISOString().slice(0,10)+'.jsonl'),record+'\n',{mode:0o600});});
  return writeQueue;
}
async function backupStore() {
  try {
    await fs.promises.mkdir(BACKUP_DIR,{recursive:true});await pruneLogs();
    const stamp=new Date().toISOString().replace(/[:.]/g,'-');
    const source=Buffer.from(JSON.stringify(await readStore()));
    const target=path.join(BACKUP_DIR,`users-${stamp}.json`),tmp=target+'.tmp';
    await fs.promises.writeFile(tmp,source,{mode:0o600});await fs.promises.rename(tmp,target);
    const files=(await fs.promises.readdir(BACKUP_DIR)).filter(x=>/^users-.*\.json$/.test(x)).sort();
    for(const old of files.slice(0,Math.max(0,files.length-BACKUP_KEEP)))await fs.promises.unlink(path.join(BACKUP_DIR,old));
    await audit({headers:{},socket:{}},'backup.completed','system',{file:path.basename(target)});
  } catch(error) { console.error('Yedekleme başarısız:',error.message); }
}
async function acquireApiLock() {
  let release;
  const previous=apiQueue;
  apiQueue=new Promise(resolve=>{release=resolve});
  await previous;
  return release;
}
async function readBody(req, limit = 1_000_000) {
  let raw=''; req.setEncoding('utf8');
  for await (const chunk of req) { raw += chunk; if (raw.length > limit) throw Object.assign(new Error('large'),{status:413}); }
  try { return JSON.parse(raw || '{}'); } catch { throw Object.assign(new Error('json'),{status:400}); }
}
function originAllowed(req) {
  const origin=req.headers.origin;
  if(origin&&env.PUBLIC_URL)return origin===env.PUBLIC_URL;
  if (!origin) return true;
  try { return new URL(origin).host === req.headers.host; } catch { return false; }
}
function rateLimited(req, key) {
  const id=(env.RENDER==='true'?String(req.headers['x-forwarded-for']||req.socket.remoteAddress).split(',').at(-1).trim():env.TRUST_PROXY==='true'?req.headers['x-real-ip']:req.socket.remoteAddress)+':'+key, now=Date.now(), r=attempts.get(id);
  if(attempts.size>MAX_RATE_KEYS)for(const [k,v] of attempts)if(now-v.start>15*60*1000)attempts.delete(k);
  if (!r || now-r.start>15*60*1000) { attempts.set(id,{start:now,count:1}); return false; }
  r.count++;
  return r.count>(key==='lookup'?30:5);
}
function resetRateLimit(req,key) { attempts.delete((req.socket.remoteAddress||'unknown')+':'+key); }
function createSession(req,res,record,cookieName='rutin_session') {
  const token=crypto.randomBytes(32).toString('base64url');
  sessions.set(token,{...record,expires:Date.now()+SESSION_MS});
  res.setHeader('Set-Cookie',`${cookieName}=${encodeURIComponent(token)}; ${cookieOptions(req)}`);
}
function getSession(req,cookieName='rutin_session') {
  const token=cookies(req)[cookieName], item=token&&sessions.get(token);
  if (!item || item.expires<Date.now()) { if(token)sessions.delete(token); return null; }
  item.expires=Date.now()+SESSION_MS;
  return item;
}
function publicAccount(u) { return { emailVerified:!!u.email,id:u.id, username:u.username, name:u.name, trackingCode:u.trackingCode, shareEnabled:!!u.shareEnabled, createdAt:u.createdAt }; }
function trackingCode() { return crypto.randomBytes(6).toString('hex').toUpperCase().match(/.{1,4}/g).join('-'); }
async function verifyPassword(password,salt,expected) {
  const actual=await scrypt(password,Buffer.from(salt,'hex'),64);
  return crypto.timingSafeEqual(actual,Buffer.from(expected,'hex'));
}
function dailySummary(user) {
  const state=user.state||{habits:[],checks:{}};
  const now=new Date(), dayKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  let planned=0,complete=0;
  for(let offset=29;offset>=0;offset--){
    const d=new Date(now);d.setDate(now.getDate()-offset);d.setHours(12,0,0,0);const key=dayKey(d);
    if(state.started&&key<state.started)continue;
    for(const h of state.habits){
      if(Array.isArray(h.pauses)&&h.pauses.some(p=>key>=p?.from&&key<p?.until))continue;
      if(h.activeFrom&&key<h.activeFrom)continue;if(h.activeTo&&key>h.activeTo)continue;
      const v=(h.versions||[]).filter(x=>x.from<=key).sort((a,b)=>a.from.localeCompare(b.from)).at(-1)||h;
      const dow=d.getDay();if(v.days==='weekdays'&&(dow===0||dow===6))continue;if(v.days==='weekends'&&dow!==0&&dow!==6)continue;if(v.days==='custom'&&!(v.weekdays||[]).includes(dow))continue;
      planned++;if(state.checks?.[key]?.[h.id])complete++;
    }
  }
  return { activeHabits:state.habits.filter(h=>!h.activeTo||h.activeTo>=dayKey(now)).length, planned30:planned, completed30:complete, rate30:planned?Math.round(complete/planned*100):0 };
}

const server=http.createServer(async(req,res)=>{
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('X-Frame-Options','DENY');
  const url=new URL(req.url,'http://localhost');
  if(url.pathname.startsWith('/api/') && !originAllowed(req)) return send(res,403,{error:'İstek kaynağı reddedildi.'});
  const releaseApiLock=url.pathname.startsWith('/api/')?await acquireApiLock():null;
  try {
    if(url.pathname==='/api/health'){await readStore();return send(res,200,{ok:true,email:mail.enabled,storage:storage.db?'postgres':'json'})}
    if(url.pathname.startsWith('/api/mail/')&&req.method==='POST'){
      if(!mail.enabled)return send(res,503,{error:'E-posta hizmeti yapılandırılmadı.'})
      if(rateLimited(req,url.pathname))return send(res,429,{error:'15 dakika sonra tekrar dene.'})
      const body=await readBody(req),email=mail.address(body.email),store=await readStore(),u=store.users.find(x=>x.email===email)
      if(url.pathname==='/api/mail/verify'){
        if(!u)await mail.issue('verify'+email,email)
      }else if(url.pathname==='/api/mail/forgot'){
        if(u)mail.issue('reset'+u.id,email).catch(()=>console.error('SMTP gönderilemedi'))
      }else if(url.pathname==='/api/mail/reset'){
        const password=String(body.password||'')
        if(password.length<10||password.length>128||!u||!mail.consume('reset'+u.id,body.code))return send(res,400,{error:'Kod veya yeni parola geçersiz.'})
        const salt=crypto.randomBytes(16)
        u.passwordSalt=salt.toString('hex')
        u.passwordHash=(await scrypt(password,salt,64)).toString('hex')
        await writeStore(store)
        for(const [k,v] of sessions)if(v.userId===u.id)sessions.delete(k)
        await audit(req,'password.reset',u.id)
      }else return send(res,404,{})
      return send(res,200,{ok:true})
    }
    if(url.pathname==='/api/admin/lookup'&&rateLimited(req,'lookup'))return send(res,429,{error:'Arama sınırına ulaştın.'})
    if(url.pathname==='/api/register'&&req.method==='POST'){
      if(rateLimited(req,'register'))return send(res,429,{error:'Çok fazla deneme. Bir süre sonra yeniden dene.'});
      const body=await readBody(req),username=String(body.username||'').trim().toLowerCase(),password=String(body.password||''),name=cleanName(body.name);
      if(!/^[a-z0-9_.-]{3,24}$/.test(username))return send(res,400,{error:'Kullanıcı adı 3–24 karakter olmalı; harf, sayı, nokta, tire ve alt çizgi kullanılabilir.'});
      if(password.length<10||password.length>128)return send(res,400,{error:'Parola 10–128 karakter arasında olmalı.'});
      if(name.length<2)return send(res,400,{error:'Görünen ad en az 2 karakter olmalı.'});
      if(body.shareEnabled===true)return send(res,400,{error:'Takip paylaşımını hesabı açtıktan sonra ayrıca etkinleştirebilirsin.'});
      const store=await readStore();if(store.users.some(u=>u.username===username))return send(res,409,{error:'Bu kullanıcı adı alınmış.'});
      const salt=crypto.randomBytes(16),hash=await scrypt(password,salt,64),id=crypto.randomUUID();let code;
      do{code=trackingCode()}while(store.users.some(u=>u.trackingCode===code));
      if(body.terms!==true)return send(res,400,{error:'Kullanım koşullarını kabul etmelisin.'})
      const email=mail.enabled?mail.address(body.email):null
      if(email&&(store.users.some(x=>x.email===email)||!mail.consume('verify'+email,body.code)))return send(res,400,{error:'E-posta veya doğrulama kodu geçersiz.'})
      const user={email,termsVersion:1,termsAt:new Date().toISOString(),id,username,name,passwordSalt:salt.toString('hex'),passwordHash:hash.toString('hex'),trackingCode:code,shareEnabled:false,createdAt:new Date().toISOString(),state:validState(body.state)?body.state:{habits:[],checks:{},daily:{},name}};
      user.state.daily??={};user.state.name=name;store.users.push(user);await writeStore(store);createSession(req,res,{userId:id,role:'user'});
      await audit(req,'account.register',id,{username});
      
      return send(res,201,{account:publicAccount(user)});
    }
    if(url.pathname==='/api/login'&&req.method==='POST'){
      if(rateLimited(req,'login'))return send(res,429,{error:'Çok fazla giriş denemesi. Bir süre bekleyip yeniden dene.'});
      const body=await readBody(req),username=String(body.username||'').trim().toLowerCase(),password=String(body.password||''),store=await readStore(),user=store.users.find(u=>u.username===username);
      const valid=user&&await verifyPassword(password,user.passwordSalt,user.passwordHash);
      if(!valid)return send(res,401,{error:'Kullanıcı adı veya parola hatalı.'});
      resetRateLimit(req,'login');
      createSession(req,res,{userId:user.id,role:'user'});await audit(req,'account.login',user.id);return send(res,200,{account:publicAccount(user)});
    }
    if(url.pathname==='/api/admin/login'&&req.method==='POST'){
      if(rateLimited(req,'admin'))return send(res,429,{error:'Çok fazla deneme. Bir süre bekleyip yeniden dene.'});
      const expected=process.env.ADMIN_PASSWORD;if(!expected)return send(res,503,{error:'Yönetici parolası sunucuda ayarlanmamış.'});
      if(expected.length<16)return send(res,503,{error:'Yönetici parolası en az 16 karakter olacak şekilde sunucuda ayarlanmalı.'});
      const body=await readBody(req),given=String(body.password||''),a=Buffer.from(given),b=Buffer.from(expected);
      if(a.length!==b.length||!crypto.timingSafeEqual(a,b)){await audit(req,'admin.login.failed');return send(res,401,{error:'Yönetici parolası hatalı.'})}
      resetRateLimit(req,'admin');
      createSession(req,res,{role:'admin'},'rutin_admin');await audit(req,'admin.login','admin');return send(res,200,{ok:true});
    }
    if(url.pathname==='/api/admin/session'&&req.method==='GET'){
      const session=getSession(req,'rutin_admin');return send(res,200,{authenticated:!!session&&session.role==='admin'});
    }
    if((url.pathname==='/api/logout'||url.pathname==='/api/admin/logout')&&req.method==='POST'){
      const name=url.pathname==='/api/admin/logout'?'rutin_admin':'rutin_session',token=cookies(req)[name];if(token)sessions.delete(token);if(name==='rutin_admin')await audit(req,'admin.logout','admin');
      res.setHeader('Set-Cookie',`${name}=; ${cookieOptions(req,0)}`);return send(res,200,{ok:true});
    }
    if(url.pathname==='/api/account'&&req.method==='GET'){
      const session=getSession(req);if(!session||session.role!=='user')return send(res,401,{error:'Giriş yapmalısın.'});
      const store=await readStore(),user=store.users.find(u=>u.id===session.userId);if(!user)return send(res,401,{error:'Hesap bulunamadı.'});return send(res,200,{account:publicAccount(user)});
    }
    if(url.pathname==='/api/account'&&req.method==='PATCH'){
      const session=getSession(req);if(!session||session.role!=='user')return send(res,401,{error:'Giriş yapmalısın.'});
      const body=await readBody(req),store=await readStore(),user=store.users.find(u=>u.id===session.userId);if(!user)return send(res,401,{error:'Hesap bulunamadı.'});
      if(body.email!==undefined){
        const email=mail.address(body.email)
        if(user.email||store.users.some(x=>x.email===email)||!await verifyPassword(String(body.password||''),user.passwordSalt,user.passwordHash)||!mail.consume('verify'+email,body.code))return send(res,400,{error:'Bilgiler geçersiz.'})
        user.email=email
      }
      if(body.name!==undefined){const name=cleanName(body.name);if(name.length<2)return send(res,400,{error:'Görünen ad en az 2 karakter olmalı.'});user.name=name;user.state.name=name;}
      if(body.shareEnabled!==undefined){if(typeof body.shareEnabled!=='boolean')return send(res,400,{error:'Paylaşım seçimi geçersiz.'});await audit(req,'sharing.change',user.id,{enabled:body.shareEnabled});user.shareEnabled=body.shareEnabled;user.shareChangedAt=new Date().toISOString();}
      if(body.name!==undefined||body.shareEnabled!==undefined)user.updatedAt=new Date().toISOString();
      await writeStore(store);return send(res,200,{account:publicAccount(user)});
    }
    if(url.pathname==='/api/account/tracking-code'&&req.method==='POST'){
      const session=getSession(req);if(!session||session.role!=='user')return send(res,401,{error:'Giriş yapmalısın.'});
      const store=await readStore(),user=store.users.find(u=>u.id===session.userId);if(!user)return send(res,401,{error:'Hesap bulunamadı.'});
      let code;do{code=trackingCode()}while(store.users.some(u=>u.trackingCode===code));user.trackingCode=code;user.shareChangedAt=new Date().toISOString();await writeStore(store);await audit(req,'account.tracking_code.rotate',user.id);return send(res,200,{account:publicAccount(user)});
    }
    if(url.pathname==='/api/account'&&req.method==='DELETE'){
      const session=getSession(req);if(!session||session.role!=='user')return send(res,401,{error:'Giriş yapmalısın.'});
      const body=await readBody(req),store=await readStore(),index=store.users.findIndex(u=>u.id===session.userId);if(index<0)return send(res,401,{error:'Hesap bulunamadı.'});
      const user=store.users[index];if(!await verifyPassword(String(body.password||''),user.passwordSalt,user.passwordHash))return send(res,401,{error:'Parola hatalı.'});
      store.users.splice(index,1);await writeStore(store);await audit(req,'account.delete',user.id);for(const [token,item] of sessions)if(item.userId===user.id)sessions.delete(token);
      res.setHeader('Set-Cookie',`rutin_session=; ${cookieOptions(req,0)}`);return send(res,200,{ok:true});
    }
    if(url.pathname==='/api/password'&&req.method==='POST'){
      const session=getSession(req);if(!session||session.role!=='user')return send(res,401,{error:'Giriş yapmalısın.'});
      const body=await readBody(req),store=await readStore(),user=store.users.find(u=>u.id===session.userId);if(!user)return send(res,401,{error:'Hesap bulunamadı.'});
      if(!await verifyPassword(String(body.currentPassword||''),user.passwordSalt,user.passwordHash))return send(res,401,{error:'Mevcut parola hatalı.'});
      const next=String(body.newPassword||'');if(next.length<10||next.length>128)return send(res,400,{error:'Yeni parola 10–128 karakter arasında olmalı.'});
      const salt=crypto.randomBytes(16),hash=await scrypt(next,salt,64);user.passwordSalt=salt.toString('hex');user.passwordHash=hash.toString('hex');await writeStore(store);return send(res,200,{ok:true});
    }
    if(url.pathname==='/api/state'&&(req.method==='GET'||req.method==='PUT')){
      const session=getSession(req);if(!session||session.role!=='user')return send(res,401,{error:'Giriş yapmalısın.'});
      const store=await readStore(),user=store.users.find(u=>u.id===session.userId);if(!user)return send(res,401,{error:'Hesap bulunamadı.'});
      if(req.method==='GET')return send(res,200,{state:user.state,revision:user.revision||0,owner:user.id});
      const body=await readBody(req);if(!validState(body.state))return send(res,400,{error:'Kayıt biçimi geçersiz.'});
      const expected=Number(req.headers['if-match']);
      if(body.owner!==user.id)return send(res,403,{error:"Oturum değişti. Yeniden giriş yap."});if(expected!==Number(user.revision||0))return send(res,409,{error:'Bu kayıt başka bir cihazda değiştirilmiş. Önce güncel veriyi yükleyip değişikliklerini yeniden uygula.',revision:Number(user.revision||0)});
      user.name=cleanName(body.state.name)||user.name;user.state=body.state;user.state.daily??={};user.revision=Number(user.revision||0)+1;user.updatedAt=new Date().toISOString();await writeStore(store);return send(res,200,{ok:true,revision:user.revision});
    }
    if(url.pathname==='/api/admin/lookup'&&req.method==='GET'){
      const session=getSession(req,'rutin_admin');if(!session||session.role!=='admin')return send(res,401,{error:'Yönetici girişi gerekli.'});
      const code=String(url.searchParams.get('code')||'').trim().toUpperCase(),store=await readStore(),user=store.users.find(u=>u.trackingCode===code);
      await audit(req,'admin.lookup',session.role,{codeSuffix:code.slice(-4),found:!!user,shared:!!user?.shareEnabled});
      if(!user)return send(res,404,{error:'Bu takip koduyla kullanıcı bulunamadı.'});
      if(!user.shareEnabled)return send(res,403,{error:'Kullanıcı paylaşım izni vermemiş. Kayıtları görünmüyor.'});
      return send(res,200,{user:{trackingCode:user.trackingCode,name:user.name,createdAt:user.createdAt,...dailySummary(user)}});
    }
    if(url.pathname.startsWith('/api/'))return send(res,404,{error:'API adresi bulunamadı.'});
    if(req.method!=='GET'&&req.method!=='HEAD')return send(res,405,{error:'Yöntem desteklenmiyor.'});
    let pathname;try{pathname=decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname)}catch{return send(res,400,{error:'Adres geçersiz.'});}
    const file=path.resolve(ROOT,'.'+pathname);if(file!==ROOT&&!file.startsWith(ROOT+path.sep))return send(res,403,{error:'Erişim reddedildi.'});
    const relative=path.relative(ROOT,file);if(!['index.html','sw.js','manifest.webmanifest','icon.svg','accounts.js'].includes(relative))return send(res,403,{error:'Erişim reddedildi.'});
    const stat=await fs.promises.stat(file);if(!stat.isFile())return send(res,404,{error:'Bulunamadı.'});
    res.writeHead(200,{'Content-Type':MIME[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':path.extname(file)==='.html'?'no-cache':'public, max-age=3600'});if(req.method==='HEAD')return res.end();fs.createReadStream(file).pipe(res);
  }catch(error){console.error(new Date().toISOString(),error.code||error.status||'server error');if(!res.headersSent)return send(res,error.status||500,{error:error.status===413?'İstek çok büyük.':error.status===400?'İstek biçimi geçersiz.':'Sunucu işlemi tamamlayamadı.'});res.destroy();}
  finally{if(releaseApiLock)releaseApiLock()}
});

module.exports={backupStore};
const cleanup=setInterval(()=>{const now=Date.now();for(const [token,item] of sessions)if(item.expires<now)sessions.delete(token);for(const [key,value] of attempts)if(now-value.start>15*60*1000)attempts.delete(key)},10*60*1000);cleanup.unref();
async function start(){
 if(storage.db)await storage.init(storage.db,await readLocal())
 setInterval(backupStore,BACKUP_INTERVAL*3600000).unref()
 await backupStore()
 server.listen(PORT,HOST,()=>{
  console.log(`Rutin: http://${HOST}:${PORT}`);
  console.log(`Kullanıcı verileri: ${DATA_FILE}`);
  if(!process.env.ADMIN_PASSWORD)console.warn('Yönetici ekranı kapalı: ADMIN_PASSWORD ayarlayın.');
  if(HOST!=='127.0.0.1'&&HOST!=='localhost'&&HOST!=='::1')console.warn('Genel erişime açmadan önce HTTPS, COOKIE_SECURE=true ve yönetici parolası ayarlayın.');
});

}
start().catch(e=>{console.error(e.code||'Başlatılamadı');process.exit(1)})
