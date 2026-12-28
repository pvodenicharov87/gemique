// Fixed event fields only. Never log the full request, search string or form.
export function track(event,route,category='',piece=''){
 console.log(JSON.stringify({event,route,category:category||'',piece:/^[a-f0-9-]{36}$/.test(piece)?piece:''}))
}
export function activity(req,u){
 const [,kind,id]=u.pathname.split('/').slice(1)
 if(req.method!=='POST'||req.headers.get('Origin')!==u.origin||!['contact','atelier'].includes(kind))return new Response(null,{status:403})
 track('start','/'+kind,'',id)
 return new Response(null,{status:204})
}
export function observe(body,route){
 if(!['/contact','/atelier'].includes(route))return body
 return body.replace('</body>',()=>`<script>(()=>{
 let started=false
 function start(e){
 if(started||!e.isTrusted||!e.target.closest('.gm-form,.atelier-panel'))return
 started=true
 const p=new URLSearchParams(location.search),id=p.get('id')||p.get('piece')||''
 fetch('/activity${route}'+(/^[a-f0-9-]{36}$/.test(id)?'/'+id:''),{method:'POST',keepalive:true,referrerPolicy:'no-referrer',credentials:'omit'}).catch(()=>{})
 }
 document.addEventListener('input',start,true)
 document.addEventListener('click',start,true)
})()</script></body>`)
}
export async function totals(db,html,nav,esc){
 let cursor,total=0,atelier=0,older=0
 const pieces=new Map()
 do{
  const batch=await db.list({prefix:'inquiry:',cursor})
  for(const k of batch.keys){
   total++
   if(!k.metadata){older++;continue}
   if(k.metadata.atelier)atelier++
   if(k.metadata.piece)pieces.set(k.metadata.piece,(pieces.get(k.metadata.piece)||0)+1)
  }
  cursor=batch.list_complete?null:batch.cursor
 }while(cursor)
 return html(nav+'<h1>Запитвания за последните 90 дни</h1><p>Общо: '+total+'</p><p>Частно ателие: '+atelier+' · Контакти: '+(total-older-atelier)+'</p><p>По-стари запитвания без категория: '+older+'</p>'+Array.from(pieces,([name,count])=>'<p>'+esc(name)+' · '+count+'</p>').join(''))
}
