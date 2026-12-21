---
title: "Normalizatsiya va mantiqiy loyihalash"
course: "malumotlar-bazasi"
kind: "mavzu"
number: 4
slug: "4-mavzu"
notionId: "3c1bf1d8-d31f-800e-b3d2-d98ffb0b35ce"
updated: "2026-12-18T08:15:00.000Z"
---

---

**15 daq — Muammo:** ma'lumot ortiqchaligi; kiritish, yangilash, o'chirish anomaliyalari

**20 daq — Nazariy asos:** funksional bog'liqlik (X → Y); determinant; to'liq va qisman bog'liqlik; tranzitiv bog'liqlik

**25 daq — Normal shakllar:** 1NF, 2NF, 3NF, BCNF — har biri qaysi anomaliyani bartaraf etadi

**10 daq — Dekompozitsiya:** yo'qotishsiz birlashtirish (lossless join); bog'liqlikni saqlash

**10 daq — Denormalizatsiya:** qachon oqlanadi va narxi nima

> Muhokama savoli: **JSON ustuni 1NF ni buzadimi?** Javob bir xil emas — bu talabani qoida yodlashdan trade-off o'ylashga o'tkazadi.

**Ko'nikma:** buzilgan jadvalni 3NF gacha keltira olish va har bir bosqichni asoslay olish.

---

## **Ma'ruza maqsadi**

Ma'ruza oxirida talaba:

1. ortiqcha ma'lumot qanday qilib kiritish, yangilash va o'chirish anomaliyalariga olib kelishini misolda ko'rsata oladi;
2. jadvaldagi funksional bog'liqliklarni biznes qoidalaridan aniqlab yoza oladi;
3. to'liq, qisman va tranzitiv bog'liqlikni farqlaydi;
4. jadvalning qaysi normal shaklda ekanini aniqlab, uni 1NF → 2NF → 3NF → BCNF bosqichlari bilan dekompozitsiya qila oladi;
5. dekompozitsiya yo'qotishsiz ekanini tekshira oladi;
6. denormalizatsiya qachon oqlanishini va uning narxini asoslay oladi.

**Asosiy tushunchalar**

| Atama                      | Qisqa ta'rif                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------------ |
| Normalizatsiya             | Ortiqchalik va anomaliyalarni kamaytirish uchun jadvallarni qoidalar asosida bo'lish jarayoni    |
| Anomaliya                  | Ortiqcha saqlangan ma'lumot tufayli kiritish, yangilash yoki o'chirishda yuzaga keladigan muammo |
| Funksional bog'liqlik (FB) | X → Y: X ning har bir qiymatiga Y ning aynan bitta qiymati mos keladi                            |
| Determinant                | FB ning chap tomoni (X)                                                                          |
| Qisman bog'liqlik          | Atribut kompozit kalitning faqat bir qismiga bog'liq                                             |
| Tranzitiv bog'liqlik       | Kalit → A → B: B kalitga A orqali bilvosita bog'liq                                              |
| Kalit atribut (prime)      | Biror potensial kalit tarkibiga kiruvchi atribut                                                 |
| Dekompozitsiya             | Jadvalni proyeksiyalar orqali bir nechta jadvalga bo'lish                                        |
| Yo'qotishsiz birlashtirish | Bo'lingan jadvallarni JOIN qilganda aynan asl jadval qaytadi                                     |
| Denormalizatsiya           | O'qish tezligi uchun ongli ravishda ortiqchalik qo'shish                                         |

---

## **Muammo: ortiqchalik va anomaliyalar**

3-ma'ruzadagi universitet ma'lumotlarini kimdir Excel'dan ko'chirib, bitta jadvalga yozdi:

**QAYD_XOM**

