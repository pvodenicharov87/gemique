import {track,observe} from './events.js'
import {privacy} from './privacy.js'
import {enhance} from './boutique.js'
import {editions} from './editions.js'
import {localCopy} from './atelier-copy.js'
import {core,prefix,metadata,editorial} from './seo.js'
import {validCategory} from './salon.js'
import {badge} from './badge.js'
import {reviewed} from './reviewed.js'
// Public pages only. Never accept arbitrary source text or target codes from a request.
const priority=['en','nl','fr','de','bg','it','es']
const codeOK=s=>typeof s==='string'&&/^[a-z]{2,3}(?:-[a-zA-Z0-9]{2,8}){0,2}$/.test(s)
const api='https://translation.googleapis.com/language/translate/v2'
const safeJSON=x=>JSON.stringify(x).replaceAll('<','\\u003c')
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const decode=s=>s.replace(/&(amp|quot|#39|lt|gt|nbsp|apos);/g,(_,k)=>({amp:'&',quot:'"','#39':"'",lt:'<',gt:'>',nbsp:' ',apos:"'"})[k])
const known=new Map()
async function cached(env,key,create,seconds){
 const hit=known.get(key)
 if(hit&&hit.until>Date.now())return hit.promise
 const promise=(async()=>{
   const stored=await env.GEMIQUE_DATA.get(key,'json')
   if(stored)return stored
   const data=await create()
   try{await env.GEMIQUE_DATA.put(key,JSON.stringify(data),seconds?{expirationTtl:seconds}:{})}catch{console.warn('Translation cache write failed')}
   return data
 })()
 if(known.size>=160)known.delete(known.keys().next().value)
 known.set(key,{promise,until:Date.now()+300000})
 try{return await promise}catch(e){known.delete(key);throw e}
}
async function google(env,route,body){
 const response=await fetch(api+route,{method:body?'POST':'GET',headers:{'X-Goog-Api-Key':env.GOOGLE_TRANSLATE_KEY,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(6000)})
 if(!response.ok){console.warn('Translation HTTP',response.status);throw Error('Translation unavailable')}
 return (await response.json()).data
}
async function languages(env){
 if(env.GOOGLE_TRANSLATE_KEY&&env.GEMIQUE_DATA)try{
   return await cached(env,'i18n:languages:v2',async()=>{
    const rows=(await google(env,'/languages?target=en')).languages.filter(x=>codeOK(x.language))
    if(!rows.length)throw Error()
    return [...new Set([...priority,...rows.map(x=>x.language)])].map(c=>[c,rows.find(x=>x.language===c)?.name||c])
   },86400)
 }catch{}
 return [['nl','Dutch'],['en','English'],['fr','French'],['de','German'],['bg','Bulgarian']]
}
const brands=/(\b(?:GEMIQUE|Galline|Swarovski|TOHO|Miyuki)\b)/ig
function protectedText(s,name){
 const keep=v=>'<span class="notranslate" translate="no">'+escape(v)+'</span>'
 const render=v=>v.split(brands).map((w,i)=>i%2?keep(w):escape(w)).join('')
 return name?s.split(name).map(render).join(keep(name)):render(s)
}
async function translate(env,lang,strings,name=''){
 const unique=new Set(strings.map(s=>s.trim()).filter(v=>/[a-z]/i.test(v)&&!v.match(/^(GEMIQUE|Galline|TOHO|Miyuki|Swarovski)$/i)))
 const map=new Map()
 let batch=[],size=0
 async function flush(){
  if(!batch.length)return
  const q=batch.map(s=>protectedText(s,name))
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(q)))
  const key='i18n:v4:'+lang+':'+Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')
  const result=await cached(env,key,async()=>{
   const data=await google(env,'',{q,source:'en',target:lang,format:'html'})
   const list=data.translations.map(t=>decode(t.translatedText.replace(/<[^>]*>/g,'')))
   if(list.length!==q.length||list.some(t=>!t||typeof t!=='string'))throw Error()
   return list
  })
  batch.forEach((v,i)=>map.set(v,result[i]))
  batch=[];size=0
 }
 for(const s of unique){
  if(size+s.length>4800||batch.length>=100)await flush()
  batch.push(s);size+=s.length
 }
 await flush()
 return s=>map.has(s.trim())?s.replace(s.trim(),()=>map.get(s.trim())):s
}
const bgWords=new Map('Necklace|Колие;Bracelet|Гривна;Ring|Пръстен;Earrings|Обеци;Brooch|Брошка;Pendant|Висулка;Jewellery set|Комплект;Other|Друго;Onyx|Оникс;Amethyst|Аметист;Rose quartz|Розов кварц;Tourmaline|Турмалин;Fluorite|Флуорит;Agate|Ахат;Labradorite|Лабрадорит;Garnet|Гранат;Moonstone|Лунен камък;Turquoise|Тюркоаз;Aquamarine|Аквамарин;Citrine|Цитрин;Pearl|Перла;Jade|Нефрит;Swarovski crystal|Кристал Swarovski;Silver 925|Сребро 925;Gold|Злато;Gold-plated silver|Позлатено сребро;Jewellery cord|Бижутерска корда;Crystal|Кристал;Stainless steel|Неръждаема стомана;Handwoven beadwork|Ръчно плетене с мъниста;Fine beadwork|Фина плетка с мъниста;Complex decorative weave|Сложна декоративна плетка;Stringing|Нанизване;Wire wrapping|Увиване с тел;Chain|Верижка;Mixed technique|Смесена техника;Handcrafted|Ръчна изработка'.split(';').map(x=>x.split('|')))
export async function products(items,lang,env,detail){
 if(lang==='en'){if(detail)for(const x of items)x.description=localCopy(x,lang).description||x.description;return}
 const words=new Set()
 const terms=['type','stones','materials','technique']
 const word=t=>lang==='bg'?bgWords.get(t):editions[lang]?.[t==='Gold'?'Gold metal':t]
 for(const x of items)for(const k of terms)for(const t of (x[k]||'').split(' · '))if(t&&!word(t))words.add(t)
 const convert=async s=>env.GOOGLE_TRANSLATE_KEY&&s.length?translate(env,lang,s):v=>v
 const tr=editorial(await convert([...words].sort()),lang)
 for(const x of items){
  if(env.GOOGLE_TRANSLATE_KEY&&terms.some(k=>(x[k]||'').split(' · ').some(t=>t&&!word(t)&&!['TOHO','Miyuki'].includes(t))))x.machineTerms=true
  x.originalType=x.type
  x.originalStones=x.stones
  for(const k of terms)x[k]=(x[k]||'').split(' · ').map(t=>word(t)||tr(t)).join(' · ')
  if(detail&&x.description){
   const manual=x.translations?.[lang]||localCopy(x,lang).description||(lang==='bg'&&reviewed.get(x.description.trim().replace(/\s+/g,' ')))
   if(manual)x.description=manual
   else if(env.GOOGLE_TRANSLATE_KEY){x.description=(await translate(env,lang,[x.description],x.name))(x.description);x.machine=true}
   else x.untranslated=true
  }
 }
}
export function overrideFields(x,esc){
 const rows=Object.entries(x.translations||{})
 rows.push(['',''])
 return '<details><summary>Ръчни преводи на описанието (по избор)</summary><p>Въведете езиков код, например bg, fr или nl. Изтрийте текста на превода, за да възстановите автоматичния превод. След промяна на английското описание прегледайте и ръчните преводи.</p>'+rows.map(([code,value])=>'<label>Езиков код<input name="locale" maxlength="24" value="'+esc(code)+'"></label><label>Превод<textarea name="override">'+esc(value)+'</textarea></label>').join('')+'</details>'
}
export function overrides(f,old){
 if(!f.has('locale'))return old?.translations||{}
 const out={},values=f.getAll('override')
 f.getAll('locale').forEach((key,i)=>{
  const code=String(key).trim(),value=String(values[i]||'').trim()
  if(!value)return
  if(!codeOK(code)||code==='en'||Object.hasOwn(out,code))throw Error()
  out[code]=value
 })
 return out
}


// Translate only the site's own templates, before any catalogue data is injected.
const labels=['View all creations','Categories','Ask about this creation','Enquire about purchasing this piece','Type','Gemstones','Materials','Technique','Available','Reserved','Sold','Back','Buy','Online payments are not yet available.','Request a creation inspired by this piece','Every new creation remains unique.','Previous','Next','Inspired by:','Search languages','All languages']
function template(source,t){
 const walk=x=>typeof x==='string'?t(x):Array.isArray(x)?x.map(walk):Object.fromEntries(Object.entries(x).map(([k,v])=>[k,walk(v)]))
 return source.replace(/<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<[^>]*>|[^<]+/gi,chunk=>{
  if(chunk.startsWith('<style'))return chunk
  if(chunk.startsWith('<script'))return chunk
   .replace(/const L=(\{.*?\}),palette=/,(_,json)=>'const sourceLabels='+json+',L='+safeJSON(walk(JSON.parse(json)))+',palette=')
   .replace(/const guidance=(\[.*?\]);/,(_,json)=>'const guidance='+safeJSON(walk(JSON.parse(json)))+';')
   .replace('L.types.findIndex','sourceLabels.types.findIndex').replace('L.stones.findIndex','sourceLabels.stones.findIndex')
   .replaceAll('"Inspired by: "',()=>safeJSON(t('Inspired by:')+' '))
  if(chunk.startsWith('<'))return chunk.replace(/(aria-label|placeholder|alt|name="description" content)="([^"]+)"/g,(_,key,v)=>key+'="'+escape(t(decode(v)))+'"')
  if(!/\p{L}/u.test(chunk)||chunk.includes('DESIGN PREVIEW'))return chunk
  return chunk.replace(chunk.trim(),()=>escape(t(decode(chunk.trim()))))
 })
}
export async function page(source,env,u){
 const list=await languages(env)
 const bg=u.pathname.startsWith('/bg/')
 let lang=bg?'bg':list.find(([c])=>c===u.searchParams.get('lang')&&c!=='bg')?.[0]||'en'
 let t=v=>v
 if(core.includes(lang)){
  const copy=editions[lang]
  t=v=>Object.hasOwn(copy,v.trim())?copy[v.trim()]:v
  source=template(source,t)
 }else if(!bg&&lang!=='en'){
  const texts=[...labels]
  template(source,v=>{texts.push(v);return v})
  try{t=editorial(await translate(env,lang,texts),lang);source=template(source,t)}
  catch{lang='en'}
 }
 return {source,lang,list,t}
}
function selectLanguage(list,lang){
 const dialog=document.querySelector('#locales'),box=dialog.querySelector('input'),options=dialog.querySelector('section')
 const open=document.querySelector('#locale-open')
 open.onclick=()=>dialog.showModal()
 dialog.querySelector('button').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 const url=new URL(location.href)
 for(const [code,name] of list){
  const link=document.createElement('a')
  let native=name
  try{native=new Intl.DisplayNames([code],{type:'language'}).of(code)||name}catch{}
  link.textContent=native===code?name:native
  link.hreflang=code
  link.lang=code
  const next=new URL(url)
  next.searchParams.delete('language')
  const primary=['nl','fr','de','bg','en'].includes(code)
  next.pathname=(primary&&code!=='en'?'/'+code:'')+url.pathname.replace(/^\/(bg|nl|fr|de)\//,'/')
  if(primary)next.searchParams.delete('lang')
  else next.searchParams.set('lang',code)
  link.href=next.href
  link.dataset.search=[native,name,code].join(' ').toLowerCase()
  if(code===lang)link.setAttribute('aria-current','true')
  link.onclick=()=>{
   try{
    localStorage.setItem('gemique.preference',JSON.stringify({code,primary:(navigator.language||navigator.languages?.[0]||'').toLowerCase()}))
    localStorage.removeItem('gemique.lang')
   }catch{
    if(code==='en'&&next.pathname==='/'){next.searchParams.set('language','en');link.href=next.href}
   }
  }
  options.append(link)
 }
 box.oninput=()=>{for(const a of options.children)a.hidden=!a.dataset.search.includes(box.value.trim().toLowerCase())}
}
function detect(codes){
 const u=new URL(location.href)
 if(u.pathname!=='/'||u.searchParams.has('lang')||u.searchParams.get('language')==='en')return
 const primary=(navigator.language||navigator.languages?.[0]||'').toLowerCase()
 let preference
 try{
  preference=JSON.parse(localStorage.getItem('gemique.preference'))
  if(preference&&preference.primary!==primary){
   preference=null
   localStorage.removeItem('gemique.preference')
  }
 }catch{}
 const supported=new Map(codes.map(c=>[c.toLowerCase(),c]))
 const choices=[preference?.code,primary,...(navigator.languages||[])]
 for(const choice of choices){
  if(!choice)continue
  const tag=choice.toLowerCase().replaceAll('_','-')
  const code=supported.get(tag)||supported.get(tag.split('-')[0])
  if(!code)continue
  if(code==='en')return
  if(['nl','fr','de','bg'].includes(code))u.pathname='/'+code+'/'
  else u.searchParams.set('lang',code)
  location.replace(u.href)
  return
 }
}
export function finish(body,state,u,res,machine){
 const {lang,list,t}=state
 const bg=lang==='bg',rtl=/^(ar|fa|he|iw|ur|ps|sd|yi|ckb|ug|dv)(-|$)/.test(lang)
 const route=u.pathname.replace(/^\/bg\//,'/').replace(/\.html$/,'').replace(/\/index$/,'/')
 const id=u.searchParams.get('piece')
 const category=!id&&route.endsWith('/creations')&&validCategory(u.searchParams.get('category'))
 const canonical=c=>'https://gemique.be'+prefix(c)+route+(id?'?piece='+encodeURIComponent(id):category?'?category='+category:'')+(core.includes(c)?'':(id||category?'&':'?')+'lang='+c)
 const links=core.map(c=>'<link rel="alternate" hreflang="'+(c==='nl'?'nl-BE':c)+'" href="'+escape(canonical(c))+'">').join('')
 const head='<script>('+detect+')('+safeJSON(list.map(x=>x[0]))+')</script><link rel="canonical" href="'+escape(canonical(lang))+'">'+links+'<link rel="alternate" hreflang="x-default" href="'+escape(canonical('en'))+'">'
 body=metadata(enhance(body,route,state),lang,route,state.piece,escape,category,canonical(lang),state.related,state.emptyMeta)
 const css='<style>#locale-open,#locales button{border:0;background:none;color:#eee0fc;letter-spacing:1px;cursor:pointer;min-height:44px;padding:4px;font:13px Arial}#locales{width:min(360px,86vw);padding:0;background:#110e16;color:#f4edf9;border:1px solid #55435d;border-radius:12px;max-height:85dvh}#locales::backdrop{background:#050308bb}#locales article{padding:18px}#locales button{float:right;font-size:23px;width:44px}#locales h2{font:23px Georgia;margin:9px 0 18px}#locales input{font:16px Arial;color:white;background:#211927;border:1px solid #594461;padding:12px;width:100%;box-sizing:border-box}#locales section{display:block;overflow:auto;max-height:51dvh;padding:0;margin:8px 0 0;min-height:0}#locales a:not([hidden]){display:block;text-align:start;padding:13px;font:16px Georgia;color:#eee4f3;text-decoration:none}#locales a:hover,#locales a[aria-current]{background:#35273e}#locales a:nth-child(7){border-bottom:1px solid #61486d}#slides{direction:ltr}html[lang] nav a{white-space:normal;overflow-wrap:anywhere}</style>'
 body=observe(privacy(body,lang,route),route)
 track('view',route,category,state.piece?.id||u.searchParams.get('id'))
 const menu='<div class="languages"><button type="button" id="locale-open" aria-haspopup="dialog" aria-label="'+escape(lang.toUpperCase()+' – '+(bg?'Всички езици':t('All languages')))+'">◎ '+lang.toUpperCase()+' ▾</button></div>'
 const dialog='<dialog id="locales"><article><button type="button" aria-label="'+escape(t('Close'))+'">×</button><h2>'+escape(bg?'Всички езици':t('All languages'))+'</h2><input type="search" aria-label="Language" placeholder="'+escape(bg?'Търсене на език':t('Search languages'))+'"><section></section></article></dialog><script>('+selectLanguage+')('+safeJSON(list)+','+safeJSON(lang)+')</script>'
 body=body.replace(/<html lang="[^"]+"/,'<html lang="'+(machine&&!bg?lang+'-x-mtfrom-en':lang)+'" dir="'+(rtl?'rtl':'ltr')+'"')
 .replace(/<div class="languages"[^>]*>.*?<\/div>/,()=>menu)
 .replace('<head>',()=>'<head>'+head).replace('</head>',()=>css+'</head>')
 body=body.replace(/<a\b([^>]*?)href="([/?][^"]*)"/g,(all,pre,href)=>{
  if(href.startsWith('/admin')||href.startsWith('//'))return all
  if(href.startsWith('/'))href=prefix(lang)+href.replace(/^\/(bg|nl|de|fr)\//,'/').replace(/\.html(?=[?#]|$)/,'')
  if(!core.includes(lang))href+=(href.includes('?')?'&amp;':'?')+'lang='+lang
  return '<a'+pre+'href="'+href+'"'
 })
 const unavailable=(!bg&&u.searchParams.get('lang')&&lang==='en'&&u.searchParams.get('lang')!=='en')
 if(unavailable)body=body.replace('</header>','</header><p role="status" style="text-align:center;padding:12px">Translation unavailable. Showing English.</p>')
 const credit=machine?'<div style="text-align:center;padding:16px">'+badge+'</div>':''
 const lockLabel=({nl:'Beheerderslogin',fr:'Accès administrateur',de:'Admin-Anmeldung',bg:'Вход за администратор'})[lang]||'Admin sign in'
 const lock=`<style>#gm-admin-lock{position:fixed;left:calc(6px + env(safe-area-inset-left,0px));bottom:calc(6px + env(safe-area-inset-bottom,0px));z-index:40;width:44px;height:44px;display:grid;place-items:center;padding:0;margin:0;border:0;background:transparent;color:#ddc8ed;cursor:pointer;opacity:.62;transition:opacity .2s}#gm-admin-lock svg{box-sizing:border-box;width:30px;height:30px;padding:7px;background:#110d19;border:1px solid #786387;border-radius:50%}#gm-admin-lock:hover,#gm-admin-lock:focus-visible,#gm-admin-lock:active{opacity:1}#gm-admin-lock:focus-visible{outline:2px solid #cdafe5;border-radius:50%}</style><button id="gm-admin-lock" type="button" aria-label="${lockLabel}" title="${lockLabel}" onclick="location.assign('/admin')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="4" y="10" width="16" height="12" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v3"/></svg></button>`
 body=body.replace('</body>',()=>credit+dialog+lock+'</body>')
 const headers=new Headers(res.headers)
 if(core.includes(lang)&&!unavailable&&!u.searchParams.has('inspiration')&&(!id||/\/(creations|available)$/.test(route))){
  body=body.replace(/<meta[^>]+name=["']robots["'][^>]*>/gi,'')
  headers.delete('X-Robots-Tag')
 }
 for(const h of ['content-length','content-encoding','etag','last-modified'])headers.delete(h)
 headers.set('Cache-Control','no-store')
 headers.set('Content-Language',lang)
 if(route==='/privacy'||!core.includes(lang)||unavailable)headers.set('X-Robots-Tag','noindex,follow')
 return new Response(body,{headers,status:unavailable&&core.includes(u.searchParams.get('lang'))?503:200})
}


