import {signature,artistLine} from './signature.js'
import {trails} from './trails.js'
import {localCopy} from './atelier-copy.js'
const root='https://gemique.be'
const kinds=['necklace','bracelet','earrings','ring','brooch','pendant','set','other','all']
const categories={
 nl:'Handgemaakte halskettingen|Handgemaakte armbanden|Handgemaakte oorbellen|Handgemaakte ringen|Handgemaakte broches|Handgemaakte hangers|Handgemaakte juwelensets|Andere unieke juwelen|Alle handgemaakte juwelen',
 en:'Handmade necklaces|Handmade bracelets|Handmade earrings|Handmade rings|Handmade brooches|Handmade pendants|Handmade jewellery sets|Other unique jewellery|All handmade jewellery',
 fr:'Colliers faits main|Bracelets faits main|Boucles d’oreilles artisanales|Bagues faites main|Broches artisanales|Pendentifs artisanaux|Parures artisanales|Autres bijoux uniques|Tous les bijoux artisanaux',
 de:'Handgefertigte Halsketten|Handgefertigte Armbänder|Handgefertigte Ohrringe|Handgefertigte Ringe|Handgefertigte Broschen|Handgefertigte Anhänger|Handgefertigte Schmucksets|Weitere Unikate|Alle Schmuckstücke',
 bg:'Ръчно изработени колиета|Ръчно изработени гривни|Ръчно изработени обеци|Ръчно изработени пръстени|Ръчно изработени брошки|Ръчно изработени висулки|Ръчно изработени комплекти|Други уникални бижута|Всички ръчно изработени бижута'}
const data={
 nl:['met','Elk juweel wordt één keer met de hand gemaakt door Galline in België. Ontdek de collectie of vraag een eigen ontwerp aan.','Handgemaakt in België door Galline.','foto','Juweel','uit België'],
 en:['with','Each piece is handcrafted once by Galline in Belgium. Explore the collection or request a bespoke design inspired by a piece.','Handmade in Belgium by Galline.','photo','Jewellery','from Belgium'],
 fr:['avec','Chaque pièce est réalisée à la main par Galline en Belgique. Découvrez la collection ou demandez une création sur mesure.','Création artisanale de Galline en Belgique.','photo','Bijou','de Belgique'],
 de:['mit','Galline fertigt jedes Stück in Belgien von Hand. Entdecken Sie die Kollektion oder fragen Sie nach einer individuellen Anfertigung.','Von Galline in Belgien handgefertigt.','Foto','Schmuckstück','aus Belgien'],
 bg:['с','Всяко бижу е изработено на ръка от Galline в Белгия. Разгледайте колекцията или поискайте индивидуален проект.','Ръчна изработка от Galline в Белгия.','снимка','Бижу','от Белгия']}
