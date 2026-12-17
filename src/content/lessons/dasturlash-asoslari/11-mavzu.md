---
title: "Ma’lumotlar bazasi va relyatsion model asoslari"
course: "dasturlash-asoslari"
kind: "mavzu"
number: 11
slug: "11-mavzu"
notionId: "42abf1d8-d31f-81cf-8df3-d787ad4e4418"
updated: "2026-12-02T13:47:00.000Z"
---

### Mundarija

1. Ma’lumotlar bazasi nima va u nima uchun kerak — fayl va ma’lumotlar bazasi farqi, MBBT, relyatsion model: jadval, satr, ustun, bizning “Universitet” loyihamiz.
2. SQLite va DB Browser for SQLite — SQLite nima, u qanday ishlaydi, DB Browser dasturi oynasi, loyiha papkasini tayyorlash.
3. Jadval yaratish: ustunlar, turlar va kalitlar — ma’lumot turlari, jadvalni DB Browser’da, SQL’da va Python’da yaratish, birlamchi kalit, cheklovlar.
4. Jadvallararo bog‘lanishlar — takrorlanish muammosi, tashqi kalit, “bir-ga-ko‘p”, “ko‘p-ga-ko‘p” va “bir-ga-bir” bog‘lanishlar, baza sxemasi.
5. Amaliy mashg‘ulot: “Universitet” bazasini yaratish — `jadvallar.py` fayli, bazani DB Browser’da tekshirish, ma’lumotni qo‘lda kiritish, yaxlitlikni sinash.

---

## 1-bob. Ma’lumotlar bazasi nima va u nima uchun kerak

### Bobning maqsadi

Oldingi mavzuda ma’lumotlarni matnli va CSV fayllarda saqlashni o‘rgandik. Ushbu bobda nima uchun tashkilotlar ma’lumotlarni oddiy fayllarda emas, balki ma’lumotlar bazasida saqlashi, ma’lumotlar bazasi va uni boshqaradigan dastur (MBBT) nima ekani hamda relyatsion modelning asosiy tushunchalari ko‘rib chiqiladi.

Bob yakunida talaba ma’lumotlar bazasi va MBBT ni farqlay olishi, jadval, satr va ustun tushunchalarini tushuntira olishi hamda butun mavzu davomida quriladigan “Universitet” loyihasining tuzilishini bilishi kerak.

### 1.1. Fayldan ma’lumotlar bazasiga

Tasavvur qiling, dekanat talabalar ro‘yxatini `talabalar.csv` faylida saqlaydi. Talabalar soni kam bo‘lganda bu qulay. Lekin ish ko‘paygach, quyidagi muammolar paydo bo‘ladi:

| Muammo                   | Universitetdagi misol                                                                          |
| ------------------------ | ---------------------------------------------------------------------------------------------- |
| Qidirish sekin           | Bitta talabani topish uchun butun faylni boshidan oxirigacha o‘qish kerak                      |
| Takrorlanish             | Guruh nomi va yo‘nalishi har bir talaba satrida qayta-qayta yoziladi                           |
| Xatolarga himoya yo‘q    | Baho ustuniga `150` yoki `besh` deb yozib qo‘yish mumkin, fayl bunga e’tiroz bildirmaydi       |
| Bir vaqtda ishlash qiyin | Dekanat va buxgalteriya bir vaqtda faylni o‘zgartirsa, kimningdir o‘zgarishi yo‘qolishi mumkin |

**1-misol. CSV fayldan talabani qidirish**

```python
import csv

with open("talabalar.csv", "w", encoding="utf-8", newline="") as f:
    yozuvchi = csv.writer(f)
    yozuvchi.writerow(["familiya", "ism", "guruh"])
    yozuvchi.writerow(["Karimov", "Aziz", "IQ-21"])
    yozuvchi.writerow(["Aliyev", "Sardor", "MN-21"])

with open("talabalar.csv", encoding="utf-8") as f:
    for satr in csv.DictReader(f):
        if satr["familiya"] == "Aliyev":
            print("Topildi:", satr["ism"], satr["guruh"])
```

Natija:

```text
Topildi: Sardor MN-21
```

Dastur to‘g‘ri ishladi, lekin talabani topish uchun faylni satrma-satr o‘qib chiqdi. 10 000 talabali faylda ham xuddi shunday bo‘ladi. Bundan tashqari, `guruh` ustuniga istalgan matnni yozish mumkin: fayl uning to‘g‘riligini tekshirmaydi.

**Muhim:** ma’lumotlar bazasi bu muammolarni hal qiladi: ma’lumotni tez topadi, takrorlanishni kamaytiradi, noto‘g‘ri qiymatlarni qabul qilmaydi va bir vaqtda ko‘p foydalanuvchiga xizmat qiladi.

### 1.2. Ma’lumotlar bazasi va MBBT

**Ma’lumotlar bazasi** — o‘zaro bog‘liq ma’lumotlarning tartibli to‘plami. Masalan, universitetning talabalari, guruhlari, fanlari va baholari.

**MBBT** (ma’lumotlar bazasini boshqarish tizimi) — ma’lumotlar bazasini yaratish, unga ma’lumot yozish, o‘qish va himoya qilish uchun dastur. Foydalanuvchi bazadagi faylga to‘g‘ridan-to‘g‘ri tegmaydi, balki MBBT ga so‘rov yuboradi.

Hayotiy o‘xshatish: ma’lumotlar bazasi — kutubxonadagi kitoblar, MBBT esa kutubxonachi. Siz javonlarni o‘zingiz titkilamaysiz, kutubxonachiga “Python bo‘yicha kitob bering” deysiz va u kerakli kitobni tez topib beradi.

MBBT bilan **SQL** (Structured Query Language — tuzilmali so‘rovlar tili) orqali gaplashiladi. SQL buyruqlari ingliz tiliga yaqin:

```sql
SELECT familiya, ism FROM talabalar WHERE guruh_id = 1;
```

Bu buyruq “talabalar jadvalidan 1-guruhdagi talabalarning familiyasi va ismini ber” degan ma’noni bildiradi. SQL buyruqlarini 12- va 13-mavzularda batafsil o‘rganamiz.

Mashhur MBBT lar: **SQLite**, **PostgreSQL**, **MySQL**, **Microsoft SQL Server**, **Oracle**. Biz SQLite bilan ishlaymiz, chunki u Python bilan birga keladi va hech qanday sozlashni talab qilmaydi.

### 1.3. Relyatsion model: jadval, satr, ustun

Eng keng tarqalgan ma’lumotlar bazalari **relyatsion** ma’lumotlar bazalaridir. Ularda ma’lumotlar **jadvallarda** saqlanadi. Jadval Excel varag‘iga o‘xshaydi:

| talaba_id | familiya  | ism    | tugilgan_yil |
| --------- | --------- | ------ | ------------ |
| 1         | Karimov   | Aziz   | 2005         |
| 2         | Rahimova  | Madina | 2006         |
| 3         | Toshmatov | Jasur  | 2005         |

| Atama                  | Ma’nosi                                 | Jadvaldagi misol           |
| ---------------------- | --------------------------------------- | -------------------------- |
| Jadval (table)         | Bir turdagi obyektlar haqidagi ma’lumot | `talabalar`                |
| Satr (row, yozuv)      | Bitta obyekt haqidagi ma’lumot          | Karimov Aziz haqidagi satr |
| Ustun (column, maydon) | Obyektning bitta xususiyati             | `familiya`                 |
| Katak (qiymat)         | Satr va ustun kesishmasi                | `Rahimova`                 |

Excel varag‘idan farqli ravishda, relyatsion jadvalda qat’iy qoidalar bor:

- har bir ustunning nomi va turi oldindan belgilanadi (masalan, `tugilgan_yil` — butun son);
- bitta katakda bitta qiymat saqlanadi;
- har bir satrni boshqalaridan ajratib turadigan noyob qiymat bo‘ladi (`talaba_id`).

**2-misol. Jadvalni Python’dagi ro‘yxat sifatida tasavvur qilish**

```python
talabalar = [
    (1, "Karimov", "Aziz", 2005),
    (2, "Rahimova", "Madina", 2006),
    (3, "Toshmatov", "Jasur", 2005),
]

print("ID | Familiya  | Ism    | Yil")
for talaba_id, familiya, ism, yil in talabalar:
    print(f"{talaba_id:<2} | {familiya:<9} | {ism:<6} | {yil}")
```

