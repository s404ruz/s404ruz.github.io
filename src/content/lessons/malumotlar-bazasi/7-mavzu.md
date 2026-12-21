---
title: "JOIN va to'plam amallari"
course: "malumotlar-bazasi"
kind: "mavzu"
number: 7
slug: "7-mavzu"
notionId: "3c1bf1d8-d31f-8047-b494-fa12e70dd620"
updated: "2026-12-18T08:15:00.000Z"
---

---

**10 daq — Relyatsion algebra ko'prigi:** seleksiya σ = WHERE; proyeksiya π = SELECT; Dekart ko'paytma × = CROSS JOIN; birlashma ∪ = UNION; ayirma − = EXCEPT; kesishma ∩ = INTERSECT; birlashtirish ⋈ = JOIN

**25 daq — JOIN turlari:** INNER JOIN; LEFT OUTER JOIN; RIGHT OUTER JOIN; FULL OUTER JOIN; CROSS JOIN; SELF JOIN

**15 daq — Mexanika:** ON sharti; USING va ON farqi; ON va WHERE farqi; ko'p jadvalli JOIN; M:M ni ikki JOIN orqali ochish

**15 daq — To'plam amallari:** UNION, UNION ALL, INTERSECT, EXCEPT (Oracle: MINUS); moslik sharti

**15 daq — Xatolar va g'oya:** ko'paygan qatorlar muammosi (1:M JOIN dan keyin SUM ning ikki marta sanashi); tasodifiy Dekart ko'paytma; LEFT JOIN ning WHERE orqali jimgina INNER JOIN ga aylanishi; **bitta JOIN — siklda 51 ta so'rovdan yaxshiroq** (N+1 muammosining ildizi)

**Ko'nikma:** uch jadvalli so'rov yoza olish; INNER va LEFT JOIN orasida ongli tanlov qila olish.

---

## **Ma'ruza maqsadi**

Ma'ruza oxirida talaba:

1. relyatsion algebra amallarini SQL bandlari bilan bog'lay oladi;
2. INNER, LEFT, RIGHT, FULL, CROSS va SELF JOIN natijasini kichik jadvallarda oldindan ayta oladi;
3. `ON`, `USING` va `WHERE` ning JOIN dagi rolini farqlaydi;
4. uch va undan ko'p jadvalli so'rov, jumladan M:M bog'lanish orqali so'rov yoza oladi;
5. `UNION`, `UNION ALL`, `INTERSECT`, `MINUS`/`EXCEPT` ni qo'llay oladi;
6. JOIN dagi uch tipik xatoni (ko'paygan qatorlar, Dekart ko'paytma, LEFT JOIN ning buzilishi) taniydi va tuzatadi.

**Asosiy tushunchalar**

| Atama                             | Qisqa ta'rif                                                                    |
| --------------------------------- | ------------------------------------------------------------------------------- |
| Relyatsion algebra                | Relyatsiyalar ustidagi amallar to'plami; har bir amal natijasi yana relyatsiya  |
| JOIN (birlashtirish)              | Ikki jadval qatorlarini shart bo'yicha juftlab, bitta natija qatoriga ulash     |
| Ichki birlashtirish (INNER JOIN)  | Faqat sharti bajarilgan juftliklar                                              |
| Tashqi birlashtirish (OUTER JOIN) | Juftlik topilmagan qatorlar ham, yetishmagan ustunlar NULL bilan                |
| Dekart ko'paytma                  | Har bir qatorni ikkinchi jadvalning har bir qatori bilan juftlash: m × n qator  |
| SELF JOIN                         | Jadvalni o'zi bilan birlashtirish (ierarxiya, juftliklar)                       |
| To'plam amallari                  | Bir xil tuzilishdagi ikki so'rov natijasini birlashtirish, kesishma yoki ayirma |

---

## **Relyatsion algebra ko'prigi**

2-ma'ruzada aytilganidek, relyatsion model to'plamlar nazariyasiga asoslangan. Codd relyatsiyalar ustida amallar to'plamini — **relyatsion algebrani** — taklif qilgan. SQL so'rovi aslida shu amallarning deklarativ yozuvi.

