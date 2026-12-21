---
title: "Subquery, CTE va window funksiyalari"
course: "malumotlar-bazasi"
kind: "mavzu"
number: 9
slug: "9-mavzu"
notionId: "3c1bf1d8-d31f-80c0-866d-f18508d2d4ca"
updated: "2026-12-18T08:15:00.000Z"
---

---

**20 daq — Ichki so'rovlar:** skalyar; jadvalli (derived table); bog'liq (correlated) va bog'liq bo'lmagan; IN; EXISTS / NOT EXISTS; NOT IN va NULL muammosi

**15 daq — CTE:** WITH; murakkab so'rovni bosqichlarga ajratish; rekursiv CTE (ierarxiya misolida)

**35 daq — Oyna funksiyalari** _(ma'ruzaning yadrosi):_ oyna funksiyasi tushunchasi; OVER; PARTITION BY; oyna ichidagi ORDER BY; ROW_NUMBER; RANK va DENSE_RANK; LAG / LEAD; yig'iluvchi jami (running total); frame (ROWS BETWEEN); GROUP BY va oyna funksiyasi tub farqi

**10 daq — Klassik masala:** "har bir guruh ichidagi eng yaxshi 3 ta yozuv"ni subquery, CTE va oyna funksiyasi bilan yechish

**Ko'nikma:** "har bir guruh ichidagi eng yaxshi 3 ta yozuv" tipidagi masalani oyna funksiyasi bilan yecha olish.

---

## **Ma'ruza maqsadi**

Ma'ruza oxirida talaba:

1. ichki so'rov turlarini (skalyar, jadvalli, bog'liq) farqlaydi va har birini to'g'ri joyda ishlatadi;
2. `IN`, `EXISTS`, `NOT EXISTS` ni qo'llaydi va `NOT IN` + NULL tuzog'ini tushuntiradi;
3. murakkab so'rovni `WITH` (CTE) bilan o'qiladigan bosqichlarga ajratadi, ierarxiyani rekursiv CTE bilan chiqaradi;
4. oyna funksiyasi va `GROUP BY` ning tub farqini tushuntiradi;
5. `ROW_NUMBER`, `RANK`, `DENSE_RANK`, `LAG`, `LEAD`, yig'iluvchi jami va frame ni qo'llaydi;
6. "har guruhdagi eng yaxshi N ta" masalasini kamida ikki usulda yecha oladi.

**Asosiy tushunchalar**

| Atama                                               | Qisqa ta'rif                                                                                                      |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Ichki so'rov (subquery)                             | Boshqa so'rov ichiga qavs bilan joylashtirilgan SELECT                                                            |
| Skalyar ichki so'rov                                | Aynan bitta qiymat (1 qator × 1 ustun) qaytaradi                                                                  |
| Jadvalli ichki so'rov (derived table / inline view) | `FROM` ichidagi, vaqtinchalik jadval kabi ishlatiladigan so'rov                                                   |
| Bog'liq ichki so'rov (correlated)                   | Tashqi so'rovning joriy qatoridagi qiymatga murojaat qiladi; mantiqan har bir tashqi qator uchun qayta bajariladi |
| CTE (Common Table Expression)                       | `WITH nom AS (...)` bilan nomlangan, so'rov ichida bir necha marta ishlatiladigan natija                          |
| Rekursiv CTE                                        | O'ziga murojaat qiluvchi CTE: ierarxiya va graflarni yurish uchun                                                 |
| Oyna funksiyasi (window function)                   | Har bir qator uchun unga "qo'shni" qatorlar to'plami (oyna) bo'yicha hisoblanadi; qatorlar soni kamaymaydi        |
| PARTITION BY                                        | Oynani guruhlarga bo'lish                                                                                         |
| Frame                                               | Oyna ichida joriy qatorga nisbatan qaysi qatorlar olinishi: `ROWS BETWEEN ...`                                    |

---

## **Ichki so'rovlar**

**1. Skalyar ichki so'rov** — bitta qiymat; ifoda kerak bo'lgan har qanday joyda ishlatiladi.

