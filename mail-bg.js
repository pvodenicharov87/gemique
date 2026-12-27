const types=['Колие','Гривна','Обеци','Пръстен','Брошка','Висулка','Комплект','Друг вид']
const colors=['Черен','Бял','Лилав','Розов','Син','Зелен','Червен','Златист','Сребрист']
const stones=['Оникс','Лунен камък','Аметист','Розов кварц','Аквамарин','Малахит','Гранат','Цитрин','Лабрадорит','Турмалин','Флуорит','Рубин','Друг камък']
export function languageName(code){
 try{
  const label=new Intl.DisplayNames(['bg'],{type:'language'}).of(code==='iw'?'he':code)
  return label[0].toLocaleUpperCase('bg')+label.slice(1)
 }catch{return code||'Не е посочен'}
}
async function translate(env,value){
 const text=value.trim()
 if(!text)return 'Не е посочено'
 if(!/\p{L}/u.test(text)||/^[\p{N}\s.,–x×-]+(?:cm|mm)$/i.test(text))return text.replace(/cm$/i,'см').replace(/mm$/i,'мм')
 try{
  if(!env.GOOGLE_TRANSLATE_KEY)throw Error()
  const res=await fetch('https://translation.googleapis.com/language/translate/v2',{method:'POST',headers:{'X-Goog-Api-Key':env.GOOGLE_TRANSLATE_KEY,'Content-Type':'application/json'},body:JSON.stringify({q:[text],target:'bg',format:'text'}),signal:AbortSignal.timeout(6000)})
  if(!res.ok)throw Error()
  const item=(await res.json()).data.translations[0]
  if(item.detectedSourceLanguage==='bg')return text
  if(!item.translatedText?.trim())throw Error()
  return item.translatedText
 }catch{return 'Преводът е недостъпен. Оригинал:\n'+text}
}
export async function notification(env,record,raw){
 if(record.subject==='atelier'&&raw&&raw.length<=14000)try{
  const {type,mode,colors:cs,stones:ss,size,notes}=JSON.parse(raw)
  if(!types[type]||![0,1,2].includes(mode)||!Array.isArray(cs)||!Array.isArray(ss)||cs.length>9||ss.length>50||typeof size!=='string'||typeof notes!=='string'||size.length+notes.length>10000)throw Error()
  const lines=['Вид бижу: '+types[type]]
  if(mode===0)lines.push('Предпочитам цвят – '+cs.map(i=>colors[i]).join(', '))
  if(mode===1)lines.push('Предпочитам камък')
  if(mode===2)lines.push('Доверявам се на Galline')
  else lines.push('Избрани камъни: '+ss.map(i=>mode===0?stones[i%100]+' ('+colors[Math.floor(i/100)]+')':stones[i]).join(', '))
  const [dimension,idea]=await Promise.all([translate(env,size),translate(env,notes)])
  return [...lines,'Размер: '+dimension,'Лични предпочитания: '+idea].join('\n\n')
 }catch{}
 return translate(env,record.message)
}