| talaba_id | fish            | guruh    | kurator     | fan_kodi | fan_nomi           | kredit | semestr | ball |
| --------- | --------------- | -------- | ----------- | -------- | ------------------ | ------ | ------- | ---- |
| 1         | Aliyev Vali     | KI-24-01 | Usmonov B.  | MB01     | Ma'lumotlar bazasi | 5      | 4       | 86   |
| 1         | Aliyev Vali     | KI-24-01 | Usmonov B.  | DS02     | Dasturlash         | 6      | 4       | 72   |
| 2         | Karimova Nodira | KI-24-01 | Usmonov B.  | MB01     | Ma'lumotlar bazasi | 5      | 4       | 91   |
| 3         | Rahimov Jasur   | KI-24-02 | Salimova D. | MB01     | Ma'lumotlar bazasi | 5      | 4       | 64   |

Bir qarashda qulay: hamma narsa bitta joyda. Ammo **ortiqchalik** bor: "Ma'lumotlar bazasi, 5 kredit" uch marta, "KI-24-01 — Usmonov B." uch marta, "Aliyev Vali" ikki marta yozilgan. 1000 talaba va 40 fan bo'lsa, bir xil fakt minglab marta takrorlanadi. Ortiqchalik uch xil anomaliyani keltirib chiqaradi:

| Anomaliya              | Nima bo'ladi                                                                | Misol                                                                                                                              |
| ---------------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Kiritish (insert)**  | Bir faktni boshqa faktsiz kiritib bo'lmaydi                                 | Yangi "Sun'iy intellekt" fanini qo'shib bo'lmaydi: unga hali talaba yozilmagan, `talaba_id` esa kalit qismi va NULL bo'lolmaydi    |
| **Yangilash (update)** | Bitta faktni ko'p joyda o'zgartirish kerak; bittasi unutilsa — nomuvofiqlik | MB01 krediti 5 dan 6 ga o'zgardi; 3 qatordan 2 tasi yangilandi, bittasi qoldi. Endi fanning krediti 5 mi yoki 6 mi?                |
| **O'chirish (delete)** | Bir faktni o'chirganda boshqa fakt ham yo'qoladi                            | Rahimov Jasur o'qishdan ketdi, qatori o'chirildi. KI-24-02 guruhi kuratori Salimova D. ekani haqidagi yagona ma'lumot ham yo'qoldi |

> Anomaliyalarning ildizi bitta: **bitta jadvalda bir nechta mustaqil fakt aralashib ketgan** (talaba haqida, fan haqida, guruh haqida, baho haqida). Normalizatsiya — har bir faktni o'z jadvaliga ajratish, shunda u faqat bir marta saqlanadi.

---

## **Nazariy asos: funksional bog'liqlik**

**Ta'rif.** R jadvalida `X → Y` ("X Y ni funksional aniqlaydi") deyiladi, agar X qiymati bir xil bo'lgan istalgan ikki qatorda Y qiymati ham albatta bir xil bo'lsa. X — **determinant**, Y — **bog'liq** atribut.

FB jadvaldagi hozirgi ma'lumotdan emas, **biznes qoidalaridan** chiqariladi (xuddi kalitlar kabi, 2-ma'ruza). Ma'lumot faqat FB ni _rad etishi_ mumkin: agar ikki qatorda `fan_kodi` bir xil, `kredit` har xil bo'lsa, `fan_kodi → kredit` bajarilmaydi.

**QAYD_XOM dagi funksional bog'liqliklar:**

1. `talaba_id → fish, guruh` (talabaning ismi va guruhi bitta)
2. `guruh → kurator` (har guruhning bitta kuratori)
3. `fan_kodi → fan_nomi, kredit`
4. `{talaba_id, fan_kodi, semestr} → ball`

Bundan potensial kalit: `{talaba_id, fan_kodi, semestr}` — u qolgan barcha atributlarni aniqlaydi va minimal.

**Bog'liqlik turlari**

