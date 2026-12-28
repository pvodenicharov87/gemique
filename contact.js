import {journey} from './journey.js'
const css=`<style>
.gm-contact{max-width:680px;margin:auto;padding:clamp(38px,7vw,98px) 20px;text-align:center;background:radial-gradient(ellipse at top,#30183766,transparent 58%)}
.gm-contact h1{font:400 clamp(38px,5vw,62px) Georgia,serif;margin:14px auto;color:#faf3ff;letter-spacing:.03em}
.gm-contact p{max-width:31em;color:#d0c3d6;line-height:1.6;margin:0 auto 30px}
.gm-form{margin:24px auto;text-align:start;display:grid;gap:19px;color:#e5dce9;font:16px/1.45 Georgia,serif}
.gm-form [hidden],#gm-context[hidden]{display:none!important}
.gm-form label{display:grid;gap:7px;min-width:0}
.gm-form :is(input,textarea,select){width:100%;margin:0;box-sizing:border-box;font:16px/1.4 Arial,sans-serif;color:#fff;background:#141017;border:1px solid #55425c;border-radius:4px;padding:13px;min-width:0}
.gm-form :focus-visible{outline:2px solid #cb99dd;outline-offset:3px}
.gm-form textarea{resize:vertical;min-height:135px}
.gm-form small{color:#c6b8cf;font:14px/1.5 Arial,sans-serif}
.gm-form button{cursor:pointer;min-height:50px;background:#e6d6ee;color:#24152b;border:0;border-radius:3px;font:17px Georgia;padding:14px}
.gm-form button:disabled{opacity:.6}
.gm-form [role=alert]{color:#ffbcbf}
.gm-form [role=status]{text-align:center;font-size:21px;color:#e8c9fa}
.gm-form :empty:is([role=status],[role=alert]){display:none}
.gm-form.sent>:not([role=status]){display:none}
#gm-context{display:flex;align-items:center;gap:14px;border:1px solid #544159;padding:12px;text-align:start}
#gm-context img{width:72px;height:80px;object-fit:contain}
.gm-link{display:block;width:fit-content;margin:30px auto;text-align:center;padding:14px 22px;color:#f1ddff;border:1px solid #80678b;text-decoration:none;font:17px Georgia}
.gm-link:hover{background:#2b1d32}footer a{color:#dac2e8;display:inline-block;padding:12px}
header nav{flex-wrap:wrap;justify-content:center}
</style>`
const form=(bg,atelier)=> {
 const l=(en,local)=>bg?local:en
 return `<form class="gm-form" action="/contact" method="post" enctype="multipart/form-data">
 <label>${l('Your name','Име')}<input name="name" autocomplete="name" required maxlength="100"></label>
 <label>${l('Email address','Имейл')}<input type="email" name="email" autocomplete="email" required maxlength="254"></label>
 <label>${l('Postal address (optional)','Адрес (по желание)')}<input name="address" autocomplete="street-address" maxlength="300"></label>
 <label>${l('Phone (optional)','Телефон (по желание)')}<input type="tel" name="phone" autocomplete="tel" maxlength="40"></label>
 ${atelier?'<input type="hidden" name="subject" value="atelier">':`<label>${l('Subject','Тема')}<select name="subject"><option value="general">${l('General enquiry','Общо запитване')}</option><option value="piece">${l('A specific creation','Конкретно бижу')}</option><option value="purchase">${l('Availability and purchase','Наличност и покупка')}</option><option value="bespoke">${l('A bespoke creation','Бижу по поръчка')}</option><option value="delivery">${l('Jewellery shipping and maintenance','Доставка и грижа за бижуто')}</option></select></label>
 <label>${l('Message','Съобщение')}<textarea name="message" rows="5" required maxlength="4000"></textarea></label>
 <label>${l('Photos (optional)','Снимки (по желание)')}<input type="file" name="photo" multiple accept="image/jpeg,image/png,image/webp"><small>${l('Up to 4 photos, 12 MB total.','До 4 снимки, общо до 12 MB.')} JPEG · PNG · WebP</small></label>`}
 <input type="hidden" name="piece"><input type="hidden" name="language">
 <input hidden name="company_url" autocomplete="off" tabindex="-1">
 <small>${l('We keep your details for 90 days to respond to your enquiry. Sending a request does not place an order.','Пазим данните ви 90 дни, за да отговорим на запитването. Изпращането му не създава поръчка.')}</small>
 <button type="submit">${l('Send enquiry','Изпрати запитване')} ↗</button>
 <div role="alert"></div><div role="status" tabindex="-1"></div>
 <template class="ok">${l('Thank you. We received your enquiry and will reply by email.','Благодарим ви! Получихме запитването и ще ви отговорим по имейл.')}</template>
 <template class="fail">${l('We could not save your enquiry. Check your details and try again.','Не успяхме да запазим запитването. Проверете данните и опитайте отново.')}</template>
 <template class="limit">${l('Please wait a few minutes before trying again.','Моля, изчакайте няколко минути и опитайте отново.')}</template>
 <template class="size">${l('Use up to 4 JPEG, PNG or WebP photos, 12 MB total.','Изберете до 4 снимки във формат JPEG, PNG или WebP, общо до 12 MB.')}</template>
 </form>`
}
const client=`<script>
document.addEventListener('submit',async e=>{
 const f=e.target
 if(!f.matches('.gm-form'))return
 e.preventDefault()
 const btn=f.querySelector('button'),err=f.querySelector('[role=alert]'),ok=f.querySelector('[role=status]')
 if(btn.disabled)return
 const msg=k=>f.querySelector('.'+k).content.textContent
 const data=new FormData(f)
 data.set('language',document.documentElement.lang.split('-x-')[0])
 data.set('piece',document.querySelector('#gm-context')?.dataset.id||new URLSearchParams(location.search).get('id')||'')
 const selected=data.getAll('photo').filter(file=>file.size)
 if(!selected.length)data.delete('photo')
 if(selected.length>4||selected.reduce((sum,file)=>sum+file.size,0)>12582912){err.textContent=msg('size');return}
 if(f.atelierData){
  const payload=f.atelierData()
  data.set('message',payload.text)
  data.set('preferences',JSON.stringify(payload.preferences))
  if(payload.files.length>4||payload.files.reduce((n,v)=>n+v.size,0)>12582912){err.textContent=msg('size');return}
  for(const file of payload.files)data.append('photo',file)
 }
 err.textContent='';btn.disabled=true
 const back=document.querySelector('#atelier-back')
 if(back)back.disabled=true
 try{
  const res=await fetch('/contact',{method:'POST',body:data,headers:{Accept:'application/json'}})
  const result=res.ok?await res.json():null; if(!result?.saved){err.textContent=msg(res.status===413?'size':res.status===429?'limit':'fail');return}
  f.classList.add('sent');ok.textContent=msg('ok')+(result.reference?' · '+result.reference:'');ok.focus()
 }catch{err.textContent=msg('fail')}
 finally{if(!f.classList.contains('sent')){btn.disabled=false;if(back)back.disabled=false}}
})
</script>`
export function prepare(source,path,bg,contact){
 const l=(en,local)=>bg?local:en
 const href=bg?'/bg/contact':'/contact'
 const link=(text,cl='gm-link')=>'<a class="'+cl+'" href="'+href+'">'+text+'</a>'
 source=source.replace('</nav>',link(l('CONTACT','КОНТАКТИ'),'gm-nav')+'</nav>').replace('</head>',css+'</head>')
 if(contact){
  const title=l('Contact','Контакти'),intro=l('Tell us which piece caught your eye or share your idea for a creation by Galline.','Разкажете ни кое бижу ви впечатли или споделете идея за ново творение на Galline.')
  source=source.replace(/<title>.*?<\/title>/,'<title>'+title+' | GEMIQUE</title>').replace(/<meta name="description"[^>]*>/,'<meta name="description" content="'+intro+'">')
  .replace(/<main>[\s\S]*?<\/main>/,()=>'<main class="gm-contact"><div class="eyebrow">✧ GEMIQUE ✧</div><h1>'+title+'</h1><p>'+intro+'</p><div id="gm-context" hidden></div>'+form(bg,false)+'</main>'+client)
 }else{
  source=source.replace('<footer>', '<div style="text-align:center">'+link(l('Contact us','Свържете се с нас'))+'</div><footer>')
  if(path.includes('/atelier')){
   source=source.replace(' (local preview)','').replace(' (локален преглед)','').replace(/<p class="atelier-note">.*?<\/p>/,'<p class="atelier-note">'+l('Each creation is unique. Up to 4 photos (JPEG, PNG or WebP), 12 MB total.','Всяко творение е уникално. До 4 снимки (JPEG, PNG или WebP), общо до 12 MB.')+'</p>')
   .replace('</main>',()=>'</main><template id="gm-atelier">'+form(bg,true)+'</template>'+client)
   .replace('function render(){','function render(){next.hidden=step===5;next.style.display=step===5?"none":"";')
   .replace("field(L.name,'name');field(L.email,'email');field(L.phone,'phone')",`const form=q('#gm-atelier').content.firstElementChild.cloneNode(true);c.append(form);for(const k of ['name','email','phone','address']){form.elements[k].value=A[k]||'';form.elements[k].oninput=e=>A[k]=e.target.value}form.atelierData=()=>({files,preferences:{type:A.type,mode:A.mode,colors:A.colors,stones:A.stones,size:A.size,notes:A.notes},text:Array.from(dl.children).slice(0,-1).map((d,i)=>i===1?preferenceText():d.firstChild.textContent+': '+d.lastChild.textContent).join('\\n\\n')})`)
   .replace(/if\(step===5\)\{if\(!A.name[\s\S]*?return\}step\+\+;/,'if(step===5)return;step++;')
   source=journey(source)
  }
 }
 return source.replace(/<footer>[^<]*<\/footer>/,'<footer>GEMIQUE · V0.39</footer>')
}


