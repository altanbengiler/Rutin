const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH})
 try{
 const p=await b.newPage({viewport:{width:412,height:915},hasTouch:true,offline:true})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(6000)
 await p.goto(require('url').pathToFileURL(process.cwd()+'/Rutin-Kisisel.html').href)
 const click=x=>p.locator(x).first().click(),txt=x=>p.getByText(x,{exact:true}).filter({visible:true}).first().click()
 const close=()=>click('.overlay.open .close')
 await txt('Tümünü kullan')
 await click('#navSettings');await click('#security');assert.match(await p.textContent('#toolsBody'),/şifresiz/);await close()
 await click('[data-tab=stats]');await click('#compare');await txt('Karşılaştır');assert.match(await p.textContent('#toolsBody'),/Boş/);await close()
 await click('.period button');await click('.period button')
 await click('#dailyTools');await txt('Kalem notu');await click('#toolsBody canvas');await txt('Çizimi kaydet')
 await p.reload()
 assert.ok(await p.evaluate(()=>state.logs[today()].ink[0].points.length))
 await click('[data-tab=stats]');await click('#monthlyReport');await close()
 for(const lang of ['en','de','tr']){
  await click('#navSettings');await click('#design')
  await p.locator('#toolsBody select').first().selectOption(lang)
  await Promise.all([p.waitForEvent('load'),click('#toolsBody .primary')])
  assert.equal(await p.textContent('h1'),{tr:'Bugün',en:'Today',de:'Heute'}[lang])
  assert.ok(await p.evaluate(()=>state.logs[today()].ink.length))
 }
 await click('#navSettings')
 const photo=await p.evaluate(()=>document.createElement('canvas').toDataURL().split(',')[1])
 await p.setInputFiles('#photoLine input',{name:'sample.png',mimeType:'image/png',buffer:Buffer.from(photo,'base64')})
 await click('#cropSave')
 await p.waitForFunction(()=>state.photo?.startsWith('data:image/jpeg'))
 await close()
 await click('#dailyTools');await txt('Toplu işaretleme');await p.selectOption('#toolsBody select','gym');await txt('Günleri önizle');await click('#toolsBody .primary')
 assert.equal(await p.evaluate(()=>amount(findHabit('gym'))),1)
 await click('[data-id=gym] .check')
 await click('#dailyTools');await txt('Takviyeler ve stok');await txt('Kreatin · Ayarla')
 await p.locator('#toolsBody input[type=number]').fill('10');await txt('Stoku kaydet')
 await click('[data-id=creatine] .check')
 assert.equal(await p.evaluate(()=>stockLeft(findHabit('creatine'))),9)
 await click('#dailyTools');await txt('Takviyeler ve stok');await txt('Kreatin · 9 porsiyon');await txt('Kutu ve satın alma geçmişi')
 await p.locator('#toolsBody input[type=number]').nth(0).fill('12')
 await p.locator('#toolsBody input[type=number]').nth(1).fill('15')
 await txt('Kutuyu stoka ekle')
 assert.equal(await p.evaluate(()=>stockLeft(findHabit('creatine'))),21)
 await click('#dailyTools');await txt('Ölçümler ve günlük yaşam')
 await p.locator('#toolsBody input').first().fill('81.5');await txt('Ölçümleri kaydet')
 await click('#dailyTools');await txt('Antrenman defteri')
 for(const [i,v] of ['Squat','Bacak','3','10','40'].entries())await p.locator('#toolsBody input').nth(i).fill(v)
 await txt('Hareket ekle')
 await p.reload()
 assert.deepEqual(await p.evaluate(()=>[state.logs[today()].kg,state.logs[today()].training[0].kg]),[81.5,40])
 await click('[data-tab=stats]');await click('#longReport');await close()
 await click('#navSettings');await click('#design');await txt('Düzeni kaydet')
 await click('#dailyTools');await txt('İzin ve tatil');await txt('İzin ekle')
 assert.equal(await p.textContent('#total'),'1')
 await p.evaluate(()=>localStorage.clear());await p.reload();await txt('Tümünü kullan')
 await txt('Gün planı');await click('.picks input');await txt('Planı uygula')
 assert.equal(await p.textContent('#total'),'1')
 await click('.more');await txt('Unuttum');assert.match(await p.textContent('#habits'),/Unuttum/)
 await click('.more');await txt('İki haftalık deneme');await txt('Denemeyi başlat')
 console.log(await p.evaluate(()=>[1,8,15].map(i=>versionFor(state.habits[0],dateAfter(today(),i)).time)))
 await click('.more');await txt('B planı ve bağlantı');await p.fill('#toolsBody input','Kısa sürüm');await txt('Kaydet')
 await click('.more');await txt('B planı · Kısa sürüm')
 await click('[data-tab=stats]');await txt('Kayıtlar ve aksama sebepleri')
 assert.match(await p.textContent('#toolsBody'),/B planı 1/)
 await close();await click('.more');await txt('Haftalık kart oluştur')
 await Promise.all([p.waitForEvent('download'),txt('Görseli kaydet')])
 await close();await txt('7 gün');await close();await txt('Gün özeti');await txt('Günü kapat')
 await p.reload();assert.equal(await p.textContent('#total'),'1')
 const [src,dst]=await p.evaluate(()=>{
 const h=state.habits[0],src=dateAfter(today(),1),dst=dateAfter(today(),2)
 h.days='custom';h.weekdays=[parseDay(src).getDay()]
 state.plans[dst]={name:'Test',ids:[]}
 return [src,dst]
 })
 await txt('7 gün');await click('#toolsBody summary');await click('#toolsBody details button');await txt('Bu tekrarı taşı')
 await p.reload()
 assert.deepEqual(await p.evaluate(([a,b])=>[a,b].map(k=>activeToday(state.habits[0],parseDay(k))),[src,dst]),[false,true])
 await p.evaluate(()=>localStorage.clear());await p.reload()
 await click('.picks input');await txt('Seçtiklerimle başla')
 assert.equal(await p.evaluate(()=>state.habits.length),1)
 assert.deepEqual(await p.evaluate(async()=>{
 const raw=savedRaw
 const orig=Storage.prototype.setItem
 Storage.prototype.setItem=function(k,v){if(k===key)throw Error('quota');orig.call(this,k,v)}
 toggle(state.habits[0],'Sabah')
 Storage.prototype.setItem=orig
 const rollback=JSON.stringify(state)===raw
 const locked=JSON.parse(await protect('test-only-pass',pack(raw)))
 const opened=await protect('test-only-pass',locked,true)
 let refused=false
 try{await protect('wrong',locked,true)}catch{refused=true}
 const good=JSON.stringify(opened.data)===raw
 const combined=mergeBackup({...state,focusHistory:Array.from({length:500},(_,at)=>({minutes:10,at}))})
 const capacity=combined.focusHistory.length
 localStorage.setItem(key,JSON.stringify({...state,name:'second'}))
 toggle(state.habits[0],'Sabah')
 return [rollback,refused,good,capacity,JSON.stringify(state)===raw,JSON.parse(localStorage.getItem(key)).name]
 }),[true,true,true,500,true,'second'])
 await p.reload()
 await p.evaluate(()=>{state.checks['2025-11-01']={[state.habits[0].id]:true};persist()})
 const [dl]=await Promise.all([p.waitForEvent('download'),p.evaluate(()=>document.querySelector('#profileExport').click())])
 const path=await dl.path()
 await p.setInputFiles('#copyInput',path)
 await p.waitForFunction(()=>lastCopy===JSON.stringify(state))
 await p.evaluate(()=>{state.checks={};persist()})
 p.on('dialog',d=>d.accept('2'))
 await p.setInputFiles('#importFile',path)
 await txt('Mevcut kayıtları değiştir');await click('#toolsBody .primary')
 await p.waitForFunction(()=>state.checks['2025-11-01'])
 await p.reload()
 assert.equal(await p.evaluate(()=>state.checks['2025-11-01'][state.habits[0].id]),true)
 await click('.more');await txt('Hatırlatma saatleri')
 await p.locator('#toolsBody input').first().fill('09:30')
 await txt('Hatırlatmayı kaydet')
 assert.ok(await p.evaluate(()=>Object.keys(JSON.parse(buildAgenda()).alarms).length>0))
 await p.evaluate(()=>{
 const first=state.habits[0];state.started=dateAfter(today(),-3651)
 for(let i=1;i<=3651;i++)state.checks[dateAfter(today(),-i)]={[first.id]:true}
 if(!persist())throw Error('history')
 })
 await p.reload()
 assert.ok(await p.evaluate(()=>Object.keys(state.checks).length>=3651))
 await click('[data-tab=stats]');await click('#longReport');await close()
 const history=await p.evaluate(()=>savedRaw)
 await p.addInitScript(()=>{
 window.RutinAndroid={
 readState(){return localStorage.getItem('mock')||''},
 commit(old,raw){if(this.readState()!==old)return false;localStorage.setItem('mock',raw);return true},
 enabled(){return false},status(){return ''},copies(){return '[]'},updateAgenda(){}
 }
 })
 await p.reload()
 assert.ok(await p.evaluate(history=>nativeStore.readState()===history&&localStorage.getItem(key)===history,history))
 await p.evaluate(()=>{state.name='new database';persist()})
 await p.reload()
 assert.ok(await p.evaluate(history=>state.name==='new database'&&localStorage.getItem(key)===history,history))
 await p.evaluate(()=>localStorage.setItem('mock','{damaged'))
 await p.reload()
 assert.ok(await p.evaluate(()=>blocked&&!persist()&&nativeStore.readState()==='{damaged'))
 assert.deepEqual(errors,[])
 console.log('OK')
 }finally{await b.close()}
})().catch(e=>{console.log(e.message.slice(0,1150),e.stack.slice(-150));process.exitCode=1})
