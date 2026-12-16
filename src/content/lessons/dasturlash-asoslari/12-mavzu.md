---
title: "SQLite3 bilan tanishish, asosiy so‘rovlar"
course: "dasturlash-asoslari"
kind: "mavzu"
number: 12
slug: "12-mavzu"
notionId: "42abf1d8-d31f-8149-89a2-ceaf011c82c4"
updated: "2026-12-04T12:34:00.000Z"
---

## Mundarija

1. Python’dan bazaga ulanish: `sqlite3` moduli — ishlash tartibi, ulanish va kursor, natijani olish, Python va DB Browser’ni birga ishlatish qoidalari.
2. Ma’lumot qo‘shish: `INSERT` — bitta satr qo‘shish, `?` parametrlari, foydalanuvchi kiritgan ma’lumot, `executemany()`, namuna ma’lumotlar fayli.
3. Ma’lumotlarni o‘qish: `SELECT` — barcha va tanlangan ustunlar, oddiy shart, bitta yozuvni olish, natijani chiroyli chiqarish.
4. O‘zgartirish va o‘chirish: `UPDATE`, `DELETE` — `rowcount`, `WHERE` siz buyruq xavfi, `rollback()`, tashqi kalit va o‘chirish tartibi.
5. Amaliy mashg‘ulot: “Universitet” dasturi — menyuli dastur `dastur.py`, uni sinash va natijani DB Browser’da tekshirish.

---

![](/notion/42cbf1d8d31f80378c03ec823b3834c3.png)

# 1-bob. Python’dan bazaga ulanish: sqlite3 moduli

## Bobning maqsadi

11-mavzuda “Universitet” bazasining jadvallarini yaratdik va `guruhlar` jadvaliga uchta guruhni DB Browser’da qo‘lda kiritdik. Ushbu mavzuda bazadagi ma’lumotlar bilan Python kodi orqali ishlashni o‘rganamiz. Bu bobda `sqlite3` modulining asosiy tushunchalari — ulanish, kursor, so‘rovni bajarish va natijani olish ko‘rib chiqiladi.

Bob yakunida talaba Python’dan bazaga ulana olishi, so‘rov natijasini `fetchall()`, `fetchone()` va `for` sikli yordamida olishi hamda Python va DB Browser’ni bir vaqtda xatosiz ishlatish qoidalarini bilishi kerak.

## 1.1. CRUD va sqlite3 bilan ishlash tartibi

Ma’lumotlar bilan qilinadigan barcha ishlar to‘rtta asosiy amalga keltiriladi. Ular birgalikda **CRUD** deb ataladi:

| Amal         | Inglizcha  | SQL buyrug‘i | Universitetdagi misol               |
| ------------ | ---------- | ------------ | ----------------------------------- |
| Qo‘shish     | **C**reate | `INSERT`     | Yangi talabani ro‘yxatga olish      |
| O‘qish       | **R**ead   | `SELECT`     | Guruh ro‘yxatini ko‘rish            |
| O‘zgartirish | **U**pdate | `UPDATE`     | Talabaning telefonini yangilash     |
| O‘chirish    | **D**elete | `DELETE`     | Chetlashtirilgan talabani o‘chirish |

Python’dan istalgan SQL buyrug‘i bir xil tartibda yuboriladi:

| Qadam | Kod                                           | Ma’nosi                                                                           |
| ----- | --------------------------------------------- | --------------------------------------------------------------------------------- |
| 1     | `ulanish = sqlite3.connect("universitet.db")` | Baza fayliga ulanish                                                              |
| 2     | `kursor = ulanish.cursor()`                   | Kursor yaratish (so‘rov yuboruvchi)                                               |
| 3     | `kursor.execute("SQL buyruq")`                | Buyruqni bajarish                                                                 |
| 4     | `kursor.fetchall()` yoki `ulanish.commit()`   | Natijani olish (`SELECT`) yoki o‘zgarishni saqlash (`INSERT`, `UPDATE`, `DELETE`) |
| 5     | `ulanish.close()`                             | Ulanishni yopish                                                                  |

## 1.2. Ulanish va kursor

**Ulanish** (connection) — dastur va baza fayli o‘rtasidagi aloqa. **Kursor** (cursor) — shu aloqa orqali so‘rov yuboradigan va natijani qaytaradigan obyekt. Hayotiy o‘xshatish: ulanish — telefon qo‘ng‘irog‘i, kursor — suhbat davomida beriladigan savollar.

Quyidagi misollarni `universitet` papkasida bajaring. 11-mavzuda yaratilgan `universitet.db` ham shu yerda bo‘lishi kerak.

**1-misol. Bazaga ulanib, guruhlarni o‘qish**

```python
import sqlite3

ulanish = sqlite3.connect("universitet.db")
kursor = ulanish.cursor()

kursor.execute("SELECT * FROM guruhlar")
guruhlar = kursor.fetchall()

print(guruhlar)
ulanish.close()
```

Natija:

```text
[(1, 'IQ-21', 'Iqtisodiyot'), (2, 'MN-21', 'Menejment'), (3, 'YU-21', 'Yurisprudensiya')]
```

`fetchall()` so‘rov natijasidagi barcha satrlarni **kortejlar ro‘yxati** ko‘rinishida qaytardi. Har bir kortej — jadvaldagi bitta satr. Bu 11-mavzuda DB Browser’da qo‘lda kiritilgan guruhlar.

**Eslatma:** `ulanish.execute(...)` deb yozish ham mumkin. Bu qisqa yozuv: u ichida kursor yaratib, uni qaytaradi. Keyingi misollarda ikkala usuldan ham foydalanamiz.

## 1.3. Natijani olish usullari

| Usul                 | Nima qaytaradi                  | Qachon qulay                                       |
| -------------------- | ------------------------------- | -------------------------------------------------- |
| `fetchall()`         | Barcha satrlar ro‘yxati         | Natija kichik bo‘lganda                            |
| `fetchone()`         | Bitta satr (kortej) yoki `None` | Bitta yozuv kerak bo‘lganda (masalan, ID bo‘yicha) |
| `for satr in kursor` | Satrlarni birma-bir             | Ro‘yxatni chiqarishda                              |

**2-misol. fetchone() — bitta satr olish**

```python
import sqlite3

ulanish = sqlite3.connect("universitet.db")
kursor = ulanish.execute("SELECT * FROM guruhlar WHERE guruh_id = 2")

guruh = kursor.fetchone()
print("Butun satr:", guruh)
print("Guruh nomi:", guruh[1])

ulanish.close()
```

