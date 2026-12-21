---
title: "Agregatsiya va guruhlash"
course: "malumotlar-bazasi"
kind: "mavzu"
number: 8
slug: "8-mavzu"
notionId: "3c1bf1d8-d31f-80e8-8d01-c0e98d808464"
updated: "2026-12-18T08:15:00.000Z"
---

---

**15 daq — Agregat funksiyalar:** COUNT(*) va COUNT(ustun) farqi; SUM, AVG, MIN, MAX; agregatlar va NULL

**20 daq — Guruhlash:** GROUP BY; bir nechta ustun bo'yicha guruhlash; HAVING; WHERE va HAVING farqi; bajarilish tartibi FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY

**20 daq — Ko'p darajali jamlar:** ROLLUP; GROUPING SETS; CUBE; oraliq va umumiy jami qatorlari

**15 daq — Shartli agregatsiya:** FILTER bandi; Oracle'dagi muqobili SUM(CASE WHEN ... END)

**10 daq — Pivot hisobotlar:** qatorlarni ustunlarga aylantirish — CASE orqali va PIVOT operatori

**Ko'nikma:** hisobot tipidagi savolni SQL ga aylantira olish; AI bergan `GROUP BY` so'rovida guruhlash bazasi to'g'ri tanlanganini tekshira olish.

---

## **Ma'ruza maqsadi**

Ma'ruza oxirida talaba:

1. agregat funksiyalar natijasini, jumladan NULL bo'lgan holatda, oldindan hisoblay oladi;
2. `GROUP BY` ning "bo'l — hisobla — birlashtir" mantiqini tushuntiradi va bir yoki bir nechta ustun bo'yicha guruhlaydi;
3. `WHERE` va `HAVING` ni to'g'ri joyda ishlatadi;
4. `ROLLUP`, `CUBE`, `GROUPING SETS` bilan oraliq va umumiy jamilarni chiqaradi;
5. shartli agregatsiya va `PIVOT` bilan "ustunlar bo'yicha" hisobot tuzadi;
6. hisobot savolidan "har bir qator nima?" (guruhlash bazasi) ni aniqlab, AI yozgan so'rovni tekshira oladi.

**Asosiy tushunchalar**

| Atama                          | Qisqa ta'rif                                                                                                        |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| Agregat funksiya               | Ko'p qatordan bitta qiymat hisoblaydigan funksiya: COUNT, SUM, AVG, MIN, MAX                                        |
| Guruhlash (GROUP BY)           | Qatorlarni ko'rsatilgan ustun qiymatlari bo'yicha guruhlarga ajratib, har guruh uchun bitta natija qatori chiqarish |
| Guruhlash bazasi (granularity) | Natijaning bitta qatori nimani anglatadi: "bitta bo'lim", "bitta bo'lim va bitta yil"                               |
| HAVING                         | Guruhlarni agregat natija bo'yicha filtrlash                                                                        |
| ROLLUP                         | Ierarxik oraliq jamilar va umumiy jami                                                                              |
| CUBE                           | Barcha kombinatsiyalar bo'yicha jamilar                                                                             |
| GROUPING SETS                  | Kerakli guruhlash to'plamlarini aniq ko'rsatish                                                                     |
| Shartli agregatsiya            | Agregatni faqat shartga mos qatorlar bo'yicha hisoblash                                                             |
| Pivot                          | Qator qiymatlarini ustunlarga aylantirish                                                                           |

---

## **Agregat funksiyalar**

Agregat funksiya ko'p qatorni "siqib", bitta qiymat qaytaradi.