| Algebra amali    | Belgisi | Ma'nosi                                                            | SQL dagi aksi                                                                                          |
| ---------------- | ------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Seleksiya        | σ       | Qatorlarni shart bo'yicha tanlash                                  | `WHERE`                                                                                                |
| Proyeksiya       | π       | Ustunlarni tanlash                                                 | `SELECT` ro'yxati                                                                                      |
| Dekart ko'paytma | ×       | Barcha juftliklar                                                  | `CROSS JOIN`                                                                                           |
| Birlashtirish    | ⋈       | Shart bo'yicha juftliklar (= σ(×))                                 | `JOIN ... ON`                                                                                          |
| Birlashma        | ∪       | Ikki to'plamdagi barcha elementlar                                 | `UNION`                                                                                                |
| Ayirma           | −       | Birinchisida bor, ikkinchisida yo'q                                | `MINUS` / `EXCEPT`                                                                                     |
| Kesishma         | ∩       | Ikkalasida ham bor                                                 | `INTERSECT`                                                                                            |
| Bo'lish          | ÷       | "Barchasi bilan" bog'langanlar (barcha fanlardan o'tgan talabalar) | To'g'ridan-to'g'ri operator yo'q; `NOT EXISTS` yoki `GROUP BY ... HAVING COUNT` bilan (8–9-ma'ruzalar) |

**Misol:** "MB01 fanidan 80 dan yuqori ball olgan talabalar ismi" algebra tilida:

`π[fish] ( σ[fan_kodi = 'MB01' ∧ ball &gt; 80] ( TALABA ⋈ QAYD ) )`

SQL da:

```sql
SELECT t.fish
FROM   talaba t
JOIN   qayd q ON q.talaba_id = t.talaba_id
WHERE  q.fan_kodi = 'MB01' AND q.ball > 80;
```

> JOIN — bu Dekart ko'paytma + seleksiya: "barcha juftliklarni tuz va shartga mosini qoldir". MBBT buni samaraliroq qiladi (11-ma'ruzadagi nested loop, hash join), lekin natija aynan shu ta'rifga teng.

---

## **JOIN turlari**

Barcha turlarni ikki kichik jadvalda ko'ramiz:

| GURUH: guruh_id | nomi     |
| --------------- | -------- |
| 1               | KI-24-01 |
| 2               | KI-24-02 |
| 3               | KI-24-03 |

| TALABA: talaba_id | fish            | guruh_id |
| ----------------- | --------------- | -------- |
| 1                 | Aliyev Vali     | 1        |
| 2                 | Karimova Nodira | 1        |
| 3                 | Rahimov Jasur   | 2        |
| 4                 | Tosheva Malika  | NULL     |

E'tibor bering: KI-24-03 guruhida talaba yo'q; Tosheva Malika hali guruhga biriktirilmagan.

**INNER JOIN** — faqat juftligi topilganlar.

```sql
SELECT t.fish, g.nomi
FROM   talaba t
INNER JOIN guruh g ON g.guruh_id = t.guruh_id;      -- INNER so'zi ixtiyoriy
```

| fish            | nomi     |
| --------------- | -------- |
| Aliyev Vali     | KI-24-01 |
| Karimova Nodira | KI-24-01 |
| Rahimov Jasur   | KI-24-02 |

Malika (guruhi NULL) ham, KI-24-03 (talabasi yo'q) ham natijaga kirmadi.

**LEFT OUTER JOIN** — chap jadvalning **barcha** qatorlari; o'ngdan juftlik bo'lmasa, o'ng ustunlar NULL.

```sql
SELECT t.fish, g.nomi
FROM   talaba t
LEFT JOIN guruh g ON g.guruh_id = t.guruh_id;
```

| fish            | nomi     |
| --------------- | -------- |
| Aliyev Vali     | KI-24-01 |
| Karimova Nodira | KI-24-01 |
| Rahimov Jasur   | KI-24-02 |
| Tosheva Malika  | NULL     |

**Klassik qo'llanilishi — "bog'langan yozuvi yo'qlarni topish"** (anti-join):

```sql
-- Talabasi yo'q guruhlar
SELECT g.nomi
FROM   guruh g
LEFT JOIN talaba t ON t.guruh_id = g.guruh_id
WHERE  t.talaba_id IS NULL;            -- natija: KI-24-03
```

**RIGHT OUTER JOIN** — o'ng jadvalning barcha qatorlari. `A RIGHT JOIN B` = `B LEFT JOIN A`. Amalda kam ishlatiladi: so'rovni "asosiy jadval chapda" qilib LEFT JOIN bilan yozish o'qishga oson.

```sql
SELECT t.fish, g.nomi
FROM   talaba t
RIGHT JOIN guruh g ON g.guruh_id = t.guruh_id;
-- Vali, Nodira, Jasur + (NULL, KI-24-03)
```

**FULL OUTER JOIN** — ikkala tomonning barcha qatorlari: Vali, Nodira, Jasur, (Malika, NULL), (NULL, KI-24-03). Ikki manbani solishtirishda qulay: "qaysi yozuvlar faqat bir tomonda bor". MySQL'da `FULL JOIN` yo'q, u `LEFT JOIN ... UNION ... RIGHT JOIN` bilan yoziladi.

**CROSS JOIN** — Dekart ko'paytma: 4 talaba × 3 guruh = 12 qator. Ataylab ishlatiladi: barcha kombinatsiyalarni hosil qilish (har bir talaba × har bir fan uchun bo'sh baho varag'i; har bir kun × har bir xona jadvali).

```sql
SELECT t.fish, f.nomi
FROM   talaba t
CROSS JOIN fan f;
```

**SELF JOIN** — jadvalni o'zi bilan. HR sxemasida har bir xodimning `manager_id` si o'sha jadvaldagi boshqa xodimga havola qiladi:

```sql
SELECT x.first_name || ' ' || x.last_name  AS xodim,
       r.first_name || ' ' || r.last_name  AS rahbar
FROM   hr.employees x
LEFT JOIN hr.employees r ON r.employee_id = x.manager_id
ORDER  BY rahbar NULLS FIRST, xodim;
-- LEFT JOIN: rahbari yo'q bosh direktor ham ro'yxatda qolsin
```

Bitta jadvalga ikki xil **alias** (`x` va `r`) berilgani uchun MBBT ularni ikki alohida jadval kabi ko'radi.

**Qaysi JOIN ni tanlash: bitta savol**

> 💡 **"Juftligi yo'q qatorlar natijada kerakmi?"** Yo'q bo'lsa — INNER. Chap jadvaldagilar kerak bo'lsa — LEFT. "Barcha xodimlar va (bo'lsa) ularning bo'limi" — LEFT; "bo'limga biriktirilgan xodimlar" — INNER. Noto'g'ri tanlov xato bermaydi, faqat jimgina qatorlarni yo'qotadi yoki qo'shadi.

**HR sxemasida tekshirib ko'ring** (standart HR ma'lumotlarida bitta xodimning bo'limi NULL, bir nechta bo'limda xodim yo'q):

```sql
SELECT COUNT(*) FROM hr.employees e JOIN      hr.departments d ON d.department_id = e.department_id;
SELECT COUNT(*) FROM hr.employees e LEFT JOIN hr.departments d ON d.department_id = e.department_id;
SELECT COUNT(*) FROM hr.departments d LEFT JOIN hr.employees e ON e.department_id = d.department_id;
-- Uchta son har xil chiqadi. Farqini tushuntiring.
```

---

## **Mexanika: ON, USING, WHERE**

**ON sharti** — juftlash qoidasi. Odatda FK = PK, lekin istalgan shart bo'lishi mumkin:

```sql
-- Maoshi lavozim diapazonidan tashqarida bo'lgan xodimlar (tenglik bo'lmagan JOIN)
SELECT e.last_name, e.salary, j.min_salary, j.max_salary
FROM   hr.employees e
JOIN   hr.jobs j ON j.job_id = e.job_id
                AND e.salary NOT BETWEEN j.min_salary AND j.max_salary;
```

**USING** — ikkala jadvalda ustun nomi bir xil bo'lsa, qisqa yozuv:

```sql
SELECT last_name, department_name, department_id      -- department_id prefikssiz!
FROM   hr.employees
JOIN   hr.departments USING (department_id);
```

| Mezon                 | `ON`                                          | `USING`                                                           |
| --------------------- | --------------------------------------------- | ----------------------------------------------------------------- |
| Ustun nomlari         | Har xil bo'lishi mumkin                       | Bir xil bo'lishi shart                                            |
| Shart turi            | Istalgan (tenglik, diapazon, bir nechta)      | Faqat tenglik                                                     |
| Natijada umumiy ustun | Ikkita (`e.department_id`, `d.department_id`) | Bitta, prefikssiz yoziladi (Oracle'da prefiks qo'yilsa ORA-25154) |

**NATURAL JOIN** — nomi bir xil **barcha** ustunlar bo'yicha avtomatik birlashtiradi. Undan qoching: HR da `employees` va `departments` da ham `department_id`, ham `manager_id` bor, NATURAL JOIN ikkalasi bo'yicha birlashtirib, noto'g'ri (kamroq) natija beradi. Ertaga jadvalga bir xil nomli ustun qo'shilsa, so'rov ma'nosi jimgina o'zgaradi.

**ON va WHERE farqi** — INNER JOIN da farq yo'q, OUTER JOIN da katta farq bor.

Vazifa: **barcha guruhlar va ulardagi 2006-yilda tug'ilgan talabalar** (bunday talabasi yo'q guruh ham ro'yxatda qolsin).

```sql
-- TO'G'RI: shart ON da — juftlash vaqtida qo'llanadi, chap jadval qatorlari saqlanadi
SELECT g.nomi, t.fish
FROM   guruh g
LEFT JOIN talaba t ON t.guruh_id = g.guruh_id
                  AND EXTRACT(YEAR FROM t.tugilgan_sana) = 2006;

-- XATO: shart WHERE da — JOIN dan KEYIN qo'llanadi
SELECT g.nomi, t.fish
FROM   guruh g
LEFT JOIN talaba t ON t.guruh_id = g.guruh_id
WHERE  EXTRACT(YEAR FROM t.tugilgan_sana) = 2006;
-- juftligi yo'q guruhlarda t.tugilgan_sana = NULL → shart UNKNOWN → qator tashlandi
-- LEFT JOIN jimgina INNER JOIN ga aylandi
```

**Qoida:** OUTER JOIN da **o'ng** jadvalga tegishli filtr `ON` ga, natijaning umumiy filtri `WHERE` ga yoziladi. Istisno — `WHERE o'ng.ustun IS NULL` (anti-join), u ataylab yoziladi.

**Ko'p jadvalli JOIN**

```sql
-- Xodim, bo'lim, shahar, mamlakat
SELECT e.last_name, d.department_name, l.city, c.country_name
FROM   hr.employees   e
JOIN   hr.departments d ON d.department_id = e.department_id
JOIN   hr.locations   l ON l.location_id   = d.location_id
JOIN   hr.countries   c ON c.country_id    = l.country_id
ORDER  BY c.country_name, l.city, e.last_name;
```

N ta jadvalni bog'lash uchun kamida N − 1 ta JOIN sharti kerak. Zanjirda bitta `LEFT JOIN` bo'lsa, undan keyingi JOIN lar ham odatda `LEFT` bo'lishi kerak, aks holda NULL qatorlar keyingi INNER JOIN da yo'qoladi.

**M:M ni ikki JOIN orqali ochish** (3-ma'ruzadagi oraliq jadval):

```sql
-- Har bir talaba qaysi fanlarga yozilgan
SELECT t.fish, f.nomi AS fan, q.semestr, q.ball
FROM   talaba t
JOIN   qayd   q ON q.talaba_id = t.talaba_id
JOIN   fan    f ON f.fan_kodi  = q.fan_kodi
ORDER  BY t.fish, q.semestr;
```

**Eski Oracle sintaksisi.** Eski kodlarda JOIN vergul bilan va shart `WHERE` da yoziladi, tashqi birlashtirish esa `(+)` bilan: `WHERE d.department_id(+) = e.department_id`. Uni o'qiy olish kerak, lekin yangi kodda standart `JOIN ... ON` yozing.

---

## **To'plam amallari**

To'plam amallari ikki so'rov natijasini **vertikal** (qatorlar bo'yicha) birlashtiradi; JOIN esa **gorizontal** (ustunlar bo'yicha) ulaydi.

| Amal                                                       | Natija                              | Takrorlar                                             |
| ---------------------------------------------------------- | ----------------------------------- | ----------------------------------------------------- |
| `UNION`                                                    | Ikkala natijadagi barcha qatorlar   | Olib tashlanadi (saralash yoki xesh kerak — sekinroq) |
| `UNION ALL`                                                | Ikkala natijadagi barcha qatorlar   | Qoladi (tezroq)                                       |
| `INTERSECT`                                                | Ikkalasida ham bor qatorlar         | Olib tashlanadi                                       |
| `MINUS` (Oracle) / `EXCEPT` (standart; Oracle 21c+ da ham) | Birinchisida bor, ikkinchisida yo'q | Olib tashlanadi                                       |

**Moslik sharti:** ikkala so'rovda ustunlar soni teng, mos ustunlar tiplari mos; natija ustun nomlari birinchi so'rovdan olinadi; `ORDER BY` faqat eng oxirida bir marta yoziladi.

```sql
-- Hozirgi va avvalgi lavozimlar ro'yxati (HR: job_history)
SELECT employee_id, job_id FROM hr.employees
UNION
SELECT employee_id, job_id FROM hr.job_history
ORDER  BY employee_id;

-- Lavozimini o'zgartirgan va hozir yana avvalgi lavozimidagi xodimlar
SELECT employee_id, job_id FROM hr.employees
INTERSECT
SELECT employee_id, job_id FROM hr.job_history;

-- Hech qachon lavozimini o'zgartirmagan xodimlar
SELECT employee_id FROM hr.employees
MINUS
SELECT employee_id FROM hr.job_history;
```

> 💡 **UNION yoki UNION ALL?** Agar takror bo'lmasligi aniq bo'lsa (masalan, ikki xil semestr ma'lumoti) yoki takrorlar kerak bo'lsa, `UNION ALL` yozing: MBBT takrorni qidirishga vaqt sarflamaydi. `UNION` faqat takrorni olib tashlash haqiqatan kerak bo'lganda.

---

## **Tipik xatolar va asosiy g'oya**

**1. Ko'paygan qatorlar (fan-out)**

Har bir guruh uchun talabalar soni va kontrakt to'lovlari yig'indisi kerak. Guruhga ikki xil 1:M bog'langan: talabalar va to'lovlar.

```sql
-- XATO
SELECT g.nomi,
       COUNT(t.talaba_id) AS talabalar,
       SUM(p.summa)       AS tolovlar
FROM   guruh g
LEFT JOIN talaba t ON t.guruh_id = g.guruh_id
LEFT JOIN tolov  p ON p.guruh_id = g.guruh_id
GROUP  BY g.nomi;
```

Guruhda 25 talaba va 3 to'lov bo'lsa, JOIN 25 × 3 = 75 qator hosil qiladi: talabalar soni 75, to'lovlar yig'indisi 25 marta katta chiqadi. Xato bermaydi, faqat noto'g'ri raqam beradi. **Yechim:** har bir 1:M ni alohida agregatlab, keyin birlashtirish (8–9-ma'ruzalar), yoki `COUNT(DISTINCT t.talaba_id)` (faqat sanash uchun; SUM uchun yordam bermaydi).

**Tekshirish odati:** JOIN dan keyin `COUNT(*)` ni asosiy jadval qatorlari soni bilan solishtiring. Kutilmaganda ko'paygan bo'lsa, qayerdadir 1:M yoki noto'g'ri shart bor.

**2. Tasodifiy Dekart ko'paytma**

```sql
SELECT e.last_name, d.department_name
FROM   hr.employees e, hr.departments d;        -- JOIN sharti unutilgan
-- 107 × 27 = 2889 qator
```

Vergulli eski sintaksisda shartni unutish oson; `JOIN ... ON` da `ON` siz so'rov xato beradi. Bu standart sintaksisning yana bir afzalligi.

**3. LEFT JOIN ning INNER JOIN ga aylanishi** — yuqoridagi "ON va WHERE farqi" bo'limidagi holat. Belgisi: LEFT JOIN yozilgan, lekin natijada NULL qatorlar yo'q.

**4. Asosiy g'oya: bitta JOIN — siklda 51 ta so'rovdan yaxshiroq**

Blog sahifasida 50 ta post va har birining muallifi ko'rsatilishi kerak. To'plamlar bilan o'ylamaydigan kod:

```python
postlar = db.query("SELECT * FROM post ORDER BY sana DESC FETCH FIRST 50 ROWS ONLY")  # 1 so'rov
for p in postlar:
    p.muallif = db.query("SELECT ism FROM muallif WHERE id = :id", id=p.muallif_id)   # +50 so'rov
```

Jami 51 ta so'rov, har biri tarmoq orqali bordi-keldi. Ma'lumot ko'paysa, sahifa sekinlashadi. Xuddi shu natija bitta so'rov bilan:

```sql
SELECT p.sarlavha, p.sana, m.ism AS muallif
FROM   post p
JOIN   muallif m ON m.id = p.muallif_id
ORDER  BY p.sana DESC
FETCH  FIRST 50 ROWS ONLY;
```

Bu **N+1 muammosi** deyiladi (1 ta asosiy + N ta qo'shimcha so'rov). U ko'pincha ORM ichida yashirinadi; 11-ma'ruzada uni o'lchaymiz, 14-ma'ruzada ORM logidan topib tuzatamiz.

---

## **Xulosa**

- SQL — relyatsion algebraning deklarativ yozuvi: σ = WHERE, π = SELECT, × = CROSS JOIN, ⋈ = JOIN, ∪ ∩ − = UNION, INTERSECT, MINUS.
- INNER — faqat juftliklar; LEFT/RIGHT — bir tomonning barcha qatorlari; FULL — ikkala tomon; CROSS — barcha kombinatsiyalar; SELF — jadval o'zi bilan.
- Tanlov savoli: "juftligi yo'q qatorlar natijada kerakmi?"
- `ON` — istalgan shart; `USING` — bir xil nomli ustun bo'yicha tenglik; NATURAL JOIN dan qoching. OUTER JOIN da o'ng jadval filtri `ON` ga yoziladi.
- To'plam amallari ustunlar soni va tiplari mos so'rovlarni vertikal birlashtiradi; takror kerak bo'lmasa ham ehtiyotkorlik bilan `UNION ALL` tezroq.
- JOIN dan keyin qatorlar sonini tekshiring: fan-out, tasodifiy Dekart ko'paytma va buzilgan LEFT JOIN xato bermaydi, faqat noto'g'ri natija beradi.
- Siklda N ta so'rov o'rniga bitta JOIN.

## **Nazorat savollari**

1. Relyatsion algebraning seleksiya, proyeksiya va birlashtirish amallari SQL ning qaysi bandlariga mos keladi?
2. Nima uchun JOIN ni "Dekart ko'paytma + seleksiya" deyish mumkin?
3. GURUH va TALABA misolida INNER, LEFT, RIGHT va FULL JOIN natijalarini yozing.
4. "Talabasi yo'q guruhlar" so'rovini LEFT JOIN bilan yozing.
5. CROSS JOIN qachon ataylab ishlatiladi?
6. SELF JOIN ga misol keltiring. Nima uchun alias majburiy?
7. `ON` va `USING` farqi nimada? Nima uchun NATURAL JOIN xavfli?
8. LEFT JOIN da o'ng jadval sharti `WHERE` ga yozilsa nima bo'ladi?
9. M:M bog'lanish orqali so'rov yozish uchun nechta JOIN kerak?
10. `UNION` va `UNION ALL` farqi nimada? Qaysi biri tezroq va nima uchun?
11. To'plam amallarining moslik shartlarini ayting.
12. Ko'paygan qatorlar muammosi qachon yuzaga keladi va qanday aniqlanadi?
13. N+1 muammosi nima va uni JOIN qanday hal qiladi?

## **Test savollari**

1. Relyatsion algebradagi seleksiya (σ) SQL ning qaysi bandiga mos keladi? A) SELECT   B) WHERE   C) FROM   D) ORDER BY
2. 4 qatorli va 3 qatorli jadvallarning CROSS JOIN natijasi necha qator? A) 7   B) 4   C) 12   D) 3
3. Faqat ikkala jadvalda juftligi bor qatorlarni qaytaradigan JOIN? A) LEFT   B) FULL   C) INNER   D) CROSS
4. Chap jadvalning barcha qatorlarini, juftligi bo'lmasa NULL bilan qaytaradigan JOIN? A) INNER   B) LEFT OUTER   C) RIGHT OUTER   D) CROSS
5. `A RIGHT JOIN B` qaysi biriga teng? A) `A LEFT JOIN B`   B) `B LEFT JOIN A`   C) `A INNER JOIN B`   D) `A CROSS JOIN B`
6. Xodim va uning rahbarini bitta jadvaldan chiqarish uchun qaysi JOIN kerak? A) CROSS   B) SELF   C) NATURAL   D) FULL
7. "Talabasi yo'q guruhlar" uchun to'g'ri shart? A) `INNER JOIN ... WHERE t.talaba_id IS NULL`   B) `LEFT JOIN ... WHERE t.talaba_id IS NULL`   C) `CROSS JOIN ... WHERE t.talaba_id IS NULL`   D) `LEFT JOIN ... WHERE t.talaba_id IS NOT NULL`
8. `USING (department_id)` ishlatilganda Oracle'da ustunga qanday murojaat qilinadi? A) `e.department_id`   B) `d.department_id`   C) Prefikssiz `department_id`   D) Murojaat qilib bo'lmaydi
9. NATURAL JOIN nima uchun xavfli? A) Sekin ishlaydi   B) Nomi bir xil barcha ustunlar bo'yicha avtomatik birlashtiradi   C) Faqat ikki jadval bilan ishlaydi   D) NULL qaytarmaydi
10. LEFT JOIN da o'ng jadval sharti WHERE ga yozilsa, natija ko'pincha nimaga aylanadi? A) FULL JOIN   B) CROSS JOIN   C) INNER JOIN   D) O'zgarmaydi
11. Takrorlarni olib tashlamasdan ikki so'rov natijasini birlashtiradigan amal? A) UNION   B) UNION ALL   C) INTERSECT   D) MINUS
12. Oracle'da birinchi so'rovda bor, ikkinchisida yo'q qatorlarni qaytaradigan amal? A) INTERSECT   B) UNION   C) MINUS   D) DIFFERENCE
13. To'plam amalida qaysi shart majburiy? A) Jadvallar bir xil nomda   B) Ustunlar soni teng va tiplari mos   C) Har bir so'rovda ORDER BY   D) PK bo'lishi
14. Guruhda 25 talaba va 3 to'lov bor; ikkalasi bir so'rovda guruhga LEFT JOIN qilinsa, shu guruh uchun nechta qator hosil bo'ladi? A) 28   B) 25   C) 75   D) 3
15. 50 ta post uchun muallifni siklda alohida so'rash qanday muammo? A) Deadlock   B) N+1 muammosi   C) SQL injection   D) Dekart ko'paytma
<details>
<summary>Javoblar (ko'rish uchun bosing)</summary>

1–B, 2–C, 3–C, 4–B, 5–B, 6–B, 7–B, 8–C, 9–B, 10–C, 11–B, 12–C, 13–B, 14–C, 15–B.

</details>

## **Mustaqil ish uchun topshiriq**

Oracle Live SQL da HR sxemasi bo'yicha: (1) har bir xodim, uning bo'limi va shahri (bo'limi yo'q xodim ham ko'rinsin); (2) xodimi yo'q bo'limlar; (3) har bir xodim va uning rahbari, rahbarining lavozimi bilan; (4) maoshi o'z rahbarinikidan yuqori xodimlar; (5) har bir mamlakatdagi bo'limlar soni (barcha mamlakatlar ko'rinsin); (6) `employees` va `job_history` bo'yicha UNION, INTERSECT va MINUS natijalarini izohlang. Yuqoridagi uchta `COUNT(*)` so'rovini ishga tushirib, sonlar nima uchun har xil ekanini bir paragrafda tushuntiring. O'z universitet jadvallaringizda M:M orqali "har bir fan va unga yozilgan talabalar soni (talabasi yo'q fan ham)" so'rovini yozing.

## **Adabiyotlar va manbalar**

1. Oracle Database SQL Language Reference. Joins: [https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Joins.html](https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Joins.html)
2. Oracle Database SQL Language Reference. The UNION [ALL], INTERSECT, MINUS Operators: [https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/The-UNION-ALL-INTERSECT-MINUS-Operators.html](https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/The-UNION-ALL-INTERSECT-MINUS-Operators.html)
3. Silberschatz A., Korth H., Sudarshan S. Database System Concepts, 7-nashr, 2.6-bo'lim (relyatsion algebra) va 4.1-bo'lim (Join Expressions): [https://db-book.com/slides-dir/](https://db-book.com/slides-dir/)
4. LearnSQL. SQL JOIN Types Explained: [https://learnsql.com/blog/sql-joins-types-explained/](https://learnsql.com/blog/sql-joins-types-explained/)
5. GeeksforGeeks. SQL Joins: [https://www.geeksforgeeks.org/sql/sql-join-set-1-inner-left-right-and-full-joins/](https://www.geeksforgeeks.org/sql/sql-join-set-1-inner-left-right-and-full-joins/)
6. Beaulieu A. Learning SQL, 3-nashr, 5-bob (Querying Multiple Tables), 6-bob (Working with Sets), 10-bob (Joins Revisited).
7. Allen Teylor. Boshlovchilar uchun SQL. Gold Print Press, 2026.
