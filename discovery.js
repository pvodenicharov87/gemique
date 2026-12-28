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
export function photoLabel(x,l,i){
 if(x.photos?.[i]?.source)return photoLabel(x.photos[i].source,l,x.photos[i].position)
 return localCopy(x,l).alt?.(i)||productName(x,l)+(i?', '+(data[l]||data.en)[3]+' '+(i+1):'')
}
export const imageURL=(x,i)=>x.photos?.[i]?.source?imageURL(x.photos[i].source,x.photos[i].position):root+'/jewel-photo?id='+encodeURIComponent(x.id)+'&i='+i+'&v='+encodeURIComponent(x.updated)
export function discover(body,l,route,x,esc,cat,url,row,related){
 const [,intro,origin,,,country]=data[l]
 const group=categories[l].split('|')[kinds.indexOf(cat)]
 const title=x?localCopy(x,l).title||productName(x,l):group?group+' '+country:row[0]
 const facts=x?compact([x.stones,x.materials,x.technique]):''
 const sig=signature[l]
 if(route==='/')body=body.replace(/(<a class="discover-item" href="\/(?:bg\/)?creations(?:\.html)?">[\s\S]*?<\/h2><p>)[^<]*(<\/p>)/,(_,start,end)=>start+esc(sig.caption)+end)
 const base={'/':sig.home,'/artist':sig.artist,'/creations':sig.collection}[route]||row[1]
 const desc=(x?[title+'.',sig.piece,facts||x.description]:group?[group+'.',intro]:[base]).filter(Boolean).join(' ').replace(/\s+/g,' ').trim()
 const brief=desc.length>158?desc.slice(0,155).replace(/\s+\S*$/,'').replace(/[ ·,.;]+$/,'')+'…':desc
 const org={'@type':'Organization','@id':root+'/#organization',name:'GEMIQUE',url:root+'/'}
 const artist={'@type':'Person',affiliation:{'@id':org['@id']},description:artistLine[l]||artistLine.en,'@id':root+'/artist#galline',name:'Galline',url:root+'/artist'}
 const images=x?(x.photos||[]).map((_,i)=>imageURL(x,i)):[]
 const graph=[org,artist]
 const page={'@type':route==='/artist'?'ProfilePage':!x&&['/creations','/available'].includes(route)?'CollectionPage':'WebPage','@id':url+'#page',url,name:title,inLanguage:l,description:brief,publisher:{'@id':org['@id']}}
 if(route==='/artist')page.mainEntity={'@id':artist['@id']}
 if(route==='/')graph.push({'@type':'WebSite',name:'GEMIQUE',url:root+'/',publisher:{'@id':org['@id']}})
 if(x){
  const sale=x.status==='Available'
  const item={'@type':sale?'Product':'CreativeWork','@id':url+'#item',name:x.name||title,url,description:x.description||brief,image:images.length?images:undefined,material:compact([x.materials,x.stones])||undefined}
  if(sale){
   item.brand={'@type':'Brand',name:'GEMIQUE'}
   item.category=x.type||undefined
   const price=String(x.price||'').trim().replace(',','.')
   if(/^\d+(\.\d{1,2})?$/.test(price)&&Number(price)>0)item.offers={'@type':'Offer',price,priceCurrency:'EUR',availability:'https://schema.org/InStock',url,seller:{'@id':org['@id']}}
  }else{if(x.technique)item.artMedium=x.technique;item.creator={'@id':artist['@id']};item.creditText=sig.line}
  graph.push(item);page.mainEntity={'@id':item['@id']}
 }
 body=trails(body,l,route,x,esc,cat,url,graph,related)
 graph.push(page)
 const json=JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
 const head='<script type="application/ld+json">'+json+'</script><meta property="og:title" content="'+esc(title)+' | GEMIQUE"><meta property="og:description" content="'+esc(brief)+'"><meta property="og:url" content="'+esc(url)+'">'+(images.length?'<meta property="og:image" content="'+esc(images[0])+'">':'')
 if(group)body=body.replace(/(<main class="gm-salon">[\s\S]*?<h1>)[^<]*<\/h1>/,(_,a)=>a+esc(group)+'</h1><p style="font:16px/1.6 Georgia;color:#cec2d4;margin:0 auto 28px;max-width:48ch">'+esc(intro)+'</p>')
 return body.replace(/<title>[^<]*<\/title>/i,()=>'<title>'+esc(title)+' | GEMIQUE</title>').replace(/<meta name="description"[^>]*>/i,()=>'<meta name="description" content="'+esc(brief)+'">').replace('</head>',()=>head+'</head>')
}


