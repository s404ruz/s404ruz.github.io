---
title: "Saqlash va indekslar"
course: "malumotlar-bazasi"
kind: "mavzu"
number: 10
slug: "10-mavzu"
notionId: "437bf1d8-d31f-810b-b8db-cbc857e5609a"
updated: "2026-12-18T08:16:00.000Z"
---

---

**20 daq — Saqlash tuzilishi:** sahifa (blok) va qator tuzilishi; heap jadval; qator manzili; to'liq skanerlash narxi

**20 daq — Indeks turlari:** indeks nima; B-tree; Hash; GIN (Oracle: Oracle Text / JSON search index); unique index

**15 daq — Kompozit va covering index:** kompozit indeks; ustunlar tartibi va chapdan boshlanish qoidasi; covering index / index-only scan

**15 daq — Selektivlik:** selektivlik nima; qachon indeks yordam beradi va qachon to'liq skanerlash tezroq

**10 daq — Indeksning narxi:** INSERT/UPDATE sekinlashishi; qachon indeks kerak emas; **nima uchun har bir ustunga indeks qo'yish yomon g'oya**

**Ko'nikma:** berilgan so'rovlar uchun qaysi ustunlarga va qaysi tartibda indeks kerakligini asoslay olish.

_Amaliyotga:_ bir xil so'rovni 10 000 va 5 000 000 qatorli jadvalda ishlatib ko'rsatish.

---

## **Ma'ruza maqsadi**

Ma'ruza oxirida talaba:

1. jadval ma'lumoti diskda bloklar (sahifalar) ko'rinishida qanday saqlanishini va qator manzili nima ekanini tushuntira oladi;
2. to'liq skanerlash va indeks orqali qidirish narxini bloklar soni bilan solishtira oladi;
3. B-tree indeksning tuzilishini chizib, qidiruv qanday ishlashini ko'rsatadi; Hash, bitmap va inverted (GIN) indekslar qachon kerakligini biladi;
4. kompozit indeksda ustunlar tartibini "chapdan boshlanish" qoidasi bo'yicha tanlaydi;
5. selektivlik asosida indeks foydali yoki foydasiz ekanini baholaydi;
6. indeksning yozish, joy va texnik xizmat narxini hisobga olib, ortiqcha indeksdan qochadi.

**Asosiy tushunchalar**

| Atama                                         | Qisqa ta'rif                                                                                                       |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Blok (sahifa, page)                           | Disk va xotira o'rtasida o'qiladigan eng kichik birlik; Oracle va PostgreSQL'da odatda 8 KB, MySQL InnoDB'da 16 KB |
| Heap jadval                                   | Qatorlar hech qanday tartibsiz, bo'sh joy bor bloklarga yoziladigan jadval                                         |
| Qator manzili                                 | Qatorning fizik joyi: Oracle'da ROWID, PostgreSQL'da ctid                                                          |
| To'liq skanerlash (full table scan, seq scan) | Jadvalning barcha bloklarini o'qib, har bir qatorni tekshirish                                                     |
| Indeks                                        | Ustun qiymatidan qator manziliga tez o'tish uchun alohida, tartiblangan tuzilma                                    |
| B-tree                                        | Muvozanatlangan daraxt ko'rinishidagi indeks; tenglik, diapazon va saralash uchun                                  |
| Kompozit indeks                               | Bir nechta ustun bo'yicha indeks                                                                                   |
| Covering index                                | So'rovga kerak bo'lgan barcha ustunlarni o'z ichiga olgan indeks; jadvalga murojaat kerak emas                     |
| Selektivlik                                   | Shart jadvalning qancha qismini tanlashi: kichik ulush — yuqori selektivlik                                        |

---

## **Saqlash tuzilishi**

**Blok (sahifa)**

MBBT diskdan alohida qatorlarni emas, **bloklarni** o'qiydi. Bitta qator kerak bo'lsa ham, u turgan butun blok (8 KB) xotiraga (buffer cache) yuklanadi. Shuning uchun so'rov tezligining asosiy o'lchovi — **nechta blok o'qildi**.

