---
title: "Ma’lumotlarni filtrlash"
subtitle: "Murakkab SQL so‘rovlari"
course: "dasturlash-asoslari"
kind: "mavzu"
number: 13
slug: "13-mavzu"
notionId: "42abf1d8-d31f-8113-9e80-da40b3b0c0f6"
updated: "2026-12-02T13:52:00.000Z"
---

### Mundarija

1. `WHERE` bilan filtrlash — taqqoslash, `AND`, `OR`, `NOT`, `BETWEEN`, `IN`, `LIKE`, `IS NULL`, DB Browser’dagi filtrlar, Python’da qidiruv.
2. Saralash va cheklash — `ORDER BY`, `ASC`/`DESC`, bir nechta ustun bo‘yicha saralash, `LIMIT`, `DISTINCT`.
3. Guruhlash va agregat funksiyalar — `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, `ROUND`, `GROUP BY`, `HAVING`.
4. Jadvallarni birlashtirish: `JOIN` — ikki va uch jadvalni birlashtirish, `JOIN` bilan guruhlash, `LEFT JOIN`, ichki so‘rov, so‘rov qismlarining bajarilish tartibi, murakkab vositalar haqida qisqacha.
5. Amaliy mashg‘ulot: “Universitet” hisobotlari — `hisobotlar.py` fayli: guruhlar reytingi, fanlar hisoboti, qarzdorlar, talaba qidirish.

---

## 1-bob. WHERE bilan filtrlash

### Bobning maqsadi

12-mavzuda “Universitet” bazasini ma’lumotlar bilan to‘ldirdik: 3 ta guruh, 12 ta talaba, 5 ta fan va 26 ta baho. Real bazalarda esa minglab yozuv bo‘ladi va ulardan faqat keraklisini ajratib olish asosiy vazifa hisoblanadi. Ushbu bobda bir nechta shart bo‘yicha filtrlashni o‘rganamiz: “ballari 90 dan yuqori”, “1-fandan qarzdor”, “familiyasi Karim bilan boshlanadi”, “telefoni noma’lum” va hokazo.

Bob yakunida talaba taqqoslash va mantiqiy operatorlar yordamida murakkab shart tuza olishi, `BETWEEN`, `IN`, `LIKE`, `IS NULL` dan foydalana olishi va so‘rovni DB Browser’da sinab, Python’ga ko‘chira olishi kerak.

**Eslatma:** ushbu mavzudagi barcha so‘rovlarni avval DB Browser’ning **Execute SQL** bo‘limida bajaring, so‘ng kerak bo‘lsa Python’ga ko‘chiring. Natijalar 12-mavzu yakunidagi bazaga mos. Agar bazangizga o‘zingiz ko‘p o‘zgartirish kiritgan bo‘lsangiz, natijalar biroz farq qilishi mumkin. Bunday holda `universitet.db` ni o‘chirib, `jadvallar.py`, guruhlar va fanlarni qo‘shish, so‘ng `namuna_malumotlar.py` ni qayta ishga tushiring yoki loyiha papkasidagi tayyor bazadan foydalaning.

### 1.1. Taqqoslash operatorlari

| Operator       | Ma’nosi                           | Misol           |
| -------------- | --------------------------------- | --------------- |
| `=`            | teng                              | `guruh_id = 1`  |
| `<>` yoki `!=` | teng emas                         | `guruh_id <> 1` |
| `>`, `<`       | katta, kichik                     | `ball > 85`     |
| `>=`, `<=`     | katta yoki teng, kichik yoki teng | `ball >= 56`    |

Universitetda 100 ballik tizim ishlatiladi: 86–100 — a’lo, 71–85 — yaxshi, 56–70 — qoniqarli, 55 va undan past — qoniqarsiz.

**1-misol. A’lo baholar**

```sql
SELECT talaba_id, fan_id, ball FROM baholar WHERE ball >= 86;
```

Natija:

| talaba_id | fan_id | ball |
| --------- | ------ | ---- |
| 1         | 1      | 92   |
| 2         | 2      | 88   |
| 4         | 1      | 95   |
| 4         | 2      | 91   |
| 4         | 5      | 89   |
| 6         | 3      | 90   |
| 8         | 1      | 88   |
| 10        | 1      | 86   |
| 10        | 4      | 94   |

**Eslatma:** matnli qiymatlar apostrof ichida yoziladi: `WHERE familiya = 'Aliyev'`. Sonlar esa apostrofsiz: `WHERE ball >= 86`.

### 1.2. Mantiqiy operatorlar: AND, OR, NOT

| Operator | Ma’nosi | Natija qachon to‘g‘ri      |
| -------- | ------- | -------------------------- |
| `AND`    | va      | ikkala shart ham bajarilsa |
| `OR`     | yoki    | kamida bittasi bajarilsa   |
| `NOT`    | emas    | shart bajarilmasa          |

**2-misol. “Dasturlash asoslari” fanidan qarzdorlar**

```sql
SELECT talaba_id, ball FROM baholar WHERE fan_id = 1 AND ball < 56;
```

Natija:

| talaba_id | ball |
| --------- | ---- |
| 7         | 49   |

Faqat ikkala shartga mos satr qoldi: fan 1 **va** ball 56 dan past.

**3-misol. Qavslarning ahamiyati**

1- yoki 3-guruhdagi, 2006-yilda tug‘ilgan talabalarni topamiz:

```sql
SELECT familiya, ism, guruh_id, tugilgan_yil
FROM talabalar
WHERE (guruh_id = 1 OR guruh_id = 3) AND tugilgan_yil = 2006;
```

Natija:

| familiya    | ism     | guruh_id | tugilgan_yil |
| ----------- | ------- | -------- | ------------ |
| Rahimova    | Madina  | 1        | 2006         |
| Yusupova    | Dilnoza | 1        | 2006         |
| Karimova    | Gulnora | 3        | 2006         |
| Abdullayeva | Malika  | 3        | 2006         |

**Diqqat:** `AND` amali `OR` dan oldin bajariladi, xuddi matematikada ko‘paytirish qo‘shishdan oldin bajarilgani kabi. Qavslarsiz `guruh_id = 1 OR guruh_id = 3 AND tugilgan_yil = 2006` deb yozilsa, 1-guruhning **barcha** talabalari chiqadi. `AND` va `OR` aralash ishlatilganda doim qavs qo‘ying.

### 1.3. BETWEEN va IN

`BETWEEN a AND b` — qiymat `a` va `b` oralig‘ida (chegaralar ham kiradi). `IN (...)` — qiymat ro‘yxatdagilardan biri. Ular uzun shartlarni qisqartiradi:

| Uzun yozuv                               | Qisqa yozuv              |
| ---------------------------------------- | ------------------------ |
| `ball >= 71 AND ball <= 85`              | `ball BETWEEN 71 AND 85` |
| `fan_id = 2 OR fan_id = 3 OR fan_id = 4` | `fan_id IN (2, 3, 4)`    |

**4-misol. Iqtisodiyot, menejment va huquq fanlaridan “yaxshi” baholar**

```sql
SELECT talaba_id, fan_id, ball
FROM baholar
WHERE ball BETWEEN 71 AND 85 AND fan_id IN (2, 3, 4);
```

Natija:

| talaba_id | fan_id | ball |
| --------- | ------ | ---- |
| 1         | 2      | 85   |
| 5         | 3      | 77   |
| 8         | 3      | 84   |
| 9         | 4      | 83   |

### 1.4. Matn bo‘yicha qidirish: LIKE

`LIKE` matnni namuna (shablon) bo‘yicha qidiradi. Namunada ikkita maxsus belgi bor:

| Belgi | Ma’nosi                            | Misol      | Mos keladi        |
| ----- | ---------------------------------- | ---------- | ----------------- |
| `%`   | istalgan sondagi istalgan belgilar | `'Karim%'` | Karimov, Karimova |
| `_`   | aynan bitta istalgan belgi         | `'_liyev'` | Aliyev            |

**5-misol. Familiyasi “Karim” bilan boshlanadigan talabalar**

```sql
SELECT familiya, ism, guruh_id FROM talabalar WHERE familiya LIKE 'Karim%';
```

Natija:

| familiya | ism     | guruh_id |
| -------- | ------- | -------- |
| Karimov  | Aziz    | 1        |
| Karimova | Gulnora | 3        |

> 📷 RASM: 13_like — LIKE so‘rovi Execute SQL bo‘limida

`'%ova'` — “ova” bilan tugaydiganlar (qizlar familiyalari), `'%mat%'` — ichida “mat” bo‘lganlar (Toshmatov, Xolmatov).

**Eslatma:** SQLite da `LIKE` lotin harflarida katta-kichik harfni farqlamaydi: `'karim%'` ham Karimovni topadi.

### 1.5. Bo‘sh qiymatlar: IS NULL

`NULL` — “qiymat yo‘q” degani, u hech narsaga teng emas, hatto o‘ziga ham. Shuning uchun `telefon = NULL` sharti hech qachon bajarilmaydi. Bo‘sh qiymatni tekshirish uchun maxsus `IS NULL` va `IS NOT NULL` ishlatiladi.

**6-misol. Telefoni noma’lum talabalar**

```sql
SELECT familiya, ism FROM talabalar WHERE telefon IS NULL;
```

Natija:

| familiya | ism     |
| -------- | ------- |
| Rahimova | Madina  |
| Qodirova | Nilufar |
| Xolmatov | Rustam  |

Dekanat bu ro‘yxat bo‘yicha talabalardan telefon raqamini so‘rashi mumkin.

### 1.6. DB Browser’dagi filtrlar

**Browse Data** bo‘limida ham SQL yozmasdan filtrlash mumkin. Har bir ustun ostidagi **Filter** maydoniga shart yoziladi va DB Browser uni o‘zi `WHERE` ga aylantiradi:

| Filter maydoniga yozilgan | Ma’nosi                                           |
| ------------------------- | ------------------------------------------------- |
| `>=86`                    | `ball >= 86`                                      |
| `=1`                      | `fan_id = 1`                                      |
| `Karim`                   | ichida “Karim” bo‘lgan matnlar (`LIKE '%Karim%'`) |
| `10~20`                   | `BETWEEN 10 AND 20`                               |

Bir nechta ustunga filtr yozilsa, ular `AND` bilan birlashtiriladi. Masalan, `baholar` jadvalida `fan_id` ga `=1`, `ball` ga `<56` yozing: 2-misoldagi natija chiqadi.

> 📷 RASM: 13_browse_filtr — Browse Data bo‘limida filtr

### 1.7. Python’da qidiruv

So‘rov DB Browser’da to‘g‘ri ishlasa, uni Python’ga ko‘chiramiz. `LIKE` bilan qidirishda `%` belgisi qiymatga qo‘shiladi, so‘rovning o‘zida esa odatdagidek `?` qoladi.

**7-misol. Familiya bo‘yicha qidirish**

```python
import sqlite3

