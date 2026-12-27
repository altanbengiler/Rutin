const terms='<details><summary>Kullanım koşulları ve gizlilik</summary><p>Rutin kişisel takip içindir. Yalnız kendi verilerini gir ve kodunu güvendiğin kişilerle paylaş. Hesapsız kayıtlar bu tarayıcıda kalır. Hesap açınca bu cihazdaki rutinler, işaretler, notlar ve ruh hâli sunucuya aktarılır. Ad ve kullanıcı adı hesabını tanımlar. E-posta doğrulama ve kurtarma için posta sağlayıcısına iletilir.</p><p>İsteğe bağlı paylaşımı Profil’den kapatabilirsin. Yönetici paneli notlarını ve ruh hâlini göstermez. Profil’den yedek indirip hesabını silebilirsin. Silme aktif sunucu kaydını kaldırır. Son 14 yedekte kopyalar kalabilir. Güvenlik için işlem zamanı, IP ve hesap kimliği 30 gün kaydedilir. Diğer cihazların yerel verilerini ayrıca temizle.</p></details>'
profileSheet.insertAdjacentHTML('beforeend',terms)
const form=$('#registerForm'),msg=$('#authMessage')
form.querySelector('button').insertAdjacentHTML('beforebegin',terms+'<label><input type="checkbox" name="terms" required> Koşulları kabul ediyorum. Bu cihazdaki kayıtlarımın hesabıma aktarılmasını istiyorum.</label>')
const fields='<label>E-posta<input type="email" name="email" required autocomplete="email"></label><button type="button" class="sendCode save">Kod gönder</button><label>8 haneli kod<input name="code" inputmode="numeric" pattern="[0-9]{8}" required autocomplete="one-time-code"></label>'
function configure(f,action,label){
  f.insertAdjacentHTML('afterbegin',fields)
  f.querySelector('.sendCode').onclick=async()=>{
    if(!f.elements.email.reportValidity())return
    try{await api('/api/mail/'+action,'POST',{email:f.elements.email.value});label.textContent='Adres uygunsa kod gönderildi. 10 dakika içinde gir.'}catch(e){label.textContent=e.message}
  }
}
async function setupMail(){
  if(location.protocol==='file:'){ $('#accountOpen').onclick=()=>toast('Hesaplar için Rutin’i sunucu adresinden aç.');return }
  if(!(await api('/api/health')).email){msg.textContent='Bu sunucuda e-posta kurtarma kapalı.';return}
  configure(form,'verify',msg)
  for(const reset of [true,false]){
    const box=document.createElement('details')
    box.innerHTML='<summary>'+(reset?'Parolamı unuttum':'Kurtarma e-postası ekle')+'</summary><form class="auth-form"><label>'+(reset?'Yeni parola':'Mevcut parola')+'<input type="password" name="password" required minlength="10" maxlength="128"></label><button class="save">Kaydet</button><p role="status"></p></form>'
    ;(reset?accountOverlay.querySelector('.sheet'):accountPanel).append(box)
    const f=box.querySelector('form'),label=f.querySelector('p')
    configure(f,reset?'forgot':'verify',label)
    if(!reset)box.id='attachEmail'
    f.onsubmit=async e=>{
      e.preventDefault()
      try{
        const r=await api(reset?'/api/mail/reset':'/api/account',reset?'POST':'PATCH',Object.fromEntries(new FormData(f)))
        f.reset();box.open=false
        if(!reset){currentAccount=r.account;renderProfile()}
        toast(reset?'Yeni parolanla giriş yapabilirsin':'E-posta doğrulandı')
      }catch(err){label.textContent=err.message}
    }
  }
  renderProfile()
}
const previousPanel=renderAccountPanel
renderAccountPanel=function(){
  previousPanel()
  if($('#attachEmail'))$('#attachEmail').hidden=!currentAccount||currentAccount.emailVerified
  if(currentAccount)$('#accountStatus').textContent=currentAccount.username+' · '+(localChanged?'Eşitleme bekliyor':'Eşitlendi')
}
let revision=0, generation=0
function cacheState(){
  try{
    if(currentAccount)localStorage.setItem(key+currentAccount.id,JSON.stringify({state,revision,dirty:localChanged}))
    else localStorage.setItem(key,JSON.stringify(state))
  }catch{toast('Cihazda kayıt alanı dolu')}
}
function save(){
  localChanged=true
  cacheState()
  const owner=currentAccount?.id
  if(!owner)return
  const serial=++generation
  serverQueue=serverQueue.then(async()=>{
    if(serial!==generation||currentAccount?.id!==owner)return
    const response=await fetch('/api/state',{method:'PUT',headers:{'Content-Type':'application/json','If-Match':String(revision)},body:JSON.stringify({state,owner})})
    const data=await response.json()
    if(response.status===409){
      const remote=await api('/api/state')
      if(remote.owner!==owner||serial!==generation)return
      const choice=prompt('Başka cihazda değişiklik var. 1 = Sunucudaki kayıtları yükle. 2 = Bu cihazdaki kayıtlarla değiştir. İptal = İki kopyayı da koru, profilinden yedek al.')
      if(choice==='1'){revision=remote.revision;state=remote.state;localChanged=false;render()}
      else if(choice==='2'){revision=remote.revision;save()}
    }else if(!response.ok)throw Error(data.error)
    else{revision=data.revision;if(serial===generation)localChanged=false}
    cacheState();renderAccountPanel()
  }).catch(e=>{toast(e.message||'Eşitleme bekliyor');renderAccountPanel()})
}
async function acceptAccount(account,isNew){
  const remote=await api('/api/state')
  if(remote.owner!==account.id)throw Error('Oturum değişti')
  const pending=JSON.parse(localStorage.getItem(key+account.id)||'null')
  currentAccount=account
  state=pending?.dirty?pending.state:remote.state
  revision=pending?.dirty?pending.revision:remote.revision
  localChanged=!!pending?.dirty
  if(isNew)localStorage.removeItem(key)
  form.reset();accountOverlay.classList.remove('open')
  if(localChanged)save();else cacheState()
  render();renderProfile()
}
async function initializeAccounts(){
  if(location.protocol==='file:')return
  try{await acceptAccount((await api('/api/account')).account,false)}catch(e){if(e.status!==401)toast('Hesaba ulaşılamadı')}
  try{adminAuthenticated=(await api('/api/admin/session')).authenticated}catch{}
  renderProfile()
}
render();renderProfile();setupMail().catch(()=>toast('E-posta hizmetine ulaşılamadı'));initializeAccounts()
window.addEventListener('online',()=>currentAccount&&localChanged?save():initializeAccounts())
