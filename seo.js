import {discover} from './discovery.js'
export const core=['nl','en','fr','de','bg']
export const prefix=c=>core.includes(c)&&c!=='en'?'/'+c:''
const pages=['/','/philosophy','/creations','/atelier','/artist','/contact','/available']
const copy={
nl:[
['Handgemaakte juwelen met natuurstenen uit België', 'Galline maakt elk juweel met de hand in België. Ontdek haar unieke creaties met natuurstenen of vertel haar welk juweel je op maat wilt laten maken.'],
['Onze visie op unieke juwelen','Lees hoe Galline kleur, edelstenen en fijn kralenwerk samenbrengt in juwelen waarvan er telkens maar één bestaat.'],
['Unieke juwelen van Galline','Bekijk de handgemaakte juwelen van Galline per collectie. Ontdek de stenen, materialen en technieken achter elk ontwerp.'],
['Een juweel op maat met natuursteen in België', 'Van zwarte onyx tot warme citrien. Bekijk eerdere ontwerpen en deel je idee met Galline voor een uniek juweel op maat, met de hand gemaakt in België.'],
['Galline, de ontwerpster achter GEMIQUE','Maak kennis met Galline en ontdek hoe haar liefde voor edelstenen en ambacht vorm krijgt in haar juwelen.'],
['Contact met het juwelenatelier','Stel een vraag over een juweel of bespreek je idee voor een persoonlijk ontwerp met het atelier van GEMIQUE in België.'],
['Beschikbare handgemaakte juwelen','Bekijk welke unieke juwelen van Galline momenteel verkrijgbaar zijn en ontdek de prijs en details van elk stuk.']],
en:[
['Handmade Natural Stone Jewellery from Belgium', 'Explore one-of-a-kind jewellery handmade by Galline in Belgium. Browse past creations or request a custom piece inspired by a natural stone you love.'],
['Our Philosophy','Explore how Galline combines gemstones, colour and intricate beadwork to create each design only once.'],
['One-of-a-Kind Jewellery by Galline','Explore handcrafted jewellery by collection and discover the gemstones, materials and techniques behind each piece.'],
['Custom Gemstone Jewellery in Belgium', 'Explore necklaces with onyx, agate and citrine. Share a stone, colour or sketch with Galline to enquire about a one-of-a-kind piece handmade in Belgium.'],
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
export function metadata(body,lang,route,piece,esc,cat,url,related,emptyMeta){
 const row=emptyMeta||copy[lang]?.[pages.indexOf(route)]
 if(!row)return body
 return discover(body,lang,route,piece,esc,cat,url,row,related)
}
const dutch=new Map(Object.entries({
 'HOME':'Home','OUR PHILOSOPHY':'Onze filosofie','OUR CREATIONS':'Onze creaties','AVAILABLE EXCLUSIVES':'Beschikbare juwelen','THE PRIVATE ATELIER':'Privéatelier','THE ARTIST':'De ontwerpster','THE ARTIST BEHIND GEMIQUE':'De ontwerpster achter GEMIQUE',
 'Created once.':'Eén keer gemaakt.','Never repeated.':'Nooit herhaald.','The art of being unique':'De kunst van het unieke','Discover the essence of GEMIQUE':'Ontdek wat GEMIQUE kenmerkt','A legacy of unique artistry':'Unieke juwelen, met de hand gemaakt in België','Available Exclusives':'Beschikbare juwelen','Exceptional pieces awaiting their owner':'Ontdek welke unieke stukken nog beschikbaar zijn','The Private Atelier':'Privéatelier','Where inspiration becomes art':'Waar jouw idee vorm krijgt','Discover the artist':'Maak kennis met Galline',
 'Back':'Terug','Previous':'Vorige','Next':'Volgende','Jewellery set':'Juwelenset','Sets':'Juwelensets','Type':'Soort juweel','Ask about this creation':'Stel een vraag over dit juweel','Request a creation inspired by this piece':'Laat je inspireren door dit juweel en vraag je eigen ontwerp aan','All languages':'Alle talen','Search languages':'Zoek een taal'
}))
for(const [en,nl] of [
 [
  "The Art of Being Unique",
  "De kunst van het unieke"
 ],
 [
  "Luxury is not about having more. It is about having something truly yours.",
  "Luxe is voor ons een juweel dat helemaal bij je past."
 ],
 [
  "At GEMIQUE, we believe that true beauty lies in individuality. In a world where almost everything can be reproduced, we choose a different path.",
  "Bij GEMIQUE begint schoonheid bij wat jou uniek maakt. Daarom maken we van elk ontwerp maar één exemplaar."
 ],
 [
  "Nature never creates two identical treasures. Neither do we.",
  "Ook in de natuur zijn geen twee edelstenen precies gelijk."
 ],
 [
  "Every creation is individually designed and meticulously handcrafted, bringing together the natural beauty of gemstones, carefully selected materials and artistic imagination.",
  "De kleur, vorm en glans van een steen geven Galline een eerste idee. Ze kiest er de materialen bij en werkt het ontwerp met de hand uit, kraal voor kraal."
 ],
 [
  "One creation. One edition. 1/1.",
  "Eén ontwerp. Eén exemplaar. 1/1."
 ],
 [
  "Once a piece finds its owner, its design will never be recreated by our artist. Its journey with GEMIQUE ends, and a new story begins.",
  "Zodra een juweel het atelier verlaat, begint het verhaal van de drager. Galline maakt hetzelfde ontwerp nooit opnieuw."
 ],
 [
  "Exclusivity is not an additional feature of our jewellery. It is the very essence of our existence.",
  "Die belofte ligt aan de basis van GEMIQUE."
 ],
 [
  "GEMIQUE is not simply about wearing jewellery. It is about owning something that expresses your individuality.",
  "Zo draag je een juweel dat iets over jou vertelt."
 ],
 [
  "Created once. Never repeated.",
  "Eén keer gemaakt. Nooit herhaald."
 ],
 [
  "MEET THE ARTIST",
  "Maak kennis met Galline"
 ],
 [
  "The Artist Behind GEMIQUE",
  "De ontwerpster achter GEMIQUE"
 ],
 [
  "For Galline, creating jewellery is more than craftsmanship — it is a form of art and personal expression.",
  "Galline drukt zich uit in kleur, vorm en het ritme van kleine kralen. Juwelen maken is haar ambacht en haar kunst."
 ],
 [
  "Inspired by the natural beauty of gemstones, their colours, shapes and distinctive character, she transforms nature's materials into exquisite creations with an identity of their own.",
  "Elke edelsteen heeft een eigen karakter. Soms is het de diepte van een kleur die haar treft, soms de manier waarop het licht over een facet glijdt."
 ],
 [
  "Every piece is the result of imagination, patience, precision and attention to the smallest detail. Entirely handcrafted, it carries the individual signature of its artist.",
  "Van het eerste idee tot het laatste detail werkt Galline met geduld en precisie. In het fijne handwerk herken je haar persoonlijke stijl."
 ],
 [
  "Her work embraces one fundamental philosophy — true uniqueness needs no repetition.",
  "Voor Galline is een ontwerp af zodra het één keer is gemaakt."
 ],
 [
  "Every GEMIQUE creation exists as a single edition. Rather than being part of a mass-produced collection, it is an individual work of art, destined to become part of its owner's story.",
  "Van elk GEMIQUE-juweel bestaat dan ook maar één exemplaar. Het krijgt een eigen verhaal bij de persoon die het draagt."
 ],
 [
  "One artist. One inspiration. One unrepeatable creation.",
  "Eén ontwerpster. Eén ingeving. Eén uniek juweel."
 ],
 [
  "BACK TO HOME",
  "Terug naar de startpagina"
 ],
 [
  "Tell us which piece caught your eye or share your idea for a creation by Galline.",
  "Welk juweel trok je aandacht? Vertel ons erover of deel je idee voor een ontwerp van Galline."
 ],
 [
  "We keep your details for 90 days to respond to your enquiry. Sending a request does not place an order.",
  "We bewaren je gegevens 90 dagen om je vraag te beantwoorden. Met dit formulier plaats je geen bestelling."
 ],
 [
  "Jewellery shipping and maintenance",
  "Verzending en onderhoud van juwelen"
 ],
 [
  "A bespoke creation",
  "Een juweel op maat"
 ],
 [
  "General enquiry",
  "Algemene vraag"
 ],
 [
  "Your name",
  "Je naam"
 ],
 [
  "Jewellery type",
  "Soort juweel"
 ],
 [
  "Other",
  "Andere"
 ],
 [
  "Send enquiry",
  "Verstuur je vraag"
 ]
])dutch.set(en,nl)
export function editorial(t,lang){
 const edits={
 nl:{'Gemique home':'GEMIQUE – Home'},
 de:{'Gemique home':'GEMIQUE – Startseite','HOME':'Startseite','THE ARTIST':'Die Künstlerin','Discover the artist':'Entdecken Sie die Künstlerin','AVAILABLE EXCLUSIVES':'Verfügbare Unikate','Available Exclusives':'Verfügbare Unikate','One artist. One inspiration. One unrepeatable creation.':'Eine Künstlerin. Eine Inspiration. Ein Unikat.'},
 fr:{'Gemique home':'GEMIQUE – Accueil','HOME':'Accueil','AVAILABLE EXCLUSIVES':'Pièces disponibles','Available Exclusives':'Pièces disponibles','Discover the artist':'Découvrir l’artiste','One artist. One inspiration. One unrepeatable creation.':'Une artiste. Une inspiration. Une création unique.'}
 }[lang]
 if(!edits)return t
 const original=t
 t=s=>Object.hasOwn(edits,s.trim())?edits[s.trim()]:original(s).replace(/Galline ,/g,'Galline,').replace(/Galline Geduld/g,'Gallines Geduld')
 if(lang!=='nl')return t
 return s=>dutch.has(s.trim())?s.replace(s.trim(),()=>dutch.get(s.trim())):t(s)
}

