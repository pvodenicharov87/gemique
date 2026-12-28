const key=x=>'sizes:'+x.id+':'+x.updated
export async function loadSizes(db,x){
 if(!x)return
 try{x.sizes=await db.get(key(x),'json')}catch{}
}
export function dimensions(x,i,url,thumb=false){
 const p=x.photos?.[i]
 if(p?.source)return dimensions(p.source,p.position,url,thumb)
 const s=x.sizes?.[i]
 if(!s)return ''
 if(thumb)return ' width="68" height="68" srcset="'+url+'&amp;w=160 1x"'
 return ' width="'+s.width+'" height="'+s.height+'" sizes="(max-width: 760px) 94vw, 780px" srcset="'+[...s.widths.filter(w=>w>160).map(w=>url+'&amp;w='+w+' '+w+'w'),url+' '+s.width+'w'].join(', ')+'"'
}
export async function variant(db,x,i,w){
 if(![160,480,800,1200].includes(w)||!x.photos?.[i]?.key)return
 const bytes=await db.get(x.photos[i].key+':w'+w,'arrayBuffer')
 if(bytes)return new Response(bytes,{headers:{'Content-Type':'image/webp','Cache-Control':'public,max-age=31536000,immutable'}})
}
export async function saveSizes(req,db,id){
 if(req.method!=='POST'||req.headers.get('Origin')!==new URL(req.url).origin)return new Response(null,{status:403})
 const x=await db.get('catalog:creation:'+id,'json'),data=await req.formData()
 if(!x||String(x.updated)!==data.get('v'))return new Response(null,{status:409})
 const sizes=[]
 for(const [i,p] of x.photos.entries()){
  const width=+data.get('width'+i),height=+data.get('height'+i)
  if(!p.key||!width||!height){sizes.push(null);continue}
  const widths=[]
  for(const w of [160,480,800,1200]){
   const file=data.get(i+'-'+w)
   if(!file?.size||file.size>2097152||file.type!=='image/webp')continue
   const bytes=await file.arrayBuffer()
   if(new TextDecoder().decode(bytes.slice(8,12))!=='WEBP')continue
   await db.put(p.key+':w'+w,bytes)
   widths.push(w)
  }
  sizes.push(widths.includes(160)?{width,height,widths}:null)
 }
 await db.put(key(x),JSON.stringify(sizes),{expirationTtl:31536000})
 return Response.json(sizes)
}
async function resize(jobs,auto){
 const btn=document.getElementById('resize')
 btn.onclick=async()=>{
  btn.disabled=true
  try{
   for(const [id,v,count] of jobs){
    const data=new FormData()
    data.set('v',v)
    for(let i=0;i<count;i++){
     btn.textContent='Оптимизиране на снимките… '+(i+1)+' / '+count
     const r=await fetch('/admin/photo?id='+id+'&v='+v+'&i='+i)
     if(!r.ok)throw Error()
     const im=await createImageBitmap(await r.blob())
     try{
      data.set('width'+i,im.width);data.set('height'+i,im.height)
      for(const w of [160,480,800,1200]){
       if(w>=im.width&&w!==160)continue
       const c=document.createElement('canvas')
       c.width=Math.min(w,im.width);c.height=Math.max(1,Math.round(c.width*im.height/im.width))
       c.getContext('2d').drawImage(im,0,0,c.width,c.height)
       const b=await new Promise(ok=>c.toBlob(ok,'image/webp',w===160?.83:.92))
       if(!b||b.type!=='image/webp')throw Error()
       data.append(i+'-'+w,b,'photo.webp')
       c.width=c.height=1
      }
     }finally{im.close()}
    }
    const result=await fetch('/admin/sizes?id='+id,{method:'POST',body:data})
    if(!result.ok||!(await result.json()).every(Boolean))throw Error()
   }
   btn.textContent='Снимките са оптимизирани'
  }catch{btn.disabled=false;btn.textContent='Опитай отново да оптимизираш снимките'}
 }
 if(auto)btn.click()
}
export function optimiser(items,saved){
 const jobs=items.filter(x=>!saved||x.id===saved).map(x=>[x.id,x.updated,x.count??x.photos?.length]).filter(j=>j[2])
 return jobs.length?'<button id="resize" type="button">Оптимизирай снимките за телефон</button><script>('+resize+')('+JSON.stringify(jobs).replaceAll('<','\\u003c')+','+!!saved+')</script>':''
}
