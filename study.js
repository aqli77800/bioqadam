if(localStorage.dark==1)document.body.classList.add('dark');
const start7=5, extraStart=9
// Positions are persistent question IDs. Append new entries only.
const catalog=[
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Растение|O‘simlik"
 },
 {
  "grade": 8,
  "group": "grade-8",
  "title": "Органы человека|Inson a’zolari"
 },
 {
  "grade": 9,
  "group": "grade-9",
  "title": "Клетка|Hujayra"
 },
 {
  "grade": 10,
  "group": "grade-10",
  "title": "Генетика|Genetika"
 },
 {
  "grade": 11,
  "group": "grade-11",
  "title": "Экология|Ekologiya"
 },
 {
  "grade": 7,
  "group": "book-7",
  "title": "1.1"
 },
 {
  "grade": 7,
  "group": "book-7",
  "title": "2.1"
 },
 {
  "grade": 7,
  "group": "book-7",
  "title": "3.1–3.5"
 },
 {
  "grade": 7,
  "group": "book-7",
  "title": "11.4"
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Жизненные формы растений|O‘simliklarning hayotiy shakllari"
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Зоология · Ткани животных|Zoologiya · Hayvon to‘qimalari"
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Признаки живого|Tiriklikka xos xususiyatlar"
 },
 {
  "grade": 8,
  "group": "grade-8",
  "title": "Путь воздуха и газообмен|Havo yo‘li va gazlar almashinuvi"
 },
 {
  "grade": 9,
  "group": "grade-9",
  "title": "Методы биологии|Biologiyaning o‘rganish usullari"
 },
 {
  "grade": 10,
  "group": "grade-10",
  "title": "Уровни организации тела|Organizmning tuzilish darajalari"
 },
 {
  "grade": 11,
  "group": "grade-11",
  "title": "Разделы экологии|Ekologiya bo‘limlari"
 }
]
const data=catalog.map(item=>[item.title])
const units=catalog.slice(extraStart)
const topics=data.slice(start7,extraStart)
let toc
const downloads=new Map()
let navigation=0

function loadGroup(group){
 if(downloads.has(group))return downloads.get(group)
 const request=fetch('./content/'+group+'.json').then(async response=>{
   if(!response.ok)throw Error(response.status)
   const pack=await response.json()
   const ids=catalog.flatMap((item,i)=>item.group===group?[i]:[])
   for(const i of ids){
     const entry=pack.rows[i]
     if(entry?.row?.length!==9||entry.row[0]!==catalog[i].title||
        !entry.row.every(x=>typeof x==='string')||(unitFor(i)&&!entry.intro))throw Error(group)
   }
   if(group==='book-7'){
     if(!pack.toc?.length)throw Error(group)
     toc=pack.toc
   }
   for(const i of ids){
     data[i]=pack.rows[i].row
     if(unitFor(i))unitFor(i).intro=pack.rows[i].intro
   }
 }).catch(error=>{downloads.delete(group);throw error})
 downloads.set(group,request)
 return request
}

function needsContent(ids,resume){
 const current=++navigation
 const missing=new Set(ids.filter(i=>data[i].length===1).map(i=>catalog[i].group))
 if(!missing.size)return false
 Promise.all([...missing].map(loadGroup)).then(()=>{
   if(current===navigation)resume()
 },()=>{
   if(current!==navigation)return
   const retry=btn('Повторить загрузку|Qayta yuklash',()=>{retry.remove();resume()})
 })
 return true
}
let uz=(new URLSearchParams(location.search).get('lang')||localStorage.lang)=='uz'
const t=s=>s.split('|')[+uz]||s.split('|')[0], hist=JSON.parse(localStorage.results||'[]')
function el(tag,s='',parent=page){let e=document.createElement(tag);e.textContent=t(s);parent.append(e);return e}
function btn(s,f,p){let b=el('button',s,p);b.onclick=f;return b}
const all=data.slice(0,start7).flatMap((d,i)=>[1,3,5,7].map(k=>({i,k})))
function nameOf(i){if(unitFor(i))return unitFor(i).grade+t(' класс · |-sinf · ')+t(data[i][0]);if(i>=start7)return "7 · § "+data[i][0];return (7+i)+t(' класс · |-sinf · ')+t(data[i][0])}

function unitFor(i){return units[i-extraStart]}
function unitTest(i){quiz([1,3,5,7].map(k=>({i,k})))}
let pdf
function read7(pg,parent=page){
 if(pdf){let a=el('a',t('Читать · стр. |O‘qish · bet ')+pg,parent);a.href=pdf+'#page='+pg;a.target='_blank'}
}
function book7(){
 if(needsContent([start7],book7))return
 
 screen('7 · Biologiya · 2022')
 let cover=el('img');cover.src='cover.jpg';cover.style.width='110px';cover.alt='Biologiya'
 el('p','Выберите PDF учебника на устройстве. Файл останется у вас.|Darslik PDF faylini tanlang. Fayl qurilmangizda qoladi.')
 let pick=el('input');pick.type='file';btn(pdf?'Заменить PDF|PDF almashtirish':'Выбрать PDF|PDF tanlash',()=>pick.click()).className='primary';pick.accept='application/pdf';pick.onchange=()=>{let f=pick.files[0];if(f?.type==='application/pdf'){if(pdf)URL.revokeObjectURL(pdf);pdf=URL.createObjectURL(f);book7()}}
 read7(1)
 btn('Тесты по книге|Darslik testlari',tests7)
 let group,chapter
 for(let [num,title,pg] of toc){
 let ch=num.split('.')[0]
 if(ch!==chapter){chapter=ch;group=el('details');el('summary',t('Глава |Bob ')+ch+' · '+title,group)}
 let line=el(pdf?'a':'p',num+'  '+title+' · '+pg,group)
 if(pdf){line.href=pdf+'#page='+pg;line.target='_blank'}
 }}