Natija:

```text
Butun satr: (2, 'MN-21', 'Menejment')
Guruh nomi: MN-21
```

`fetchone()` bitta kortej qaytardi. Kortej elementlariga indeks orqali murojaat qilinadi: `guruh[0]` — ID, `guruh[1]` — nomi, `guruh[2]` — yo‘nalish.

**3-misol. for sikli bilan satrlarni chiqarish**

```python
import sqlite3

ulanish = sqlite3.connect("universitet.db")

for guruh_id, nomi, yonalish in ulanish.execute("SELECT * FROM guruhlar"):
    print(f"{guruh_id}. {nomi} — {yonalish}")

ulanish.close()
```

Natija:

```text
1. IQ-21 — Iqtisodiyot
2. MN-21 — Menejment
3. YU-21 — Yurisprudensiya
```

Har bir satr kortej bo‘lgani uchun uni `for` siklida darhol uchta o‘zgaruvchiga ajratdik. Bu usul eng ko‘p ishlatiladi.

## 1.4. Python va DB Browser’ni birga ishlatish

Python dasturi va DB Browser bitta `universitet.db` fayli bilan ishlaydi. Ular bir-biriga xalaqit bermasligi uchun uchta qoidaga amal qiling:

| Qoida                                                                   | Nima uchun                                                                            |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Python’da o‘zgarishdan keyin `ulanish.commit()` ni yozing               | Usiz o‘zgarish faylga yozilmaydi va DB Browser uni ko‘rmaydi                          |
| DB Browser’da o‘zgarish qilsangiz, **Write Changes** ni bosing          | Saqlanmagan o‘zgarish bazani band qiladi, Python `database is locked` xatosini beradi |
| Python ishlagandan keyin DB Browser’da 🔄 tugmasini yoki `F5` ni bosing | DB Browser jadvalni o‘zi yangilamaydi                                                 |

**Diqqat:** `database is locked` (baza band) xatosi chiqsa, DB Browser’ga o‘ting va **Write Changes** yoki **Revert Changes** tugmasini bosing. So‘ng Python dasturini qayta ishga tushiring.

## Bob bo‘yicha xulosa

Ma’lumotlar bilan ishlashning to‘rt asosiy amali — CRUD: `INSERT`, `SELECT`, `UPDATE`, `DELETE`. Python’da bazaga `sqlite3.connect()` bilan ulaniladi, so‘rov kursor orqali `execute()` bilan yuboriladi. `SELECT` natijasi `fetchall()`, `fetchone()` yoki `for` sikli bilan olinadi; har bir satr kortej ko‘rinishida keladi. Python va DB Browser birga ishlaganda `commit()`, **Write Changes** va yangilash (`F5`) haqida unutmaslik kerak.

## Nazorat savollari

1. CRUD qisqartmasi qanday amallarni bildiradi? Har biriga mos SQL buyrug‘ini ayting.
2. Ulanish va kursor nima? Ularning farqi nimada?
3. `fetchall()` va `fetchone()` nima qaytaradi?
4. `fetchone()` natijasidagi kortejdan ikkinchi ustun qiymatini qanday olish mumkin?
5. `database is locked` xatosi nima sababdan chiqadi va uni qanday hal qilish mumkin?

## Amaliy topshiriqlar

**1-topshiriq.** 1-misolni ishga tushiring va natijani DB Browser’ning **Browse Data** bo‘limidagi `guruhlar` jadvali bilan solishtiring.

**2-topshiriq.** 2-misolni o‘zgartirib, 3-guruhning faqat yo‘nalishini chiqaring.

**3-topshiriq.** DB Browser’da `guruhlar` jadvaliga to‘rtinchi guruhni qo‘shing, lekin **Write Changes** ni bosmang. 3-misolni ishga tushiring: yangi guruh ko‘rinadimi? So‘ng **Write Changes** ni bosib, qayta ishga tushiring.

**4-topshiriq.** 3-topshiriqda qo‘shilgan guruhni DB Browser’da o‘chiring va o‘zgarishni saqlang.

---

# 2-bob. Ma’lumot qo‘shish: INSERT

## Bobning maqsadi

Ushbu bobda bazaga yangi ma’lumot qo‘shishni o‘rganamiz. Avval `fanlar` jadvalini to‘ldiramiz, so‘ng tayyor fayl yordamida talabalar va ularning baholarini qo‘shamiz. Shuningdek, nima uchun qiymatlarni SQL matniga to‘g‘ridan-to‘g‘ri yozmasdan, `?` parametrlari orqali berish kerakligi ko‘rib chiqiladi.

Bob yakunida talaba `INSERT INTO` buyrug‘ini yoza olishi, `?` parametrlaridan foydalana olishi, foydalanuvchi kiritgan ma’lumotni bazaga yoza olishi va `executemany()` yordamida bir nechta satrni bittada qo‘sha olishi kerak.

## 2.1. INSERT INTO buyrug‘i

Jadvalga yangi satr qo‘shish buyrug‘i:

```sql
INSERT INTO jadval (ustun1, ustun2) VALUES (qiymat1, qiymat2);
```

Qavs ichida qaysi ustunlar to‘ldirilishi, `VALUES` dan keyin esa ularning qiymatlari shu tartibda yoziladi. Ko‘rsatilmagan ustunlar `NULL` yoki `DEFAULT` qiymatini oladi, birlamchi kalit esa avtomatik to‘ldiriladi.

**1-misol. Birinchi fanni qo‘shish**

```python
import sqlite3

ulanish = sqlite3.connect("universitet.db")
ulanish.execute("INSERT INTO fanlar (nomi, kredit) VALUES ('Dasturlash asoslari', 6)")
ulanish.commit()

print(ulanish.execute("SELECT * FROM fanlar").fetchall())
ulanish.close()
```

Natija:

```text
[(1, 'Dasturlash asoslari', 6)]
```

**Muhim:** `commit()` ni yozishni unutmang. Usiz dastur tugaganda qo‘shilgan satr yo‘qoladi.

## 2.2. Parametrlar: `?` belgisi

Amalda qiymatlar odatda o‘zgaruvchilarda bo‘ladi. Ularni SQL buyrug‘iga qo‘yishning to‘g‘ri usuli — **`?`** **belgisi** (parametr). Buyruqdagi har bir `?` o‘rniga ikkinchi argumentdagi kortejdan bittadan qiymat qo‘yiladi:

**2-misol. O‘zgaruvchidagi qiymatlarni qo‘shish**

