import {kind} from './salon.js'
const words={
 nl:'Home|Onze filosofie|Onze creaties|Privéatelier|De ontwerpster|Contact|Beschikbare juwelen|Halskettingen|Armbanden|Oorbellen|Ringen|Broches|Hangers|Juwelensets|Andere juwelen|Alle creaties|Ontdek ook',
 en:'Home|Our Philosophy|Our Creations|Private Atelier|The Artist|Contact|Available Exclusives|Necklaces|Bracelets|Earrings|Rings|Brooches|Pendants|Jewellery sets|Other jewellery|All creations|Related creations',
 fr:'Accueil|Notre philosophie|Nos créations|Atelier privé|L’artiste|Contact|Bijoux disponibles|Colliers|Bracelets|Boucles d’oreilles|Bagues|Broches|Pendentifs|Parures|Autres bijoux|Toutes les créations|À découvrir aussi',
 de:'Startseite|Unsere Philosophie|Unsere Kreationen|Privatatelier|Die Künstlerin|Kontakt|Verfügbare Schmuckstücke|Halsketten|Armbänder|Ohrringe|Ringe|Broschen|Anhänger|Schmucksets|Weitere Schmuckstücke|Alle Kreationen|Weitere Kreationen',
 bg:'Начало|Нашата философия|Нашите творения|Частно ателие|Авторът|Контакти|Налични творения|Колиета|Гривни|Обеци|Пръстени|Брошки|Висулки|Комплекти|Други бижута|Всички творения|Вижте още'}
export function trails(body,l,route,x,esc,cat,url,graph,related){
 if(route==='/')return body
 const w=words[l].split('|')
 const index=['/','/philosophy','/creations','/atelier','/artist','/contact','/available'].indexOf(route)
 const base='https://gemique.be'+(l==='en'?'':'/'+l)
 const crumbs=[[w[0],base+'/'],[w[index],base+route]]
 const group=route==='/creations'&&(x?kind(x):cat)
 if(group)crumbs.push([w[7+['necklace','bracelet','earrings','ring','brooch','pendant','set','other','all'].indexOf(group)],base+route+'?category='+group])
 if(x)crumbs.push([x.name||x.type||'GEMIQUE',url])
 graph.push({'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))})
 const link=([name,item])=>'<a style="color:inherit;text-decoration:underline;text-underline-offset:4px" href="'+esc(item)+'">'+esc(name)+'</a>'
 const trail='<div role="navigation" aria-label="'+esc(w[0]+' / '+w[index])+'" style="max-width:92%;margin:16px auto 4px;color:#cbbad4;text-align:center;font:13px/1.9 Georgia;overflow-wrap:anywhere">'+crumbs.map((c,i)=>i===crumbs.length-1?'<span aria-current="page">'+esc(c[0])+'</span>':link(c)).join(' <span aria-hidden="true"> / </span> ')+'</div>'
 body=body.replace(/<main\b/,()=>trail+'<main')
 if(related?.length)body=body.replace('</main>',()=>'<aside style="text-align:center;margin:32px auto;color:#ded0e5;font:18px/2 Georgia"><div>'+w[16]+'</div>'+related.map(y=>link([y.name,base+'/creations?piece='+encodeURIComponent(y.id)])).join('　·　')+'</aside></main>')
 return body
}