matn = input("Familiyaning bir qismini kiriting: ")

ulanish = sqlite3.connect("universitet.db")
sorov = "SELECT familiya, ism, guruh_id FROM talabalar WHERE familiya LIKE ?"

for familiya, ism, guruh_id in ulanish.execute(sorov, ("%" + matn + "%",)):
    print(f"{familiya} {ism}, {guruh_id}-guruh")

ulanish.close()
```

Natija:

```text
Familiyaning bir qismini kiriting: mat
Toshmatov Jasur, 1-guruh
Xolmatov Rustam, 3-guruh
```

### Bob bo‘yicha xulosa

`WHERE` so‘rov natijasini shart bo‘yicha filtrlaydi. Shartlar taqqoslash operatorlari bilan tuziladi va `AND`, `OR`, `NOT` bilan birlashtiriladi; aralash shartlarda qavs qo‘yish kerak. `BETWEEN` oraliqni, `IN` ro‘yxatni, `LIKE` matn namunasini (`%`, `_`), `IS NULL` esa bo‘sh qiymatni tekshiradi. DB Browser’ning **Filter** maydonlari ham xuddi shunday ishlaydi. Python’da shartdagi qiymat `?` orqali beriladi.

### Nazorat savollari

1. `AND` va `OR` operatorlarining farqi nimada?
2. Nima uchun `AND` va `OR` aralash shartda qavs kerak? Misol keltiring.
3. `BETWEEN 71 AND 85` sharti 71 va 85 ni o‘z ichiga oladimi?
4. `LIKE` namunasidagi `%` va `_` belgilarining farqi nimada?
5. Nima uchun `telefon = NULL` ishlamaydi va uning o‘rniga nima yoziladi?

### Amaliy topshiriqlar

**1-topshiriq.** “Oliy matematika” (`fan_id = 5`) fanidan 70 dan yuqori ball olgan talabalarning `talaba_id` va `ball` qiymatlarini chiqaring.

**2-topshiriq.** 2005-yilda tug‘ilgan va 2-guruhda o‘qimaydigan talabalarni toping.

**3-topshiriq.** Familiyasi “ova” bilan tugaydigan talabalarni toping.

**4-topshiriq.** Telefoni ma’lum bo‘lgan 3-guruh talabalarini toping. So‘ng xuddi shu natijani **Browse Data** bo‘limidagi filtrlar bilan oling.

---

## 2-bob. Saralash va cheklash

### Bobning maqsadi

So‘rov natijasidagi satrlar tartibi kafolatlanmagan. Hisobotlarda esa ro‘yxatlar alifbo bo‘yicha, reytinglar esa balldan kamayish tartibida bo‘lishi kerak. Ushbu bobda natijani saralash, faqat birinchi bir nechta satrni olish va takroriy qiymatlarni olib tashlash o‘rganiladi.

Bob yakunida talaba `ORDER BY`, `ASC`, `DESC`, `LIMIT` va `DISTINCT` yordamida “eng yaxshi 5 talaba”, “alifbo bo‘yicha ro‘yxat” kabi so‘rovlarni tuza olishi kerak.

### 2.1. ORDER BY

```sql
SELECT ... FROM ... WHERE ... ORDER BY ustun [ASC | DESC];
```

`ASC` — o‘sish tartibi (A dan Z gacha, kichikdan kattaga), u standart bo‘lgani uchun yozilmasa ham bo‘ladi. `DESC` — kamayish tartibi.

**1-misol. 2-guruh talabalari alifbo bo‘yicha**

```sql
SELECT familiya, ism FROM talabalar WHERE guruh_id = 2 ORDER BY familiya;
```

Natija:

| familiya | ism      |
| -------- | -------- |
| Aliyev   | Sardor   |
| Ergashev | Bobur    |
| Nazarova | Shahzoda |
| Qodirova | Nilufar  |

**2-misol. Bir nechta ustun bo‘yicha saralash**

```sql
SELECT guruh_id, familiya, tugilgan_yil
FROM talabalar
ORDER BY guruh_id, tugilgan_yil DESC;
```

Natija:

| guruh_id | familiya    | tugilgan_yil |
| -------- | ----------- | ------------ |
| 1        | Rahimova    | 2006         |
| 1        | Yusupova    | 2006         |
| 1        | Karimov     | 2005         |
| 1        | Toshmatov   | 2005         |
| 2        | Qodirova    | 2006         |
| 2        | Nazarova    | 2006         |
| 2        | Aliyev      | 2005         |
| 2        | Ergashev    | 2004         |
| 3        | Karimova    | 2006         |
| 3        | Abdullayeva | 2006         |
| 3        | Saidov      | 2005         |
| 3        | Xolmatov    | 2005         |

Avval guruh bo‘yicha saralandi. Bitta guruh ichida esa tug‘ilgan yil bo‘yicha kamayish tartibida (yoshlar oldin).

**DB Browser’da:** **Browse Data** bo‘limida ustun sarlavhasini bossangiz, jadval shu ustun bo‘yicha saralanadi; yana bossangiz, teskari tartibda.

### 2.2. LIMIT

`LIMIT n` natijadan faqat dastlabki `n` ta satrni qoldiradi. U odatda `ORDER BY` bilan birga “eng yaxshi”, “eng yomon” ro‘yxatlarni olish uchun ishlatiladi.

**3-misol. Eng yuqori 5 ta baho**

```sql
SELECT talaba_id, fan_id, ball FROM baholar ORDER BY ball DESC LIMIT 5;
```

Natija:

| talaba_id | fan_id | ball |
| --------- | ------ | ---- |
| 4         | 1      | 95   |
| 10        | 4      | 94   |
| 1         | 1      | 92   |
| 4         | 2      | 91   |
| 6         | 3      | 90   |

**Diqqat:** `ORDER BY` siz `LIMIT` ishlatilsa, “tasodifiy” 5 ta satr chiqadi. “Eng yaxshi” degan ma’no faqat saralashdan keyin paydo bo‘ladi.

### 2.3. DISTINCT

`DISTINCT` natijadagi takroriy satrlarni olib tashlaydi.

**4-misol. Talabalar qaysi yillarda tug‘ilgan**

```sql
SELECT DISTINCT tugilgan_yil FROM talabalar ORDER BY tugilgan_yil;
```

Natija:

| tugilgan_yil |
| ------------ |
| 2004         |
| 2005         |
| 2006         |

`DISTINCT` siz 12 ta qiymat chiqardi, ulardan ko‘pi takrorlanardi.

### 2.4. Python’da saralangan natija

**5-misol. Fan bo‘yicha eng yaxshi 3 natija**

```python
import sqlite3