Blok tuzilishi (soddalashtirilgan):

- **sarlavha** — blok raqami, qaysi jadvalga tegishli, tranzaksiya ma'lumotlari;
- **qatorlar katalogi** — blok ichidagi har bir qator qayerdan boshlanishi;
- **bo'sh joy** — yangi qatorlar va mavjudlarining kattalashishi uchun;
- **qatorlar** — har biri o'z sarlavhasi va ustun qiymatlari bilan.

**Hisob-kitob:** `talaba` qatori o'rtacha 200 bayt bo'lsa, 8 KB blokka taxminan 35–40 qator sig'adi. 5 000 000 talaba ≈ 130 000 blok ≈ 1 GB.

**Heap jadval**

Oddiy `CREATE TABLE` heap jadval yaratadi: yangi qator bo'sh joyi bor birinchi mos blokka yoziladi. Qatorlar PK bo'yicha ham, kiritilgan vaqt bo'yicha ham tartiblanmagan (2-ma'ruzadagi "relyatsiyada qatorlar tartibi yo'q" g'oyasining fizik tomoni).

- **Oracle:** standart — heap; muqobil — **indeks bilan tashkil etilgan jadval** (IOT, `ORGANIZATION INDEX`), unda qatorlar PK bo'yicha B-tree ichida saqlanadi.
- **MySQL InnoDB:** har bir jadval aslida PK bo'yicha tartiblangan B-tree (clustered index).
- **PostgreSQL:** faqat heap.

**Qator manzili**

Har bir qatorning fizik manzili bor. Oracle'da u `ROWID`: ma'lumot obyekti, fayl, blok va blok ichidagi qator raqami.

```sql
SELECT ROWID, employee_id, last_name
FROM   hr.employees
WHERE  employee_id = 100;
-- ROWID ko'rinishi: AAAR5pAAMAAAADNAAA (obyekt + fayl + blok + qator)
```

ROWID — qatorga eng tez yo'l: aynan bitta blokni o'qish. Indeks aynan shu manzillarni saqlaydi.

**To'liq skanerlash narxi**

Indeks bo'lmasa, `WHERE pasport = 'AB1234567'` uchun MBBT jadvalning **barcha** 130 000 blokini o'qib, har bir qatorni tekshiradi. Natija bitta qator bo'lsa ham. Jadval 10 barobar o'ssa, vaqt ham taxminan 10 barobar o'sadi — chiziqli bog'liqlik.

> Kichik jadvalda (10 000 qator, ~300 blok) to'liq skanerlash millisekundlar oladi va sezilmaydi. Muammo jadval o'sganda paydo bo'ladi: kecha tez ishlagan so'rov bir yildan keyin sekundlab ishlaydi. Shuning uchun indekslash haqida **ma'lumot hajmi bilan** o'ylash kerak.

---

## **Indeks turlari**

**Indeks nima?** Kitob oxiridagi alfavit ko'rsatkichiga o'xshash: "normalizatsiya — 87, 112-betlar". Butun kitobni varaqlash o'rniga ko'rsatkichdan sahifa raqamini topib, to'g'ridan-to'g'ri o'sha betni ochasiz. MB indeksi: **ustun qiymati → qator manzili (ROWID)** juftliklarining tartiblangan tuzilmasi.

```sql
CREATE INDEX talaba_pasport_ix ON talaba (pasport);
```

Indeks jadvaldan alohida obyekt: o'z bloklari bor, joy egallaydi, jadval o'zgarganda MBBT uni avtomatik yangilaydi. So'rov matni o'zgarmaydi: indeksdan foydalanish yoki yo'qligini optimizator hal qiladi (2-ma'ruzadagi fizik ma'lumot mustaqilligi).

**B-tree indeks**

Eng ko'p ishlatiladigan tur; `CREATE INDEX` standart bo'yicha B-tree yaratadi.