| Funksiya                | Nima hisoblaydi                          | NULL bilan                                 |
| ----------------------- | ---------------------------------------- | ------------------------------------------ |
| `COUNT(*)`              | Qatorlar soni                            | Barcha qatorlarni sanaydi                  |
| `COUNT(ustun)`          | Ustunda NULL bo'lmagan qiymatlar soni    | NULL larni o'tkazib yuboradi               |
| `COUNT(DISTINCT ustun)` | Noyob, NULL bo'lmagan qiymatlar soni     | NULL larni o'tkazib yuboradi               |
| `SUM(ustun)`            | Yig'indi                                 | NULL lar hisobga olinmaydi                 |
| `AVG(ustun)`            | O'rtacha = SUM / COUNT(ustun)            | NULL lar na yig'indiga, na maxrajga kiradi |
| `MIN`, `MAX`            | Eng kichik / eng katta (son, sana, matn) | NULL lar hisobga olinmaydi                 |

**Qo'lda hisoblab ko'ramiz.** `qayd` jadvalida MB01 fanidan 5 ta yozuv bor:

| talaba_id | ball |
| --------- | ---- |
| 1         | 86   |
| 2         | 91   |
| 3         | 64   |
| 4         | NULL |
| 5         | 64   |

| So'rov                   | Natija | Izoh                              |
| ------------------------ | ------ | --------------------------------- |
| `COUNT(*)`               | 5      | Barcha qatorlar                   |
| `COUNT(ball)`            | 4      | NULL sanalmadi                    |
| `COUNT(DISTINCT ball)`   | 3      | 86, 91, 64                        |
| `SUM(ball)`              | 305    | 86 + 91 + 64 + 64                 |
| `AVG(ball)`              | 76.25  | 305 / 4, maxraj 5 emas            |
| `AVG(COALESCE(ball, 0))` | 61     | 305 / 5: NULL ni 0 deb hisobladik |
| `MIN(ball)`, `MAX(ball)` | 64, 91 |                                   |

> **Qaysi o'rtacha to'g'ri?** Bu SQL savoli emas, **biznes savoli**. Agar NULL "hali baholanmagan" bo'lsa, 76.25 to'g'ri. Agar NULL "imtihonga kelmadi, 0 ball" bo'lsa, 61 to'g'ri. So'rov yozishdan oldin NULL nimani anglatishini aniqlang.

**Bo'sh to'plam:** hech bir qator shartga mos kelmasa, `COUNT` 0 qaytaradi, `SUM`, `AVG`, `MIN`, `MAX` esa NULL. Hisobotda 0 kerak bo'lsa: `COALESCE(SUM(ball), 0)`.

HR da sinab ko'ring:

```sql
SELECT COUNT(*)                         AS xodimlar,
       COUNT(commission_pct)            AS komissiya_oluvchilar,
       COUNT(DISTINCT department_id)    AS bolimlar,
       SUM(salary)                      AS maosh_fondi,
       ROUND(AVG(salary), 2)            AS ortacha_maosh,
       MIN(hire_date)                   AS birinchi_ishga_kirgan,
       MAX(salary)                      AS eng_katta_maosh
FROM   hr.employees;
```

---

## **Guruhlash: GROUP BY**

`GROUP BY` uch qadamda ishlaydi: **bo'l** (qatorlarni guruhlarga ajrat) → **hisobla** (har guruhga agregat qo'lla) → **birlashtir** (har guruhdan bitta natija qatori).

```sql
SELECT department_id,
       COUNT(*)              AS xodimlar,
       ROUND(AVG(salary))    AS ortacha_maosh,
       MAX(salary)           AS eng_katta
FROM   hr.employees
GROUP  BY department_id
ORDER  BY department_id;
```

**Asosiy qoida:** `SELECT` dagi har bir ustun yo **agregat funksiya ichida**, yo **GROUP BY da** bo'lishi kerak.

```sql
SELECT department_id, last_name, AVG(salary)
FROM   hr.employees
GROUP  BY department_id;
-- ORA-00979: not a GROUP BY expression
-- Bo'limda 45 xodim bor: natijaning bitta qatoriga qaysi last_name yozilsin? Savol ma'nosiz.
```

MySQL'ning eski versiyalari bunday so'rovga ruxsat berib, tasodifiy familiyani qaytarardi; hozir `ONLY_FULL_GROUP_BY` rejimi standart bo'yicha yoqilgan.