Natija:

```text
ID | Familiya  | Ism    | Yil
1  | Karimov   | Aziz   | 2005
2  | Rahimova  | Madina | 2006
3  | Toshmatov | Jasur  | 2005
```

Har bir kortej (tuple) — bitta satr, kortejdagi har bir element — bitta ustun qiymati. Ma’lumotlar bazasidagi jadval ham xuddi shunday ko‘rinadi, faqat u xotirada emas, diskdagi faylda saqlanadi va dastur yopilgandan keyin ham yo‘qolmaydi.

### 1.4. Bizning loyiha: “Universitet”

11-, 12- va 13-mavzular davomida bitta kichik loyiha — **“Universitet”** ma’lumotlar bazasi va uning bilan ishlaydigan dasturni quramiz. Loyihada to‘rtta jadval bo‘ladi:

| Jadval      | Nimani saqlaydi              | Ustunlar                                                              |
| ----------- | ---------------------------- | --------------------------------------------------------------------- |
| `guruhlar`  | Akademik guruhlar            | `guruh_id`, `nomi`, `yonalish`                                        |
| `talabalar` | Talabalar                    | `talaba_id`, `familiya`, `ism`, `tugilgan_yil`, `telefon`, `guruh_id` |
| `fanlar`    | O‘qitiladigan fanlar         | `fan_id`, `nomi`, `kredit`                                            |
| `baholar`   | Talabaning fandan olgan bali | `baho_id`, `talaba_id`, `fan_id`, `ball`                              |

Loyiha bitta papkada saqlanadi. Baza fayli ham shu papka ichida turadi, shuning uchun loyihani boshqa kompyuterga ko‘chirish uchun papkani nusxalash kifoya:

```text
universitet/
├── universitet.db     ← ma’lumotlar bazasi fayli
├── jadvallar.py       ← 11-mavzu: jadvallarni yaratadi
├── namuna_malumotlar.py   ← 12-mavzu: boshlang‘ich ma’lumotlar
├── dastur.py          ← 12-mavzu: talaba va baholar bilan ishlash dasturi
└── hisobotlar.py      ← 13-mavzu: hisobotlar
```

Har bir mavzuda loyiha bir qadam o‘sadi: 11-mavzuda jadvallarni yaratamiz, 12-mavzuda ma’lumot qo‘shish, o‘qish, o‘zgartirish va o‘chirishni o‘rganamiz, 13-mavzuda esa ma’lumotlardan hisobotlar olamiz. Har bir qadamni ikki tomondan ko‘ramiz: Python kodida va **DB Browser for SQLite** dasturida.

### Bob bo‘yicha xulosa

Ma’lumotlarni oddiy fayllarda saqlash kichik vazifalar uchun yetarli, lekin ma’lumot ko‘paygach qidirish, takrorlanish va xatolar muammosi paydo bo‘ladi. Ma’lumotlar bazasi bu muammolarni hal qiladi, MBBT esa baza bilan ishlash uchun dasturdir. Relyatsion bazada ma’lumotlar jadvallarda saqlanadi: jadval satr va ustunlardan iborat. Mavzu davomida “Universitet” bazasini quramiz.

### Nazorat savollari

1. Ma’lumotlarni CSV faylda saqlashning qanday kamchiliklari bor?
2. Ma’lumotlar bazasi va MBBT o‘rtasidagi farq nimada?
3. SQL nima va u nima uchun kerak?
4. Jadval, satr va ustun tushunchalarini universitet misolida tushuntiring.
5. “Universitet” loyihasida qaysi jadvallar bor va ularning har biri nimani saqlaydi?

### Amaliy topshiriqlar

**1-topshiriq.** O‘z guruhingizdagi 5 ta talaba haqida `familiya`, `ism`, `tugilgan_yil` ustunlaridan iborat jadvalni daftarga chizing.

**2-topshiriq.** 2-misoldagi ro‘yxatga yana ikkita talaba qo‘shing va dasturni ishga tushiring.

**3-topshiriq.** 1-misoldagi CSV faylga `telefon` ustunini qo‘shing. Bitta talabaning telefonini noto‘g‘ri (masalan, `abc`) yozing va fayl buni qabul qilishini tekshiring.

**4-topshiriq.** Universitetda yana qanday ma’lumotlar saqlanishi mumkin (o‘qituvchilar, auditoriyalar va hokazo)? Ulardan biri uchun jadval ustunlarini o‘ylab toping.

---

## 2-bob. SQLite va DB Browser for SQLite

### Bobning maqsadi

Ushbu bobda biz ishlatadigan MBBT — SQLite bilan va ma’lumotlar bazasini ko‘z bilan ko‘rish imkonini beradigan DB Browser for SQLite dasturi bilan tanishamiz. Shuningdek, SQLite ichki tomondan qanday ishlashini soddalashtirilgan holda ko‘rib chiqamiz va loyiha papkasini tayyorlaymiz.

Bob yakunida talaba SQLite ning asosiy xususiyatlarini aytib bera olishi, DB Browser dasturining asosiy bo‘limlarini bilishi va Python yordamida birinchi baza faylini yarata olishi kerak.

### 2.1. SQLite nima

**SQLite** — kichik, tez va ishonchli MBBT. Uning asosiy xususiyatlari:

- **Serversiz.** PostgreSQL yoki MySQL alohida dastur (server) sifatida ishlaydi va uni o‘rnatish, sozlash kerak. SQLite esa sizning dasturingiz ichida ishlaydi.
- **Bitta fayl.** Butun ma’lumotlar bazasi (barcha jadvallar va ma’lumotlar) bitta `.db` faylda saqlanadi. Uni nusxalash, pochta orqali yuborish mumkin.
- **Python bilan birga keladi.** `sqlite3` moduli Python’ning standart kutubxonasida bor, alohida o‘rnatish shart emas.
- **Keng tarqalgan.** SQLite har bir smartfonda, brauzerda va ko‘plab dasturlarda ishlatiladi.

**Eslatma:** SQLite kichik va o‘rta hajmdagi loyihalar uchun juda qulay. Minglab foydalanuvchi bir vaqtda yozadigan katta tizimlarda (masalan, bank) odatda server MBBT lar ishlatiladi.

### 2.2. SQLite qanday ishlaydi

Dastur SQLite ga SQL buyrug‘ini yuboradi. SQLite buyruqni bir necha bosqichda bajaradi va natijani qaytaradi:

```text
  Python dasturi
       │   "SELECT ... FROM talabalar"
       ▼
┌────────────────────────────┐
│  SQLite kutubxonasi        │
│  1. Tahlil qiluvchi        │  ← buyruq to‘g‘ri yozilganini tekshiradi
│  2. Rejalashtiruvchi       │  ← ma’lumotni qanday tez topishni hal qiladi
│  3. Bajaruvchi             │  ← buyruqni bajaradi
│  4. Saqlash qatlami        │  ← diskdagi fayldan o‘qiydi va yozadi
└────────────────────────────┘
       │
       ▼
  universitet.db (diskdagi fayl)
```

| Qism             | Vazifasi                                                          | O‘xshatish                                    |
| ---------------- | ----------------------------------------------------------------- | --------------------------------------------- |
| Tahlil qiluvchi  | SQL buyrug‘ining yozilishini tekshiradi, xato bo‘lsa xabar beradi | Kutubxonachi so‘rovingizni tinglab, tushunadi |
| Rejalashtiruvchi | Ma’lumotni topishning eng tez yo‘lini tanlaydi                    | Qaysi javondan qidirishni o‘ylaydi            |
| Bajaruvchi       | Buyruqni amalda bajaradi                                          | Kitobni olib keladi                           |
| Saqlash qatlami  | Ma’lumotni faylga yozadi va o‘qiydi                               | Javonlar va kitoblar                          |

Bu ichki ishlarni bilish shart emas: biz faqat SQL buyrug‘ini yuboramiz va natijani olamiz. Lekin xato xabarlari aynan shu qismlardan kelishini bilish foydali.

### 2.3. DB Browser for SQLite dasturi

**DB Browser for SQLite** — SQLite bazalari bilan ishlash uchun bepul dastur. U bazadagi jadvallarni Excel kabi ko‘rsatadi, shuning uchun Python kodi bazada nimani o‘zgartirganini ko‘z bilan ko‘rish mumkin.

