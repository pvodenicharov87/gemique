import {artistLine} from './signature.js'
const updates={
 nl:['Binnenkort de eerste beschikbare stukken','We nemen per e-mail contact met je op om je idee te bespreken. Met je aanvraag plaats je geen bestelling.'],
 en:['Our first available pieces are coming soon','We’ll email you to discuss your idea. Sending an enquiry does not place an order.'],
 fr:['Nos premières pièces seront bientôt disponibles','Nous vous contacterons par e-mail pour discuter de votre idée. Votre demande ne vaut pas commande.'],
 de:['Die ersten Stücke sind bald verfügbar','Wir melden uns per E-Mail bei Ihnen, um Ihre Idee zu besprechen. Ihre Anfrage ist keine Bestellung.'],
 bg:['Очаквайте скоро първите налични бижута','Ще се свържем с вас по имейл, за да обсъдим идеята ви. Изпращането на запитване не е поръчка.']
}
const copy={
nl:[
'Laat Galline een uniek juweel met natuurstenen voor je maken',
'Galline maakt jouw juweel met de hand in België. Kies een natuursteen, vertrek van een kleur of laat de keuze aan haar. Je kunt ook een foto meesturen.',
'Hoe gaat het in zijn werk?', 'Doorloop de stappen en stuur je idee door. Galline bespreekt de details met je voor het ontwerp wordt vastgelegd.',
'Welke stenen en materialen zijn mogelijk?', 'Je kunt een voorkeur voor een edelsteen, kleur of materiaal aangeven. Galline bekijkt welke combinatie en techniek bij het ontwerp passen.',
'Hoelang duurt het?', 'De uitvoering en de beschikbaarheid van de materialen bepalen de termijn. Die spreken we per juweel met je af.',
'Wat kost het om een juweel op maat te laten maken?', 'Er is geen vaste prijs. Galline maakt een persoonlijke prijsopgave op basis van de gekozen stenen, de materialen en het handwerk.',
'Wat maakt mijn juweel uniek?', 'Een eerdere creatie kan het vertrekpunt zijn. Galline ontwerpt jouw juweel één keer en maakt nooit een identieke kopie.',
'Nieuwe creaties in wording. Elk juweel vraagt tijd. Binnenkort vind je hier de eerste beschikbare stukken.',
'Ontdek onze creaties','Liever een eigen ontwerp? Vertel Galline je idee','Soort juweel','Beschikbare juwelen'],
en:[
'Ask Galline to design a piece with natural stones for you',
'Galline makes your piece by hand in Belgium. Choose a natural stone, start with a colour or leave the choice to her. You can also share a photo.',
'How does it work?', 'Follow the steps and send your idea. Galline will discuss the details with you before finalising the design.',
'Which gemstones and materials can I choose?', 'Share your preferences for stones, colours and materials. Galline will explore which combinations and techniques suit your design.',
'How long will it take?', 'Timing depends on the work involved and the availability of materials. We agree on a timeframe for each piece with you.',
'How much does a bespoke piece cost?', 'There is no fixed price. Galline prepares an individual quote based on the stones, materials and handwork involved.',
'What makes my piece unique?', 'An existing creation can inspire yours. Galline makes each design once and never creates an identical copy.',
'New pieces are taking shape. Each one takes time. The first available creations will appear here soon.',
'Explore our creations','Prefer a bespoke piece? Share your idea with Galline','Jewellery type','Available jewellery'],
fr:[
'Un bijou sur mesure, façonné à la main en Belgique',
'Une forme, une couleur, une pierre… Racontez à Galline ce que ce bijou représente pour vous.',
'Comment procéder ?', 'Suivez les étapes et envoyez votre idée. Galline en discutera avec vous avant de finaliser le dessin.',
'Quelles pierres et matières choisir ?', 'Indiquez vos préférences de pierres, de couleurs et de matières. Galline étudiera les associations et les techniques adaptées à votre projet.',
'Quel délai prévoir ?', 'Le délai dépend du travail à réaliser et de la disponibilité des matières. Il est convenu avec vous pour chaque bijou.',
'Combien coûte un bijou sur mesure ?', 'Il n’y a pas de tarif fixe. Galline établit un devis personnalisé selon les pierres, les matières et le travail à la main nécessaire.',
'En quoi mon bijou sera-t-il unique ?', 'Une création précédente peut inspirer la vôtre. Galline ne réalise jamais deux bijoux identiques.',
'De nouvelles créations prennent forme. Chaque bijou demande du temps. Les premières pièces disponibles seront bientôt présentées ici.',
'Découvrir nos créations','Envie d’un bijou sur mesure ? Parlez-en à Galline','Type de bijou','Pièces disponibles'],
de:[
'Schmuck nach Maß, in Belgien von Hand gefertigt',
'Eine Form, eine Farbe oder ein Stein kann der Anfang sein. Erzählen Sie Galline, was das Schmuckstück für Sie bedeuten soll.',
'Wie läuft die Anfrage ab?', 'Folgen Sie den Schritten und senden Sie Ihre Idee. Galline bespricht die Einzelheiten mit Ihnen, bevor der Entwurf feststeht.',
'Welche Steine und Materialien kommen infrage?', 'Nennen Sie Ihre Lieblingssteine, Farben und Materialien. Galline prüft, welche Kombinationen und Techniken zum Entwurf passen.',
'Wie lange dauert die Fertigung?', 'Der Zeitaufwand und die Verfügbarkeit der Materialien bestimmen die Dauer. Den Zeitrahmen vereinbaren wir individuell mit Ihnen.',
'Was kostet eine Maßanfertigung?', 'Es gibt keinen Festpreis. Galline erstellt ein individuelles Angebot je nach Steinen, Materialien und handwerklichem Aufwand.',
'Was macht mein Schmuckstück einzigartig?', 'Ein früheres Werk kann als Inspiration dienen. Galline fertigt jeden Entwurf nur einmal an.',
'Neue Kreationen entstehen. Jedes Schmuckstück braucht Zeit. Bald finden Sie hier die ersten verfügbaren Unikate.',
'Unsere Kreationen entdecken','Lieber ein eigenes Design? Teilen Sie Galline Ihre Idee mit','Schmuckart','Verfügbare Unikate'],
bg:[
'Бижу по поръчка, изработено на ръка в Белгия',
'Започнете с форма, цвят или камък. Разкажете на Galline какво искате да изразите с бижуто си.',
'Как протича поръчката?', 'Преминете през стъпките и изпратете идеята си. Galline ще обсъди с вас детайлите, преди да уточните окончателния дизайн.',
'Какви камъни и материали мога да избера?', 'Посочете предпочитаните камъни, цветове и материали. Galline ще прецени кои съчетания и техники са подходящи за вашия дизайн.',
'Колко време отнема изработката?', 'Срокът зависи от сложността на изработката и наличността на материалите. Уточняваме го с вас за всяко бижу поотделно.',
'Колко струва бижу по поръчка?', 'Няма фиксирана цена. Galline подготвя индивидуална оферта според избраните камъни, материалите и необходимия ръчен труд.',
'Какво прави бижуто ми уникално?', 'Предишно творение може да вдъхнови вашето. Galline изработва всеки дизайн само веднъж и никога не го повтаря идентично.',
'Нови творения се оформят в ателието. Всяко бижу изисква време. Скоро тук ще откриете първите налични модели.',
'Разгледайте нашите творения','Предпочитате собствен дизайн? Споделете идеята си с Galline','Вид бижу','Налични бижута']}
export function enhance(body,route,state){
 const c=copy[state.lang]
 body=body.replace(/<a [^>]*href="\/admin"[^>]*>[\s\S]*?<\/a>/g,'').replace(/<footer>GEMIQUE[^<]*<\/footer>/g,'<footer>GEMIQUE</footer>')
 .replace(/<link rel="icon"[^>]*>/,'<link rel="icon" sizes="96x96" href="/favicon.ico">')
 if(route==='/')body=body.replace(/(<a class="discover-item" href="\/(?:bg\/)?available(?:\.html)?">[\s\S]*?<\/a>)(<a class="discover-item" href="\/(?:bg\/)?atelier(?:\.html)?">[\s\S]*?<\/a>)/,'$2$1')
 if(!c)return body
 const [soon,after]=updates[state.lang]
 if(route==='/'&&state.stock===false)body=body.replace(/(<a class="discover-item" href="\/(?:bg\/)?available(?:\.html)?">[\s\S]*?<\/h2><p>)[^<]*/,(_,start)=>start+soon)
 if(route==='/artist')body=body.replace(/<\/h1>/,'</h1><p style="max-width:45ch;margin:1em auto;line-height:1.6">'+artistLine[state.lang]+'</p>')
 if(route==='/')body=body.replace(/(<a class="discover-item" href="\/(?:bg\/)?atelier(?:\.html)?">[\s\S]*?<\/h2><p>)[^<]*/,(_,start)=>start+c[0])
 if(route==='/available'&&state.empty){
 state.emptyMeta=[c[16],c[12]]
 body=body
 .replace(/(<h1>)[^<]*<\/h1><p>[^<]*<\/p>/,'<h1>'+c[16]+'</h1>')
 .replace(/<p class="collection-empty">[^<]*<\/p>/,'<div style="max-width:34em;line-height:1.75;margin:2em auto"><p>'+c[12]+'</p><p><a class="gm-link" href="/creations">'+c[13]+'</a></p><p><a class="gm-link" href="/atelier">'+c[14]+'</a></p></div>')
 }
 body=body.replace('class="atelier-note"','class="atelier-note" hidden')
 .replace(/(<template id="gm-atelier">[\s\S]*?<form[^>]*>)/,'$1<p style="line-height:1.6">'+after+'</p>')
 .replace('GEMIQUE · PRIVATE ATELIER',state.lang==='bg'?'GEMIQUE · ЧАСТНО АТЕЛИЕ':'GEMIQUE · PRIVATE ATELIER')
 if(route==='/atelier'){
 const examples = {
  nl: ['Een juweel op maat met natuursteen','Laat je inspireren door twee eerdere halskettingen van Galline', 'Nocturne met zwarte onyx', 'Solstice met agaat en citrien', 'Galline maakt elk ontwerp maar één keer. Na je aanvraag bespreekt ze je idee met je via e-mail.'],
  en: ['Custom natural stone jewellery','Take inspiration from two necklaces in Galline’s portfolio', 'Nocturne in black onyx', 'Solstice in agate and citrine', 'Galline never repeats a design. After you enquire, she’ll email you to discuss your idea.']
 }[state.lang]
 if(examples){
  const [heading,lead,onyx,agate,next]=examples
  const and=state.lang==='nl'?'en':'and'
  const inspiration=`<h2 style="font:normal 1.4rem/1.35 Georgia">${heading}</h2><p>${lead}: <a class="gm-link" href="/creations?piece=478656e6-3bab-44fe-b39c-a95cc6b63b22">${onyx}</a> ${and} <a class="gm-link" href="/creations?piece=b3d7f8e6-52f4-46ef-86c7-c01d2f9eeeea">${agate}</a>. ${next}</p>`
  body=body.replace('</main>',()=>'<section class="atelier-info">'+inspiration+'</section></main>')
 }
 const faq=[2,4,6,8,10].map(i=>'<details><summary><h2>'+c[i]+'</h2></summary><p>'+c[i+1]+(i===2?' '+after:'')+'</p></details>').join('')
 body=body.replace(/(<h1>[^<]*<\/h1>)<p>[^<]*<\/p>/,'$1<p style="max-width:48ch;margin:1em auto;line-height:1.6">'+c[1]+'</p>')
 .replace('<h2 id="step-title"></h2>','<h2 id="step-title">'+c[15]+'</h2>')
 .replace('</main>','<section class="atelier-info">'+faq+'<p><a class="gm-link" href="/creations">'+c[13]+' ↗</a></p></section></main>')
 .replace('</head>','<style>.atelier-info{width:min(88%,640px);margin:2em auto 4em;text-align:left;line-height:1.65}.atelier-info details{border-top:1px solid #55435d;padding:1em 0}.atelier-info summary{cursor:pointer;color:#dbc9e7}.atelier-info summary h2{display:inline;font:normal 1.12rem/1.5 Georgia;letter-spacing:normal}.atelier-info p{color:#ddd3df}</style></head>')
 }
 return body
}