| Tur              | Ta'rif                                                         | QAYD_XOM dan misol                          |
| ---------------- | -------------------------------------------------------------- | ------------------------------------------- |
| Trivial          | Y ⊆ X, har doim bajariladi                                     | `{talaba_id, fish} → fish`                  |
| To'liq (full)    | Y butun X ga bog'liq, X ning hech bir qismiga emas             | `{talaba_id, fan_kodi, semestr} → ball`     |
| Qisman (partial) | Kalit bo'lmagan atribut kompozit kalitning bir qismiga bog'liq | `fan_kodi → fan_nomi` (kalitning bir qismi) |
| Tranzitiv        | Kalit → A, A → B, A kalit emas                                 | `talaba_id → guruh → kurator`               |

> 💡 **Amaliy test:** "Agar men X ni bilsam, Y ni aniq ayta olamanmi?" Talaba ID sini bilsam, ismini aniq aytaman — FB bor. Guruh nomini bilsam, talabaning ismini aytolmayman — FB yo'q.

**Armstrong aksiomalari** (FB lardan yangi FB chiqarish qoidalari): refleksivlik (Y ⊆ X bo'lsa X → Y), to'ldirish (X → Y bo'lsa XZ → YZ), tranzitivlik (X → Y va Y → Z bo'lsa X → Z). Kalitni topish uchun atributlar to'plamining **yopilmasi** (X⁺ — X dan chiqadigan barcha atributlar) hisoblanadi: agar X⁺ jadvalning barcha atributlari bo'lsa, X super kalit.

Misol: `{talaba_id, fan_kodi, semestr}⁺` = {talaba_id, fan_kodi, semestr} → (1) fish, guruh → (2) kurator → (3) fan_nomi, kredit → (4) ball. Barcha 9 atribut chiqdi, demak bu super kalit.

---

## **Normal shakllar**

Har bir normal shakl oldingisining barcha talablarini o'z ichiga oladi va qo'shimcha shart qo'yadi: 1NF ⊃ 2NF ⊃ 3NF ⊃ BCNF.

**1NF: atomar qiymatlar**

**Shart:** har bir katakda bitta atomar qiymat; takrorlanuvchi guruhlar (`fan1, fan2, fan3` ustunlari) yo'q; qatorlarni kalit aniqlaydi.

Buzilish misoli: `TALABA(talaba_id, fish, telefonlar)` va `telefonlar = '901234567, 935550011'`. Bunda "935550011 kimning raqami?" so'rovi `LIKE '%935550011%'` ga aylanadi, bitta raqamni o'chirish esa satrni qayta yig'ishni talab qiladi.

**Yechim:** `TALABA(talaba_id, fish)` + `TALABA_TELEFON(talaba_id, telefon)`. QAYD_XOM esa 1NF da: har bir katakda bitta qiymat.

**2NF: qisman bog'liqlik yo'q**

**Shart:** 1NF + kalit bo'lmagan har bir atribut **butun** potensial kalitga to'liq bog'liq. Faqat kompozit kalitli jadvallarda buzilishi mumkin: kalit bitta ustundan iborat bo'lsa, jadval 1NF da bo'lishi bilan 2NF da ham bo'ladi.

QAYD_XOM da: `fish, guruh, kurator` faqat `talaba_id` ga, `fan_nomi, kredit` faqat `fan_kodi` ga bog'liq. Bu kiritish va yangilash anomaliyalarining sababi.

**Yechim:** har bir determinantni o'z jadvaliga ajratamiz:

- `TALABA(talaba_id, fish, guruh, kurator)`, kalit: `talaba_id`
- `FAN(fan_kodi, fan_nomi, kredit)`, kalit: `fan_kodi`
- `QAYD(talaba_id, fan_kodi, semestr, ball)`, kalit: `{talaba_id, fan_kodi, semestr}`

Endi yangi fanni talabasiz qo'shish mumkin, kredit esa bitta joyda o'zgartiriladi.

**3NF: tranzitiv bog'liqlik yo'q**

**Shart:** 2NF + kalit bo'lmagan atribut boshqa kalit bo'lmagan atributga bog'liq emas. Klassik ifoda (Bill Kent): _"har bir atribut kalitga, butun kalitga va kalitdan boshqa hech narsaga bog'liq bo'lmasligi kerak"_.

TALABA da: `talaba_id → guruh → kurator`. Kurator talabaning emas, guruhning xususiyati. Guruhning oxirgi talabasi o'chirilsa, kurator haqidagi ma'lumot yo'qoladi (o'chirish anomaliyasi).