```sql
-- Maoshi kompaniya o'rtachasidan yuqori xodimlar
SELECT last_name, salary
FROM   hr.employees
WHERE  salary > (SELECT AVG(salary) FROM hr.employees)
ORDER  BY salary DESC;

-- Har bir xodim yonida kompaniya o'rtachasi va farq
SELECT last_name, salary,
       (SELECT ROUND(AVG(salary)) FROM hr.employees)            AS ortacha,
       salary - (SELECT ROUND(AVG(salary)) FROM hr.employees)   AS farq
FROM   hr.employees;
```

Skalyar so'rov bir nechta qator qaytarsa — xato: `ORA-01427: single-row subquery returns more than one row`.

**2. Ko'p qatorli ichki so'rov: IN, ANY, ALL**

```sql
-- Toronto yoki Londonda joylashgan bo'limlar xodimlari
SELECT last_name, department_id
FROM   hr.employees
WHERE  department_id IN (SELECT d.department_id
                         FROM   hr.departments d
                         JOIN   hr.locations l ON l.location_id = d.location_id
                         WHERE  l.city IN ('Toronto', 'London'));

-- 60-bo'limdagi HAR QANDAY xodimdan ko'p maosh oluvchilar (ya'ni eng kattasidan ham ko'p)
SELECT last_name, salary
FROM   hr.employees
WHERE  salary > ALL (SELECT salary FROM hr.employees WHERE department_id = 60);
```

`&gt; ALL (...)` = "maksimumdan katta", `&gt; ANY (...)` = "minimumdan katta". Ko'pincha `MAX`/`MIN` bilan yozish tushunarliroq.

**3. Jadvalli ichki so'rov (derived table)** — `FROM` ichida:

```sql
-- O'rtacha maoshi 8000 dan yuqori bo'limlar va ularning nomi
SELECT d.department_name, b.ortacha
FROM  (SELECT department_id, ROUND(AVG(salary)) AS ortacha
       FROM   hr.employees
       GROUP  BY department_id) b
JOIN   hr.departments d ON d.department_id = b.department_id
WHERE  b.ortacha > 8000;
```

Bu 7-ma'ruzadagi "ko'paygan qatorlar" muammosining yechimi ham: har bir 1:M ni avval alohida agregatlab, keyin JOIN qilish.

**4. Bog'liq ichki so'rov (correlated)** — tashqi qatorga murojaat qiladi:

```sql
-- O'z bo'limidagi o'rtacha maoshdan ko'p oladigan xodimlar
SELECT e.last_name, e.department_id, e.salary
FROM   hr.employees e
WHERE  e.salary > (SELECT AVG(i.salary)
                   FROM   hr.employees i
                   WHERE  i.department_id = e.department_id);   -- e — tashqi so'rovdan
```

Mantiqan har bir xodim uchun uning bo'limi o'rtachasi qayta hisoblanadi. Optimizator buni ko'pincha JOIN ga aylantirib tezlashtiradi, lekin ba'zan juda sekin bo'ladi (11-ma'ruza).

**5. EXISTS va NOT EXISTS** — "kamida bitta mos qator bormi?"

```sql
-- Kamida bitta xodimi bor bo'limlar
SELECT d.department_name
FROM   hr.departments d
WHERE  EXISTS (SELECT 1 FROM hr.employees e WHERE e.department_id = d.department_id);

-- Hech qachon lavozimini o'zgartirmagan xodimlar
SELECT e.last_name
FROM   hr.employees e
WHERE  NOT EXISTS (SELECT 1 FROM hr.job_history h WHERE h.employee_id = e.employee_id);
```

`EXISTS` faqat qator borligini tekshiradi, shuning uchun ichida `SELECT 1` yoki `SELECT *` farqsiz; birinchi mos qator topilishi bilan to'xtaydi.

**NOT IN va NULL tuzog'i**

Vazifa: **hech kimga rahbar bo'lmagan xodimlar.**

```sql
-- XATO: 0 qator qaytaradi!
SELECT last_name
FROM   hr.employees
WHERE  employee_id NOT IN (SELECT manager_id FROM hr.employees);
```

