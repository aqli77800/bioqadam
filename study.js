if(localStorage.dark==1)document.body.classList.add('dark');const data=[
["Растение|O‘simlik","Корень|Ildiz","Поглощает воду из почвы|Tuproqdan suv oladi","Лист|Barg","Основной орган фотосинтеза|Asosiy fotosintez organi","Цветок|Gul","Орган полового размножения покрытосеменных|Yopiq urug‘lilarning jinsiy ko‘payish organi","Плод|Meva","Защищает семена|Urug‘larni himoya qiladi"],
["Органы человека|Inson a’zolari","Сердце|Yurak","Перекачивает кровь|Qonni haydaydi","Лёгкие|O‘pka","Обеспечивают газообмен с воздухом|Havo bilan gaz almashadi","Почки|Buyraklar","Образуют мочу|Siydik hosil qiladi","Печень|Jigar","Вырабатывает желчь|O‘t suyuqligini ishlab chiqaradi"],
["Клетка|Hujayra","Ядро|Yadro","Хранит основную часть ДНК эукариот|Eukariot DNKsining asosiy qismini saqlaydi","Рибосома|Ribosoma","Собирает белок из аминокислот|Aminokislotalardan oqsil yig‘adi","Хлоропласт|Xloroplast","Осуществляет фотосинтез у растений|O‘simlikda fotosintezni amalga oshiradi","Митохондрия|Mitoxondriya","Место цикла Кребса у животных|Hayvonlarda Krebs sikli kechadigan joy"],
["Генетика|Genetika","Аллель|Allel","Вариант гена|Gen varianti","Генотип|Genotip","Генетическая конституция организма|Organizmning genetik tarkibi","Фенотип|Fenotip","Совокупность проявившихся признаков|Namoyon bo‘lgan belgilar majmui","Мутация|Mutatsiya","Устойчивое изменение генетического материала|Genetik materialning barqaror o‘zgarishi"],
["Экология|Ekologiya","Продуцент|Produtsent","Создаёт органические вещества из неорганических|Anorganik moddalardan organik moddalar hosil qiladi","Популяция|Populyatsiya","Группа особей одного вида на общей территории|Bir hududdagi bir turga mansub individlar guruhi","Паразитизм|Parazitizm","Один живёт за счёт другого, причиняя вред|Biri boshqasi hisobiga yashab unga zarar yetkazadi","Мутуализм|Mutualizm","Взаимовыгодная связь видов|Turlar orasidagi o‘zaro foydali aloqa"]]
let uz=(new URLSearchParams(location.search).get('lang')||localStorage.lang)=='uz'
const t=s=>s.split('|')[+uz]||s.split('|')[0], hist=JSON.parse(localStorage.results||'[]')
function el(tag,s='',parent=page){let e=document.createElement(tag);e.textContent=t(s);parent.append(e);return e}
function btn(s,f,p){let b=el('button',s,p);b.onclick=f;return b}
const all=data.flatMap((d,i)=>[1,3,5,7].map(k=>({i,k})))
function nameOf(i){if(i>=start7)return "7 · § "+data[i][0];return (7+i)+t(' класс · |-sinf · ')+t(data[i][0])}

