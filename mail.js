const crypto=require('node:crypto')
const env=process.env
const smtp=env.SMTP_URL && require('nodemailer').createTransport(env.SMTP_URL,{requireTLS:true,connectionTimeout:8000,socketTimeout:15000})
const tokens=new Map()
function address(value){
  const email=String(value||'').trim().toLowerCase()
  if(email.length>254||!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email))throw Object.assign(Error(),{status:400})
  return email
}
function consume(key,code){
  const item=tokens.get(key)
  if(!item||item.until<Date.now())return false
  if(++item.tries>=5)tokens.delete(key)
  if(item.code!==code)return false
  tokens.delete(key)
  return true
}
async function issue(key,email){
  const code=crypto.randomInt(10000000,100000000).toString()
  const item={code,tries:0,until:Date.now()+600000}
  tokens.set(key,item)
  setTimeout(()=>{if(tokens.get(key)===item)tokens.delete(key)},600000).unref()
  await smtp.sendMail({from:env.MAIL_FROM,to:email,subject:key.startsWith('reset')?'Rutin parola sıfırlama':'Rutin e-posta doğrulama',text:'10 dakika geçerli tek kullanımlık kodun '+code+'. Bu işlemi sen başlatmadıysan kodu paylaşma.'})
}
module.exports={address,issue,consume,enabled:!!(smtp&&env.MAIL_FROM)}