**Bir nechta ustun bo'yicha:** guruh — ustunlar qiymatlarining har bir noyob kombinatsiyasi.

```sql
SELECT department_id, job_id, COUNT(*) AS soni, SUM(salary) AS fond
FROM   hr.employees
GROUP  BY department_id, job_id
ORDER  BY department_id, job_id;
-- Natijaning bitta qatori = "bitta bo'lim ichidagi bitta lavozim"
```

**NULL ham guruh.** `department_id` si NULL bo'lgan xodimlar bitta alohida guruhga tushadi (bir NULL boshqa NULL ga "teng" emas bo'lsa ham, guruhlashda ular birga yig'iladi).

**HAVING — guruhlarni filtrlash**

```sql
-- 5 tadan ko'p xodimi bor va o'rtacha maoshi 5000 dan yuqori bo'limlar
SELECT department_id, COUNT(*) AS xodimlar, ROUND(AVG(salary)) AS ortacha
FROM   hr.employees
WHERE  hire_date >= DATE '2005-01-01'           -- 1. qatorlarni filtrlash (guruhlashdan oldin)
GROUP  BY department_id                          -- 2. guruhlash
HAVING COUNT(*) > 5 AND AVG(salary) > 5000       -- 3. guruhlarni filtrlash
ORDER  BY ortacha DESC;                          -- 4. tartib (alias bu yerda ishlaydi)
```

| Mezon                               | `WHERE`                               | `HAVING`                                               |
| ----------------------------------- | ------------------------------------- | ------------------------------------------------------ |
| Nimani filtrlaydi                   | Alohida qatorlarni                    | Guruhlarni                                             |
| Qachon bajariladi                   | `GROUP BY` dan oldin                  | `GROUP BY` dan keyin                                   |
| Agregat funksiya ishlatsa bo'ladimi | Yo'q (`WHERE COUNT(*) &gt; 5` — xato) | Ha                                                     |
| Samaradorlik                        | Qatorlarni erta kamaytiradi — tezroq  | Agregatsiz shartni bu yerga yozish mumkin, lekin isrof |

**Mantiqiy bajarilish tartibi** (6-ma'ruzadagi tartibning to'liq shakli):

```javascript
FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → OFFSET / FETCH
```

Shu sababli `SELECT` dagi alias odatda `HAVING` da ishlamaydi (`HAVING ortacha &gt; 5000` o'rniga `HAVING AVG(salary) &gt; 5000` yoziladi), `ORDER BY` da esa ishlaydi.

> 💡 **Qoida:** agregatsiz shart — `WHERE` ga, agregatli shart — `HAVING` ga. `HAVING department_id = 50` ishlaydi, lekin MBBT avval barcha bo'limlarni guruhlab, keyin 49 tasini tashlab yuboradi.

---

## **Ko'p darajali jamilar: ROLLUP, CUBE, GROUPING SETS**

Hisobotlarda faqat guruhlar emas, **oraliq jamilar** va **umumiy jami** ham kerak bo'ladi (Excel'dagi "Subtotal" kabi).

**ROLLUP** — ierarxik jamilar: `ROLLUP(a, b)` = (a, b) guruhlari + har bir a bo'yicha jami + umumiy jami.

```sql
SELECT department_id, job_id, SUM(salary) AS fond
FROM   hr.employees
WHERE  department_id IN (50, 80)
GROUP  BY ROLLUP (department_id, job_id)
ORDER  BY department_id, job_id;
```

Natija shakli:

| department_id | job_id   | fond | Qator turi       |
| ------------- | -------- | ---- | ---------------- |
| 50            | SH_CLERK | ...  | Bo'lim + lavozim |
| 50            | ST_CLERK | ...  | Bo'lim + lavozim |
| 50            | ST_MAN   | ...  | Bo'lim + lavozim |
| 50            | NULL     | ...  | 50-bo'lim jami   |
| 80            | SA_MAN   | ...  | Bo'lim + lavozim |
| 80            | SA_REP   | ...  | Bo'lim + lavozim |
| 80            | NULL     | ...  | 80-bo'lim jami   |
| NULL          | NULL     | ...  | Umumiy jami      |