fan_id = 1
ulanish = sqlite3.connect("universitet.db")
sorov = "SELECT talaba_id, ball FROM baholar WHERE fan_id = ? ORDER BY ball DESC LIMIT 3"

for orin, (talaba_id, ball) in enumerate(ulanish.execute(sorov, (fan_id,)), start=1):
    print(f"{orin}-o‘rin: {talaba_id}-talaba, {ball} ball")

ulanish.close()
```

Natija:

```text
1-o‘rin: 4-talaba, 95 ball
2-o‘rin: 1-talaba, 92 ball
3-o‘rin: 8-talaba, 88 ball
```

`enumerate()` funksiyasi (5-mavzu) har bir satrga tartib raqamini qo‘shdi. Hozircha talabalar ID raqami bilan ko‘rsatilmoqda; 4-bobda ularning familiyasini chiqaramiz.

### Bob bo‘yicha xulosa

`ORDER BY` natijani saralaydi: `ASC` — o‘sish, `DESC` — kamayish tartibida; bir nechta ustun vergul bilan yoziladi. `LIMIT n` faqat dastlabki `n` ta satrni qoldiradi va `ORDER BY` bilan birga “eng yaxshi” ro‘yxatlarni beradi. `DISTINCT` takroriy satrlarni olib tashlaydi.

### Nazorat savollari

1. `ASC` va `DESC` nimani bildiradi? Qaysi biri standart?
2. `ORDER BY guruh_id, familiya` qanday tartibda saralaydi?
3. Nima uchun `LIMIT` odatda `ORDER BY` bilan birga ishlatiladi?
4. `DISTINCT` nima qiladi? Misol keltiring.
5. DB Browser’da SQL yozmasdan jadvalni qanday saralash mumkin?

### Amaliy topshiriqlar

**1-topshiriq.** Barcha talabalarni familiya bo‘yicha teskari alifbo tartibida chiqaring.

**2-topshiriq.** Eng past 3 ta bahoni toping.

**3-topshiriq.** Baholar jadvalida qaysi fanlar (`fan_id`) uchraydi? Takrorlanmasin.

**4-topshiriq.** 5-misolni o‘zgartirib, fan raqamini klaviaturadan so‘raydigan qiling.

---

## 3-bob. Guruhlash va agregat funksiyalar

### Bobning maqsadi

Rahbarga har bir baho emas, umumlashtirilgan ko‘rsatkichlar kerak: nechta talaba bor, o‘rtacha ball qancha, eng yuqori natija qaysi. Ushbu bobda ko‘p satrdan bitta natija hisoblaydigan agregat funksiyalar va ma’lumotlarni guruhlab hisoblash (`GROUP BY`) o‘rganiladi. Iqtisodchi uchun bu Excel’dagi yig‘ma jadvalga (pivot table) o‘xshaydi.

Bob yakunida talaba `COUNT`, `SUM`, `AVG`, `MIN`, `MAX` funksiyalarini qo‘llay olishi, `GROUP BY` yordamida guruhlar bo‘yicha hisob-kitob qila olishi va `HAVING` bilan guruhlarni filtrlay olishi kerak.

### 3.1. Agregat funksiyalar

| Funksiya     | Nima hisoblaydi   | Misol                 |
| ------------ | ----------------- | --------------------- |
| `COUNT(*)`   | satrlar soni      | nechta baho qo‘yilgan |
| `SUM(ustun)` | yig‘indi          | jami kreditlar        |
| `AVG(ustun)` | o‘rtacha qiymat   | o‘rtacha ball         |
| `MIN(ustun)` | eng kichik qiymat | eng past ball         |
| `MAX(ustun)` | eng katta qiymat  | eng yuqori ball       |

**1-misol. Baholar bo‘yicha umumiy ko‘rsatkichlar**

```sql
SELECT COUNT(*) AS soni,
       ROUND(AVG(ball), 1) AS ortacha,
       MIN(ball) AS eng_past,
       MAX(ball) AS eng_yuqori