**Yechim:**

- `GURUH(guruh, kurator)`, kalit: `guruh`
- `TALABA(talaba_id, fish, guruh)`, kalit: `talaba_id`; `guruh` endi FK

**Natija — 3NF dagi sxema:**

```sql
CREATE TABLE guruh (
    guruh    VARCHAR2(20)  PRIMARY KEY,
    kurator  VARCHAR2(100) NOT NULL
);
CREATE TABLE talaba (
    talaba_id NUMBER        PRIMARY KEY,
    fish      VARCHAR2(100) NOT NULL,
    guruh     VARCHAR2(20)  NOT NULL REFERENCES guruh (guruh)
);
CREATE TABLE fan (
    fan_kodi  VARCHAR2(10)  PRIMARY KEY,
    fan_nomi  VARCHAR2(100) NOT NULL,
    kredit    NUMBER(2)     NOT NULL
);
CREATE TABLE qayd (
    talaba_id NUMBER       REFERENCES talaba (talaba_id),
    fan_kodi  VARCHAR2(10) REFERENCES fan (fan_kodi),
    semestr   NUMBER(1),
    ball      NUMBER(3)    CHECK (ball BETWEEN 0 AND 100),
    CONSTRAINT qayd_pk PRIMARY KEY (talaba_id, fan_kodi, semestr)
);

-- Asl "Excel ko'rinishi" endi JOIN bilan olinadi (7-ma'ruza):
SELECT t.talaba_id, t.fish, g.guruh, g.kurator,
       f.fan_kodi, f.fan_nomi, f.kredit, q.semestr, q.ball
FROM   qayd q
JOIN   talaba t ON t.talaba_id = q.talaba_id
JOIN   guruh  g ON g.guruh     = t.guruh
JOIN   fan    f ON f.fan_kodi  = q.fan_kodi;
```

Uchala anomaliya yo'qoldi: fan talabasiz qo'shiladi, kredit bir joyda o'zgaradi, talaba o'chirilsa ham guruh va kurator qoladi.

**BCNF (Boyce–Codd normal shakli)**

**Shart:** har bir notrivial FB `X → Y` da X super kalit bo'lishi shart. 3NF dan farqi: 3NF kalit atributlariga bog'liqlikka ruxsat beradi, BCNF esa yo'q. Farq faqat bir nechta **kesishuvchi** potensial kalitlar bo'lganda chiqadi.

Misol: `MASLAHAT(talaba, fan, oqituvchi)`. Qoidalar: har bir o'qituvchi faqat bitta fan bo'yicha maslahat beradi; talaba har bir fan bo'yicha bitta o'qituvchiga biriktiriladi; bir fanni bir nechta o'qituvchi olib borishi mumkin.

- FB lar: `{talaba, fan} → oqituvchi`, `oqituvchi → fan`.
- Potensial kalitlar: `{talaba, fan}` va `{talaba, oqituvchi}`.
- 3NF da: `fan` kalit atribut, shuning uchun `oqituvchi → fan` 3NF ni buzmaydi.
- BCNF da emas: `oqituvchi` super kalit emas. Anomaliya: "Salimova D. — MB01" fakti har bir talaba uchun takrorlanadi; maslahat oluvchi talaba bo'lmasa, uni saqlab bo'lmaydi.

**Yechim:** `OQITUVCHI_FAN(oqituvchi, fan)` (kalit: `oqituvchi`) va `MASLAHAT(talaba, oqituvchi)` (kalit: `{talaba, oqituvchi}`).

**Narxi:** endi `{talaba, fan} → oqituvchi` qoidasini bitta jadvalda `UNIQUE` bilan himoyalab bo'lmaydi (bu atributlar turli jadvallarda), ya'ni bog'liqlik saqlanmadi. Shuning uchun amalda ko'pincha **3NF** bilan to'xtaladi va BCNF faqat bog'liqlik yo'qolmasa qo'llanadi.