O‘rnatish: [sqlitebrowser.org](https://sqlitebrowser.org/dl/) saytidan operatsion tizimingizga mos versiyani yuklab oling va o‘rnating.

Dastur ochilganda quyidagi oyna ko‘rinadi:

> 📷 RASM: 11_bosh_oyna — DB Browser for SQLite bosh oynasi

Yuqoridagi tugmalar:

| Tugma              | Vazifasi                                          |
| ------------------ | ------------------------------------------------- |
| **New Database**   | Yangi baza fayli yaratish                         |
| **Open Database**  | Mavjud baza faylini ochish                        |
| **Write Changes**  | Qilingan o‘zgarishlarni faylga saqlash (`Ctrl+S`) |
| **Revert Changes** | Saqlanmagan o‘zgarishlarni bekor qilish           |

Oynaning asosiy qismida to‘rtta bo‘lim (tab) bor:

| Bo‘lim                 | Nima ko‘rinadi                         | Qachon kerak                                     |
| ---------------------- | -------------------------------------- | ------------------------------------------------ |
| **Database Structure** | Jadvallar va ularning ustunlari        | Jadval to‘g‘ri yaratilganini tekshirish          |
| **Browse Data**        | Jadvaldagi ma’lumotlar                 | Ma’lumot qo‘shilgan yoki o‘zgarganini ko‘rish    |
| **Edit Pragmas**       | Baza sozlamalari                       | Masalan, tashqi kalitlar yoqilganini ko‘rish     |
| **Execute SQL**        | SQL buyruqlarini yozib bajarish oynasi | Python’ga yozishdan oldin so‘rovni sinab ko‘rish |

**Diqqat:** DB Browser’da biror o‘zgarish qilsangiz, uni **Write Changes** tugmasi bilan saqlang. Saqlanmagan o‘zgarish bo‘lsa, baza band (qulflangan) bo‘ladi va Python dasturi unga yoza olmaydi.

### 2.4. Loyiha papkasini tayyorlash

Kompyuteringizda ikkita papka yarating:

- `mashq` — 3- va 4-boblardagi mashqlar uchun;
- `universitet` — asosiy loyiha uchun (5-bobdan boshlab).

Python fayllarini shu papkalar ichida yarating va ishga tushiring. VS Code yoki PyCharm’da papkani **File → Open Folder** orqali oching: shunda dastur ishga tushganda baza fayli aynan shu papkada paydo bo‘ladi.

**1-misol. SQLite versiyasini tekshirish**

```python
import sqlite3

print("SQLite versiyasi:", sqlite3.sqlite_version)
```

Natija:

```text
SQLite versiyasi: 3.53.1
```

Xatosiz ishlasa, `sqlite3` moduli tayyor. Versiya raqami sizda boshqacha bo‘lishi mumkin.

**2-misol. Birinchi baza faylini yaratish**

```python
import sqlite3
import os

ulanish = sqlite3.connect("mashq.db")
ulanish.close()

print("Fayl bormi?", os.path.exists("mashq.db"))
```

Natija:

```text
Fayl bormi? True
```

`sqlite3.connect("mashq.db")` buyrug‘i baza fayliga **ulanadi**. Agar fayl bo‘lmasa, uni yaratadi. `close()` ulanishni yopadi. Endi `mashq` papkasida `mashq.db` fayli paydo bo‘ldi. Hozircha u bo‘sh: ichida birorta ham jadval yo‘q.

**DB Browser’da:** **Open Database** tugmasini bosing va `mashq/mashq.db` faylini tanlang. **Database Structure** bo‘limida `Tables (0)` yozuvi ko‘rinadi, ya’ni jadvallar hali yo‘q.

**Diqqat:** agar baza fayli kutilmagan joyda (masalan, foydalanuvchi papkasida) paydo bo‘lsa, demak dastur boshqa papkadan ishga tushirilgan. Muharrirda loyiha papkasini ochib, qayta ishga tushiring.

### Bob bo‘yicha xulosa

SQLite — serversiz ishlaydigan, butun bazani bitta faylda saqlaydigan MBBT. Python’da u bilan `sqlite3` moduli orqali ishlanadi. SQLite buyruqni tahlil qiladi, rejalashtiradi, bajaradi va faylga yozadi. DB Browser for SQLite dasturi bazani ko‘z bilan ko‘rish imkonini beradi: tuzilma, ma’lumotlar, sozlamalar va SQL oynasi. `sqlite3.connect()` baza fayliga ulanadi va fayl bo‘lmasa, uni yaratadi.

### Nazorat savollari

1. SQLite ning server MBBT lardan asosiy farqi nimada?
2. SQLite bazasi qanday saqlanadi?
3. SQLite SQL buyrug‘ini qanday bosqichlarda bajaradi?
4. DB Browser’ning to‘rtta asosiy bo‘limini va ularning vazifasini ayting.
5. `sqlite3.connect()` funksiyasi fayl mavjud bo‘lmasa nima qiladi?

### Amaliy topshiriqlar

**1-topshiriq.** DB Browser for SQLite dasturini o‘rnating va oching.

**2-topshiriq.** `mashq` va `universitet` papkalarini yarating, `mashq` papkasini muharrirda oching.

**3-topshiriq.** 2-misolni ishga tushiring va `mashq.db` faylini DB Browser’da oching.

**4-topshiriq.** `sqlite3.connect("sinov.db")` yordamida yana bitta baza yarating, fayl hajmini tekshiring (bo‘sh baza 0 bayt bo‘ladi) va faylni o‘chiring.

---

## 3-bob. Jadval yaratish: ustunlar, turlar va kalitlar

### Bobning maqsadi

Ushbu bobda ma’lumotlar bazasida jadval yaratishni uch xil usulda o‘rganamiz: DB Browser’da qo‘lda, SQL buyrug‘i bilan va Python kodi bilan. Shuningdek, SQLite ma’lumot turlari, birlamchi kalit va jadvalni noto‘g‘ri ma’lumotlardan himoya qiladigan cheklovlar ko‘rib chiqiladi.

Bob yakunida talaba jadval uchun ustunlar va ularning turlarini tanlay olishi, `CREATE TABLE` buyrug‘ini yoza olishi, birlamchi kalit va `NOT NULL`, `UNIQUE`, `CHECK`, `DEFAULT` cheklovlarini qo‘llay olishi kerak.

### 3.1. SQLite ma’lumot turlari

Har bir ustun uchun unda qanday ma’lumot saqlanishi belgilanadi. SQLite da asosiy turlar to‘rtta:

| Tur       | Nimani saqlaydi | Python’dagi mosligi | Universitetdagi misol               |
| --------- | --------------- | ------------------- | ----------------------------------- |
| `INTEGER` | Butun son       | `int`               | `talaba_id`, `tugilgan_yil`, `ball` |
| `REAL`    | Kasr son        | `float`             | o‘rtacha baho `4.5`, stipendiya     |
| `TEXT`    | Matn            | `str`               | `familiya`, `telefon`, guruh nomi   |
| `NULL`    | Qiymat yo‘q     | `None`              | telefoni noma’lum talaba            |

**Eslatma:** telefon raqami son bo‘lib ko‘rinsa ham, uni `TEXT` sifatida saqlash to‘g‘ri, chunki u bilan hisob-kitob qilinmaydi va `+998` kabi belgilar bor. Sana ham SQLite da odatda `TEXT` ko‘rinishida (`2026-09-01`) saqlanadi.

### 3.2. Jadvalni DB Browser’da qo‘lda yaratish

Avval `guruhlar` jadvalini hech qanday kod yozmasdan yaratamiz.

1. DB Browser’da `mashq/mashq.db` faylini oching.
2. **Database Structure** bo‘limida **Create Table** tugmasini bosing.
3. **Table** maydoniga jadval nomini yozing: `guruhlar`.
4. **Add** tugmasi bilan uchta ustun qo‘shing va ularni quyidagicha to‘ldiring:

| Name       | Type    | Belgilanadigan katakchalar                       |
| ---------- | ------- | ------------------------------------------------ |
| `guruh_id` | INTEGER | **PK** (birlamchi kalit)                         |
| `nomi`     | TEXT    | **NN** (bo‘sh bo‘lmasin), **U** (takrorlanmasin) |
| `yonalish` | TEXT    | **NN**                                           |

> 📷 RASM: 11_jadval_yaratish — Jadval yaratish oynasi

Oynaning pastki qismida DB Browser siz uchun avtomatik yozgan SQL buyrug‘i ko‘rinadi. **OK** tugmasini bosing, so‘ng **Write Changes** bilan saqlang. **Database Structure** bo‘limida `guruhlar` jadvali paydo bo‘ladi.

Katakchalarning ma’nosi:

| Katakcha    | To‘liq nomi   | Ma’nosi                                            |
| ----------- | ------------- | -------------------------------------------------- |
| **PK**      | Primary Key   | Birlamchi kalit (3.5-bo‘lim)                       |
| **AI**      | Autoincrement | Raqamni har doim oshirib berish (bizga shart emas) |
| **NN**      | Not Null      | Qiymat bo‘sh bo‘lishi mumkin emas                  |
| **U**       | Unique        | Qiymat takrorlanmasligi kerak                      |
| **Default** | —             | Qiymat berilmasa, qo‘yiladigan standart qiymat     |
| **Check**   | —             | Qiymat uchun shart                                 |

### 3.3. Jadvalni SQL buyrug‘i bilan yaratish

Jadvalni qo‘lda yaratish o‘rniga SQL buyrug‘ini yozish mumkin. Jadval yaratish buyrug‘i — `CREATE TABLE`:

```sql
CREATE TABLE jadval_nomi (
    ustun1  TURI  cheklovlar,
    ustun2  TURI  cheklovlar,
    ...
);
```

DB Browser’ning **Execute SQL** bo‘limini oching va `fanlar` jadvalini yaratadigan buyruqni yozing:

```sql
CREATE TABLE fanlar (
    fan_id  INTEGER PRIMARY KEY,
    nomi    TEXT NOT NULL UNIQUE,
    kredit  INTEGER NOT NULL DEFAULT 4
);
```

Buyruqni bajarish uchun ▶ tugmasini yoki `Ctrl+Enter` ni bosing. Pastki oynada `Execution finished without errors` yozuvi chiqadi. So‘ng **Write Changes** ni bosing.

> 📷 RASM: 11_execute_sql_create — Execute SQL bo‘limida jadval yaratish

**Eslatma:** SQL buyruqlari katta-kichik harfni farqlamaydi: `create table` ham ishlaydi. Lekin SQL kalit so‘zlarini katta harflarda yozish odat tusiga kirgan, shunda ular jadval va ustun nomlaridan ajralib turadi.

### 3.4. Jadvalni Python kodi bilan yaratish

Endi xuddi shu ishni Python’da qilamiz. Python’dan SQL buyrug‘ini yuborish uchun to‘rt qadam kerak:

| Qadam | Kod                                     | Ma’nosi                                                         |
| ----- | --------------------------------------- | --------------------------------------------------------------- |
| 1     | `ulanish = sqlite3.connect("mashq.db")` | Bazaga ulanish                                                  |
| 2     | `ulanish.execute("SQL buyruq")`         | Buyruqni bajarish                                               |
| 3     | `ulanish.commit()`                      | O‘zgarishlarni saqlash (DB Browser’dagi **Write Changes** kabi) |
| 4     | `ulanish.close()`                       | Ulanishni yopish                                                |

Bu qadamlar 12-mavzuda batafsil o‘rganiladi. Hozircha shu shablon yetarli.

**1-misol. Python’da jadval yaratish**

```python
import sqlite3

ulanish = sqlite3.connect("mashq.db")
ulanish.execute("""
    CREATE TABLE IF NOT EXISTS guruhlar (
        guruh_id  INTEGER PRIMARY KEY,
        nomi      TEXT NOT NULL UNIQUE,
        yonalish  TEXT NOT NULL
    )
""")
ulanish.close()
print("Buyruq bajarildi.")
```

Natija:

```text
Buyruq bajarildi.
```

`guruhlar` jadvali 3.2-bo‘limda allaqachon qo‘lda yaratilgan edi. `IF NOT EXISTS` (“agar mavjud bo‘lmasa”) so‘zlari tufayli SQLite xato bermadi va jadvalga tegmadi. Bu so‘zlarsiz `table guruhlar already exists` (jadval allaqachon mavjud) xatosi chiqardi.

**Amaliy tavsiya:** jadval yaratadigan dasturlarda doim `CREATE TABLE IF NOT EXISTS` yozing. Shunda dasturni necha marta ishga tushirsangiz ham xato chiqmaydi.

### 3.5. Birlamchi kalit

**Birlamchi kalit** (primary key) — jadvaldagi har bir satrni boshqalaridan ajratib turadigan ustun. U ikki qoidaga bo‘ysunadi:

- qiymati **takrorlanmaydi**;
- qiymati **bo‘sh bo‘lmaydi**.

Hayotdagi misollar: talabaning ID-kartasi raqami, pasport seriyasi va raqami, JShShIR. Familiya birlamchi kalit bo‘la olmaydi, chunki bir guruhda ikkita Karimov bo‘lishi mumkin.

Quyidagi misollarda jadvalga satr qo‘shish uchun `INSERT INTO` buyrug‘idan foydalanamiz. U 12-mavzuda batafsil o‘rganiladi; hozircha uning vazifasi jadvalga bitta satr qo‘shish ekanini bilish yetarli.

**2-misol. Birlamchi kalit takrorlanishiga yo‘l qo‘ymaydi**

```python
import sqlite3

ulanish = sqlite3.connect("mashq.db")
ulanish.execute("INSERT INTO guruhlar VALUES (1, 'IQ-21', 'Iqtisodiyot')")
ulanish.commit()
print("1-guruh qo‘shildi.")

try:
    ulanish.execute("INSERT INTO guruhlar VALUES (1, 'MN-21', 'Menejment')")
except sqlite3.IntegrityError as xato:
    print("Rad etildi:", xato)

ulanish.close()
```

Natija:

```text
1-guruh qo‘shildi.
Rad etildi: UNIQUE constraint failed: guruhlar.guruh_id
```

Ikkinchi guruhning `guruh_id` qiymati ham `1` bo‘lgani uchun SQLite uni qabul qilmadi va `sqlite3.IntegrityError` (yaxlitlik xatosi) istisnosini chiqardi. 9-mavzuda o‘rganilgan `try-except` bu istisnoni ushlab oldi.

**Eslatma:** misolni ikkinchi marta ishga tushirsangiz, birinchi `INSERT` ham rad etiladi, chunki 1-guruh bazada allaqachon bor. Bu birlamchi kalit ishlayotganini bildiradi.

**3-misol. Birlamchi kalit avtomatik to‘ldiriladi**

```python
import sqlite3

ulanish = sqlite3.connect("mashq.db")
ulanish.execute("INSERT INTO guruhlar (nomi, yonalish) VALUES ('MN-21', 'Menejment')")
ulanish.execute("INSERT INTO guruhlar (nomi, yonalish) VALUES ('YU-21', 'Yurisprudensiya')")
ulanish.commit()

for satr in ulanish.execute("SELECT * FROM guruhlar"):
    print(satr)
ulanish.close()
```

Natija:

```text
(1, 'IQ-21', 'Iqtisodiyot')
(2, 'MN-21', 'Menejment')
(3, 'YU-21', 'Yurisprudensiya')
```

Bu safar `guruh_id` qiymatini yozmadik. `INTEGER PRIMARY KEY` ustuni bo‘sh qoldirilsa, SQLite unga eng katta mavjud qiymatdan bitta ko‘p sonni avtomatik qo‘yadi. Shuning uchun amalda birlamchi kalitni odatda qo‘lda yozmaymiz.

**DB Browser’da:** **Browse Data** bo‘limini oching va **Table** ro‘yxatidan `guruhlar` ni tanlang. Uchta guruh ko‘rinadi. Agar DB Browser oldindan ochiq bo‘lsa, yangi satrlarni ko‘rish uchun 🔄 (Refresh) tugmasini yoki `F5` ni bosing.

> 📷 RASM: 11_guruhlar_browse — Browse Data bo‘limidagi guruhlar jadvali

### 3.6. Cheklovlar: NOT NULL, UNIQUE, CHECK, DEFAULT

**Cheklov** (constraint) — ustunga qo‘yiladigan qoida. Qoidani buzadigan ma’lumotni SQLite qabul qilmaydi. Shu tariqa baza noto‘g‘ri ma’lumotlardan himoyalanadi.

| Cheklov          | Ma’nosi                                     | Misol                                |
| ---------------- | ------------------------------------------- | ------------------------------------ |
| `NOT NULL`       | Qiymat bo‘sh bo‘lmasin                      | Guruhning nomi albatta bo‘lsin       |
| `UNIQUE`         | Qiymat takrorlanmasin                       | Ikkita `IQ-21` guruhi bo‘lmasin      |
| `CHECK (shart)`  | Qiymat shartga mos bo‘lsin                  | Ball 0 dan 100 gacha bo‘lsin         |
| `DEFAULT qiymat` | Qiymat berilmasa, standart qiymat qo‘yilsin | Fan krediti ko‘rsatilmasa, 4 bo‘lsin |

**4-misol. NOT NULL va UNIQUE cheklovlari**

```python
import sqlite3

ulanish = sqlite3.connect("mashq.db")

try:
    ulanish.execute("INSERT INTO guruhlar (nomi) VALUES ('BH-21')")
except sqlite3.IntegrityError as xato:
    print("1-urinish:", xato)

try:
    ulanish.execute("INSERT INTO guruhlar (nomi, yonalish) VALUES ('IQ-21', 'Iqtisodiyot')")
except sqlite3.IntegrityError as xato:
    print("2-urinish:", xato)

ulanish.close()
```

Natija:

```text
1-urinish: NOT NULL constraint failed: guruhlar.yonalish
2-urinish: UNIQUE constraint failed: guruhlar.nomi
```

Birinchi urinishda `yonalish` ko‘rsatilmadi, `NOT NULL` cheklovi buni taqiqladi. Ikkinchi urinishda `IQ-21` nomli guruh allaqachon bor edi, `UNIQUE` cheklovi takrorlanishga yo‘l qo‘ymadi.

**5-misol. DEFAULT va CHECK cheklovlari**

```python
import sqlite3

ulanish = sqlite3.connect("mashq.db")
ulanish.execute("INSERT INTO fanlar (nomi) VALUES ('Huquq asoslari')")
ulanish.commit()
print(ulanish.execute("SELECT * FROM fanlar").fetchall())

ulanish.execute("""CREATE TABLE IF NOT EXISTS sinov (
    ball INTEGER CHECK (ball BETWEEN 0 AND 100))""")
try:
    ulanish.execute("INSERT INTO sinov VALUES (150)")
except sqlite3.IntegrityError as xato:
    print("Rad etildi:", xato)
ulanish.close()
```

Natija:

```text
[(1, 'Huquq asoslari', 4)]
Rad etildi: CHECK constraint failed: ball BETWEEN 0 AND 100
```

`fanlar` jadvaliga faqat fan nomi berildi, `kredit` ustuniga esa `DEFAULT 4` tufayli avtomatik `4` qo‘yildi. `sinov` jadvalida `ball` uchun `0` dan `100` gacha degan shart bor, shuning uchun `150` qabul qilinmadi.

**Muhim:** cheklovlar xatolarni dastur darajasida emas, baza darajasida ushlaydi. Ma’lumot qaysi dasturdan (Python, DB Browser yoki boshqa) kelmasin, qoida baribir ishlaydi.

### Bob bo‘yicha xulosa

SQLite da asosiy ma’lumot turlari: `INTEGER`, `REAL`, `TEXT` va `NULL`. Jadvalni DB Browser’da qo‘lda, **Execute SQL** bo‘limida `CREATE TABLE` buyrug‘i bilan yoki Python kodi bilan yaratish mumkin; uchala usul ham bir xil natija beradi. Birlamchi kalit har bir satrni noyob qiladi va `INTEGER PRIMARY KEY` avtomatik to‘ldiriladi. `NOT NULL`, `UNIQUE`, `CHECK`, `DEFAULT` cheklovlari bazani noto‘g‘ri ma’lumotlardan himoya qiladi, qoida buzilganda `sqlite3.IntegrityError` chiqadi.

### Nazorat savollari

1. SQLite ning asosiy ma’lumot turlarini va ularning Python’dagi mosligini ayting.
2. Nima uchun telefon raqamini `TEXT` turida saqlash ma’qul?
3. Birlamchi kalit qanday ikki qoidaga bo‘ysunadi? Universitetdan misol keltiring.
4. `CREATE TABLE IF NOT EXISTS` oddiy `CREATE TABLE` dan nimasi bilan farq qiladi?
5. `NOT NULL`, `UNIQUE`, `CHECK` va `DEFAULT` cheklovlarining har biriga misol keltiring.

### Amaliy topshiriqlar

**1-topshiriq.** DB Browser’da `mashq.db` ichida `oqituvchilar` jadvalini qo‘lda yarating: `oqituvchi_id` (PK), `familiya` (NN), `kafedra` (NN).

**2-topshiriq.** Xuddi shunday `auditoriyalar` jadvalini **Execute SQL** bo‘limida `CREATE TABLE` buyrug‘i bilan yarating: `xona_id`, `raqami` (takrorlanmas), `sigimi` (0 dan katta).

**3-topshiriq.** Python’da `kitoblar` jadvalini yarating: `kitob_id`, `nomi`, `muallif`, `yili`. Natijani DB Browser’da tekshiring.

**4-topshiriq.** 2-topshiriqdagi `auditoriyalar` jadvaliga sig‘imi `-5` bo‘lgan xonani qo‘shib ko‘ring va qanday xato chiqishini yozib oling.

---

## 4-bob. Jadvallararo bog‘lanishlar

### Bobning maqsadi

Haqiqiy ma’lumotlar bazasi bitta jadvaldan iborat bo‘lmaydi: talabalar guruhlarga, baholar talabalar va fanlarga tegishli. Ushbu bobda ma’lumotlarni nima uchun bir nechta jadvalga bo‘lish kerakligi, jadvallar tashqi kalit orqali qanday bog‘lanishi va bog‘lanish turlari ko‘rib chiqiladi.

Bob yakunida talaba takrorlanish muammosini tushuntira olishi, tashqi kalitni yarata olishi, “bir-ga-ko‘p”, “ko‘p-ga-ko‘p” va “bir-ga-bir” bog‘lanishlarni universitet misolida ajrata olishi kerak.

### 4.1. Nima uchun bitta jadval yetmaydi

Faraz qilaylik, barcha ma’lumotni bitta jadvalga yozdik:

| familiya  | ism    | guruh | yonalish    |
| --------- | ------ | ----- | ----------- |
| Karimov   | Aziz   | IQ-21 | Iqtisodiyot |
| Rahimova  | Madina | IQ-21 | Iqtisodiyot |
| Toshmatov | Jasur  | IQ-21 | Iqtisodiot  |
| Aliyev    | Sardor | MN-21 | Menejment   |

Bu jadvalda uchta muammo bor:

- **Takrorlanish.** “IQ-21, Iqtisodiyot” har bir talaba uchun qayta yozilgan. 30 talabali guruhda 30 marta.
- **Xatolar.** Uchinchi satrda “Iqtisodiot” deb xato yozilgan. Endi bitta yo‘nalish ikki xil nomda saqlanmoqda.
- **O‘zgartirish qiyin.** Yo‘nalish nomi o‘zgarsa, uni 30 ta satrda tuzatish kerak. Bittasi esdan chiqsa, ma’lumot chalkashadi.

**1-misol. Takrorlanish muammosi**

```python
talabalar = [
    ("Karimov", "IQ-21", "Iqtisodiyot"),
    ("Rahimova", "IQ-21", "Iqtisodiyot"),
    ("Toshmatov", "IQ-21", "Iqtisodiot"),
]

yonalishlar = set()
for familiya, guruh, yonalish in talabalar:
    yonalishlar.add(yonalish)

print("IQ-21 guruhining yo‘nalishlari:", yonalishlar)
```

Natija:

```text
IQ-21 guruhining yo‘nalishlari: {'Iqtisodiyot', 'Iqtisodiot'}
```

Bitta guruhning ikkita “yo‘nalishi” chiqdi. Bu bitta xato yozuv sababli sodir bo‘ldi.

**Yechim:** guruh haqidagi ma’lumotni alohida `guruhlar` jadvaliga chiqaramiz va har bir guruhni **bir marta** yozamiz. Talaba satrida esa faqat guruhning raqami (`guruh_id`) qoladi:

| guruh_id | nomi  | yonalish    |
| -------- | ----- | ----------- |
| 1        | IQ-21 | Iqtisodiyot |
| 2        | MN-21 | Menejment   |

| talaba_id | familiya  | ism    | guruh_id |
| --------- | --------- | ------ | -------- |
| 1         | Karimov   | Aziz   | 1        |
| 2         | Rahimova  | Madina | 1        |
| 3         | Toshmatov | Jasur  | 1        |
| 4         | Aliyev    | Sardor | 2        |

Endi yo‘nalish nomi bitta joyda saqlanadi va uni bitta joyda o‘zgartirish kifoya. Ma’lumotlarni shu tarzda takrorlanmaydigan qilib jadvallarga bo‘lish **normallashtirish** deyiladi. Uning asosiy qoidalari oddiy:

- bitta katakda bitta qiymat;
- har bir ma’lumot faqat bir joyda saqlanadi;
- har bir jadval faqat bitta narsa haqida (talabalar, guruhlar, fanlar).

### 4.2. Tashqi kalit

`talabalar` jadvalidagi `guruh_id` ustuni `guruhlar` jadvalidagi satrga ishora qiladi. Boshqa jadvalning birlamchi kalitiga ishora qiluvchi ustun **tashqi kalit** (foreign key) deyiladi.

SQL’da tashqi kalit `REFERENCES` so‘zi bilan yoziladi:

```sql
guruh_id INTEGER NOT NULL REFERENCES guruhlar(guruh_id)
```

Bu “`guruh_id` qiymati `guruhlar` jadvalining `guruh_id` ustunida mavjud bo‘lishi shart” degan ma’noni bildiradi. Shunday qilib, mavjud bo‘lmagan guruhga talaba yozib bo‘lmaydi.

**Diqqat:** SQLite da tashqi kalit tekshiruvi Python’dan ulanganda standart holatda **o‘chiq** bo‘ladi. Uni har bir ulanishda quyidagi buyruq bilan yoqish kerak:

```python
ulanish.execute("PRAGMA foreign_keys = ON")
```

DB Browser esa bu tekshiruvni avtomatik yoqadi: **Edit Pragmas** bo‘limida **Foreign Keys** katakchasi belgilangan bo‘ladi.

**2-misol. Tashqi kalit mavjud bo‘lmagan guruhni rad etadi**

```python
import sqlite3

ulanish = sqlite3.connect("mashq.db")
ulanish.execute("PRAGMA foreign_keys = ON")
ulanish.execute("""CREATE TABLE IF NOT EXISTS talabalar (
    talaba_id INTEGER PRIMARY KEY,
    familiya  TEXT NOT NULL,
    guruh_id  INTEGER NOT NULL REFERENCES guruhlar(guruh_id))""")

ulanish.execute("INSERT INTO talabalar (familiya, guruh_id) VALUES ('Karimov', 1)")
print("Karimov 1-guruhga qo‘shildi.")
try:
    ulanish.execute("INSERT INTO talabalar (familiya, guruh_id) VALUES ('Aliyev', 9)")
except sqlite3.IntegrityError as xato:
    print("Rad etildi:", xato)
ulanish.commit()
ulanish.close()
```

Natija:

```text
Karimov 1-guruhga qo‘shildi.
Rad etildi: FOREIGN KEY constraint failed
```

1-guruh `guruhlar` jadvalida bor, shuning uchun Karimov qo‘shildi. 9-guruh esa yo‘q, shuning uchun SQLite `FOREIGN KEY constraint failed` (tashqi kalit sharti buzildi) xatosini berdi.

**3-misol. PRAGMA yoqilmasa nima bo‘ladi**

```python
import sqlite3

ulanish = sqlite3.connect("mashq.db")
# PRAGMA foreign_keys = ON yozilmadi
ulanish.execute("INSERT INTO talabalar (familiya, guruh_id) VALUES ('Aliyev', 9)")
print(ulanish.execute("SELECT * FROM talabalar").fetchall())
ulanish.rollback()
ulanish.close()
```

Natija:

```text
[(1, 'Karimov', 1), (2, 'Aliyev', 9)]
```

Tekshiruv o‘chiq bo‘lgani uchun mavjud bo‘lmagan 9-guruhdagi talaba qabul qilindi. Bu xato ma’lumot. `rollback()` buyrug‘i saqlanmagan o‘zgarishni bekor qildi, shuning uchun Aliyev bazaga yozilmadi.

**Amaliy tavsiya:** bazaga ulangandan keyin birinchi qatorda doim `PRAGMA foreign_keys = ON` ni yozing.

### 4.3. “Bir-ga-ko‘p” bog‘lanish

Bitta guruhda ko‘p talaba o‘qiydi, lekin har bir talaba faqat bitta guruhda. Bunday bog‘lanish **“bir-ga-ko‘p”** (1:N) deyiladi.

```text
guruhlar (1) ──────< talabalar (ko‘p)
  IQ-21  ───┬── Karimov
            ├── Rahimova
            └── Toshmatov
```

“Bir-ga-ko‘p” bog‘lanish doim shunday quriladi: **“ko‘p” tomondagi jadvalga** (`talabalar`) “bir” tomondagi jadvalning kalitiga ishora qiluvchi tashqi kalit (`guruh_id`) qo‘shiladi.

Boshqa misollar: bitta fakultetda ko‘p guruh; bitta o‘qituvchi ko‘p fan o‘qitadi; bitta mijozning ko‘p buyurtmasi.

Tashqi kalit faqat qo‘shishda emas, o‘chirishda ham himoya qiladi: talabasi bor guruhni o‘chirib bo‘lmaydi.

**4-misol. Talabasi bor guruhni o‘chirib bo‘lmaydi**

```python
import sqlite3

ulanish = sqlite3.connect("mashq.db")
ulanish.execute("PRAGMA foreign_keys = ON")

try:
    ulanish.execute("DELETE FROM guruhlar WHERE guruh_id = 1")
except sqlite3.IntegrityError as xato:
    print("O‘chirilmadi:", xato)

ulanish.close()
```

Natija:

```text
O‘chirilmadi: FOREIGN KEY constraint failed
```

1-guruhda Karimov o‘qiydi. Agar guruh o‘chirilsa, Karimov mavjud bo‘lmagan guruhga “osilib” qolardi. SQLite bunga yo‘l qo‘ymadi.

### 4.4. “Ko‘p-ga-ko‘p” bog‘lanish va oraliq jadval

Bitta talaba ko‘p fandan o‘qiydi, bitta fanni esa ko‘p talaba o‘qiydi. Bu **“ko‘p-ga-ko‘p”** (N:M) bog‘lanish.

Bunday bog‘lanishni ikki jadval bilan ifodalab bo‘lmaydi: `talabalar` jadvaliga bitta `fan_id` ustuni yetmaydi, o‘nta ustun qo‘shish esa noto‘g‘ri. Yechim — uchinchi, **oraliq jadval**. Bizda bu `baholar` jadvali: unda har bir satr “qaysi talaba qaysi fandan qancha ball oldi” degan ma’lumotni saqlaydi.

```text
talabalar (1) ──< baholar >── (1) fanlar

talaba_id  fan_id  ball
    1        1      92    ← Karimov, Dasturlash asoslari
    1        2      85    ← Karimov, Iqtisodiyot nazariyasi
    2        1      74    ← Rahimova, Dasturlash asoslari
```

`baholar` jadvalida ikkita tashqi kalit bor: `talaba_id` va `fan_id`. Bitta talaba bitta fandan ikki marta baho olmasligi uchun bu juftlikka `UNIQUE (talaba_id, fan_id)` cheklovi qo‘yiladi.

**5-misol. Oraliq jadval va takroriy baho**

```python
import sqlite3

ulanish = sqlite3.connect("mashq.db")
ulanish.execute("PRAGMA foreign_keys = ON")
ulanish.execute("""CREATE TABLE IF NOT EXISTS baholar (
    talaba_id INTEGER NOT NULL REFERENCES talabalar(talaba_id),
    fan_id    INTEGER NOT NULL REFERENCES fanlar(fan_id),
    ball      INTEGER CHECK (ball BETWEEN 0 AND 100),
    UNIQUE (talaba_id, fan_id))""")

ulanish.execute("INSERT INTO baholar VALUES (1, 1, 92)")
print("Baho qo‘yildi.")
try:
    ulanish.execute("INSERT INTO baholar VALUES (1, 1, 70)")
except sqlite3.IntegrityError as xato:
    print("Rad etildi:", xato)
ulanish.commit()
ulanish.close()
```

Natija:

```text
Baho qo‘yildi.
Rad etildi: UNIQUE constraint failed: baholar.talaba_id, baholar.fan_id
```

1-talaba 1-fandan bir marta baho oldi. Ikkinchi marta xuddi shu juftlik uchun baho qo‘yishga urinish `UNIQUE` cheklovi tufayli rad etildi. Bahoni o‘zgartirish kerak bo‘lsa, yangi satr qo‘shilmaydi, balki mavjud satr yangilanadi (12-mavzu).

### 4.5. “Bir-ga-bir” bog‘lanish

Agar bir jadvaldagi har bir satrga ikkinchi jadvalda ko‘pi bilan bitta satr mos kelsa, bu **“bir-ga-bir”** (1:1) bog‘lanish. Masalan, har bir talabaning bitta pasporti bor, har bir pasport bitta talabaga tegishli. Pasport ma’lumotlari maxfiy bo‘lgani uchun ular alohida jadvalda saqlanishi mumkin. Bunday jadvalda tashqi kalit ustuniga `UNIQUE` qo‘yiladi, shunda bitta talabaga ikkita pasport yozib bo‘lmaydi.

Amalda “bir-ga-bir” bog‘lanish kam uchraydi, shuning uchun loyihamizda u yo‘q.

| Bog‘lanish         | Misol              | Qanday quriladi             |
| ------------------ | ------------------ | --------------------------- |
| Bir-ga-bir (1:1)   | Talaba — pasport   | Tashqi kalit + `UNIQUE`     |
| Bir-ga-ko‘p (1:N)  | Guruh — talabalar  | “Ko‘p” tomonda tashqi kalit |
| Ko‘p-ga-ko‘p (N:M) | Talabalar — fanlar | Oraliq jadval (`baholar`)   |

### 4.6. “Universitet” bazasining sxemasi

Barcha jadvallar va ularning bog‘lanishlarini bitta rasmda ko‘rsatish **baza sxemasi** deyiladi. Bizning loyihamiz sxemasi:

```text
┌──────────────┐       ┌────────────────┐       ┌──────────────┐       ┌────────────┐
│  guruhlar    │       │  talabalar     │       │  baholar     │       │  fanlar    │
├──────────────┤       ├────────────────┤       ├──────────────┤       ├────────────┤
│ PK guruh_id  │──┐    │ PK talaba_id   │──┐    │ PK baho_id   │    ┌──│ PK fan_id  │
│    nomi      │  │    │    familiya    │  │    │ FK talaba_id │<───┘  │    nomi    │
│    yonalish  │  │    │    ism         │  └───>│ FK fan_id    │<──────│    kredit  │
└──────────────┘  │    │    tugilgan_yil│       │    ball      │       └────────────┘
                  │    │    telefon     │       └──────────────┘
                  └───>│ FK guruh_id    │
                       └────────────────┘
```

Sxemani “o‘qish”: bitta guruhda ko‘p talaba (1:N); bitta talabaning ko‘p bahosi (1:N); bitta fandan ko‘p baho (1:N); natijada talabalar va fanlar `baholar` orqali “ko‘p-ga-ko‘p” bog‘langan.

### Bob bo‘yicha xulosa

Barcha ma’lumotni bitta jadvalda saqlash takrorlanish va xatolarga olib keladi, shuning uchun ma’lumotlar mavzular bo‘yicha alohida jadvallarga bo‘linadi (normallashtirish). Jadvallar tashqi kalit orqali bog‘lanadi; Python’da uning tekshiruvi `PRAGMA foreign_keys = ON` bilan yoqiladi. “Bir-ga-ko‘p” bog‘lanishda tashqi kalit “ko‘p” tomonda turadi, “ko‘p-ga-ko‘p” bog‘lanish oraliq jadval orqali, “bir-ga-bir” esa tashqi kalit va `UNIQUE` orqali quriladi.

### Nazorat savollari

1. Barcha ma’lumotni bitta jadvalda saqlashning qanday kamchiliklari bor?
2. Normallashtirishning uchta oddiy qoidasini ayting.
3. Tashqi kalit nima va u qanday xatolarning oldini oladi?
4. Nima uchun Python’da `PRAGMA foreign_keys = ON` buyrug‘ini yozish kerak?
5. “Bir-ga-ko‘p” va “ko‘p-ga-ko‘p” bog‘lanishlarga universitetdan misol keltiring. Ular qanday quriladi?

### Amaliy topshiriqlar

**1-topshiriq.** Quyidagi jadvaldagi takrorlanishni toping va uni ikkita jadvalga bo‘ling: `(familiya, fakultet, dekan)` — `(Karimov, Iqtisodiyot, Usmonov)`, `(Aliyev, Iqtisodiyot, Usmonov)`, `(Saidov, Huquq, Rasulova)`.

**2-topshiriq.** `mashq.db` da `oqituvchilar` va `fanlar` jadvallarini bog‘lang: har bir fanni bitta o‘qituvchi o‘qitsin (1:N). Qaysi jadvalga tashqi kalit qo‘shiladi?

**3-topshiriq.** 2-misolda mavjud bo‘lmagan guruhga talaba qo‘shishga urinib ko‘ring, avval `PRAGMA` bilan, so‘ng `PRAGMA` siz. Natijalarni solishtiring.

**4-topshiriq.** Kutubxona uchun sxema chizing: `kitoblar`, `oquvchilar` va kim qaysi kitobni olganini saqlaydigan oraliq jadval.

---

## 5-bob. Amaliy mashg‘ulot: “Universitet” bazasini yaratish

### Bobning maqsadi

Ushbu bobda oldingi boblarda o‘rganilganlarni jamlab, “Universitet” loyihasining ma’lumotlar bazasini yaratamiz. Jadvallarni Python fayli yaratadi, natijani DB Browser’da tekshiramiz, birinchi ma’lumotlarni qo‘lda kiritamiz va cheklovlar ishlayotganini sinaymiz. Shu bobda yaratilgan `universitet.db` fayli 12- va 13-mavzularda ishlatiladi.

Bob yakunida talaba loyiha bazasini mustaqil yarata olishi, uni DB Browser’da tekshira olishi va jadvallar orasidagi bog‘lanishlar qanday ishlashini amalda ko‘rsata olishi kerak.

### 5.1. Jadvallarni yaratuvchi fayl

`universitet` papkasida `jadvallar.py` faylini yarating va quyidagi kodni yozing. Bu yerda `execute()` o‘rniga `executescript()` ishlatilgan: u bir nechta SQL buyrug‘ini bittada bajaradi.

**1-misol.** **jadvallar.py**

```python
# jadvallar.py — "Universitet" bazasining jadvallarini yaratadi
import sqlite3

ulanish = sqlite3.connect("universitet.db")

ulanish.executescript("""
CREATE TABLE IF NOT EXISTS guruhlar (
    guruh_id  INTEGER PRIMARY KEY,
    nomi      TEXT NOT NULL UNIQUE,
    yonalish  TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS talabalar (
    talaba_id    INTEGER PRIMARY KEY,
    familiya     TEXT NOT NULL,
    ism          TEXT NOT NULL,
    tugilgan_yil INTEGER,
    telefon      TEXT,
    guruh_id     INTEGER NOT NULL REFERENCES guruhlar(guruh_id)
);

CREATE TABLE IF NOT EXISTS fanlar (
    fan_id  INTEGER PRIMARY KEY,
    nomi    TEXT NOT NULL UNIQUE,
    kredit  INTEGER NOT NULL DEFAULT 4
);

CREATE TABLE IF NOT EXISTS baholar (
    baho_id    INTEGER PRIMARY KEY,
    talaba_id  INTEGER NOT NULL REFERENCES talabalar(talaba_id),
    fan_id     INTEGER NOT NULL REFERENCES fanlar(fan_id),
    ball       INTEGER NOT NULL CHECK (ball BETWEEN 0 AND 100),
    UNIQUE (talaba_id, fan_id)
);
""")

ulanish.close()
print("Jadvallar tayyor: guruhlar, talabalar, fanlar, baholar")
```

Natija:

```text
Jadvallar tayyor: guruhlar, talabalar, fanlar, baholar
```

Kodning har bir qismi oldingi boblardan tanish:

| Jadval      | Nimaga e’tibor bering                                                        |
| ----------- | ---------------------------------------------------------------------------- |
| `guruhlar`  | Guruh nomi takrorlanmaydi (`UNIQUE`)                                         |
| `talabalar` | `tugilgan_yil` va `telefon` bo‘sh bo‘lishi mumkin; `guruh_id` — tashqi kalit |
| `fanlar`    | Kredit ko‘rsatilmasa, `4` bo‘ladi (`DEFAULT`)                                |
| `baholar`   | Oraliq jadval: ikkita tashqi kalit, ball `0–100`, juftlik takrorlanmaydi     |

Faylni yana bir marta ishga tushiring: `IF NOT EXISTS` tufayli xato chiqmaydi va jadvallar o‘zgarmaydi.

### 5.2. Bazani DB Browser’da tekshirish

DB Browser’da **Open Database** orqali `universitet/universitet.db` faylini oching. **Database Structure** bo‘limida to‘rtta jadval ko‘rinadi. Jadval nomi yonidagi ▸ belgisini bossangiz, uning ustunlari va turlari ochiladi.

> 📷 RASM: 11_universitet_tuzilma — universitet.db tuzilmasi

**Schema** ustunida har bir jadvalning `CREATE TABLE` buyrug‘i ko‘rinadi: bu `jadvallar.py` fayliga yozgan buyrug‘imizning o‘zi.

Endi **Edit Pragmas** bo‘limini oching. **Foreign Keys** katakchasi belgilangan bo‘lishi kerak: demak, DB Browser tashqi kalitlarni tekshiradi.

> 📷 RASM: 11_edit_pragmas — Edit Pragmas bo‘limi

Python kodi bilan ham bazadagi jadvallar ro‘yxatini olish mumkin. SQLite jadvallar haqidagi ma’lumotni `sqlite_master` nomli maxsus jadvalda saqlaydi.

**2-misol. Bazadagi jadvallar ro‘yxati**

```python
import sqlite3

ulanish = sqlite3.connect("universitet.db")
sorov = "SELECT name FROM sqlite_master WHERE type = 'table'"

for (nomi,) in ulanish.execute(sorov):
    print("Jadval:", nomi)

ulanish.close()
```

Natija:

```text
Jadval: guruhlar
Jadval: talabalar
Jadval: fanlar
Jadval: baholar
```

### 5.3. Ma’lumotni qo‘lda kiritish

Kod bilan ma’lumot qo‘shishni 12-mavzuda o‘rganamiz. Hozir esa `guruhlar` jadvaliga uchta guruhni DB Browser’da qo‘lda kiritamiz:

1. **Browse Data** bo‘limini oching, **Table** ro‘yxatidan `guruhlar` ni tanlang.
2. **Insert a new record** (yangi yozuv) tugmasini bosing. Jadvalda yangi satr paydo bo‘ladi, `guruh_id` avtomatik to‘ldiriladi.
3. Katakni ikki marta bosib, `nomi` va `yonalish` qiymatlarini yozing.
4. Uchta guruhni kiriting va **Write Changes** (`Ctrl+S`) tugmasini bosing.

| guruh_id | nomi  | yonalish        |
| -------- | ----- | --------------- |
| 1        | IQ-21 | Iqtisodiyot     |
| 2        | MN-21 | Menejment       |
| 3        | YU-21 | Yurisprudensiya |

> 📷 RASM: 11_guruhlar_qolda — Qo‘lda kiritilgan guruhlar

**Muhim:** guruhlarni aynan jadvaldagidek kiriting. 12-mavzuda talabalar shu guruh raqamlari (`1`, `2`, `3`) bo‘yicha qo‘shiladi.

Qo‘lda kiritilgan ma’lumotni Python ham ko‘radi, chunki ikkalasi bitta faylga murojaat qiladi.

**3-misol. Qo‘lda kiritilgan guruhlarni Python’da o‘qish**

```python
import sqlite3

ulanish = sqlite3.connect("universitet.db")

for guruh in ulanish.execute("SELECT * FROM guruhlar"):
    print(guruh)

ulanish.close()
```

Natija:

```text
(1, 'IQ-21', 'Iqtisodiyot')
(2, 'MN-21', 'Menejment')
(3, 'YU-21', 'Yurisprudensiya')
```

Bu so‘rovni 12-mavzuda batafsil o‘rganamiz. Asosiysi: DB Browser’da qilingan va saqlangan o‘zgarish Python dasturida darhol ko‘rinadi.

### 5.4. Yaxlitlikni sinash

Cheklovlar haqiqatan ishlayotganini DB Browser’ning **Execute SQL** bo‘limida tekshiramiz. Mavjud bo‘lmagan 9-guruhga talaba qo‘shishga urinib ko‘ring:

```sql
INSERT INTO talabalar (familiya, ism, guruh_id) VALUES ('Saidov', 'Otabek', 9);
```

> 📷 RASM: 11_fk_xato — Tashqi kalit xatosi

Pastki oynada `FOREIGN KEY constraint failed` xabari chiqadi: baza mavjud bo‘lmagan guruhga talaba yozishga yo‘l qo‘ymadi. Xuddi shunday tekshiruvlarni o‘zingiz ham bajarib ko‘ring:

| Urinish                                            | Kutilgan natija                 |
| -------------------------------------------------- | ------------------------------- |
| `IQ-21` nomli ikkinchi guruhni qo‘shish            | `UNIQUE constraint failed`      |
| Yo‘nalishi ko‘rsatilmagan guruh qo‘shish           | `NOT NULL constraint failed`    |
| Ball `120` bo‘lgan baho qo‘shish                   | `CHECK constraint failed`       |
| Talabasi bor guruhni o‘chirish (12-mavzudan keyin) | `FOREIGN KEY constraint failed` |

**Diqqat:** sinovlardan keyin **Write Changes** emas, **Revert Changes** tugmasini bosing yoki DB Browser’ni yopayotganda o‘zgarishlarni saqlamang. Aks holda baza band bo‘lib qolishi mumkin.

### 5.5. Mustaqil topshiriqlar

**1-topshiriq.** `fanlar` jadvaliga DB Browser’da qo‘lda ikkita fan qo‘shing: biriga kredit yozing, ikkinchisiga yozmang. Ikkinchi fanning krediti nechaga teng bo‘ldi?

**2-topshiriq.** `jadvallar.py` fayliga `oqituvchilar` jadvalini qo‘shing (`oqituvchi_id`, `familiya`, `ism`, `kafedra`). Faylni qayta ishga tushiring va DB Browser’da yangi jadvalni toping.

**3-topshiriq.** `fanlar` jadvaliga har bir fanni qaysi o‘qituvchi o‘qitishini ko‘rsatuvchi tashqi kalit qo‘shish uchun `CREATE TABLE` buyrug‘ini qanday o‘zgartirish kerak? Yozib ko‘ring (yangi `mashq` bazasida).

**4-topshiriq.** 5.4-bo‘limdagi jadvaldagi barcha urinishlarni **Execute SQL** bo‘limida bajarib, xato xabarlarini yozib oling.

**5-topshiriq.** `universitet` papkasini nusxalab, boshqa joyga qo‘ying va nusxadagi `universitet.db` ni DB Browser’da oching. Ma’lumotlar saqlanib qolganini tekshiring.

### Yakuniy nazorat savollari

1. Ma’lumotlar bazasi oddiy CSV fayldan nimasi bilan afzal?
2. SQLite bazasi qayerda saqlanadi va uni boshqa kompyuterga qanday ko‘chirish mumkin?
3. DB Browser’ning qaysi bo‘limida jadval tuzilmasini, qaysi birida ma’lumotlarni ko‘rish mumkin?
4. `INTEGER PRIMARY KEY` ustuniga qiymat berilmasa nima bo‘ladi?
5. `guruhlar` va `talabalar` jadvallari qanday bog‘langan? Bog‘lanish turi qanday?
6. Nima uchun `baholar` jadvali kerak? Undagi `UNIQUE (talaba_id, fan_id)` nimani ta’minlaydi?
7. DB Browser’da o‘zgarish qilgandan keyin nima uchun **Write Changes** ni bosish kerak?
