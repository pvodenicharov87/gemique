const look=`<style>
.atelier .atelier-panel{text-align:start;scroll-margin-top:16px;padding:clamp(16px,4vw,32px);overflow:visible}
.atelier .atelier-progress{margin:18px auto;scroll-margin-top:16px}
.atelier #step-title{outline:none;margin:10px 0}
.atelier #atelier-guidance{font-size:16px;line-height:1.55;color:#d0c3d6;margin:0 0 18px}
.atelier .atelier-options{gap:10px;align-items:stretch}
.atelier .atelier-options button{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-width:0;border-radius:12px;padding:14px 9px;background:linear-gradient(145deg,#241a2c,#100e15);border:1px solid #55425e;font:16px Georgia;overflow-wrap:anywhere;transition:background .28s,border-color .28s,box-shadow .3s}
.atelier .atelier-options button:is(:hover,:focus-visible){border-color:#d6b7ed}
.atelier .atelier-options button[aria-pressed=true]{background:radial-gradient(ellipse at top,#573d66,#24182d);border-color:#d3adeb;box-shadow:inset 0 1px 15px #cea5e619}
.atelier .atelier-options button[aria-pressed=true]:after{content:"✓";position:absolute;inset-inline-end:9px;top:6px;color:#ead4fa;font:14px Arial}
.atelier .atelier-options svg{height:44px;width:62px;color:#dfc4ed;filter:drop-shadow(0 2px 6px #b787d944)}
.atelier .atelier-options.mode{grid-template-columns:1fr}
.atelier .mode button{flex-direction:row;justify-content:start;padding:17px 30px 17px 18px;gap:16px;text-align:start}
.atelier .mode button[aria-pressed=true]{min-height:84px}
.atelier .atelier-options .atelier-swatch{display:block;width:31px;height:31px;margin:0;box-shadow:inset 4px 3px 8px #fff4,inset -4px -6px 9px #0006,0 3px 10px #0006;background:radial-gradient(circle at 30% 20%,#fff9,transparent 35%),var(--stone)}
.atelier .stones .atelier-swatch{border-radius:45% 45% 48% 48%;transform:rotate(22deg)}
.atelier .colors{grid-template-columns:repeat(3,minmax(0,1fr))}
.atelier .atelier-actions button{margin:0;min-height:46px;padding:12px 16px}
.atelier .atelier-actions button[hidden],.atelier-actions[hidden]{display:none!important}
.atelier .atelier-field input,.atelier .atelier-field textarea{font-size:16px;border-radius:8px}
.atelier .trail{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
.atelier .trail:empty{display:none}
.atelier .trail button{background:#211729;color:#e5cfee;border:1px solid #60496d;border-radius:32px;padding:9px 14px;font:15px Georgia;cursor:pointer;max-width:100%;overflow-wrap:anywhere}
.atelier .trail button:after{content:" ↶";color:#bd99d4}
.atelier .atelier-summary div{grid-template-columns:minmax(0,40%) minmax(0,1fr);overflow-wrap:anywhere}
@media(min-width:640px){.atelier .type{grid-template-columns:repeat(4,minmax(0,1fr))}.atelier .stones{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:600px){main .section.atelier{padding:30px 12px}.atelier .atelier-journey{margin-top:16px}.atelier .atelier-options button{font-size:15px}.atelier .atelier-options svg{height:36px}.atelier .atelier-panel h2{font-size:25px}}
@media(prefers-reduced-motion:reduce){.atelier *,.atelier:before{animation:none!important;transition:none!important}}
</style>`
const actions=String.raw`
const panel=q('.atelier-panel'),progress=q('.atelier-progress'),title=q('#step-title')
title.tabIndex=-1
const trail=document.createElement('div')
trail.className='trail'
panel.insertBefore(trail,q('#step-label'))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const icons=[
 '<path d="M9 5Q15 35 32 36Q49 35 55 5M32 36l-5 7 5 7 5-7z"/>',
 '<ellipse cx="32" cy="27" rx="24" ry="15" stroke-dasharray="2 4" stroke-width="4"/><circle cx="32" cy="42" r="5"/>',
 '<path d="M17 15q0-12 8-6M43 15q0-12 8-6M17 16Q0 45 17 45Q34 45 17 16ZM43 16Q26 45 43 45Q60 45 43 16Z"/>',
 '<circle cx="32" cy="32" r="16"/><path d="M22 10l5-6h10l5 6-10 10zM22 10h20M27 4l5 16 5-16"/>',
 '<path d="M9 46L49 8M18 37Q8 8 53 5Q55 42 18 37ZM28 28L27 15M28 28L43 29"/>',
 '<circle cx="32" cy="9" r="5"/><path d="M32 14Q6 48 32 49Q58 48 32 14Z"/><ellipse cx="32" cy="35" rx="6" ry="9"/>',
 '<path d="M16 5Q32 61 48 5M7 23l-4 9 4 5 4-5zM57 23l-4 9 4 5 4-5z"/><circle cx="32" cy="38" r="5"/>',
 '<path d="M32 5Q32 26 10 27Q32 27 32 49Q32 27 54 27Q32 26 32 5Z"/>'
]
const gems=['#111016','#dde0f0','#78419a','#ecb5c6','#7bc5d4','#1d825d','#8f1936','#eba936','#495969','#b54f82','#71bfb1','#cd1642','#887597']
const map=[[0],[1,8],[2,9,10],[3,9],[4,8,10],[5,9,10],[6,11],[7],[8,1]]
const byColour=1.5
const path=()=>A.mode===0?[0,1,byColour,2,3,4]:[0,1,2,3,4]
const variants=()=>A.colors.flatMap(color=>map[color].map(stone=>color*100+stone))
const stoneName=i=>A.mode===0?L.stones[i%100]+' · '+L.colors[Math.floor(i/100)]:L.stones[i]
function preferenceText(){
 const mode=L.modes[A.mode]
 if(A.mode===2)return mode
 const first=A.mode===0?mode+' – '+A.colors.map(i=>L.colors[i]).join(', '):mode
 const stones=A.stones.map(i=>A.mode===0?L.stones[i%100]+' ('+L.colors[Math.floor(i/100)]+')':L.stones[i])
 return first+'\n\n'+L.selectedStones+': '+stones.join(', ')
}
let busy=false
function motion(node,frames,ms){
 if(reduced.matches||!node.animate)return Promise.resolve()
 return node.animate(frames,{duration:ms,easing:'cubic-bezier(.22,.75,.22,1)'}).finished.catch(()=>{})
}
function focusStep(){
 title.focus({preventScroll:true})
 progress.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'})
}
function go(to){
 if(busy)return
 const dir=to<step?-1:1
 step=to;render();focusStep()
 motion(c,[{opacity:0,transform:'translateX('+dir*26+'px)'},{opacity:1,transform:'none'}],350)
}
async function expand(b,box,key,i){
 if(busy)return
 busy=true
 panel.inert=true
 try{
  if(key==='mode'&&A.mode!==i){A.colors=[];A.stones=[]}
  if(key==='type'&&A.type!==i)A.size=''
  A[key]=i
  const r=b.getBoundingClientRect()
  box.style.minHeight=box.offsetHeight+'px'
  box.style.alignContent='start'
  for(const other of box.children)if(other!==b)other.style.display='none'
  b.setAttribute('aria-pressed','true')
  b.style.gridColumn='1/-1';b.style.minHeight=(key==='type'?134:88)+'px'
  const end=b.getBoundingClientRect()
  b.style.transformOrigin='top left'
  await motion(b,[{transform:'translate('+(r.left-end.left)+'px,'+(r.top-end.top)+'px) scale('+r.width/end.width+','+r.height/end.height+')'},{transform:'none'}],390)
  if(!reduced.matches)await new Promise(resolve=>setTimeout(resolve,150))
 }finally{busy=false;panel.inert=false}
 if(key==='type'||i===2)go(step+1)
 else{
  render()
  const grid=c.querySelector('.colors,.stones')
  motion(grid,[{opacity:0,transform:'translateY(-14px)'},{opacity:1,transform:'none'}],330)
  grid.querySelector('button').focus({preventScroll:true})
  grid.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'})
 }
}
function choices(labels,key,multi=false,indices=null){
 const box=el('div','',c);box.className='atelier-options '+key
 for(const i of indices||labels.map((_,i)=>i)){
  const b=el('button','',box);b.type='button'
  b.setAttribute('aria-pressed',String(multi?A[key].includes(i):A[key]===i))
  if(key==='type')b.innerHTML='<svg aria-hidden="true" viewBox="0 0 64 54" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none">'+icons[i]+'</svg>'
  else if(key==='mode'){const icon=el('span',['◉','◇','✧'][i],b);icon.setAttribute('aria-hidden','true');icon.style.fontSize='25px'}
  else{const sw=el('span','',b);sw.className='atelier-swatch';sw.style.setProperty('--stone',step===byColour?palette[Math.floor(i/100)]:(key==='colors'?palette:gems)[i])}
  el('span',key==='stones'?stoneName(i):labels[i],b)
  b.onclick=()=>{
   if(!multi)return expand(b,box,key,i)
   const position=[...box.children].indexOf(b)
   A[key]=A[key].includes(i)?A[key].filter(j=>j!==i):[...A[key],i]
   if(key==='colors')A.stones=A.stones.filter(j=>variants().includes(j))
   render()
   const active=c.querySelector('.'+key).children[position]
   active.focus({preventScroll:true})
   motion(active,[{transform:'scale(.94)'},{transform:'scale(1.035)'},{transform:'none'}],270)

  }
 }
}
function render(){
 err.textContent=''
 trail.replaceChildren()
 const steps=path(),index=steps.indexOf(step)
 const chips=[[0,L.types[A.type]],[1,A.mode===0?A.colors.map(i=>L.colors[i]).join(' · '):A.mode===1?A.stones.map(stoneName).join(' · '):L.modes[A.mode]]]
 if(A.mode===0)chips.push([byColour,A.stones.map(stoneName).join(' · ')])
 for(const [to,txt] of chips){
  if(step>to&&txt){const chip=el('button',txt,trail);chip.type='button';chip.onclick=()=>go(to)}
 }
 q('#atelier-guidance').textContent=step===byColour?L.pick:guidance[step]
 q('#step-label').textContent=L.step+' '+(index+1)+' '+L.of+' '+steps.length
 progress.setAttribute('role','progressbar')
 progress.setAttribute('aria-valuemin','1')
 progress.setAttribute('aria-valuemax',steps.length)
 progress.setAttribute('aria-valuenow',index+1)
 progress.setAttribute('aria-valuetext',q('#step-label').textContent)
 const note=q('.atelier-note')
 if(note)note.hidden=step!==3
 title.textContent=step===byColour?L.suggest:L.titles[step]
 progress.innerHTML=Array.from({length:steps.length},(_,i)=>'<span class="'+(i<=index?'active':'')+'"></span>').join('')
 c.replaceChildren()
 if(inspiration.get('inspiration'))el('p',"Inspired by: "+inspiration.get('inspiration'),c)
 back.disabled=step===0
 next.hidden=step===4||(step===0&&A.type<0)||(step===1&&A.mode<0)
 next.disabled=step===byColour?!A.stones.length:step===1&&((A.mode===0&&!A.colors.length)||(A.mode===1&&!A.stones.length))
 next.textContent=L.next
 q('.atelier-actions').hidden=step===0&&A.type<0
 if(step===0)choices(L.types,'type')
 if(step===1){
  choices(L.modes,'mode')
  if(A.mode===0){
   choices(L.colors,'colors',true)

  }
  if(A.mode===1)choices(L.stones,'stones',true)
 }
 if(step===byColour)choices(L.stones,'stones',true,variants())
 if(step===2){el('p',L.optional,c);field(L.dims[A.type]||L.size,'size')}
`
export function journey(source){
 return source.replace('</head>',()=>look+'</head>')
 .replace(/const L=(\{.*?\}),palette=/,(_,raw)=>{
  const data=JSON.parse(raw);data.titles.splice(1,1);delete data.styles
  const bg=data.colors[0]==='Черен'
  data.selectedStones=bg?'Избрани камъни':'Selected gemstones'
  data.suggest=bg?'Камъни в избраните цветове':'Gemstones in your chosen colours'
  data.pick=bg?'Изберете един или няколко камъка.':'Choose one or more gemstones.'
  return 'const L='+JSON.stringify(data)+',palette='
 })
 .replace(/const guidance=(\[.*?\]);/,(_,raw)=>{
  const lines=JSON.parse(raw);lines.splice(1,1);return 'const guidance='+JSON.stringify(lines)+';'
 })
 .replace('style:-1,','')
 .replace(/function choices\([\s\S]*?if\(step===4\)\{field/,()=>actions+'if(step===3){field')
 .replace('if(step===5){const dl','if(step===4){const dl')
 .replace('...A.stones.map(i=>L.stones[i])','...A.stones.map(stoneName)')
 .replace('[L.titles[1],L.styles[A.style]],','').replace('[L.titles[2],[L.modes','[L.titles[1],[L.modes').replace('[L.titles[4],A.notes]','[L.titles[3],A.notes]')
 .replace(/back.onclick=\(\)=>\{if\(step>0\)[\s\S]*?;render\(\)\}\)\(\);/,()=>`back.onclick=()=>{if(step>0)go(path()[path().indexOf(step)-1])};next.onclick=()=>{if(!next.disabled&&!next.hidden&&step<4)go(path()[path().indexOf(step)+1])};render()})();`)
}


