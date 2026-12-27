const {chromium}=require('playwright')
const {execFileSync}=require('node:child_process')
const path=require('node:path')
const assert=require('node:assert/strict')
const previous=process.argv[2]||'4.9'
const tools=path.join(process.env.ANDROID_HOME,'build-tools','35.0.0')
function inspect(apk){
 const cert=execFileSync(path.join(tools,'apksigner'),['verify','--print-certs',apk],{encoding:'utf8'})
 const info=execFileSync(path.join(tools,'aapt'),['dump','badging',apk],{encoding:'utf8'})
 return {hash:cert.match(/certificate SHA-256 digest: ([a-f0-9]+)/)[1],id:info.match(/package: name='([^']+)'/)[1],code:Number(info.match(/versionCode='(\d+)'/)[1])}
}
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH})
 try{
  for(const name of ['Rutin-Test.apk','Rutin-Android.apk']){
   const oldPath=path.join('surumler',previous,name)
   const old=inspect(oldPath),current=inspect(name)
   assert.equal(current.hash,old.hash)
   assert.equal(current.id,old.id)
   assert.ok(current.code>old.code)
   const html=apk=>execFileSync('unzip',['-p',apk,'assets/Rutin-Kisisel.html'],{encoding:'utf8',maxBuffer:8000000})
   assert.equal(html(name),require('node:fs').readFileSync('Rutin-Kisisel.html','utf8'))
   const p=await b.newPage({viewport:{width:412,height:915}})
   let body=html(oldPath)
   await p.route('**/*',route=>route.fulfill({contentType:'text/html',body}))
   await p.goto('https://rutin.invalid/')
   const saved=await p.evaluate(()=>{
    closeSheet()
    state.name='Private Test Marker'
    state.daily[today()]={note:'Private Note Marker'}
    toggle(findHabit('brush-am'),'Akşam')
    return savedRaw
   })
   body=html(name)
   await p.reload()
   assert.equal(await p.evaluate(()=>JSON.stringify(state)),saved)
   await p.locator('#navSettings').click()
   await p.locator('#aboutRutin').click()
   await p.getByText('Sorun raporu hazırla',{exact:true}).click()
   await p.locator('#toolsBody input').evaluateAll(inputs=>inputs.forEach(input=>{if(!input.checked)input.click()}))
   const report=await p.textContent('#toolsBody pre')
   assert.doesNotMatch(report,/Marker|brush-am|Akşam/)
   assert.deepEqual(Object.keys(JSON.parse(report)),['app','errors','notifications','storage'])
   console.log(name,old.code,'->',current.code,'verified')
   await p.close()
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,320));process.exitCode=1})
