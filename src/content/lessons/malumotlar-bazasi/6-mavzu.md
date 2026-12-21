---
title: "DML va bir jadvalli so'rovlar"
course: "malumotlar-bazasi"
kind: "mavzu"
number: 6
slug: "6-mavzu"
notionId: "3c1bf1d8-d31f-8074-81fb-eb0f88d8f4d7"
updated: "2026-12-18T08:15:00.000Z"
---

---

**15 daq — SELECT tuzilishi:** proyeksiya, seleksiya, alias (AS), hisoblanuvchi ustun; bajarilish tartibi FROM → WHERE → SELECT → ORDER BY → LIMIT

**15 daq — Predikatlar:** taqqoslash operatorlari; IN; BETWEEN; LIKE (%, _); IS NULL; AND / OR / NOT va ustuvorlik

**10 daq — Tartiblash va cheklash:** ORDER BY, ASC/DESC, NULLS FIRST/LAST, DISTINCT, LIMIT, OFFSET (Oracle: FETCH FIRST)

**15 daq — Funksiyalar va CASE:** matn funksiyalari; sana funksiyalari; CASE WHEN; COALESCE, NULLIF

**20 daq — DML:** INSERT, UPDATE, DELETE; WHERE tushib qolishining oqibati; RETURNING; UPSERT (Oracle: MERGE)

**5 daq — Ikki ogohlantirish:** `WHERE ustun = NULL` nima uchun ishlamaydi; foydalanuvchi matni so'rovga qo'shilganda nima bo'ladi _(SQL injection urug'i, to'liq tahlil 13-ma'ruzada)_

**Ko'nikma:** bitta jadval ustidan ixtiyoriy filtr va tartib bilan so'rov yoza olish; AI yozgan sodda so'rovni o'qib, to'g'ri natija berayotganini tekshira olish.

---

## **Ma'ruza maqsadi**

Ma'ruza oxirida talaba:

1. `SELECT` so'rovining bandlarini va ularning mantiqiy bajarilish tartibini tushuntira oladi;
2. taqqoslash, `IN`, `BETWEEN`, `LIKE`, `IS NULL` va mantiqiy operatorlar bilan filtr yozadi, ustuvorlik xatolaridan qochadi;
3. natijani tartiblaydi, takrorlarni olib tashlaydi va birinchi N qatorni (sahifalash) oladi;
4. matn, sana va NULL bilan ishlovchi funksiyalarni hamda `CASE` ni qo'llaydi;
5. `INSERT`, `UPDATE`, `DELETE` va `MERGE` ni xavfsiz yozadi;
6. AI yoki boshqa odam yozgan so'rovni o'qib, xatosini topa oladi.

**Asosiy tushunchalar**