FROM baholar;
```

Natija:

| soni | ortacha | eng_past | eng_yuqori |
| ---- | ------- | -------- | ---------- |
| 26   | 76.7    | 49       | 95         |

`AS` so‘zi natijadagi ustunga tushunarli nom (taxallus) beradi. `ROUND(qiymat, 1)` sonni verguldan keyin bitta raqamgacha yaxlitlaydi.

### 3.2. GROUP BY

`GROUP BY ustun` satrlarni shu ustun qiymati bo‘yicha guruhlarga ajratadi va agregat funksiyani **har bir guruh uchun alohida** hisoblaydi.

```text
baholar:  fan_id  ball          GROUP BY fan_id:   fan_id  AVG(ball)
             1     92    ┐
             1     74    ├── 1-fan guruhi  ──►        1      ...
             1     58    ┘
             2     85    ┐
             2     88    ├── 2-fan guruhi  ──►        2      ...
             2     66    ┘
```

**2-misol. Har bir fan bo‘yicha o‘rtacha ball**

```sql
SELECT fan_id,
       COUNT(*) AS baholar_soni,
       ROUND(AVG(ball), 1) AS ortacha_ball
FROM baholar
GROUP BY fan_id;
```

Natija:

| fan_id | baholar_soni | ortacha_ball |
| ------ | ------------ | ------------ |
| 1      | 11           | 74.8         |
| 2      | 4            | 82.5         |
| 3      | 4            | 78.3         |
| 4      | 3            | 78.0         |
| 5      | 4            | 73.5         |

> 📷 RASM: 13_group_by — GROUP BY so‘rovi Execute SQL bo‘limida

**Muhim:** `GROUP BY` ishlatilganda `SELECT` qismida faqat guruhlash ustuni va agregat funksiyalar bo‘lishi kerak. Masalan, `talaba_id` ni qo‘shish ma’nosiz: bitta fan guruhida ko‘p talaba bor, qaysi birini ko‘rsatish noma’lum.

**3-misol. Har bir guruhdagi talabalar soni**

```sql
SELECT guruh_id, COUNT(*) AS talabalar_soni
FROM talabalar
GROUP BY guruh_id;
```

Natija:

| guruh_id | talabalar_soni |
| -------- | -------------- |
| 1        | 4              |
| 2        | 4              |
| 3        | 4              |

### 3.3. HAVING

`WHERE` alohida satrlarni guruhlashdan **oldin** filtrlaydi. `HAVING` esa tayyor guruhlarni hisoblangandan **keyin** filtrlaydi. Shuning uchun agregat funksiyali shart (`AVG(ball) >= 85`) faqat `HAVING` da yoziladi.

**4-misol. O‘rtacha bali 85 va undan yuqori talabalar**

```sql
SELECT talaba_id, ROUND(AVG(ball), 1) AS ortacha
FROM baholar
GROUP BY talaba_id
HAVING AVG(ball) >= 85
ORDER BY ortacha DESC;
```

Natija:

| talaba_id | ortacha |
| --------- | ------- |
| 4         | 91.7    |
| 10        | 90.0    |
| 1         | 85.0    |

Bu stipendiya uchun nomzodlar ro‘yxati bo‘lishi mumkin.

|                        | `WHERE`            | `HAVING`           |
| ---------------------- | ------------------ | ------------------ |
| Nimani filtrlaydi      | alohida satrlarni  | guruhlarni         |
| Qachon ishlaydi        | guruhlashdan oldin | guruhlashdan keyin |
| Agregat funksiya bilan | ishlamaydi         | ishlaydi           |

### 3.4. Python’da guruhlangan natija

**5-misol. Fanlar bo‘yicha hisobot**

```python
import sqlite3