**Normal shakllar xulosasi**

| Normal shakl | Talab                                              | Bartaraf etiladigan muammo                                        |
| ------------ | -------------------------------------------------- | ----------------------------------------------------------------- |
| 1NF          | Atomar qiymatlar, takrorlanuvchi guruhlar yo'q     | Ichidan qidirib, o'zgartirib bo'lmaydigan "ro'yxat" kataklar      |
| 2NF          | Kompozit kalitning bir qismiga bog'liqlik yo'q     | Kalit qismi haqidagi faktning takrorlanishi (fan nomi har bahoda) |
| 3NF          | Kalit bo'lmagan atributlar orasida bog'liqlik yo'q | Bilvosita faktlarning takrorlanishi va yo'qolishi (kurator)       |
| BCNF         | Har bir determinant super kalit                    | Kesishuvchi kalitlar holidagi qolgan anomaliyalar                 |

Undan yuqori shakllar ham bor: **4NF** (bir jadvalda ikki mustaqil ko'p qiymatli fakt bo'lmasligi, masalan talabaning telefonlari va tillari bitta jadvalda) va **5NF**. Amaliy loyihalarda 3NF/BCNF ga yetish odatda yetarli.

---

## **Dekompozitsiya**

Normalizatsiya — jadvalni bo'lish. Har qanday bo'lish ham to'g'ri emas. Yaxshi dekompozitsiyaning ikki xossasi bor.

**1. Yo'qotishsiz birlashtirish (lossless join)** — bo'lingan jadvallarni JOIN qilganda aynan asl qatorlar qaytadi, ortiqcha ("soxta") qator paydo bo'lmaydi.

**Qoida (ikki jadvalga bo'lishda):** R ni R1 va R2 ga bo'lish yo'qotishsiz, agar ularning **umumiy atributlari R1 yoki R2 ning kaliti** bo'lsa.

- To'g'ri: `TALABA(talaba_id, fish, guruh)` va `GURUH(guruh, kurator)`; umumiy atribut `guruh` — GURUH ning kaliti.
- Noto'g'ri: QAYD ni `A(talaba_id, ball)` va `B(fan_kodi, ball)` ga bo'lish; umumiy atribut `ball` hech birining kaliti emas.

| A: talaba_id | ball |
| ------------ | ---- |
| 1            | 86   |
| 2            | 86   |

| B: fan_kodi | ball |
| ----------- | ---- |
| MB01        | 86   |
| DS02        | 86   |

A ⋈ B (`ball` bo'yicha) 4 ta qator beradi: (1, MB01), (1, DS02), (2, MB01), (2, DS02). Asl jadvalda faqat 2 tasi bor edi. Qaysi biri haqiqiy ekanini endi bilib bo'lmaydi: ma'lumot "yo'qoldi", garchi qator soni ko'paygan bo'lsa ham.

**2. Bog'liqlikni saqlash (dependency preservation)** — har bir FB ni bitta jadval ichida tekshirish mumkin bo'lishi. Bu MBBT ga qoidani PK yoki UNIQUE bilan arzon nazorat qilish imkonini beradi. BCNF misolida ko'rganimizdek, ba'zan bu xossa va BCNF bir vaqtda erishilmaydi; 3NF ga esa har doim ikkala xossani saqlagan holda erishish mumkin.

---

## **Denormalizatsiya**

**Denormalizatsiya** — normallashtirilgan sxemaga o'qish tezligi uchun **ongli ravishda** ortiqchalik qo'shish. Bu normallashtirmaslik emas: avval to'g'ri sxema quriladi, keyin o'lchangan muammo uchun aniq joyda chekinish qilinadi.

**Qachon oqlanadi:**

- o'qish yozishdan ko'p marta ko'p va JOIN lar o'lchab ko'rilgan holda sekin (masalan, bosh sahifadagi "fan bo'yicha talabalar soni");
- analitik hisobotlar va ma'lumotlar ombori: yulduz sxemasi (star schema) ataylab denormallashtirilgan (15-ma'ruza);
- tarixiy qiymatni saqlash kerak: buyurtma qatoridagi `narx` mahsulot jadvalidagi narxdan nusxa olinadi, chunki narx keyin o'zgaradi. Bu aslida denormalizatsiya emas, boshqa fakt ("sotilgan paytdagi narx").

**Narxi:**

- yangilash anomaliyalari qaytadi: nusxani sinxron saqlash uchun trigger, ilova kodi yoki fon jarayon kerak;
- yozish sekinlashadi, joy ko'proq ketadi;
- xato bo'lsa, qaysi nusxa to'g'ri ekanini bilish qiyin.

**Boshqariladigan denormalizatsiya:** Oracle'da **materialized view** (PostgreSQL'da ham shunday nom) — natijasi saqlanadigan va MBBT o'zi yangilaydigan so'rov. Ortiqchalik bor, lekin uni sinxron saqlash mas'uliyati MBBT da.