function tests7(){
 if(needsContent([start7],tests7))return
 
 screen('7 · Biologiya')
 let bank=topics.flatMap((d,j)=>[1,3,5,7].map(k=>({i:start7+j,k})))
 btn('Вся подборка · 16|Barcha savollar · 16',()=>quiz(bank))
 topics.forEach(([num],j)=>btn(num+' · '+toc.find(r=>r[0]===num.split('–')[0])[1],()=>quiz(bank.filter(q=>q.i===start7+j))))
 btn(labels[1],book7)
}
function menu(n){screen(labels[n]);if(n!=2)btn('7 · Biologiya 2022 →',n==1?book7:tests7);if(n==3)btn('Все классы · 20 вопросов|Barcha sinflar · 20 savol',()=>quiz(all))
 if(n===0||n===1)units.forEach((unit,j)=>{
   const i=extraStart+j
   btn(nameOf(i),()=>n===1?lesson(i,n):unitTest(i))
 })
 data.slice(n==2?0:1,start7).forEach((d,index)=>{let i=index+(n==2?0:1);btn(nameOf(i),()=>n==1||n==2?lesson(i,n):quiz(all.filter(q=>q.i==i)))})}
function lesson(i,n){
 if(needsContent([i],()=>lesson(i,n)))return
 screen(nameOf(i));if(unitFor(i))el("p",unitFor(i).intro);else if(n==2){let a=el('a','Найти урок на YouTube ↗|YouTube orqali izlash ↗');a.href='https://www.youtube.com/results?search_query='+encodeURIComponent(t('биология урок |biologiya dars ')+nameOf(i));a.target='_blank'}
 else el('p','Краткий конспект • PDF пока нет|Qisqa konspekt • PDF hali yo‘q')
 let d=data[i];for(let k=1;k<9;k+=2)el('p',t(d[k])+' — '+t(d[k+1]));btn(labels[0],()=>unitFor(i)?unitTest(i):quiz(all.filter(q=>q.i==i)))}
function shuffle(a){for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function quiz(list){
 if(needsContent(list.map(q=>q.i),()=>quiz(list)))return
 let started=Date.now(),items=shuffle([...list]),bad=[],idx=0
 function next(){if(idx==items.length){localStorage.errors=JSON.stringify(bad);let score=(idx-bad.length)+' / '+idx;hist.unshift(new Date().toLocaleDateString()+' · '+(idx==20?'7–11':unitFor(items[0].i)?unitFor(items[0].i).grade:items[0].i>=start7?"7 · PDF":items[0].i+7)+' · '+score);localStorage.results=JSON.stringify(hist)
 screen(t('Верно |To‘g‘ri ')+score);let pct=Math.round(100*(idx-bad.length)/idx);page.className='result';if(pct>=75)celebrate();let ring=el('strong',pct+'%');ring.style.setProperty('--score',pct+'%');el('p','+'+(idx-bad.length)*10+' XP  ·  '+Math.round((Date.now()-started)/1000)+t(' сек.| soniya'));if(bad.length)btn('Повторить ошибки|Xatolarni takrorlash',()=>quiz(bad));if(bad.length)el('h3','Разбор ошибок|Xatolar tahlili')
 for(let {i,k,j} of bad){let d=data[i];el('p',t(d[k+1])+'\n✗ '+t(d[j])+'\n✓ '+t(d[k]));if(i>=start7&&i<extraStart)read7([[7,7,8,7],[37,37,37,37],[48,51,56,59],[169,169,169,169]][i-start7][(k-1)/2]);else btn(nameOf(i)+' →',()=>lesson(i,2))}btn('Повторить|Takrorlash',()=>quiz(list));return}
 let {i,k}=items[idx],d=data[i];screen(nameOf(i));el('p',(idx+1)+' / '+items.length);page.className="quiz";let bar=el('progress');bar.max=items.length;bar.value=idx+1;el('h3',d[k+1]);shuffle([1,3,5,7]).forEach(j=>btn(d[j],async e=>{let b=e.currentTarget,buttons=[...page.querySelectorAll("button")];buttons.forEach(x=>x.disabled=true);try{let ok=j===k;record(i,k,ok);if(!ok)bad.push({i,k,j});b.className=ok?"yes":"no";idx++;setTimeout(()=>{if(b.isConnected)next()},400)}catch{buttons.forEach(x=>x.disabled=false);el("p","Повторите попытку|Qayta urining")}}))}
 next()}