Sabab: bosh direktorning `manager_id` si NULL, ya'ni ichki ro'yxatda NULL bor. `x NOT IN (1, 2, NULL)` = `x &lt;&gt; 1 AND x &lt;&gt; 2 AND x &lt;&gt; NULL`. Oxirgi taqqoslash har doim UNKNOWN, demak butun shart hech qachon TRUE bo'lmaydi (2-ma'ruzadagi uch qiymatli mantiq).

```sql
-- TO'G'RI 1: NULL ni olib tashlash
WHERE employee_id NOT IN (SELECT manager_id FROM hr.employees WHERE manager_id IS NOT NULL);

-- TO'G'RI 2 (tavsiya): NOT EXISTS — NULL ga befarq
SELECT e.last_name
FROM   hr.employees e
WHERE  NOT EXISTS (SELECT 1 FROM hr.employees x WHERE x.manager_id = e.employee_id);
```

> 💡 **Qoida:** ichki so'rov ustunida NULL bo'lishi mumkin bo'lsa, `NOT IN` o'rniga `NOT EXISTS` yozing. `IN` va `EXISTS` esa NULL bilan bir xil to'g'ri natija beradi.

---

## **CTE: WITH**

Ichki so'rovlar bir-birining ichiga joylashganda so'rov "ichidan tashqariga" o'qiladi va tez chalkashadi. **CTE** har bir bosqichga nom berib, so'rovni **yuqoridan pastga** o'qiladigan qiladi.

```sql
WITH bolim_statistika AS (                         -- 1-bosqich: har bo'lim bo'yicha
    SELECT department_id,
           COUNT(*)             AS xodimlar,
           ROUND(AVG(salary))   AS ortacha
    FROM   hr.employees
    GROUP  BY department_id
),
kompaniya AS (                                     -- 2-bosqich: umumiy o'rtacha
    SELECT ROUND(AVG(salary)) AS ortacha FROM hr.employees
)
SELECT d.department_name, b.xodimlar, b.ortacha,   -- 3-bosqich: natija
       b.ortacha - k.ortacha AS farq
FROM   bolim_statistika b
JOIN   hr.departments d ON d.department_id = b.department_id
CROSS  JOIN kompaniya k
WHERE  b.ortacha > k.ortacha
ORDER  BY farq DESC;
```

**CTE ning afzalliklari:** o'qilishi oson; bitta natijani so'rov ichida bir necha marta ishlatish mumkin; har bosqichni alohida tekshirish mumkin (oxirgi SELECT o'rniga `SELECT * FROM bolim_statistika` yozib ko'ring). CTE natijasi faqat shu bitta so'rov davomida mavjud; doimiy nomlangan so'rov kerak bo'lsa — `VIEW` (13-ma'ruza).

**Rekursiv CTE: ierarxiya**

HR dagi xodimlar daraxt hosil qiladi: bosh direktor → bo'lim rahbarlari → xodimlar. Daraxt chuqurligi oldindan noma'lum, shuning uchun oddiy JOIN lar yetmaydi.

```sql
WITH ierarxiya (employee_id, xodim, manager_id, daraja) AS (
    -- 1) Boshlang'ich qism (anchor): ildiz — rahbari yo'q xodim
    SELECT employee_id, first_name || ' ' || last_name, manager_id, 1
    FROM   hr.employees
    WHERE  manager_id IS NULL
    UNION ALL
    -- 2) Rekursiv qism: oldingi darajadagilarning bo'ysunuvchilari
    SELECT e.employee_id, e.first_name || ' ' || e.last_name, e.manager_id, i.daraja + 1
    FROM   hr.employees e
    JOIN   ierarxiya i ON e.manager_id = i.employee_id
)
SELECT LPAD(' ', (daraja - 1) * 4) || xodim AS tuzilma, daraja
FROM   ierarxiya
ORDER  BY daraja, xodim;
```