ulanish = sqlite3.connect("universitet.db")
sorov = """SELECT fan_id, COUNT(*), ROUND(AVG(ball), 1), MAX(ball)
           FROM baholar GROUP BY fan_id ORDER BY AVG(ball) DESC"""

print(f"{'Fan':<5}{'Soni':<6}{'O‘rtacha':<10}{'Eng yuqori'}")
for fan_id, soni, ortacha, eng_yuqori in ulanish.execute(sorov):
    print(f"{fan_id:<5}{soni:<6}{ortacha:<10}{eng_yuqori}")

ulanish.close()
```

Natija:

```text
Fan  Soni  O‘rtacha  Eng yuqori
2    4     82.5      91
3    4     78.3      90
4    3     78.0      94
1    11    74.8      95
5    4     73.5      89
```

Hisobot tayyor, lekin unda fan nomlari o‘rniga raqamlar turibdi. Fan nomi boshqa jadvalda (`fanlar`) saqlanadi. Ikki jadvalni birlashtirish keyingi bobning mavzusi.

### Bob bo‘yicha xulosa

Agregat funksiyalar (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) ko‘p satrdan bitta qiymat hisoblaydi, `AS` natija ustuniga nom beradi, `ROUND` yaxlitlaydi. `GROUP BY` satrlarni guruhlarga ajratib, har bir guruh uchun alohida hisoblaydi. `WHERE` satrlarni guruhlashdan oldin, `HAVING` esa guruhlarni keyin filtrlaydi.

### Nazorat savollari

1. Beshta asosiy agregat funksiyani va ularning vazifasini ayting.
2. `AS` so‘zi nima uchun kerak?
3. `GROUP BY` qanday ishlaydi? Universitetdan misol keltiring.
4. `WHERE` va `HAVING` farqi nimada?
5. Nima uchun `GROUP BY fan_id` bo‘lgan so‘rovda `talaba_id` ustunini chiqarish ma’nosiz?

### Amaliy topshiriqlar

**1-topshiriq.** Barcha fanlarning jami kreditini hisoblang (`fanlar` jadvali).

**2-topshiriq.** Har bir talaba nechta fandan baho olganini toping.

**3-topshiriq.** Har bir fan bo‘yicha eng past ballni toping va eng past balldan boshlab saralang.

**4-topshiriq.** Kamida 3 ta bahosi bor talabalarni toping (`HAVING COUNT(*) >= 3`).

---

## 4-bob. Jadvallarni birlashtirish: JOIN

### Bobning maqsadi

11-mavzuda ma’lumotlarni takrorlanmasligi uchun alohida jadvallarga bo‘ldik: baholar jadvalida talaba va fan nomi emas, faqat ularning raqamlari saqlanadi. Hisobotda esa “Karimov Aziz — Dasturlash asoslari — 92” kabi tushunarli ma’lumot kerak. Ushbu bobda bir nechta jadvaldagi ma’lumotni bitta natijaga birlashtirish o‘rganiladi.

Bob yakunida talaba ikki va uch jadvalni `JOIN` bilan birlashtira olishi, `JOIN` ni `WHERE`, `GROUP BY` va `ORDER BY` bilan birga ishlata olishi, `LEFT JOIN` va `JOIN` farqini tushuntira olishi kerak.

### 4.1. JOIN qanday ishlaydi

`JOIN` ikki jadval satrlarini bog‘lanish sharti bo‘yicha juftlaydi. Shart `ON` so‘zidan keyin yoziladi va odatda tashqi kalitni birlamchi kalitga tenglashtiradi:

```text
baholar                              talabalar
talaba_id  fan_id  ball              talaba_id  familiya
    1        1      92   ─────────►      1      Karimov
    2        1      74   ─────────►      2      Rahimova

