import {loadSizes,dimensions} from './sizes.js'
import {S} from './atelier-copy.js'
export const belongs=(x,key)=>kind(x)===key||(x.id===S&&key==='necklace')
const css=`<style>
@view-transition{navigation:auto}
.gm-salon{max-width:1160px;margin:auto;padding:clamp(34px,5vw,72px) 5% 34px;text-align:center;color:#f7f0ec}
.gm-salon h1,.gm-salon h2,.gm-salon h3,.gm-salon .caption{font-family:Georgia,"Times New Roman",serif;font-weight:400;text-transform:none;letter-spacing:.01em;line-height:1.16;overflow-wrap:anywhere}
.gm-salon h1{font-size:clamp(34px,5vw,60px);margin:14px auto 30px}
.gm-salon a{color:inherit;text-decoration:none}
.gm-salon .ornament{display:flex;align-items:center;justify-content:center;gap:15px;color:#d4b8db;font-size:17px}
.gm-salon .ornament:before,.gm-salon .ornament:after{content:"";height:1px;width:62px;background:linear-gradient(90deg,transparent,#97779e)}
.gm-salon .ornament:after{transform:rotate(180deg)}
.gm-salon .doors,.gm-salon .works{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}
.gm-salon .door{isolation:isolate;display:flex;align-items:end;justify-content:space-between;position:relative;overflow:hidden;padding:clamp(20px,3vw,34px);min-height:clamp(270px,32vw,420px);text-align:start;background:radial-gradient(ellipse at 68% 28%,#58344f,#19101d 65%);border:1px solid #73566c99}
.gm-salon .door:only-child{grid-column:1/-1}
.gm-salon .door img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 53%;z-index:-3;transition:transform .85s cubic-bezier(.2,.65,.25,1),filter .65s}
.gm-salon .door:before{content:"";position:absolute;inset:0;z-index:-2;background:linear-gradient(0deg,#0d060ff7 0%,#170b1b8c 23%,transparent 65%)}
.gm-salon .door:after{content:"";position:absolute;inset:8px;pointer-events:none;border:1px solid #efdbff38;transition:inset .5s,border-color .5s}
.gm-salon .caption{font-size:clamp(28px,3.3vw,44px)}
.gm-salon .arrow{display:grid;place-items:center;flex:none;width:42px;height:42px;border-radius:50%;border:1px solid #f6e8ffa1;font:21px Georgia;transition:background .35s,transform .4s}
.gm-salon .door:is(:hover,:focus-visible,:active) img{transform:scale(1.075);filter:brightness(1.1)}
.gm-salon .door:is(:hover,:focus-visible,:active):after{inset:13px;border-color:#efdbff99}
.gm-salon .door:is(:hover,:focus-visible,:active) .arrow{transform:rotate(45deg);background:#694574a6}
.gm-salon .see-all{display:flex;align-items:center;justify-content:center;gap:18px;padding:20px;margin:22px auto 0;border:1px solid #8e7398;background:linear-gradient(105deg,#100d13,#291c30,#100d13);font:20px Georgia;transition:letter-spacing .45s,filter .45s}
.gm-salon .see-all:is(:hover,:active,:focus-visible){letter-spacing:.05em;filter:brightness(1.4)}
.gm-salon .return{display:inline-block;padding:10px 12px;color:#dac6e7;font:15px Georgia}
.gm-salon .group{margin:0 auto 44px}
.gm-salon h2{display:flex;align-items:center;gap:18px;font-size:29px;margin:30px 0 20px}
.gm-salon h2:after{content:"";height:1px;background:linear-gradient(90deg,#82668b,transparent);flex:1}
.gm-salon .work{display:block;min-width:0}
.gm-salon .work:only-child{grid-column:1/-1;width:min(100%,560px);margin:auto}
.gm-salon .work img{width:100%;height:auto;max-height:68svh;object-fit:contain;display:block;transition:filter .45s}
.gm-salon .work:hover img{filter:brightness(1.12)}
.gm-salon .work h2,.gm-salon h3{margin:15px 0 6px;font-size:26px}
.gm-salon .work small{color:#d8badd}
.gm-salon a:focus-visible{outline:2px solid #dfb5f6;outline-offset:4px}
@media(max-width:680px){
.gm-salon{padding:27px 16px 16px}
.gm-salon h1{font-size:clamp(28px,8vw,40px);margin:10px auto 23px}
.gm-salon .doors,.gm-salon .works{grid-template-columns:minmax(0,1fr);gap:15px}
.gm-salon .door{min-height:clamp(168px,24svh,240px);padding:21px}
.gm-salon .see-all{margin-top:15px;padding:17px}
.gm-salon .work{margin-bottom:18px}
.gm-salon .arrow{width:36px;height:36px}
}
@media(prefers-reduced-motion:no-preference){
.gm-salon .door,.gm-salon .see-all,.gm-salon .work{animation:gmReveal .58s cubic-bezier(.22,.7,.25,1) both;animation-delay:var(--delay,0ms)}
@keyframes gmReveal{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
}
@media(prefers-reduced-motion:reduce){.gm-salon *{transition:none!important}::view-transition-group(*){animation-duration:0s}}
</style>`
const order=['necklace','bracelet','earrings','ring','brooch','pendant','set','other']
export const validCategory=v=>order.includes(v)||v==='all'?v:''
export function kind(x){
 const type=(x.originalType||x.type||'').trim().toLowerCase()
 return type==='jewellery set'?'set':order.includes(type)?type:'other'
}
export async function salon(body,items,category,img,esc,T,bg,path,db){
 const label=Object.fromEntries(Array.from(body.matchAll(/data-filter="([a-z]+)"[^>]*>([^<]+)<\/button>/g),m=>[m[1],m[2]]))
 const heading=body.match(/<h1>([^<]+)<\/h1>/)?.[1]||(bg?'Нашите творения':T('Our Creations'))
 const all=bg?'Виж всички':T('View all creations')
 const groups=order.map(key=>[key,items.filter(x=>category==='all'?kind(x)===key:belongs(x,key)).sort((a,b)=>(a.name||'').localeCompare(b.name||'','en',{numeric:true})||a.id.localeCompare(b.id))]).filter(([,xs])=>xs.length)
 const photo=x=>x.count||x.photos?.length
 const shown=category?groups.filter(([key])=>category==='all'||category===key).flatMap(([,xs])=>xs):groups.map(([,xs])=>xs.find(photo)).filter(Boolean)
 await Promise.all([...new Set(shown.slice(0,20))].map(x=>loadSizes(db,x)))
 const attrs=x=>dimensions(x,0,img(x,0)).replace('(max-width: 760px) 94vw, 780px','(max-width: 680px) 92vw, (max-width: 1160px) 44vw, 510px')+(x===shown[0]?' fetchpriority="high"':'')
 const categoryTitle=category==='all'?all:label[category]
 const back='<a class="return" href="'+path+'">← '+(bg?'Категории':T('Categories'))+'</a>'
 const empty=body.match(/<p class="collection-empty">[^<]*<\/p>/)?.[0]||''
 let content=''
 if(!category){
  content='<div class="doors">'+groups.map(([k,xs],i)=>{
   const cover=xs.find(photo)
   return `<a class="door" style="--delay:${i*65}ms" href="?category=${k}">${cover?'<img src="'+img(cover,0)+'"'+attrs(cover)+' alt="'+esc(cover.name)+'" loading="'+(i<2?'eager':'lazy')+'">':''}<span class="caption">${label[k]}</span><span class="arrow" aria-hidden="true">↗</span></a>`
  }).join('')+'</div>'
  if(groups.length)content+='<a class="see-all" href="?category=all" style="--delay:'+groups.length*65+'ms">'+all+' <span aria-hidden="true">→</span></a>'
  else content+=empty
 }else{
  content=groups.filter(([key])=>category==='all'||category===key).map(([key,xs])=>{
   const tag=category==='all'?'h3':'h2'
   const works=xs.map((x,i)=>{
    const name=esc(x.name||x.type||'GEMIQUE')
    const status=x.status==='Sold'?(bg?'Продадено':T('Sold')):x.status==='Reserved'?(bg?'Резервирано':T('Reserved')):''
    return `<a class="work" style="--delay:${Math.min(i,4)*60}ms" href="?piece=${encodeURIComponent(x.id)}">${photo(x)?'<img alt="'+name+' – '+esc(label[key])+'" loading="'+(i?'lazy':'eager')+'" src="'+img(x,0)+'"'+attrs(x)+'>':''}<${tag}>${name} <span aria-hidden="true">↗</span></${tag}>${status?'<small>'+status+'</small>':''}</a>`
   }).join('')
   return '<section class="group">'+(category==='all'?'<h2>'+label[key]+'</h2>':'')+'<div class="works">'+works+'</div></section>'
  }).join('')||empty
 }
 const main='<main class="gm-salon">'+(category?back:'<div class="ornament" aria-hidden="true">✧</div>')+'<h1>'+(category?categoryTitle:heading)+'</h1>'+content+'</main>'
 return body.replace(/<main>[\s\S]*?<\/main>/,()=>main).replace('</head>',()=>css+'</head>').replace(/<script>\(\(\)=>\{const buttons=\[\.\.\.document.querySelectorAll\('\[data-filter\]'\)[\s\S]*?<\/script>/,'')
}