```sql
CREATE MATERIALIZED VIEW fan_statistika
REFRESH COMPLETE ON DEMAND AS
SELECT fan_kodi, COUNT(*) AS talabalar_soni, AVG(ball) AS ortacha_ball
FROM   qayd
GROUP  BY fan_kodi;
```

> **Qoida:** "avval normallashtir, keyin o'lchab, kerak bo'lsa denormallashtir". Teskari tartib — "tezroq bo'ladi" deb boshidan bitta katta jadval qilish — anomaliyalarni kafolatlaydi, tezlikni esa kafolatlamaydi.

---

## **Muhokama: JSON ustuni 1NF ni buzadimi?**

Zamonaviy MBBTlar (Oracle 21c dan `JSON` tipi, PostgreSQL `jsonb`, MySQL `JSON`) ustunda JSON hujjat saqlashga imkon beradi:

```sql
CREATE TABLE talaba_profil (
    talaba_id  NUMBER PRIMARY KEY,
    sozlamalar JSON      -- {"til": "uz", "mavzu": "tungi", "telefonlar": ["90...", "93..."]}
);
```

Yagona to'g'ri javob yo'q. Bu yerda "atomar" so'zi nimani anglatishi muhim.

| "Buzmaydi" degan dalil                                                                            | "Buzadi" degan dalil                                                                                                      |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Atomarlik nisbiy: sana ham yil, oy, kundan iborat, lekin biz uni bitta qiymat deb ishlatamiz      | Agar JSON ichidagi elementlar bo'yicha qidirsak, filtrlasak, JOIN qilsak, biz ularni alohida qiymat sifatida ishlatyapmiz |
| Ilova sozlamalari kabi faqat butunlay o'qiladigan va yoziladigan ma'lumot uchun JSON bitta qiymat | `telefonlar` massivi — 1NF dagi ko'p qiymatli atributning aynan o'zi                                                      |
| MBBT JSON ni tekshiradi, indekslaydi va ichidan qidira oladi                                      | JSON ichidagi qiymatga FK, UNIQUE, CHECK qo'yish qiyin: yaxlitlikni MBBT kafolatlamaydi                                   |

**Amaliy mezon:** JSON mos keladi, agar tuzilma tez-tez o'zgarsa yoki oldindan noma'lum bo'lsa, qiymat odatda butunlay ishlatilsa va uning ichidagi qismlarga boshqa jadvallar havola qilmasa. Agar ichidagi qism bo'yicha muntazam filtr, agregatsiya, JOIN yoki yaxlitlik qoidasi kerak bo'lsa, bu qism alohida ustun yoki jadval bo'lishi kerak.

---

## **Xulosa**