```mermaid
graph TD
    R["Ildiz blok: ... | M | ..."] --> B1["Shox blok: A ... L"]
    R --> B2["Shox blok: M ... Z"]
    B1 --> L1["Barg: Abdullayev ROWID, Aliyev ROWID ..."]
    B1 --> L2["Barg: Karimova ROWID, Kim ROWID ..."]
    B2 --> L3["Barg: Rahimov ROWID, Salimova ROWID ..."]
    B2 --> L4["Barg: Tosheva ROWID, Usmonov ROWID ..."]
    L1 -.-> L2 -.-> L3 -.-> L4
```

- **Ildiz (root)** va **shox (branch)** bloklar — yo'naltiruvchi kalitlar: "M dan kichik — chapga".
- **Barg (leaf)** bloklar — tartiblangan (qiymat, ROWID) juftliklari; barglar o'zaro ikki tomonlama bog'langan, shuning uchun diapazonni ketma-ket o'qish mumkin.
- **Muvozanatlangan:** ildizdan istalgan bargacha masofa bir xil.
- Bitta blokda yuzlab kalit bo'lgani uchun daraxt juda "past": millionlab qator uchun balandlik 3–4.

**Qidiruv narxi:** `WHERE pasport = 'AB1234567'` — ildiz → shox → barg (3 blok) + jadvaldagi qator (1 blok) = **4 blok**. To'liq skanerlashda 130 000 blok edi. Jadval 10 barobar o'sganda B-tree balandligi ko'pi bilan bittaga oshadi (logarifmik o'sish).

**B-tree qaysi shartlarga yordam beradi:**

| Shart                         | Yordam beradimi       | Izoh                                                             |
| ----------------------------- | --------------------- | ---------------------------------------------------------------- |
| `= 'AB1234567'`               | Ha                    | Bitta yo'l                                                       |
| `BETWEEN`, `&lt;`, `&gt;`     | Ha                    | Birinchi bargni topib, ketma-ket o'qish                          |
| `LIKE 'Ali%'`                 | Ha                    | Boshlanishi ma'lum — diapazon                                    |
| `LIKE '%iyev'`                | Yo'q                  | Boshlanishi noma'lum, tartibdan foyda yo'q                       |
| `ORDER BY` indekslangan ustun | Ha                    | Barglar allaqachon tartiblangan, saralash shart emas             |
| `UPPER(fish) = ...`           | Yo'q (oddiy indeks)   | Indeksda `fish` saqlangan, `UPPER(fish)` emas — 11-ma'ruza       |
| `IS NULL`                     | Oracle'da odatda yo'q | Oracle B-tree hamma ustunlari NULL bo'lgan qatorlarni saqlamaydi |

**Hash indeks**

Qiymatdan xesh-funksiya bilan "savat" raqami hisoblanadi. Faqat **tenglik** (`=`) uchun; diapazon va saralashga yordam bermaydi. PostgreSQL'da `CREATE INDEX ... USING HASH`; Oracle'da alohida hash indeks yo'q, o'rniga hash klasterlar bor; amalda B-tree deyarli har doim yetarli.

**Bitmap indeks** (Oracle) — har bir noyob qiymat uchun bitlar qatori: "1 — bu qatorda shu qiymat bor". Qiymatlari kam (jins, holat, viloyat) va kam o'zgaradigan analitik jadvallar uchun (15-ma'ruza). Ko'p yoziladigan OLTP jadvallarda ishlatilmaydi: blokirovka muammolari keltiradi.

**Inverted indeks: GIN va uning Oracle'dagi muqobillari**

B-tree "butun qiymat" bo'yicha ishlaydi. Matn ichidagi so'z, JSON ichidagi kalit yoki massiv elementi bo'yicha qidirish uchun **teskari (inverted) indeks** kerak: "element → u uchragan qatorlar ro'yxati" (kitob ko'rsatkichining aynan o'zi).

