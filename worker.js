import {activity,totals} from './events.js'
import {loadSizes,variant,dimensions,saveSizes,optimiser} from './sizes.js'
import {icon} from './icon.js'
import {T as necklace,S as setId} from './atelier-copy.js'
import {belongs} from './salon.js'
import {signature} from './signature.js'
import {preserve,companions} from './atelier-copy.js'
import {photoLabel,imageURL} from './discovery.js'
import {core,prefix} from './seo.js'
import {salon,validCategory,kind} from './salon.js'
import {prepare} from './contact.js'
import {receive,inbox} from './inbox.js'
import {page,products,finish,overrideFields,overrides} from './locale.js'
const enc=new TextEncoder();const html=(body,status=200,headers={})=>new Response('<!doctype html><html lang="bg"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>GEMIQUE · Администрация</title><style>body{background:#100d13;color:#e5dce9;font:16px Georgia,serif;margin:0;padding:32px 18px}main{max-width:760px;margin:6vh auto}h1{letter-spacing:.13em;color:#e2dce6}small,p{color:#c3a9dc}form,section{border:1px solid #55435d;padding:24px;margin:20px 0}label{display:block;margin:16px 0}input,select,textarea{display:block;width:100%;box-sizing:border-box;padding:12px;background:#19121f;color:white;border:1px solid #705781;margin-top:8px}textarea{min-height:110px}button:disabled{opacity:.45}button,a{color:#e5dce9}button{background:#392644;border:1px solid #a68bb8;padding:12px 20px;cursor:pointer}article{border-bottom:1px solid #55435d;padding:16px 0}</style><main><small>GEMIQUE · АДМИНИСТРАЦИЯ</small>'+body+'</main></html>',{status,headers:{'Content-Type':'text/html;charset=UTF-8','Cache-Control':'no-store','X-Robots-Tag':'noindex,nofollow',...headers}});async function sign(value,key){const k=await crypto.subtle.importKey('raw',enc.encode(key),{name:'HMAC',hash:'SHA-256'},false,['sign']);return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',k,enc.encode(value))),b=>b.toString(16).padStart(2,'0')).join('')}function eq(a,b){if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0}const login=(msg='')=>html('<h1>GEMIQUE</h1><p>Вход за администратор</p><form method="post" action="/admin/login"><label>Потребителско име<input name="username" autocomplete="username" required></label><label>Парола<input type="password" name="password" autocomplete="current-password" required></label><button>Вход</button><p>'+msg+'</p></form><section><a href="/admin/enquiries"><h2>Запитвания от клиенти ↗</h2></a><p>Контакти · Бижута · Частно ателие</p><a href="/admin/stats">Статистика ↗</a></section><a href="/">Към сайта</a>');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const adminLabels={
  "Necklace": "Колие",
  "Bracelet": "Гривна",
  "Earrings": "Обеци",
  "Ring": "Пръстен",
  "Brooch": "Брошка",
  "Pendant": "Висулка",
  "Jewellery set": "Комплект",
  "Other": "Друг вид",
  "Portfolio": "Портфолио",
  "Available": "Налично",
  "Reserved": "Резервирано",
  "Sold": "Продадено",
  "Onyx": "Оникс",
  "Amethyst": "Аметист",
  "Rose quartz": "Розов кварц",
  "Tourmaline": "Турмалин",
  "Fluorite": "Флуорит",
  "Agate": "Ахат",
  "Labradorite": "Лабрадорит",
  "Garnet": "Гранат",
  "Moonstone": "Лунен камък",
  "Turquoise": "Тюркоаз",
  "Aquamarine": "Аквамарин",
  "Citrine": "Цитрин",
  "Pearl": "Перла",
  "Jade": "Нефрит",
  "Swarovski crystal": "Кристал Swarovski",
  "Silver 925": "Сребро 925",
  "Gold": "Злато",
  "Gold-plated silver": "Позлатено сребро",
  "Miyuki": "Miyuki",
  "TOHO": "TOHO",
  "Jewellery cord": "Шнур за бижута",
  "Crystal": "Кристал",
  "Stainless steel": "Неръждаема стомана",
  "Handwoven beadwork": "Ръчно плетене с мъниста",
  "Fine beadwork": "Фина изработка с мъниста",
  "Complex decorative weave": "Сложна декоративна плетка",
  "Stringing": "Нанизване",
  "Wire wrapping": "Увиване с тел",
  "Chain": "Верижка",
  "Mixed technique": "Смесена техника",
  "Handcrafted": "Ръчна изработка"
}
const bgLabel=v=>Object.hasOwn(adminLabels,v)?adminLabels[v]:v
const types=['Necklace','Bracelet','Earrings','Ring','Brooch','Pendant','Jewellery set','Other'],statuses=['Portfolio','Available','Reserved','Sold'];
const fields=[['name','Име на бижуто'],['stones','Камъни'],['materials','Материали'],['technique','Техника'],['price','Цена в евро'],['description','Описание на английски']];
const nav='<p><a href="/admin">Начало</a> · <a href="/admin/creations">Моите творения</a> · <a href="/admin/add">Добавяне на творение</a> · <a href="/admin/enquiries">Запитвания от клиенти</a> · <a href="/admin/stats">Статистика</a></p>';
const options={stones:['Onyx','Amethyst','Rose quartz','Tourmaline','Fluorite','Agate','Labradorite','Garnet','Moonstone','Turquoise','Aquamarine','Citrine','Pearl','Jade','Swarovski crystal'],materials:['Silver 925','Gold','Gold-plated silver','Miyuki','TOHO','Jewellery cord','Crystal','Stainless steel'],technique:['Handwoven beadwork','Fine beadwork','Complex decorative weave','Stringing','Wire wrapping','Chain','Mixed technique','Handcrafted']};function picker(k,l,value){const selected=String(value||'').split(' · ');return '<fieldset><legend>'+l+'</legend>'+options[k].map(v=>'<label style="display:inline-flex;align-items:center;margin:5px 12px 5px 0;gap:6px"><input style="width:auto;margin:0" type="checkbox" name="'+k+'_choice" value="'+esc(v)+'"'+(selected.includes(v)?' checked':'')+'>'+esc(bgLabel(v))+'</label>').join('')+'<label>Друго (въведете ръчно)<input name="'+k+'" value="'+esc(selected.filter(v=>!options[k].includes(v)).join(' · '))+'"></label></fieldset>'}const warning='<p>Няма връзка с хранилището. Можете да разгледате формуляра, но записването е изключено.</p>';
const responsive=`<style id="gemique-mobile">
.collection-list{max-width:1080px}
.collection-list .collection-entry{grid-template-columns:minmax(0,55%) minmax(0,1fr);gap:clamp(16px,3vw,40px);padding:26px 0}
.collection-list .collection-entry>img{display:block;width:100%;height:auto;max-height:70svh;aspect-ratio:auto;object-fit:contain;border:0}
.collection-entry>div,.piece{overflow-wrap:anywhere;min-width:0}
.piece{max-width:1040px;margin:32px auto;padding:0 24px}
.piece dl{max-width:580px;margin:20px auto;text-align:left}
.piece dl div{display:grid;grid-template-columns:38% 1fr;gap:12px;padding:10px 0;border-bottom:1px solid #ffffff20}
.piece dd{margin:0}.piece dt{color:#c3a9dc}
#slides{align-items:flex-start;overflow-y:hidden}
#slides>img{display:block;height:auto;max-height:76vh;max-height:76svh;object-fit:contain}
@media(max-width:760px){
.section.inner.collection{padding:36px 14px}
.collection-list .collection-entry{grid-template-columns:minmax(0,1fr);gap:14px;padding:20px 0}
.collection-entry>div:empty{display:none}
.collection-list .collection-entry dl{font-size:14px}
.collection-list .collection-entry h2{font-size:24px;margin-top:0}
.piece{padding:0 14px;margin:22px auto}
.piece #slides{margin:0 -14px}
.piece #thumbs img{width:54px!important;height:54px!important}
.piece .turn{position:static;width:44px;height:44px;margin:10px 6px 0}
}
</style>`
function gallery(x,bg,img,T,lang){
 if(!x.photos.length)return ''
 const count=x.photos.length
 return `<div style="position:relative;margin:24px 0">
 <div id="slides" style="display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none">${x.photos.map((_,i)=>`<img style="flex:0 0 100%;min-width:0;width:100%;object-fit:contain;scroll-snap-align:start" src="${img(x,i)}"${dimensions(x,i,img(x,i))} alt="${esc(photoLabel(x,lang,i))}" ${i?'loading="lazy"':'fetchpriority="high"'}>`).join('')}</div>
 ${count>1?`<style>.turn{position:absolute;top:45%;background:#160f1ece;color:white;border:1px solid #80678b;border-radius:50%;width:42px;height:42px;font-size:26px;cursor:pointer}#thumbs{display:flex;gap:9px;overflow:auto;margin-top:12px}#thumbs button{padding:2px;background:none;border:1px solid transparent;cursor:pointer}#thumbs button[aria-current=true]{border-color:#c591ee}</style>
 <button class="turn" style="left:4px" aria-label="${bg?'Предишна':T('Previous')}" onclick="showPic(-1)">‹</button><button class="turn" style="right:4px" aria-label="${bg?'Следваща':T('Next')}" onclick="showPic(1)">›</button>
 <div id="thumbs">${x.photos.map((_,i)=>`<button aria-current="${i===0}" onclick="showPic(0,${i})"><img style="width:68px;height:68px;object-fit:contain" src="${img(x,i)}"${dimensions(x,i,img(x,i),true)} alt="${esc(photoLabel(x,lang,i))}"></button>`).join('')}</div>
 <script>
 const track=document.getElementById('slides'),tiles=document.getElementById('thumbs').children;
 function currentPic(){return Math.round(track.scrollLeft/track.clientWidth)}
 function showPic(d,i=(currentPic()+d+tiles.length)%tiles.length){track.scrollTo({left:i*track.clientWidth,behavior:'smooth'})}
 function adapt(){
 const index=currentPic(),photo=track.children[index]
 if(!photo||!photo.naturalWidth)return
 track.style.height=photo.getBoundingClientRect().height+'px'
 Array.from(tiles).forEach((t,i)=>t.setAttribute('aria-current',String(i===index)))
 }
 track.onscroll=adapt;track.addEventListener('load',adapt,true);window.addEventListener('resize',adapt);adapt()
 </script>`:''}</div>`
}
function inventory(items,saved){
 const url=x=>'/'+(x.status==='Available'?'available':'creations')+'?piece='+encodeURIComponent(x.id)+'&amp;v='+x.updated
 const row=x=>`<article style="display:flex;gap:16px;flex-wrap:wrap;align-items:center">
 ${(x.count||x.photos?.length)?`<img width="100" height="110" style="object-fit:contain" src="/admin/photo?id=${x.id}&i=0&v=${x.updated}">`:'<small>Без снимка</small>'}
 <div style="flex:1;min-width:180px;overflow-wrap:anywhere"><h3>${esc(x.name||bgLabel(x.type)||'GEMIQUE')}</h3>
 <p>${esc(bgLabel(x.status))} ${x.price?' · €'+esc(x.price):''} · ${x.count??x.photos?.length??0} снимки</p>
 <a href="/admin/edit?id=${x.id}">Редактирай</a> · <a href="${url(x)}">Виж в сайта ↗</a></div>
 <form style="border:0;padding:0;margin:0" method="post" action="/admin/delete" onsubmit="return confirm('Да се изтрият ли това творение и снимките му от сайта?')"><input type="hidden" name="id" value="${x.id}"><button>Изтрий</button></form></article>`
 const hit=items.find(x=>x.id===saved)
 return html(nav+'<h1>Моите творения</h1>'+optimiser(items,saved)+(hit?`<p>Запазено · ${esc(hit.name)} · ${hit.count??hit.photos.length} снимки · <a href="${url(hit)}">Виж в сайта ↗</a></p>`:'')+
 ['Налични бижута','Нашите творения'].map((title,i)=>{
 const list=items.filter(x=>(x.status==='Available')===(i===0))
 return `<section id="${i?'portfolio':'available'}"><h2>${title} (${list.length})</h2>`+[...types,''].map(type=>{
 const group=list.filter(x=>(x.type||'')===type)
 return `<details ${group.length?'open':''}><summary style="cursor:pointer;padding:12px 0;color:#d4b8ea">${bgLabel(type)||'Без категория'} (${group.length})</summary>${group.map(row).join('')}</details>`
 }).join('')+'</section>'
 }).join(''))
}
const photoScript=String.raw`(function previews(){
 const el=id=>document.getElementById(id),main=el('mainPhoto'),more=el('extraPhotos'),form=main.form,save=el('publish'),note=el('photoNote')
 const original=Array.from(el('stored').querySelectorAll('img'),(im,i)=>({src:im.src,old:i}))
 const pics=[...original]
 let busy=false
 function lock(value){
 busy=value
 for(const button of form.querySelectorAll('button'))button.disabled=value
 main.disabled=value;more.disabled=value||pics.length>=8
 save.disabled=value||form.dataset.ready!=='true'
 }
 function render(){
 el('primary').replaceChildren();el('extras').replaceChildren()
 pics.forEach((pic,i)=>{
 const box=document.createElement('div'),image=new Image()
 image.src=pic.src;image.alt=i?'Допълнителна снимка '+i:'Основна снимка'
 box.append(image)
 function action(title,fn){
 const b=document.createElement('button');b.type='button';b.textContent=title;b.onclick=()=>{fn();render()};box.append(b)
 }
 if(i)action('Задай като основна',()=>pics.unshift(...pics.splice(i,1)))
 action('Премахни',()=>{pics.splice(i,1);if(pic.file)URL.revokeObjectURL(pic.src)})
 el(i?'extras':'primary').append(box)
 })
 note.textContent=pics.length?pics.length+' / 8 снимки · Основната снимка е първа.':'Все още няма снимки. Първата снимка става основна.'
 el('mainLabel').textContent=pics.length?'Смени основната снимка':'Добави основна снимка'
 lock(false)
 }
 async function prepare(file){
 if(!file.size)throw Error()
 if(file.size<=2097152&&['image/jpeg','image/webp','image/png'].includes(file.type)){
 const im=new Image();im.src=URL.createObjectURL(file)
 try{await im.decode();return file}finally{URL.revokeObjectURL(im.src)}
 }
 const bitmap=await createImageBitmap(file)
 try{
 for(const size of [2400,1800,1280]){
 const canvas=document.createElement('canvas'),scale=Math.min(1,size/Math.max(bitmap.width,bitmap.height))
 canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale))
 canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height)
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/webp',.93))
 if(blob&&blob.size<=2097152)return new File([blob],'photo.webp',{type:blob.type})
 }
 throw Error()
 }finally{bitmap.close()}
 }
 for(const input of [main,more])input.onchange=async()=>{
 const batch=Array.from(input.files);input.value=''
 if(!batch.length||busy)return
 if(input===more&&batch.length+pics.length>8)return alert('До 8 снимки, включително основната.')
 lock(true);note.textContent='Подготовка на снимките…'
 try{
 for(const source of batch){
 const file=await prepare(source),pic={file,src:URL.createObjectURL(file)}
 if(input===main){if(pics[0]?.file)URL.revokeObjectURL(pics[0].src);pics[0]=pic}
 else pics.push(pic)
 }
 }catch{alert('Снимката не може да се отвори. Изберете JPEG, PNG или WebP. Проверете снимките преди запазване.')}
 finally{render()}
 }
 form.onsubmit=async e=>{
 e.preventDefault()
 if(busy||(!pics.length&&!confirm('Да се публикува ли без снимка?')))return
 const data=new FormData(form);data.delete('mainUpload');data.delete('extraUploads')
 data.set('expected',String(pics.length))
 original.forEach((pic,i)=>{if(!pics.includes(pic))data.append('remove',String(i))})
 let n=0
 for(const pic of pics){
 if(pic.file)data.append('photos',pic.file,pic.file.name)
 data.append('sequence',pic.file?'new'+n++:'old'+pic.old)
 }
 lock(true);save.textContent='Публикуване…'
 try{
 const res=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'}})
 const reply=await res.json()
 if(!res.ok||reply.count!==pics.length||!reply.location)throw Error()
 location.assign(reply.location)
 }catch{lock(false);save.textContent='Запази и публикувай';alert('Записът не е потвърден. Изборът ви е запазен във формуляра. Проверете „Моите творения“ в нов раздел, преди да опитате отново.')}
 }
 window.onpageshow=()=>{render();save.textContent='Запази и публикувай'}
 render()
})()`
function editor(x={},ready=false,category='Portfolio'){
 const select=(key,label,values,current)=>`<label>${label}<select name="${key}">${values.map(v=>`<option value="${esc(v)}" ${current===v?'selected':''}>${esc(bgLabel(v)||'—')}</option>`).join('')}</select></label>`
 return html(nav+`<h1>${x.id?'Редактиране на творение':'Добавяне на творение'}</h1>${ready?'':warning}
 <style>#preview,.existing{display:flex;flex-wrap:wrap;gap:16px}input[type=radio],input[type=checkbox]{display:inline;width:auto}fieldset{margin:12px 0;min-width:0;border:1px solid #55435d}</style>
 <form data-ready="${ready}" method="post" action="/admin/save" enctype="multipart/form-data">
 <input type="hidden" name="id" value="${esc(x.id)}">
 <fieldset><legend>Публикуване в</legend>
 <label><input type="radio" name="destination" value="portfolio" ${(x.status||category)!=='Available'?'checked':''}> Нашите творения · Портфолио</label>
 <div class="portfolioOnly">${select('status','Статус в портфолиото',['Portfolio','Reserved','Sold'],x.status||'Portfolio')}</div>
 <label><input type="radio" name="destination" value="available" ${(x.status||category)==='Available'?'checked':''}> Налични бижута · За продажба</label>
 <div class="saleOnly"><label>Цена в евро (по избор)<input type="number" min="0" step="0.01" name="price" value="${esc(x.price)}"></label><small>Бутон „Купи“ · Онлайн плащанията предстоят</small></div>
 </fieldset><style>fieldset:has([value="portfolio"]:checked) .saleOnly,fieldset:has([value="available"]:checked) .portfolioOnly{display:none}label:has(input[type=radio]:checked){color:#ebc4ff;font-weight:bold}</style>
 <label>Име на бижуто<input name="name" value="${esc(x.name)}"></label>
 ${select('type','Вид бижу', ['',...types],x.type)}
 ${fields.slice(1,4).map(([k,l])=>picker(k,l,x[k])).join('')}
 <label>Описание на английски<textarea name="description">${esc(x.description)}</textarea></label>
 ${overrideFields(x,esc)}
 <p>Качете снимката веднъж за телефон и компютър. Тя ще се вижда цялата. За телефон препоръчваме вертикален формат 4:5.</p><fieldset><legend>1 · Основна снимка</legend>
<style>label:has(input[type=file]){cursor:pointer;display:block;padding:14px;border:1px solid #967ba9;background:#30243c}label:has(input[type=file]:focus-visible){outline:2px solid white}</style><style>#primary img,#extras img{display:block;width:100%;height:145px;object-fit:contain;margin:8px 0}#primary img{height:auto;max-height:70svh}
@media(max-width:760px){body{padding:14px 10px}main{margin:18px auto}form,section{padding:12px}fieldset{padding:10px}input,textarea,select,button{font-size:16px;min-height:44px}input[type=checkbox],input[type=radio]{min-height:0}#publish{display:block;width:100%;padding:16px;font-weight:bold}#extras{grid-template-columns:repeat(2,minmax(0,1fr))}}#extras{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:10px}#extras button,#primary button{padding:9px;margin:3px}input:disabled{opacity:.55}summary{font-size:18px}</style>
<div id="stored" hidden>${(x.photos||[]).map((_,i)=>`<img src="/admin/photo?id=${x.id}&i=${i}&v=${x.updated}">`).join("")}</div>
<div id="primary"></div><label><span id="mainLabel">Добави основна снимка</span><input style="opacity:0;position:absolute;width:1px;height:1px" id="mainPhoto" name="mainUpload" type="file" accept="image/jpeg,image/png,image/webp"></label></fieldset>
<fieldset><legend>2 · Допълнителни снимки</legend><div id="extras"></div><label>Добави още снимки<input style="opacity:0;position:absolute;width:1px;height:1px" id="extraPhotos" name="extraUploads" type="file" multiple accept="image/jpeg,image/png,image/webp"></label></fieldset>
<p id="photoNote" role="status"></p><button id="publish" ${ready?'':'disabled'}>Запази и публикувай</button></form><script>${photoScript}</script>`)
}
async function photoResponse(db,photo,versioned){
 if(!photo)return new Response('Not found',{status:404})
 const bytes=photo.key?await db.get(photo.key,'arrayBuffer'):Uint8Array.from(atob(photo.data),c=>c.charCodeAt(0))
 return new Response(bytes,{status:bytes?200:404,headers:{'Content-Type':photo.type,'Cache-Control':bytes&&versioned?'public,max-age=31536000,immutable':'no-store','X-Content-Type-Options':'nosniff'}})
}
function inspired(x,bg,T,lang){
 const labels=[['Necklace','Колие'],['Bracelet','Гривна'],['Earrings','Обеци'],['Ring','Пръстен'],['Brooch','Брошка'],['Pendant','Висулка'],['Jewellery set','Комплект'],['Other','Друг вид'],['Onyx','Оникс'],['Moonstone','Лунен камък'],['Amethyst','Аметист'],['Rose quartz','Розов кварц'],['Aquamarine','Аквамарин'],['Malachite','Малахит'],['Garnet','Гранат'],['Citrine','Цитрин'],['Labradorite','Лабрадорит'],['Tourmaline','Турмалин'],['Fluorite','Флуорит'],['Ruby','Рубин']]
 const translate=v=>labels.find(pair=>pair.some(t=>t.toLowerCase()===v.trim().toLowerCase()))?.[bg?1:0]||v
 const type=translate(x.type||''),stone=(x.stones||'').split(' · ').filter(Boolean).map(translate).join(' · ')
 const q=new URLSearchParams({inspiration:x.name||type||'GEMIQUE',id:x.id,type:bg?type:x.originalType||type,stone:bg?stone:x.originalStones||stone,materials:[stone,x.materials].filter(Boolean).join(' · '),technique:x.technique||''})
 return `<div style="text-align:center;margin:32px auto"><a id="inspired-link" style="display:inline-block;padding:16px 22px;color:#eddef8;border:1px solid #967ba9;text-decoration:none" href="${bg?'/bg':''}/atelier?${esc(q.toString())}">${bg?'Поръчайте творение, вдъхновено от това бижу':T('Request a creation inspired by this piece')} ↗</a><small style="display:block;margin:14px;color:#c3a9dc">${esc(signature[lang]?.line||T('Every new creation remains unique.'))}</small></div>`
}
// Pre-launch records and their images stay private under the original creation: keys.
async function boutique(req,env,u){
 const match=u.pathname.match(/^\/(nl|fr|de|bg|en)(?=\/|$)/)
 const route=u.pathname.slice(match?.[0].length||0).replace(/\.html$/,'').replace(/^\/index$/,'/')||'/'
 const oldPiece=route==='/creations'&&u.searchParams.get('piece')===necklace
 const redirectHost=u.hostname==='www.gemique.be'||(u.hostname==='gemique.be'&&u.protocol==='http:')
 if(redirectHost||oldPiece){
  if(redirectHost){u.host='gemique.be';u.protocol='https:'}
  if(oldPiece)u.searchParams.set('piece',setId)
  return Response.redirect(u.href,['GET','HEAD'].includes(req.method)?301:308)
 }
 if(u.pathname.startsWith('/activity/'))return activity(req,u)
 if(u.pathname==='/favicon.ico')return icon()
 if(req.method==='HEAD'&&/^\/(?:artist|philosophy|privacy|contact|available|creations|atelier)?$/.test(route)){
  const r=await boutique(new Request(req.url,{headers:req.headers}),env,u)
  return new Response(null,{status:r.status,headers:r.headers})
 }
 if(req.method==='GET'&&/^\/(?:artist|philosophy|privacy|contact|available|creations|atelier)?$/.test(route)){
  const requested=u.searchParams.get('lang')
  const lang=match?.[1]||(core.includes(requested)?requested:'en')
  const target=prefix(lang)+route
  if(target!==u.pathname||core.includes(requested)){
   u.pathname=target
   if(core.includes(requested))u.searchParams.delete('lang')
   return Response.redirect(u.href,301)
  }
  if(['nl','fr','de'].includes(lang)){
   u.pathname=route
   req=new Request(u.href,req)
   u.searchParams.set('lang',lang)
  }
 }
 const db=env.GEMIQUE_DATA,path=u.pathname,bg=path.startsWith('/bg/'),available=path.includes('/available')
 if(path==='/robots.txt')return new Response('User-agent: *\nDisallow: /admin\nAllow: /\nSitemap: https://gemique.be/sitemap.xml\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}})
 if(path==='/sitemap.xml'){
  const pictures=new Map()
  const paths=['/','/philosophy','/creations','/atelier','/artist','/contact']
  let cursor
  if(db)do{
   const batch=await db.list({prefix:'catalog:creation:',cursor})
   for(const k of batch.keys){
    const id=k.name.slice('catalog:creation:'.length)
    if(!/^[a-f0-9-]{36}$/i.test(id))continue
    const x=k.metadata||await db.get(k.name,'json')
    if(!x||id===necklace)continue
    const route=x.status==='Available'?'/available':'/creations'
    if(!paths.includes(route))paths.push(route)
    if(route==='/creations'){
     const group=route+'?category='+kind(x)
     if(!paths.includes(group))paths.push(group)
    }
    if(id===setId&&route==='/creations'&&!paths.includes('/creations?category=necklace'))paths.push('/creations?category=necklace')
    const detail=route+'?piece='+id
    paths.push(detail)
    pictures.set(detail,Array.from({length:Math.min(8,x.count||x.photos?.length||0)},(_,i)=>'<image:image><image:loc>'+esc(imageURL(x,i))+'</image:loc></image:image>').join(''))
   }
   cursor=batch.list_complete?null:batch.cursor
  }while(cursor)
  const setPath='/creations?piece='+setId
  if(pictures.has(setPath)){
   const old=await db.get('catalog:creation:'+necklace,'json')
   if(old?.photos&&old.status!=='Available')pictures.set(setPath,pictures.get(setPath)+old.photos.map((_,i)=>'<image:image><image:loc>'+esc(imageURL(old,i))+'</image:loc></image:image>').join(''))
  }
  const urls=core.map(prefix).flatMap(prefix=>paths.map(p=>'<url><loc>https://gemique.be'+prefix+p+'</loc>'+(pictures.get(p)||'')+'</url>')).join('\n')
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls+'\n</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'no-store'}})
 }
 if(path==='/jewel-photo'){
 const x=await db?.get('catalog:creation:'+u.searchParams.get('id'),'json')
 if(x&&String(x.updated)===u.searchParams.get('v')&&u.searchParams.has('w')){
  const small=await variant(db,x,Number(u.searchParams.get('i')),Number(u.searchParams.get('w')))
  if(small)return small
 }
 return photoResponse(db,x?.photos?.[Number(u.searchParams.get('i'))],!!x?.updated&&String(x.updated)===u.searchParams.get('v'))
 }
 const contact=path==='/contact'||path==='/bg/contact'
 if(contact&&req.method==='POST')return receive(req,env,sign)
 const res=await env.ASSETS.fetch((contact||route==='/privacy')?new Request(u.origin+(bg?'/bg':'')+'/artist',{method:req.method}):req)
 if(res.status!==200||req.method!=='GET'||!/^\/(bg\/)?((index|privacy|contact|philosophy|artist|atelier|available|creations)(\.html)?\/?)?$/.test(path))return res
 const state=await page(prepare(await res.text(),path,bg,contact),env,u)
 if(route==='/'&&db){
  let cursor
  try{
   do{
    const batch=await db.list({prefix:'catalog:creation:',cursor})
    for(const k of batch.keys){
     if(!k.name.endsWith(necklace)&&(k.metadata||await db.get(k.name,'json'))?.status==='Available'){state.stock=true;break}
    }
    cursor=batch.list_complete?null:batch.cursor
   }while(cursor&&!state.stock)
   state.stock??=false
  }catch{console.warn('Availability unavailable')}
 }
 const {lang,t}=state,T=v=>esc(t(v))
 if(contact&&db){
  const piece=u.searchParams.get('piece')||''
  const x=/^[a-f0-9-]{36}$/.test(piece)?await db.get('catalog:creation:'+piece,'json'):null
  if(x){
   const context='<div id="gm-context" data-id="'+piece+'">'+(x.photos?.length?'<img src="/jewel-photo?id='+piece+'&amp;i=0&amp;v='+x.updated+'" alt="">':'')+'<strong>'+esc(x.name||x.type||'GEMIQUE')+'</strong></div>'
   state.source=state.source.replace('<div id="gm-context" hidden></div>',()=>context).replace('value="'+(x.status==='Available'?'purchase':'piece')+'"',m=>m+' selected')
  }
 }
 let machine=!core.includes(lang)
 if(!db||!/^\/(bg\/)?(available|creations)(\.html)?\/?$/.test(path))return finish(state.source,state,u,res,machine)
 const category=available?'':validCategory(u.searchParams.get('category'))
 const id=u.searchParams.get('piece'),items=[]
 let cursor
 do{
 const page=id?{keys:[{name:'catalog:creation:'+id}],list_complete:true}:await db.list({prefix:'catalog:creation:',cursor})
 for(const k of page.keys){
 const x=k.metadata||await db.get(k.name,'json')
 if(x&&x.id!==necklace&&(x.status==='Available')===available)items.push(x)
 }
 cursor=page.list_complete?undefined:page.cursor
 }while(cursor)
 
 try{
  if(available||id)await products(items,lang,env,!!id)
  if(items.some(x=>x.machine||x.machineTerms))machine=true
 }catch{if(id&&items[0])items[0].untranslated=true}
 const img=(x,i)=>esc(imageURL(x,i).replace('https://gemique.be',''))
 function info(x){
 const labels=bg?['Вид','Камъни','Материали','Техника']:['Type','Gemstones','Materials','Technique'].map(T)
 const status=bg?['','Налично','Резервирано','Продадено'][statuses.indexOf(x.status)]:(x.status==='Portfolio'?'':t(x.status))
 return `<div><h2>${esc(x.name||x.type||'GEMIQUE')}</h2><dl>${[x.type,x.stones,x.materials,x.technique].map((v,i)=>v?`<div><dt>${labels[i]}</dt><dd>${esc(v)}</dd></div>`:'').join('')}</dl><p>${esc(status)} ${available&&x.price?'€'+esc(x.price):''}${id&&available?' · 1/1':''}</p></div>`
 }
 let body=state.source.replace(/<footer>[^<]*<\/footer>/,'<footer>GEMIQUE · V0.45</footer>')
 if(id){
 body=body.replace(/<div style="text-align:center"><a class="gm-link"[^<]*<\/a><\/div><footer>/,'<footer>')
 const x=items[0]
 if(!x)return new Response('Not found',{status:404})
 if(id===setId&&!available){
  const old=await db.get('catalog:creation:'+necklace,'json')
  if(old?.photos&&old.status!=='Available')x.photos=[...(x.photos||[]),...old.photos.map((_,position)=>({source:old,position}))]
 }
 await Promise.all([loadSizes(db,x),loadSizes(db,x.photos?.find(p=>p.source)?.source)])
 state.piece=x
 if(!available&&companions[x.id]){
  state.related=(await Promise.all(companions[x.id].map(key=>db.get('catalog:creation:'+key,'json').catch(()=>null)))).filter(y=>y?.name&&y.status!=='Available')
 }
 if(x.name)body=body.replace(/<title>[^<]*<\/title>/,()=>'<title>'+esc(x.name)+' | GEMIQUE</title>')
 const detail=`<main><section class="piece"><a href="${path}${category?'?category='+category:''}">← ${bg?'Назад':T('Back')}</a>
 ${gallery(x,bg,img,T,lang)}
 ${info(x).replace('<h2>','<h1 style="font-size:clamp(30px,4vw,48px)">').replace('</h2>','</h1>')}<p lang="${x.untranslated?'en':x.machine?lang+'-x-mtfrom-en':lang}" style="white-space:pre-wrap">${esc(x.description)}</p><a class="gm-link" href="${bg?'/bg':''}/contact?piece=${x.id}">${available?(bg?'Запитване за покупка':T('Enquire about purchasing this piece')):(bg?'Попитайте за това бижу':T('Ask about this creation'))} ↗</a>${available?"":inspired(x,bg,T,lang)}</section></main>`
 body=body.replace(/<main>[\s\S]*?<\/main>/,()=>detail)
 }else if(!available){
 if(category&&category!=='all'&&!items.some(x=>belongs(x,category)))return new Response('Not found',{status:404})
 body=await salon(body,items,category,img,esc,T,bg,path,db)
 }else{
 state.empty=!items.length
 const cards=items.sort((a,b)=>b.updated-a.updated).map((x,index)=>`<a class="collection-entry" data-type="${(x.originalType||x.type)==='Jewellery set'?'set':esc((x.originalType||x.type||'').toLowerCase()||'other')}" href="?piece=${x.id}">${(x.count||x.photos?.length)?`<img loading="${index===0?'eager':'lazy'}" src="${img(x,0)}" alt="${esc(photoLabel(x,lang,0))}">`:'<div></div>'}${info(x)}</a>`).join('')
 body=body.replace(/<div class=["']?collection-list["']?>/,m=>m+cards)
 if(items.length)body=body.replace('class="collection-empty"','class="collection-empty" hidden')
 else body=body.replace(/<div class="collection-filters"[^]*?<\/div>/,'')
 }
 body=body.replace('</head>',responsive+'</head>')
 return finish(body,state,u,res,machine)
}
async function manage(req,env,u){const db=env.GEMIQUE_DATA,p=u.pathname,id=u.searchParams.get('id');if(p==='/admin/stats')return totals(db,html,nav,esc);if(p==='/admin/sizes')return saveSizes(req,db,id);if(p==='/admin/enquiries')return inbox(db,u,html,esc,nav);if(p==='/admin/add'&&!['portfolio','available'].includes(u.searchParams.get('category')))return html(nav+'<h1>Добавяне на творение</h1><p>Къде да се публикува бижуто?</p><section><a style="display:block" href="/admin/add?category=portfolio"><h2>Нашите творения ↗</h2><p>Портфолио без видима цена и бутон „Купи“</p></a></section><section><a style="display:block" href="/admin/add?category=available"><h2>Налични бижута ↗</h2><p>За продажба · Цена в евро · Бутон „Купи“ (онлайн плащанията предстоят)</p></a></section>')
 if(p==='/admin/add')return editor({},!!db,u.searchParams.get('category')==='available'?'Available':'Portfolio');if(!db)return html(nav+'<h1>Управление на творенията</h1>'+warning);if(p==='/admin/edit'){const x=await db.get('catalog:creation:'+id,'json');return x?editor(x,true):html('Не е намерено',404)}if(p==='/admin/photo'){const x=await db.get('catalog:creation:'+id,'json'),photo=x?.photos?.[Number(u.searchParams.get('i'))];return photoResponse(db,photo,false)}if(p==='/admin/save'&&req.method==='POST'){const f=await req.formData(),oldId=String(f.get('id')||''),old=oldId?await db.get('catalog:creation:'+oldId,'json'):null;if(oldId&&!old)return html('Не е намерено',404);const x={id:old?.id||crypto.randomUUID()};for(const [k] of fields)x[k]=String(f.get(k)||'').trim();for(const k of ['stones','materials','technique'])x[k]=[...f.getAll(k+'_choice'),x[k]].filter(Boolean).join(' · ');x.type=String(f.get('type')||'');x.status=f.get('destination')==='available'?'Available':String(f.get('status')||'Portfolio')
 if((x.type&&!types.includes(x.type))||!statuses.includes(x.status)||(x.price&&(!Number.isFinite(+x.price)||+x.price<0)))return html(nav+'Невалиден избор или цена',400)
 try{x.translations=overrides(f,old)}catch{return html(nav+"Невалиден или повтарящ се езиков код",400)}
 preserve(old)
 const photos=(old?.photos||[]).map((photo,i)=>({photo,ref:'old'+i})).filter((_,i)=>!f.getAll('remove').includes(String(i)))
 const primary=f.get('mainUpload')
 const incoming=[primary,...f.getAll('extraUploads')].filter(file=>file?.size)
 if(primary?.size&&photos.length)photos.shift()
 const files=[...incoming,...f.getAll('photos').filter(file=>file.size)]
 if(incoming.length&&files.some(file=>file.size>8388608))return html(nav+'Използвайте снимки до 8 МБ всяка.',400)
 if(f.has('expected')&&Number(f.get('expected'))!==files.length+photos.length)return html(nav+'Качването не завърши. Нищо не е записано. Върнете се и изберете снимките отново.',400)
 if(files.length+photos.length>8||files.some(file=>!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>(incoming.length?8388608:2097152)))return html(nav+'Проверете формата, броя и размера на снимките.',400)
 for(const [i,file] of files.entries()){
 const key='image:'+crypto.randomUUID()
 const bytes=await file.arrayBuffer()
 if(!bytes.byteLength) return html('Празен файл',400)
 await db.put(key,bytes)
 if((await db.get(key,'arrayBuffer'))?.byteLength!==bytes.byteLength)throw Error('Неуспешно качване на снимка')
 photos.push({ref:'new'+i,photo:{key,type:file.type}})
 }
 const order=f.getAll('sequence')
 if(order.length){
 const byRef=new Map(photos.map(p=>[p.ref,p]))
 if(order.length!==photos.length||new Set(order).size!==photos.length||order.some(k=>!byRef.has(k)))return html('Невалиден ред на снимките',400)
 photos.splice(0,photos.length,...order.map(k=>byRef.get(k)))
 }
 const chosen=photos.findIndex(p=>p.ref===(primary?.size?'new0':f.get('cover')))
 if(chosen>0)photos.unshift(...photos.splice(chosen,1))
 x.updated=Date.now()
 const metadata={...x,count:photos.length};delete metadata.description;delete metadata.translations
 x.photos=photos.map(p=>p.photo)
 await db.put('catalog:creation:'+x.id,JSON.stringify(x),enc.encode(JSON.stringify(metadata)).length<1024?{metadata}:{})
 for(const p of old?.photos||[])if(p.key&&!x.photos.includes(p))await Promise.all(["",":w160",":w480",":w800",":w1200"].map(s=>db.delete(p.key+s)))
 if(req.headers.get('Accept')==='application/json')return Response.json({count:x.photos.length,location:'/admin/creations?published='+x.id})
 return new Response(null,{status:303,headers:{Location:'/admin/'+(x.status==='Available'?'available':'creations')+'?published='+x.id}})}
 if(p==='/admin/delete'&&req.method==='POST'){const f=await req.formData();const key='catalog:creation:'+String(f.get('id')),item=await db.get(key,'json');await db.delete(key);for(const photo of item?.photos||[])if(photo.key)await Promise.all(["",":w160",":w480",":w800",":w1200"].map(s=>db.delete(photo.key+s)));return new Response(null,{status:303,headers:{Location:'/admin/creations'}})}if(p==='/admin/creations'||p==='/admin/available'){let cursor,items=[];do{const page=await db.list({prefix:'catalog:creation:',cursor});for(const k of page.keys){const x=k.metadata||await db.get(k.name,'json');if(x)items.push(x)}cursor=page.list_complete?undefined:page.cursor}while(cursor);
 const saved=u.searchParams.get('published')
 if(saved&&!items.some(x=>x.id===saved)){
 const record=await db.get('catalog:creation:'+saved,'json')
 if(record)items.unshift(record)
 }
 items.sort((a,b)=>b.updated-a.updated)
 if(saved&&items.some(x=>x.id===saved)){const fresh=await db.get('catalog:creation:'+saved,'json');if(fresh)items=items.map(x=>x.id===saved?fresh:x)}
 return inventory(items,saved)}
 return html('<h1>GEMIQUE</h1><p>Администрация</p><section><a style="display:block;text-decoration:none" href="/admin/creations"><h2>Моите творения ↗</h2><p>Преглед по категории · Редактиране · Изтриване</p></a></section><section><a style="display:block;text-decoration:none" href="/admin/add"><h2>Добавяне на творение ↗</h2><p>Нашите творения · Налични бижута</p></a></section><section><a href="/admin/enquiries"><h2>Запитвания от клиенти ↗</h2></a><p>Контакти · Бижута · Частно ателие</p><a href="/admin/stats">Статистика ↗</a></section><a href="/">Към сайта</a><form method="post" action="/admin/logout"><button>Изход</button></form>')}
export default{async fetch(req,env){const u=new URL(req.url);if(!(u.pathname==='/admin'||u.pathname.startsWith('/admin/')))return boutique(req,env,u);if(!env.ADMIN_PASSWORD||!env.ADMIN_SESSION_SECRET)return login('Администраторският достъп още не е настроен.');if(u.pathname==='/admin/login'&&req.method==='POST'){const f=await req.formData();if(f.get('username')!=='gemique'||!eq(String(f.get('password')||''),env.ADMIN_PASSWORD))return login('Грешно потребителско име или парола.');const token=String(Date.now()+28800000)+'.'+crypto.randomUUID();return new Response(null,{status:303,headers:{Location:'/admin','Set-Cookie':'gemique_admin='+token+'.'+await sign(token,env.ADMIN_SESSION_SECRET)+'; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=28800','Cache-Control':'no-store'}})}if(u.pathname==='/admin/logout'&&req.method==='POST')return new Response(null,{status:303,headers:{Location:'/admin','Set-Cookie':'gemique_admin=; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0'}});const cookie=(req.headers.get('Cookie')||'').match(/(?:^|; )gemique_admin=([^;]+)/)?.[1]||'';const parts=cookie.split('.');if(parts.length!==3||Number(parts[0])<Date.now()||!eq(parts[2],await sign(parts.slice(0,2).join('.'),env.ADMIN_SESSION_SECRET)))return login();try{return await manage(req,env,u)}catch{return html(nav+'<p>Грешка при запис или четене. Проверете запазените творения, преди да опитате отново.</p>',503)}}};