const compact=xs=>xs.filter(Boolean).join(' · ')
const first=s=>s?.split(' · ')[0]?.trim()
export function productName(x,l){
 const [withWord,,,,generic]=data[l]||data.en
 const type=x.type||generic,stone=first(x.stones)
 const base=l==='nl'&&x.type?'Handgemaakte '+type.toLowerCase():l==='en'?'Handmade '+type:type
 return [x.name,[base,stone&&withWord,stone].filter(Boolean).join(' ')].filter(Boolean).join(' – ')
}
// Tie visual descriptions to the reviewed gallery revision. A new upload must not inherit stale captions.
const catalogCopy={
 'b3d7f8e6-52f4-46ef-86c7-c01d2f9eeeea':{
  revision:1798490299892,name:'Solstice',
  nl:['Solstice – halsketting met agaat en citrien','Galline maakte Solstice met de hand in België. Agaat en citrien in warme honingtinten omlijsten een ovaal middenstuk met fijne TOHO-kralen.','Honingkleurige halsketting Solstice met agaat en citrien op een lichte halsbuste','Detail van het ovale middenstuk van Solstice met een rand van zilverkleurige kralen','Solstice gedragen rond de hals, met de honingkleurige hanger onder de sleutelbeenderen'],
  en:['Solstice – handmade agate and citrine necklace','Handmade in Belgium by Galline, Solstice pairs honey-toned agate and citrine with fine TOHO beadwork around a smooth oval centrepiece.','Solstice agate and citrine necklace on a pale display bust','Close-up of the oval centrepiece of Solstice edged with silver-toned beads','Solstice worn around the neck with the honey-coloured pendant below the collarbones'],
  fr:['Solstice – collier en agate et citrine','Créé à la main en Belgique par Galline, le collier Solstice associe agate et citrine aux tons de miel et fines perles TOHO autour d’un motif ovale.','Collier Solstice en agate et citrine sur un buste clair','Détail du motif ovale de Solstice bordé de petites perles argentées','Collier Solstice porté, son pendentif couleur miel sous les clavicules'],
  de:['Solstice – Halskette mit Achat und Citrin','Galline fertigte Solstice in Belgien von Hand. Honigfarbene Akzente, Achat und Citrin treffen auf feine TOHO-Perlen rund um ein ovales Mittelstück.','Solstice mit Achat und Citrin auf einer hellen Schmuckbüste','Ovales Mittelstück von Solstice mit silberfarbenem Perlenrand im Detail','Solstice am Hals mit honigfarbenem Anhänger unterhalb der Schlüsselbeine'],
  bg:['Solstice – ръчно изработено колие с ахат и цитрин','Galline изработва Solstice на ръка в Белгия. Колие с ахат и цитрин в медени нюанси и фина плетка от мъниста TOHO около овалния център.','Колие Solstice с ахат и цитрин в медени тонове върху светла стойка','Овалният център на Solstice с кант от сребристи мъниста в близък план','Solstice върху шията с медена на цвят висулка под ключиците']
 },
 'f4a9b472-cbec-4f6a-b9c4-13ac00b0d2d4':{
  revision:1798489363692,name:'Vesper',
  nl:['Vesper – handgemaakte halsketting in lila en violet','Voor Vesper weefde Galline fijne kraaltjes tussen doorschijnende vormen in lila en violet. Een unieke halsketting, met de hand gemaakt in België.','Halsketting Vesper in lila en diepviolet op een lichte halsbuste','Detail van Vesper met fijne rijen kraaltjes tussen doorschijnende paarse stukjes','Vesper rond de hals, met de paarse strengen langs de sleutelbeenderen'],
  en:['Vesper – handmade lilac and violet necklace','Galline wove fine beads between translucent lilac and violet pieces for Vesper, a one-of-a-kind necklace handmade in Belgium.','Vesper necklace in pale lilac and deep violet on a light display bust','Close-up of fine beadwork between the translucent purple pieces of Vesper','Vesper worn around the neck with violet strands following the collarbones'],
  fr:['Vesper – collier tissé à la main en lilas et violet','Pour Vesper, Galline a tissé de fines perles entre des éclats translucides lilas et violets. Un collier unique réalisé à la main en Belgique.','Collier Vesper aux nuances lilas et violet foncé sur un buste clair','Détail de Vesper, fines rangées de perles entre les éclats violets translucides','Collier Vesper porté, ses rangs violets le long des clavicules'],
  de:['Vesper – handgefertigte Halskette in Flieder und Violett','Für Vesper verwob Galline feine Perlen mit durchscheinenden Elementen in Flieder und Violett. Ein in Belgien von Hand gefertigtes Einzelstück.','Halskette Vesper in Flieder und Dunkelviolett auf einer hellen Büste','Feine Perlenreihen zwischen den durchscheinenden violetten Elementen von Vesper im Detail','Vesper am Hals mit violetten Strängen entlang der Schlüsselbeine'],
  bg:['Vesper – ръчно изработено колие в люляково и виолетово','В колието Vesper Galline вплита фини мъниста между полупрозрачни елементи в люляково и виолетово. Единствен екземпляр, изработен на ръка в Белгия.','Колие Vesper в светлолилаво и тъмновиолетово върху светла стойка','Фини редове мъниста между полупрозрачните виолетови елементи на Vesper в близък план','Колие Vesper върху шията с виолетови нанизи по линията на ключиците']
 }
}
function reviewedSEO(x,l){
 const entry=catalogCopy[x?.id]
 return entry&&entry.name===x.name&&entry.revision===Number(x.updated)?entry[l]:undefined
}
export function photoLabel(x,l,i){
 if(x.photos?.[i]?.source)return photoLabel(x.photos[i].source,l,x.photos[i].position)
 return reviewedSEO(x,l)?.[2+i]||localCopy(x,l).alt?.(i)||productName(x,l)+(i?', '+(data[l]||data.en)[3]+' '+(i+1):'')
}
export const imageURL=(x,i)=>x.photos?.[i]?.source?imageURL(x.photos[i].source,x.photos[i].position):root+'/jewel-photo?id='+encodeURIComponent(x.id)+'&i='+i+'&v='+encodeURIComponent(x.updated)
export function discover(body,l,route,x,esc,cat,url,row,related){
 const [,intro,origin,,,country]=data[l]
 const group=categories[l].split('|')[kinds.indexOf(cat)]
 const custom=reviewedSEO(x,l)
 const title=x?custom?.[0]||localCopy(x,l).title||productName(x,l):group?group+' '+country:row[0]
 const facts=x?compact([x.stones,x.materials,x.technique]):''
 const sig=signature[l]
 if(route==='/')body=body.replace(/(<a class="discover-item" href="\/(?:bg\/)?creations(?:\.html)?">[\s\S]*?<\/h2><p>)[^<]*(<\/p>)/,(_,start,end)=>start+esc(sig.caption)+end)
 const base={'/':sig.home,'/artist':sig.artist,'/creations':sig.collection}[route]||row[1]
 const desc=custom?.[1]||(x?[title+'.',sig.piece,facts||x.description]:group?[group+'.',intro]:[base]).filter(Boolean).join(' ').replace(/\s+/g,' ').trim()
 const brief=desc.length>158?desc.slice(0,155).replace(/\s+\S*$/,'').replace(/[ ·,.;]+$/,'')+'…':desc
 const org={'@type':'Organization','@id':root+'/#organization',name:'GEMIQUE',url:root+'/'}
 const artist={'@type':'Person',affiliation:{'@id':org['@id']},description:artistLine[l]||artistLine.en,'@id':root+'/artist#galline',name:'Galline',url:root+'/artist'}
 const images=x?(x.photos||[]).map((_,i)=>imageURL(x,i)):[]
 const graph=[org,artist]
 const page={'@type':route==='/artist'?'ProfilePage':!x&&['/creations','/available'].includes(route)?'CollectionPage':'WebPage','@id':url+'#page',url,name:title,inLanguage:l,description:brief,publisher:{'@id':org['@id']}}
 if(route==='/atelier' && ['nl','en'].includes(l)){
  page.mainEntity={'@type':'Service',name:l==='nl'?'Juwelen op maat met natuurstenen':'Custom natural stone jewellery',provider:{'@id':artist['@id']},brand:{'@id':org['@id']},url,description:brief}
 }
 if(route==='/artist')page.mainEntity={'@id':artist['@id']}
 if(route==='/')graph.push({'@type':'WebSite',name:'GEMIQUE',url:root+'/',publisher:{'@id':org['@id']}})
 if(x){
  const sale=x.status==='Available'
  const item={'@type':sale?'Product':'CreativeWork','@id':url+'#item',name:x.name||title,url,description:custom?.[1]||x.description||brief,image:images.length?images:undefined,material:compact([x.materials,x.stones])||undefined}
  if(sale){
   item.brand={'@type':'Brand',name:'GEMIQUE'}
   item.category=x.type||undefined
   const price=String(x.price||'').trim().replace(',','.')
   if(/^\d+(\.\d{1,2})?$/.test(price)&&Number(price)>0)item.offers={'@type':'Offer',price,priceCurrency:'EUR',availability:'https://schema.org/InStock',url,seller:{'@id':org['@id']}}
  }else{if(x.technique)item.artMedium=x.technique;item.creator={'@id':artist['@id']};item.creditText=sig.line}
  graph.push(item);page.mainEntity={'@id':item['@id']}
 }
 if(!x&&route==='/creations')body=body.replace(/<img\b[^>]*>/g,tag=>{
  const m=tag.match(/\/jewel-photo\?id=([a-f0-9-]+)&(?:amp;)?i=0&(?:amp;)?v=(\d+)/)
  const entry=m&&catalogCopy[m[1]]
  return entry?.[l]&&entry.revision===Number(m[2])?tag.replace(/alt="[^"]*"/,()=> 'alt="'+esc(entry[l][2])+'"'):tag
 })
 body=trails(body,l,route,x,esc,cat,url,graph,related)
 graph.push(page)
 const json=JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
 const head='<script type="application/ld+json">'+json+'</script><meta property="og:title" content="'+esc(title)+' | GEMIQUE"><meta property="og:description" content="'+esc(brief)+'"><meta property="og:url" content="'+esc(url)+'">'+(images.length?'<meta property="og:image" content="'+esc(images[0])+'"><meta property="og:image:alt" content="'+esc(photoLabel(x,l,0))+'">':'')
 if(group)body=body.replace(/(<main class="gm-salon">[\s\S]*?<h1>)[^<]*<\/h1>/,(_,a)=>a+esc(group)+'</h1><p style="font:16px/1.6 Georgia;color:#cec2d4;margin:0 auto 28px;max-width:48ch">'+esc(intro)+'</p>')
 return body.replace(/<title>[^<]*<\/title>/i,()=>'<title>'+esc(title)+' | GEMIQUE</title>').replace(/<meta name="description"[^>]*>/i,()=>'<meta name="description" content="'+esc(brief)+'">').replace('</head>',()=>head+'</head>')
}