- Ortiqchalik kiritish, yangilash va o'chirish anomaliyalarini keltirib chiqaradi; ularning sababi bitta jadvalda bir nechta mustaqil faktning aralashishi.
- Funksional bog'liqlik X → Y biznes qoidalaridan aniqlanadi; kalitlar va normal shakllar FB orqali ta'riflanadi.
- 1NF — atomar qiymat; 2NF — qisman bog'liqlik yo'q; 3NF — tranzitiv bog'liqlik yo'q; BCNF — har bir determinant super kalit.
- Dekompozitsiya yo'qotishsiz (umumiy atribut — bir tomonning kaliti) va iloji bo'lsa bog'liqlikni saqlaydigan bo'lishi kerak; 3NF da ikkalasi doim erishiladi.
- Denormalizatsiya — o'lchangan muammo uchun ongli chekinish; uning narxi qaytgan anomaliyalar va sinxronlash.

## **Nazorat savollari**

1. Ortiqchalik qanday qilib nomuvofiqlikka olib keladi? QAYD_XOM misolida ko'rsating.
2. Kiritish, yangilash va o'chirish anomaliyalariga bittadan misol keltiring.
3. Funksional bog'liqlik nima? Nima uchun uni jadvaldagi ma'lumotdan emas, biznes qoidalaridan aniqlash kerak?
4. To'liq, qisman va tranzitiv bog'liqlik farqini misol bilan tushuntiring.
5. Atributlar yopilmasi (X⁺) nima uchun kerak?
6. 1NF ning shartlari qanday? Uni buzuvchi ikki xil jadval tuzilishiga misol keltiring.
7. Nima uchun bitta ustunli PK ga ega jadval 1NF da bo'lsa, 2NF da ham bo'ladi?
8. 3NF qaysi anomaliyani bartaraf etadi? "Kalitga, butun kalitga va kalitdan boshqa hech narsaga" iborasini izohlang.
9. 3NF va BCNF farqi qaysi holatda paydo bo'ladi?
10. Yo'qotishsiz birlashtirish sharti nima? Yo'qotishli dekompozitsiyaga misol keltiring.
11. Bog'liqlikni saqlash nima uchun muhim?
12. Denormalizatsiya qachon oqlanadi va uning narxi nima?
13. JSON ustuni qachon o'rinli va qachon alohida jadval yaxshiroq?

## **Test savollari**