```python
import sqlite3

nomi = "Iqtisodiyot nazariyasi"
kredit = 6

ulanish = sqlite3.connect("universitet.db")
kursor = ulanish.execute("INSERT INTO fanlar (nomi, kredit) VALUES (?, ?)", (nomi, kredit))
ulanish.commit()

print("Yangi fanning ID raqami:", kursor.lastrowid)
ulanish.close()
```

Natija:

```text
Yangi fanning ID raqami: 2
```

`kursor.lastrowid` oxirgi qo‘shilgan satrga SQLite avtomatik bergan ID raqamni qaytaradi. Bu, masalan, yangi talabaga darhol baho qo‘yish uchun kerak bo‘ladi.

Nima uchun qiymatni f-satr bilan to‘g‘ridan-to‘g‘ri SQL matniga qo‘ymaslik kerak? Chunki matn ichidagi apostrof SQL buyrug‘ini buzadi. O‘zbek familiyalarida apostrof tez-tez uchraydi:

**3-misol. f-satr va** **`?`** **parametrining farqi**

```python
import sqlite3

ulanish = sqlite3.connect("universitet.db")
familiya = "Qo'chqorov"

try:
    ulanish.execute(f"SELECT * FROM talabalar WHERE familiya = '{familiya}'")
except sqlite3.OperationalError as xato:
    print("f-satr bilan xato:", xato)

natija = ulanish.execute("SELECT * FROM talabalar WHERE familiya = ?", (familiya,))
print("? bilan ishladi, natija:", natija.fetchall())
ulanish.close()
```

Natija:

```text
f-satr bilan xato: near "chqorov": syntax error
? bilan ishladi, natija: []
```

f-satr bilan hosil bo‘lgan buyruq `... = 'Qo'chqorov'` ko‘rinishida bo‘ladi: SQLite birinchi apostrofni matn tugashi deb tushunadi va qolgan qism xato bo‘lib qoladi. `?` ishlatilganda esa qiymat SQL matnidan alohida uzatiladi va hech narsa buzilmaydi. Natija bo‘sh ro‘yxat, chunki bunday talaba hali yo‘q.

**Muhim:** qiymatlarni doim `?` orqali bering. Bu nafaqat apostrof muammosini hal qiladi, balki yomon niyatli foydalanuvchi kiritish maydoniga SQL buyrug‘ini yozib, bazani buzishining (SQL in’ektsiya) oldini oladi.

**Diqqat:** bitta qiymat berilganda ham u kortej bo‘lishi kerak: `(familiya,)` — oxirida vergul bilan.

## 2.3. Foydalanuvchi kiritgan ma’lumotni qo‘shish

**4-misol. Fan nomini klaviaturadan kiritish**

```python
import sqlite3

nomi = input("Fan nomi: ")
kredit = int(input("Kredit: "))

ulanish = sqlite3.connect("universitet.db")
ulanish.execute("INSERT INTO fanlar (nomi, kredit) VALUES (?, ?)", (nomi, kredit))
ulanish.commit()
ulanish.close()
print("Fan qo‘shildi.")
```

Natija:

```text
Fan nomi: Menejment asoslari
Kredit: 4
Fan qo‘shildi.
```

`input()` har doim matn qaytaradi, shuning uchun kredit `int()` bilan butun songa aylantirildi.

## 2.4. Bir nechta satrni qo‘shish: executemany()

Bir nechta satrni qo‘shish uchun sikl yozish shart emas. `executemany()` bitta buyruqni ro‘yxatdagi har bir element uchun bajaradi.

**5-misol. Qolgan fanlarni bittada qo‘shish**

```python
import sqlite3

yangi_fanlar = [
    ("Huquq asoslari", 4),
    ("Oliy matematika", 6),
]

ulanish = sqlite3.connect("universitet.db")
ulanish.executemany("INSERT INTO fanlar (nomi, kredit) VALUES (?, ?)", yangi_fanlar)
ulanish.commit()

for fan in ulanish.execute("SELECT * FROM fanlar"):
    print(fan)
ulanish.close()
```

Natija:

```text
(1, 'Dasturlash asoslari', 6)
(2, 'Iqtisodiyot nazariyasi', 6)
(3, 'Menejment asoslari', 4)
(4, 'Huquq asoslari', 4)
(5, 'Oliy matematika', 6)
```

**DB Browser’da:** **Browse Data** bo‘limida `fanlar` jadvalini tanlang (oldindan ochiq bo‘lsa, `F5` ni bosing). Python orqali qo‘shilgan beshta fan ko‘rinadi.

> 📷 RASM: 12_fanlar_browse — Python orqali qo‘shilgan fanlar

## 2.5. Namuna ma’lumotlar fayli

Keyingi mashqlar uchun bazada talabalar va baholar kerak. Ularni bittalab kiritmaslik uchun `universitet` papkasida `namuna_malumotlar.py` faylini yarating. Fayl katta ko‘rinsa ham, uning ko‘p qismi ma’lumotlar ro‘yxati; asosiy ish oxirgi 8 qatorda bajariladi va u 5-misol bilan bir xil.