ON baholar.talaba_id = talabalar.talaba_id
```

**1-misol. “Dasturlash asoslari” baholari familiyalar bilan**

```sql
SELECT talabalar.familiya, talabalar.ism, baholar.ball
FROM baholar
JOIN talabalar ON baholar.talaba_id = talabalar.talaba_id
WHERE baholar.fan_id = 1
ORDER BY baholar.ball DESC
LIMIT 5;
```

Natija:

| familiya | ism      | ball |
| -------- | -------- | ---- |
| Yusupova | Dilnoza  | 95   |
| Karimov  | Aziz     | 92   |
| Nazarova | Shahzoda | 88   |
| Karimova | Gulnora  | 86   |
| Aliyev   | Sardor   | 81   |

Ustun nomlari oldiga jadval nomi qo‘yildi (`talabalar.familiya`), chunki `talaba_id` kabi ustunlar ikkala jadvalda ham bor va SQLite qaysi birini nazarda tutganimizni bilishi kerak.

### 4.2. Jadval taxalluslari va uch jadvalni birlashtirish

Jadval nomlarini har safar to‘liq yozish noqulay. Jadvalga qisqa taxallus beriladi: `FROM baholar b` yozilgandan keyin `baholar.ball` o‘rniga `b.ball` deb yozish mumkin. Uchinchi jadval yana bitta `JOIN` bilan qo‘shiladi.

**2-misol. Talabaning barcha baholari: familiya, fan nomi, ball**

```sql
SELECT t.familiya, f.nomi AS fan, b.ball
FROM baholar b
JOIN talabalar t ON b.talaba_id = t.talaba_id
JOIN fanlar f    ON b.fan_id = f.fan_id
WHERE t.talaba_id = 1;
```

Natija:

| familiya | fan                    | ball |
| -------- | ---------------------- | ---- |
| Karimov  | Dasturlash asoslari    | 92   |
| Karimov  | Iqtisodiyot nazariyasi | 85   |
| Karimov  | Oliy matematika        | 78   |

> 📷 RASM: 13_join — Uch jadvalni birlashtirish

Endi natija raqamlarsiz, odam o‘qiy oladigan ko‘rinishda. Bu 11-mavzuda chizilgan sxema bo‘ylab “sayohat”: `baholar` dan bir tomonga `talabalar` ga, ikkinchi tomonga `fanlar` ga o‘tdik.

### 4.3. JOIN va GROUP BY

3-bobdagi hisobotlarni endi nomlar bilan chiqarish mumkin.

**3-misol. Fanlar bo‘yicha o‘rtacha ball (nomlar bilan)**

```sql
SELECT f.nomi AS fan, COUNT(*) AS soni, ROUND(AVG(b.ball), 1) AS ortacha
FROM baholar b
JOIN fanlar f ON b.fan_id = f.fan_id
GROUP BY f.nomi
ORDER BY ortacha DESC;
```

Natija:

| fan                    | soni | ortacha |
| ---------------------- | ---- | ------- |
| Iqtisodiyot nazariyasi | 4    | 82.5    |
| Menejment asoslari     | 4    | 78.3    |
| Huquq asoslari         | 3    | 78.0    |
| Dasturlash asoslari    | 11   | 74.8    |
| Oliy matematika        | 4    | 73.5    |

**4-misol. Guruhlar reytingi**

```sql
SELECT g.nomi AS guruh, g.yonalish, ROUND(AVG(b.ball), 1) AS ortacha
FROM baholar b
JOIN talabalar t ON b.talaba_id = t.talaba_id
JOIN guruhlar g  ON t.guruh_id = g.guruh_id
GROUP BY g.nomi, g.yonalish
ORDER BY ortacha DESC;
```

Natija:

| guruh | yonalish        | ortacha |
| ----- | --------------- | ------- |
| IQ-21 | Iqtisodiyot     | 79.2    |
| YU-21 | Yurisprudensiya | 75.5    |
| MN-21 | Menejment       | 74.4    |

`guruhlar` jadvali `baholar` bilan to‘g‘ridan-to‘g‘ri bog‘lanmagan, shuning uchun `talabalar` orqali “ko‘prik” qildik: baho → talaba → guruh.

### 4.4. LEFT JOIN

Oddiy `JOIN` faqat ikkala jadvalda ham jufti topilgan satrlarni qoldiradi. Bahosi yo‘q talaba `baholar` da jufti bo‘lmagani uchun natijaga tushmaydi. `LEFT JOIN` esa chap jadvalning (birinchi yozilgan) **barcha** satrlarini qoldiradi, jufti topilmaganlarga `NULL` qo‘yadi.

**5-misol. Birorta ham bahosi yo‘q talabalar**

```sql
SELECT t.familiya, t.ism, b.ball
FROM talabalar t
LEFT JOIN baholar b ON t.talaba_id = b.talaba_id
WHERE b.ball IS NULL;
```

Natija:

| familiya    | ism    | ball |
| ----------- | ------ | ---- |
| Abdullayeva | Malika | NULL |

Abdullayeva Malikaga birorta ham baho qo‘yilmagan (12-mavzuda buni ataylab shunday qilgan edik). Oddiy `JOIN` bilan bu talabani topib bo‘lmasdi.

|                      | `JOIN`                       | `LEFT JOIN`                          |
| -------------------- | ---------------------------- | ------------------------------------ |
| Natijada nima qoladi | faqat jufti topilgan satrlar | chap jadvalning barcha satrlari      |
| Jufti yo‘q satr      | tashlab yuboriladi           | qoladi, o‘ng jadval ustunlari `NULL` |
| Qachon ishlatiladi   | odatdagi hisobotlar          | “kimda ... yo‘q” degan savollar      |

### 4.5. Ichki so‘rov

So‘rov ichida boshqa so‘rov yozish mumkin. U **ichki so‘rov** (subquery) deyiladi va qavs ichida yoziladi. Ichki so‘rov avval bajariladi, uning natijasi tashqi so‘rovda ishlatiladi.

**6-misol. O‘rtacha baldan yuqori natijalar**

```sql
SELECT t.familiya, b.ball
FROM baholar b
JOIN talabalar t ON b.talaba_id = t.talaba_id
WHERE b.fan_id = 1
  AND b.ball > (SELECT AVG(ball) FROM baholar WHERE fan_id = 1)