Ishlash tartibi: anchor 1-darajani beradi → rekursiv qism undan 2-darajani topadi → 2-darajadan 3-darajani → ... yangi qator chiqmay qolguncha. Oracle'da `WITH` dan keyin ustunlar ro'yxati majburiy va `RECURSIVE` so'zi yozilmaydi; PostgreSQL va MySQL'da `WITH RECURSIVE` yoziladi. Oracle'ning eski, o'ziga xos sintaksisi `CONNECT BY PRIOR` ham bor.

Boshqa qo'llanishlar: fanlar zanjiri ("bu fanni olish uchun qaysi fanlar oldin o'tilgan bo'lishi kerak"), kategoriya daraxti, sana ketma-ketligini hosil qilish.

---

## **Oyna funksiyalari**

**Tub farq: GROUP BY va oyna funksiyasi**

- `GROUP BY` qatorlarni **siqadi**: 107 xodim → 12 bo'lim qatori. Xodim familiyasi natijada qolmaydi.
- Oyna funksiyasi qatorlarni **saqlaydi**: 107 xodim → 107 qator, har biriga "o'z guruhi" bo'yicha hisoblangan qiymat qo'shiladi.

```sql
SELECT last_name, department_id, salary,
       ROUND(AVG(salary) OVER (PARTITION BY department_id)) AS bolim_ortacha,
       salary - ROUND(AVG(salary) OVER (PARTITION BY department_id)) AS farq
FROM   hr.employees
ORDER  BY department_id, salary DESC;
```

Bitta so'rovda har bir xodim, uning maoshi va o'z bo'limi o'rtachasi bilan farqi. GROUP BY bilan buning uchun ichki so'rov va JOIN kerak edi.

**OVER sintaksisi**

```javascript
funksiya(...) OVER (
    PARTITION BY ...       -- oynani guruhlarga bo'lish (ixtiyoriy; yo'q bo'lsa — butun natija bitta oyna)
    ORDER BY ...           -- oyna ichidagi tartib (reyting, LAG/LEAD, yig'iluvchi jami uchun)
    ROWS BETWEEN ...       -- frame: joriy qatorga nisbatan qaysi qatorlar (ixtiyoriy)
)
```

**Reyting funksiyalari**

Bitta bo'limdagi maoshlar: 9000, 8000, 8000, 7000.

| salary | ROW_NUMBER | RANK | DENSE_RANK |
| ------ | ---------- | ---- | ---------- |
| 9000   | 1          | 1    | 1          |
| 8000   | 2          | 2    | 2          |
| 8000   | 3          | 2    | 2          |
| 7000   | 4          | 4    | 3          |

