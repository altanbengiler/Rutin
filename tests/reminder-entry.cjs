const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
 try{
  for(const width of [320,412]){
   const page=await browser.newPage({viewport:{width,height:850},offline:true})
   page.setDefaultTimeout(4000)
   const errors=[]
   page.on('pageerror',error=>errors.push(error.message))
   const click=text=>page.getByText(text,{exact:true}).filter({visible:true}).first().click()
   await page.goto(pathToFileURL(process.cwd()+'/Rutin-Kisisel.html').href)
   await click('Tümünü kullan')
   await page.click('#taskCenter')
   await click('Bildirim ekle')
   await page.locator('#toolsBody strong').filter({hasText:'Dişleri fırçala'}).first().click()
   const times=page.locator('.slot-times input')
   await times.nth(0).fill('08:00')
   await times.nth(2).fill('22:00')
   await click('Hafta içi saatlerini hafta sonuna kopyala')
   await click('Hatırlatmayı kaydet')
   await page.reload()
   await page.click('#taskCenter')
   await click('Bildirim ekle')
   await page.locator('#toolsBody').getByText('Yeni alışkanlık',{exact:true}).click()
   assert(await page.isChecked('#setReminder'))
   await page.fill('#habitName','Test yürüyüşü')
   await page.click('#saveHabit')
   await page.waitForSelector('#toolsBody input[type=time]')
   assert.match(await page.textContent('#toolsTitle'),/Test yürüyüşü/)
   await page.locator('#toolsBody input[type=time]').first().fill('09:30')
   await click('Hatırlatmayı kaydet')
   await page.reload()
   assert.deepEqual(await page.evaluate(()=>{
    const slots=state.reminders['brush-am'].bySlot
    return [slots.Sabah.week,slots.Akşam.weekend,state.reminders[state.habits.at(-1).id].week]
   }),['08:00','22:00','09:30'])
   assert.deepEqual(errors,[])
   console.log(width,'OK')
   await page.close()
  }
 }finally{await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1})