**CUBE** — barcha kombinatsiyalar: `CUBE(a, b)` = (a, b) + (a) + (b) + (). Ya'ni ROLLUP dagilarga qo'shimcha "har bir lavozim bo'yicha barcha bo'limlar jami".

**GROUPING SETS** — kerakli to'plamlarni aniq sanash:

```sql
SELECT department_id, job_id, SUM(salary) AS fond
FROM   hr.employees
GROUP  BY GROUPING SETS ((department_id), (job_id), ());
-- bo'limlar bo'yicha jami + lavozimlar bo'yicha jami + umumiy jami, juftliklarsiz
```

`ROLLUP` va `CUBE` aslida `GROUPING SETS` ning qisqa yozuvi.

**Jami qatordagi NULL ni haqiqiy NULL dan farqlash:** `GROUPING(ustun)` funksiyasi jami qatorda 1, oddiy qatorda 0 qaytaradi.

```sql
SELECT CASE WHEN GROUPING(department_id) = 1 THEN 'JAMI'
            ELSE TO_CHAR(department_id) END            AS bolim,
       CASE WHEN GROUPING(job_id) = 1 THEN 'bo''lim jami'
            ELSE job_id END                            AS lavozim,
       SUM(salary)                                     AS fond
FROM   hr.employees
WHERE  department_id IN (50, 80)
GROUP  BY ROLLUP (department_id, job_id);
```

Bu funksiyalar Oracle, PostgreSQL va SQL Server'da bir xil; MySQL'da faqat `WITH ROLLUP` bor.

---

## **Shartli agregatsiya**

Vazifa: **har bir bo'lim uchun jami xodimlar, ulardan maoshi 10000 dan yuqorilar soni va komissiya oluvchilar soni** — bitta qatorda. `WHERE` yordam bermaydi: u qatorlarni butunlay olib tashlaydi, bizga esa har xil ustunda har xil shart kerak.

**SQL standarti va PostgreSQL: FILTER bandi**

```sql
SELECT department_id,
       COUNT(*)                                        AS jami,
       COUNT(*) FILTER (WHERE salary > 10000)          AS yuqori_maosh,
       COUNT(*) FILTER (WHERE commission_pct IS NOT NULL) AS komissiyali
FROM   employees
GROUP  BY department_id;
```

**Oracle va MySQL: agregat ichida CASE** (barcha MBBTlarda ishlaydi):

```sql
SELECT department_id,
       COUNT(*)                                                   AS jami,
       SUM(CASE WHEN salary > 10000 THEN 1 ELSE 0 END)            AS yuqori_maosh,
       COUNT(CASE WHEN commission_pct IS NOT NULL THEN 1 END)     AS komissiyali,
       ROUND(AVG(CASE WHEN job_id LIKE '%MAN' THEN salary END))   AS rahbarlar_ortacha
FROM   hr.employees
GROUP  BY department_id
ORDER  BY department_id;
```

Ishlash prinsipi: `CASE` shartga mos qator uchun qiymat, mos kelmaganiga NULL (yoki 0) qaytaradi; agregat esa NULL larni o'tkazib yuboradi. `COUNT(CASE ... THEN 1 END)` va `SUM(CASE ... THEN 1 ELSE 0 END)` bir xil natija beradi.

---

## **Pivot hisobotlar**

Odatiy guruhlash natijasi "uzun" ko'rinishda: har bir (bo'lim, lavozim) uchun alohida qator. Rahbarlar esa ko'pincha "keng" jadval so'raydi: qatorlarda bo'limlar, ustunlarda lavozimlar.

**1-usul: CASE bilan** (barcha MBBTlarda)

