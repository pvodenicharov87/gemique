export const core=['nl','en','fr','de','bg']
export const prefix=c=>core.includes(c)&&c!=='en'?'/'+c:''
const pages=['/','/philosophy','/creations','/atelier','/artist','/contact','/available']
const copy={
nl:[
['Handgemaakte juwelen uit België','Ontdek de unieke juwelen van Galline. Elk stuk wordt in België met de hand gemaakt, van de eerste steen tot de laatste kraal.'],
['Onze visie op unieke juwelen','Lees hoe Galline kleur, edelstenen en fijn kralenwerk samenbrengt in juwelen waarvan er telkens maar één bestaat.'],
['Unieke juwelen van Galline','Bekijk de handgemaakte juwelen van Galline per collectie. Ontdek de stenen, materialen en technieken achter elk ontwerp.'],
['Juwelen op maat in België','Kies een juweel, een kleur en je favoriete stenen. Deel je ideeën met Galline voor een uniek ontwerp op maat.'],
['Galline, de ontwerpster achter GEMIQUE','Maak kennis met Galline en ontdek hoe haar liefde voor edelstenen en ambacht vorm krijgt in haar juwelen.'],
['Contact met het juwelenatelier','Stel een vraag over een juweel of bespreek je idee voor een persoonlijk ontwerp met het atelier van GEMIQUE in België.'],
['Beschikbare handgemaakte juwelen','Bekijk welke unieke juwelen van Galline momenteel verkrijgbaar zijn en ontdek de prijs en details van elk stuk.']],
en:[
['Handmade Jewellery from Belgium','Discover one-of-a-kind jewellery by Galline. Each piece is handcrafted in Belgium, from the first stone to the last bead.'],
['Our Philosophy','Explore how Galline combines gemstones, colour and intricate beadwork to create each design only once.'],
['One-of-a-Kind Jewellery by Galline','Explore handcrafted jewellery by collection and discover the gemstones, materials and techniques behind each piece.'],
['Bespoke Jewellery in Belgium','Choose colours, stones and a jewellery style. Share your ideas with Galline for a piece designed just for you.'],
['Galline, the Artist Behind GEMIQUE','Meet Galline and discover the craft behind her handmade gemstone jewellery in Belgium.'],
['Contact the Jewellery Atelier','Ask about a creation or discuss a bespoke jewellery design with the GEMIQUE atelier in Belgium.'],
['Available Handmade Jewellery','Discover the unique creations by Galline currently available, with prices and details for each piece.']],
fr:[
['Bijoux faits main en Belgique','Découvrez les bijoux de Galline. Chaque pièce est unique et façonnée à la main en Belgique.'],
['Notre philosophie','Découvrez comment Galline associe pierres, couleurs et perles pour créer des bijoux uniques.'],
['Les bijoux uniques de Galline','Parcourez les collections et découvrez les pierres, les matières et les techniques de chaque création.'],
['Bijoux sur mesure en Belgique','Choisissez vos pierres et vos couleurs et confiez à Galline votre idée de bijou sur mesure.'],
['Galline, créatrice de GEMIQUE','Rencontrez Galline et découvrez son travail artisanal autour des pierres et des perles.'],
['Contacter l’atelier','Posez une question sur un bijou ou évoquez votre projet avec notre atelier en Belgique.'],
['Bijoux disponibles','Découvrez les pièces uniques actuellement disponibles et leurs prix.']],
de:[
['Handgefertigter Schmuck aus Belgien','Entdecken Sie Schmuck von Galline. Jedes Stück ist ein in Belgien von Hand gefertigtes Unikat.'],
['Unsere Philosophie','Erfahren Sie, wie Galline Farben, Edelsteine und feine Perlenarbeit zu Unikaten verbindet.'],
['Schmuckunikate von Galline','Entdecken Sie die Kollektionen und erfahren Sie mehr über die Materialien und Techniken jedes Schmuckstücks.'],
['Schmuck nach Maß aus Belgien','Wählen Sie Farben und Steine und teilen Sie Galline Ihre Ideen für ein individuelles Schmuckstück mit.'],
['Galline, die Künstlerin hinter GEMIQUE','Lernen Sie Galline und ihre Arbeit mit Edelsteinen und Perlen kennen.'],
['Kontakt zum Atelier','Fragen Sie nach einem Schmuckstück oder besprechen Sie Ihren Entwurf mit unserem Atelier in Belgien.'],
['Verfügbare Schmuckstücke','Entdecken Sie die verfügbaren Unikate von Galline mit Preisen und Details.']],
bg:[
['Ръчно изработени бижута от Белгия','Открийте уникалните бижута на Galline. Всяко от тях се изработва на ръка в Белгия в единствен екземпляр.'],
['Нашата философия','Вижте как Galline съчетава цветове, камъни и фина плетка от мъниста в неповторими бижута.'],
['Уникални бижута от Galline','Разгледайте колекциите и открийте камъните, материалите и техниките зад всяко бижу.'],
['Бижута по поръчка в Белгия','Изберете цветове и камъни и споделете с Galline идеята си за лично бижу.'],
['Galline, авторът зад GEMIQUE','Запознайте се с Galline и нейното изкуство да създава бижута от камъни и мъниста.'],
['Контакти с ателието','Попитайте за конкретно бижу или обсъдете своя идея с ателието на GEMIQUE в Белгия.'],
['Налични бижута','Вижте наличните бижута на Galline с цените и детайлите на всяко творение.']]}
export function metadata(body,lang,route,piece,esc){
 const row=copy[lang]?.[pages.indexOf(route)]
 if(!row)return body
 const title=piece?[piece.name,piece.type].filter(Boolean).join(' – ')||row[0]:row[0]
 const desc=piece?.description?.trim().replace(/\s+/g,' ')||row[1]
 const brief=desc.length>158?desc.slice(0,155).replace(/\s+\S*$/,'')+'…':desc
 return body.replace(/<title>[^<]*<\/title>/i,()=>'<title>'+esc(title)+' | GEMIQUE</title>').replace(/<meta name="description"[^>]*>/i,()=>'<meta name="description" content="'+esc(brief)+'">')
}
const dutch=new Map(Object.entries({
 'HOME':'Home','OUR PHILOSOPHY':'Onze filosofie','OUR CREATIONS':'Onze creaties','AVAILABLE EXCLUSIVES':'Beschikbare juwelen','THE PRIVATE ATELIER':'Privéatelier','THE ARTIST':'De ontwerpster','THE ARTIST BEHIND GEMIQUE':'De ontwerpster achter GEMIQUE',
 'Created once.':'Eén keer gemaakt.','Never repeated.':'Nooit herhaald.','The art of being unique':'De kunst van het unieke','Discover the essence of GEMIQUE':'Ontdek wat GEMIQUE kenmerkt','A legacy of unique artistry':'Unieke juwelen, met de hand gemaakt in België','Available Exclusives':'Beschikbare juwelen','Exceptional pieces awaiting their owner':'Ontdek welke unieke stukken nog beschikbaar zijn','The Private Atelier':'Privéatelier','Where inspiration becomes art':'Waar jouw idee vorm krijgt','Discover the artist':'Maak kennis met Galline',
 'Back':'Terug','Previous':'Vorige','Next':'Volgende','Jewellery set':'Juwelenset','Sets':'Juwelensets','Type':'Soort juweel','Ask about this creation':'Stel een vraag over dit juweel','Request a creation inspired by this piece':'Laat je inspireren door dit juweel en vraag je eigen ontwerp aan','All languages':'Alle talen','Search languages':'Zoek een taal'
}))
export function editorial(t,lang){
 if(lang!=='nl')return t
 return s=>dutch.has(s.trim())?s.replace(s.trim(),()=>dutch.get(s.trim())):t(s)
}
