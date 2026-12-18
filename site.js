const endpoint='https://c--425d480f-2b7c-4875-808a-333ac7bb86e7-prod.lovable.cloud',publicKey='sb_publishable_2DgaMmO8rL7-2snC9cSTNg__gb1ICD9'
const find = selector => document.querySelector(selector)
const header = find('header'), toggle = find('header button'), menu = find('nav[aria-label=Mobile]')
function updateHeader(){
  header.className = 'fixed inset-x-0 top-0 z-50 transition-all ' + (scrollY > 12 ? 'border-b border-border bg-background/85 backdrop-blur-md' : 'bg-transparent')
}
updateHeader()
addEventListener('scroll',updateHeader)
const icon = toggle.innerHTML
function setMenu(open){
  menu.hidden = !open
  toggle.setAttribute('aria-expanded',String(open))
  toggle.setAttribute('aria-label',open?'Close menu':'Open menu')
  toggle.innerHTML = open ? '<span class="text-xl">×</span>' : icon
}
toggle.onclick = () => setMenu(menu.hidden)
menu.onclick = () => setMenu(false)
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)})
const observer = window.IntersectionObserver && new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
    entry.target.dataset.visible='true'
    observer.unobserve(entry.target)
  }
},{rootMargin:'0px 0px -8% 0px'})
document.querySelectorAll('.reveal').forEach(el=>observer?observer.observe(el):el.dataset.visible='true')
setTimeout(()=>document.querySelectorAll('[data-joined]').forEach(el=>{
  el.dataset.joined='true'
  el.className=el.className.replace(/ (?:-?translate-x-6) .+$/,' translate-x-0 translate-y-0 opacity-100 hover:-translate-y-2 hover:shadow-lift')
}),280)

const form=find('form'), submit=find('form button')
const error=document.createElement('p')
error.setAttribute('role','alert')
error.className='text-sm text-destructive sm:col-span-2'
error.hidden=true
submit.before(error)
for(const field of form.elements)if(field.name)field.required=field.name!=='message'
for(const name of ['full_name','preferred_call_time']){
  const field=form.elements[name]
  field.pattern='.*\\S.*\\S.*'
  field.maxLength=100
}
form.elements.whatsapp_number.pattern='[0-9 ]{6,20}'
form.elements.email.maxLength=255
form.elements.message.maxLength=1000
form.onsubmit=async event=>{
  event.preventDefault()
  if(submit.disabled)return
  const data=Object.fromEntries(new FormData(form))
  for(const key in data)data[key]=data[key].trim()
  data.consent=form.elements.consent.checked
  data.message=data.message||null
  submit.disabled=true
  error.hidden=true
  submit.textContent='Sending…'
  try{
    const response=await fetch(endpoint+'/rest/v1/consultation_requests',{
      method:'POST',headers:{apikey:publicKey,'Content-Type':'application/json',Prefer:'return=minimal'},
      body:JSON.stringify(data)
    })
    if(!response.ok)throw Error()
    form.hidden=true
    find('#consult [role=status]').hidden=false
  }catch{
    error.textContent='Something went wrong. Please try again or email us.'
    error.hidden=false
  }finally{
    submit.disabled=false
    submit.textContent='Book a free consultation'
  }
}
