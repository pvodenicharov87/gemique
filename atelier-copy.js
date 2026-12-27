import {reviewed} from './reviewed.js'
export const [T,S,A,N]=['8694ce0b-6a2c-400f-abca-ff87fef65fd7','07968761-34a9-4ca2-96d7-46089a2c0c51','ce9311e2-e552-4e0f-8485-f74098ab4ecf','478656e6-3bab-44fe-b39c-a95cc6b63b22']
const versions={[T]:1798318746609,[S]:1798317174756,[A]:1798315162293,[N]:1798313705735}
const original=[...reviewed.keys()]
const locales=['nl','en','fr','de','bg']
const names=['Thalassa','Thalassa Set','Aubade','Nocturne']
const captions=[
['Halsketting met diepblauwe hanger','Deep blue pendant necklace','Collier à pendentif bleu profond','Halskette mit tiefblauem Anhänger','Колие с тъмносиня висулка'],
['Blauwe halsketting en oorbellen','Blue necklace and earrings','Collier bleu et boucles d’oreilles','Blaue Halskette mit Ohrringen','Синьо колие с обеци'],
['Roze armband met bijpassende oorbellen','Pink bracelet and earrings set','Bracelet rose et boucles d’oreilles','Rosa Armband mit Ohrringen','Розова гривна с обеци'],
['Handgemaakte halsketting met zwarte onyx','Handmade black onyx necklace','Collier artisanal en onyx noir','Handgefertigte Halskette mit schwarzem Onyx','Ръчно изработено колие с черен оникс']]
const dutch=[
'Thalassa dankt haar naam aan het Griekse woord voor zee. Fijne kraaltjes omlijsten het diepblauwe, gefacetteerde hart van de hanger. Aan één kant voegde Galline kleinere blauwe accenten toe. Onderaan bewegen drie blaadjes mee met de halsketting. Eén ervan licht turquoise op.',
'De diepblauwe hanger van Thalassa is omrand met fijne kraaltjes. Onderaan waaieren drie blaadjes uit, van inktblauw tot turquoise. Galline laat die vormen en kleuren terugkomen in de oorbellen. Zo herken je in beide juwelen dezelfde beweging.',
'Een aubade is een lied bij het aanbreken van de dag. Rond de zachtroze kernen weefde Galline rijen framboosrode kraaltjes. Daartussen vangen kleine groepjes doorschijnende kralen het licht. Het ritme van ronde en langwerpige kralen keert terug in zowel de armband als de oorbellen.',
'Het diepe zwart van de onyx geeft Nocturne haar rustige uitstraling. Galline omrandde elke ovale steen met fijne, handgeweven kraaltjes. De kleine lichtpuntjes in het kralenwerk tekenen de contouren van de stenen af. In het midden hangt een langwerpige ovale steen.']
const alts=[
[
'Diepblauwe hanger met drie bladvormige druppels aan een lichte kralenketting|Deep blue pendant with three leaf-shaped drops on a pale beaded strand|Pendentif bleu profond à trois feuilles sur un collier de perles claires|Tiefblauer Anhänger mit drei Blättern an einer hellen Perlenkette|Тъмносиня висулка с три листа на светъл наниз',
'Twee handen houden de ketting aan weerszijden van de hanger vast|Two hands holding the necklace on either side of the pendant|Deux mains tiennent le collier de part et d’autre du pendentif|Zwei Hände halten die Kette beiderseits des Anhängers|Две ръце държат колието от двете страни на висулката',
'De volledige halsketting op een donkerblauwe buste|Full necklace on a dark blue display bust|Collier entier sur un buste bleu nuit|Gesamte Halskette auf einer dunkelblauen Büste|Цялото колие върху тъмносин бюст',
'Detail van de blauwe facetten en de kralenrand rond de hanger|Close view of blue facets and the beaded pendant border|Détail des facettes bleues et du pourtour en perles|Blaue Facetten und Perlenrand des Anhängers im Detail|Сини фасети и мънистена рамка на висулката отблизо'],
[
'Halsketting en twee bijpassende blauwe oorbellen op een beige buste|Necklace and matching blue earrings on a beige bust|Collier et boucles bleues assorties sur un buste beige|Halskette und passende blaue Ohrringe auf einer beigen Büste|Колие и две сини обеци върху бежов бюст',
'Blauwe oorbellen met turquoise accenten op een metalen standaard|Blue earrings with turquoise accents on a metal stand|Boucles bleues aux touches turquoise sur un support métallique|Blaue Ohrringe mit türkisfarbenen Akzenten am Metallständer|Сини обеци с тюркоазени акценти на метална стойка',
'Blauwe hanger en oorbellen samen op een hoge lichte buste|Blue pendant and earrings displayed together on a tall ivory bust|Pendentif bleu et boucles sur un grand buste ivoire|Blauer Anhänger und Ohrringe auf einer hohen hellen Büste|Синя висулка и обеци върху висок светъл бюст'],
[
'Roze kralenarmband met twee bijpassende oorbellen ernaast|Pink beaded bracelet beside two matching earrings|Bracelet de perles roses et boucles assorties côte à côte|Rosa Perlenarmband neben zwei passenden Ohrringen|Розова гривна от мъниста до две еднакви обеци',
'Detail van het lichtroze midden tussen framboosrode kralen|Pale pink centre framed in raspberry-red beads, close up|Détail du centre rose pâle bordé de perles framboise|Hellrosa Mitte im Rahmen aus himbeerroten Perlen|Светлорозов център в рамка от малиновочервени мъниста',
'Twee oorbellen met roze midden en puntige onderrand|Pair of earrings with pink centres tapering to a point|Deux boucles à cœur rose terminées en pointe|Zwei spitz zulaufende Ohrringe mit rosa Mitte|Две обеци с розов център и заострен долен край',
'Uiteinde van de armband met kralenpatroon en metalen sluiting|Beadwork and metal clasp at the end of the bracelet|Tissage et fermoir métallique au bout du bracelet|Perlenmuster und Metallverschluss am Armbandende|Плетка и метална закопчалка в края на гривната'],
[
'Zwarte onyxketting met ovale hanger voor een sieradendoosje|Black onyx necklace with an oval pendant in front of a jewellery box|Collier en onyx noir à pendentif ovale devant un écrin|Schwarze Onyxkette mit ovalem Anhänger vor einem Schmuckkästchen|Колие с черен оникс и овална висулка пред кутия за бижута',
'Voorzijde met twee ovale stenen en een hangende onyx in het midden|Front view of two oval stones above a central onyx drop|Deux pierres ovales au-dessus de la goutte centrale en onyx|Zwei ovale Steine über dem mittleren Onyxanhänger|Два овални камъка над централната висулка от оникс',
'Fijne zwarte kralen en sluiting op het deksel van het doosje|Small black beads and clasp across the box lid|Petites perles noires et fermoir sur le couvercle de l’écrin|Kleine schwarze Perlen und Verschluss auf dem Deckel|Дребни черни мъниста и закопчалка върху капака на кутията',
'Schuin aanzicht van de ovale onyx en de fijne kralenranden|Angled view of oval onyx stones and fine beaded borders|Vue oblique des onyx ovales et des bordures perlées|Schrägansicht der ovalen Onyxsteine mit Perlenrand|Кос изглед към овалните оникси и рамките от мъниста']]
export function preserve(x){
 if(x&&versions[x.id]===x.updated)x.photos?.forEach((p,i)=>{p.captionIndex=i})
}
export function localCopy(x,l){
 const i=[T,S,A,N].indexOf(x.id),j=locales.indexOf(l)
 if(i<0||j<0||names[i]!==x.name)return {}
 const same=x.updated===versions[x.id]
 return {title:same?x.name+' – '+captions[i][j]:null,
 description:l==='nl'&&x.description?.trim().replace(/\s+/g,' ')===original[i]?dutch[i]+' Eén keer gemaakt. Nooit herhaald.':null,
 alt:k=>{const line=alts[i][same?k:x.photos?.[k]?.captionIndex];return line?x.name+' – '+line.split('|')[j]:null}}
}
export const companions={[T]:[S,N],[S]:[N,A],[A]:[S],[N]:[S]}

