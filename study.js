if(localStorage.dark==1)document.body.classList.add('dark');
const start7=5, extraStart=9
// Positions are persistent question IDs. Append new entries only.
const catalog=[
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Растение|O‘simlik",
  "extra": 6,
  "video": [
   "ru"
  ]
 },
 {
  "grade": 8,
  "group": "grade-8",
  "title": "Органы человека|Inson a’zolari",
  "extra": 6,
  "video": [
   "ru"
  ]
 },
 {
  "grade": 9,
  "group": "grade-9",
  "title": "Клетка|Hujayra",
  "extra": 6,
  "video": [
   "ru",
   "uz"
  ]
 },
 {
  "grade": 10,
  "group": "grade-10",
  "title": "Генетика|Genetika",
  "extra": 6,
  "video": [
   "ru"
  ]
 },
 {
  "grade": 11,
  "group": "grade-11",
  "title": "Экология|Ekologiya",
  "extra": 6,
  "video": [
   "ru"
  ]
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
  "title": "Жизненные формы растений|O‘simliklarning hayotiy shakllari",
  "chapter": "I",
  "number": "3",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Зоология · Ткани животных|Zoologiya · Hayvon to‘qimalari",
  "chapter": "I",
  "number": "2",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Признаки живого|Tiriklikka xos xususiyatlar",
  "chapter": "I",
  "number": "1.1",
  "source": 26,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 8,
  "group": "grade-8",
  "title": "Путь воздуха и газообмен|Havo yo‘li va gazlar almashinuvi",
  "chapter": "I",
  "number": "1.2",
  "source": 29,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 9,
  "group": "grade-9",
  "title": "Методы биологии|Biologiyaning o‘rganish usullari",
  "chapter": "Kirish",
  "number": "0",
  "source": 10,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 10,
  "group": "grade-10",
  "title": "Уровни организации тела|Organizmning tuzilish darajalari",
  "chapter": "I",
  "number": "1.2",
  "source": 1,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 11,
  "group": "grade-11",
  "title": "Разделы экологии|Ekologiya bo‘limlari",
  "chapter": "I",
  "number": "2",
  "source": 2,
  "video": [
   "uz",
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Ботаника как наука|Botanika fan sifatida",
  "chapter": "I",
  "number": "1",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Органы цветковых растений|Gulli o‘simliklarning organlari",
  "chapter": "I",
  "number": "2",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Строение растительной клетки|O‘simlik hujayrasining tuzilishi",
  "chapter": "II",
  "number": "4",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Виды корней и корневые системы|Ildiz turlari va tizimlari",
  "chapter": "III",
  "number": "7",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Образование органических веществ в листе|Barglarda organik moddalarning hosil bo‘lishi",
  "chapter": "IV",
  "number": "27",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Развитие растительного мира на Земле|Yerda o‘simliklar dunyosining rivojlanishi",
  "chapter": "V",
  "number": "59",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Жизнедеятельность растительных клеток|O‘simlik hujayralarining hayotiy faoliyati",
  "chapter": "II",
  "number": "5",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Растительные ткани|O‘simlik to‘qimalari",
  "chapter": "II",
  "number": "6",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Внутреннее строение корня|Ildizning ichki tuzilishi",
  "chapter": "III",
  "number": "8",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Видоизменённые корни|Shakli o‘zgargan ildizlar",
  "chapter": "III",
  "number": "9",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Побег|Novda",
  "chapter": "III",
  "number": "10",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Разнообразие стеблей|Poyalarning xilma-xilligi",
  "chapter": "III",
  "number": "11",
  "source": 11,
  "video": [
   "uz",
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Почка|Kurtak",
  "chapter": "III",
  "number": "12",
  "source": 11,
  "video": [
   "uz",
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Внутреннее строение стебля|Poyaning ichki tuzilishi",
  "chapter": "III",
  "number": "13",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Формирование системы побегов|Novda tizimining shakllanishi",
  "chapter": "III",
  "number": "14",
  "source": 11,
  "video": [
   "uz",
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Внешнее строение листа|Bargning tashqi tuzilishi",
  "chapter": "III",
  "number": "15",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Простые и сложные листья|Oddiy va murakkab barglar",
  "chapter": "III",
  "number": "16",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Листорасположение|Novdada barglarning joylashishi",
  "chapter": "III",
  "number": "17",
  "source": 11,
  "video": [
   "uz",
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Внутреннее строение листа|Bargning ichki tuzilishi",
  "chapter": "III",
  "number": "18",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Видоизменения побегов|Shakli o‘zgargan novdalar",
  "chapter": "III",
  "number": "19",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Цветок как орган размножения|Gul — ko‘payish organi",
  "chapter": "III",
  "number": "20",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Разнообразие цветков|Gullarning xilma-xilligi",
  "chapter": "III",
  "number": "21",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Соцветия|To‘pgullar",
  "chapter": "III",
  "number": "22",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Плоды|Mevalar",
  "chapter": "III",
  "number": "23",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Строение семени|Urug‘ning tuzilishi",
  "chapter": "III",
  "number": "24",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Минеральное питание и корневое давление|Mineral oziqlanish va ildiz bosimi",
  "chapter": "IV",
  "number": "25",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Транспорт веществ по стеблю|Poyada moddalarning harakatlanishi",
  "chapter": "IV",
  "number": "26",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Дыхание и обмен веществ|Nafas olish va moddalar almashinuvi",
  "chapter": "IV",
  "number": "28",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Испарение воды листьями|Barglarning suv bug‘latishi",
  "chapter": "IV",
  "number": "29",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Осенние изменения у растений|O‘simliklar hayotidagi kuzgi o‘zgarishlar",
  "chapter": "IV",
  "number": "30",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Размножение растений|O‘simliklarning ko‘payishi",
  "chapter": "IV",
  "number": "31",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Опыление цветков|Gullarning changlanishi",
  "chapter": "IV",
  "number": "32",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Двойное оплодотворение|Qo‘sh urug‘lanish",
  "chapter": "IV",
  "number": "33",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Распространение плодов и семян|Meva va urug‘larning tarqalishi",
  "chapter": "IV",
  "number": "34",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Прорастание семян|Urug‘larning unishi",
  "chapter": "IV",
  "number": "35",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Растение как единый организм|O‘simlik — yaxlit organizm",
  "chapter": "IV",
  "number": "36",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Влияние экологических факторов|Ekologik omillarning ta’siri",
  "chapter": "IV",
  "number": "37",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Систематика растений|O‘simliklar sistematikasi",
  "chapter": "V",
  "number": "38",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Одноклеточные зелёные водоросли|Bir hujayrali yashil suvo‘tlar",
  "chapter": "V",
  "number": "39",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Многоклеточные зелёные водоросли|Ko‘p hujayrali yashil suvo‘tlar",
  "chapter": "V",
  "number": "40",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Бурые и красные водоросли|Qo‘ng‘ir va qizil suvo‘tlar",
  "chapter": "V",
  "number": "41",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Мхи|Yo‘sinlar",
  "chapter": "V",
  "number": "42",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Хвощи|Qirqbo‘g‘imlar",
  "chapter": "V",
  "number": "43",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Папоротники|Qirqquloqlar",
  "chapter": "V",
  "number": "44",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Голосеменные. Можжевельник|Ochiq urug‘lilar. Archa",
  "chapter": "V",
  "number": "45",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Покрытосеменные и их признаки|Yopiq urug‘lilar va ularning belgilari",
  "chapter": "V",
  "number": "46",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Семейство Розоцветные|Ra’nodoshlar oilasi",
  "chapter": "V",
  "number": "47",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Семейство Капустные|Karamdoshlar oilasi",
  "chapter": "V",
  "number": "48",
  "source": 11,
  "video": [
   "uz",
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Маревые в классификации учебника|Sho‘radoshlar oilasi",
  "chapter": "V",
  "number": "49",
  "source": 11,
  "video": [
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Мальвовые|Gulxayridoshlar",
  "chapter": "V",
  "number": "50",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Бобовые|Burchoqdoshlar",
  "chapter": "V",
  "number": "51",
  "source": 11,
  "video": [
   "uz",
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Паслёновые|Ituzumdoshlar",
  "chapter": "V",
  "number": "52",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Виноградовые|Tokdoshlar",
  "chapter": "V",
  "number": "53",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Тыквенные|Qovoqdoshlar",
  "chapter": "V",
  "number": "54",
  "source": 11,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Сложноцветные, или Астровые|Qoqio‘tdoshlar",
  "chapter": "V",
  "number": "55",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Лилейные|Loladoshlar",
  "chapter": "V",
  "number": "56",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Луковые|Piyozdoshlar",
  "chapter": "V",
  "number": "57",
  "source": 11,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 6,
  "group": "grade-6",
  "title": "Злаки, или Мятликовые|Bug‘doydoshlar yoki boshoqdoshlar",
  "chapter": "V",
  "number": "58",
  "source": 11,
  "video": [
   "uz",
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Зоология и её задачи|Zoologiya fani va uning vazifalari",
  "chapter": "I",
  "number": "1",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Обыкновенная амёба и ложноножки|Oddiy amyoba va soxta oyoqlar",
  "chapter": "II",
  "number": "3",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Жгутиковые. Эвглена и вольвокс|Xivchinlilar. Evglena va volvoks",
  "chapter": "II",
  "number": "4",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Инфузория-туфелька и споровики|Tufelka infuzoriyasi va sporalilar",
  "chapter": "II",
  "number": "5",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Пресноводная гидра|Chuchuk suv gidrasi",
  "chapter": "III",
  "number": "6",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Морские кишечнополостные|Dengiz bo‘shliqichlilari",
  "chapter": "III",
  "number": "7",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Ресничные черви. Белая планария|Kiprikli chuvalchanglar. Oq planariya",
  "chapter": "IV",
  "number": "8",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Сосальщики и ленточные черви|So‘rg‘ichlilar va tasmasimon chuvalchanglar",
  "chapter": "IV",
  "number": "9",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Круглые черви. Человеческая аскарида|To‘garak chuvalchanglar. Odam askaridasi",
  "chapter": "IV",
  "number": "10",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Разнообразие паразитических червей|Parazit chuvalchanglarning xilma-xilligi",
  "chapter": "IV",
  "number": "11",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Дождевой червь. Движение, нервная система и развитие|Yomg‘ir chuvalchangining harakati, nerv sistemasi va rivojlanishi",
  "chapter": "V",
  "number": "12",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Внутреннее строение и роль кольчатых червей|Halqali chuvalchanglarning ichki tuzilishi va ahamiyati",
  "chapter": "V",
  "number": "13",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Брюхоногие моллюски. Прудовик|Qorinoyoqli mollyuskalar. Chuchuk suv shillig‘i",
  "chapter": "VI",
  "number": "14",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Двустворчатые и головоногие моллюски|Ikki pallali va boshoyoqli mollyuskalar",
  "chapter": "VI",
  "number": "15",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Речной рак. Внешнее строение и размножение|Daryo qisqichbaqasining tashqi tuzilishi va ko‘payishi",
  "chapter": "VII",
  "number": "16",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Речной рак. Внутреннее строение|Daryo qisqichbaqasining ichki tuzilishi",
  "chapter": "VII",
  "number": "17",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Паук-крестовик. Строение и образ жизни|Butli o‘rgimchakning tuzilishi va hayot kechirishi",
  "chapter": "VII",
  "number": "18",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Разнообразие паукообразных|O‘rgimchaksimonlarning xilma-xilligi",
  "chapter": "VII",
  "number": "19",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Внешнее строение зелёной бронзовки|Yashil bronza qo‘ng‘izining tashqi tuzilishi",
  "chapter": "VII",
  "number": "20",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Внутреннее строение бронзовки|Yashil bronza qo‘ng‘izining ichki tuzilishi",
  "chapter": "VII",
  "number": "21",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Размножение и развитие насекомых|Hasharotlarning ko‘payishi va rivojlanishi",
  "chapter": "VII",
  "number": "22",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Насекомые с неполным превращением|Chala o‘zgarish bilan rivojlanadigan hasharotlar",
  "chapter": "VII",
  "number": "23",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Чешуекрылые. Бабочки и шелкопряд|Tangachaqanotlilar. Kapalaklar va ipak qurti",
  "chapter": "VII",
  "number": "24",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Перепончатокрылые. Медоносная пчела|Pardaqanotlilar. Asalari",
  "chapter": "VII",
  "number": "25",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Двукрылые. Комнатная муха|Ikki qanotlilar. Uy pashshasi",
  "chapter": "VII",
  "number": "26",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Происхождение и значение насекомых|Hasharotlarning kelib chiqishi va ahamiyati",
  "chapter": "VII",
  "number": "27",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Ланцетник и признаки хордовых|Lansetnik va xordalilarning belgilari",
  "chapter": "VIII",
  "number": "28",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Рыбы. Форма тела, скелет и плавательный пузырь|Baliqlar. Tana shakli, skelet va suzgich pufagi",
  "chapter": "VIII",
  "number": "29",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Внутреннее строение рыб|Baliqlarning ichki tuzilishi",
  "chapter": "VIII",
  "number": "30",
  "source": 7,
  "video": [
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Нервная система и органы чувств рыб|Baliqlarning nerv sistemasi va sezgi organlari",
  "chapter": "VIII",
  "number": "31",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Размножение и развитие рыб|Baliqlarning ko‘payishi va rivojlanishi",
  "chapter": "VIII",
  "number": "32",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Хрящевые рыбы|Tog‘ayli baliqlar",
  "chapter": "VIII",
  "number": "33",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Основные группы костных рыб|Suyakli baliqlarning asosiy guruhlari",
  "chapter": "VIII",
  "number": "34",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Озёрная лягушка. Скелет и движение|Ko‘l baqasi. Skeleti va harakati",
  "chapter": "VIII",
  "number": "35",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Внутреннее строение озёрной лягушки|Ko‘l baqasining ichki tuzilishi",
  "chapter": "VIII",
  "number": "36",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Развитие и разнообразие земноводных|Suvda ham quruqlikda yashovchilarning rivojlanishi va xilma-xilligi",
  "chapter": "VIII",
  "number": "37",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Прыткая ящерица. Жизнь на суше|Ildam kaltakesakning quruqlikdagi hayoti",
  "chapter": "VIII",
  "number": "38",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Чешуйчатые. Ящерицы и змеи|Tangachalilar. Kaltakesaklar va ilonlar",
  "chapter": "VIII",
  "number": "39",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Черепахи и крокодилы|Toshbaqalar va timsohlar",
  "chapter": "VIII",
  "number": "40",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Сизый голубь. Перья и полёт|Ko‘k kaptar. Patlar va parvoz",
  "chapter": "VIII",
  "number": "41",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Скелет и мышцы голубя|Ko‘k kaptarning skeleti va muskullari",
  "chapter": "VIII",
  "number": "42",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Внутренние органы и чувства птиц|Qushlarning ichki va sezgi organlari",
  "chapter": "VIII",
  "number": "43",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Развитие и происхождение птиц|Qushlarning rivojlanishi va kelib chiqishi",
  "chapter": "VIII",
  "number": "44",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Сезонные изменения в жизни птиц|Qushlarning mavsumiy hodisalarga moslanishi",
  "chapter": "VIII",
  "number": "45",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Птицы оазисов и пустынь|Voha va cho‘l qushlari",
  "chapter": "VIII",
  "number": "46",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Водоплавающие и прибрежные птицы|Suv havzalari va sohil qushlari",
  "chapter": "VIII",
  "number": "47",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Хищные птицы|Yirtqich qushlar",
  "chapter": "VIII",
  "number": "48",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Птицеводство|Parrandachilik",
  "chapter": "VIII",
  "number": "49",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Млекопитающие. Покровы, скелет и мышцы собаки|Sutemizuvchilar. Itning tana qoplami, skeleti va muskullari",
  "chapter": "VIII",
  "number": "50",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Внутреннее строение собаки|Itning ichki tuzilishi",
  "chapter": "VIII",
  "number": "51",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Размножение, развитие и происхождение млекопитающих|Sutemizuvchilarning ko‘payishi, rivojlanishi va kelib chiqishi",
  "chapter": "VIII",
  "number": "52",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Яйцекладущие и сумчатые млекопитающие|Tuxum qo‘yuvchi va xaltali sutemizuvchilar",
  "chapter": "VIII",
  "number": "53",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Рукокрылые и грызуны|Qo‘lqanotlilar va kemiruvchilar",
  "chapter": "VIII",
  "number": "54",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Хищные млекопитающие|Yirtqich sutemizuvchilar",
  "chapter": "VIII",
  "number": "55",
  "source": 7,
  "video": [
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Морские млекопитающие|Dengiz sutemizuvchilari",
  "chapter": "VIII",
  "number": "56",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Копытные млекопитающие|Tuyoqli sutemizuvchilar",
  "chapter": "VIII",
  "number": "57",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Приматы и значение млекопитающих|Primatlar va sutemizuvchilarning ahamiyati",
  "chapter": "VIII",
  "number": "58",
  "source": 7,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Домашние млекопитающие и животноводство|Sutemizuvchilar sinfiga mansub chorva mollari",
  "chapter": "VIII",
  "number": "59",
  "source": 7,
  "video": [],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Биологическая классификация|Biologik klassifikatsiya",
  "chapter": "I",
  "number": "1.2",
  "source": 26,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Определитель организмов|Organizmlar aniqlagichi",
  "chapter": "I",
  "number": "1.3",
  "source": 26,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Разнообразие клеточных организмов|Hujayraviy organizmlar xilma-xilligi",
  "chapter": "I",
  "number": "1.4",
  "source": 26,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Как различать группы животных|Hayvonot dunyosi guruhlarini ajratish",
  "chapter": "I",
  "number": "1.5",
  "source": 26,
  "video": [
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Группы растений|O‘simliklar dunyosi guruhlari",
  "chapter": "I",
  "number": "1.6",
  "source": 26,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Вирусы и клеточное строение|Viruslar va hujayraviy tuzilish",
  "chapter": "I",
  "number": "1.7",
  "source": 26,
  "video": [
   "ru",
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Углеводы, липиды и белки|Uglevodlar, lipidlar va oqsillar",
  "chapter": "II",
  "number": "2.1",
  "source": 26,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Строение ДНК|DNKning tuzilishi",
  "chapter": "II",
  "number": "2.2",
  "source": 26,
  "video": [
   "uz"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "Ферменты как биологические катализаторы|Fermentlar biologik katalizator sifatida",
  "chapter": "III",
  "number": "3.1",
  "source": 26,
  "video": [
   "ru"
  ],
  "extra": 6
 },
 {
  "grade": 7,
  "group": "grade-7",
  "title": "От чего зависит активность фермента|Ferment faolligiga ta’sir etuvchi omillar",
  "chapter": "III",
  "number": "3.2",
  "source": 26,
  "video": [],
  "extra": 6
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
     catalog[i].entry=pack.rows[i];data[i]=pack.rows[i].row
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
function el(tag,s='',parent=page){let e=document.createElement(tag);const value=()=>typeof s==='function'?s():t(s)
 e.textContent=value()
 if(typeof s==='function'||s.includes('|')){
   const text=e.firstChild
   e.translateText=()=>{if(text)text.nodeValue=value()}
 }
 parent.append(e);return e}
function btn(s,f,p){let b=el('button',s,p);b.onclick=f;return b}
const all=data.slice(0,start7).flatMap((d,i)=>[1,3,5,7].map(k=>({i,k})))
function nameOf(i){if(unitFor(i))return unitFor(i).grade+t(' класс · |-sinf · ')+t(data[i][0]);if(i>=start7)return "7 · § "+data[i][0];return (7+i)+t(' класс · |-sinf · ')+t(data[i][0])}

function unitFor(i){return units[i-extraStart]}
function unitTest(i){quiz(bankFor([i]))}
let pdf
function read7(pg,parent=page){
 if(pdf){let a=el('a',()=>t('Читать · стр. |O‘qish · bet ')+pg,parent);a.href=pdf+'#page='+pg;a.target='_blank'}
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
 if(ch!==chapter){chapter=ch;group=el('details');el('summary',()=>t('Глава |Bob ')+ch+' · '+title,group)}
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
const books={
  11:'Ботаника · 2017|Botanika · 2017',
  7:'Зоология · 2017|Zoologiya · 2017',
  26:'Биология · 7 класс · Уроки|Biologiya · 7-sinf · Darslar',
  29:'Биология · 2025|Biologiya · 2025',
  10:'Основы биологии|Biologiya asoslari',
  1:'Биология · 2022|Biologiya · 2022',
  2:'Биология · 11|Biologiya · 11'
}
const botany=['Мир растений|O‘simliklar dunyosi','Клетка — основа жизни|Hujayra — hayotning asosi','Органы цветковых растений|Gulli o‘simliklarning organlari','Жизнедеятельность растений|O‘simliklarning hayotiy faoliyati','Систематика растений|O‘simliklar sistematikasi']
const chapters={
  '26/II':'Биомолекулы|Biomolekulalar',
  '26/III':'Ферменты|Fermentlar',
  '7/II':'Одноклеточные|Bir hujayralilar',
  '7/III':'Кишечнополостные|Bo‘shliqichlilar',
  '7/V':'Кольчатые черви|Halqali chuvalchanglar',
  '7/VIII':'Хордовые|Xordalilar',
  '7/VII':'Членистоногие|Bo‘g‘imoyoqlilar',
  '7/VI':'Моллюски|Mollyuskalar',
  '7/IV':'Плоские и круглые черви|Yassi va to‘garak chuvalchanglar',
  7:'Общая характеристика животных|Hayvonlarning umumiy tavsifi',
  26:'Свойства живого и классификация|Tiriklik xususiyatlari va klassifikatsiya',
  29:'Дыхание и газообмен|Nafas olish va gazlar almashinuvi',
  10:'Введение|Kirish',1:'Молекулярная биология|Molekulyar biologiya',2:'Экология и жизнь|Ekologiya va hayot'
}
const grades=[6,7,8,9,10,11]
const gradeName=g=>g+t(' класс|-sinf')
const byGrade=g=>catalog.flatMap((c,i)=>c.grade===g&&!(i>=start7&&i<extraStart)?[i]:[])
const questionKeys=i=>[1,3,5,7,...Array.from({length:catalog[i].extra||0},(_,j)=>9+j)]
const bankFor=ids=>ids.flatMap(i=>questionKeys(i).map(k=>({i,k})))
const answerKey=(i,k)=>k<9?k:catalog[i].entry.questions[k-9].correct
const promptFor=(i,k)=>t(k<9?data[i][k+1]:catalog[i].entry.questions[k-9].text)
function exam(grade){
 const selected=grade?[grade]:shuffle([...grades])
 const pools=selected.map(g=>shuffle(bankFor(byGrade(g))))
 const list=[]
 while(list.length<20&&pools.some(pool=>pool.length)){
   for(const pool of pools)if(pool.length&&list.length<20)list.push(pool.pop())
 }
 quiz(list)
}
function menu(n){
 screen(labels[n]);refreshLanguage=()=>menu(n)
 if(n===3)btn('Все классы · 20 вопросов|Barcha sinflar · 20 savol',()=>exam())
 for(const g of grades){
   const ids=byGrade(g).filter(i=>n!==2||catalog[i].video?.includes(uz?'uz':'ru'))
   if(ids.length)btn(gradeName(g),()=>n===3?exam(g):gradeMenu(n,g,ids))
 }
}
function gradeMenu(n,g,ids){
 if(n===2)ids=byGrade(g).filter(i=>catalog[i].video?.includes(uz?'uz':'ru'))
 screen(()=>gradeName(g))
 if(n===2)refreshLanguage=()=>gradeMenu(n,g,ids)
 if(!ids.length)return noVideo()
 if(n===0)btn('Итоговый тест · 20|Yakuniy test · 20',()=>exam(g))
 const sources=[...new Set(ids.map(i=>catalog[i].source))]
 const open=source=>chapterMenu(n,g,source,ids.filter(i=>catalog[i].source===source))
 if(g===7&&n!==2)btn('Биология · 2022 · PDF|Biologiya · 2022 · PDF',n===1?book7:tests7)
 if(sources.length===1&&g!==7&&n!==0)return open(sources[0])
 for(const source of sources)btn(books[source]||'Повторение|Takrorlash',()=>open(source))
}
function noVideo(){el('p','На этом языке видео пока нет.|Bu tilda hozircha video yo‘q.')}
function chapterMenu(n,g,source,ids){
 screen(books[source]||(()=>gradeName(g)))
 if(n===2){
   refreshLanguage=()=>chapterMenu(n,g,source,ids)
   ids=byGrade(g).filter(i=>catalog[i].source===source&&catalog[i].video?.includes(uz?'uz':'ru'))
   if(!ids.length)return noVideo()
 }
 if(source===undefined)return paragraphMenu(n,()=>gradeName(g),ids)
 for(const ch of ['Kirish','I','II','III','IV','V','VI','VII','VIII']){
   const group=ids.filter(i=>catalog[i].chapter===ch).sort((a,b)=>parseFloat(catalog[a].number)-parseFloat(catalog[b].number))
   if(!group.length)continue
   const title=()=>(ch==='Kirish'?'':ch+' · ')+t(source===11?botany[['I','II','III','IV','V'].indexOf(ch)]:chapters[source+'/'+ch]||chapters[source])
   btn(title,()=>paragraphMenu(n,title,group))
 }
}
function paragraphMenu(n,title,ids){
 screen(title)
 if(n===2){
   const {grade,source,chapter}=catalog[ids[0]]
   refreshLanguage=()=>paragraphMenu(n,title,ids)
   const visible=byGrade(grade).filter(i=>catalog[i].source===source&&catalog[i].chapter===chapter&&catalog[i].video?.includes(uz?'uz':'ru'))
   if(!visible.length)return noVideo()
   ids=visible.sort((a,b)=>parseFloat(catalog[a].number)-parseFloat(catalog[b].number))
 }
 if(n===0&&ids.length>1)btn('Тест по главе|Bob bo‘yicha test',()=>quiz(shuffle(bankFor(ids)).slice(0,20)))
 for(const i of ids){
   const num=catalog[i].number
   btn(()=>(num&&num!=='0'?'§ '+num+' · ':'')+t(data[i][0]),()=>n===0?unitTest(i):lesson(i,n))
 }
}
function lesson(i,n){
 if(needsContent([i],()=>lesson(i,n)))return
 const entry=catalog[i].entry
 screen(()=>nameOf(i))
 refreshLanguage=()=>lesson(i,n)
 const video=entry.videos?.[uz?'uz':'ru']
 if(n===2&&!video)noVideo()
 if(n===2&&video){
   const a=el('a')
   a.textContent=video.title+' · '+video.channel+' ↗'
   a.href=video.url
   a.target='_blank'
   a.rel='noopener noreferrer'
 }
 if(entry.intro)el('p',entry.intro)
 for(let k=1;k<9;k+=2)el('p',t(data[i][k])+' — '+t(data[i][k+1]))
 for(const line of entry.body||[])el('p',line)
 btn(labels[0],()=>unitTest(i))
}
function shuffle(a){for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function quiz(list){
 if(needsContent(list.map(q=>q.i),()=>quiz(list)))return
 let started=Date.now(),items=shuffle([...list]),bad=[],idx=0
 function next(){if(idx==items.length){localStorage.errors=JSON.stringify(bad);let score=(idx-bad.length)+' / '+idx;hist.unshift(new Date().toLocaleDateString()+' · '+(idx==20?(new Set(items.map(q=>catalog[q.i].grade)).size===1?catalog[items[0].i].grade:'6–11'):unitFor(items[0].i)?unitFor(items[0].i).grade:items[0].i>=start7?"7 · PDF":items[0].i+7)+' · '+score);localStorage.results=JSON.stringify(hist)
 screen(()=>t('Верно |To‘g‘ri ')+score);let pct=Math.round(100*(idx-bad.length)/idx);page.className='result';if(pct>=75)celebrate();let ring=el('strong',pct+'%');ring.style.setProperty('--score',pct+'%');const elapsed=Math.round((Date.now()-started)/1000);el('p',()=>'+'+(idx-bad.length)*10+' XP  ·  '+elapsed+t(' сек.| soniya'));if(bad.length)btn('Повторить ошибки|Xatolarni takrorlash',()=>quiz(bad));if(bad.length)el('h3','Разбор ошибок|Xatolar tahlili')
 for(let {i,k,j} of bad){let d=data[i];el('p',()=>promptFor(i,k)+'\n✗ '+t(d[j])+'\n✓ '+t(d[answerKey(i,k)]));if(i>=start7&&i<extraStart)read7([[7,7,8,7],[37,37,37,37],[48,51,56,59],[169,169,169,169]][i-start7][(k-1)/2]);else btn(()=>nameOf(i)+' →',()=>lesson(i,1))}btn('Повторить|Takrorlash',()=>quiz(list));return}
 let {i,k}=items[idx],d=data[i];screen(()=>nameOf(i));el('p',(idx+1)+' / '+items.length);page.className="quiz";let bar=el('progress');bar.max=items.length;bar.value=idx+1;el('h3',()=>promptFor(i,k));shuffle([1,3,5,7]).forEach(j=>btn(d[j],async e=>{let b=e.currentTarget,buttons=[...page.querySelectorAll("button")];buttons.forEach(x=>x.disabled=true);try{let ok=j===answerKey(i,k);record(i,k,ok);if(!ok)bad.push({i,k,j});b.className=ok?"yes":"no";idx++;setTimeout(()=>{if(b.isConnected)next()},400)}catch{buttons.forEach(x=>x.disabled=false);el("p","Повторите попытку|Qayta urining")}}))}
 next()}