const toc=[["1.1", "Biologiya – hayot haqidagi fan", 6], ["1.2", "Tirik organizmlarning xilmaxilligi", 9], ["1.3", "Bakteriyalar. Protoktistalar. Zamburug‘lar", 12], ["1.4", "O‘simliklarning xilmaxilligi. Sporali o‘simliklar", 16], ["1.5", "Urug‘li o‘simliklar", 18], ["1.6", "Umurtqasiz hayvonlarning xilmaxilligi", 22], ["1.7", "Umurtqali hayvonlarning xilmaxilligi. Baliqlar, amfibiyalar va reptiliyalar", 26], ["1.8", "Qushlar va sutemizuvchilar", 30], ["1.9", "Amaliy mashg‘ulot. O‘simlik va hayvonot dunyosi sistematik guruhlarini o‘rganish", 35], ["2.1", "Hujayra – tirik organizmlarning tuzilish birligi", 37], ["2.2", "To‘qimalar", 40], ["2.3", "Laboratoriya mashg‘uloti: 1. Kattalashtirib ko‘rsatuvchi asboblar", 45], ["2.3b", "O‘simlik to‘qimasidan vaqtinchalik preparat tayyorlash", 46], ["3.1", "Gulli o‘simliklarning vegetativ organlari. Ildiz", 48], ["3.2", "Novda", 51], ["3.3", "Amaliy mashg‘ulot. Vegetativ organlar metamorfozini o‘rganish", 54], ["3.4", "O‘simliklarning generativ organlari. Gul", 56], ["3.5", "Meva", 59], ["3.6", "Odam va hayvonlarning organlari va organlar sistemasi", 62], ["4.1", "Tirik organizmlarning o‘z-o‘zini boshqarishi", 67], ["4.2", "Amaliy mashg‘ulot. Reflektor yoyini modellashtirish", 70], ["4.3", "Nerv sistemasi", 72], ["4.4", "Laboratoriya mashg‘uloti. Yomg‘ir chuvalchangining refleksini kuzatish", 74], ["5.1", "Organizmlarning oziqlanishi", 77], ["5.2", "Loyiha ishi. Mineral o‘g‘itlarning o‘simlik rivojiga ta’sirini o‘rganish", 81], ["5.3", "Laboratoriya mashg‘uloti. Bargda organik moddalarning hosil bo‘lishi", 82], ["5.4", "Hayvonlarning oziqlanishi", 83], ["5.5", "Odamning ovqat hazm qilish sistemasi", 87], ["5.6", "Amaliy mashg‘ulot. Ovqat hazm qilish sistemasini modellashtirish", 90], ["6.1", "Nafas olishning mohiyati. O‘simliklarning nafas olishi", 93], ["6.2", "Odam va hayvonlarning nafas olishi", 96], ["6.3", "Laboratoriya mashg‘uloti. O‘simliklarning nafas olishini o‘rganish", 99], ["6.4", "Amaliy mashg‘ulot. Fotosintez va nafas olish jarayonlarini taqqoslash", 100], ["7.1", "O‘simliklarda moddalar transporti", 102], ["7.2", "Laboratoriya mashg‘uloti. O‘simliklarda moddalar transportini o‘rganish", 105], ["7.3", "Laboratoriya mashg‘uloti. Barglarning suv bug‘latishini o‘rganish", 106], ["7.4", "Umurtqasizlarning qon aylanish sistemasi", 107], ["7.5", "Amaliy mashg‘ulot. Umurtqasizlarning qon aylanish sistemasini modellashtirish va taqqoslash", 110], ["7.6", "Umurtqalilarning qon aylanish sistemasi", 111], ["7.7", "Amaliy mashg‘ulot. Umurtqalilarning qon aylanish sistemasini modellashtirish va taqqoslash", 113], ["8.1", "Ayirish", 115], ["8.2", "Odam va hayvonlarning ayirishi", 117], ["8.3", "Amaliy mashg‘ulot. Odamning ayirish organlarini modellashtirish", 120], ["9.1", "Tirik organizmlarning harakatlanishi", 122], ["9.2", "Loyiha ishi. O‘simliklarda fototropizm, fotonastiya, geotropizm hodisalarini kuzatish", 125], ["9.3", "Umurtqasizlarning harakatlanish organlari", 128], ["9.4", "Laboratoriya mashg‘uloti. Tufelka infuzoriyasining harakatlanishini kuzatish", 131], ["9.5", "Umurtqalilarning tayanch-harakat organlari", 132], ["9.6", "Amaliy mashg‘ulot. Umurtqali hayvonlarning tayanch-harakat sistemasini modellashtirish", 137], ["10.1", "Organizmlarning ko‘payishi", 139], ["10.2", "Loyiha ishi. O‘simliklarning vegetativ ko‘payishini o‘rganish", 143], ["10.3", "O‘simliklarning individual rivojlanishi", 145], ["10.4", "Amaliy mashg‘ulot. Urug‘li o‘simliklarning hayot siklini o‘rganish", 149], ["10.5", "Hayvonlarning ko‘payishi", 150], ["10.6", "Hayvonlarning individual rivojlanishi", 154], ["10.7", "Amaliy mashg‘ulot. Hayvonlarning to‘g‘ri va noto‘g‘ri rivojlanishini qiyosiy tahlil asosida o‘rganish", 157], ["11.1", "Tur, populyatsiya", 161], ["11.2", "Amaliy mashg‘ulot. Tirik organizmlarning tashqi muhitga moslashishini o‘rganish", 164], ["11.3", "Ekosistemalar. Biosfera", 165], ["11.4", "Amaliy mashg‘ulot. Oziq zanjiri va oziq to‘ri tuzish", 169]]
const topics=[
['1.1','Ботаника|Botanika','Какая наука изучает растения?|O‘simliklarni qaysi fan o‘rganadi?','Зоология|Zoologiya','К какой области относится изучение птиц и рыб?|Qush va baliqlarni o‘rganish qaysi sohaga kiradi?','Эксперимент|Tajriba','Ученики изменили освещение у одной группы растений. Какой это метод?|O‘quvchilar bir guruh o‘simliklarning yoritilishini o‘zgartirdi. Bu qanday metod?','Наблюдение|Kuzatish','Ученик записывает время прилёта птиц, не вмешиваясь. Какой это метод?|O‘quvchi qushlarning uchib kelish vaqtini aralashmasdan qayd etdi. Bu qanday metod?'],
['2.1',...data[2].slice(1)],
['3.1–3.5',...data[0].slice(1)],
['11.4','Трава|O‘t','Кто производит органические вещества на свету в луговой цепи?|O‘tloq zanjirida kim yorug‘likda organik moddalar hosil qiladi?','Кузнечик|Chigirtka','Кто ест траву и служит пищей лягушке?|Kim o‘t yeydi va baqaga oziq bo‘ladi?','Лягушка|Baqa','Какое земноводное поедает кузнечика?|Qaysi amfibiya chigirtkani yeydi?','Змея|Ilon','Какая рептилия может съесть лягушку?|Qaysi sudralib yuruvchi baqani yeyishi mumkin?']]
const start7=data.length
data.push(...topics)
let pdf
function read7(pg,parent=page){
 if(pdf){let a=el('a',t('Читать · стр. |O‘qish · bet ')+pg,parent);a.href=pdf+'#page='+pg;a.target='_blank'}
}
function book7(){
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
 screen('7 · Biologiya')
 let bank=topics.flatMap((d,j)=>[1,3,5,7].map(k=>({i:start7+j,k})))
 btn('Вся подборка · 16|Barcha savollar · 16',()=>quiz(bank))
 topics.forEach(([num],j)=>btn(num+' · '+toc.find(r=>r[0]===num.split('–')[0])[1],()=>quiz(bank.filter(q=>q.i===start7+j))))
 btn(labels[1],book7)
}
function menu(n){screen(labels[n]);if(n!=2)btn('7 · Biologiya 2022 →',n==1?book7:tests7);if(n==3)btn('Все классы · 20 вопросов|Barcha sinflar · 20 savol',()=>quiz(all))
 data.slice(n==2?0:1,start7).forEach((d,index)=>{let i=index+(n==2?0:1);btn(nameOf(i),()=>n==1||n==2?lesson(i,n):quiz(all.filter(q=>q.i==i)))})}