- `ROW_NUMBER()` — har doim 1, 2, 3, ...; teng qiymatlarga ham har xil raqam (qaysi biri birinchi — tasodifiy, agar `ORDER BY` ga qo'shimcha ustun qo'shilmasa).
- `RANK()` — teng qiymatlarga bir xil o'rin, keyingi o'rin "sakraydi" (sportdagidek: ikki kumush, bronza yo'q).
- `DENSE_RANK()` — teng qiymatlarga bir xil o'rin, sakrashsiz.
- `NTILE(4)` — qatorlarni teng 4 guruhga (kvartillarga) bo'ladi.

```sql
SELECT last_name, department_id, salary,
       ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rn,
       RANK()       OVER (PARTITION BY department_id ORDER BY salary DESC) AS rnk,
       DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS drnk
FROM   hr.employees
ORDER  BY department_id, salary DESC;
```

**LAG va LEAD** — oldingi va keyingi qator qiymati:

```sql
-- Har bir xodim va undan oldin ishga kirgan xodim (bo'lim ichida), oradagi kunlar
SELECT department_id, last_name, hire_date,
       LAG(last_name) OVER (PARTITION BY department_id ORDER BY hire_date) AS oldingi_xodim,
       hire_date - LAG(hire_date) OVER (PARTITION BY department_id ORDER BY hire_date) AS kun_farqi
FROM   hr.employees
ORDER  BY department_id, hire_date;
```

Tipik qo'llanishlar: oyma-oy savdo o'sishi (`joriy - LAG(joriy)`), talabaning oldingi semestrdagi bali bilan solishtirish, ketma-ket hodisalar orasidagi vaqt.

**Yig'iluvchi jami (running total) va frame**

```sql
SELECT department_id, last_name, hire_date, salary,
       SUM(salary) OVER (PARTITION BY department_id
                         ORDER BY hire_date, employee_id
                         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS yigiluvchi_fond,
       ROUND(AVG(salary) OVER (PARTITION BY department_id
                               ORDER BY hire_date, employee_id
                               ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)) AS sirpanuvchi_ortacha_3
FROM   hr.employees
ORDER  BY department_id, hire_date;
```

| Frame                                                      | Ma'nosi                                      |
| ---------------------------------------------------------- | -------------------------------------------- |
| `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`         | Boshidan joriy qatorgacha — yig'iluvchi jami |
| `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`                 | Oxirgi 3 qator — sirpanuvchi o'rtacha        |
| `ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING`                 | Oldingi, joriy va keyingi                    |
| `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` | Butun bo'lim                                 |

> **Frame yozilmasa nima bo'ladi?** `OVER` da `ORDER BY` bo'lsa, standart frame — `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. `RANGE` da tartib qiymati teng qatorlar birga olinadi, shuning uchun bir kunda ishga kirgan ikki xodimda yig'iluvchi jami "sakraydi". Aniq natija uchun `ROWS` ni o'zingiz yozing va `ORDER BY` ga noyob ustun (`employee_id`) qo'shing.

**Oyna funksiyasi WHERE da ishlatilmaydi.** Mantiqiy tartibda oyna funksiyalari `SELECT` bosqichida hisoblanadi, ya'ni `WHERE` dan keyin:

```javascript
FROM → WHERE → GROUP BY → HAVING → oyna funksiyalari → SELECT → ORDER BY → FETCH
```

Shuning uchun `WHERE ROW_NUMBER() OVER (...) &lt;= 3` — xato. Natijani avval CTE yoki ichki so'rovga o'rab, keyin filtrlash kerak. Bu keyingi bo'limdagi klassik masalaning kaliti.

---

## **Klassik masala: har bo'limdagi eng ko'p maosh oluvchi 3 xodim**

**1-usul: bog'liq ichki so'rov** — "mendan ko'p oladiganlar soni 3 dan kam":

```sql
SELECT e.department_id, e.last_name, e.salary
FROM   hr.employees e
WHERE  (SELECT COUNT(DISTINCT i.salary)
        FROM   hr.employees i
        WHERE  i.department_id = e.department_id
        AND    i.salary > e.salary) < 3
ORDER  BY e.department_id, e.salary DESC;
```

Ishlaydi, lekin tushunish qiyin va har bir xodim uchun bo'limni qayta ko'rib chiqadi.

**2-usul: CTE + oyna funksiyasi** (tavsiya etiladi):

```sql
WITH reyting AS (
    SELECT department_id, last_name, salary,
           DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS orin
    FROM   hr.employees
)
SELECT department_id, last_name, salary, orin
FROM   reyting
WHERE  orin <= 3
ORDER  BY department_id, orin;
```

**Qaysi reyting funksiyasi?** Bu yana biznes savoli:

| Talab                                                        | Funksiya     |
| ------------------------------------------------------------ | ------------ |
| Aynan 3 ta qator, teng maoshlilardan biri tushib qolsa ham   | `ROW_NUMBER` |
| Eng yuqori 3 xil maosh darajasidagi barcha xodimlar          | `DENSE_RANK` |
| Sport reytingidagidek o'rinlar (teng o'rindan keyin sakrash) | `RANK`       |

**3-usul: oddiy top-N emas!** `ORDER BY salary DESC FETCH FIRST 3 ROWS ONLY` butun kompaniya bo'yicha 3 tani beradi, har bo'lim bo'yicha emas. Bu AI yozgan so'rovlarda tez-tez uchraydigan xato.

---

## **Xulosa**

- Ichki so'rovlar: skalyar (bitta qiymat), ko'p qatorli (`IN`, `ANY`, `ALL`), jadvalli (`FROM` ichida), bog'liq (tashqi qatorga murojaat).
- `EXISTS` — "bormi?" savoli; `NOT IN` ro'yxatda NULL bo'lsa hech narsa qaytarmaydi — `NOT EXISTS` ishlating.
- CTE (`WITH`) so'rovni nomlangan bosqichlarga ajratadi; rekursiv CTE ierarxiyani yuradi (Oracle'da ustunlar ro'yxati bilan, `RECURSIVE` so'zisiz).
- Oyna funksiyasi qatorlarni saqlaydi, `GROUP BY` siqadi. `PARTITION BY` — guruh, `ORDER BY` — tartib, `ROWS BETWEEN` — frame.
- `ROW_NUMBER`, `RANK`, `DENSE_RANK` tenglik holatida farq qiladi; `LAG`/`LEAD` — qo'shni qatorlar; `SUM() OVER (... ROWS ...)` — yig'iluvchi jami.
- Oyna funksiyasini `WHERE` da ishlatib bo'lmaydi: CTE ga o'rab, keyin filtrlang — "har guruhda top-N" ning standart yechimi.

## **Nazorat savollari**

1. Skalyar, jadvalli va bog'liq ichki so'rovlarga bittadan misol keltiring.
2. ORA-01427 xatosi qachon chiqadi?
3. `&gt; ALL (...)` va `&gt; ANY (...)` ni `MAX`/`MIN` orqali qanday ifodalash mumkin?
4. `EXISTS` qanday ishlaydi va nima uchun ichida `SELECT 1` yoziladi?
5. Nima uchun `NOT IN` ro'yxatida NULL bo'lsa, natija bo'sh chiqadi?
6. CTE ning ichki so'rovdan afzalliklarini ayting.
7. Rekursiv CTE ning ikki qismini va ishlash tartibini tushuntiring.
8. `GROUP BY` va oyna funksiyasi natijasidagi qatorlar soni qanday farq qiladi?
9. `PARTITION BY`, oyna ichidagi `ORDER BY` va frame nima uchun kerak?
10. 100, 90, 90, 80 qiymatlari uchun `ROW_NUMBER`, `RANK`, `DENSE_RANK` ni yozing.
11. `LAG` va `LEAD` ga amaliy misol keltiring.
12. Nima uchun frame ni `ROWS` bilan aniq yozish tavsiya etiladi?
13. Nima uchun oyna funksiyasini `WHERE` da ishlatib bo'lmaydi va bu qanday aylanib o'tiladi?

## **Test savollari**

1. Aynan bitta qiymat qaytaradigan ichki so'rov qanday ataladi? A) Jadvalli   B) Skalyar   C) Rekursiv   D) Bog'liq
2. Tashqi so'rovning joriy qatoriga murojaat qiluvchi ichki so'rov? A) Skalyar   B) Derived table   C) Bog'liq (correlated)   D) CTE
3. Skalyar ichki so'rov bir nechta qator qaytarsa Oracle qanday xato beradi? A) ORA-00979   B) ORA-01427   C) ORA-00904   D) ORA-02291
4. Ichki ro'yxatda NULL bo'lsa, `x NOT IN (ro'yxat)` nima qaytaradi? A) Barcha qatorlarni   B) Hech bir qatorni (TRUE bo'lmaydi)   C) Faqat NULL qatorlarni   D) Xato
5. NULL ga befarq bo'lgan "bog'langan yozuvi yo'q" tekshiruvi? A) `NOT IN`   B) `NOT EXISTS`   C) `&lt;&gt; ALL`   D) `!= ANY`
6. `salary &gt; ALL (SELECT salary ... )` nimaga teng? A) Minimumdan katta   B) Maksimumdan katta   C) O'rtachadan katta   D) Har qandayidan kichik
7. CTE qaysi kalit so'z bilan boshlanadi? A) `VIEW`   B) `WITH`   C) `TEMP`   D) `DECLARE`
8. Oracle'da rekursiv CTE ning majburiy qismi? A) `RECURSIVE` so'zi   B) CTE nomidan keyingi ustunlar ro'yxati va `UNION ALL`   C) `CONNECT BY`   D) `GROUP BY`
9. 107 xodimga `AVG(salary) OVER (PARTITION BY department_id)` qo'llansa, natijada nechta qator? A) Bo'limlar soni   B) 1   C) 107   D) 107 × bo'limlar
10. 9000, 8000, 8000, 7000 uchun `RANK()` qiymatlari? A) 1, 2, 3, 4   B) 1, 2, 2, 3   C) 1, 2, 2, 4   D) 1, 1, 2, 3
11. Xuddi shu qiymatlar uchun `DENSE_RANK()`? A) 1, 2, 3, 4   B) 1, 2, 2, 3   C) 1, 2, 2, 4   D) 1, 1, 1, 2
12. Oldingi qator qiymatini qaytaruvchi funksiya? A) `LEAD`   B) `LAG`   C) `FIRST`   D) `PRIOR`
13. Yig'iluvchi jami uchun frame? A) `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`   B) `ROWS BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`   C) `ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING`   D) Frame kerak emas
14. `WHERE ROW_NUMBER() OVER (...) &lt;= 3` nima uchun ishlamaydi? A) Sintaksis eskirgan   B) Oyna funksiyalari WHERE dan keyin hisoblanadi   C) ROW_NUMBER faqat GROUP BY bilan ishlaydi   D) Ishlaydi
15. "Har bo'limda eng yuqori 3 maosh darajasidagi barcha xodimlar" uchun qaysi funksiya mos? A) `ROW_NUMBER`   B) `DENSE_RANK`   C) `LAG`   D) `NTILE`
<details>
<summary>Javoblar (ko'rish uchun bosing)</summary>

1–B, 2–C, 3–B, 4–B, 5–B, 6–B, 7–B, 8–B, 9–C, 10–C, 11–B, 12–B, 13–A, 14–B, 15–B.

</details>

## **Mustaqil ish uchun topshiriq**

HR sxemasida: (1) o'z bo'limidagi eng kam maosh oluvchi xodimlar (bog'liq ichki so'rov va oyna funksiyasi bilan, ikki usulda); (2) xodimi yo'q bo'limlar (`NOT EXISTS` bilan) va bu so'rovni `NOT IN` bilan yozganda nima bo'lishini tekshiring; (3) Steven King'dan boshlab tashkiliy tuzilmani rekursiv CTE bilan, chekinish va daraja bilan chiqaring; (4) har bir bo'limda maosh bo'yicha eng yuqori 2 xodim (`ROW_NUMBER` va `DENSE_RANK` bilan, farqini izohlang); (5) bo'lim ichida ishga kirish sanasi bo'yicha yig'iluvchi maosh fondi; (6) har bir xodim uchun o'zidan keyin ishga kirgan xodim va oradagi kunlar (`LEAD`). O'z universitet jadvallaringizda: har bir fan bo'yicha eng yuqori ball olgan 3 talaba va talabaning har semestrdagi o'rtacha bali oldingi semestrga nisbatan o'zgarishi.

## **Adabiyotlar va manbalar**

1. Oracle Database SQL Language Reference. Using Subqueries: [https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Using-Subqueries.html](https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Using-Subqueries.html)
2. Oracle Database SQL Language Reference. Analytic Functions: [https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Analytic-Functions.html](https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Analytic-Functions.html)
3. Oracle-Base. Recursive Subquery Factoring (rekursiv WITH): [https://oracle-base.com/articles/11g/recursive-subquery-factoring-11gr2](https://oracle-base.com/articles/11g/recursive-subquery-factoring-11gr2)
4. LearnSQL. SQL Window Functions Cheat Sheet: [https://learnsql.com/blog/sql-window-functions-cheat-sheet/](https://learnsql.com/blog/sql-window-functions-cheat-sheet/)
5. Моргунов Е. П. PostgreSQL. Основы языка SQL (подзапросы, общие табличные выражения, оконные функции).
6. Beaulieu A. Learning SQL, 3-nashr, 9-bob (Subqueries) va 16-bob (Analytic Functions).
7. Allen Teylor. Boshlovchilar uchun SQL. Gold Print Press, 2026.