ORDER BY b.ball DESC;
```

Natija:

| familiya | ball |
| -------- | ---- |
| Yusupova | 95   |
| Karimov  | 92   |
| Nazarova | 88   |
| Karimova | 86   |
| Aliyev   | 81   |

Ichki so‘rov “Dasturlash asoslari” bo‘yicha o‘rtacha ballni hisobladi, tashqi so‘rov esa shundan yuqori ball olganlarni tanladi. O‘rtacha ballni oldindan bilish va qo‘lda yozish shart bo‘lmadi.

### 4.6. So‘rov qanday bajariladi

Murakkab so‘rov ko‘p qismdan iborat. SQLite ularni yozilish tartibida emas, quyidagi tartibda bajaradi:

| Tartib | Qism           | Nima qiladi                        |
| ------ | -------------- | ---------------------------------- |
| 1      | `FROM`, `JOIN` | Jadvallarni oladi va birlashtiradi |
| 2      | `WHERE`        | Satrlarni filtrlaydi               |
| 3      | `GROUP BY`     | Guruhlarga ajratadi                |
| 4      | `HAVING`       | Guruhlarni filtrlaydi              |
| 5      | `SELECT`       | Ustunlarni tanlaydi va hisoblaydi  |
| 6      | `ORDER BY`     | Saralaydi                          |
| 7      | `LIMIT`        | Kerakli sonini qoldiradi           |

Bu tartib ko‘p savollarga javob beradi. Masalan, nima uchun `WHERE` da `AVG(ball)` ishlatib bo‘lmaydi: `WHERE` bajarilayotganda guruhlar hali yo‘q. Nima uchun `ORDER BY` da `AS` bilan berilgan nomni (`ortacha`) ishlatsa bo‘ladi: saralash `SELECT` dan keyin bajariladi.

**Amaliy tavsiya:** murakkab so‘rovni DB Browser’da bo‘lak-bo‘lak quring: avval `FROM` va `JOIN`, natijani tekshiring; so‘ng `WHERE` qo‘shing; keyin `GROUP BY` va hokazo. Har qadamda natija kutilganidek ekanini ko‘rib boring.

### 4.7. Murakkab vositalar haqida qisqacha

SQL’da yana ko‘plab imkoniyatlar bor. Ular katta loyihalarda ishlatiladi; ularni bilish uchun hozir nomi va vazifasini bilish yetarli:

| Vosita                            | Nima uchun kerak                                                                  |
| --------------------------------- | --------------------------------------------------------------------------------- |
| `CASE`                            | Qiymatga qarab natija berish, masalan ballni “a’lo”, “yaxshi” so‘ziga aylantirish |
| `VIEW` (ko‘rinish)                | Tez-tez ishlatiladigan so‘rovni nom bilan saqlab, jadval kabi ishlatish           |
| `WITH` (CTE)                      | Uzun so‘rovni nomlangan bosqichlarga bo‘lib, o‘qishni osonlashtirish              |
| Oyna funksiyalari (`RANK() OVER`) | Guruhlarni birlashtirmasdan reyting va o‘rinlarni hisoblash                       |
| Indeks (`CREATE INDEX`)           | Katta jadvalda qidiruvni tezlashtirish (kitobdagi mundarija kabi)                 |
| `EXPLAIN QUERY PLAN`              | SQLite so‘rovni qanday bajarishini ko‘rish (2.2-bo‘limdagi rejalashtiruvchi ishi) |

### Bob bo‘yicha xulosa

`JOIN ... ON` jadvallarni bog‘lanish sharti (odatda tashqi kalit = birlamchi kalit) bo‘yicha birlashtiradi; jadvallarga qisqa taxallus berish qulay. Bir nechta `JOIN` bilan uch va undan ko‘p jadval birlashtiriladi, natijaga `WHERE`, `GROUP BY`, `ORDER BY` qo‘llanadi. `LEFT JOIN` chap jadvalning barcha satrlarini qoldiradi va “kimda yo‘q” savollariga javob beradi. Ichki so‘rov boshqa so‘rov natijasidan foydalanish imkonini beradi. So‘rov qismlari `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT` tartibida bajariladi.

### Nazorat savollari

1. Nima uchun `JOIN` kerak? Universitet misolida tushuntiring.
2. `ON` dan keyin odatda qanday shart yoziladi?
3. Jadval taxallusi nima va u qanday beriladi?
4. `JOIN` va `LEFT JOIN` farqi nimada? Qachon `LEFT JOIN` kerak?
5. Ichki so‘rov qanday ishlaydi? Misol keltiring.
6. Nima uchun `WHERE` da agregat funksiyani ishlatib bo‘lmaydi? Javobni so‘rov bajarilish tartibi bilan izohlang.

### Amaliy topshiriqlar

**1-topshiriq.** Barcha talabalarni guruh nomi bilan chiqaring: `familiya`, `ism`, `guruh` (masalan, `IQ-21`).

**2-topshiriq.** “Iqtisodiyot nazariyasi” fanidan baho olgan talabalarning familiyasi va balini balldan kamayish tartibida chiqaring.

**3-topshiriq.** Har bir talabaning familiyasi va o‘rtacha balini chiqaring, eng yuqoridan boshlab.

**4-topshiriq.** `LEFT JOIN` yordamida har bir fan nechta baho olganini toping, bahosi yo‘q fanlar ham `0` bilan chiqsin. Maslahat: `COUNT(b.ball)`.

---

## 5-bob. Amaliy mashg‘ulot: “Universitet” hisobotlari

### Bobning maqsadi

Ushbu bobda o‘rganilgan so‘rovlarni dekanat uchun hisobotlar dasturiga jamlaymiz. Dastur `universitet` papkasidagi `hisobotlar.py` faylida bo‘ladi va `universitet.db` bazasidan to‘rtta hisobot tayyorlaydi. Har bir hisobotning so‘rovini avval DB Browser’da sinab, keyin Python’ga ko‘chiramiz.

Bob yakunida talaba so‘rovlarni funksiyalarga ajrata olishi, filtrlash, saralash, guruhlash va birlashtirishni bitta so‘rovda qo‘llay olishi va natijani o‘qishga qulay ko‘rinishda chiqara olishi kerak.

### 5.1. Dastur tuzilishi

| Funksiya                | Hisobot                                                   | Ishlatilgan SQL                         |
| ----------------------- | --------------------------------------------------------- | --------------------------------------- |
| `guruhlar_reytingi()`   | Guruhlarning o‘rtacha bali                                | `JOIN`, `GROUP BY`, `ORDER BY`          |
| `fanlar_hisoboti()`     | Har bir fan: baholar soni, o‘rtacha, eng past, eng yuqori | `JOIN`, `GROUP BY`, agregat funksiyalar |
| `qarzdorlar()`          | 56 dan past ball olganlar                                 | `JOIN`, `WHERE`                         |
| `talaba_qidirish(matn)` | Familiya bo‘yicha qidiruv                                 | `LIKE`, `?`                             |

Barcha funksiyalar bitta yordamchi funksiyadan foydalanadi: `sorov(sql, parametrlar)` so‘rovni bajarib, natijani ro‘yxat qilib qaytaradi. Shunda har bir hisobot funksiyasi qisqa bo‘ladi.

### 5.2. Dastur kodi

**1-misol.** **hisobotlar.py**

```python
# hisobotlar.py — "Universitet" bazasidan dekanat uchun hisobotlar
import sqlite3

ulanish = sqlite3.connect("universitet.db")

def sorov(sql, parametrlar=()):
    return ulanish.execute(sql, parametrlar).fetchall()

def guruhlar_reytingi():
    print("\n=== Guruhlar reytingi ===")
    natija = sorov("""
        SELECT g.nomi, g.yonalish, ROUND(AVG(b.ball), 1) AS ortacha
        FROM baholar b
        JOIN talabalar t ON b.talaba_id = t.talaba_id
        JOIN guruhlar g  ON t.guruh_id = g.guruh_id
        GROUP BY g.nomi, g.yonalish
        ORDER BY ortacha DESC""")
    for orin, (nomi, yonalish, ortacha) in enumerate(natija, start=1):
        print(f"{orin}. {nomi} ({yonalish}): {ortacha}")