function lesson(i,n){screen(nameOf(i));if(n==2){let a=el('a','Найти урок на YouTube ↗|YouTube orqali izlash ↗');a.href='https://www.youtube.com/results?search_query='+encodeURIComponent(t('биология урок |biologiya dars ')+nameOf(i));a.target='_blank'}
 else el('p','Краткий конспект • PDF пока нет|Qisqa konspekt • PDF hali yo‘q')
 let d=data[i];for(let k=1;k<9;k+=2)el('p',t(d[k])+' — '+t(d[k+1]));btn(labels[0],()=>quiz(all.filter(q=>q.i==i)))}
function shuffle(a){for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function quiz(list){let started=Date.now(),items=shuffle([...list]),bad=[],idx=0
 function next(){if(idx==items.length){localStorage.errors=JSON.stringify(bad);let score=(idx-bad.length)+' / '+idx;hist.unshift(new Date().toLocaleDateString()+' · '+(idx==20?'7–11':items[0].i>=start7?"7 · PDF":items[0].i+7)+' · '+score);localStorage.results=JSON.stringify(hist)
 screen(t('Верно |To‘g‘ri ')+score);let pct=Math.round(100*(idx-bad.length)/idx);page.className='result';if(pct>=75)celebrate();let ring=el('strong',pct+'%');ring.style.setProperty('--score',pct+'%');el('p','+'+(idx-bad.length)*10+' XP  ·  '+Math.round((Date.now()-started)/1000)+t(' сек.| soniya'));if(bad.length)btn('Повторить ошибки|Xatolarni takrorlash',()=>quiz(bad));if(bad.length)el('h3','Разбор ошибок|Xatolar tahlili')
 for(let {i,k,j} of bad){let d=data[i];el('p',t(d[k+1])+'\n✗ '+t(d[j])+'\n✓ '+t(d[k]));if(i>=start7)read7([[7,7,8,7],[37,37,37,37],[48,51,56,59],[169,169,169,169]][i-start7][(k-1)/2]);else btn(nameOf(i)+' →',()=>lesson(i,2))}btn('Повторить|Takrorlash',()=>quiz(list));return}
 let {i,k}=items[idx],d=data[i];screen(nameOf(i));el('p',(idx+1)+' / '+items.length);page.className="quiz";let bar=el('progress');bar.max=items.length;bar.value=idx+1;el('h3',d[k+1]);shuffle([1,3,5,7]).forEach(j=>btn(d[j],async e=>{let b=e.currentTarget,buttons=[...page.querySelectorAll("button")];buttons.forEach(x=>x.disabled=true);try{let ok=j===k;record(i,k,ok);if(!ok)bad.push({i,k,j});b.className=ok?"yes":"no";idx++;setTimeout(()=>{if(b.isConnected)next()},400)}catch{buttons.forEach(x=>x.disabled=false);el("p","Повторите попытку|Qayta urining")}}))}
 next()}