1. Yangi fanni unga hali talaba yozilmagani uchun qo'shib bo'lmaydi. Bu qaysi anomaliya? A) Yangilash   B) Kiritish   C) O'chirish   D) Parallel kirish
2. Oxirgi talaba o'chirilganda guruh kuratori haqidagi ma'lumot ham yo'qoldi. Bu qaysi anomaliya? A) Kiritish   B) Yangilash   C) O'chirish   D) Tranzaksiya
3. `X → Y` yozuvida X qanday ataladi? A) Bog'liq atribut   B) Determinant   C) Domen   D) Kortej
4. `{talaba_id, fan_kodi} → fan_nomi` bo'lsa va `fan_kodi → fan_nomi` ham bajarilsa, bu qanday bog'liqlik? A) To'liq   B) Qisman   C) Tranzitiv   D) Trivial
5. `talaba_id → guruh` va `guruh → kurator` bo'lsa, `talaba_id → kurator` qanday bog'liqlik? A) Qisman   B) Trivial   C) Tranzitiv   D) To'liq
6. `telefonlar = '901234567, 935550011'` ustuni qaysi normal shaklni buzadi? A) 1NF   B) 2NF   C) 3NF   D) BCNF
7. 2NF qaysi bog'liqlikni taqiqlaydi? A) Tranzitiv   B) Qisman   C) Trivial   D) Ko'p qiymatli
8. 3NF qaysi bog'liqlikni taqiqlaydi? A) Kalit bo'lmagan atributning boshqa kalit bo'lmagan atributga bog'liqligi   B) Kalitga to'liq bog'liqlik   C) Trivial bog'liqlik   D) Atomar qiymatlar
9. BCNF sharti qanday? A) Har bir determinant super kalit   B) Faqat atomar qiymatlar   C) Qisman bog'liqlik yo'q   D) Jadvalda kamida ikki kalit
10. Kalit bitta ustundan iborat bo'lgan 1NF dagi jadval albatta qaysi shaklda bo'ladi? A) 2NF   B) 3NF   C) BCNF   D) 4NF
11. R(A, B, C) ni R1(A, B) va R2(B, C) ga bo'lish qachon yo'qotishsiz? A) Doimo   B) B R1 yoki R2 ning kaliti bo'lsa   C) A R2 ning kaliti bo'lsa   D) Hech qachon
12. Qaysi normal shaklga har doim yo'qotishsiz va bog'liqlikni saqlagan holda erishish mumkin? A) BCNF   B) 3NF   C) 4NF   D) 5NF
13. Denormalizatsiya nima? A) Normallashtirishni o'rganmaslik   B) O'qish tezligi uchun ongli ravishda ortiqchalik qo'shish   C) Jadvallarni o'chirish   D) Indekslarni olib tashlash
14. Natijasi saqlanadigan va MBBT o'zi yangilaydigan so'rov qanday ataladi? A) View   B) Materialized view   C) Trigger   D) Sequence
15. Qaysi holatda JSON ustuni alohida jadvalga qaraganda o'rinliroq? A) Ichidagi qiymatlarga boshqa jadvallar FK bilan havola qilsa   B) Ichidagi qism bo'yicha doimiy JOIN kerak bo'lsa   C) Tuzilma oldindan noma'lum va qiymat odatda butunlay ishlatilsa   D) Hech qachon
<details>
<summary>Javoblar (ko'rish uchun bosing)</summary>

1–B, 2–C, 3–B, 4–B, 5–C, 6–A, 7–B, 8–A, 9–A, 10–A, 11–B, 12–B, 13–B, 14–B, 15–C.

</details>

## **Mustaqil ish uchun topshiriq**

Poliklinika jadvali berilgan: `QABUL(bemor_id, bemor_fish, bemor_tel, shifokor_id, shifokor_fish, mutaxassislik, xona, sana, vaqt, tashxis, dori_nomlari)`. Qoidalar: shifokorning bitta mutaxassisligi va bitta doimiy xonasi bor; bemor bir kunda bir shifokorga bir marta yoziladi; bir qabulda bir nechta dori yoziladi. (1) Barcha funksional bog'liqliklarni yozing. (2) Potensial kalitni toping. (3) Jadvalni bosqichma-bosqich 1NF, 2NF, 3NF ga keltiring, har bir bosqichda qaysi bog'liqlik bartaraf etilganini yozing. (4) Dekompozitsiya yo'qotishsiz ekanini asoslang. (5) 3-ma'ruzadagi o'z modelingizni ham shu tarzda tekshiring.

## **Adabiyotlar va manbalar**

1. Silberschatz A., Korth H., Sudarshan S. Database System Concepts, 7-nashr, 7-bob (Relational Database Design): [https://db-book.com/slides-dir/](https://db-book.com/slides-dir/)
2. Kent W. A Simple Guide to Five Normal Forms in Relational Database Theory, 1983: [https://www.bkent.net/Doc/simple5.htm](https://www.bkent.net/Doc/simple5.htm)
3. GeeksforGeeks. Normal Forms in DBMS: [https://www.geeksforgeeks.org/dbms/normal-forms-in-dbms/](https://www.geeksforgeeks.org/dbms/normal-forms-in-dbms/)
4. LearnSQL. What Is Database Normalization: [https://learnsql.com/blog/normalization-in-sql/](https://learnsql.com/blog/normalization-in-sql/)
5. Oracle Database Concepts. Materialized Views: [https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/partitions-views-and-other-schema-objects.html](https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/partitions-views-and-other-schema-objects.html)
6. Моргунов Е. П. PostgreSQL. Основы языка SQL (sxemani loyihalash va JSON tiplari bo'limlari).
7. Allen Teylor. Boshlovchilar uchun SQL. Gold Print Press, 2026.
