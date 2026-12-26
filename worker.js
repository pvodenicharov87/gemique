const enc=new TextEncoder();const html=(body,status=200,headers={})=>new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>GEMIQUE · Administration</title><style>body{background:#100d13;color:#e5dce9;font:16px Georgia,serif;margin:0;padding:32px 18px}main{max-width:760px;margin:6vh auto}h1{letter-spacing:.13em;color:#e2dce6}small,p{color:#c3a9dc}form,section{border:1px solid #55435d;padding:24px;margin:20px 0}label{display:block;margin:16px 0}input,select,textarea{display:block;width:100%;box-sizing:border-box;padding:12px;background:#19121f;color:white;border:1px solid #705781;margin-top:8px}textarea{min-height:110px}button:disabled{opacity:.45}button,a{color:#e5dce9}button{background:#392644;border:1px solid #a68bb8;padding:12px 20px;cursor:pointer}article{border-bottom:1px solid #55435d;padding:16px 0}</style><main><small>GEMIQUE · PRIVATE ADMINISTRATION</small>'+body+'</main></html>',{status,headers:{'Content-Type':'text/html;charset=UTF-8','Cache-Control':'no-store','X-Robots-Tag':'noindex,nofollow',...headers}});async function sign(value,key){const k=await crypto.subtle.importKey('raw',enc.encode(key),{name:'HMAC',hash:'SHA-256'},false,['sign']);return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',k,enc.encode(value))),b=>b.toString(16).padStart(2,'0')).join('')}function eq(a,b){if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0}const login=(msg='')=>html('<h1>GEMIQUE</h1><p>Administrator access · V0.26</p><form method="post" action="/admin/login"><label>Username<input name="username" autocomplete="username" required></label><label>Password<input type="password" name="password" autocomplete="current-password" required></label><button>Sign in</button><p>'+msg+'</p></form><a href="/">Return to boutique</a>');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const types=['Necklace','Bracelet','Earrings','Ring','Brooch','Pendant','Jewellery set','Other'],statuses=['Portfolio','Available','Reserved','Sold'];
const fields=[['name','Creation name'],['stones','Gemstones'],['materials','Materials'],['technique','Technique'],['price','Price (EUR)'],['description','Description (EN)']];
const nav='<p><a href="/admin">Dashboard</a> · <a href="/admin/add">Add creation</a> · <a href="/admin/creations">Our Creations</a> · <a href="/admin/available">Available Exclusives</a></p>';
const options={stones:['Onyx','Amethyst','Rose quartz','Tourmaline','Fluorite','Agate','Labradorite','Garnet','Moonstone','Turquoise','Aquamarine','Citrine','Pearl','Jade','Swarovski crystal'],materials:['Silver 925','Gold','Gold-plated silver','Miyuki','TOHO','Jewellery cord','Crystal','Stainless steel'],technique:['Handwoven beadwork','Fine beadwork','Complex decorative weave','Stringing','Wire wrapping','Chain','Mixed technique','Handcrafted']};function picker(k,l,value){const selected=String(value||'').split(' · ');return '<fieldset><legend>'+l+'</legend>'+options[k].map(v=>'<label style="display:inline-flex;align-items:center;margin:5px 12px 5px 0;gap:6px"><input style="width:auto;margin:0" type="checkbox" name="'+k+'_choice" value="'+esc(v)+'"'+(selected.includes(v)?' checked':'')+'>'+esc(v)+'</label>').join('')+'<label>Other / custom<input name="'+k+'" value="'+esc(selected.filter(v=>!options[k].includes(v)).join(' · '))+'"></label></fieldset>'}const warning='<p>Storage not connected. You can inspect the form, but saving requires the GEMIQUE_DATA binding.</p>';
function previews(){
 const input=document.querySelector('#photos'),area=document.querySelector('#preview'),form=input.form,btn=form.querySelector('button'),note=document.querySelector('#photoNote')
 const pending=[]
 let busy=false
 function update(){
 const radios=[...form.querySelectorAll('[name=cover]')]
 for(const r of radios)r.disabled=!!r.parentElement.querySelector('[name=remove]:checked')
 const active=radios.filter(r=>!r.disabled)
 if(active.length&&!active.some(r=>r.checked))active[0].checked=true
 form.elements.expected.value=active.length
 note.textContent=busy?'Preparing photos…':active.length?active.length+' / 8 photos · select Main photo':'No photo selected'
 btn.disabled=busy||active.length>8||form.dataset.ready!=='true'
 }
 async function prepare(file){
 if(!file.size)throw Error()
 const bitmap=await createImageBitmap(file)
 try{
 if(file.size<=2097152&&['image/jpeg','image/webp','image/png'].includes(file.type))return file
 const canvas=document.createElement('canvas')
 for(const size of [2400,1800,1280]){
 const scale=Math.min(1,size/Math.max(bitmap.width,bitmap.height))
 canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale))
 canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height)
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/webp',.93))
 if(blob&&blob.size<=2097152)return new File([blob],'photo.webp',{type:blob.type})
 }
 throw Error()
 }finally{bitmap.close()}
 }
 input.onchange=async()=>{
 const batch=Array.from(input.files)
 input.value=''
 if(!batch.length)return
 if(+form.elements.expected.value+batch.length>8)return alert('Maximum 8 photos. Select fewer images.')
 busy=true;input.disabled=true;update()
 try{
 for(const file of batch){
 const ready=await prepare(file)
 const box=document.createElement('div'),img=new Image(100),r=document.createElement('input'),label=document.createElement('label'),remove=document.createElement('button')
 img.src=URL.createObjectURL(ready);r.type='radio';r.name='cover';r.value='new'+pending.length
 pending.push(ready);label.append(r,' Main photo');remove.type='button';remove.textContent='Remove'
 remove.onclick=()=>{pending.splice([...area.children].indexOf(box),1);URL.revokeObjectURL(img.src);box.remove();area.querySelectorAll('input').forEach((el,i)=>el.value='new'+i);update()}
 box.append(img,label,remove);area.append(box)
 }
 }catch{alert('Could not read a photo. Please select a JPEG, PNG or WebP and check the previews.')}
 finally{input.disabled=false;busy=false;update()}
 }
 form.addEventListener('change',update)
 
 form.onsubmit=async event=>{
 event.preventDefault()
 update()
 if(btn.disabled||(+form.elements.expected.value===0&&!confirm('Publish without a photo?')))return false
 btn.disabled=true;btn.textContent='Publishing…'
 const body=new FormData(form)
 body.delete('photos')
 for(const file of pending)body.append('photos',file)
 busy=true
 try{
 const response=await fetch(form.action,{method:'POST',body})
 if(response.ok&&response.redirected&&new URL(response.url).searchParams.has('published')){
 location.assign(response.url);return
 }
 alert('Publication not confirmed. Check saved creations and sign-in before retrying.')
 }catch{alert('Connection interrupted. Check saved creations before retrying.')}
 busy=false;update();btn.textContent='Save & publish'
 }
 window.onpageshow=()=>{busy=false;update();btn.textContent='Save & publish'}
 update()
}
function editor(x={},ready=false,category='Portfolio'){
 const select=(key,label,values,current)=>`<label>${label}<select name="${key}">${values.map(v=>`<option value="${esc(v)}" ${current===v?'selected':''}>${esc(v||'—')}</option>`).join('')}</select></label>`
 return html(nav+`<h1>${x.id?'Edit':'Add'} creation</h1>${ready?'':warning}
 <style>#preview,.existing{display:flex;flex-wrap:wrap;gap:16px}input[type=radio],input[type=checkbox]{display:inline;width:auto}fieldset{margin:12px 0;min-width:0;border:1px solid #55435d}</style>
 <form data-ready="${ready}" method="post" action="/admin/save" enctype="multipart/form-data">
 <input type="hidden" name="id" value="${esc(x.id)}">
 ${select('status','Publication status',statuses,x.status||category)}
 <p>Available → Available Exclusives. Portfolio, Reserved and Sold → Our Creations.</p>
 <label>Creation name<input name="name" value="${esc(x.name)}"></label>
 ${select('type','Jewellery', ['',...types],x.type)}
 ${fields.slice(1,4).map(([k,l])=>picker(k,l,x[k])).join('')}
 <label>Price (EUR, optional)<input type="number" min="0" step="0.01" name="price" value="${esc(x.price)}"></label>
 <label>Description (EN)<textarea name="description">${esc(x.description)}</textarea></label>
 <label>Photos · up to 8 · large photos automatically resized<input id="photos" name="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple></label>
 <div class="existing">${(x.photos||[]).map((p,i)=>`<div><img width="100" src="/admin/photo?id=${x.id}&i=${i}"><br><input type="radio" name="cover" id="c${i}" value="old${i}" ${i?'':'checked'}><label style="display:inline" for="c${i}"> Main photo</label><label><input type="checkbox" name="remove" value="${i}"> Remove</label></div>`).join('')}</div>
 <input type="hidden" name="expected"><p id="photoNote" role="status"></p><div id="preview"></div><button ${ready?'':'disabled'}>Save &amp; publish</button></form><script>(${previews})()</script>`)
}
async function photoResponse(db,photo){
 if(!photo)return new Response('Not found',{status:404})
 const bytes=photo.key?await db.get(photo.key,'arrayBuffer'):Uint8Array.from(atob(photo.data),c=>c.charCodeAt(0))
 return new Response(bytes,{status:bytes?200:404,headers:{'Content-Type':photo.type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}})
}
async function boutique(req,env,u){
 const db=env.GEMIQUE_DATA,path=u.pathname,bg=path.startsWith('/bg/'),available=path.includes('/available')
 if(path==='/jewel-photo'){
 const x=await db?.get('creation:'+u.searchParams.get('id'),'json')
 return photoResponse(db,x?.photos?.[Number(u.searchParams.get('i'))])
 }
 const res=await env.ASSETS.fetch(req)
 if(!db||res.status!==200||req.method!=='GET'||!/^\/(bg\/)?(available|creations)(\.html)?\/?$/.test(path))return res
 const id=u.searchParams.get('piece'),items=[]
 let cursor
 do{
 const page=id?{keys:[{name:'creation:'+id}],list_complete:true}:await db.list({prefix:'creation:',cursor})
 for(const k of page.keys){
 const x=k.metadata||await db.get(k.name,'json')
 if(x&&(x.status==='Available')===available)items.push(x)
 }
 cursor=page.list_complete?undefined:page.cursor
 }while(cursor)
 
 const img=(x,i)=>`/jewel-photo?id=${encodeURIComponent(x.id)}&amp;i=${i}`
 function info(x){
 const labels=bg?['Вид','Камъни','Материали','Техника']:['Type','Gemstones','Materials','Technique']
 const status=bg?['','Налично','Резервирано','Продадено'][statuses.indexOf(x.status)]:(x.status==='Portfolio'?'':x.status)
 return `<div><h2>${esc(x.name||x.type||'GEMIQUE')}</h2><dl>${[x.type,x.stones,x.materials,x.technique].map((v,i)=>v?`<div><dt>${labels[i]}</dt><dd>${esc(v)}</dd></div>`:'').join('')}</dl><p>${esc(status)} ${available&&x.price?'€'+esc(x.price):''}</p></div>`
 }
 let body=(await res.text()).replace(/<footer>[^<]*<\/footer>/,()=>'<footer>GEMIQUE · V0.26 · '+(bg?'Публикувани':'Published')+' '+items.length+'</footer>')
 if(id){
 const x=items[0]
 if(!x)return new Response('Not found',{status:404})
 const detail=`<main><section style="max-width:780px;margin:50px auto;padding:24px"><a href="${path}">← ${bg?'Назад':'Back'}</a>
 ${x.photos.length?`<img id="heroPiece" style="display:block;width:100%;max-height:65vh;object-fit:contain;margin:24px auto" src="${img(x,0)}" alt="${esc(x.name)}">`:''}
 ${x.photos.length>1?x.photos.map((_,i)=>`<button style="background:none;border:0;cursor:pointer" onclick="document.getElementById('heroPiece').src=this.firstChild.src"><img width="72" src="${img(x,i)}" alt="${i+1}"></button>`).join(''):''}
 ${info(x)}<p style="white-space:pre-wrap">${esc(x.description)}</p></section></main>`
 body=body.replace(/<main>[\s\S]*?<\/main>/,()=>detail)
 }else{
 const cards=items.sort((a,b)=>b.updated-a.updated).map(x=>`<a class="collection-entry" data-type="${x.type==='Jewellery set'?'set':esc(x.type.toLowerCase()||'other')}" href="?piece=${x.id}">${(x.count||x.photos?.length)?`<img src="${img(x,0)}" alt="${esc(x.name)}">`:'<div></div>'}${info(x)}</a>`).join('')
 body=body.replace(/<div class=["']?collection-list["']?>/,m=>m+cards)
 }
 const headers=new Headers(res.headers)
 for(const h of ['content-length','content-encoding','etag','last-modified'])headers.delete(h)
 headers.set('Cache-Control','no-store')
 return new Response(body,{headers})
}
async function manage(req,env,u){const db=env.GEMIQUE_DATA,p=u.pathname,id=u.searchParams.get('id');if(p==='/admin/add')return editor({},!!db,u.searchParams.get('category')==='available'?'Available':'Portfolio');if(!db)return html(nav+'<h1>Creation management</h1>'+warning);if(p==='/admin/edit'){const x=await db.get('creation:'+id,'json');return x?editor(x,true):html('Not found',404)}if(p==='/admin/photo'){const x=await db.get('creation:'+id,'json'),photo=x?.photos?.[Number(u.searchParams.get('i'))];return photoResponse(db,photo)}if(p==='/admin/save'&&req.method==='POST'){const f=await req.formData(),oldId=String(f.get('id')||''),old=oldId?await db.get('creation:'+oldId,'json'):null;if(oldId&&!old)return html('Not found',404);const x={id:old?.id||crypto.randomUUID()};for(const [k] of fields)x[k]=String(f.get(k)||'').trim();for(const k of ['stones','materials','technique'])x[k]=[...f.getAll(k+'_choice'),x[k]].filter(Boolean).join(' · ');x.type=String(f.get('type')||'');x.status=String(f.get('status')||'Portfolio')
 if((x.type&&!types.includes(x.type))||!statuses.includes(x.status)||(x.price&&(!Number.isFinite(+x.price)||+x.price<0)))return html(nav+'Invalid selection or price',400)
 const photos=(old?.photos||[]).map((photo,i)=>({photo,ref:'old'+i})).filter((_,i)=>!f.getAll('remove').includes(String(i)))
 const files=f.getAll('photos').filter(file=>file.size)
 if(f.has('expected')&&Number(f.get('expected'))!==files.length+photos.length)return html(nav+'Photo transfer incomplete. Nothing saved. Go back and select photos again.',400)
 if(files.length+photos.length>8||files.some(file=>!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>2097152))return html(nav+'Check photo format, count and size.',400)
 for(const [i,file] of files.entries()){
 const key='image:'+crypto.randomUUID()
 await db.put(key,await file.arrayBuffer())
 photos.push({ref:'new'+i,photo:{key,type:file.type}})
 }
 const chosen=photos.findIndex(p=>p.ref===f.get('cover'))
 if(chosen>0)photos.unshift(...photos.splice(chosen,1))
 x.updated=Date.now()
 const metadata={...x,count:photos.length};delete metadata.description
 x.photos=photos.map(p=>p.photo)
 await db.put('creation:'+x.id,JSON.stringify(x),enc.encode(JSON.stringify(metadata)).length<1024?{metadata}:{})
 for(const p of old?.photos||[])if(p.key&&!x.photos.includes(p))await db.delete(p.key)
 return new Response(null,{status:303,headers:{Location:'/admin/'+(x.status==='Available'?'available':'creations')+'?published='+x.id}})}
 if(p==='/admin/delete'&&req.method==='POST'){const f=await req.formData();const key='creation:'+String(f.get('id')),item=await db.get(key,'json');await db.delete(key);for(const photo of item?.photos||[])if(photo.key)await db.delete(photo.key);return new Response(null,{status:303,headers:{Location:'/admin/creations'}})}if(p==='/admin/creations'||p==='/admin/available'){let cursor,items=[];do{const page=await db.list({prefix:'creation:',cursor});for(const k of page.keys){const x=k.metadata||await db.get(k.name,'json');if(x&&(p==='/admin/available'?x.status==='Available':x.status!=='Available'))items.push(x)}cursor=page.list_complete?undefined:page.cursor}while(cursor);
 const saved=u.searchParams.get('published')
 if(saved&&!items.some(x=>x.id===saved)){
 const record=await db.get('creation:'+saved,'json')
 if(record&&(record.status==='Available')===(p==='/admin/available'))items.unshift(record)
 }
 items.sort((a,b)=>b.updated-a.updated)
 return html(nav+'<h1>Saved creations ('+items.length+')</h1>'+(items.some(x=>x.id===saved)?'<p>Saved · <a href="/'+(p==='/admin/available'?'available':'creations')+'?piece='+encodeURIComponent(u.searchParams.get('published'))+'">View publication</a></p>':saved?'<p>Publication not yet visible. Refresh to check again.</p>':'')+ (items.length?items.map(x=>'<article>'+ ((x.count||x.photos?.length)?'<img width="90" src="/admin/photo?id='+encodeURIComponent(x.id)+'&i=0">':'')+'<h2>'+esc(x.name||x.type||'GEMIQUE')+'</h2><p>'+esc(x.type)+' · '+esc(x.status)+(x.price?' · €'+esc(x.price):'')+'</p><a href="/admin/edit?id='+encodeURIComponent(x.id)+'">Edit</a> · '+(x.count??x.photos?.length??0)+' photos · <a href="/'+(x.status==='Available'?'available':'creations')+'?piece='+encodeURIComponent(x.id)+'">View publication</a><form method="post" action="/admin/delete" onsubmit="return confirm(&quot;Delete this creation?&quot;)"><input type="hidden" name="id" value="'+esc(x.id)+'"><button>Delete</button></form></article>').join(''):'<p>No saved creations yet.</p>')+'<a href="/admin/add?category='+(p==='/admin/available'?'available':'portfolio')+'">Add creation</a>')}return html(nav+'<h1>Administration · V0.26</h1><p>Welcome, gemique</p>'+(!db?warning:'')+'<section><h2>Management workspace</h2><article><a href="/admin/add?category=portfolio">Add to Our Creations ↗</a></article><article><a href="/admin/add?category=available">Add to Available Exclusives ↗</a></article><article><a href="/admin/creations">Our Creations ↗</a></article><article><a href="/admin/available">Available Exclusives ↗</a></article><article>Private Atelier settings · planned</article><article>Customer enquiries · planned</article><article>Website settings · planned</article></section><form method="post" action="/admin/logout"><button>Sign out</button></form><a href="/">Return to boutique</a>')}

export default{async fetch(req,env){const u=new URL(req.url);if(!(u.pathname==='/admin'||u.pathname.startsWith('/admin/')))return boutique(req,env,u);if(!env.ADMIN_PASSWORD||!env.ADMIN_SESSION_SECRET)return login('Administrator access is awaiting server configuration.');if(u.pathname==='/admin/login'&&req.method==='POST'){const f=await req.formData();if(f.get('username')!=='gemique'||!eq(String(f.get('password')||''),env.ADMIN_PASSWORD))return login('Incorrect username or password.');const token=String(Date.now()+28800000)+'.'+crypto.randomUUID();return new Response(null,{status:303,headers:{Location:'/admin','Set-Cookie':'gemique_admin='+token+'.'+await sign(token,env.ADMIN_SESSION_SECRET)+'; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=28800','Cache-Control':'no-store'}})}if(u.pathname==='/admin/logout'&&req.method==='POST')return new Response(null,{status:303,headers:{Location:'/admin','Set-Cookie':'gemique_admin=; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0'}});const cookie=(req.headers.get('Cookie')||'').match(/(?:^|; )gemique_admin=([^;]+)/)?.[1]||'';const parts=cookie.split('.');if(parts.length!==3||Number(parts[0])<Date.now()||!eq(parts[2],await sign(parts.slice(0,2).join('.'),env.ADMIN_SESSION_SECRET)))return login();try{return await manage(req,env,u)}catch{return html(nav+'<p>Storage error. Check saved creations before retrying.</p>',503)}}};