def fanlar_hisoboti():
    print("\n=== Fanlar hisoboti ===")
    print(f"{'Fan':<24}{'Soni':>5}{'O‘rt.':>7}{'Min':>5}{'Max':>5}")
    natija = sorov("""
        SELECT f.nomi, COUNT(*), ROUND(AVG(b.ball), 1), MIN(b.ball), MAX(b.ball)
        FROM baholar b JOIN fanlar f ON b.fan_id = f.fan_id
        GROUP BY f.nomi ORDER BY f.nomi""")
    for nomi, soni, ortacha, eng_past, eng_yuqori in natija:
        print(f"{nomi:<24}{soni:>5}{ortacha:>7}{eng_past:>5}{eng_yuqori:>5}")

def qarzdorlar():
    print("\n=== Qarzdorlar (56 dan past) ===")
    natija = sorov("""
        SELECT t.familiya, t.ism, f.nomi, b.ball
        FROM baholar b
        JOIN talabalar t ON b.talaba_id = t.talaba_id
        JOIN fanlar f    ON b.fan_id = f.fan_id
        WHERE b.ball < 56
        ORDER BY t.familiya""")
    for familiya, ism, fan, ball in natija:
        print(f"{familiya} {ism} — {fan}: {ball}")

def talaba_qidirish(matn):
    print(f"\n=== Qidiruv: “{matn}” ===")
    natija = sorov("""
        SELECT t.familiya, t.ism, g.nomi
        FROM talabalar t JOIN guruhlar g ON t.guruh_id = g.guruh_id
        WHERE t.familiya LIKE ?
        ORDER BY t.familiya""", ("%" + matn + "%",))
    if not natija:
        print("Hech kim topilmadi.")
    for familiya, ism, guruh in natija:
        print(f"{familiya} {ism}, {guruh}")

guruhlar_reytingi()
fanlar_hisoboti()
qarzdorlar()
talaba_qidirish("ova")
ulanish.close()
```

Natija:

```text
=== Guruhlar reytingi ===
1. IQ-21 (Iqtisodiyot): 79.2
2. YU-21 (Yurisprudensiya): 75.5
3. MN-21 (Menejment): 74.4

=== Fanlar hisoboti ===
Fan                      Soni  O‘rt.  Min  Max
Dasturlash asoslari        11   74.8   49   95
Huquq asoslari              3   78.0   57   94
Iqtisodiyot nazariyasi      4   82.5   66   91
Menejment asoslari          4   78.3   62   90
Oliy matematika             4   73.5   55   89

=== Qarzdorlar (56 dan past) ===
Ergashev Bobur — Dasturlash asoslari: 49
Toshmatov Jasur — Oliy matematika: 55

=== Qidiruv: “ova” ===
Karimova Gulnora, YU-21
Nazarova Shahzoda, MN-21
Qodirova Nilufar, MN-21
Rahimova Madina, IQ-21
Yusupova Dilnoza, IQ-21
```

Har bir funksiyadagi so‘rov 4-bobdagi misollarning biri yoki ularning birikmasi. Yangi narsa faqat `sorov()` yordamchi funksiyasi: u `execute()` va `fetchall()` ni bitta chaqiruvga birlashtiradi va kodni qisqartiradi.

**Amaliy tavsiya:** dasturga yangi hisobot qo‘shishdan oldin uning so‘rovini DB Browser’ning **Execute SQL** bo‘limida yozib, natijani tekshiring. So‘rov to‘g‘ri ishlagach, uni yangi funksiya ichiga ko‘chiring.

### 5.3. Hisobotlarni DB Browser’da tekshirish

Dastur natijasini DB Browser bilan solishtiramiz. **Execute SQL** bo‘limida `qarzdorlar()` funksiyasidagi so‘rovni bajaring:

```sql
SELECT t.familiya, t.ism, f.nomi, b.ball
FROM baholar b
JOIN talabalar t ON b.talaba_id = t.talaba_id
JOIN fanlar f    ON b.fan_id = f.fan_id
WHERE b.ball < 56
ORDER BY t.familiya;
```

> 📷 RASM: 13_qarzdorlar — Qarzdorlar so‘rovi DB Browser’da

Natija dastur chiqargani bilan bir xil. Endi bazani o‘zgartirib ko‘ring: **Browse Data** bo‘limida `baholar` jadvalida Ergashevning 49 balini 60 ga o‘zgartiring va **Write Changes** ni bosing. `hisobotlar.py` ni qayta ishga tushiring: qarzdorlar ro‘yxatidan Ergashev chiqib ketadi, “Dasturlash asoslari” va MN-21 guruhining o‘rtacha bali esa oshadi. Tekshirgach, ballni yana 49 ga qaytaring.

### 5.4. Mustaqil topshiriqlar

**1-topshiriq.** `hisobotlar.py` ga `alochilar()` funksiyasini qo‘shing: o‘rtacha bali 85 va undan yuqori talabalarning familiyasi, ismi va o‘rtacha bali chiqsin.

**2-topshiriq.** `bahosizlar()` funksiyasini qo‘shing: birorta ham bahosi yo‘q talabalarni `LEFT JOIN` yordamida chiqarsin.

**3-topshiriq.** `talaba_qidirish()` funksiyasini o‘zgartiring: qidiruv matni foydalanuvchidan `input()` orqali so‘ralsin.

**4-topshiriq.** `talaba_kartasi(talaba_id)` funksiyasini yozing: talabaning familiyasi, ismi, guruhi, barcha fanlari va ballari hamda o‘rtacha bali chiqsin.

**5-topshiriq.** 12-mavzudagi `dastur.py` menyusiga `6-Hisobotlar` bandini qo‘shing: u `hisobotlar.py` dagi hisobotlarni chiqarsin.

### Yakuniy nazorat savollari

1. `WHERE` da qanday operatorlar ishlatiladi? Har biriga misol keltiring.
2. `LIKE 'Karim%'` va `LIKE '%ova'` namunalari nimani topadi?
3. `ORDER BY` va `LIMIT` birgalikda qanday masalalarni hal qiladi?
4. `GROUP BY` qanday ishlaydi va u Excel’dagi qaysi vositaga o‘xshaydi?
5. `WHERE` va `HAVING` farqini tushuntiring.
6. `JOIN` nima uchun kerak va u 11-mavzudagi tashqi kalitlar bilan qanday bog‘liq?
7. `LEFT JOIN` qanday savollarga javob beradi?
8. So‘rov qismlari qanday tartibda bajariladi?
9. Nima uchun so‘rovni Python’ga yozishdan oldin DB Browser’da sinash foydali?