| Atama                            | Qisqa ta'rif                                                                        |
| -------------------------------- | ----------------------------------------------------------------------------------- |
| DML (Data Manipulation Language) | Ma'lumotni o'qish va o'zgartirish buyruqlari: SELECT, INSERT, UPDATE, DELETE, MERGE |
| Proyeksiya                       | Kerakli **ustunlarni** tanlash (`SELECT` ro'yxati)                                  |
| Seleksiya                        | Kerakli **qatorlarni** tanlash (`WHERE`)                                            |
| Alias                            | Ustun yoki jadvalga vaqtinchalik nom: `salary * 12 AS yillik`                       |
| Predikat                         | TRUE / FALSE / UNKNOWN qaytaruvchi shart                                            |
| Sahifalash (pagination)          | Natijani bo'laklab olish: `OFFSET ... FETCH NEXT ...`                               |
| UPSERT                           | "Bor bo'lsa yangila, yo'q bo'lsa qo'sh" amali; Oracle'da `MERGE`                    |

**Misollar qaysi jadvalda?** `SELECT` misollari Oracle Live SQL (FreeSQL) dagi `HR` namuna sxemasining `hr.employees` jadvalida, shuning uchun ularni darsda to'g'ridan-to'g'ri ishga tushirish mumkin. HR sxemasi faqat o'qish uchun, shuning uchun `INSERT/UPDATE/DELETE` misollari 5-ma'ruzada yaratilgan universitet jadvallarida (`talaba`, `qayd`).

`hr.employees` ustunlari: `employee_id`, `first_name`, `last_name`, `email`, `phone_number`, `hire_date`, `job_id`, `salary`, `commission_pct`, `manager_id`, `department_id`.

---

## **SELECT tuzilishi**

```sql
SELECT   ustunlar va ifodalar          -- 5. proyeksiya: qaysi ustunlar
FROM     jadval                        -- 1. qayerdan
WHERE    qatorlar sharti               -- 2. seleksiya: qaysi qatorlar
GROUP BY ...                           -- 3. (8-ma'ruza)
HAVING   ...                           -- 4. (8-ma'ruza)
ORDER BY tartib                        -- 6. qanday tartibda
FETCH FIRST n ROWS ONLY;               -- 7. nechta qator
```

**Proyeksiya, alias va hisoblanuvchi ustun**

```sql
SELECT employee_id,
       first_name || ' ' || last_name    AS xodim,          -- matnlarni ulash
       salary,
       salary * 12                       AS yillik_maosh,   -- hisoblanuvchi ustun
       salary * 12 * 0.12                AS "Soliq (12%)"   -- bo'shliqli alias qo'shtirnoqda
FROM   hr.employees;
```

- `AS` so'zi ixtiyoriy (Oracle'da jadval aliasida umuman yozilmaydi: `FROM hr.employees e`).
- `SELECT *` — barcha ustunlar. Darsda va tekshirishda qulay, lekin ilova kodida yozmang: keraksiz ustunlar tarmoq orqali o'tadi, jadvalga ustun qo'shilsa ilova kutmagan natija oladi (11-ma'ruza).

**Mantiqiy bajarilish tartibi**

So'rov yozilish tartibida emas, quyidagi tartibda "bajariladi":

```javascript
FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → OFFSET / FETCH
```

Bu tartib ko'p "g'alati" xatolarni tushuntiradi:

```sql
SELECT salary * 12 AS yillik
FROM   hr.employees
WHERE  yillik > 100000;          -- ORA-00904: "YILLIK": invalid identifier
-- WHERE SELECT dan OLDIN bajariladi: u paytda "yillik" degan nom hali yo'q

SELECT salary * 12 AS yillik
FROM   hr.employees
WHERE  salary * 12 > 100000      -- to'g'ri: ifodani takrorlang
ORDER  BY yillik DESC;           -- ORDER BY SELECT dan KEYIN, alias bu yerda ishlaydi
```

> Bu "mantiqiy" tartib: u natija **nima** bo'lishini belgilaydi. MBBT aslida qanday tartibda ishlashini optimizator o'zi tanlaydi (2-ma'ruzadagi deklarativlik, 11-ma'ruzadagi reja).

---

## **Predikatlar: WHERE sharti**

| Operator                                                 | Ma'nosi                                                     | Misol                                 |
| -------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------- |
| `=`, `&lt;&gt;` (`!=`), `&lt;`, `&gt;`, `&lt;=`, `&gt;=` | Taqqoslash                                                  | `salary &gt;= 10000`                  |
| `IN (...)`                                               | Ro'yxatdagi qiymatlardan biri                               | `department_id IN (50, 80, 90)`       |
| `BETWEEN a AND b`                                        | a dan b gacha, **chegaralar ham kiradi**                    | `salary BETWEEN 5000 AND 8000`        |
| `LIKE`                                                   | Shablon: `%` — istalgan uzunlikdagi matn, `_` — bitta belgi | `last_name LIKE 'K%'`                 |
| `IS NULL` / `IS NOT NULL`                                | NULL ni tekshirish                                          | `commission_pct IS NULL`              |
| `NOT`                                                    | Inkor                                                       | `job_id NOT IN ('IT_PROG', 'SA_REP')` |

```sql
-- Familiyasi ikkinchi harfi "a" bo'lganlar
SELECT first_name, last_name FROM hr.employees WHERE last_name LIKE '_a%';

-- 2015-yilda ishga kirganlar (Oracle DATE vaqtni ham saqlaydi, shuning uchun < keyingi kun)
SELECT first_name, hire_date
FROM   hr.employees
WHERE  hire_date >= DATE '2015-01-01'
AND    hire_date <  DATE '2016-01-01';

-- Matnda "%" belgisining o'zini qidirish
SELECT * FROM fan WHERE nomi LIKE '%100\%%' ESCAPE '\';
```

**AND / OR / NOT ustuvorligi**

Ustuvorlik: `NOT` → `AND` → `OR` (xuddi arifmetikada ko'paytirish qo'shishdan oldin). Vazifa: **50 yoki 80-bo'limda ishlaydigan va maoshi 10000 dan yuqori xodimlar.**

```sql
-- XATO: AND avval bajariladi
SELECT last_name, department_id, salary
FROM   hr.employees
WHERE  department_id = 50 OR department_id = 80 AND salary > 10000;
-- ma'nosi: (bo'lim = 50) OR (bo'lim = 80 AND maosh > 10000)
-- 50-bo'limning BARCHA xodimlari, maoshidan qat'i nazar, natijaga kiradi

-- TO'G'RI: qavs qo'ying yoki IN ishlating
WHERE  (department_id = 50 OR department_id = 80) AND salary > 10000;
WHERE  department_id IN (50, 80) AND salary > 10000;
```

> 💡 **Qoida:** `AND` va `OR` bir shartda uchrasa, ustuvorlikni bilsangiz ham **qavs qo'ying**. So'rov keyinchalik boshqa odam (yoki o'zingiz) tomonidan o'qiladi.

---

## **Tartiblash, DISTINCT va cheklash**

**ORDER BY**

```sql
SELECT last_name, department_id, salary
FROM   hr.employees
ORDER  BY department_id ASC,       -- avval bo'lim bo'yicha o'sish
          salary DESC;             -- bo'lim ichida maosh bo'yicha kamayish
```

- `ASC` — standart, `DESC` — kamayish.
- NULL qayerda? Oracle va PostgreSQL'da NULL "eng katta" deb hisoblanadi: `ASC` da oxirida, `DESC` da boshida. Boshqarish: `ORDER BY commission_pct DESC NULLS LAST`. MySQL'da teskari (NULL eng kichik) va `NULLS LAST` sintaksisi yo'q.
- 2-ma'ruzadan eslang: `ORDER BY` siz natija tartibi **kafolatlanmaydi**, bugun to'g'ri chiqsa ham ertaga o'zgarishi mumkin.

**DISTINCT** — natijadagi takroriy qatorlarni olib tashlaydi (butun qator bo'yicha, bitta ustun bo'yicha emas):

```sql
SELECT DISTINCT department_id FROM hr.employees;            -- qaysi bo'limlarda xodim bor
SELECT DISTINCT department_id, job_id FROM hr.employees;    -- bo'lim + lavozim juftliklari
```

**Birinchi N qator va sahifalash**

| MBBT                        | Birinchi 5 qator          | 3-sahifa (har sahifada 10 ta)            |
| --------------------------- | ------------------------- | ---------------------------------------- |
| Oracle 12c+ (SQL standarti) | `FETCH FIRST 5 ROWS ONLY` | `OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY` |
| PostgreSQL, MySQL           | `LIMIT 5`                 | `LIMIT 10 OFFSET 20`                     |
| Oracle 11g va undan eski    | `WHERE ROWNUM &lt;= 5`    | Ichki so'rov bilan                       |

```sql
-- Eng ko'p maosh oladigan 5 xodim
SELECT last_name, salary
FROM   hr.employees
ORDER  BY salary DESC
FETCH  FIRST 5 ROWS ONLY;

-- 5-o'rindagi bilan bir xil maosh oladiganlar ham kirsin
FETCH  FIRST 5 ROWS WITH TIES;
```

> `FETCH FIRST` / `LIMIT` **ORDER BY siz ma'nosiz**: "birinchi 5 ta" faqat tartib berilganda aniq. Katta `OFFSET` (masalan 100 000) sekin ishlaydi, chunki MBBT o'tkazib yuboriladigan qatorlarni ham o'qiydi; katta jadvallarda "oxirgi ko'rilgan ID dan keyingi 10 ta" usuli ishlatiladi.

---

## **Funksiyalar va CASE**

**Matn funksiyalari**

| Funksiya                                | Natija                               | Misol → natija                              |
| --------------------------------------- | ------------------------------------ | ------------------------------------------- |
| `UPPER`, `LOWER`, `INITCAP`             | Harf registri                        | `INITCAP('aLIYEV')` → `Aliyev`              |
| `LENGTH`                                | Uzunlik                              | `LENGTH('Toshkent')` → 8                    |
| `SUBSTR(s, boshi, uzunlik)`             | Qism satr                            | `SUBSTR('KI-24-01', 4, 2)` → `24`           |
| `INSTR(s, qidiruv)`                     | Pozitsiya                            | `INSTR('vali@uni.uz', '@')` → 5             |
| `TRIM`, `LTRIM`, `RTRIM`                | Chetdagi bo'shliqlarni olib tashlash | `TRIM('  MB  ')` → `MB`                     |
| `REPLACE`                               | Almashtirish                         | `REPLACE('90-123-45', '-', '')` → `9012345` |
| `LPAD`, `RPAD`                          | To'ldirish                           | `LPAD('7', 3, '0')` → `007`                 |
| `CONCAT` yoki ikki tik chiziq operatori | Ulash                                | `CONCAT('Ali', 'yev')` → `Aliyev`           |

**Sana funksiyalari** (Oracle)

| Funksiya / amal                       | Natija                                      |
| ------------------------------------- | ------------------------------------------- |
| `SYSDATE`, `SYSTIMESTAMP`             | Joriy sana-vaqt                             |
| `sana + 7`, `sana2 - sana1`           | Kunlar qo'shish; ikki sana orasidagi kunlar |
| `ADD_MONTHS(sana, 3)`                 | 3 oy keyin                                  |
| `MONTHS_BETWEEN(s2, s1)`              | Oylar farqi                                 |
| `EXTRACT(YEAR FROM sana)`             | Yil, oy, kun qismi                          |
| `TRUNC(sana)`                         | Vaqt qismini 00:00 ga tushirish             |
| `TO_CHAR(sana, 'DD.MM.YYYY')`         | Sanani matnga                               |
| `TO_DATE('01.09.2026', 'DD.MM.YYYY')` | Matnni sanaga                               |

```sql
SELECT last_name,
       hire_date,
       TO_CHAR(hire_date, 'DD.MM.YYYY')                     AS sana_uz,
       TRUNC(MONTHS_BETWEEN(SYSDATE, hire_date) / 12)       AS staj_yil,
       EXTRACT(YEAR FROM hire_date)                         AS kirgan_yil
FROM   hr.employees
ORDER  BY hire_date;
```

**NULL bilan ishlash funksiyalari**

- `COALESCE(a, b, c)` — birinchi NULL bo'lmagan qiymat (standart, barcha MBBTlarda). Oracle'da ikki argumentli `NVL(a, b)` ham bor.
- `NULLIF(a, b)` — a = b bo'lsa NULL, aks holda a. Nolga bo'linishdan himoya: `summa / NULLIF(soni, 0)`.

```sql
SELECT last_name,
       salary,
       commission_pct,
       salary * 12 * (1 + COALESCE(commission_pct, 0)) AS yillik_daromad
FROM   hr.employees;
-- COALESCE siz komissiyasi NULL bo'lgan xodimlarning daromadi NULL chiqadi (NULL "yuqumli")
```

**CASE ifodasi** — SQL dagi "if":

```sql
SELECT last_name,
       salary,
       CASE
           WHEN salary >= 15000 THEN 'yuqori'
           WHEN salary >= 7000  THEN 'o''rta'          -- apostrof ikki marta yoziladi
           ELSE 'boshlang''ich'
       END AS daraja
FROM   hr.employees;
```

Shartlar yuqoridan pastga tekshiriladi, birinchi TRUE bo'lgani olinadi; `ELSE` yozilmasa va hech biri mos kelmasa, natija NULL. Oddiy shakli ham bor: `CASE department_id WHEN 50 THEN 'Ombor' WHEN 80 THEN 'Savdo' ELSE 'Boshqa' END`.

---

## **DML: ma'lumotni o'zgartirish**

Quyidagi misollar 5-ma'ruzadagi universitet jadvallarida.

**INSERT**

```sql
-- Ustunlarni har doim nomi bilan yozing
INSERT INTO guruh (nomi, kurator, qabul_yili)
VALUES ('KI-24-01', 'Usmonov B.', 2024);

INSERT INTO talaba (pasport, email, fish, tugilgan_sana, guruh_id)
VALUES ('AB1234567', 'vali@uni.uz', 'Aliyev Vali', DATE '2006-03-14', 1);

-- Boshqa so'rov natijasini qo'shish
INSERT INTO qayd (talaba_id, fan_kodi, semestr)
SELECT talaba_id, 'MB01', 4
FROM   talaba
WHERE  guruh_id = 1;                    -- butun guruhni fanga yozish
```

`INSERT INTO talaba VALUES (...)` (ustunlarsiz) yozmang: jadvalga ustun qo'shilsa yoki tartib o'zgarsa, so'rov buziladi yoki qiymatlar noto'g'ri ustunga tushadi.

**UPDATE**

```sql
UPDATE qayd
SET    ball = 86
WHERE  talaba_id = 1 AND fan_kodi = 'MB01' AND semestr = 4;

UPDATE fan SET kredit = kredit + 1 WHERE fan_kodi = 'MB01';   -- eski qiymatdan foydalanish
```

**DELETE**

```sql
DELETE FROM qayd WHERE semestr = 4 AND ball IS NULL;
```

**WHERE tushib qolsa nima bo'ladi?**

```sql
UPDATE qayd SET ball = 0;       -- barcha talabalarning barcha baholari 0 ga aylandi
DELETE FROM talaba;             -- barcha talabalar (va CASCADE bo'lsa, barcha baholar) o'chdi
```

Bu xato real tizimlarda eng ko'p uchraydigan halokatlardan biri. Himoya odatlari:

1. Avval aynan shu `WHERE` bilan `SELECT COUNT(*)` yozing: nechta qator o'zgarishini ko'ring.
2. O'zgartirishni tranzaksiya ichida qiling va natijani tekshirib, keyin `COMMIT`; xato bo'lsa `ROLLBACK` (12-ma'ruza). SQL Developer va Live SQL'da autocommit holatini biling.
3. Ishlab turgan bazada `UPDATE`/`DELETE` ni kalit bo'yicha (`WHERE talaba_id = ...`) yozishga odatlaning.

**RETURNING** — o'zgartirilgan qatordan qiymatni qaytarish (masalan, yangi identity qiymatini). PostgreSQL'da natija oddiy so'rov kabi qaytadi: `INSERT ... RETURNING talaba_id;`. Oracle'da `RETURNING ... INTO` o'zgaruvchiga yoziladi, ya'ni PL/SQL yoki ilova kodida ishlatiladi:

```sql
DECLARE
    v_id NUMBER;
BEGIN
    INSERT INTO talaba (pasport, email, fish, tugilgan_sana, guruh_id)
    VALUES ('AC7654321', 'nodira@uni.uz', 'Karimova Nodira', DATE '2005-11-02', 1)
    RETURNING talaba_id INTO v_id;
    DBMS_OUTPUT.PUT_LINE('Yangi talaba ID: ' || v_id);
END;
/
```

**UPSERT: MERGE**

Vazifa: semestr oxirida baholar fayli keldi. Talaba bu fanga yozilgan bo'lsa, bahosini yangilash; yozilmagan bo'lsa, yangi qator qo'shish.

```sql
MERGE INTO qayd q
USING (SELECT 1 AS talaba_id, 'MB01' AS fan_kodi, 4 AS semestr, 91 AS ball FROM dual) y
ON    (q.talaba_id = y.talaba_id AND q.fan_kodi = y.fan_kodi AND q.semestr = y.semestr)
WHEN MATCHED THEN
     UPDATE SET q.ball = y.ball
WHEN NOT MATCHED THEN
     INSERT (talaba_id, fan_kodi, semestr, ball)
     VALUES (y.talaba_id, y.fan_kodi, y.semestr, y.ball);
```

Boshqa MBBTlarda: PostgreSQL `INSERT ... ON CONFLICT (...) DO UPDATE` (15-versiyadan `MERGE` ham bor), MySQL `INSERT ... ON DUPLICATE KEY UPDATE`.

---

## **Ikki ogohlantirish**

**1. "= NULL" ishlamaydi.** 2-ma'ruzadan: `NULL = NULL` natijasi UNKNOWN, `WHERE` esa faqat TRUE qatorlarni qaytaradi.

```sql
SELECT last_name FROM hr.employees WHERE commission_pct = NULL;   -- 0 qator
SELECT last_name FROM hr.employees WHERE commission_pct IS NULL;  -- to'g'ri
```

**2. Foydalanuvchi matnini so'rovga yopishtirish — SQL injection urug'i.** Ilova kodida (Python):

```python
ism = input("Ism: ")                                  # foydalanuvchi kiritadi
sql = "SELECT * FROM talaba WHERE fish = '" + ism + "'"
```

Foydalanuvchi `' OR '1'='1` deb kiritsa, so'rov `... WHERE fish = '' OR '1'='1'` ga aylanadi va **barcha** talabalar qaytadi. Kiritilgan matn ma'lumot emas, so'rovning bir qismiga aylandi. To'g'ri usul — **bog'langan o'zgaruvchi** (parametr): `WHERE fish = :ism`, qiymat alohida uzatiladi. Mexanizm va himoya 13-ma'ruzada, ilova kodida 14-ma'ruzada.

---

## **AI yozgan so'rovni tekshirish**

Bugun so'rovlarni ko'pincha AI yordamchisi yozadi. Uni ishlatishdan oldin quyidagilarni tekshiring:

1. **Jadval va ustun nomlari** haqiqatan sizning sxemangizda bormi (AI nomlarni "o'ylab topadi").
2. **AND/OR** aralashganda qavslar to'g'rimi.
3. **NULL** qanday ishlanadi: `= NULL`, `NOT IN`, NULL li arifmetika.
4. **Sana chegaralari**: `BETWEEN` va Oracle `DATE` ning vaqt qismi.
5. **Top-N** so'rovida `ORDER BY` bormi.
6. **DML** da `WHERE` bormi va u kalit bo'yicha-mi; avval `SELECT` bilan sinab ko'ring.
7. **Sintaksis qaysi MBBT uchun**: `LIMIT` Oracle'da ishlamaydi, `FETCH FIRST` eski MySQL'da ishlamaydi.

---

## **Xulosa**

- `SELECT` — proyeksiya (ustunlar), `WHERE` — seleksiya (qatorlar). Mantiqiy tartib: FROM → WHERE → SELECT → ORDER BY → FETCH; shu sababli alias `WHERE` da ishlamaydi, `ORDER BY` da ishlaydi.
- Predikatlar: taqqoslash, `IN`, `BETWEEN` (chegaralar kiradi), `LIKE` (`%`, `_`), `IS NULL`. AND OR dan kuchli: qavs qo'ying.
- `ORDER BY` siz tartib kafolatlanmaydi; top-N va sahifalash Oracle'da `OFFSET ... FETCH`, boshqalarida `LIMIT`.
- Funksiyalar: matn, sana, `COALESCE`, `NULLIF`, `CASE`.
- DML: `INSERT` (ustunlar nomi bilan), `UPDATE`, `DELETE`, `MERGE`. `WHERE` siz UPDATE/DELETE — butun jadval.
- Foydalanuvchi matni so'rovga yopishtirilmaydi, parametr sifatida uzatiladi.

## **Nazorat savollari**

1. Proyeksiya va seleksiya farqi nimada? SQL ning qaysi bandlari ularga mos keladi?
2. So'rovning mantiqiy bajarilish tartibini yozing. Nima uchun `WHERE` da `SELECT` dagi aliasni ishlatib bo'lmaydi?
3. `BETWEEN 5000 AND 8000` chegaralarni o'z ichiga oladimi?
4. `LIKE` dagi `%` va `_` farqi nima? "Ikkinchi harfi a" shartini yozing.
5. `WHERE a = 1 OR a = 2 AND b &gt; 5` qanday tushuniladi? Qanday tuzatiladi?
6. Oracle'da `ORDER BY ... ASC` da NULL qiymatlar qayerda turadi? Buni qanday o'zgartirish mumkin?
7. `DISTINCT` qaysi ustunlar bo'yicha takrorni olib tashlaydi?
8. Oracle va PostgreSQL da "eng yuqori maoshli 5 xodim" so'rovini yozing.
9. `COALESCE` va `NULLIF` qanday masalalarni hal qiladi?
10. `CASE` da `ELSE` yozilmasa nima bo'ladi?
11. Nima uchun `INSERT` da ustunlar ro'yxatini yozish kerak?
12. `WHERE` siz `UPDATE` dan himoyalanishning uchta odatini ayting.
13. `MERGE` qanday vazifani bajaradi? MySQL va PostgreSQL dagi muqobillarini ayting.

## **Test savollari**

1. So'rovning mantiqiy bajarilishida birinchi qaysi band ishlaydi? A) SELECT   B) WHERE   C) FROM   D) ORDER BY
2. Qaysi bandda `SELECT` dagi aliasni ishlatish mumkin? A) WHERE   B) FROM   C) ORDER BY   D) Hech qaysisida
3. `salary BETWEEN 5000 AND 8000` qaysi qiymatlarni o'z ichiga oladi? A) Faqat 5001–7999   B) 5000 va 8000 ham   C) Faqat 8000   D) Faqat 5000
4. `LIKE 'K_%'` qanday satrlarni topadi? A) Faqat "K"   B) "K" bilan boshlanuvchi, kamida 2 belgili   C) "K" bilan tugovchi   D) Ichida "K" bor
5. `WHERE dept = 50 OR dept = 80 AND salary &gt; 10000` da birinchi qaysi amal bajariladi? A) OR   B) AND   C) Chapdan o'ngga   D) Xato beradi
6. Komissiyasi kiritilmagan xodimlarni topish? A) `commission_pct = NULL`   B) `commission_pct IS NULL`   C) `commission_pct = 0`   D) `commission_pct = ''`
7. Oracle'da birinchi 5 qatorni olishning standart usuli? A) `LIMIT 5`   B) `TOP 5`   C) `FETCH FIRST 5 ROWS ONLY`   D) `FIRST 5`
8. `ORDER BY salary DESC` da Oracle NULL qiymatlarni qayerga qo'yadi? A) Boshiga   B) Oxiriga   C) Olib tashlaydi   D) 0 deb hisoblaydi
9. `DISTINCT department_id, job_id` nimani qaytaradi? A) Faqat noyob bo'limlar   B) Faqat noyob lavozimlar   C) Noyob (bo'lim, lavozim) juftliklari   D) Xato
10. `COALESCE(NULL, NULL, 5, 7)` natijasi? A) NULL   B) 5   C) 7   D) 12
11. Nolga bo'linishdan himoya uchun qaysi funksiya ishlatiladi? A) `NVL`   B) `NULLIF`   C) `TRIM`   D) `ROUND`
12. `CASE` da hech bir shart bajarilmasa va `ELSE` yo'q bo'lsa? A) Xato   B) 0   C) NULL   D) Birinchi THEN qiymati
13. `UPDATE qayd SET ball = 0;` nima qiladi? A) Xato beradi   B) Faqat birinchi qatorni o'zgartiradi   C) Barcha qatorlarda ballni 0 qiladi   D) Hech narsa qilmaydi
14. Oracle'da UPSERT (bor bo'lsa yangilash, yo'q bo'lsa qo'shish) qaysi buyruq bilan bajariladi? A) `UPSERT`   B) `REPLACE`   C) `MERGE`   D) `INSERT OR UPDATE`
15. Foydalanuvchi kiritgan matnni so'rovga xavfsiz uzatish usuli? A) Satrlarni `+` bilan ulash   B) Parametr (bog'langan o'zgaruvchi)   C) `UPPER` bilan o'rash   D) `DISTINCT` qo'shish
<details>
<summary>Javoblar (ko'rish uchun bosing)</summary>

1–C, 2–C, 3–B, 4–B, 5–B, 6–B, 7–C, 8–A, 9–C, 10–B, 11–B, 12–C, 13–C, 14–C, 15–B.

</details>

## **Mustaqil ish uchun topshiriq**

Oracle Live SQL da `hr.employees` jadvali bo'yicha 10 ta so'rov yozing: (1) 60-bo'lim xodimlari, familiya bo'yicha; (2) maoshi 5000–9000 oralig'idagilar, kamayish tartibida; (3) familiyasi "S" bilan boshlanuvchilar; (4) komissiya oladiganlar; (5) eng uzoq ishlayotgan 3 xodim; (6) 3-sahifa (har sahifada 5 ta) xodimlar ro'yxati; (7) har bir xodimning ish staji (yil); (8) maosh darajasi `CASE` bilan; (9) noyob lavozimlar ro'yxati; (10) komissiya bilan yillik daromad. So'ng o'z universitet jadvallaringizda `INSERT`, `UPDATE`, `DELETE` va `MERGE` ni bajarib, har birini avval `SELECT` bilan tekshiring. Bitta so'rovni AI yordamchisiga yozdirib, yuqoridagi 7 bandli ro'yxat bo'yicha tekshiring va topilgan kamchilikni yozing.

## **Adabiyotlar va manbalar**

1. Oracle Database SQL Language Reference. SELECT: [https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/SELECT.html](https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/SELECT.html)
2. Oracle Database SQL Language Reference. MERGE: [https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/MERGE.html](https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/MERGE.html)
3. Oracle FreeSQL (Live SQL) — brauzerda Oracle SQL: [https://freesql.com](https://freesql.com/)
4. Metanit. SQL: SELECT, WHERE, ORDER BY: [https://metanit.com/sql/](https://metanit.com/sql/)
5. LearnSQL. SQL Order of Operations: [https://learnsql.com/blog/sql-order-of-operations/](https://learnsql.com/blog/sql-order-of-operations/)
6. Beaulieu A. Learning SQL, 3-nashr, 3–4-boblar (Query Primer, Filtering) va 7-bob (Data Generation, Manipulation, Conversion).
7. Allen Teylor. Boshlovchilar uchun SQL. Gold Print Press, 2026.
