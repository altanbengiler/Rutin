const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs'),crypto=require('crypto')
async function run(){
const dir=fs.mkdtempSync(require('node:path').join(require('node:os').tmpdir(),'rutin-'))
Object.assign(process.env,{RUTIN_DATA:dir,PORT:'4318',ADMIN_PASSWORD:crypto.randomUUID(),SMTP_URL:'smtp://localhost',MAIL_FROM:'test@example.org'})
let code
require('nodemailer').createTransport=()=>({sendMail:async m=>code=m.text.match(/\d{8}/)[0]})
require('./server')
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
try{
const origin='http://127.0.0.1:4318'
const page=await browser.newPage({viewport:{width:412,height:915},isMobile:true,hasTouch:true})
page.on('pageerror',e=>console.log(e.message))
page.setDefaultTimeout(3500)
await page.goto(origin)
const click=id=>page.click('#'+id)
await click('profileBtn');await click('accountOpen');await click('registerTab')
const fill=(id,value)=>page.fill('#registerForm [name='+id+']',value)
await fill('email','tester@example.org');await page.click('.sendCode:visible');await page.waitForSelector('#authMessage:not(:empty)')
await fill('code',code);await fill('name','Demo');await fill('username','tester');await fill('password','example-12345');await page.check('[name=terms]');await page.click('#registerForm [type=submit]')
await page.waitForSelector('#accountCode:visible')
console.log('mobile signup OK')
const api=async(path,data,method=data?'POST':'GET',headers={})=>{
const r=await page.request.fetch(origin+'/api/'+path,{method,data,headers});return [r.status(),await r.json()]}
const user=(await api('account'))[1].account, lookup='admin/lookup?code='+user.trackingCode
await api('admin/login',{password:process.env.ADMIN_PASSWORD})
for(const shareEnabled of [false,true,false]){
await api('account',{shareEnabled},'PATCH')
assert.equal((await api(lookup))[0],shareEnabled?200:403)}
const state=(await api('state'))[1]
for(const status of [200,409])assert.equal((await api('state',state,'PUT',{'If-Match':'0'}))[0],status)
console.log('consent + conflict OK')
await api('mail/forgot',{email:'tester@example.org'})
const data={email:'tester@example.org',code,password:'example-23456'}
assert.equal((await api('mail/reset',data))[0],200)
assert.equal((await api('mail/reset',data))[0],400)
assert.equal((await api('login',{username:'tester',password:data.password}))[0],200)
await require('./server').backupStore()
const backup=dir+'/backups/'+fs.readdirSync(dir+'/backups').sort().at(-1)
const store=JSON.parse(fs.readFileSync(backup))
assert.equal(store.users.length,1)
assert.deepEqual(store,JSON.parse(fs.readFileSync(dir+'/users.json')))
console.log('backup OK')
assert.equal((await api('account',{password:data.password},'DELETE'))[0],200)
assert.equal((await api('account'))[0],401)
console.log('reset + delete OK')
const db=new (require('@electric-sql/pglite').PGlite)(),storage=require('./storage')
await storage.init(db,store)
const a=await storage.load(db),b=await storage.load(db)
assert.deepEqual(a,store);await storage.save(db,a);await assert.rejects(storage.save(db,b))
console.log('PG migration + stale write OK')
await db.close()
}finally{await browser.close()}}
run().then(()=>process.exit(0),e=>{console.error(e.message);process.exit(1)})