```sql
SELECT department_id,
       COUNT(CASE WHEN job_id = 'IT_PROG'  THEN 1 END) AS dasturchilar,
       COUNT(CASE WHEN job_id = 'SA_REP'   THEN 1 END) AS savdo_vakillari,
       COUNT(CASE WHEN job_id = 'ST_CLERK' THEN 1 END) AS omborchilar
FROM   hr.employees
GROUP  BY department_id
ORDER  BY department_id;
```

**2-usul: Oracle PIVOT operatori** (SQL Server'da ham bor)

```sql
SELECT *
FROM  (SELECT department_id, job_id FROM hr.employees)
PIVOT (COUNT(*) FOR job_id IN ('IT_PROG'  AS dasturchilar,
                               'SA_REP'   AS savdo_vakillari,
                               'ST_CLERK' AS omborchilar))
ORDER BY department_id;
```

Ichki so'rovdagi `FOR` da ko'rsatilmagan ustunlar (`department_id`) avtomatik guruhlash ustuniga aylanadi. Ustun qiymatlari oldindan ro'yxatda yozilishi kerak: SQL da natija ustunlari so'rov yozilgan paytda ma'lum bo'lishi shart. Teskari amal — `UNPIVOT`.

> Pivot — **taqdimot** shakli. Ma'lumotni hech qachon "keng" shaklda saqlamang (`ball_1sem, ball_2sem, ...` ustunlari, 3-ma'ruzadagi xato). Saqlash — uzun (normallashtirilgan), ko'rsatish — kerak bo'lsa pivot.

---

## **Hisobot savolini SQL ga aylantirish**

**To'rt savollik usul**

1. **Natijaning bitta qatori nima?** (guruhlash bazasi) → `GROUP BY`
2. **Har qatorda qanday raqamlar?** → agregat funksiyalar
3. **Qaysi qatorlar hisobga olinadi?** → `WHERE`
4. **Qaysi guruhlar ko'rsatiladi?** → `HAVING`

**Misol:** "2005-yildan keyin ishga olingan xodimlar bo'yicha, kamida 3 kishi ishlaydigan har bir lavozimning o'rtacha maoshini, yuqoridan pastga".

1. Bitta qator = bitta lavozim → `GROUP BY job_id`
2. O'rtacha maosh, xodimlar soni → `AVG(salary)`, `COUNT(*)`
3. 2005-yildan keyin ishga olinganlar → `WHERE hire_date &gt;= DATE '2005-01-01'`
4. Kamida 3 kishi → `HAVING COUNT(*) &gt;= 3`

```sql
SELECT job_id, COUNT(*) AS soni, ROUND(AVG(salary)) AS ortacha
FROM   hr.employees
WHERE  hire_date >= DATE '2005-01-01'
GROUP  BY job_id
HAVING COUNT(*) >= 3
ORDER  BY ortacha DESC;
```

**AI bergan GROUP BY so'rovini tekshirish**

- **Guruhlash bazasi to'g'rimi?** "Har bir bo'lim bo'yicha" so'ralgan, lekin `GROUP BY department_id, job_id` yozilgan bo'lsa, bitta bo'lim bir nechta qatorga bo'linib ketadi.
- **Nom bo'yicha guruhlash:** `GROUP BY last_name` — ikki xil "King" bitta guruhga qo'shilib ketadi; kalit (`employee_id`) bo'yicha guruhlang, nomni ham `GROUP BY` ga qo'shing.
- **JOIN dan keyingi agregat:** 7-ma'ruzadagi ko'paygan qatorlar (fan-out) `SUM` ni oshirib yubormaganmi?
- **NULL:** `AVG` va `COUNT(ustun)` NULL larni o'tkazib yuborishi kutilgan natijami?
- **WHERE yoki HAVING:** agregatsiz shart `HAVING` da emasmi?

---

## **Xulosa**

