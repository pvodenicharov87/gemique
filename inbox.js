import {track} from './events.js'
import {notification,languageName} from './mail-bg.js'
const subjects={general:'Общо запитване',piece:'Запитване за бижу',purchase:'Наличност и покупка',bespoke:'Бижу по поръчка',delivery:'Доставка и грижа за бижуто',atelier:'Частно ателие'}
const uuid=/^[a-f0-9-]{36}$/
const ttl=90*86400
export async function receive(req,env,sign){
 const db=env.GEMIQUE_DATA
 const reply=(status,reference)=>Response.json({saved:status===201,reference},{status,headers:{'Cache-Control':'no-store'}})
 if(!db||!env.ADMIN_SESSION_SECRET)return reply(503)
 if(req.headers.get('Origin')!==new URL(req.url).origin)return reply(403)
 if(!req.headers.get('Content-Type')?.startsWith('multipart/form-data'))return reply(415)
 const length=Number(req.headers.get('Content-Length'))
 if(!length||length>13*1024*1024)return reply(413)
 try{
 const rate='contact-rate:'+await sign(req.headers.get('CF-Connecting-IP')||'unknown',env.ADMIN_SESSION_SECRET)
 const count=Number(await db.get(rate)||0)
 if(count>=6)return reply(429)
 const data=await req.formData()
 const get=k=>String(data.get(k)||'').trim()
 const address=get('address'),name=get('name'),email=get('email'),phone=get('phone'),subject=get('subject'),message=get('message'),language=get('language'),piece=get('piece')
 if(get('company_url')||address.length>300||!name||name.length>100||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||phone.length>40||!Object.hasOwn(subjects,subject)||!message||message.length>(subject==='atelier'?10000:4000)||language.length>24)return reply(400)
 const product=uuid.test(piece)?await db.get('catalog:creation:'+piece,'json'):null
 const files=data.getAll('photo')
 if(files.length>4||files.reduce((n,f)=>n+f.size,0)>12582912)return reply(413)
 const photos=[]
 for(const file of files){
  if(!file?.size)return reply(413)
  const b=await file.arrayBuffer(),bytes=new Uint8Array(b),head=String.fromCharCode(...bytes.slice(0,12))
  const type=head.startsWith('\xff\xd8\xff')?'image/jpeg':head.startsWith('\x89PNG\r\n\x1a\n')?'image/png':head.startsWith('RIFF')&&head.slice(8)==='WEBP'?'image/webp':''
  if(!type)return reply(413)
  photos.push({type,b})
 }
 await db.put(rate,String(count+1),{expirationTtl:600})
 const now=Date.now(),id=String(9999999999999-now)+'-'+crypto.randomUUID()
 for(const [i,p] of photos.entries())await db.put('inquiry-file:'+id+':'+i,p.b,{expirationTtl:ttl})
 const reference='GM-'+id.slice(14,27).replace('-','').toUpperCase()
 const record={reference,name,email,address,phone,subject,message,language,created:now,product:product?{id:piece,name:product.name||product.type}:null,photos:photos.map(p=>p.type)}
 await db.put('inquiry:'+id,JSON.stringify(record),{expirationTtl:ttl,metadata:{atelier:subject==='atelier',piece:record.product?.name?.slice(0,100)||''}})
 track('saved',subject==='atelier'?'/atelier':'/contact','',record.product?.id)
 // Store first. Notification failure must never lose a customer enquiry.
 let state='Not sent'
 try{
  if(env.CONTACT_RECIPIENT&&env.CONTACT_MAIL){
   const fields=[['Номер',reference],['Име',name],['Имейл',email],['Език на запитването',languageName(language)],['Адрес',address],['Телефон',phone],['Бижу',record.product?.name],[subject==='atelier'?'Предпочитания':'Съобщение',await notification(env,record,get('preferences'))]].filter(([,v])=>v)
   const clean=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
   const topic={general:'Общо запитване',piece:'Запитване за бижу',purchase:'Наличност и покупка',bespoke:'Бижу по поръчка',delivery:'Доставка и грижа за бижуто',atelier:'Частно ателие'}[subject]
   const attachments=photos.map(({type,b},i)=>({
    content:b,type,disposition:'attachment',filename:'GEMIQUE-'+(i+1)+'.'+(type==='image/jpeg'?'jpg':type.split('/')[1])
   }))
   await env.CONTACT_MAIL.send({
    from:{name:'GEMIQUE',email:'notifications@gemique.be'},to:env.CONTACT_RECIPIENT,
    ...(email.toLowerCase()===env.CONTACT_RECIPIENT.toLowerCase()?{}:{replyTo:email}),
    subject:'GEMIQUE · '+topic+' · '+reference,
    text:fields.map(([label,value])=>label+':\n'+value).join('\n\n'),
    html:'<div lang="bg" style="max-width:560px;font:16px/24px Arial,sans-serif;overflow-wrap:anywhere">'+fields.map(([label,value])=>'<div style="padding-bottom:24px"><strong>'+label+'</strong><br>'+clean(value).replace(/\r?\n/g,'<br>')+'</div>').join('')+'</div>',
    ...(attachments.length?{attachments}:{})
   })
   state='Accepted by email service'
  }
 }catch{console.warn('Contact notification failed')}
 try{await db.put('notice:'+id,state,{expirationTtl:ttl})}catch{}
 return reply(201,reference)
 }catch{return reply(503)}
}
export async function inbox(db,u,html,esc,nav){
 const id=u.searchParams.get('id')
 const root='inquiry:'
 if(id){
  if(!/^\d{13}-[a-f0-9-]{36}$/.test(id))return html('Не е намерено',404)
  const r=await db.get(root+id,'json')
  if(!r)return html('Не е намерено',404)
  if(u.searchParams.has('photo')){
   const i=u.searchParams.get('photo')
   if(!/^[0-3]$/.test(i)||!r.photos[i])return html('Не е намерено',404)
   const file=await db.get('inquiry-file:'+id+':'+i,'arrayBuffer')
   return file?new Response(file,{headers:{'Content-Type':r.photos[i],'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"}}):html('Не е намерено',404)
  }
  return html(nav+`<section style="overflow-wrap:anywhere"><p>${esc(r.reference||"")}</p><h2>${subjects[r.subject]}</h2><p>${new Date(r.created).toLocaleString('bg-BG',{timeZone:'Europe/Brussels'})} · ${esc(languageName(r.language))}</p><p>Имейл: ${(await db.get("notice:"+id))==="Accepted by email service"?"Приет от пощенската услуга":"Няма потвърждение за изпращане"}</p><h3>${esc(r.name)}</h3><a href="mailto:${encodeURIComponent(r.email).replace('%40','@')}">${esc(r.email)}</a><p>${esc(r.address)}</p><p>${esc(r.phone)}</p>${r.product?'<strong>'+esc(r.product.name)+' · '+esc(r.product.id)+'</strong>':''}<p style="white-space:pre-wrap">${esc(r.message)}</p>${r.photos.map((_,i)=>'<a href="?id='+id+'&amp;photo='+i+'"><img style="max-width:100%" src="?id='+id+'&amp;photo='+i+'" alt="Примерна снимка '+(i+1)+'"></a>').join('')}</section>`)
 }
 const page=await db.list({prefix:root,limit:20,cursor:u.searchParams.get('cursor')||undefined})
 const rows=await Promise.all(page.keys.map(async k=>{
 const r=await db.get(k.name,'json')
 return r?'<section style="overflow-wrap:anywhere"><a href="?id='+k.name.slice(root.length)+'">'+esc(r.reference||'')+' '+esc(r.name)+' · '+subjects[r.subject]+' ↗</a><p>'+new Date(r.created).toLocaleString('bg-BG',{timeZone:'Europe/Brussels'})+' · '+esc(r.product?.name||'')+'</p>'+esc(r.message.slice(0,150))+'</section>':''
 }))
 return html(nav+'<h1>Запитвания от клиенти</h1><p>Съхранение до 90 дни · Часова зона Брюксел</p>'+(rows.join('')||'Все още няма запитвания.')+(page.list_complete?'':'<a href="?cursor='+encodeURIComponent(page.cursor)+'">По-стари запитвания →</a>'))
}