**6-misol. namuna_**[**malumotlar.py**](http://malumotlar.py/)

```python
# namuna_malumotlar.py — talabalar va baholarni bazaga qo‘shadi
import sqlite3

talabalar = [
    # (familiya, ism, tug‘ilgan yil, telefon, guruh_id)
    ("Karimov", "Aziz", 2005, "+998901112233", 1),
    ("Rahimova", "Madina", 2006, None, 1),
    ("Toshmatov", "Jasur", 2005, "+998935554466", 1),
    ("Yusupova", "Dilnoza", 2006, "+998977778899", 1),
    ("Aliyev", "Sardor", 2005, "+998901234500", 2),
    ("Qodirova", "Nilufar", 2006, None, 2),
    ("Ergashev", "Bobur", 2004, "+998998887766", 2),
    ("Nazarova", "Shahzoda", 2006, "+998946663322", 2),
    ("Saidov", "Otabek", 2005, "+998903332211", 3),
    ("Karimova", "Gulnora", 2006, "+998915556677", 3),
    ("Xolmatov", "Rustam", 2005, None, 3),
    ("Abdullayeva", "Malika", 2006, "+998933334455", 3),
]

baholar = [
    # (talaba_id, fan_id, ball)
    (1, 1, 92), (1, 2, 85), (1, 5, 78), (2, 1, 74), (2, 2, 88),
    (3, 1, 58), (3, 2, 66), (3, 5, 55), (4, 1, 95), (4, 2, 91),
    (4, 5, 89), (5, 1, 81), (5, 3, 77), (6, 1, 67), (6, 3, 90),
    (7, 1, 49), (7, 3, 62), (8, 1, 88), (8, 3, 84), (8, 5, 72),
    (9, 1, 70), (9, 4, 83), (10, 1, 86), (10, 4, 94), (11, 1, 63),
    (11, 4, 57),
]

ulanish = sqlite3.connect("universitet.db")
ulanish.executemany(
    "INSERT INTO talabalar (familiya, ism, tugilgan_yil, telefon, guruh_id) "
    "VALUES (?, ?, ?, ?, ?)", talabalar)
ulanish.executemany(
    "INSERT INTO baholar (talaba_id, fan_id, ball) VALUES (?, ?, ?)", baholar)
ulanish.commit()
ulanish.close()
print("Qo‘shildi:", len(talabalar), "ta talaba va", len(baholar), "ta baho.")
```

Natija:

```text
Qo‘shildi: 12 ta talaba va 26 ta baho.
```

Ba’zi talabalarning telefoni `None` qilib berilgan: bazada bu `NULL` (qiymat yo‘q) bo‘lib saqlanadi. `Abdullayeva Malika` ga ataylab baho qo‘yilmagan, bu 13-mavzuda kerak bo‘ladi.

**Diqqat:** faylni faqat **bir marta** ishga tushiring. Ikkinchi marta ishga tushirsangiz, talabalar yana qo‘shilib, ro‘yxat ikki baravar bo‘lib qoladi, baholar qismida esa `UNIQUE constraint failed` xatosi chiqadi.

**DB Browser’da:** **Browse Data** bo‘limida `talabalar` jadvalini tanlang. `telefon` ustunidagi bo‘sh kataklarda `NULL` yozuvi ko‘rinadi.

> 📷 RASM: 12_talabalar_browse — talabalar jadvali

## Bob bo‘yicha xulosa

Jadvalga satr `INSERT INTO jadval (ustunlar) VALUES (qiymatlar)` buyrug‘i bilan qo‘shiladi, o‘zgarish `commit()` bilan saqlanadi. Qiymatlar SQL matniga f-satr bilan emas, `?` parametrlari orqali beriladi: bu apostrofli matnlarda xatoning va SQL in’ektsiyaning oldini oladi. `lastrowid` yangi satrning ID raqamini qaytaradi, `executemany()` esa bir nechta satrni bittada qo‘shadi.

## Nazorat savollari

1. `INSERT INTO` buyrug‘ining tuzilishini tushuntiring.
2. Nima uchun `INSERT` dan keyin `commit()` kerak?
3. `?` parametrining f-satrdan afzalligi nimada? Misol keltiring.
4. `kursor.lastrowid` nima qaytaradi va u qachon kerak bo‘ladi?
5. `execute()` va `executemany()` farqi nimada?

## Amaliy topshiriqlar

**1-topshiriq.** 4-misol yordamida o‘zingiz tanlagan yangi fan qo‘shing va uni DB Browser’da toping.

**2-topshiriq.** O‘zingizni `talabalar` jadvaliga qo‘shadigan dastur yozing: familiya, ism va guruh raqami klaviaturadan kiritilsin. Yangi talabaning ID raqamini chiqaring.

**3-topshiriq.** `executemany()` yordamida 1-guruhga uchta yangi talaba qo‘shing.

**4-topshiriq.** Mavjud bo‘lmagan `fan_id = 99` bilan baho qo‘shishga urinib ko‘ring (`PRAGMA foreign_keys = ON` ni unutmang). Qanday xato chiqadi?

---

# 3-bob. Ma’lumotlarni o‘qish: SELECT

## Bobning maqsadi

Bazada ma’lumot paydo bo‘ldi. Ushbu bobda ularni o‘qishni o‘rganamiz: barcha ustunlarni yoki faqat keraklilarini tanlash, oddiy shart bo‘yicha satrlarni ajratish, bitta yozuvni topish va natijani o‘qishga qulay ko‘rinishda chiqarish. Murakkab shartlar, saralash va guruhlash 13-mavzuda o‘rganiladi.

Bob yakunida talaba `SELECT ... FROM ... WHERE` buyrug‘ini yoza olishi, so‘rovni avval DB Browser’da sinab, so‘ng Python’ga ko‘chira olishi va natijani jadval ko‘rinishida chiqara olishi kerak.

## 3.1. SELECT buyrug‘i

```sql
SELECT ustun1, ustun2 FROM jadval;
SELECT * FROM jadval;
```

`*` belgisi “barcha ustunlar” degan ma’noni bildiradi. Lekin amalda faqat kerakli ustunlarni yozish ma’qul: natija ixchamroq bo‘ladi va ustunlar tartibi aniq bo‘ladi.

**1-misol. Faqat kerakli ustunlarni tanlash**

```python
import sqlite3

ulanish = sqlite3.connect("universitet.db")
kursor = ulanish.execute("SELECT familiya, ism FROM talabalar")

for familiya, ism in kursor.fetchall()[:5]:
    print(familiya, ism)

ulanish.close()
```

Natija:

```text
Karimov Aziz
Rahimova Madina
Toshmatov Jasur
Yusupova Dilnoza
Aliyev Sardor
```

Bu yerda Python’ning ro‘yxat kesimi `[:5]` yordamida faqat dastlabki beshta talaba chiqarildi. 13-mavzuda buni SQL’ning o‘zida qilishni (`LIMIT`) o‘rganamiz.

## 3.2. Oddiy shart: WHERE

`WHERE` so‘zidan keyin shart yoziladi va faqat shu shartga mos satrlar qaytariladi:

```sql
SELECT familiya, ism FROM talabalar WHERE guruh_id = 2;
```

So‘rovni Python’ga yozishdan oldin uni DB Browser’ning **Execute SQL** bo‘limida sinab ko‘rish qulay: natija darhol jadval ko‘rinishida chiqadi.

> 📷 RASM: 12_execute_select — Execute SQL bo‘limida SELECT so‘rovi

So‘rov to‘g‘ri ishlasa, uni Python’ga ko‘chiramiz. Guruh raqami o‘zgaruvchida bo‘lgani uchun `?` ishlatamiz.

**2-misol. Tanlangan guruh talabalari**

```python
import sqlite3

guruh_id = 2

ulanish = sqlite3.connect("universitet.db")
sorov = "SELECT familiya, ism FROM talabalar WHERE guruh_id = ?"

for familiya, ism in ulanish.execute(sorov, (guruh_id,)):
    print(familiya, ism)

ulanish.close()
```

Natija:

```text
Aliyev Sardor
Qodirova Nilufar
Ergashev Bobur
Nazarova Shahzoda
```

Natija DB Browser’dagi bilan bir xil. Endi `guruh_id` qiymatini o‘zgartirib, istalgan guruh ro‘yxatini olish mumkin.

## 3.3. Bitta yozuvni topish

ID bo‘yicha qidirilganda ko‘pi bilan bitta satr topiladi, shuning uchun `fetchone()` ishlatiladi. Agar yozuv topilmasa, `fetchone()` `None` qaytaradi va buni tekshirish kerak.

**3-misol. Talabani ID raqami bo‘yicha topish**

```python
import sqlite3

ulanish = sqlite3.connect("universitet.db")
sorov = "SELECT familiya, ism, telefon FROM talabalar WHERE talaba_id = ?"

for talaba_id in [1, 2, 50]:
    talaba = ulanish.execute(sorov, (talaba_id,)).fetchone()
    if talaba is None:
        print(talaba_id, "— bunday talaba yo‘q")
    else:
        print(talaba_id, "—", talaba)

ulanish.close()
```

Natija:

```text
1 — ('Karimov', 'Aziz', '+998901112233')
2 — ('Rahimova', 'Madina', None)
50 — bunday talaba yo‘q
```

2-talabaning telefoni bazada `NULL`, Python’da esa u `None` bo‘lib keldi. 50-talaba yo‘q, shuning uchun `fetchone()` `None` qaytardi.

## 3.4. Natijani chiroyli chiqarish

Kortejlarni to‘g‘ridan-to‘g‘ri chiqarish o‘qishga noqulay. 3-mavzuda o‘rganilgan f-satr formatlash yordamida natijani jadval ko‘rinishiga keltiramiz.

**4-misol. Guruh ro‘yxatini jadval ko‘rinishida chiqarish**

```python
import sqlite3

ulanish = sqlite3.connect("universitet.db")
sorov = "SELECT talaba_id, familiya, ism, telefon FROM talabalar WHERE guruh_id = 1"

print(f"{'ID':<4}{'Familiya':<12}{'Ism':<10}{'Telefon'}")
for talaba_id, familiya, ism, telefon in ulanish.execute(sorov):
    print(f"{talaba_id:<4}{familiya:<12}{ism:<10}{telefon or '—'}")

ulanish.close()
```

Natija:

```text
ID  Familiya    Ism       Telefon
1   Karimov     Aziz      +998901112233
2   Rahimova    Madina    —
3   Toshmatov   Jasur     +998935554466
4   Yusupova    Dilnoza   +998977778899
```

`telefon or '—'` ifodasi telefon `None` bo‘lsa, uning o‘rniga chiziqcha chiqaradi.

## Bob bo‘yicha xulosa

Ma’lumot `SELECT ustunlar FROM jadval` buyrug‘i bilan o‘qiladi, `*` barcha ustunlarni bildiradi. `WHERE` faqat shartga mos satrlarni qaytaradi, shartdagi qiymat `?` orqali beriladi. So‘rovni avval DB Browser’ning **Execute SQL** bo‘limida sinab, so‘ng Python’ga ko‘chirish qulay. Bitta yozuv `fetchone()` bilan olinadi va topilmaganda `None` qaytadi; bazadagi `NULL` Python’da `None` bo‘ladi.

## Nazorat savollari

1. `SELECT *` va `SELECT familiya, ism` farqi nimada? Qaysi biri ma’qul?
2. `WHERE` nima uchun kerak?
3. Nima uchun so‘rovni avval DB Browser’da sinash qulay?
4. `fetchone()` yozuv topilmasa nima qaytaradi? Buni qanday tekshirish kerak?
5. Bazadagi `NULL` qiymati Python’da qanday ko‘rinishda keladi?

## Amaliy topshiriqlar

**1-topshiriq.** Barcha fanlarning nomi va kreditini chiqaring.

**2-topshiriq.** 3-guruh talabalarining familiyasi va tug‘ilgan yilini avval DB Browser’da, so‘ng Python’da chiqaring.

**3-topshiriq.** Klaviaturadan talaba ID raqamini so‘rab, talabaning familiyasi va ismini chiqaradigan dastur yozing. Talaba topilmasa, xabar bering.

**4-topshiriq.** 4-misolni o‘zgartirib, guruh raqamini klaviaturadan so‘raydigan qiling.

---

# 4-bob. O‘zgartirish va o‘chirish: UPDATE, DELETE

## Bobning maqsadi

Ushbu bobda mavjud ma’lumotlarni o‘zgartirish va o‘chirishni o‘rganamiz. Bu amallar xavfli: bitta xato buyruq butun jadvalni o‘zgartirib yuborishi mumkin. Shuning uchun `WHERE` shartining ahamiyati, o‘zgarishni bekor qilish (`rollback()`) va tashqi kalitlar o‘chirishga qanday ta’sir qilishi ham ko‘rib chiqiladi.

Bob yakunida talaba `UPDATE` va `DELETE` buyruqlarini to‘g‘ri yoza olishi, `rowcount` yordamida natijani tekshira olishi va bog‘langan ma’lumotlarni to‘g‘ri tartibda o‘chira olishi kerak.

## 4.1. Mashq uchun talaba qo‘shish

Asosiy ma’lumotlarni buzmaslik uchun bu bobda mashq uchun alohida talaba qo‘shamiz va bob oxirida uni o‘chiramiz.

**1-misol. Mashq uchun talaba va baho qo‘shish**

```python
import sqlite3

ulanish = sqlite3.connect("universitet.db")
kursor = ulanish.execute(
    "INSERT INTO talabalar (familiya, ism, guruh_id) VALUES (?, ?, ?)",
    ("Tursunov", "Ilhom", 1))
yangi_id = kursor.lastrowid

ulanish.execute("INSERT INTO baholar (talaba_id, fan_id, ball) VALUES (?, ?, ?)",
                (yangi_id, 1, 75))
ulanish.commit()
print("Talaba ID:", yangi_id)
ulanish.close()
```

Natija:

```text
Talaba ID: 13
```

`lastrowid` yordamida yangi talabaning ID raqamini oldik va darhol unga baho qo‘ydik.

## 4.2. UPDATE buyrug‘i

```sql
UPDATE jadval SET ustun = yangi_qiymat WHERE shart;
```

`SET` dan keyin qaysi ustun qanday qiymat olishi, `WHERE` dan keyin esa qaysi satrlar o‘zgarishi yoziladi. Bir nechta ustunni vergul bilan o‘zgartirish mumkin: `SET telefon = ?, tugilgan_yil = ?`.

**2-misol. Talabaning telefonini yangilash**

```python
import sqlite3

ulanish = sqlite3.connect("universitet.db")
kursor = ulanish.execute(
    "UPDATE talabalar SET telefon = ?, tugilgan_yil = ? WHERE talaba_id = ?",
    ("+998901010101", 2006, 13))
ulanish.commit()

print("O‘zgargan satrlar soni:", kursor.rowcount)
print(ulanish.execute("SELECT * FROM talabalar WHERE talaba_id = 13").fetchone())
ulanish.close()
```

Natija:

```text
O‘zgargan satrlar soni: 1
(13, 'Tursunov', 'Ilhom', 2006, '+998901010101', 1)
```

`kursor.rowcount` buyruq nechta satrga ta’sir qilganini ko‘rsatadi. `1` — bitta talaba o‘zgardi. Agar `0` chiqsa, demak shartga mos satr topilmagan (masalan, ID xato).

**DB Browser’da:** `talabalar` jadvalini oching va `F5` ni bosing. Oxirgi satrda Tursunovning telefoni va tug‘ilgan yili paydo bo‘ldi.

> 📷 RASM: 12_update_browse — UPDATE dan keyingi talabalar jadvali

## 4.3. WHERE siz buyruq xavfi va rollback()

**Diqqat:** `UPDATE` yoki `DELETE` buyrug‘ida `WHERE` yozilmasa, buyruq jadvalning **barcha** satrlariga ta’sir qiladi.

**3-misol. WHERE unutilsa nima bo‘ladi**

```python
import sqlite3

ulanish = sqlite3.connect("universitet.db")
kursor = ulanish.execute("UPDATE baholar SET ball = 100")
print("O‘zgargan satrlar:", kursor.rowcount)

ulanish.rollback()
print("rollback() bajarildi. 1-bahoning bali:",
      ulanish.execute("SELECT ball FROM baholar WHERE baho_id = 1").fetchone()[0])
ulanish.close()
```

Natija:

```text
O‘zgargan satrlar: 27
rollback() bajarildi. 1-bahoning bali: 92
```

Bitta buyruq barcha baholarni 100 ga aylantirdi. Baxtimizga `commit()` hali chaqirilmagan edi: `rollback()` saqlanmagan o‘zgarishlarni bekor qildi va baholar avvalgi holatiga qaytdi.

**Amaliy tavsiya:** `UPDATE` yoki `DELETE` yozishdan oldin xuddi shu `WHERE` shartli `SELECT` so‘rovini DB Browser’da bajarib ko‘ring. Qaysi satrlar chiqsa, aynan o‘shalar o‘zgaradi.

## 4.4. DELETE buyrug‘i

```sql
DELETE FROM jadval WHERE shart;
```

Tashqi kalitlar o‘chirishda ham ishlaydi: talabaning bahosi bor bo‘lsa, talabani to‘g‘ridan-to‘g‘ri o‘chirib bo‘lmaydi. Buning uchun ulanishda `PRAGMA foreign_keys = ON` yoqilgan bo‘lishi kerak (11-mavzu, 4.2-bo‘lim).

**4-misol. Bahosi bor talabani o‘chirishga urinish**

```python
import sqlite3

ulanish = sqlite3.connect("universitet.db")
ulanish.execute("PRAGMA foreign_keys = ON")

try:
    ulanish.execute("DELETE FROM talabalar WHERE talaba_id = 13")
except sqlite3.IntegrityError as xato:
    print("O‘chirilmadi:", xato)

ulanish.close()
```

Natija:

```text
O‘chirilmadi: FOREIGN KEY constraint failed
```

Agar talaba o‘chirilsa, uning bahosi mavjud bo‘lmagan talabaga tegishli bo‘lib qolardi. Shuning uchun avval bog‘langan yozuvlarni (baholarni), so‘ng asosiy yozuvni (talabani) o‘chirish kerak.

**5-misol. To‘g‘ri tartibda o‘chirish**

```python
import sqlite3

ulanish = sqlite3.connect("universitet.db")
ulanish.execute("PRAGMA foreign_keys = ON")

k1 = ulanish.execute("DELETE FROM baholar WHERE talaba_id = ?", (13,))
k2 = ulanish.execute("DELETE FROM talabalar WHERE talaba_id = ?", (13,))
ulanish.commit()

print("O‘chirilgan baholar:", k1.rowcount)
print("O‘chirilgan talabalar:", k2.rowcount)
ulanish.close()
```

Natija:

```text
O‘chirilgan baholar: 1
O‘chirilgan talabalar: 1
```

Endi baza bob boshidagi holatiga qaytdi: 12 ta talaba va 26 ta baho.

CRUD amallarini jamlab olamiz:

| Amal         | SQL                             | Python’da natijani tekshirish | `commit()` kerakmi |
| ------------ | ------------------------------- | ----------------------------- | ------------------ |
| Qo‘shish     | `INSERT INTO ... VALUES (?, ?)` | `lastrowid`                   | Ha                 |
| O‘qish       | `SELECT ... FROM ... WHERE`     | `fetchall()`, `fetchone()`    | Yo‘q               |
| O‘zgartirish | `UPDATE ... SET ... WHERE`      | `rowcount`                    | Ha                 |
| O‘chirish    | `DELETE FROM ... WHERE`         | `rowcount`                    | Ha                 |

## Bob bo‘yicha xulosa

`UPDATE ... SET ... WHERE` mavjud satrlarni o‘zgartiradi, `DELETE FROM ... WHERE` ularni o‘chiradi; `rowcount` nechta satrga ta’sir qilinganini ko‘rsatadi. `WHERE` siz bu buyruqlar butun jadvalga ta’sir qiladi, shuning uchun avval shu shartli `SELECT` ni sinash foydali. `commit()` dan oldin `rollback()` o‘zgarishni bekor qiladi. Tashqi kalit yoqilganda bog‘langan yozuvlar avval o‘chiriladi: avval baholar, keyin talaba.

## Nazorat savollari

1. `UPDATE` buyrug‘ining tuzilishini tushuntiring.
2. `rowcount` nimani ko‘rsatadi? U `0` bo‘lsa nimani bildiradi?
3. `WHERE` siz `DELETE FROM talabalar` buyrug‘i nima qiladi?
4. `rollback()` qachon ishlaydi va qachon endi yordam bermaydi?
5. Nima uchun bahosi bor talabani to‘g‘ridan-to‘g‘ri o‘chirib bo‘lmaydi? To‘g‘ri tartib qanday?

## Amaliy topshiriqlar

**1-topshiriq.** `Rahimova Madina` ning telefon raqamini kiriting va natijani DB Browser’da tekshiring.

**2-topshiriq.** 1-talabaning “Oliy matematika” (`fan_id = 5`) fanidan balini 5 ballga oshiring. Maslahat: `SET ball = ball + 5`.

**3-topshiriq.** Mashq uchun yangi fan qo‘shing, so‘ng uni o‘chiring. Har ikkala amaldan keyin `rowcount` yoki `lastrowid` ni chiqaring.

**4-topshiriq.** DB Browser’ning **Execute SQL** bo‘limida `DELETE FROM guruhlar WHERE guruh_id = 1` buyrug‘ini bajarib ko‘ring. Qanday xato chiqdi va nima uchun? So‘ng **Revert Changes** ni bosing.

---

# 5-bob. Amaliy mashg‘ulot: “Universitet” dasturi

## Bobning maqsadi

Ushbu bobda o‘rganilgan CRUD amallarini bitta kichik dasturga jamlaymiz. Dastur menyu orqali ishlaydi: talabalar ro‘yxatini ko‘rsatadi, yangi talaba qo‘shadi, baho qo‘yadi, bahoni o‘zgartiradi va talabani o‘chiradi. Har bir amaldan keyin natijani DB Browser’da tekshiramiz.

Bob yakunida talaba CRUD amallarini funksiyalarga ajrata olishi, menyuli dastur tuzishi va dastur ishini DB Browser yordamida tekshira olishi kerak.

## 5.1. Dastur tuzilishi

Dastur `universitet` papkasidagi `dastur.py` faylida bo‘ladi. Har bir amal alohida funksiya:

| Funksiya               | CRUD amali   | SQL buyrug‘i                                   |
| ---------------------- | ------------ | ---------------------------------------------- |
| `talabalar_royxati()`  | O‘qish       | `SELECT`                                       |
| `talaba_qoshish()`     | Qo‘shish     | `INSERT INTO talabalar`                        |
| `baho_qoyish()`        | Qo‘shish     | `INSERT INTO baholar`                          |
| `bahoni_ozgartirish()` | O‘zgartirish | `UPDATE baholar`                               |
| `talabani_ochirish()`  | O‘chirish    | `DELETE FROM baholar`, `DELETE FROM talabalar` |

Dastur ishga tushganda bazaga bir marta ulanadi, foydalanuvchi `0` ni tanlaguncha menyuni ko‘rsatib turadi va oxirida ulanishni yopadi.

## 5.2. Dastur kodi

**1-misol.** [**dastur.py**](http://dastur.py/)

```python
# dastur.py — "Universitet" dasturi: talabalar va baholar bilan ishlash
import sqlite3

ulanish = sqlite3.connect("universitet.db")
ulanish.execute("PRAGMA foreign_keys = ON")

def talabalar_royxati():
    sorov = "SELECT talaba_id, familiya, ism, guruh_id FROM talabalar"
    for talaba_id, familiya, ism, guruh_id in ulanish.execute(sorov):
        print(f"{talaba_id:>3}. {familiya} {ism} (guruh {guruh_id})")

def talaba_qoshish():
    familiya = input("Familiya: ")
    ism = input("Ism: ")
    guruh_id = int(input("Guruh ID (1, 2, 3): "))
    sorov = "INSERT INTO talabalar (familiya, ism, guruh_id) VALUES (?, ?, ?)"
    kursor = ulanish.execute(sorov, (familiya, ism, guruh_id))
    ulanish.commit()
    print("Talaba qo‘shildi, ID:", kursor.lastrowid)

def baho_qoyish():
    talaba_id = int(input("Talaba ID: "))
    fan_id = int(input("Fan ID: "))
    ball = int(input("Ball (0–100): "))
    sorov = "INSERT INTO baholar (talaba_id, fan_id, ball) VALUES (?, ?, ?)"
    ulanish.execute(sorov, (talaba_id, fan_id, ball))
    ulanish.commit()
    print("Baho saqlandi.")

def bahoni_ozgartirish():
    talaba_id = int(input("Talaba ID: "))
    fan_id = int(input("Fan ID: "))
    yangi_ball = int(input("Yangi ball: "))
    sorov = "UPDATE baholar SET ball = ? WHERE talaba_id = ? AND fan_id = ?"
    kursor = ulanish.execute(sorov, (yangi_ball, talaba_id, fan_id))
    ulanish.commit()
    print("O‘zgargan baholar soni:", kursor.rowcount)

def talabani_ochirish():
    talaba_id = int(input("O‘chiriladigan talaba ID: "))
    ulanish.execute("DELETE FROM baholar WHERE talaba_id = ?", (talaba_id,))
    kursor = ulanish.execute("DELETE FROM talabalar WHERE talaba_id = ?", (talaba_id,))
    ulanish.commit()
    print("O‘chirilgan talabalar soni:", kursor.rowcount)

amallar = {"1": talabalar_royxati, "2": talaba_qoshish, "3": baho_qoyish,
           "4": bahoni_ozgartirish, "5": talabani_ochirish}

while True:
    print("\n1-Ro‘yxat  2-Talaba qo‘shish  3-Baho qo‘yish")
    print("4-Bahoni o‘zgartirish  5-Talabani o‘chirish  0-Chiqish")
    tanlov = input("Tanlang: ")
    if tanlov == "0":
        break
    if tanlov in amallar:
        try:
            amallar[tanlov]()
        except (ValueError, sqlite3.IntegrityError) as xato:
            print("Xatolik:", xato)
    else:
        print("Bunday buyruq yo‘q.")

ulanish.close()
print("Dastur yakunlandi.")
```

Kod uzun ko‘rinsa ham, har bir funksiya oldingi boblardagi bitta misolning o‘zi. Yangi narsalar ikkita:

- **`amallar`** **lug‘ati** (6-mavzu) menyu raqamini funksiyaga bog‘laydi: `amallar["2"]()` yozuvi `talaba_qoshish()` funksiyasini chaqiradi. Bu uzun `if-elif` zanjiridan qisqaroq.
- **`try-except`** (9-mavzu) ikki xil xatoni ushlaydi: `ValueError` — son o‘rniga harf kiritilsa, `sqlite3.IntegrityError` — baza cheklovi buzilsa (masalan, ball 150 yoki mavjud bo‘lmagan guruh). Xato bo‘lsa ham dastur to‘xtamaydi.

## 5.3. Dasturni sinash

Dasturni ishga tushiring va quyidagi amallarni bajaring: yangi talaba qo‘shing, unga “Dasturlash asoslari” (`fan_id = 1`) fanidan baho qo‘ying, so‘ng bahoni o‘zgartiring. Bir marta ataylab xato ball kiriting.

**2-misol. Dastur bilan ishlash**

Natija:

```text
1-Ro‘yxat  2-Talaba qo‘shish  3-Baho qo‘yish
4-Bahoni o‘zgartirish  5-Talabani o‘chirish  0-Chiqish
Tanlang: 2
Familiya: Tursunov
Ism: Ilhom
Guruh ID (1, 2, 3): 1
Talaba qo‘shildi, ID: 13

1-Ro‘yxat  2-Talaba qo‘shish  3-Baho qo‘yish
4-Bahoni o‘zgartirish  5-Talabani o‘chirish  0-Chiqish
Tanlang: 3
Talaba ID: 13
Fan ID: 1
Ball (0–100): 150
Xatolik: CHECK constraint failed: ball BETWEEN 0 AND 100

1-Ro‘yxat  2-Talaba qo‘shish  3-Baho qo‘yish
4-Bahoni o‘zgartirish  5-Talabani o‘chirish  0-Chiqish
Tanlang: 3
Talaba ID: 13
Fan ID: 1
Ball (0–100): 80
Baho saqlandi.

1-Ro‘yxat  2-Talaba qo‘shish  3-Baho qo‘yish
4-Bahoni o‘zgartirish  5-Talabani o‘chirish  0-Chiqish
Tanlang: 4
Talaba ID: 13
Fan ID: 1
Yangi ball: 85
O‘zgargan baholar soni: 1

1-Ro‘yxat  2-Talaba qo‘shish  3-Baho qo‘yish
4-Bahoni o‘zgartirish  5-Talabani o‘chirish  0-Chiqish
Tanlang: 0
Dastur yakunlandi.
```

`150` ball kiritilganda `CHECK` cheklovi ishladi va dastur xato haqida xabar berib, ishini davom ettirdi.

**DB Browser’da:** `baholar` jadvalini oching (`F5`) va `talaba_id` ustunining **Filter** maydoniga `13` deb yozing. Faqat yangi talabaning bahosi qoladi: `fan_id = 1`, `ball = 85`. Bu yerda `INSERT` bilan qo‘shilgan 80 ball `UPDATE` bilan 85 ga o‘zgargan.

> 📷 RASM: 12_dastur_baholar — Dasturdan keyingi baholar jadvali

Endi dasturni qayta ishga tushirib, sinov uchun qo‘shilgan talabani o‘chiring va ro‘yxatni ko‘ring:

**3-misol. Talabani o‘chirish va ro‘yxatni ko‘rish**

Natija:

```text
1-Ro‘yxat  2-Talaba qo‘shish  3-Baho qo‘yish
4-Bahoni o‘zgartirish  5-Talabani o‘chirish  0-Chiqish
Tanlang: 5
O‘chiriladigan talaba ID: 13
O‘chirilgan talabalar soni: 1

1-Ro‘yxat  2-Talaba qo‘shish  3-Baho qo‘yish
4-Bahoni o‘zgartirish  5-Talabani o‘chirish  0-Chiqish
Tanlang: 1
  1. Karimov Aziz (guruh 1)
  2. Rahimova Madina (guruh 1)
  3. Toshmatov Jasur (guruh 1)
  4. Yusupova Dilnoza (guruh 1)
  5. Aliyev Sardor (guruh 2)
  6. Qodirova Nilufar (guruh 2)
  7. Ergashev Bobur (guruh 2)
  8. Nazarova Shahzoda (guruh 2)
  9. Saidov Otabek (guruh 3)
 10. Karimova Gulnora (guruh 3)
 11. Xolmatov Rustam (guruh 3)
 12. Abdullayeva Malika (guruh 3)

1-Ro‘yxat  2-Talaba qo‘shish  3-Baho qo‘yish
4-Bahoni o‘zgartirish  5-Talabani o‘chirish  0-Chiqish
Tanlang: 0
Dastur yakunlandi.
```

Tursunov va uning bahosi o‘chirildi, ro‘yxatda yana 12 ta talaba qoldi. Bu holat 13-mavzu uchun kerak.

## 5.4. Mustaqil topshiriqlar

**1-topshiriq.** Menyuga `6-Fanlar ro‘yxati` bandini qo‘shing: barcha fanlarning ID raqami, nomi va kreditini chiqarsin.

**2-topshiriq.** `7-Talaba baholari` bandini qo‘shing: talaba ID raqami kiritilganda uning barcha `fan_id` va `ball` qiymatlarini chiqarsin.

**3-topshiriq.** `talabani_ochirish()` funksiyasini o‘zgartiring: o‘chirishdan oldin talabaning familiyasini ko‘rsatib, “Rostdan o‘chirilsinmi? (ha/yo‘q)” deb so‘rasin.

**4-topshiriq.** `bahoni_ozgartirish()` da `rowcount` `0` bo‘lsa, “Bunday baho topilmadi” degan xabar chiqaring.

**5-topshiriq.** Dasturni ishga tushirib, har bir menyu bandini sinab ko‘ring. Har bir amaldan keyin DB Browser’da `F5` ni bosib, o‘zgarishni toping.

## Yakuniy nazorat savollari

1. CRUD amallari va ularga mos SQL buyruqlarini sanab bering.
2. Python’dan SQL buyrug‘ini yuborishning besh qadamini ayting.
3. Nima uchun qiymatlarni `?` orqali berish kerak?
4. `lastrowid` va `rowcount` farqi nimada?
5. Qaysi buyruqlardan keyin `commit()` kerak va nima uchun?
6. `UPDATE` va `DELETE` buyruqlarida `WHERE` ni unutish qanday oqibatga olib keladi?
7. `dastur.py` da `try-except` qanday xatolarni ushlaydi va nima uchun bu muhim?
8. Python dasturi bazani o‘zgartirgandan keyin DB Browser’da natijani ko‘rish uchun nima qilish kerak?