- Agregat funksiyalar ko'p qatordan bitta qiymat beradi; `COUNT(*)` dan boshqalari NULL ni o'tkazib yuboradi. NULL nimani anglatishi — biznes savoli.
- `GROUP BY`: bo'l — hisobla — birlashtir. SELECT dagi har bir ustun yo agregatda, yo GROUP BY da.
- `WHERE` qatorlarni guruhlashdan oldin, `HAVING` guruhlarni keyin filtrlaydi.
- `ROLLUP` — ierarxik jamilar, `CUBE` — barcha kombinatsiyalar, `GROUPING SETS` — aniq ro'yxat; `GROUPING()` jami qatorni ajratadi.
- Shartli agregatsiya: standartda `FILTER`, Oracle'da `SUM/COUNT(CASE ...)`.
- Pivot — `CASE` yoki `PIVOT`; bu ko'rsatish shakli, saqlash shakli emas.
- Hisobot so'rovi "natijaning bitta qatori nima?" savolidan boshlanadi.

## **Nazorat savollari**

1. `COUNT(*)`, `COUNT(ustun)` va `COUNT(DISTINCT ustun)` farqini misol bilan tushuntiring.
2. `AVG(ball)` va `AVG(COALESCE(ball, 0))` qachon har xil natija beradi? Qaysi biri to'g'ri?
3. Hech bir qator mos kelmasa, `COUNT` va `SUM` nima qaytaradi?
4. `GROUP BY` ning uch qadamini ayting.
5. Nima uchun `SELECT department_id, last_name, AVG(salary) ... GROUP BY department_id` xato beradi?
6. NULL qiymatlar guruhlashda qanday ishlanadi?
7. `WHERE` va `HAVING` ning to'rtta farqini ayting.
8. So'rovning to'liq mantiqiy bajarilish tartibini yozing.
9. `ROLLUP(a, b)` qanday guruhlarni hosil qiladi? `CUBE(a, b)` chi?
10. `GROUPING()` funksiyasi nima uchun kerak?
11. Oracle'da `FILTER` bandining muqobili qanday yoziladi?
12. Pivot hisobotni CASE va PIVOT bilan qanday tuzish mumkin? Nima uchun ma'lumotni pivot shaklida saqlamaslik kerak?
13. Hisobot savolini SQL ga aylantirishning to'rt savolini ayting.

## **Test savollari**