| Vazifa                                       | PostgreSQL             | Oracle                                                                    |
| -------------------------------------------- | ---------------------- | ------------------------------------------------------------------------- |
| JSON ichidan qidirish                        | `GIN` indeks (`jsonb`) | JSON search index: `CREATE SEARCH INDEX ... FOR JSON`                     |
| Matndagi so'z bo'yicha to'liq matnli qidiruv | `GIN`  • `tsvector`    | Oracle Text: `CREATE INDEX ... INDEXTYPE IS CTXSYS.CONTEXT` va `CONTAINS` |
| Massiv elementlari                           | `GIN`                  | (massivlar odatda alohida jadvalda)                                       |

```sql
-- Oracle Text: izohlar ichidan so'z bo'yicha qidirish
CREATE INDEX fan_tavsif_tx ON fan (tavsif) INDEXTYPE IS CTXSYS.CONTEXT;
SELECT fan_kodi, nomi FROM fan WHERE CONTAINS(tavsif, 'indeks') > 0;
```

**Unique indeks**

Yagonalikni ta'minlovchi indeks. `PRIMARY KEY` va `UNIQUE` cheklovlari e'lon qilinganda MBBT avtomatik unique indeks yaratadi (5-ma'ruza) — aynan shu sababli PK bo'yicha qidiruv doim tez. Shuni bilish kerak: PK va UNIQUE ustunlarga qo'lda qo'shimcha indeks qo'yish shart emas.

```sql
-- Qaysi indekslar bor (ma'lumotlar lug'atidan)
SELECT i.index_name, i.index_type, i.uniqueness, c.column_name, c.column_position
FROM   user_indexes i
JOIN   user_ind_columns c ON c.index_name = i.index_name
WHERE  i.table_name = 'TALABA'
ORDER  BY i.index_name, c.column_position;
```

---

## **Kompozit va covering indeks**

**Kompozit indeks** — bir nechta ustun bo'yicha. U telefon kitobiga o'xshaydi: avval familiya, familiya ichida ism bo'yicha tartiblangan.

```sql
CREATE INDEX qayd_fan_sem_ix ON qayd (fan_kodi, semestr, ball);
```

**Chapdan boshlanish qoidasi (leftmost prefix)**

Indeks `(fan_kodi, semestr, ball)` bo'yicha tartiblangan. U quyidagi shartlarga samarali yordam beradi:

| Shart                                                | Yordam beradimi | Nima uchun                                                              |
| ---------------------------------------------------- | --------------- | ----------------------------------------------------------------------- |
| `fan_kodi = 'MB01'`                                  | Ha              | Birinchi ustun                                                          |
| `fan_kodi = 'MB01' AND semestr = 4`                  | Ha              | Chapdan ikki ustun                                                      |
| `fan_kodi = 'MB01' AND semestr = 4 AND ball &gt; 80` | Ha              | Uchala ustun, oxirgisi diapazon                                         |
| `semestr = 4`                                        | Odatda yo'q     | Birinchi ustun yo'q: telefon kitobida faqat ism bo'yicha qidirish kabi  |
| `fan_kodi = 'MB01' AND ball &gt; 80`                 | Qisman          | `fan_kodi` bo'yicha topadi, `ball` ni har bir semestr ichida tekshiradi |

(Oracle'da "index skip scan" bor: birinchi ustunning noyob qiymatlari juda kam bo'lsa, ikkinchi ustun bo'yicha ham indeksdan foydalanishi mumkin. Lekin unga tayanib loyihalamang.)

**Ustunlar tartibini tanlash**

1. Eng ko'p so'rovlarda **tenglik** sharti bilan ishlatiladigan ustunlar — birinchi.
2. **Diapazon** (`&gt;`, `BETWEEN`) sharti ustuni — tenglik ustunlaridan keyin: diapazondan keyingi ustunlar qidiruvni toraytirmaydi.
3. `ORDER BY` dagi ustunlar — oxirida, xuddi shu tartibda: shunda saralash ham kerak bo'lmaydi.
4. Bitta kompozit indeks bir nechta bitta ustunli indeksdan ko'pincha yaxshiroq: `(a, b)` indeksi `a` bo'yicha so'rovlarga ham xizmat qiladi.

**Covering indeks va index-only scan**

Odatda indeksdan ROWID topilgach, MBBT jadval blokiga borib qolgan ustunlarni o'qiydi (Oracle rejasida `TABLE ACCESS BY INDEX ROWID`). Agar so'rovga kerak bo'lgan **barcha ustunlar indeksda bo'lsa**, jadvalga borish shart emas.

```sql
-- qayd_fan_sem_ix (fan_kodi, semestr, ball) bu so'rov uchun covering:
SELECT semestr, AVG(ball)
FROM   qayd
WHERE  fan_kodi = 'MB01'
GROUP  BY semestr;
-- Jadvalning o'ziga murojaat yo'q: faqat indeks bloklari o'qiladi
```

PostgreSQL'da buning uchun maxsus sintaksis bor: `CREATE INDEX ... (fan_kodi) INCLUDE (ball)` — `ball` qidiruv kaliti emas, faqat barglarda saqlanadi. Oracle'da ustun oddiy kompozit indeksga qo'shiladi.

---

## **Selektivlik**

**Selektivlik** — shartga mos qatorlar ulushi. `pasport = ...` — 5 000 000 dan 1 qator (0,00002 %), yuqori selektivlik. `holat = 'faol'` — 95 % qator, past selektivlik.

**Nima uchun past selektivlikda indeks yomon?** Indeks orqali har bir qator uchun alohida jadval blokiga sakrash kerak (tasodifiy o'qish). 95 % qatorni shunday o'qish 4 750 000 ta sakrash degani, aksariyat bloklar qayta-qayta o'qiladi. To'liq skanerlash esa 130 000 blokni ketma-ket, katta bo'laklarda o'qiydi.

| Shart                                  | Mos qatorlar | Yaxshi yo'l              |
| -------------------------------------- | ------------ | ------------------------ |
| `talaba_id = 12345`                    | 1            | Indeks                   |
| `guruh_id = 77`                        | ~25          | Indeks                   |
| `tugilgan_sana BETWEEN ...`  (1 hafta) | ~0,2 %       | Indeks                   |
| `viloyat = 'Toshkent'`                 | ~20 %        | Odatda to'liq skanerlash |
| `holat = 'faol'`                       | ~95 %        | To'liq skanerlash        |

Aniq chegara yo'q: u qator hajmiga, jadvaldagi qatorlar indeks tartibida qanchalik joylashganiga (Oracle'da _clustering factor_) va disk turiga bog'liq. Amaliy taxmin: bir necha foizdan ko'p qator tanlansa, indeks foydasi yo'qola boshlaydi.

> 💡 **Indeksni kim tanlaydi?** Siz emas, **optimizator**. U jadval statistikasi (qatorlar soni, noyob qiymatlar soni, qiymatlar taqsimoti) asosida har bir yo'l narxini baholaydi. Shuning uchun indeks bo'lsa ham optimizator to'liq skanerlashni tanlashi mumkin — va ko'pincha to'g'ri qiladi. Rejani qanday o'qish 11-ma'ruzada.

---

## **Indeksning narxi**

Indeks bepul emas. Har bir indeks:

- **yozishni sekinlashtiradi:** `INSERT` jadvalga 1 qator va har bir indeksga 1 yozuv qo'shadi. Jadvalda 8 ta indeks bo'lsa, bitta INSERT aslida 9 ta tuzilmani o'zgartiradi. `UPDATE` indekslangan ustunni o'zgartirsa, indeksdan eski yozuv o'chirilib, yangisi qo'shiladi. `DELETE` barcha indekslardan o'chiradi;
- **joy egallaydi:** ba'zan indekslar jadvalning o'zidan katta bo'ladi; zaxira nusxa ham kattalashadi;
- **buffer cache ni band qiladi:** xotirada jadval bloklari uchun joy kamayadi;
- **optimizator ishini murakkablashtiradi:** ko'p o'xshash indeks — noto'g'ri tanlov ehtimoli.

**Nima uchun har bir ustunga indeks qo'yish yomon g'oya?**

1. Ko'p ustun past selektivlikka ega (`holat`, `jins`) — indeks baribir ishlatilmaydi.
2. So'rovlar odatda bir nechta ustun bo'yicha filtrlaydi — bitta to'g'ri kompozit indeks o'nta bitta ustunli indeksdan yaxshi.
3. Har bir yozish amali sekinlashadi; ko'p yoziladigan jadvalda (log, buyurtmalar) bu sezilarli.
4. Ishlatilmaydigan indekslar faqat zarar keltiradi va ularni aniqlash ham ish talab qiladi.

**Qachon indeks qo'yish kerak**

- `WHERE`, `JOIN` va `ORDER BY` da tez-tez ishlatiladigan, yuqori selektivlikdagi ustunlar;
- **tashqi kalit ustunlari**: ota jadval bilan JOIN tezlashadi; Oracle'da FK ustunida indeks bo'lmasa, ota yozuvni o'chirish yoki PK ni yangilashda bola jadval to'liq blokirovka qilinishi mumkin;
- muhim so'rovning rejasi o'lchanib, sekinligi isbotlanganda (11-ma'ruza).

**Qachon kerak emas**

- kichik jadvallar (bir necha ming qator, bir necha o'n blok);
- past selektivlikdagi ustunlar (OLTP da);
- deyarli faqat yoziladigan, kam o'qiladigan jadvallar;
- PK va UNIQUE ustunlarga (indeks allaqachon bor);
- mavjud kompozit indeksning chap qismini takrorlovchi indeks: `(a, b)` bor bo'lsa, `(a)` ortiqcha.

---

## **Amaliyotga: 10 000 va 5 000 000 qator**

Oracle Live SQL da (kvota cheklangan bo'lsa, katta jadvalni 1 000 000 qator bilan) quyidagini bajarib, vaqtni solishtiring:

```sql
-- 1. Test jadvali
CREATE TABLE test_talaba AS
SELECT LEVEL                                   AS talaba_id,
       'AB' || LPAD(LEVEL, 7, '0')             AS pasport,
       MOD(LEVEL, 500)                         AS guruh_id,
       DATE '2000-01-01' + MOD(LEVEL, 3650)    AS tugilgan_sana,
       CASE WHEN MOD(LEVEL, 20) = 0 THEN 'chetlashgan' ELSE 'faol' END AS holat
FROM   dual
CONNECT BY LEVEL <= 1000000;

-- 2. Statistika yig'ish (optimizator uchun)
EXEC DBMS_STATS.GATHER_TABLE_STATS(USER, 'TEST_TALABA');

-- 3. Indekssiz qidiruv: vaqtni yozib oling
SELECT * FROM test_talaba WHERE pasport = 'AB0765432';

-- 4. Indeks va qayta qidiruv
CREATE INDEX test_talaba_pasport_ix ON test_talaba (pasport);
SELECT * FROM test_talaba WHERE pasport = 'AB0765432';

-- 5. Past selektivlik: indeks qo'ysak ham optimizator ishlatmaydi
CREATE INDEX test_talaba_holat_ix ON test_talaba (holat);
SELECT COUNT(*) FROM test_talaba WHERE holat = 'faol';

-- 6. Yozish narxi: indekslar bilan va ularsiz 100 000 qator qo'shish vaqtini solishtiring
```

Xuddi shu tajribani 10 000 qatorda takrorlang: u yerda indeksli va indekssiz vaqt deyarli bir xil bo'ladi. Xulosa: indeksning foydasi ma'lumot hajmi bilan o'sadi. Rejani (`EXPLAIN PLAN`) ko'rib, qaysi yo'l tanlanganini tekshirish 11-ma'ruzada.

---

## **Xulosa**

- MBBT ma'lumotni bloklarda saqlaydi va bloklab o'qiydi; so'rov narxi — o'qilgan bloklar soni.
- Heap jadvalda qatorlar tartibsiz; har bir qatorning fizik manzili (ROWID) bor. Indeks — qiymat → ROWID tartiblangan tuzilmasi.
- B-tree — universal indeks: tenglik, diapazon, prefiksli LIKE va saralash; balandligi 3–4, o'sishi logarifmik.
- Hash — faqat tenglik; bitmap — analitik, kam qiymatli ustunlar; inverted (GIN, Oracle Text, JSON search index) — matn va JSON ichidan qidirish. PK va UNIQUE avtomatik unique indeks yaratadi.
- Kompozit indeks chapdan boshlanish qoidasiga bo'ysunadi: tenglik ustunlari oldin, diapazon keyin. Covering indeks jadvalga murojaatni yo'qotadi.
- Selektivlik past bo'lsa, to'liq skanerlash tezroq; tanlovni optimizator statistikaga qarab qiladi.
- Har bir indeks yozishni sekinlashtiradi va joy egallaydi: indeks so'rovlar uchun qo'yiladi, ustunlar uchun emas.

## **Nazorat savollari**

1. Nima uchun so'rov narxi qatorlar emas, bloklar soni bilan o'lchanadi?
2. Heap jadval va indeks bilan tashkil etilgan jadval (IOT, InnoDB) farqi nimada?
3. ROWID nima va u indeksda nima uchun saqlanadi?
4. To'liq skanerlash qachon muammoga aylanadi?
5. B-tree indeks tuzilishini chizing va bitta qiymatni qidirish yo'lini ko'rsating.
6. B-tree qaysi shartlarga yordam beradi va qaysilariga yo'q? `LIKE 'Ali%'` va `LIKE '%iyev'` farqini tushuntiring.
7. Hash, bitmap va inverted indekslar qachon ishlatiladi?
8. PostgreSQL'dagi GIN indeksning Oracle'dagi muqobillari qanday?
9. Kompozit indeksdagi "chapdan boshlanish" qoidasini misol bilan tushuntiring.
10. Covering indeks va index-only scan nima?
11. Selektivlik nima? Nima uchun 95 % qatorni tanlaydigan shartga indeks yordam bermaydi?
12. Indeksning to'rt xil narxini ayting.
13. Qaysi hollarda indeks qo'yish kerak emas?

## **Test savollari**

1. MBBT diskdan ma'lumotni qanday birlikda o'qiydi? A) Qator   B) Ustun   C) Blok (sahifa)   D) Jadval
2. Oracle'da qatorning fizik manzili qanday ataladi? A) ROWNUM   B) ROWID   C) ctid   D) PK
3. Qatorlar tartibsiz, bo'sh joyi bor bloklarga yoziladigan jadval? A) IOT   B) Heap   C) Bitmap   D) Cluster
4. B-tree indeksda tartiblangan (qiymat, ROWID) juftliklari qaysi bloklarda saqlanadi? A) Ildiz   B) Shox   C) Barg   D) Sarlavha
5. Millionlab qatorli jadvalda B-tree balandligi odatda qancha? A) 1   B) 3–4   C) 20–30   D) Qatorlar soniga teng
6. Qaysi shartga oddiy B-tree indeks yordam BERMAYDI? A) `= 'Aliyev'`   B) `LIKE 'Ali%'`   C) `LIKE '%iyev'`   D) `BETWEEN 'A' AND 'K'`
7. Faqat tenglik shartiga yordam beradigan indeks turi? A) B-tree   B) Hash   C) Bitmap   D) GIN
8. PostgreSQL GIN indeksining Oracle'dagi JSON ichidan qidirish uchun muqobili? A) Bitmap indeks   B) JSON search index   C) Unique indeks   D) IOT
9. PRIMARY KEY e'lon qilinganda MBBT nima yaratadi? A) Hech narsa   B) Unique indeks   C) Bitmap indeks   D) Trigger
10. `(fan_kodi, semestr)` indeksi qaysi shartga odatda samarali yordam bermaydi? A) `fan_kodi = 'MB01'`   B) `fan_kodi = 'MB01' AND semestr = 4`   C) `semestr = 4`   D) `fan_kodi = 'MB01' ORDER BY semestr`
11. Kompozit indeksda diapazon sharti ustuni qayerga qo'yiladi? A) Birinchi   B) Tenglik ustunlaridan keyin   C) Farqi yo'q   D) Indeksga qo'yilmaydi
12. So'rovning barcha ustunlarini o'z ichiga olgan va jadvalga murojaatni yo'qotadigan indeks? A) Unique   B) Covering   C) Bitmap   D) Hash
13. `holat = 'faol'` 95 % qatorni tanlaydi. Optimizator odatda nima tanlaydi? A) Indeks   B) To'liq skanerlash   C) Hash join   D) Xato beradi
14. Jadvalda 8 ta indeks bor. Bitta INSERT nechta tuzilmani o'zgartiradi? A) 1   B) 8   C) 9   D) 0
15. Qaysi holatda indeks qo'yish ortiqcha? A) FK ustuni   B) Tez-tez qidiriladigan pasport ustuni   C) `(a, b)` indeksi bor ekan, `(a)` ga alohida indeks   D) Katta jadvalda ORDER BY ustuni
<details>
<summary>Javoblar (ko'rish uchun bosing)</summary>

1–C, 2–B, 3–B, 4–C, 5–B, 6–C, 7–B, 8–B, 9–B, 10–C, 11–B, 12–B, 13–B, 14–C, 15–C.

</details>

## **Mustaqil ish uchun topshiriq**

(1) Yuqoridagi "Amaliyotga" skriptini 10 000 va 1 000 000 qator bilan bajarib, indeksli va indekssiz qidiruv, past selektivlik va 100 000 qator qo'shish vaqtlarini jadvalga yozing. (2) O'z universitet sxemangiz uchun eng ko'p ishlatiladigan 6 ta so'rovni yozing (talaba qidirish, guruh ro'yxati, fan bo'yicha baholar va hokazo) va har biri uchun qaysi indeks kerakligini, ustunlar tartibi bilan, asoslang. Qaysi so'rovlarga indeks kerak emasligini ham yozing. (3) `user_indexes` va `user_ind_columns` dan sxemangizdagi barcha indekslarni chiqaring va qaysilari PK/UNIQUE tomonidan avtomatik yaratilganini belgilang.

## **Adabiyotlar va manbalar**

1. Oracle Database Concepts. Indexes and Index-Organized Tables: [https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/indexes-and-index-organized-tables.html](https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/indexes-and-index-organized-tables.html)
2. Oracle Database Concepts. Logical Storage Structures (data blocks): [https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/logical-storage-structures.html](https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/logical-storage-structures.html)
3. Winand M. Use The Index, Luke — SQL indekslash bo'yicha bepul kitob: [https://use-the-index-luke.com](https://use-the-index-luke.com/)
4. PostgreSQL Documentation. Index Types (B-tree, Hash, GIN): [https://www.postgresql.org/docs/current/indexes-types.html](https://www.postgresql.org/docs/current/indexes-types.html)
5. Silberschatz A., Korth H., Sudarshan S. Database System Concepts, 7-nashr, 13–14-boblar (Data Storage Structures, Indexing): [https://db-book.com/slides-dir/](https://db-book.com/slides-dir/)
6. Моргунов Е. П. PostgreSQL. Основы языка SQL (indekslar bo'limi).
7. Allen Teylor. Boshlovchilar uchun SQL. Gold Print Press, 2026.