1. Ballar: 80, NULL, 60. `COUNT(ball)` natijasi? A) 3   B) 2   C) 1   D) NULL
2. Ballar: 80, NULL, 60. `AVG(ball)` natijasi? A) 46.67   B) 70   C) NULL   D) 140
3. Hech bir qator mos kelmaganda `SUM(ball)` nima qaytaradi? A) 0   B) NULL   C) Xato   D) -1
4. Qaysi funksiya NULL qiymatlarni ham sanaydi? A) `COUNT(ustun)`   B) `COUNT(*)`   C) `COUNT(DISTINCT ustun)`   D) `SUM`
5. `SELECT department_id, last_name, COUNT(*) FROM hr.employees GROUP BY department_id` natijasi? A) Ishlaydi   B) ORA-00979 xatosi   C) Faqat birinchi familiya   D) Bo'sh natija
6. Agregat funksiyali shart qaysi bandda yoziladi? A) WHERE   B) FROM   C) HAVING   D) ON
7. Mantiqiy tartibda qaysi biri birinchi bajariladi? A) HAVING   B) GROUP BY   C) WHERE   D) SELECT
8. `GROUP BY department_id, job_id` natijasining bitta qatori nimani anglatadi? A) Bitta bo'lim   B) Bitta lavozim   C) Bitta bo'lim ichidagi bitta lavozim   D) Bitta xodim
9. `GROUP BY ROLLUP (department_id, job_id)` qo'shimcha nima beradi? A) Faqat umumiy jami   B) Har bo'lim jami va umumiy jami   C) Barcha kombinatsiyalar jami   D) Hech narsa
10. Barcha ustun kombinatsiyalari bo'yicha jamilarni beradigan operator? A) ROLLUP   B) CUBE   C) PIVOT   D) HAVING
11. Jami qatordagi NULL ni haqiqiy NULL dan farqlaydigan funksiya? A) `NVL`   B) `GROUPING`   C) `COALESCE`   D) `DECODE`
12. Oracle'da maoshi 10000 dan yuqori xodimlar sonini guruh ichida sanash usuli? A) `COUNT(*) FILTER (WHERE salary &gt; 10000)`   B) `SUM(CASE WHEN salary &gt; 10000 THEN 1 ELSE 0 END)`   C) `WHERE COUNT(salary) &gt; 10000`   D) `HAVING salary &gt; 10000`
13. Qatorlardagi qiymatlarni ustunlarga aylantiradigan Oracle operatori? A) UNPIVOT   B) ROLLUP   C) PIVOT   D) MERGE
14. "Har bir bo'lim bo'yicha xodimlar soni" so'rovida `HAVING department_id = 50` o'rniga qayerda yozish samaraliroq? A) ORDER BY   B) WHERE   C) SELECT   D) Farqi yo'q
15. Ikki xil "King" familiyali xodim bitta guruhga qo'shilib ketishining sababi? A) NULL   B) Nom bo'yicha guruhlash   C) ROLLUP   D) DISTINCT
<details>
<summary>Javoblar (ko'rish uchun bosing)</summary>

1–B, 2–B, 3–B, 4–B, 5–B, 6–C, 7–C, 8–C, 9–B, 10–B, 11–B, 12–B, 13–C, 14–B, 15–B.

</details>

## **Mustaqil ish uchun topshiriq**

HR sxemasi bo'yicha hisobotlar: (1) har bir bo'lim nomi, xodimlar soni, maosh fondi va o'rtacha maosh (`departments` bilan JOIN, xodimsiz bo'limlar 0 bilan); (2) o'rtacha maoshi kompaniya o'rtachasidan yuqori lavozimlar; (3) har bir yil bo'yicha ishga olinganlar soni; (4) bo'lim va lavozim bo'yicha fond, `ROLLUP` bilan, jami qatorlar "JAMI" deb belgilangan; (5) har bir bo'lim uchun "maosh 5000 gacha / 5000–10000 / 10000 dan yuqori" xodimlar soni shartli agregatsiya bilan; (6) shu hisobotni `PIVOT` bilan. Har bir so'rov oldidan izohda "natijaning bitta qatori = ..." deb yozing. O'z universitet jadvallaringizda: har bir fan bo'yicha o'rtacha ball, eng yuqori ball va baholanmagan talabalar soni.

## **Adabiyotlar va manbalar**

1. Oracle Database SQL Language Reference. Aggregate Functions: [https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Aggregate-Functions.html](https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Aggregate-Functions.html)
2. Oracle Database Data Warehousing Guide. SQL for Aggregation in Data Warehouses (ROLLUP, CUBE, GROUPING SETS): [https://docs.oracle.com/en/database/oracle/oracle-database/23/dwhsg/sql-aggregation-data-warehouses.html](https://docs.oracle.com/en/database/oracle/oracle-database/23/dwhsg/sql-aggregation-data-warehouses.html)
3. Oracle-Base. PIVOT and UNPIVOT Operators: [https://oracle-base.com/articles/11g/pivot-and-unpivot-operators-11gr1](https://oracle-base.com/articles/11g/pivot-and-unpivot-operators-11gr1)
4. LearnSQL. GROUP BY in SQL Explained: [https://learnsql.com/blog/group-by-in-sql-explained/](https://learnsql.com/blog/group-by-in-sql-explained/)
5. Моргунов Е. П. PostgreSQL. Основы языка SQL (agregat funksiyalar va FILTER).
6. Beaulieu A. Learning SQL, 3-nashr, 8-bob (Grouping and Aggregates).
7. Allen Teylor. Boshlovchilar uchun SQL. Gold Print Press, 2026.
