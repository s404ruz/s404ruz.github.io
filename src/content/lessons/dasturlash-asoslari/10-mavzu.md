---
title: "Pythonda fayllar bilan ishlash"
course: "dasturlash-asoslari"
kind: "mavzu"
number: 10
slug: "10-mavzu"
notionId: "416bf1d8-d31f-813f-8575-cf78ab1256a9"
updated: "2026-11-23T05:05:00.000Z"
---

### Mundarija

1. Fayllar va fayl tizimi bilan ishlash asoslari — fayl va katalog tushunchalari, mutlaq va nisbiy yo‘l, Python’da fayllar bilan ishlash vositalari, fayl turlari, kodlash va UTF-8.
2. Fayllarni ochish, yopish va ishlash rejimlari — `open()`, `r`, `w`, `a`, `x` rejimlari, matnli va ikkilik rejimlar, `close()` va `with` kontekst menejeri.
3. Matnli fayllardan ma’lumot o‘qish — `read()`, `readline()`, `readlines()`, satrma-satr o‘qish, fayl ko‘rsatkichi, `tell()` va `seek()`, katta fayllarni samarali o‘qish.
4. Matnli fayllarga ma’lumot yozish va oqimlarni boshqarish — `write()` va `writelines()`, ma’lumot qo‘shish, buferlash va `flush()`, `try-except`, ma’lumotlarni formatlash.
5. Python yordamida fayl tizimini boshqarish — `pathlib` va `Path`, mavjudlikni tekshirish, katalog yaratish, nusxalash, ko‘chirish, nomini o‘zgartirish va o‘chirish, `os` va `shutil`.
6. CSV formatidagi jadvalli ma’lumotlar bilan ishlash — CSV tuzilishi, `csv.reader()`, `csv.writer()`, `DictReader` va `DictWriter`, ro‘yxat va lug‘atlarda saqlash, filtrlash va hisoblash.
7. Fayllar bilan ishlash bo‘yicha kompleks amaliy mashg‘ulot — matnli va CSV fayllar bilan amaliy topshiriqlar, talabalar natijalarini tahlil qilish loyihasi, ma’lumotlar yaxlitligini tekshirish, mustaqil topshiriqlar va yakuniy nazorat savollari.

---

## 1-bob. Fayllar va fayl tizimi bilan ishlash asoslari

### Bobning maqsadi

Ushbu bobda fayl va katalog tushunchalari, fayl tizimining vazifasi, fayl yo‘llarining turlari hamda Python dasturida fayl manzilini ifodalash usullari o‘rganiladi. Shuningdek, matnli ma’lumotlarni saqlashda belgilar kodlashi, xususan UTF-8 kodlashining ahamiyati ko‘rib chiqiladi.

Bob yakunida talaba fayl va katalogni farqlay olishi, mutlaq va nisbiy yo‘llarni tushuntirishi, Python’da `pathlib` moduli yordamida fayl yo‘llarini yaratishi va tekshirishi kerak.

### 1.1. Fayl va katalog tushunchalari

**Fayl** — kompyuter xotirasida nom bilan saqlanadigan ma’lumotlar majmuasidir. Faylda matn, sonlar, rasm, audio, video yoki dastur kodi kabi turli ma’lumotlar bo‘lishi mumkin. Fayl odatda nom va kengaytmaga ega bo‘ladi. Masalan, `hisobot.txt`, `talabalar.csv` yoki `dastur.py`.

**Katalog** (papka) — fayllar va boshqa kataloglarni tartibli saqlash uchun ishlatiladigan fayl tizimi obyektidir. Kataloglar ma’lumotlarni mavzu, loyiha yoki vazifaga qarab guruhlash imkonini beradi.

Masalan, quyidagi tuzilmani ko‘rib chiqamiz:

```text
 loyiha/
 ├── main.py
 ├── data/
 │   ├── talabalar.txt
 │   └── baholar.csv
 └── natijalar/
     └── hisobot.txt
```

Bu tuzilmada:

- `loyiha` — asosiy katalog;
- `main.py` — Python dastur fayli;
- `data` — kirish ma’lumotlari saqlanadigan katalog;
- `talabalar.txt` — matnli fayl;
- `baholar.csv` — jadval ko‘rinishidagi ma’lumotlar fayli;
- `natijalar` — dastur hosil qilgan natijalar saqlanadigan katalog.

Fayl tizimi fayl va kataloglarni nomlash, joylashtirish, topish, o‘qish va o‘zgartirish kabi amallarni boshqaradi. Python dasturi fayllar bilan ishlaganda operatsion tizim taqdim etadigan fayl tizimi imkoniyatlaridan foydalanadi.

**Muhim:** fayl kengaytmasi fayl tarkibi haqida ma’lumot beradi, lekin uning mazmunini doimo kafolatlamaydi. Masalan, `.csv` kengaytmali fayl odatda vergul yoki boshqa ajratgichlar bilan bo‘lingan jadval ma’lumotlarini saqlaydi. Biroq kengaytmani o‘zgartirish fayl ichidagi ma’lumot formatini avtomatik o‘zgartirmaydi.

### 1.2. Fayl yo‘llari: mutlaq va nisbiy yo‘l

Dastur kerakli fayl bilan ishlashi uchun uning joylashuvini bilishi kerak. Fayl yoki katalogning joylashuvini ko‘rsatuvchi manzil **yo‘l** (path) deb ataladi.

Yo‘llar ikki asosiy turga bo‘linadi.

**Mutlaq yo‘l (absolute path)** — fayl tizimidagi aniq boshlang‘ich nuqtadan boshlab fayl yoki kataloggacha bo‘lgan to‘liq manzil.

Windows tizimida misol:

```text
C:\Users\Student\Documents\loyiha\data\talabalar.txt
```

Linux yoki macOS tizimida misol:

```text
/home/student/loyiha/data/talabalar.txt
```

**Nisbiy yo‘l (relative path)** — dastur ishlayotgan joriy ishchi katalogga nisbatan ko‘rsatiladigan manzil.

Masalan, joriy katalog `loyiha` bo‘lsa, `data/talabalar.txt` nisbiy yo‘li `loyiha` ichidagi `data` katalogida joylashgan faylni anglatadi.

Nisbiy yo‘llarda:

- `.` — joriy katalogni;
- `..` — joriy katalogning yuqori darajadagi katalogini bildiradi.

Masalan:

```text
data/talabalar.txt
../umumiy/royxat.txt
./natijalar/hisobot.txt
```

Mutlaq yo‘l faylning joylashuvini aniq ko‘rsatadi, ammo u boshqa kompyuterda yoki boshqa foydalanuvchi hisobida mavjud bo‘lmasligi mumkin. Nisbiy yo‘l loyiha ichida ko‘chma va qulay tuzilma yaratishga yordam beradi. Lekin nisbiy yo‘lning qaysi manzilga bog‘lanishi joriy ishchi katalogga bog‘liq.

### 1.3. Python’da fayl yo‘llari bilan ishlash

Pythonda fayl yo‘llarini ifodalash uchun `pathlib` modulidan foydalanish tavsiya etiladi. Ushbu modul yo‘llarni oddiy satrlar sifatida emas, balki maxsus `Path` obyektlari orqali boshqarish imkonini beradi.

**1-misol. Joriy ishchi katalogni aniqlash**

```python
from pathlib import Path

joriy_katalog = Path.cwd()

print("Joriy ishchi katalog:")
print(joriy_katalog)
```

Natija (kompyuterga qarab farq qiladi):

```text
Joriy ishchi katalog:
/home/student/python_loyiha
```

`Path.cwd()` dastur bajarilayotgan joriy ishchi katalogni qaytaradi. Bu manzil Python faylining joylashgan katalogi bilan har doim ham bir xil bo‘lavermaydi.

**2-misol. Nisbiy yo‘l yaratish**

```python
from pathlib import Path

fayl_yoli = Path("data") / "talabalar.txt"

print(fayl_yoli)
print("Fayl nomi:", fayl_yoli.name)
print("Kengaytma:", fayl_yoli.suffix)
print("Asosiy nom:", fayl_yoli.stem)
```

Natija:

```text
data/talabalar.txt
Fayl nomi: talabalar.txt
Kengaytma: .txt
Asosiy nom: talabalar
```

Bu misolda `/` operatori ikki yo‘l qismini birlashtirish uchun ishlatilgan. `pathlib` kerakli operatsion tizimga mos yo‘l ko‘rinishini o‘zi shakllantiradi. Shu sababli yo‘l qismlarini qo‘lda `/` yoki `\\` belgisi bilan birlashtirishdan ko‘ra `Path` obyektlaridan foydalanish qulayroq.

**3-misol. Mutlaq yo‘lni olish**

```python
from pathlib import Path

fayl_yoli = Path("data") / "talabalar.txt"

print("Nisbiy yo‘l:", fayl_yoli)
print("Mutlaq yo‘l:", fayl_yoli.resolve())
```

Natija (joriy katalogga bog‘liq):

```text
Nisbiy yo‘l: data/talabalar.txt
Mutlaq yo‘l: /home/student/python_loyiha/data/talabalar.txt
```

`resolve()` yo‘lni mutlaq ko‘rinishga keltiradi. Fayl mavjudligini majburiy talab qilmaydigan odatiy holatda u mavjud bo‘lmagan oxirgi yo‘l qismlarini ham ifodalashi mumkin.

**Eslatma:** Windows yo‘llarini oddiy satrda yozishda teskari qiya chiziq `\\` ayrim maxsus belgilar bilan birikib ketishi mumkin. Shu sababli `pathlib` dan foydalanish yoki xom satr yozuvi (`r"C:\Users\Student\file.txt"`) qulay hisoblanadi.

### 1.4. Fayl va katalog mavjudligini tekshirish

Fayl bilan amaliy ish boshlashdan oldin uning mavjudligini va obyekt turi to‘g‘riligini tekshirish foydali. `Path` obyektida buning uchun bir nechta metod mavjud:

- `exists()` — ko‘rsatilgan yo‘l mavjudligini tekshiradi;
- `is_file()` — yo‘l oddiy faylga tegishli ekanini tekshiradi;
- `is_dir()` — yo‘l katalogga tegishli ekanini tekshiradi.

**4-misol. Fayl va katalogni tekshirish**

```python
from pathlib import Path

fayl = Path("data/talabalar.txt")
katalog = Path("data")

if fayl.exists():
    print("Fayl yoki yo‘l mavjud.")

if fayl.is_file():
    print("Bu oddiy fayl.")
else:
    print("Fayl topilmadi yoki u oddiy fayl emas.")

if katalog.is_dir():
    print("Katalog mavjud.")
else:
    print("Katalog mavjud emas.")
```

Natija katalog va faylning haqiqiy holatiga bog‘liq.

`exists()` faqat yo‘l mavjudligini bildiradi. Yo‘lning fayl ekanini yoki katalog ekanini farqlash uchun `is_file()` va `is_dir()` metodlaridan foydalaniladi.

### 1.5. Belgilar kodlashi va UTF-8

Matnli fayllar belgilar ketma-ketligini saqlaydi. Kompyuter esa ma’lumotlarni baytlar ko‘rinishida qayta ishlaydi. Matndagi belgilarni baytlar bilan moslashtirish qoidasi **belgilar kodlashi (encoding)** deb ataladi.

Turli kodlash usullari mavjud. Amaliy dasturlashda keng qo‘llanadigan kodlashlardan biri — **UTF-8**. U lotin, kirill, o‘zbek tilidagi maxsus harflar va ko‘plab boshqa yozuv tizimlari belgilarini ifodalay oladi.

Faylni ochishda kodlashni aniq ko‘rsatish maqsadga muvofiq:

```python
open("matn.txt", "r", encoding="utf-8")
```

Bu yozuv keyingi boblarda batafsil o‘rganiladigan fayl ochish amalining qisqa ko‘rinishidir. Hozircha `encoding="utf-8"` matnni qanday kodlash qoidasi asosida o‘qish yoki yozishni belgilashini bilish muhim.

Agar fayl bir kodlash usulida saqlangan bo‘lsa-yu, boshqa kodlash bilan o‘qilsa, ayrim belgilar noto‘g‘ri ko‘rinishi yoki dekodlash xatoligi yuz berishi mumkin. Shuning uchun matnli fayllar bilan ishlashda kodlashni izchil tanlash kerak.

### Bob bo‘yicha xulosa

Fayl ma’lumotlarni nomlangan obyekt sifatida saqlaydi, katalog esa fayllar va boshqa kataloglarni tartiblaydi. Dastur faylga murojaat qilishi uchun uning yo‘lini bilishi lozim. Mutlaq yo‘l to‘liq manzilni, nisbiy yo‘l esa joriy ishchi katalogga nisbatan manzilni ifodalaydi.

Python’da yo‘llar bilan ishlash uchun `pathlib` modulidagi `Path` obyektlaridan foydalanish qulay. `cwd()`, `resolve()`, `exists()`, `is_file()` va `is_dir()` metodlari yo‘lni aniqlash hamda tekshirish imkonini beradi. Matnli ma’lumotlar bilan ishlaganda UTF-8 kabi kodlash usulini aniq ko‘rsatish belgilarni to‘g‘ri saqlash va o‘qish uchun muhim.

### Nazorat savollari

1. Fayl va katalog tushunchalari o‘rtasidagi farq nimada?
2. Mutlaq va nisbiy yo‘l qanday farqlanadi?
3. Nisbiy yo‘l qaysi katalogga nisbatan aniqlanadi?
4. `Path.cwd()` va `Path.resolve()` qanday vazifalarni bajaradi?
5. `exists()`, `is_file()` va `is_dir()` metodlari qanday farqlanadi?
6. Matnli fayllar bilan ishlashda UTF-8 kodlashini ko‘rsatish nima uchun muhim?

### Amaliy topshiriqlar

**1-topshiriq.** `pathlib` modulidan foydalanib, joriy ishchi katalogni ekranga chiqaring.

**2-topshiriq.** `hujjatlar` katalogi ichida `hisobot.txt` nomli faylga yo‘l yarating. Fayl nomi, kengaytmasi va asosiy nomini alohida chiqaring.

**3-topshiriq.** Foydalanuvchidan fayl yo‘lini qabul qiling. Kiritilgan yo‘l mavjudmi, oddiy faylmi yoki katalogmi — aniqlang.

**4-topshiriq.** Bitta mutlaq va uchta nisbiy yo‘lga misol yozing. Har bir nisbiy yo‘l qaysi katalogga nisbatan ekanini tushuntiring.

**5-topshiriq.** `Path("data") / "2026" / "natija.csv"` ifodasini yarating va ekranga chiqaring. Yo‘lning har bir qismi nimani anglatishini izohlang.

**6-topshiriq.** UTF-8 kodlashida saqlanishi kerak bo‘lgan o‘zbekcha matn namunasini tayyorlang. Unda `o‘`, `g‘`, `sh`, `ch` kabi birikmalar qatnashsin. Keyingi boblarda bu matnni faylga yozish va qayta o‘qish amallari bajariladi.

## 2-bob. Fayllarni ochish, yopish va ishlash rejimlari

### Bobning maqsadi

Ushbu bobda Python dasturlash tilida faylni ochish va u bilan ishlashni boshlash, turli ochish rejimlarining vazifasi, matnli va ikkilik rejimlarning farqi hamda fayl resursini to‘g‘ri yopish usullari o‘rganiladi. Shuningdek, `with` kontekst menejeri yordamida fayllarni xavfsiz boshqarish ko‘rib chiqiladi.

Bob yakunida talaba `open()` funksiyasidan foydalana olishi, `r`, `w`, `a`, `x` rejimlarini farqlashi, matnli va ikkilik fayl oqimlarini ajrata olishi hamda faylni `with` yordamida xavfsiz ochib-yopishi kerak.

### 2.1. `open()` funksiyasining vazifasi va sintaksisi

Python’da fayl bilan ishlash odatda `open()` funksiyasidan boshlanadi. Bu funksiya ko‘rsatilgan faylni belgilangan rejimda ochadi va fayl obyektini qaytaradi. Qaytarilgan obyekt orqali dastur fayldan ma’lumot o‘qishi yoki unga ma’lumot yozishi mumkin.

Umumiy sintaksis:

```python
fayl = open(
    file,
    mode="r",
    buffering=-1,
    encoding=None,
    errors=None,
    newline=None
)
```

Asosiy parametrlar:

- `file` — fayl nomi yoki faylga olib boruvchi yo‘l;
- `mode` — faylni qanday maqsadda ochish kerakligini belgilovchi rejim;
- `encoding` — matnli rejimda belgilarni dekodlash yoki kodlash usuli;
- `errors` — kodlash yoki dekodlash paytida xatolarni qayta ishlash siyosati;
- `newline` — matnli fayllarda satr yakunlarini boshqarish uchun parametr.

Boshlang‘ich bosqichda eng ko‘p ishlatiladigan parametrlar `file`, `mode` va `encoding` hisoblanadi. `buffering`, `errors` va `newline` parametrlarining vazifasi zaruratga qarab keyingi mavzularda chuqurroq o‘rganilishi mumkin.

Agar `mode` ko‘rsatilmasa, fayl odatda `"r"` — o‘qish rejimida ochiladi. Bu rejimda fayl oldindan mavjud bo‘lishi kerak. Ko‘rsatilgan fayl topilmasa, Python `FileNotFoundError` xatoligini yuzaga keltiradi.

**1-misol. Faylni o‘qish rejimida ochish**

```python
fayl = open("matn.txt", "r", encoding="utf-8")

print("Fayl ochildi.")

fayl.close()
```

Natija:

```text
Fayl ochildi.
```

Ushbu misol muvaffaqiyatli bajarilishi uchun `matn.txt` fayli dastur izlayotgan katalogda mavjud bo‘lishi kerak. Misolda fayl faqat ochildi va yopildi; uning tarkibini o‘qish 3-bobda batafsil o‘rganiladi.

Faylni ochish jarayonida yo‘l noto‘g‘ri bo‘lsa, ruxsat yetarli bo‘lmasa yoki fayl bilan bog‘liq boshqa muammo yuz bersa, istisno yuzaga kelishi mumkin. Shu sababli amaliy dasturlarda fayl ochish xatoliklarini ham hisobga olish zarur.

### 2.2. Faylni ochish rejimlari: `r`, `w`, `a`, `x`

`open()` funksiyasining `mode` parametri fayl ustida qanday amal bajarilishini belgilaydi. Eng muhim rejimlar quyidagilar:

| Rejim | Vazifasi                                                 | Fayl mavjud bo‘lmasa           |
| ----- | -------------------------------------------------------- | ------------------------------ |
| `r`   | Mavjud fayldan o‘qish                                    | `FileNotFoundError` yuz beradi |
| `w`   | Faylga yozish; mavjud tarkibni o‘chirib, boshidan yozish | Yangi fayl yaratiladi          |
| `a`   | Fayl oxiriga ma’lumot qo‘shish                           | Yangi fayl yaratiladi          |
| `x`   | Yangi faylni faqat u hali mavjud bo‘lmaganda yaratish    | Yangi fayl yaratiladi          |

**`r`** **— o‘qish rejimi.**

Bu rejim fayl tarkibini o‘qish uchun ishlatiladi. Fayl mavjud bo‘lishi shart. Odatda fayl boshidan o‘qish uchun ochiladi.

**`w`** **— yozish rejimi.**

Bu rejimda fayl mavjud bo‘lsa, uning avvalgi tarkibi qisqartirilib, bo‘sh holatga keltiriladi. Keyin yangi ma’lumot yozilishi mumkin. Fayl mavjud bo‘lmasa, u yaratiladi.

**Diqqat:** `w` rejimi avvalgi ma’lumotlarni saqlab qolmaydi. Muhim faylni `w` rejimida ochishdan oldin uning tarkibi ustidan yozilishi mumkinligini hisobga olish kerak.

**2-misol.** **`w`** **rejimida yangi fayl yaratish**

```python
with open("natija.txt", "w", encoding="utf-8") as fayl:
    fayl.write("Birinchi satr.\\n")
    fayl.write("Ikkinchi satr.\\n")

print("Ma’lumot faylga yozildi.")
```

Natija:

```text
Ma’lumot faylga yozildi.
```

Dastur bajarilgach, `natija.txt` faylida quyidagi matn bo‘ladi:

```text
Birinchi satr.
Ikkinchi satr.
```

Bu misolda `w` rejimi faylni yozish uchun ochadi. Fayl avval mavjud bo‘lsa, eski tarkib o‘rniga yangi matn yoziladi.

**`a`** **— qo‘shish rejimi.**

Bu rejim faylning oldingi tarkibini saqlagan holda uning oxiriga yangi ma’lumot qo‘shish uchun ishlatiladi. Fayl mavjud bo‘lmasa, u yaratiladi.

**3-misol.** **`a`** **rejimida fayl oxiriga ma’lumot qo‘shish**

```python
with open("kundalik.txt", "a", encoding="utf-8") as fayl:
    fayl.write("Yangi qayd qo‘shildi.\\n")

print("Yangi qayd fayl oxiriga qo‘shildi.")
```

Natija:

```text
Yangi qayd fayl oxiriga qo‘shildi.
```

Dastur har safar qayta ishga tushirilganda yangi satr fayl oxiriga qo‘shiladi. Avvalgi satrlar o‘chirib yuborilmaydi.

**`x`** **— faqat yangi fayl yaratish rejimi.**

Bu rejim aynan yangi fayl yaratish zarur bo‘lganda ishlatiladi. Agar shu nomdagi fayl allaqachon mavjud bo‘lsa, Python `FileExistsError` xatoligini yuzaga keltiradi. Bu mavjud faylni tasodifan ustidan yozib yuborishning oldini olishga yordam beradi.

**4-misol.** **`x`** **rejimida fayl yaratish**

```python
try:
    with open("yangi_hisobot.txt", "x", encoding="utf-8") as fayl:
        fayl.write("Hisobot yaratildi.\\n")

    print("Yangi fayl yaratildi.")

except FileExistsError:
    print("Bunday nomdagi fayl allaqachon mavjud.")
```

Natija faylning oldindan mavjud yoki mavjud emasligiga bog‘liq:

```text
Yangi fayl yaratildi.
```

yoki:

```text
Bunday nomdagi fayl allaqachon mavjud.
```

Bu misolda istisno `try-except` yordamida qayta ishlanadi. Istisnolarni qayta ishlash 4-bobda kengroq ko‘rib chiqiladi.

Rejimlarni tanlashda vazifani to‘g‘ri aniqlash muhim: o‘qish uchun `r`, eski tarkibni yangidan yozish uchun `w`, oxiriga qo‘shish uchun `a`, faqat yangi fayl yaratish uchun esa `x` ishlatiladi.

### 2.3. Matnli va ikkilik rejimlar

Python fayllarni matnli yoki ikkilik rejimda ochishi mumkin.

**Matnli rejim (****`t`****)** — fayl ma’lumotlari belgilar ketma-ketligi sifatida talqin qilinadi. Bu rejimda o‘qilgan ma’lumot odatda `str` turida bo‘ladi. Yozishda ham satr (`str`) beriladi. Matnli rejim standart rejim hisoblanadi, shuning uchun `"r"` va `"rt"` bir xil ma’noni anglatadi.

**Ikkilik rejim (****`b`****)** — fayl ma’lumotlari baytlar ketma-ketligi sifatida qayta ishlanadi. O‘qishda `bytes`, yozishda esa `bytes` yoki unga mos baytlar ketma-ketligi ishlatiladi. Ikkilik rejim rasm, audio, video, arxiv yoki boshqa bayt ko‘rinishidagi ma’lumotlar bilan ishlashda kerak bo‘ladi.

| Rejim namunasi    | Ma’nosi                       |
| ----------------- | ----------------------------- |
| `"r"` yoki `"rt"` | Matnli faylni o‘qish          |
| `"rb"`            | Ikkilik faylni o‘qish         |
| `"w"` yoki `"wt"` | Matnli faylga yozish          |
| `"wb"`            | Ikkilik faylga yozish         |
| `"a"` yoki `"at"` | Matnli fayl oxiriga qo‘shish  |
| `"ab"`            | Ikkilik fayl oxiriga qo‘shish |

Matnli rejimda `encoding` parametridan foydalanish mumkin. Ikkilik rejimda esa `encoding`, `errors` va `newline` parametrlarini berib bo‘lmaydi, chunki baytlar matn sifatida dekodlanmaydi.

**5-misol. Matnli rejimda yozish**

```python
with open("xabar.txt", "w", encoding="utf-8") as fayl:
    fayl.write("Python fayllar bilan ishlaydi.")
```

Matnli rejimda `write()` metodiga satr uzatiladi.

**6-misol. Ikkilik rejimda baytlarni yozish**

```python
malumot = bytes([65, 66, 67, 10])

with open("belgilar.bin", "wb") as fayl:
    fayl.write(malumot)

print("Baytlar faylga yozildi.")
```

Natija:

```text
Baytlar faylga yozildi.
```

Bu yerda `bytes([65, 66, 67, 10])` baytlar ketma-ketligini hosil qiladi. `wb` rejimi ma’lumotni matn sifatida emas, aynan baytlar ko‘rinishida yozadi.

**Muhim farq:** matnli rejimda dastur belgilar bilan ishlaydi, ikkilik rejimda esa baytlar bilan. Shu sababli ikkilik rejimda `encoding="utf-8"` parametrini ko‘rsatish kerak emas va mumkin ham emas.

### 2.4. Faylni `close()` orqali yopish

Fayl ochilganda operatsion tizim resurslari ajratiladi. Fayl bilan ishlash tugagach, uni yopish kerak. Fayl obyektining `close()` metodi ochilgan faylni yopadi va unga bog‘langan resurslarni bo‘shatishga yordam beradi.

**7-misol. Faylni ochish va** **`close()`** **orqali yopish**

```python
fayl = open("malumot.txt", "w", encoding="utf-8")

fayl.write("Fayl bilan ishlash boshlandi.\\n")

fayl.close()

print("Fayl yopildi.")
```

Natija:

```text
Fayl yopildi.
```

`close()` chaqirilgandan so‘ng fayl obyektidan foydalanib o‘qish yoki yozishga urinish mumkin emas. Yopilgan faylni qayta ishlatish zarur bo‘lsa, uni yana `open()` orqali ochish kerak.

Faylni qo‘lda yopishning kamchiligi shundaki, dastur bajarilishida xatolik yuz bersa, `close()` qatorigacha yetib borilmasligi mumkin. Bunday holatda fayl ochiq qolishi ehtimoli mavjud. Shu sababli zamonaviy Python dasturlarida fayllarni `with` orqali boshqarish afzal hisoblanadi.

### 2.5. `with` kontekst menejeri yordamida xavfsiz ishlash

Python’da `with` operatori resurs bilan ishlash jarayonini boshqarish uchun ishlatiladi. Fayl `with` yordamida ochilganda, boshqaruv blokdan chiqqan paytda — odatiy yakunlanishda ham, istisno yuz berganda ham — fayl avtomatik yopiladi.

Umumiy ko‘rinishi:

```python
with open("fayl_nomi.txt", "r", encoding="utf-8") as fayl:
    # Fayl bilan bajariladigan amallar
    pass
```

Bu yerda:

- `open(...)` faylni ochadi;
- `as fayl` ochilgan fayl obyektini `fayl` nomli o‘zgaruvchiga bog‘laydi;
- ichki blokda fayl bilan amallar bajariladi;
- blok tugaganda fayl avtomatik yopiladi.

**8-misol.** **`with`** **yordamida faylga yozish**

```python
with open("talaba.txt", "w", encoding="utf-8") as fayl:
    fayl.write("Ism: Ali\\n")
    fayl.write("Guruh: Dasturlash-101\\n")

print("Yozish yakunlandi.")
```

Natija:

```text
Yozish yakunlandi.
```

Dastur bajarilgandan so‘ng `talaba.txt` faylida quyidagi ma’lumotlar saqlanadi:

```text
Ism: Ali
Guruh: Dasturlash-101
```

**9-misol.** **`with`** **blokidan chiqqach fayl yopilishini tekshirish**

```python
with open("tekshiruv.txt", "w", encoding="utf-8") as fayl:
    fayl.write("Tekshiruv.")

print("Fayl yopilganmi?", fayl.closed)
```

Natija:

```text
Fayl yopilganmi? True
```

`closed` atributi fayl yopilgan bo‘lsa `True`, ochiq bo‘lsa `False` qiymatini qaytaradi.

**10-misol. Istisno yuz berganda ham faylning yopilishi**

```python
try:
    with open("xavfsiz.txt", "w", encoding="utf-8") as fayl:
        fayl.write("Birinchi amal bajarildi.")
        raise ValueError("Namoyish uchun xatolik")

except ValueError as xatolik:
    print("Xatolik:", xatolik)

print("Fayl yopilganmi?", fayl.closed)
```

Natija:

```text
Xatolik: Namoyish uchun xatolik
Fayl yopilganmi? True
```

Bu misolda ataylab `ValueError` yuzaga keltirilgan. Shunga qaramay, `with` blokidan chiqishda fayl avtomatik yopiladi. Demak, `with` fayl resursini xavfsiz boshqarishga yordam beradi.

**Amaliy tavsiya:** oddiy fayl operatsiyalarida `with open(...)` shaklidan foydalanishni odat qiling. `close()` metodini bilish muhim, lekin kundalik amaliyotda kontekst menejeri ko‘pincha ishonchliroq va ixchamroq yechim hisoblanadi.

### Bob bo‘yicha xulosa

Python’da faylni ochish uchun `open()` funksiyasi ishlatiladi. Uning `mode` parametri fayl bilan bajariladigan amalni belgilaydi: `r` o‘qish, `w` yangi tarkib yozish, `a` fayl oxiriga qo‘shish, `x` esa mavjud bo‘lmagan yangi fayl yaratish uchun xizmat qiladi.

Matnli rejimda ma’lumotlar belgilar ko‘rinishida, ikkilik rejimda esa baytlar ko‘rinishida qayta ishlanadi. Matnli fayllar uchun `encoding="utf-8"` ko‘rsatish maqsadga muvofiq. Fayl bilan ishlash tugagach, resursni yopish zarur. Buni `close()` orqali qo‘lda bajarish mumkin, ammo `with` kontekst menejeri faylni blokdan chiqishda avtomatik yopgani uchun odatda afzal hisoblanadi.

### Nazorat savollari

1. `open()` funksiyasi qanday vazifani bajaradi va `mode` parametri nimani belgilaydi?
2. `r`, `w`, `a` va `x` rejimlari qanday farqlanadi?
3. `w` rejimida mavjud fayl ochilganda uning avvalgi tarkibiga nima bo‘ladi?
4. Matnli va ikkilik rejimlar o‘rtasidagi asosiy farq nimada?
5. `close()` metodining vazifasi nima va uni qo‘lda chaqirishning kamchiligi nimada?
6. `with` operatori fayllar bilan ishlashda qanday qulaylik beradi? Blok ichida istisno yuz bersa, fayl yopiladimi?

### Amaliy topshiriqlar

**1-topshiriq.** `r` rejimida ochiladigan `mavjud.txt` faylini yarating va uni ochib-yopadigan dastur yozing. Fayl mavjud bo‘lmagan holatni ham izohlang.

**2-topshiriq.** `w` rejimidan foydalanib, `talaba.txt` fayliga talabaning ismi, familiyasi va guruhini yozing. Dasturni ikki marta ishga tushiring va fayl tarkibida nima o‘zgarishini kuzating.

**3-topshiriq.** `a` rejimida `kundalik.txt` fayliga uch marta alohida qayd qo‘shing. Avvalgi qaydlar saqlanib qolishini tekshiring.

**4-topshiriq.** `x` rejimida `hisobot.txt` faylini yaratishga urinib ko‘ring. Dastur qayta ishga tushirilganda yuzaga keladigan `FileExistsError` holatini `try-except` yordamida qayta ishlang.

**5-topshiriq.** `bytes([80, 121, 116, 104, 111, 110])` ketma-ketligini `wb` rejimida `kod.bin` fayliga yozing. Nima sababdan bu yerda matnli emas, ikkilik rejim ishlatilganini tushuntiring.

**6-topshiriq.** Bir faylni avval `close()` yordamida, keyin esa `with` orqali ochib-yopadigan ikkita dastur yozing. Ularning farqlarini izohlang.

## 3-bob. Matnli fayllardan ma’lumot o‘qish

### Bobning maqsadi

Ushbu bobda Python yordamida matnli fayllardan ma’lumot olish usullari o‘rganiladi. `read()`, `readline()` va `readlines()` metodlarining vazifasi, faylni satrma-satr o‘qish, fayl ko‘rsatkichining holati hamda `tell()` va `seek()` metodlari yordamida o‘qish jarayonini boshqarish ko‘rib chiqiladi. Katta hajmdagi fayllarni xotiradan oqilona foydalangan holda o‘qish tamoyillariga ham e’tibor qaratiladi.

Bob yakunida talaba matnli fayl mazmunini to‘liq yoki qisman o‘qiy olishi, satrlar bo‘yicha qayta ishlashi, fayl ko‘rsatkichining holatini aniqlashi va uni kerakli joyga qaytarishi kerak.

### 3.1. `read()`, `readline()` va `readlines()` metodlari

Python’da ochilgan matnli fayldan ma’lumot o‘qish uchun bir nechta metod mavjud. Ularning asosiylari:

- `read()` — faylning barcha mazmunini yoki ko‘rsatilgan miqdordagi belgilarni o‘qiydi;
- `readline()` — navbatdagi bitta satrni o‘qiydi;
- `readlines()` — fayldagi satrlarni ro‘yxat ko‘rinishida o‘qiydi.

Misollarni bir xil ma’lumot asosida ko‘rib chiqamiz. Avval quyidagi fayl yaratiladi.

**Fayl mazmuni:** **`kitob.txt`**

```text
Python dasturlash tili.
Fayllar bilan ishlash.
Ma’lumotlarni saqlash.
```

**1-misol.** **`read()`** **metodi bilan faylni to‘liq o‘qish**

```python
with open("kitob.txt", "r", encoding="utf-8") as fayl:
    matn = fayl.read()

print(matn)
```

Natija:

```text
Python dasturlash tili.
Fayllar bilan ishlash.
Ma’lumotlarni saqlash.
```

Agar `read()` metodiga argument berilmasa, u faylning qolgan barcha mazmunini o‘qiydi. Natija `str` turidagi satr bo‘ladi.

Metodga son berilsa, shu miqdordagi belgini (matnli rejimda) o‘qishga harakat qiladi.

**2-misol.** **`read(n)`** **orqali ma’lum miqdordagi belgini o‘qish**

```python
with open("kitob.txt", "r", encoding="utf-8") as fayl:
    qism = fayl.read(6)

print(qism)
```

Natija:

```text
Python
```

Bu yerda `read(6)` fayldan dastlabki 6 ta belgini o‘qidi. Matnli rejimda bu miqdor baytlar soni emas, belgilar soni bilan bog‘liq.

**3-misol.** **`readline()`** **metodi bilan bitta satrni o‘qish**

```python
with open("kitob.txt", "r", encoding="utf-8") as fayl:
    birinchi = fayl.readline()
    ikkinchi = fayl.readline()

print("Birinchi satr:", birinchi, end="")
print("Ikkinchi satr:", ikkinchi, end="")
```

Natija:

```text
Birinchi satr: Python dasturlash tili.
Ikkinchi satr: Fayllar bilan ishlash.
```

`readline()` odatda satr yakunidagi yangi satr belgisini ham natijaga qo‘shib qaytaradi. Shu sababli misolda `end=""` ishlatildi: aks holda `print()` qo‘shimcha yangi satr chiqarishi mumkin.

Fayl oxiriga yetilganda `readline()` bo‘sh satr — `""` qaytaradi. Bu holatdan fayl oxirini aniqlashda foydalanish mumkin.

**4-misol.** **`readlines()`** **metodi bilan barcha satrlarni o‘qish**

```python
with open("kitob.txt", "r", encoding="utf-8") as fayl:
    satrlar = fayl.readlines()

print(satrlar)
print("Satrlar soni:", len(satrlar))
```

Natija:

```text
['Python dasturlash tili.\\n', 'Fayllar bilan ishlash.\\n', 'Ma’lumotlarni saqlash.\\n']
Satrlar soni: 3
```

`readlines()` fayldagi satrlarni ro‘yxatga joylaydi. Har bir satr elementi odatda satr yakuni belgisini ham saqlaydi. Fayl oxirgi satrida yangi satr belgisi bo‘lmasligi ham mumkin.

Uch metodning farqi quyidagicha umumlashtiriladi:

| Metod         | Qaytaradigan qiymat | Asosiy vazifasi                                  |
| ------------- | ------------------- | ------------------------------------------------ |
| `read()`      | `str`               | Barcha yoki belgilangan miqdordagi matnni o‘qish |
| `readline()`  | `str`               | Bitta satrni o‘qish                              |
| `readlines()` | `list[str]`         | Satrlarni ro‘yxatga yig‘ish                      |

### 3.2. Faylni satrma-satr o‘qish

Matnli fayllarni qayta ishlashda ko‘pincha faylning barcha mazmunini birdan xotiraga yuklash shart bo‘lmaydi. Python’da fayl obyektining o‘zi bo‘yicha `for` siklidan foydalanib, satrlarni ketma-ket o‘qish mumkin.

Umumiy ko‘rinishi:

```python
with open("fayl.txt", "r", encoding="utf-8") as fayl:
    for satr in fayl:
        # Har bir satr bilan ishlash
        print(satr, end="")
```

Bu usul faylni satrma-satr o‘qiydi. Har bir satr qayta ishlangach, keyingisi olinadi.

**5-misol. Fayldagi satrlarni tartib raqami bilan chiqarish**

```python
with open("kitob.txt", "r", encoding="utf-8") as fayl:
    for raqam, satr in enumerate(fayl, start=1):
        print(f"{raqam}. {satr}", end="")
```

Natija:

```text
1. Python dasturlash tili.
2. Fayllar bilan ishlash.
3. Ma’lumotlarni saqlash.
```

`enumerate()` funksiyasi satr bilan birga uning tartib raqamini ham beradi. `start=1` hisoblashni 1 dan boshlaydi.

**6-misol. Fayldagi satrlar sonini hisoblash**

```python
satrlar_soni = 0

with open("kitob.txt", "r", encoding="utf-8") as fayl:
    for satr in fayl:
        satrlar_soni += 1

print("Fayldagi satrlar soni:", satrlar_soni)
```

Natija:

```text
Fayldagi satrlar soni: 3
```

Bu yondashuvda faylning barcha satrlari alohida ro‘yxatga yig‘ilmaydi. Dastur navbatdagi satrni olib, hisoblagichni yangilaydi.

Satrlar ustida ishlashda ortiqcha bo‘sh joy va satr yakuni belgilarini olib tashlash uchun `strip()` metodidan foydalanish mumkin. Biroq satrning asl ko‘rinishi kerak bo‘lsa, uni o‘zgartirmasdan saqlash lozim.

**7-misol. Bo‘sh satrlarni hisobga olmasdan matnni chiqarish**

```python
with open("kitob.txt", "r", encoding="utf-8") as fayl:
    for satr in fayl:
        tozalangan = satr.strip()

        if tozalangan:
            print(tozalangan)
```

`strip()` satr boshidagi va oxiridagi bo‘sh joy hamda satr yakuni belgilarini olib tashlaydi. `if tozalangan` sharti bo‘sh satrlarni chiqarishni cheklaydi.

### 3.3. Fayl ko‘rsatkichi va oqim holati

Fayl ochilganda Python fayl ichidagi o‘qish yoki yozish joyini kuzatib boradi. Bu joy **fayl ko‘rsatkichi** (file position) deb ataladi.

Fayldan ma’lumot o‘qilganda ko‘rsatkich keyingi o‘qish boshlanadigan joyga siljiydi. Masalan, fayl boshidan 5 ta belgi o‘qilsa, keyingi o‘qish shu amaldan keyingi joydan davom etadi.

**8-misol. O‘qish davomida fayl ko‘rsatkichining siljishi**

```python
with open("kitob.txt", "r", encoding="utf-8") as fayl:
    birinchi_qism = fayl.read(6)
    ikkinchi_qism = fayl.read(10)

print("Birinchi qism:", birinchi_qism)
print("Ikkinchi qism:", ikkinchi_qism)
```

Natija:

```text
Birinchi qism: Python
Ikkinchi qism:  dasturlas
```

Ikkinchi `read()` birinchi o‘qish tugagan joydan davom etdi. Fayl ko‘rsatkichi avtomatik ravishda oldinga siljiydi.

Agar faylning qolgan qismi o‘qib bo‘lingan bo‘lsa, keyingi `read()` chaqirig‘i bo‘sh satr qaytarishi mumkin. Faylni qayta boshidan o‘qish uchun ko‘rsatkichni boshiga qaytarish zarur.

### 3.4. `tell()` va `seek()` metodlari

Fayl oqimidagi joylashuvni aniqlash va o‘zgartirish uchun quyidagi metodlar qo‘llanadi:

- `tell()` — fayl oqimidagi joriy joylashuvni qaytaradi;
- `seek()` — fayl ko‘rsatkichini belgilangan joylashuvga o‘tkazadi.

**9-misol.** **`tell()`** **yordamida joriy joylashuvni aniqlash**

```python
with open("kitob.txt", "r", encoding="utf-8") as fayl:
    print("Boshlang‘ich joy:", fayl.tell())

    qism = fayl.read(6)

    print("O‘qilgan matn:", qism)
    print("Keyingi joy:", fayl.tell())
```

Natija muhitga va matn tarkibiga bog‘liq bo‘lgan joylashuv qiymatini ko‘rsatadi. Matnli rejimda `tell()` qaytaradigan qiymatni oddiy baytlar soni deb qabul qilish to‘g‘ri emas; u oqimdagi joylashuvni keyinchalik tiklash uchun ishlatiladigan maxsus qiymat bo‘lishi mumkin.

**10-misol.** **`seek(0)`** **yordamida fayl boshiga qaytish**

```python
with open("kitob.txt", "r", encoding="utf-8") as fayl:
    birinchi_oqish = fayl.read(6)
    print("Birinchi o‘qish:", birinchi_oqish)

    fayl.seek(0)

    qayta_oqish = fayl.read(6)
    print("Qayta o‘qish:", qayta_oqish)
```

Natija:

```text
Birinchi o‘qish: Python
Qayta o‘qish: Python
```

`seek(0)` fayl ko‘rsatkichini boshiga qaytaradi. Shu sababli ikkinchi `read(6)` yana dastlabki 6 ta belgini o‘qiydi.

**11-misol.** **`tell()`** **qiymatini saqlab, o‘sha joyga qaytish**

```python
with open("kitob.txt", "r", encoding="utf-8") as fayl:
    fayl.read(6)

    joy = fayl.tell()
    print("Saqlangan joy:", joy)

    keyingi_qism = fayl.read(10)
    print("Keyingi qism:", keyingi_qism)

    fayl.seek(joy)

    takroriy_qism = fayl.read(10)
    print("Qayta o‘qilgan qism:", takroriy_qism)
```

Natijada `keyingi_qism` va `takroriy_qism` bir xil matn qismini ko‘rsatadi. Buning sababi `tell()` orqali olingan joylashuv qiymati saqlanib, `seek()` yordamida qayta tiklanganidir.

**Muhim cheklov:** matnli fayllarda `seek()` ni ixtiyoriy hisoblangan bayt ofsetlari bilan ishlatish mumkin deb qarash noto‘g‘ri. Matnli oqimda odatda `seek(0)` yoki shu oqimdagi `tell()` orqali olingan oldingi joylashuv qiymatiga qaytish qo‘llanadi. Ikkilik rejimda esa joylashuv baytlar bilan ifodalanadi va aniq bayt ofsetlariga murojaat qilish mumkin.

### 3.5. Katta hajmdagi fayllarni samarali o‘qish

Katta fayllar bilan ishlaganda ularning barcha mazmunini birdan xotiraga yuklash ko‘p xotira talab qilishi mumkin.

Masalan, `read()` argumentlarsiz ishlatilsa, faylning qolgan barcha mazmuni bitta satr sifatida xotiraga olinadi. `readlines()` esa barcha satrlarni ro‘yxatga yig‘adi. Fayl juda katta bo‘lsa, bu usullar xotira sarfini oshirishi mumkin.

Katta matnli fayllar uchun odatda fayl obyektini `for` siklida satrma-satr o‘qish tavsiya etiladi.

**12-misol. Katta faylni satrma-satr qayta ishlash**

```python
jami_belgilar = 0
satrlar_soni = 0

with open("katta_matn.txt", "r", encoding="utf-8") as fayl:
    for satr in fayl:
        satrlar_soni += 1
        jami_belgilar += len(satr)

print("Satrlar soni:", satrlar_soni)
print("Belgilar soni:", jami_belgilar)
```

Natija `katta_matn.txt` faylining haqiqiy mazmuniga bog‘liq.

Bu dastur:

1. Faylni ochadi.
2. Har safar bitta satrni oladi.
3. Satrlar sonini bittaga oshiradi.
4. Satr uzunligini umumiy hisobga qo‘shadi.
5. Fayl tugagach natijalarni chiqaradi.

Ushbu yondashuv butun faylni bir vaqtning o‘zida xotiraga yuklamaydi. Amalda xotirada joriy satr va dastur hisoblagichlari saqlanadi. Juda uzun alohida satrlar bo‘lsa, ularning uzunligi ham xotira sarfiga ta’sir qilishini unutmaslik kerak.

Agar ma’lumotlar satrlar bo‘yicha emas, belgilangan hajmdagi qismlar bilan qayta ishlanishi kerak bo‘lsa, `read(size)` dan takroran foydalanish mumkin.

**13-misol. Faylni belgilangan hajmdagi qismlar bilan o‘qish**

```python
with open("katta_matn.txt", "r", encoding="utf-8") as fayl:
    while True:
        qism = fayl.read(100)

        if qism == "":
            break

        print(qism, end="")
```

Bu misolda fayl har safar ko‘pi bilan 100 ta belgidan iborat qism bilan o‘qiladi. Bo‘sh satr qaytarilganda fayl oxiriga yetilgan bo‘ladi va sikl to‘xtaydi.

**Amaliy xulosa:** kichik fayllarda `read()` yoki `readlines()` qulay bo‘lishi mumkin. Katta fayllarda esa `for satr in fayl` shakli ko‘pincha xotiradan samaraliroq foydalanadi.

### Bob bo‘yicha xulosa

Pythonda matnli fayllardan ma’lumot olish uchun `read()`, `readline()` va `readlines()` metodlaridan foydalaniladi. `read()` butun faylni yoki belgilangan miqdordagi belgini, `readline()` bitta satrni, `readlines()` esa barcha satrlarni ro‘yxat ko‘rinishida qaytaradi.

Fayl obyektini `for` siklida ishlatish satrlarni ketma-ket o‘qish imkonini beradi. Bu usul katta fayllarda barcha ma’lumotlarni bir vaqtning o‘zida xotiraga yuklash zaruratini kamaytiradi. Fayl ko‘rsatkichi o‘qish jarayonida siljiydi. `tell()` uning joriy joylashuvini aniqlaydi, `seek()` esa ko‘rsatkichni oldingi joylashuvga yoki fayl boshiga qaytarishga yordam beradi.

Matnli oqimdagi joylashuv qiymatini oddiy bayt ofseti bilan tenglashtirmaslik kerak. Matnli fayllarda `tell()` orqali olingan qiymatdan foydalanib joylashuvni tiklash maqsadga muvofiq.

### Nazorat savollari

1. `read()`, `readline()` va `readlines()` metodlari qanday farqlanadi?
2. Fayl oxiriga yetganda `readline()` nima qaytaradi?
3. `readlines()` va faylni `for` siklida o‘qish o‘rtasida qanday farq bor?
4. Fayl ko‘rsatkichi nima? `tell()` va `seek()` metodlari qanday vazifalarni bajaradi?
5. Nima sababdan matnli faylda `tell()` qaytargan qiymatni doimo baytlar soni deb bo‘lmaydi?
6. Katta faylni satrma-satr o‘qishning afzalligi nimada?

### Amaliy topshiriqlar

**1-topshiriq.** `matn.txt` nomli fayl yarating. Unga kamida 5 ta satr yozing. `read()` yordamida faylning barcha mazmunini o‘qib ekranga chiqaring.

**2-topshiriq.** `readline()` metodidan foydalanib, faylning dastlabki uchta satrini alohida o‘zgaruvchilarga o‘qing va chiqaring.

**3-topshiriq.** `readlines()` yordamida barcha satrlarni ro‘yxatga oling. Ro‘yxat uzunligi orqali fayldagi satrlar sonini aniqlang.

**4-topshiriq.** Faylni `for` siklida o‘qib, har bir satrni tartib raqami bilan chiqaring.

**5-topshiriq.** `tell()` orqali olingan joylashuv qiymatini o‘zgaruvchida saqlang. Bir qism matnni o‘qigach, `seek()` orqali saqlangan joyga qayting va ayni qismni takroran o‘qing.

**6-topshiriq.** Katta matnli faylni satrma-satr o‘qib, satrlar soni va jami belgilar sonini hisoblaydigan dastur yarating.

## 4-bob. Matnli fayllarga ma’lumot yozish va oqimlarni boshqarish

### Bobning maqsadi

Ushbu bobda Python dasturlash tilida matnli fayllarga ma’lumot yozish, bir nechta satrni ketma-ket saqlash, mavjud fayl oxiriga yangi ma’lumot qo‘shish va yozish jarayonidagi buferlash mexanizmi o‘rganiladi. Shuningdek, fayl bilan ishlash jarayonida yuzaga kelishi mumkin bo‘lgan xatoliklarni aniqlash va ularni `try-except` yordamida qayta ishlash ko‘rib chiqiladi.

Bob yakunida talaba `write()` va `writelines()` metodlaridan foydalana olishi, ma’lumotni faylga kerakli tartibda yozishi, buferni boshqarish tamoyillarini tushunishi hamda fayl operatsiyalaridagi asosiy istisnolarni qayta ishlashi kerak.

### 4.1. `write()` metodi yordamida faylga ma’lumot yozish

Matnli faylga ma’lumot yozish uchun fayl yozish rejimida ochiladi. Buning uchun odatda `w` yoki `a` rejimidan foydalaniladi. Fayl obyektining `write()` metodi matnli satrni faylga yozadi.

Umumiy ko‘rinishi:

```python
fayl.write(matn)
```

Bu yerda `matn` — faylga yoziladigan `str` turidagi qiymat. `write()` metodi yozilgan belgilar sonini qaytaradi.

**1-misol. Bitta satrni faylga yozish**

```python
with open("xabar.txt", "w", encoding="utf-8") as fayl:
    yozilgan = fayl.write("Python dasturlash tili.")

print("Yozilgan belgilar soni:", yozilgan)
```

Natija:

```text
Yozilgan belgilar soni: 23
```

`xabar.txt` faylining tarkibi:

```text
Python dasturlash tili.
```

Bu misolda `write()` metodi satrni faylga yozdi va yozilgan belgilar sonini qaytardi. E’tibor bering, `write()` satr oxiriga avtomatik ravishda yangi satr belgisini qo‘shmaydi.

Agar bir nechta satr alohida qatorlarda saqlanishi kerak bo‘lsa, satr oxiriga `\\n` belgisini qo‘shish lozim.

**2-misol. Bir nechta satrni alohida qatorlarga yozish**

```python
with open("talaba.txt", "w", encoding="utf-8") as fayl:
    fayl.write("Ism: Ali\\n")
    fayl.write("Familiya: Karimov\\n")
    fayl.write("Guruh: Dasturlash-101\\n")

print("Talaba ma’lumotlari saqlandi.")
```

Natija:

```text
Talaba ma’lumotlari saqlandi.
```

Fayl tarkibi:

```text
Ism: Ali
Familiya: Karimov
Guruh: Dasturlash-101
```

Bu usulda har bir `write()` chaqirig‘i alohida satrni yozadi. `\\n` belgisi keyingi matn yangi qatordan boshlanishini ta’minlaydi.

### 4.2. `writelines()` metodi va satrlar ketma-ketligini yozish

Bir nechta satrni ketma-ket yozish uchun `writelines()` metodidan foydalanish mumkin. U satrlar ketma-ketligini qabul qiladi va ularni faylga yozadi.

Umumiy ko‘rinishi:

```python
fayl.writelines(satrlar)
```

Bu metod ro‘yxat, kortej yoki satrlar ketma-ketligini beruvchi boshqa iteratsiya qilinadigan obyekt bilan ishlashi mumkin.

**Muhim:** `writelines()` satrlar orasiga avtomatik ravishda `\\n` qo‘shmaydi. Har bir satr kerakli satr yakuni belgisi bilan oldindan tayyorlangan bo‘lishi kerak.

**3-misol. Ro‘yxatdagi satrlarni faylga yozish**

```python
satrlar = [
    "Birinchi mavzu.\\n",
    "Ikkinchi mavzu.\\n",
    "Uchinchi mavzu.\\n"
]

with open("mavzular.txt", "w", encoding="utf-8") as fayl:
    fayl.writelines(satrlar)

print("Satrlar faylga yozildi.")
```

Natija:

```text
Satrlar faylga yozildi.
```

Fayl tarkibi:

```text
Birinchi mavzu.
Ikkinchi mavzu.
Uchinchi mavzu.
```

**4-misol.** **`write()`** **va** **`writelines()`** **farqini ko‘rish**

```python
satrlar = ["Olma", "Anor", "Uzum"]

with open("mevalar.txt", "w", encoding="utf-8") as fayl:
    fayl.write(satrlar[0] + "\\n")
    fayl.writelines(satr + "\\n" for satr in satrlar[1:])

print("Ma’lumotlar yozildi.")
```

Fayl tarkibi:

```text
Olma
Anor
Uzum
```

Bu misolda `write()` bitta satrni yozish uchun, `writelines()` esa qolgan satrlar ketma-ketligini yozish uchun ishlatildi. Har ikkala metodda ham yangi satr belgisi alohida ko‘rsatildi.

### 4.3. Faylga yangi ma’lumot qo‘shish va mavjud ma’lumotni saqlash

Faylga yozish rejimini tanlashda mavjud ma’lumotni saqlash yoki almashtirish talabi hisobga olinadi.

- `w` rejimida mavjud fayl ochilsa, uning oldingi tarkibi o‘chirilib, yangi yozuv uchun joy tayyorlanadi.
- `a` rejimida mavjud tarkib saqlanadi va yangi ma’lumot fayl oxiriga qo‘shiladi.

**5-misol. Faylga yangi qaydlarni qo‘shish**

```python
with open("kundalik.txt", "a", encoding="utf-8") as fayl:
    fayl.write("1-kun: Fayllar bilan ishlash o‘rganildi.\\n")
    fayl.write("2-kun: Ma’lumot yozish mashq qilindi.\\n")

print("Yangi qaydlar qo‘shildi.")
```

Dastur har safar ishga tushirilganda yangi qaydlar fayl oxiriga qo‘shiladi. Faylning avvalgi mazmuni saqlanadi.

Agar faylga ma’lumotlar ketma-ket qo‘shilayotgan bo‘lsa, yozilayotgan satrning oldingi satrdan ajralib turishini ta’minlash zarur. Masalan, avvalgi matn `\\n` bilan tugamagan bo‘lsa, yangi yozuv o‘sha satrning davomiga ulanib qolishi mumkin.

**6-misol. Ro‘yxatdagi ma’lumotlarni fayl oxiriga qo‘shish**

```python
yangi_baholar = [
    "Aziza, 5\\n",
    "Jasur, 4\\n",
    "Malika, 5\\n"
]

with open("baholar.txt", "a", encoding="utf-8") as fayl:
    fayl.writelines(yangi_baholar)

print("Baholar ro‘yxati yangilandi.")
```

Ushbu misolda har bir element yangi satr belgisi bilan tugaydi. Shu sababli yozuvlar faylda alohida qatorlarda joylashadi.

### 4.4. Buferlash va `flush()` tushunchasi

Faylga yozish jarayonida ma’lumotlar har doim ham har bir `write()` chaqirig‘idan keyin darhol fizik saqlash qurilmasiga yozilmaydi. Ishlash samaradorligini oshirish maqsadida ma’lumotlar vaqtincha xotiradagi **bufer**da to‘planishi mumkin.

**Buferlash (buffering)** — kiritish-chiqarish amallarini samaraliroq bajarish uchun ma’lumotlarni vaqtincha xotirada yig‘ish jarayonidir.

Fayl obyektining `flush()` metodi Python buferida to‘plangan yozuvlarni quyi oqimga uzatishni so‘raydi. Odatda fayl yopilganda ham qolgan buferlangan ma’lumotlar uzatiladi.

`flush()` chaqirilishi ma’lumotlar fizik diskka mutlaqo kafolatli yozildi degani emas. U Python darajasidagi buferni bo‘shatadi; operatsion tizim yoki qurilma darajasidagi saqlash jarayoni alohida mexanizmlarga ega.

**7-misol.** **`flush()`** **metodidan foydalanish**

```python
with open("holat.txt", "w", encoding="utf-8") as fayl:
    fayl.write("Birinchi bosqich bajarildi.\\n")
    fayl.flush()

    print("Bufer quyi oqimga uzatildi.")

    fayl.write("Ikkinchi bosqich bajarildi.\\n")

print("Fayl yopildi.")
```

Natija:

```text
Bufer quyi oqimga uzatildi.
Fayl yopildi.
```

Bu misolda birinchi yozuvdan keyin `flush()` chaqirildi. Keyingi matn yozilgach, `with` bloki yakunlanadi va fayl avtomatik yopiladi.

Odatdagi dasturlarda har bir `write()` dan keyin `flush()` chaqirish shart emas. `with` blokidan chiqish yoki faylni yopish odatda buferdagi ma’lumotlarni uzatish uchun yetarli. `flush()` oraliq natijalarni boshqa jarayon ko‘rishi kerak bo‘lgan yoki yozuvni tezroq quyi oqimga uzatish zarur bo‘lgan holatlarda ishlatilishi mumkin.

### 4.5. Fayllar bilan ishlashdagi istisnolarni qayta ishlash

Fayl bilan ishlash jarayonida turli muammolar yuzaga kelishi mumkin. Masalan:

- kerakli fayl topilmasligi;
- fayl yoki katalogga kirish ruxsati bo‘lmasligi;
- disk yoki boshqa kiritish-chiqarish qurilmasi bilan muammo yuz berishi;
- matnni belgilangan kodlashda yozish yoki o‘qish imkoni bo‘lmasligi.

Python bunday holatlarni istisnolar (exceptions) orqali bildiradi. Dastur kutilmagan tarzda to‘xtab qolmasligi uchun istisnolar `try-except` bloklari orqali qayta ishlanishi mumkin.

Fayl operatsiyalarida uchrashi mumkin bo‘lgan ayrim istisnolar:

| Istisno turi        | Yuzaga kelish holati                                             |
| ------------------- | ---------------------------------------------------------------- |
| `FileNotFoundError` | Ko‘rsatilgan fayl yoki yo‘l topilmasa                            |
| `FileExistsError`   | Faqat yangi fayl yaratish rejimida nom band bo‘lsa               |
| `PermissionError`   | Fayl yoki katalogga kerakli ruxsat bo‘lmasa                      |
| `IsADirectoryError` | Fayl sifatida ochilayotgan yo‘l katalog bo‘lsa                   |
| `OSError`           | Operatsion tizim darajasidagi boshqa kiritish-chiqarish xatolari |

**8-misol. Faylga yozishdagi xatolikni qayta ishlash**

```python
try:
    with open("natijalar/hisobot.txt", "w", encoding="utf-8") as fayl:
        fayl.write("Hisobot tayyorlandi.\\n")

    print("Ma’lumot muvaffaqiyatli saqlandi.")

except PermissionError:
    print("Faylga yozish uchun ruxsat mavjud emas.")

except OSError as xatolik:
    print("Fayl bilan ishlashda xatolik:", xatolik)
```

Bu yerda avval `PermissionError` alohida qayta ishlanadi. Keyingi `OSError` esa shu turkumga kiruvchi boshqa operatsion tizim xatoliklarini ushlaydi. Istisnolarni aniqroq turdan umumiyroq turga qarab yozish kerak, chunki `PermissionError` ham `OSError` ning kichik turidir.

**9-misol. Bir nechta aniq istisnoni qayta ishlash**

```python
fayl_nomi = "mavjud_bolmagan.txt"

try:
    with open(fayl_nomi, "r", encoding="utf-8") as fayl:
        matn = fayl.read()

    print(matn)

except FileNotFoundError:
    print("Ko‘rsatilgan fayl topilmadi.")

except PermissionError:
    print("Faylni o‘qish uchun ruxsat yo‘q.")

except OSError as xatolik:
    print("Kiritish-chiqarish xatoligi:", xatolik)
```

Natija, odatda:

```text
Ko‘rsatilgan fayl topilmadi.
```

Ushbu misol fayl mavjud bo‘lmagan holatni alohida ko‘rsatadi. Dastur boshqa ruxsat yoki tizim xatolarini ham alohida xabar bilan qayta ishlay oladi.

**10-misol. Kodlash bilan bog‘liq xatolikni qayta ishlash**

```python
matn = "O‘zbek tilidagi matn: o‘, g‘, sh, ch."

try:
    with open("matn.txt", "w", encoding="ascii") as fayl:
        fayl.write(matn)

except UnicodeEncodeError:
    print("Matn tanlangan kodlashda saqlanmadi.")
```

Natija:

```text
Matn tanlangan kodlashda saqlanmadi.
```

Bu misolda o‘zbekcha maxsus belgilarni `ascii` kodlashida ifodalab bo‘lmagani uchun `UnicodeEncodeError` yuzaga keladi. Bunday matnlar uchun odatda `encoding="utf-8"` tanlanadi.

Istisnolarni qayta ishlashda imkon qadar aniq istisno turlarini ko‘rsatish kerak. Juda umumiy `except:` blokidan foydalanish xatolik sababini yashirib qo‘yishi va dasturdagi boshqa muammolarni aniqlashni qiyinlashtirishi mumkin.

### 4.6. Ma’lumotlarni formatlash va faylda tartibli saqlash

Faylga faqat oddiy matn emas, balki dasturdagi o‘zgaruvchilar qiymatlarini ham yozish mumkin. Buning uchun f-satrlar (f-string) yoki `str()` kabi vositalardan foydalaniladi.

**11-misol. O‘zgaruvchilar qiymatini matnli faylga yozish**

```python
ism = "Dilnoza"
fan = "Python"
baho = 5

with open("hisobot.txt", "w", encoding="utf-8") as fayl:
    fayl.write(f"Talaba: {ism}\\n")
    fayl.write(f"Fan: {fan}\\n")
    fayl.write(f"Baho: {baho}\\n")

print("Hisobot saqlandi.")
```

Fayl tarkibi:

```text
Talaba: Dilnoza
Fan: Python
Baho: 5
```

f-satr yordamida matn va o‘zgaruvchilar qiymatlarini bitta satr ichida qulay birlashtirish mumkin.

**12-misol. Bir nechta yozuvni tartibli ko‘rinishda saqlash**

```python
talabalar = [
    ("Ali", 5),
    ("Vali", 4),
    ("Zarina", 5)
]

with open("talabalar_hisoboti.txt", "w", encoding="utf-8") as fayl:
    fayl.write("TALABALAR BAHOLARI\\n")
    fayl.write("-------------------\\n")

    for ism, baho in talabalar:
        fayl.write(f"{ism:<12} | {baho}\\n")

print("Talabalar hisoboti tayyor.")
```

Fayl tarkibi:

```text
TALABALAR BAHOLARI
-------------------
Ali          | 5
Vali         | 4
Zarina       | 5
```

Bu misolda `{ism:<12}` ifodasi ismni 12 ta belgilik maydonda chap tomondan tekislaydi. Natijada matnli faylda sodda jadval ko‘rinishidagi hisobot hosil bo‘ladi.

Bunday ko‘rinish inson o‘qishi uchun qulay, biroq ma’lumotlarni keyinchalik avtomatik qayta ishlash talab etilsa, CSV kabi maxsus jadval formatidan foydalanish maqsadga muvofiq. CSV formati 6-bobda batafsil o‘rganiladi.

### Bob bo‘yicha xulosa

Matnli faylga ma’lumot yozish uchun `write()` va `writelines()` metodlaridan foydalaniladi. `write()` bitta satrni yozadi va satr oxiriga yangi qator belgisini avtomatik qo‘shmaydi. `writelines()` esa satrlar ketma-ketligini yozadi, lekin satrlar orasiga `\\n` belgisini o‘zi joylashtirmaydi.

Mavjud faylni yangidan yozish uchun `w`, oldingi ma’lumotni saqlagan holda oxiriga qo‘shish uchun `a` rejimi tanlanadi. Yozish jarayonida ma’lumotlar buferda vaqtincha saqlanishi mumkin. `flush()` Python buferidagi ma’lumotlarni quyi oqimga uzatadi, faylni yopish esa qolgan buferlangan ma’lumotlarni uzatish jarayonini yakunlaydi.

Fayl bilan ishlashda `FileNotFoundError`, `PermissionError`, `OSError` va `UnicodeEncodeError` kabi istisnolar yuzaga kelishi mumkin. Ularni `try-except` yordamida aniq qayta ishlash dastur ishonchliligini oshiradi. f-satrlar yordamida o‘zgaruvchilar qiymatini faylga tartibli ko‘rinishda yozish mumkin.

### Nazorat savollari

1. `write()` satr oxiriga yangi qator belgisini avtomatik qo‘shadimi?
2. Nima sababdan `writelines()` ga uzatiladigan satrlarda `\\n` ni oldindan ko‘rsatish kerak?
3. `w` va `a` rejimlari ma’lumotni saqlash jihatidan qanday farqlanadi?
4. `flush()` metodi qanday vazifani bajaradi va u ma’lumot fizik diskka yozilganini kafolatlaydimi?
5. `FileNotFoundError` va `PermissionError` qanday holatlarda yuzaga keladi?
6. Nima sababdan aniq istisno turlarini umumiy istisnolardan oldin qayta ishlash kerak?

### Amaliy topshiriqlar

**1-topshiriq.** `write()` metodidan foydalanib, `men_haqimda.txt` fayliga ism, familiya, ta’lim muassasasi va yo‘nalish haqidagi ma’lumotlarni alohida satrlarda yozing.

**2-topshiriq.** Kamida 5 ta elementdan iborat fanlar ro‘yxatini yarating. `writelines()` yordamida ularni `fanlar.txt` fayliga har bir fan alohida satrda joylashadigan qilib yozing.

**3-topshiriq.** `a` rejimida `kundalik.txt` fayliga foydalanuvchi kiritgan uchta qaydni qo‘shing. Dastur qayta ishga tushirilganda oldingi qaydlar saqlanishini tekshiring.

**4-topshiriq.** `writelines()` metodiga yangi satr belgilarisiz uchta satr uzating. Fayl natijasini kuzating. Keyin satrlarning oxiriga `\\n` qo‘shib, natijani taqqoslang.

**5-topshiriq.** Mavjud bo‘lmagan katalog ichiga fayl yozishga urinib ko‘ring. Yuzaga kelgan istisnoni `try-except` orqali qayta ishlang.

**6-topshiriq.** Talabalar ismi va baholaridan iborat ro‘yxat tuzing. f-satrlar yordamida ularni ustunlar bo‘yicha tekislangan jadval ko‘rinishida `hisobot.txt` fayliga yozing.

## 5-bob. Python yordamida fayl tizimini boshqarish

### Bobning maqsadi

Ushbu bobda Python dasturida fayl va kataloglarni boshqarish, katalog yaratish, uning tarkibini ko‘rish, kerakli fayllarni qidirish, fayllarni nusxalash, ko‘chirish, nomini o‘zgartirish va o‘chirish usullari o‘rganiladi. Asosiy e’tibor `pathlib`, `os` va `shutil` modullarining amaliy imkoniyatlariga qaratiladi.

Bob yakunida talaba fayl tizimidagi obyektlar bilan ishlay olishi, katalog tuzilmasini dastur orqali yaratishi, fayllarni qidirishi va boshqarishi, shuningdek, o‘chirish kabi xavfli amallarni bajarishda ehtiyot choralariga rioya qilishi kerak.

### 5.1. `pathlib` moduli va `Path` obyektlari

Python’da fayl va katalog yo‘llari bilan ishlash uchun `pathlib` moduli qo‘llanadi. Uning `Path` sinfi yo‘lni obyekt sifatida ifodalaydi va fayl tizimida turli amallarni bajarishga yordam beradi.

**1-misol. Fayl va katalog yo‘llarini yaratish**

```python
from pathlib import Path

asosiy_katalog = Path("loyiha")
malumotlar_katalogi = asosiy_katalog / "data"
fayl_yoli = malumotlar_katalogi / "talabalar.txt"

print("Asosiy katalog:", asosiy_katalog)
print("Ma’lumotlar katalogi:", malumotlar_katalogi)
print("Fayl yo‘li:", fayl_yoli)
```

Natija:

```text
Asosiy katalog: loyiha
Ma’lumotlar katalogi: loyiha/data
Fayl yo‘li: loyiha/data/talabalar.txt
```

`Path` obyektlari yordamida yo‘l qismlari `/` operatori bilan birlashtiriladi. Bu usul operatsion tizimga mos yo‘l ajratgichlarini avtomatik tanlaydi.

`Path` obyektining foydali xususiyatlari:

- `name` — fayl yoki katalogning oxirgi nomi;
- `stem` — kengaytmasiz nom qismi;
- `suffix` — fayl kengaytmasi;
- `parent` — ota katalog;
- `suffixes` — bir nechta kengaytma qismlarini ro‘yxat shaklida qaytaradi.

**2-misol. Yo‘l qismlarini ajratib olish**

```python
from pathlib import Path

fayl = Path("loyiha/data/hisobot.txt")

print("To‘liq nom:", fayl.name)
print("Asosiy nom:", fayl.stem)
print("Kengaytma:", fayl.suffix)
print("Ota katalog:", fayl.parent)
```

Natija:

```text
To‘liq nom: hisobot.txt
Asosiy nom: hisobot
Kengaytma: .txt
Ota katalog: loyiha/data
```

Bu xususiyatlar fayl nomini tekshirish, uning kengaytmasini aniqlash yoki fayl joylashgan katalogni topishda foydalidir.

### 5.2. Fayl va katalog mavjudligini tekshirish

Fayl tizimida amal bajarishdan oldin kerakli fayl yoki katalog mavjudligini tekshirish muhim. Buning uchun quyidagi metodlar ishlatiladi:

- `exists()` — yo‘l mavjudligini tekshiradi;
- `is_file()` — yo‘l oddiy fayl ekanini tekshiradi;
- `is_dir()` — yo‘l katalog ekanini tekshiradi;
- `stat()` — fayl yoki katalog haqida tizim ma’lumotlarini qaytaradi.

**3-misol. Fayl holatini tekshirish**

```python
from pathlib import Path

yol = Path("loyiha/data/talabalar.txt")

if yol.exists():
    print("Yo‘l mavjud.")

    if yol.is_file():
        print("Bu fayl.")
    elif yol.is_dir():
        print("Bu katalog.")
else:
    print("Ko‘rsatilgan yo‘l topilmadi.")
```

Natija fayl tizimidagi haqiqiy holatga bog‘liq.

`exists()` faqat yo‘l mavjudligini bildiradi. Yo‘lning qanday obyekt ekanini aniqlash uchun `is_file()` yoki `is_dir()` metodidan foydalaniladi.

### 5.3. Katalog yaratish va uning tarkibini ko‘rish

Katalog yaratish uchun `Path.mkdir()` metodi qo‘llanadi.

Umumiy ko‘rinishi:

```python
Path("katalog_nomi").mkdir(
    parents=False,
    exist_ok=False
)
```

Parametrlar:

- `parents=True` — yo‘l tarkibidagi mavjud bo‘lmagan yuqori kataloglarni ham yaratadi;
- `exist_ok=True` — katalog oldindan mavjud bo‘lsa, xatolik yuzaga keltirmaydi.

**4-misol. Ichma-ich kataloglar yaratish**

```python
from pathlib import Path

katalog = Path("loyiha") / "natijalar" / "2026"

katalog.mkdir(parents=True, exist_ok=True)

print("Katalog yaratildi:", katalog)
```

Natija:

```text
Katalog yaratildi: loyiha/natijalar/2026
```

`parents=True` sababli `loyiha` yoki `natijalar` kataloglari avval mavjud bo‘lmasa ham ular yaratiladi. `exist_ok=True` esa oxirgi katalog mavjud bo‘lgan holatda `FileExistsError` yuzaga kelishining oldini oladi.

Katalog ichidagi fayl va kataloglar ro‘yxatini olish uchun `iterdir()` metodidan foydalaniladi.

**5-misol. Katalog tarkibini ko‘rish**

```python
from pathlib import Path

katalog = Path("loyiha")

if katalog.is_dir():
    for element in sorted(katalog.iterdir()):
        if element.is_file():
            print("Fayl:", element.name)
        elif element.is_dir():
            print("Katalog:", element.name)
else:
    print("Katalog mavjud emas.")
```

Natija katalogning haqiqiy tarkibiga bog‘liq. `iterdir()` faqat ko‘rsatilgan katalogning bevosita ichidagi elementlarni beradi; ichki kataloglarni avtomatik ravishda aylanib chiqmaydi.

Kerakli nom yoki kengaytmaga mos fayllarni topish uchun `glob()` metodidan foydalanish mumkin. Ichki kataloglarni ham qamrab olish uchun `rglob()` qo‘llanadi.

**6-misol. Katalogdagi barcha TXT fayllarni topish**

```python
from pathlib import Path

katalog = Path("loyiha")

for fayl in katalog.glob("*.txt"):
    print(fayl)
```

Natija katalogdagi `.txt` fayllarga bog‘liq.

Ichki kataloglarni ham qidirish:

```python
from pathlib import Path

katalog = Path("loyiha")

for fayl in katalog.rglob("*.txt"):
    print(fayl)
```

`glob("*.txt")` faqat berilgan katalogning bevosita ichida qidiradi, `rglob("*.txt")` esa ichki kataloglar bo‘ylab ham qidiradi.

### 5.4. Faylni nusxalash, ko‘chirish va nomini o‘zgartirish

Fayl tizimida ko‘p uchraydigan amallardan biri fayl nusxasini yaratishdir. Buning uchun `shutil` moduli va uning `copy()` hamda `copy2()` funksiyalaridan foydalaniladi.

- `shutil.copy(src, dst)` fayl mazmunini nusxalaydi va ruxsat atributlarining bir qismini ham saqlaydi;
- `shutil.copy2(src, dst)` fayl mazmuni bilan birga imkon qadar metadata, masalan, vaqt belgilarini ham saqlashga harakat qiladi.

**7-misol. Fayl nusxasini yaratish**

```python
from pathlib import Path
import shutil

manba = Path("loyiha/data/talabalar.txt")
nusxa = Path("loyiha/natijalar/talabalar_nusxa.txt")

if manba.is_file():
    nusxa.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(manba, nusxa)
    print("Fayl nusxalandi:", nusxa)
else:
    print("Nusxalanadigan fayl topilmadi.")
```

Natija:

```text
Fayl nusxalandi: loyiha/natijalar/talabalar_nusxa.txt
```

Yuqoridagi natija manba fayli mavjud bo‘lgan holat uchun keltirilgan. `copy2()` yangi fayl yaratadi yoki maqsad fayl mavjud bo‘lsa, uning mazmunini almashtirishi mumkin. Shu sababli maqsad yo‘lini tanlashda ehtiyot bo‘lish kerak.

Faylni boshqa joyga ko‘chirish uchun `shutil.move()` ishlatiladi. Ko‘chirish manba faylning joylashuvini o‘zgartiradi.

**8-misol. Faylni boshqa katalogga ko‘chirish**

```python
from pathlib import Path
import shutil

manba = Path("loyiha/data/hisobot.txt")
maqsad_katalog = Path("loyiha/arxiv")

if manba.is_file():
    maqsad_katalog.mkdir(parents=True, exist_ok=True)

    yangi_yol = maqsad_katalog / manba.name
    shutil.move(str(manba), str(yangi_yol))

    print("Fayl ko‘chirildi:", yangi_yol)
else:
    print("Ko‘chiriladigan fayl topilmadi.")
```

Natija:

```text
Fayl ko‘chirildi: loyiha/arxiv/hisobot.txt
```

`shutil.move()` funksiyasiga maqsad sifatida katalog berilsa, fayl shu katalog ichiga ko‘chirilishi mumkin. Misolda esa yangi fayl yo‘li aniq ko‘rsatildi.

Fayl nomini o‘zgartirish uchun `Path.rename()` metodidan foydalaniladi.

**9-misol. Fayl nomini o‘zgartirish**

```python
from pathlib import Path

eski_yol = Path("loyiha/data/eski_nomi.txt")
yangi_yol = Path("loyiha/data/yangi_nomi.txt")

if eski_yol.is_file():
    yangi_manzil = eski_yol.rename(yangi_yol)
    print("Yangi nom:", yangi_manzil.name)
else:
    print("Fayl topilmadi.")
```

Natija:

```text
Yangi nom: yangi_nomi.txt
```

`rename()` faylni shu katalog ichida boshqa nom bilan saqlash yoki boshqa katalogga yangi nom bilan ko‘chirish uchun ham ishlatilishi mumkin. Maqsad manzilda shu nomli fayl mavjud bo‘lsa, xatti-harakat operatsion tizimga bog‘liq farqlarga ega bo‘lishi mumkin. Shuning uchun amaliy dasturlarda maqsad yo‘lni oldindan tekshirish va kutilmagan almashtirishning oldini olish kerak.

### 5.5. Fayl va kataloglarni o‘chirish

Faylni o‘chirish uchun `Path.unlink()` metodi ishlatiladi. Bo‘sh katalogni o‘chirish uchun `Path.rmdir()` qo‘llanadi. Ichida fayl yoki boshqa kataloglar bo‘lgan katalogni rekursiv o‘chirish uchun `shutil.rmtree()` mavjud.

**Diqqat:** o‘chirish amallari ma’lumotni yo‘qotishi mumkin. Ayniqsa, `shutil.rmtree()` katalog ichidagi barcha tarkibni rekursiv tarzda o‘chiradi. Uni faqat aniq tekshirilgan katalogga qo‘llash kerak. Muhim fayllar ustida tajriba o‘tkazmang; alohida sinov katalogidan foydalaning.

**10-misol. Faylni o‘chirish**

```python
from pathlib import Path

fayl = Path("loyiha/natijalar/eski_hisobot.txt")

if fayl.is_file():
    fayl.unlink()
    print("Fayl o‘chirildi.")
else:
    print("O‘chiriladigan fayl topilmadi.")
```

`unlink()` faylni o‘chiradi. Agar fayl mavjud bo‘lmasa, odatda `FileNotFoundError` yuzaga keladi. `unlink(missing_ok=True)` shakli esa fayl yo‘q bo‘lgan holatda xatolik chiqarmaslik uchun ishlatilishi mumkin.

**11-misol. Bo‘sh katalogni o‘chirish**

```python
from pathlib import Path

katalog = Path("loyiha/vaqtinchalik")

if katalog.is_dir():
    katalog.rmdir()
    print("Bo‘sh katalog o‘chirildi.")
else:
    print("Katalog topilmadi.")
```

`rmdir()` faqat bo‘sh katalogni o‘chiradi. Agar katalog ichida fayl yoki boshqa katalog bo‘lsa, `OSError` yuzaga keladi.

**12-misol. Katalog tarkibini rekursiv o‘chirish**

Quyidagi kod faqat maxsus sinov katalogi uchun mo‘ljallangan:

```python
from pathlib import Path
import shutil

sinov_katalogi = Path("sinov_uchun_ochiriladi")

if sinov_katalogi.is_dir():
    tasdiq = input(
        "Ushbu katalog va uning tarkibini o‘chirish uchun YES deb yozing: "
    )

    if tasdiq == "YES":
        shutil.rmtree(sinov_katalogi)
        print("Sinov katalogi o‘chirildi.")
    else:
        print("O‘chirish bekor qilindi.")
else:
    print("Sinov katalogi mavjud emas.")
```

Ushbu misolda tasdiqlash talab qilinadi. Haqiqiy loyihalarda foydalanuvchi kiritgan yo‘lni tekshirmasdan rekursiv o‘chirishga uzatish xavfli. Katalogning aynan kerakli loyiha ichida ekanini, uning nomini va tarkibini tekshirish lozim.

### 5.6. `os` va `shutil` modullarining asosiy imkoniyatlari

`pathlib` fayl va katalog yo‘llarini obyektlar orqali boshqarish uchun qulay. `os` moduli operatsion tizim bilan bog‘liq amallarni, `shutil` esa fayl va kataloglarni yuqori darajada boshqarish operatsiyalarini taqdim etadi.

`os` modulining ayrim foydali funksiyalari:

| Funksiya                           | Vazifasi                                         |
| ---------------------------------- | ------------------------------------------------ |
| `os.getcwd()`                      | Joriy ishchi katalogni aniqlash                  |
| `os.listdir(path)`                 | Katalog tarkibini nomlar ro‘yxati sifatida olish |
| `os.makedirs(path, exist_ok=True)` | Ichma-ich kataloglarni yaratish                  |
| `os.remove(path)`                  | Faylni o‘chirish                                 |
| `os.rename(src, dst)`              | Fayl yoki katalog nomini o‘zgartirish            |

`shutil` modulining ayrim funksiyalari:

| Funksiya            | Vazifasi                                            |
| ------------------- | --------------------------------------------------- |
| `shutil.copy()`     | Fayl mazmunini nusxalash                            |
| `shutil.copy2()`    | Faylni metadata bilan birga nusxalashga urinish     |
| `shutil.copytree()` | Katalogni rekursiv nusxalash                        |
| `shutil.move()`     | Fayl yoki katalogni ko‘chirish                      |
| `shutil.rmtree()`   | Katalogni ichidagi tarkibi bilan rekursiv o‘chirish |

**13-misol.** **`os`** **yordamida joriy katalog va uning tarkibini ko‘rish**

```python
import os

print("Joriy katalog:", os.getcwd())

elementlar = os.listdir(".")

for element in elementlar:
    print(element)
```

Natija kompyuterdagi joriy katalog tarkibiga bog‘liq. `os.listdir(".")` joriy katalogdagi element nomlarini qaytaradi.

**14-misol.** **`shutil.copytree()`** **yordamida katalog nusxasini yaratish**

```python
from pathlib import Path
import shutil

manba = Path("loyiha/data")
nusxa = Path("loyiha/data_nusxa")

if manba.is_dir() and not nusxa.exists():
    shutil.copytree(manba, nusxa)
    print("Katalog nusxalandi.")
else:
    print("Manba katalog mavjud emas yoki nusxa katalogi oldindan bor.")
```

`copytree()` katalog va uning ichidagi fayl hamda ichki kataloglarni rekursiv nusxalaydi. Standart holatda maqsad katalog mavjud bo‘lmasligi kerak. Mavjud katalogga qo‘shib nusxalash kerak bo‘lsa, `dirs_exist_ok=True` parametridan foydalanish mumkin; bunda mavjud fayllar ustidan yozilishi ehtimoli bor.

**Qaysi moduldan foydalanish ma’qul?**

- Yo‘l yaratish, tekshirish, katalog tarkibini ko‘rish va fayl nomlari bilan ishlashda — `pathlib`.
- Operatsion tizimning joriy katalogi yoki ayrim tizim funksiyalari bilan ishlashda — `os`.
- Fayl va kataloglarni nusxalash, ko‘chirish yoki rekursiv o‘chirishda — `shutil`.

Yangi Python dasturlarida yo‘llarni ifodalash uchun ko‘pincha `pathlib` tanlanadi. Biroq `os` va `shutil` modullarini bilish fayl tizimi bilan bog‘liq kengroq vazifalarni bajarishda foydalidir.

### Bob bo‘yicha xulosa

Python’da fayl tizimini boshqarishda `pathlib`, `os` va `shutil` modullari muhim o‘rin tutadi. `Path` obyektlari yordamida fayl yo‘llari yaratiladi, ularning qismlari ajratiladi va mavjudligi tekshiriladi. `mkdir()` katalog yaratadi, `iterdir()` uning tarkibini ko‘rsatadi, `glob()` va `rglob()` esa mos fayllarni qidiradi.

Fayllarni nusxalash uchun `shutil.copy()` yoki `copy2()`, ko‘chirish uchun `shutil.move()`, nomini o‘zgartirish uchun `Path.rename()` ishlatiladi. Fayllar `unlink()`, bo‘sh kataloglar `rmdir()` orqali o‘chiriladi. Katalogni ichidagi barcha tarkibi bilan o‘chirish uchun `shutil.rmtree()` mavjud, ammo bu amalni bajarishda alohida ehtiyotkorlik talab qilinadi.

`pathlib` yo‘llar bilan ishlashni qulaylashtiradi, `os` operatsion tizim bilan bog‘liq imkoniyatlarni beradi, `shutil` esa fayl va kataloglarni yuqori darajada boshqarishga xizmat qiladi.

### Nazorat savollari

1. `pathlib` modulidagi `Path` sinfi nima uchun ishlatiladi?
2. `mkdir()` metodidagi `parents=True` va `exist_ok=True` parametrlari qanday vazifalarni bajaradi?
3. `iterdir()`, `glob()` va `rglob()` metodlarining farqi nimada?
4. Faylni `copy()` va `copy2()` yordamida nusxalash orasidagi farq nima? `shutil.move()` qanday vazifani bajaradi?
5. `unlink()` va `rmdir()` metodlari qanday farqlanadi?
6. Nima sababdan `shutil.rmtree()` funksiyasidan foydalanishda ehtiyot bo‘lish kerak?

### Amaliy topshiriqlar

**1-topshiriq.** `pathlib` yordamida `oquv_loyiha` nomli katalog va uning ichida `data`, `hisobot`, `arxiv` kataloglarini yarating.

**2-topshiriq.** Berilgan katalog ichidagi barcha elementlarni chiqaring. Har bir element faylmi yoki katalogmi ekanini alohida ko‘rsating.

**3-topshiriq.** Berilgan katalog va uning ichki kataloglaridan barcha `.txt` fayllarni `rglob()` yordamida toping.

**4-topshiriq.** `shutil.copy2()` yordamida matnli fayldan nusxa yarating. Manba va nusxa fayllarining mavjudligini tekshiring.

**5-topshiriq.** Faylni bir katalogdan boshqasiga `shutil.move()` yordamida ko‘chiring. Ko‘chirishdan oldin maqsad katalog mavjudligini tekshiring yoki uni yarating.

**6-topshiriq.** Sinov katalogini va uning ichidagi fayllarni `shutil.rmtree()` yordamida o‘chirish dasturini yozing. O‘chirishdan oldin foydalanuvchidan aniq tasdiq talab qiling.

## 6-bob. CSV formatidagi jadvalli ma’lumotlar bilan ishlash

### Bobning maqsadi

Ushbu bobda jadval ko‘rinishidagi ma’lumotlarni CSV formatida saqlash, Python’da ularni o‘qish va yozish, satrlarni ro‘yxat hamda lug‘at ko‘rinishida qayta ishlash usullari o‘rganiladi. Buning uchun Python standart kutubxonasidagi `csv` modulidan foydalaniladi. Shuningdek, CSV fayldagi qiymatlarni saralash, filtrlash, sonli qiymatlarni hisoblash va natijalarni yangi faylga saqlash ko‘rib chiqiladi.

Bob yakunida talaba CSV fayl tuzilishini tushuntira olishi, `csv.reader()`, `csv.writer()`, `DictReader` va `DictWriter` vositalaridan foydalana olishi hamda jadval ma’lumotlarini Python dasturida qayta ishlashi kerak.

### 6.1. CSV formati va uning tuzilishi

**CSV (Comma-Separated Values)** — jadval ko‘rinishidagi ma’lumotlarni oddiy matn shaklida saqlash uchun ishlatiladigan format. CSV faylida odatda har bir satr jadvalning bitta yozuviga, satr ichidagi qiymatlar esa ustunlarga mos keladi. Qiymatlar ko‘pincha vergul bilan ajratiladi.

Masalan, quyidagi ma’lumotlar talabalar jadvalini ifodalaydi:

```javascript
Ism,Familiya,Guruh,Baho
Ali,Karimov,DI-101,5
Vali,Salimov,DI-101,4
Zarina,Azizova,DI-102,5
```

Bu jadvalda:

- birinchi satr ustun nomlarini bildiradi;
- keyingi satrlar talabalar haqidagi yozuvlarni ifodalaydi;
- vergul qiymatlarni bir-biridan ajratadi.

CSV fayli oddiy matn bo‘lgani sababli uni matn muharririda ham ochish mumkin. Biroq qiymat ichida vergul, qo‘shtirnoq yoki yangi satr belgisi bo‘lsa, ularni to‘g‘ri ajratish uchun maxsus qoidalarga rioya qilish kerak. Python’ning `csv` moduli bunday holatlarni to‘g‘ri qayta ishlashga yordam beradi.

CSV formati yagona ajratgich bilan cheklanmaydi. Amaliyotda nuqtali vergul (`;`) yoki tabulyatsiya kabi ajratgichlardan ham foydalanilishi mumkin. Ajratgichni `delimiter` parametri orqali ko‘rsatish mumkin.

**Muhim:** CSV faylidagi qiymatlar o‘qilganda odatda satr (`str`) sifatida olinadi. Masalan, `"5"` qiymati avtomatik ravishda butun son `5` ga aylantirilmaydi. Sonli hisoblash kerak bo‘lsa, qiymatni `int()` yoki `float()` orqali mos turga o‘tkazish zarur.

### 6.2. `csv.reader()` orqali jadval ma’lumotlarini o‘qish

CSV faylni satrlar va ustunlar ko‘rinishida o‘qish uchun `csv.reader()` ishlatiladi. U fayl obyektini qabul qiladi va har bir satrni qiymatlar ro‘yxati sifatida qaytaradi.

CSV faylni ochishda quyidagi shakldan foydalanish tavsiya etiladi:

```python
import csv

with open("talabalar.csv", "r", encoding="utf-8", newline="") as fayl:
    reader = csv.reader(fayl)

    for qator in reader:
        print(qator)
```

Bu yerda:

- `import csv` — CSV bilan ishlash modulini ulaydi;
- `encoding="utf-8"` — matnning UTF-8 kodlashida o‘qilishini belgilaydi;
- `newline=""` — CSV moduli satr yakunlarini o‘zi to‘g‘ri boshqarishi uchun ishlatiladi;
- `csv.reader(fayl)` — fayldan jadval satrlarini o‘qish obyektini yaratadi.

**1-misol. CSV faylni o‘qish**

Avval `talabalar.csv` nomli faylda quyidagi ma’lumotlar mavjud deb olamiz:

```javascript
Ism,Familiya,Guruh,Baho
Ali,Karimov,DI-101,5
Vali,Salimov,DI-101,4
Zarina,Azizova,DI-102,5
```

Dastur:

```python
import csv

with open("talabalar.csv", "r", encoding="utf-8", newline="") as fayl:
    reader = csv.reader(fayl)

    for qator in reader:
        print(qator)
```

Natija:

```text
['Ism', 'Familiya', 'Guruh', 'Baho']
['Ali', 'Karimov', 'DI-101', '5']
['Vali', 'Salimov', 'DI-101', '4']
['Zarina', 'Azizova', 'DI-102', '5']
```

Ko‘rinib turibdiki, har bir satr alohida ro‘yxatga aylantirildi. Ro‘yxat elementlariga indeks orqali murojaat qilish mumkin. Masalan, `qator[0]` birinchi ustundagi qiymatni bildiradi.

**2-misol. Sarlavha satrini ajratib, qolgan yozuvlarni o‘qish**

```python
import csv

with open("talabalar.csv", "r", encoding="utf-8", newline="") as fayl:
    reader = csv.reader(fayl)

    sarlavha = next(reader, None)
    print("Ustunlar:", sarlavha)

    for qator in reader:
        print("Talaba:", qator[0], qator[1])
```

Natija:

```text
Ustunlar: ['Ism', 'Familiya', 'Guruh', 'Baho']
Talaba: Ali Karimov
Talaba: Vali Salimov
Talaba: Zarina Azizova
```

`next(reader, None)` birinchi satrni oladi. Fayl bo‘sh bo‘lsa, `None` qaytariladi. Shu orqali sarlavha satrini ma’lumot yozuvlaridan ajratish mumkin.

Agar CSV faylda verguldan boshqa ajratgich ishlatilgan bo‘lsa, `delimiter` parametrini belgilash kerak.

**3-misol. Nuqtali vergul bilan ajratilgan CSV faylni o‘qish**

Fayl tarkibi:

```javascript
Ism;Familiya;Baho
Ali;Karimov;5
Vali;Salimov;4
```

Dastur:

```python
import csv

with open("baholar.csv", "r", encoding="utf-8", newline="") as fayl:
    reader = csv.reader(fayl, delimiter=";")

    for qator in reader:
        print(qator)
```

Natija:

```text
['Ism', 'Familiya', 'Baho']
['Ali', 'Karimov', '5']
['Vali', 'Salimov', '4']
```

Ajratgich faylning haqiqiy tuzilishiga mos tanlanishi kerak. Agar fayl nuqtali vergul bilan ajratilgan bo‘lsa, standart vergul ajratgichi noto‘g‘ri natija berishi mumkin.

### 6.3. `csv.writer()` orqali jadval ma’lumotlarini yozish

CSV faylga jadval ma’lumotlarini yozish uchun `csv.writer()` ishlatiladi. U fayl obyektiga bog‘langan yozuvchi obyektni qaytaradi. Jadval satrlari `writerow()` yoki `writerows()` metodlari yordamida yoziladi.

- `writerow()` — bitta satrni yozadi;
- `writerows()` — bir nechta satrni ketma-ket yozadi.

CSV faylni yozish rejimida ochishda ham `newline=""` ko‘rsatish tavsiya etiladi.

**4-misol. CSV faylga bitta satr yozish**

```python
import csv

with open("fanlar.csv", "w", encoding="utf-8", newline="") as fayl:
    writer = csv.writer(fayl)

    writer.writerow(["Fan", "Soat", "Kredit"])
    writer.writerow(["Python", 60, 4])

print("CSV fayl yaratildi.")
```

Fayl tarkibi:

```javascript
Fan,Soat,Kredit
Python,60,4
```

Birinchi `writerow()` sarlavhani, ikkinchisi esa jadvalning bitta yozuvini saqladi.

**5-misol. Bir nechta satrni** **`writerows()`** **orqali yozish**

```python
import csv

talabalar = [
    ["Ism", "Guruh", "Baho"],
    ["Ali", "DI-101", 5],
    ["Vali", "DI-101", 4],
    ["Zarina", "DI-102", 5]
]

with open("natijalar.csv", "w", encoding="utf-8", newline="") as fayl:
    writer = csv.writer(fayl)
    writer.writerows(talabalar)

print("Talabalar jadvali saqlandi.")
```

Fayl tarkibi:

```javascript
Ism,Guruh,Baho
Ali,DI-101,5
Vali,DI-101,4
Zarina,DI-102,5
```

`writerows()` ga satrlar ketma-ketligi uzatiladi. Har bir ichki ro‘yxat CSV faylining alohida satri sifatida yoziladi.

Agar faylga mavjud ma’lumotlarni saqlagan holda yangi yozuv qo‘shish kerak bo‘lsa, faylni `a` rejimida ochish mumkin.

**6-misol. CSV fayl oxiriga yangi yozuv qo‘shish**

```python
import csv

yangi_talaba = ["Malika", "DI-103", 5]

with open("natijalar.csv", "a", encoding="utf-8", newline="") as fayl:
    writer = csv.writer(fayl)
    writer.writerow(yangi_talaba)

print("Yangi talaba jadvalga qo‘shildi.")
```

Bu dastur mavjud yozuvlarni o‘chirmasdan yangi satr qo‘shadi. Agar fayl mavjud bo‘lmasa, `a` rejimi uni yaratadi. Ushbu misolda sarlavha qayta yozilmaydi, chunki faylda sarlavha allaqachon bor deb hisoblangan.

CSV formatida qiymatlar ichida ajratgich, qo‘shtirnoq yoki yangi satr belgisi qatnashishi mumkin. `csv` moduli bunday qiymatlarni kerakli tarzda qo‘shtirnoqqa oladi va o‘qishda qayta ajratadi.

**7-misol. Qiymat ichida vergul qatnashgan yozuv**

```python
import csv

qator = ["Ali", "Toshkent, Yunusobod", "DI-101"]

with open("manzillar.csv", "w", encoding="utf-8", newline="") as fayl:
    writer = csv.writer(fayl)
    writer.writerow(["Ism", "Manzil", "Guruh"])
    writer.writerow(qator)

print("Manzil ma’lumoti saqlandi.")
```

CSV fayl tarkibi:

```javascript
Ism,Manzil,Guruh
Ali,"Toshkent, Yunusobod",DI-101
```

Manzil ichida vergul mavjud bo‘lgani uchun CSV yozuvchisi ushbu maydonni qo‘shtirnoq ichida saqladi. Shu sababli uni oddiy `split(",")` bilan ajratish ishonchli emas; CSV fayllarni `csv` moduli bilan o‘qish kerak.

### 6.4. `DictReader` va `DictWriter` bilan ishlash

`csv.reader()` satrlarni ro‘yxat ko‘rinishida qaytaradi. Lekin katta jadvallarda ustun indekslarini yodda saqlash noqulay bo‘lishi mumkin. Bunday holatda `csv.DictReader` qulay: u har bir yozuvni ustun nomlari kalit bo‘lgan lug‘at (`dict`) ko‘rinishida qaytaradi.

Masalan, quyidagi CSV jadvalida:

```javascript
Ism,Guruh,Baho
Ali,DI-101,5
Vali,DI-102,4
```

`DictReader` birinchi satrni ustun nomlari sifatida ishlatadi. Keyingi satrlar esa quyidagiga o‘xshash lug‘atlarga aylanadi:

```python
{"Ism": "Ali", "Guruh": "DI-101", "Baho": "5"}
```

**8-misol.** **`DictReader`** **orqali CSV faylni o‘qish**

```python
import csv

with open("natijalar.csv", "r", encoding="utf-8", newline="") as fayl:
    reader = csv.DictReader(fayl)

    for talaba in reader:
        print(
            talaba["Ism"],
            talaba["Guruh"],
            talaba["Baho"]
        )
```

Natija:

```text
Ali DI-101 5
Vali DI-101 4
Zarina DI-102 5
```

Bu usulda ma’lumotlarga ustun nomi orqali murojaat qilinadi. `DictReader` qaytargan qiymatlar ham odatda satr turida bo‘ladi. Hisoblash zarur bo‘lganda ularni songa aylantirish kerak.

CSV faylga lug‘atlar asosida yozish uchun `csv.DictWriter` ishlatiladi. Unda ustunlar tartibi `fieldnames` parametri orqali belgilanadi.

Asosiy metodlari:

- `writeheader()` — ustun nomlarini birinchi satrga yozadi;
- `writerow()` — bitta lug‘atni yozadi;
- `writerows()` — lug‘atlar ketma-ketligini yozadi.

**9-misol.** **`DictWriter`** **orqali jadval yaratish**

```python
import csv

talabalar = [
    {"Ism": "Ali", "Guruh": "DI-101", "Baho": 5},
    {"Ism": "Vali", "Guruh": "DI-102", "Baho": 4},
    {"Ism": "Zarina", "Guruh": "DI-101", "Baho": 5}
]

ustunlar = ["Ism", "Guruh", "Baho"]

with open("talabalar_lugat.csv", "w", encoding="utf-8", newline="") as fayl:
    writer = csv.DictWriter(fayl, fieldnames=ustunlar)

    writer.writeheader()
    writer.writerows(talabalar)

print("Lug‘atlar asosida CSV fayl yaratildi.")
```

Fayl tarkibi:

```javascript
Ism,Guruh,Baho
Ali,DI-101,5
Vali,DI-102,4
Zarina,DI-101,5
```

`fieldnames` ustunlar nomi va ularning faylda qanday tartibda yozilishini belgilaydi. Lug‘atda ko‘rsatilmagan ustun qiymati standart holatda bo‘sh yoziladi. `fieldnames` da ko‘rsatilmagan qo‘shimcha kalitlar mavjud bo‘lsa, standart holatda `ValueError` yuzaga keladi.

**10-misol.** **`DictReader`** **orqali o‘qilgan ma’lumotdan foydalanib yangi CSV yaratish**

```python
import csv

with open("talabalar.csv", "r", encoding="utf-8", newline="") as manba:
    reader = csv.DictReader(manba)

    with open("tanlangan_talabalar.csv", "w", encoding="utf-8", newline="") as natija:
        ustunlar = reader.fieldnames
        writer = csv.DictWriter(natija, fieldnames=ustunlar)

        writer.writeheader()

        for talaba in reader:
            if talaba["Guruh"] == "DI-101":
                writer.writerow(talaba)

print("Tanlangan talabalar alohida faylga yozildi.")
```

Bu dastur `DI-101` guruhiga mansub talabalarni ajratib, yangi CSV faylga yozadi. `reader.fieldnames` manba fayldagi sarlavhalarni saqlaydi.

### 6.5. CSV ma’lumotlarini ro‘yxat va lug‘atlarda saqlash

CSV fayldan olingan ma’lumotlarni keyingi qayta ishlash uchun ro‘yxat yoki lug‘atda saqlash mumkin. Tanlov vazifaga bog‘liq:

- indekslar bilan ishlash qulay bo‘lsa, ro‘yxatlar mos keladi;
- ustun nomlari orqali murojaat qilish kerak bo‘lsa, lug‘atlar qulay;
- katta fayllarda ma’lumotlarni birdan xotiraga yig‘masdan, oqim bo‘yicha qayta ishlash ma’qul.

**11-misol. CSV ma’lumotlarini ro‘yxatga yig‘ish**

```python
import csv

talabalar = []

with open("talabalar.csv", "r", encoding="utf-8", newline="") as fayl:
    reader = csv.reader(fayl)

    sarlavha = next(reader, None)

    for qator in reader:
        talabalar.append(qator)

print("Sarlavha:", sarlavha)
print("Talabalar:", talabalar)
```

Natija:

```text
Sarlavha: ['Ism', 'Familiya', 'Guruh', 'Baho']
Talabalar: [['Ali', 'Karimov', 'DI-101', '5'], ['Vali', 'Salimov', 'DI-101', '4'], ['Zarina', 'Azizova', 'DI-102', '5']]
```

Bu usul kichik va o‘rtacha hajmdagi jadvallar uchun qulay. Biroq juda katta faylning barcha satrlarini ro‘yxatga yig‘ish xotira sarfini oshiradi.

**12-misol. CSV ma’lumotlarini lug‘atlar ro‘yxatida saqlash**

```python
import csv

talabalar = []

with open("talabalar.csv", "r", encoding="utf-8", newline="") as fayl:
    reader = csv.DictReader(fayl)

    for qator in reader:
        talabalar.append(dict(qator))

for talaba in talabalar:
    print(talaba["Ism"], talaba["Baho"])
```

Natija:

```text
Ali 5
Vali 4
Zarina 5
```

Bu yerda har bir yozuv lug‘at ko‘rinishida saqlanadi. `dict(qator)` orqali `DictReader` qaytargan lug‘atning oddiy nusxasi ro‘yxatga qo‘shiladi.

CSV qiymatlari dastlab satr bo‘lishini yana bir bor eslatamiz. Masalan, `Baho` maydonidagi `"5"` qiymatini sonli taqqoslash yoki hisoblashda `int(talaba["Baho"])` orqali butun songa aylantirish kerak.

### 6.6. Jadval ma’lumotlarini filtrlash, hisoblash va qayta ishlash

CSV fayldagi ma’lumotlarni o‘qish bilan bir qatorda ularni shart asosida tanlash, sonli qiymatlarni hisoblash va natijani boshqa faylga yozish ham mumkin.

Bunday vazifalarda:

1. CSV fayl `DictReader` orqali o‘qiladi.
2. Kerakli maydonlar lug‘at kalitlari orqali olinadi.
3. Sonli qiymatlar mos turga aylantiriladi.
4. Shartlar tekshiriladi va natijalar hisoblanadi.
5. Kerak bo‘lsa, yangi CSV faylga saqlanadi.

**13-misol. Muayyan guruh talabalarini filtrlash**

```python
import csv

with open("talabalar.csv", "r", encoding="utf-8", newline="") as fayl:
    reader = csv.DictReader(fayl)

    for talaba in reader:
        if talaba["Guruh"] == "DI-101":
            print(
                talaba["Ism"],
                talaba["Familiya"],
                talaba["Baho"]
            )
```

Natija:

```text
Ali Karimov 5
Vali Salimov 4
```

Bu misolda faqat `DI-101` guruhidagi yozuvlar ekranga chiqariladi. Filtrlash uchun `if` sharti ishlatildi.

**14-misol. Baholar o‘rtacha qiymatini hisoblash**

```python
import csv

yigindi = 0
soni = 0

with open("talabalar.csv", "r", encoding="utf-8", newline="") as fayl:
    reader = csv.DictReader(fayl)

    for talaba in reader:
        baho = int(talaba["Baho"])
        yigindi += baho
        soni += 1

if soni > 0:
    ortacha = yigindi / soni
    print("Talabalar soni:", soni)
    print("O‘rtacha baho:", round(ortacha, 2))
else:
    print("Jadvalda ma’lumot mavjud emas.")
```

Natija:

```text
Talabalar soni: 3
O‘rtacha baho: 4.67
```

`int()` orqali baholar son turiga aylantirildi. `soni > 0` sharti bo‘sh jadvalda nolga bo‘lish xatoligining oldini oladi.

**15-misol. Shartga mos yozuvlarni yangi CSV faylga saqlash**

```python
import csv

with open("talabalar.csv", "r", encoding="utf-8", newline="") as manba:
    reader = csv.DictReader(manba)

    with open("yuqori_baholar.csv", "w", encoding="utf-8", newline="") as natija:
        ustunlar = reader.fieldnames
        writer = csv.DictWriter(natija, fieldnames=ustunlar)

        writer.writeheader()

        for talaba in reader:
            if int(talaba["Baho"]) >= 5:
                writer.writerow(talaba)

print("Yuqori baholi talabalar alohida faylga yozildi.")
```

Dastur bahosi 5 yoki undan yuqori bo‘lgan yozuvlarni yangi faylga saqlaydi. Bu yerda sarlavha ham qayta yoziladi.

**16-misol. CSV fayldagi eng yuqori bahoni aniqlash**

```python
import csv

eng_yuqori = None
eng_yuqori_talaba = None

with open("talabalar.csv", "r", encoding="utf-8", newline="") as fayl:
    reader = csv.DictReader(fayl)

    for talaba in reader:
        baho = int(talaba["Baho"])

        if eng_yuqori is None or baho > eng_yuqori:
            eng_yuqori = baho
            eng_yuqori_talaba = talaba["Ism"]

if eng_yuqori is not None:
    print("Eng yuqori baho:", eng_yuqori)
    print("Talaba:", eng_yuqori_talaba)
else:
    print("Jadvalda ma’lumot yo‘q.")
```

Natija:

```text
Eng yuqori baho: 5
Talaba: Ali
```

Agar eng yuqori baho bir nechta talabada bir xil bo‘lsa, ushbu dastur birinchi uchragan talabani ko‘rsatadi. Barcha talabalarni aniqlash uchun alohida ro‘yxat yuritish kerak bo‘ladi.

**CSV bilan ishlashda e’tibor beriladigan jihatlar**

- Faylni ochishda odatda `encoding="utf-8"` va `newline=""` parametrlarini ko‘rsating.
- Ustunlar tartibi va nomlari manba fayldagi tuzilishga mos bo‘lishi kerak.
- CSV dan o‘qilgan qiymatlar odatda satr ko‘rinishida bo‘ladi; sonli amallardan oldin turini o‘zgartiring.
- Ajratgich vergul bo‘lmasa, `delimiter` parametrini moslang.
- Qiymat ichida vergul, qo‘shtirnoq yoki yangi satr bo‘lsa, oddiy `split()` bilan ajratmang; `csv` modulidan foydalaning.
- Faylda kutilmagan bo‘sh qiymatlar yoki noto‘g‘ri sonli qiymatlar bo‘lishi mumkin. Katta amaliy dasturlarda ularni tekshirish va xatoliklarni qayta ishlash kerak.
- Juda katta CSV fayllarini birdan ro‘yxatga yig‘ish o‘rniga, `reader` yoki `DictReader` bo‘yicha ketma-ket ishlash xotira sarfini kamaytiradi.

### Bob bo‘yicha xulosa

CSV — jadval ma’lumotlarini matn ko‘rinishida saqlash uchun qulay format. Python’da CSV fayllar bilan ishlash uchun standart `csv` moduli ishlatiladi. `csv.reader()` satrlarni ro‘yxatlar ko‘rinishida o‘qiydi, `csv.writer()` esa ro‘yxatlar yoki boshqa satrlar ketma-ketligini faylga yozadi.

Ustun nomlari orqali murojaat qilish uchun `DictReader` va `DictWriter` qulay. `DictReader` har bir yozuvni lug‘at shaklida qaytaradi, `DictWriter` esa lug‘atlarni belgilangan ustunlar bo‘yicha CSV faylga yozadi. `writeheader()` sarlavhani yaratadi.

CSV dan o‘qilgan qiymatlar odatda satr bo‘lgani sababli sonli hisoblashdan oldin `int()` yoki `float()` yordamida turini o‘zgartirish zarur. Jadval ma’lumotlarini filtrlash, o‘rtacha qiymat va eng yuqori qiymatni aniqlash, natijalarni yangi faylga yozish mumkin. To‘g‘ri ishlash uchun `encoding="utf-8"`, `newline=""` va kerakli `delimiter` parametrlarini tanlash muhim.

### Nazorat savollari

1. CSV formati nima va unda satr hamda ustunlar qanday ifodalanadi?
2. `csv.reader()` qanday ma’lumot tuzilmasini qaytaradi? `next(reader, None)` nima maqsadda ishlatiladi?
3. `csv.writer()` obyektining `writerow()` va `writerows()` metodlari qanday farqlanadi?
4. CSV faylni ochishda `newline=""` parametridan nima uchun foydalaniladi?
5. `DictReader` va `DictWriter` ning afzalligi nimada?
6. CSV fayldan o‘qilgan sonli qiymatlarni nima sababdan `int()` yoki `float()` ga aylantirish kerak?

### Amaliy topshiriqlar

**1-topshiriq.** `talabalar.csv` faylini `csv.reader()` yordamida o‘qing. Har bir satrni alohida ro‘yxat sifatida ekranga chiqaring.

**2-topshiriq.** Kamida 5 ta yozuvdan iborat talabalar ro‘yxatini yarating. `writerows()` yordamida sarlavha va yozuvlarni CSV faylga saqlang.

**3-topshiriq.** Manzil yoki izoh ustunida vergul qatnashadigan CSV fayl yarating. Uni `csv.reader()` bilan o‘qib, qiymatlar to‘g‘ri ajratilganini tekshiring.

**4-topshiriq.** `DictReader` yordamida talabalar faylini o‘qing. Har bir talabaning ism, guruh va bahosini ustun nomlari orqali chiqaring.

**5-topshiriq.** CSV fayldan ma’lum bir guruhga tegishli talabalarni ajratib, yangi CSV faylga saqlang.

**6-topshiriq.** CSV fayldagi baholarni son turiga aylantirib, o‘rtacha bahoni hisoblang. Fayl bo‘sh bo‘lishi mumkinligini ham hisobga oling.

## 7-bob. Fayllar bilan ishlash bo‘yicha kompleks amaliy mashg‘ulot

### Bobning maqsadi

Ushbu bobda avvalgi boblarda o‘rganilgan fayl operatsiyalari yagona amaliy vazifalar orqali mustahkamlanadi. Matnli fayllarni o‘qish va yozish, kataloglarni boshqarish, CSV jadvalidan ma’lumotlarni olish, ularni tekshirish, filtrlash, hisoblash va natijalarni yangi fayllarda saqlash amallari birlashtiriladi.

Bob yakunida talaba fayllar bilan ishlaydigan kichik amaliy dastur tuza olishi, ma’lumotlarni fayldan o‘qib qayta ishlashi, natijalarni matnli va CSV formatlarida saqlashi hamda xatoliklar yuz berganda dastur ishini to‘g‘ri boshqarishi kerak.

### 7.1. Matnli fayllar bilan amaliy topshiriqlar

Matnli fayllar hisobot, kundalik, izoh, jurnal va oddiy ro‘yxatlarni saqlashda qo‘llanadi. Ushbu bo‘limda fayldagi ma’lumotlarni izlash, hisoblash va natijani boshqa faylga yozish bo‘yicha amaliy misollar bajariladi.

**1-misol. Matnli fayldagi satrlar va belgilar sonini aniqlash**

Dastur `matn.txt` faylini satrma-satr o‘qiydi va satrlar soni hamda jami belgilar miqdorini hisoblaydi.

```python
from pathlib import Path

fayl_yoli = Path("matn.txt")

satrlar_soni = 0
belgilar_soni = 0

if fayl_yoli.is_file():
    with fayl_yoli.open("r", encoding="utf-8") as fayl:
        for satr in fayl:
            satrlar_soni += 1
            belgilar_soni += len(satr)

    print("Satrlar soni:", satrlar_soni)
    print("Belgilar soni:", belgilar_soni)
else:
    print("matn.txt fayli topilmadi.")
```

Natija fayl mazmuniga bog‘liq. Ushbu dastur yangi satr belgilarini ham belgilar soniga qo‘shadi, chunki `len(satr)` satr tarkibidagi barcha belgilarni hisoblaydi.

Agar yangi satr belgilarini hisobga olmaslik kerak bo‘lsa, `len(satr.rstrip("\\r\\n"))` dan foydalanish mumkin.

**2-misol. Matnli fayldan kerakli so‘zni qidirish**

```python
from pathlib import Path

fayl_yoli = Path("maqola.txt")
qidirilayotgan = input("Qidiriladigan so‘zni kiriting: ").strip().lower()

if not qidirilayotgan:
    print("Qidiruv so‘zi bo‘sh bo‘lmasligi kerak.")
elif not fayl_yoli.is_file():
    print("Maqola fayli topilmadi.")
else:
    topilgan_satrlar = []

    with fayl_yoli.open("r", encoding="utf-8") as fayl:
        for raqam, satr in enumerate(fayl, start=1):
            if qidirilayotgan in satr.lower():
                topilgan_satrlar.append((raqam, satr.rstrip()))

    if topilgan_satrlar:
        for raqam, satr in topilgan_satrlar:
            print(f"{raqam}-satr: {satr}")
    else:
        print("So‘z faylda topilmadi.")
```

Bu dastur katta-kichik harflarni farqlamasdan so‘z qidiradi. Natijada qidirilayotgan so‘z qatnashgan satrlarning tartib raqami va mazmuni chiqariladi.

**3-misol. Bir matnli fayldan ikkinchi faylga nusxa ko‘chirish**

```python
from pathlib import Path

manba = Path("manba.txt")
maqsad = Path("nusxa.txt")

if not manba.is_file():
    print("Manba fayli topilmadi.")
else:
    with manba.open("r", encoding="utf-8") as kirish:
        matn = kirish.read()

    with maqsad.open("w", encoding="utf-8") as chiqish:
        chiqish.write(matn)

    print("Matn nusxalandi.")
```

Bu misolda fayl matni xotiraga olinib, boshqa faylga yoziladi. Juda katta fayllar uchun bunday usul ko‘p xotira talab qilishi mumkin. Katta fayllarda ma’lumotni satrma-satr yoki qismlarga bo‘lib ko‘chirish maqsadga muvofiq.

### 7.2. CSV fayllar asosida ma’lumotlarni qayta ishlash

Jadvalli ma’lumotlarni CSV formatida saqlash va qayta ishlashda `csv` moduli qo‘llanadi. Ushbu amaliy mashg‘ulotda talabalar ro‘yxati, guruhlar va baholar bilan ishlaymiz.

Quyidagi `talabalar.csv` fayli tayyorlanadi:

```javascript
Ism,Familiya,Guruh,Baho
Ali,Karimov,DI-101,5
Vali,Salimov,DI-101,4
Zarina,Azizova,DI-102,5
Malika,Usmonova,DI-101,3
Jasur,Ergashev,DI-102,4
```

**4-misol. CSV fayldan talabalar ro‘yxatini o‘qish va chiqarish**

```python
import csv

with open("talabalar.csv", "r", encoding="utf-8", newline="") as fayl:
    reader = csv.DictReader(fayl)

    for talaba in reader:
        print(
            f"{talaba['Ism']} {talaba['Familiya']} | "
            f"{talaba['Guruh']} | Baho: {talaba['Baho']}"
        )
```

Natija:

```text
Ali Karimov | DI-101 | Baho: 5
Vali Salimov | DI-101 | Baho: 4
Zarina Azizova | DI-102 | Baho: 5
Malika Usmonova | DI-101 | Baho: 3
Jasur Ergashev | DI-102 | Baho: 4
```

`DictReader` har bir satrni ustun nomlari bo‘yicha lug‘at shaklida beradi. Shu sababli `talaba["Ism"]` yoki `talaba["Baho"]` ko‘rinishida murojaat qilish mumkin.

**5-misol. Guruh bo‘yicha talabalarni filtrlash**

```python
import csv

kerakli_guruh = "DI-101"

with open("talabalar.csv", "r", encoding="utf-8", newline="") as fayl:
    reader = csv.DictReader(fayl)

    for talaba in reader:
        if talaba["Guruh"] == kerakli_guruh:
            print(
                talaba["Ism"],
                talaba["Familiya"],
                talaba["Baho"]
            )
```

Natija:

```text
Ali Karimov 5
Vali Salimov 4
Malika Usmonova 3
```

Bu yerda guruh nomi shart sifatida ishlatiladi. Boshqa guruhni tanlash uchun `kerakli_guruh` qiymatini o‘zgartirish kifoya.

**6-misol. Guruh bo‘yicha ajratilgan ma’lumotlarni yangi CSV faylga saqlash**

```python
import csv

kerakli_guruh = "DI-101"

with open("talabalar.csv", "r", encoding="utf-8", newline="") as manba:
    reader = csv.DictReader(manba)

    with open("di101_talabalar.csv", "w", encoding="utf-8", newline="") as natija:
        writer = csv.DictWriter(natija, fieldnames=reader.fieldnames)
        writer.writeheader()

        for talaba in reader:
            if talaba["Guruh"] == kerakli_guruh:
                writer.writerow(talaba)

print("Tanlangan guruh ma’lumotlari saqlandi.")
```

Yaratilgan `di101_talabalar.csv` faylida faqat `DI-101` guruhiga tegishli talabalar va ustun sarlavhalari saqlanadi.

### 7.3. Kompleks amaliy loyiha: talabalar natijalarini tahlil qilish

Ushbu loyihada fayl tizimi, matnli fayllar va CSV jadvali bilan ishlash bitta dasturda birlashtiriladi.

**Loyiha vazifasi**

Dastur quyidagi ishlarni bajarishi kerak:

1. `data/talabalar.csv` faylidan talabalar ma’lumotlarini o‘qish.
2. CSV sarlavhalarining to‘g‘riligini tekshirish.
3. Ism, familiya, guruh va baho qiymatlarini tekshirish.
4. To‘g‘ri yozuvlar soni, o‘rtacha baho va eng yuqori bahoni hisoblash.
5. Foydalanuvchi kiritgan guruh talabalarini ajratish.
6. Tanlangan guruh ma’lumotlarini alohida CSV faylga yozish.
7. Umumiy tahlil natijalarini matnli hisobotga saqlash.
8. Noto‘g‘ri yozuvlar haqida foydalanuvchiga xabar berish.

**Loyiha kataloglari tuzilishi**

```text
python_loyiha/
├── dastur.py
├── data/
│   └── talabalar.csv
└── natijalar/
    ├── guruh_natijalari.csv
    └── hisobot.txt
```

Dastur ishga tushiriladigan joriy katalog `python_loyiha` bo‘lishi kerak. `data` katalogi va `talabalar.csv` fayli oldindan tayyorlanadi. `natijalar` katalogini dastur o‘zi yaratadi.

**Boshlang‘ich CSV fayl**

```javascript
Ism,Familiya,Guruh,Baho
Ali,Karimov,DI-101,5
Vali,Salimov,DI-101,4
Zarina,Azizova,DI-102,5
Malika,Usmonova,DI-101,3
Jasur,Ergashev,DI-102,4
```

Baholar ushbu amaliy loyihada 1 dan 5 gacha bo‘lgan butun sonlar sifatida qabul qilinadi.

**7-misol. Loyihaning to‘liq dasturiy kodi**

```python
import csv
from pathlib import Path

TALAB_QILINGAN_USTUNLAR = ["Ism", "Familiya", "Guruh", "Baho"]

def talabalarni_oqish(fayl_yoli):
    """CSV fayldan to'g'ri yozuvlarni o'qiydi va xatolarni qayd etadi."""
    talabalar = []
    xatolar = []

    with fayl_yoli.open("r", encoding="utf-8", newline="") as fayl:
        reader = csv.DictReader(fayl)

        if not reader.fieldnames:
            raise ValueError("CSV faylda sarlavha satri mavjud emas.")

        yetishmayotgan = [
            ustun for ustun in TALAB_QILINGAN_USTUNLAR
            if ustun not in reader.fieldnames
        ]

        if yetishmayotgan:
            raise ValueError(
                "Kerakli ustunlar topilmadi: "
                + ", ".join(yetishmayotgan)
            )

        for qator in reader:
            satr_raqami = reader.line_num

            if None in qator:
                xatolar.append(
                    f"{satr_raqami}-satr: ortiqcha ustunlar mavjud."
                )
                continue

            qiymatlar = {
                ustun: (qator.get(ustun) or "").strip()
                for ustun in TALAB_QILINGAN_USTUNLAR
            }

            if not all(qiymatlar.values()):
                xatolar.append(
                    f"{satr_raqami}-satr: bo'sh qiymat mavjud."
                )
                continue

            try:
                baho = int(qiymatlar["Baho"])
            except ValueError:
                xatolar.append(
                    f"{satr_raqami}-satr: baho butun son emas."
                )
                continue

            if not 1 <= baho <= 5:
                xatolar.append(
                    f"{satr_raqami}-satr: baho 1 dan 5 gacha bo'lishi kerak."
                )
                continue

            talabalar.append({
                "Ism": qiymatlar["Ism"],
                "Familiya": qiymatlar["Familiya"],
                "Guruh": qiymatlar["Guruh"],
                "Baho": baho
            })

    return talabalar, xatolar

def guruh_faylini_yozish(fayl_yoli, talabalar):
    """Tanlangan guruh talabalarini CSV faylga yozadi."""
    with fayl_yoli.open("w", encoding="utf-8", newline="") as fayl:
        writer = csv.DictWriter(
            fayl,
            fieldnames=TALAB_QILINGAN_USTUNLAR
        )
        writer.writeheader()
        writer.writerows(talabalar)

def hisobot_yozish(fayl_yoli, talabalar, xatolar, guruh):
    """Umumiy tahlilni matnli faylga saqlaydi."""
    soni = len(talabalar)
    yigindi = sum(t["Baho"] for t in talabalar)
    ortacha = yigindi / soni if soni else 0

    if talabalar:
        eng_yuqori = max(t["Baho"] for t in talabalar)
        eng_yuqori_talabalar = [
            f"{t['Ism']} {t['Familiya']}"
            for t in talabalar
            if t["Baho"] == eng_yuqori
        ]
    else:
        eng_yuqori = 0
        eng_yuqori_talabalar = []

    tanlanganlar = [
        t for t in talabalar if t["Guruh"] == guruh
    ]

    with fayl_yoli.open("w", encoding="utf-8") as fayl:
        fayl.write("TALABALAR NATIJALARI HISOBOTI\\n")
        fayl.write("===============================\\n")
        fayl.write(f"To'g'ri yozuvlar soni: {soni}\\n")
        fayl.write(f"Noto'g'ri yozuvlar soni: {len(xatolar)}\\n")
        fayl.write(f"O'rtacha baho: {ortacha:.2f}\\n")
        fayl.write(f"Eng yuqori baho: {eng_yuqori}\\n")

        if eng_yuqori_talabalar:
            fayl.write(
                "Eng yuqori baho olganlar: "
                + ", ".join(eng_yuqori_talabalar)
                + "\\n"
            )

        fayl.write(f"Tanlangan guruh: {guruh}\\n")
        fayl.write(f"Guruhdagi talabalar soni: {len(tanlanganlar)}\\n")

        if xatolar:
            fayl.write("\\nANIQLANGAN XATOLAR\\n")
            for xato in xatolar:
                fayl.write("- " + xato + "\\n")

def main():
    manba = Path("data") / "talabalar.csv"
    natijalar_katalogi = Path("natijalar")

    if not manba.is_file():
        print("data/talabalar.csv fayli topilmadi.")
        print("Avval data katalogi va CSV faylini tayyorlang.")
        return

    try:
        talabalar, xatolar = talabalarni_oqish(manba)

        if not talabalar:
            print("Qayta ishlash uchun to'g'ri yozuv topilmadi.")
            for xato in xatolar:
                print(xato)
            return

        guruh = input("Hisobot uchun guruh nomini kiriting: ").strip()

        if not guruh:
            print("Guruh nomi bo'sh bo'lmasligi kerak.")
            return

        natijalar_katalogi.mkdir(parents=True, exist_ok=True)

        guruh_talabalari = [
            t for t in talabalar if t["Guruh"] == guruh
        ]

        guruh_faylini_yozish(
            natijalar_katalogi / "guruh_natijalari.csv",
            guruh_talabalari
        )

        hisobot_yozish(
            natijalar_katalogi / "hisobot.txt",
            talabalar,
            xatolar,
            guruh
        )

        ortacha = sum(t["Baho"] for t in talabalar) / len(talabalar)

        print("Tahlil yakunlandi.")
        print("To'g'ri yozuvlar:", len(talabalar))
        print("Noto'g'ri yozuvlar:", len(xatolar))
        print(f"O'rtacha baho: {ortacha:.2f}")
        print("Tanlangan guruh talabalari:", len(guruh_talabalari))
        print("Natijalar katalogi:", natijalar_katalogi)

        for xato in xatolar:
            print("Ogohlantirish:", xato)

    except FileNotFoundError:
        print("Kerakli fayl topilmadi.")

    except PermissionError:
        print("Fayl yoki katalogga kirish uchun ruxsat yetarli emas.")

    except (csv.Error, UnicodeError, OSError) as xatolik:
        print("Fayl bilan ishlashda xatolik:", xatolik)

    except ValueError as xatolik:
        print("Ma'lumot tuzilishida xatolik:", xatolik)

if __name__ == "__main__":
    main()
```

**Dastur qanday ishlaydi?**

1. `Path` yordamida manba CSV faylining yo‘li belgilanadi.
2. Manba fayl mavjudligi tekshiriladi.
3. `DictReader` orqali sarlavha va yozuvlar o‘qiladi.
4. Kerakli ustunlar borligi tekshiriladi.
5. Bo‘sh qiymatlar, ortiqcha ustunlar va noto‘g‘ri baholar aniqlanadi.
6. To‘g‘ri yozuvlar ro‘yxatga qo‘shiladi.
7. O‘rtacha va eng yuqori baho hisoblanadi.
8. Foydalanuvchi tanlagan guruh yozuvlari ajratiladi.
9. `natijalar` katalogi yaratiladi.
10. Guruh ma’lumotlari CSV faylga, umumiy tahlil esa matnli hisobotga yoziladi.

**Dasturning namunaviy bajarilish natijasi**

Foydalanuvchi `DI-101` guruhini kiritsa, yuqoridagi namunaviy CSV ma’lumotlari uchun natija quyidagicha bo‘ladi:

```text
Hisobot uchun guruh nomini kiriting: DI-101
Tahlil yakunlandi.
To'g'ri yozuvlar: 5
Noto'g'ri yozuvlar: 0
O'rtacha baho: 4.20
Tanlangan guruh talabalari: 3
Natijalar katalogi: natijalar
```

`natijalar/guruh_natijalari.csv` fayli:

```javascript
Ism,Familiya,Guruh,Baho
Ali,Karimov,DI-101,5
Vali,Salimov,DI-101,4
Malika,Usmonova,DI-101,3
```

`natijalar/hisobot.txt` fayli:

```text
TALABALAR NATIJALARI HISOBOTI
===============================
To'g'ri yozuvlar soni: 5
Noto'g'ri yozuvlar soni: 0
O'rtacha baho: 4.20
Eng yuqori baho: 5
Eng yuqori baho olganlar: Ali Karimov, Zarina Azizova
Tanlangan guruh: DI-101
Guruhdagi talabalar soni: 3
```

Natijalar namuna CSV fayli va dasturdagi 1–5 baholash shkalasi asosida keltirilgan. Boshqa ma’lumotlarda hisob-kitoblar va guruhdagi talabalar soni o‘zgaradi.

### 7.4. Xatoliklarni aniqlash va ma’lumotlar yaxlitligini tekshirish

Fayllar bilan ishlaydigan dastur faqat muvaffaqiyatli holatlarni emas, noto‘g‘ri yoki kutilmagan ma’lumotlarni ham hisobga olishi kerak. Ayniqsa, tashqi manbadan olingan CSV fayllarda sarlavha yetishmasligi, bo‘sh qiymat, noto‘g‘ri son yoki ortiqcha ustun uchrashi mumkin.

Amaliy dasturda quyidagi tekshiruvlar foydali:

| Tekshiruv                     | Nima uchun kerak?                                                  |
| ----------------------------- | ------------------------------------------------------------------ |
| Fayl mavjudligini tekshirish  | Fayl topilmasa, tushunarli xabar berish                            |
| Sarlavhani tekshirish         | Kerakli ustunlar mavjudligini aniqlash                             |
| Bo‘sh qiymatlarni tekshirish  | To‘liq bo‘lmagan yozuvlarni aniqlash                               |
| Ma’lumot turini tekshirish    | Sonli ustunlarda noto‘g‘ri matn bo‘lishining oldini olish          |
| Qiymat chegarasini tekshirish | Masalan, bahoning belgilangan oraliqda bo‘lishini ta’minlash       |
| Natija faylini tekshirish     | Yozuvlar kerakli joyga va kerakli formatda saqlanganini tekshirish |

**1-amaliy holat. CSV faylda noto‘g‘ri baho**

Quyidagi satrlar mavjud deb olamiz:

```javascript
Ism,Familiya,Guruh,Baho
Ali,Karimov,DI-101,5
Vali,Salimov,DI-101,besh
Zarina,Azizova,DI-102,7
```

Bu yerda:

- Ali uchun baho to‘g‘ri;
- Vali uchun baho butun songa aylantirilmaydi;
- Zarina uchun baho 1–5 oralig‘idan tashqarida.

Shu sababli CSV ma’lumotlarini qayta ishlashdan oldin tur va qiymat chegaralarini tekshirish kerak.

**2-amaliy holat. Natija faylini tasodifan ustidan yozish**

Agar natija faylini `w` rejimida ochsangiz, avvalgi tarkib o‘chiriladi. Eski natijalarni saqlash kerak bo‘lsa:

- yangi fayl nomidan foydalaning;
- `x` rejimida faqat yangi fayl yarating;
- yoki mavjud faylga ma’lumot qo‘shish kerak bo‘lsa, `a` rejimini tanlang.

Muhim natijalarni yangilashdan oldin zaxira nusxa yaratish ham foydali.

**3-amaliy holat. Fayl yozish jarayonidagi xatolik**

Fayl boshqa dastur tomonidan bloklangan, katalogga yozish ruxsati cheklangan yoki diskda joy yetarli bo‘lmagan bo‘lishi mumkin. Bunday vaziyatlarda `OSError` turkumidagi istisnolar yuzaga kelishi ehtimoli bor. Xatolikni ushlab, foydalanuvchiga mazmunli xabar berish kerak.

### 7.5. Mustaqil kompleks topshiriqlar

Quyidagi topshiriqlar avvalgi boblarda o‘rganilgan ko‘nikmalarni birgalikda qo‘llashga mo‘ljallangan.

**1-topshiriq. Kitoblar katalogi**

`kitoblar.csv` faylida kitob nomi, muallif, nashr yili va narxi saqlansin. Dastur:

- CSV faylni o‘qisin;
- nashr yili bo‘yicha foydalanuvchi kiritgan chegaradan keyingi kitoblarni ajratsin;
- tanlangan kitoblarni yangi CSV faylga yozsin;
- tanlangan kitoblar soni va o‘rtacha narxni matnli hisobotga saqlasin.

**2-topshiriq. Ombor hisoboti**

`ombor.csv` faylida mahsulot nomi, soni va birlik narxi berilsin. Dastur:

- barcha mahsulotlarning umumiy qiymatini hisoblasin;
- soni 5 tadan kam bo‘lgan mahsulotlarni aniqlasin;
- kam qolgan mahsulotlarni alohida CSV faylga yozsin;
- umumiy ombor qiymatini matnli hisobotga saqlasin.

**3-topshiriq. Davomat tizimi**

`davomat.csv` faylida talaba ismi, guruh va qatnashgan darslar soni saqlansin. Dastur:

- ma’lumotlarni o‘qisin;
- foydalanuvchi tanlagan guruhni ajratsin;
- har bir talabaning qatnashish foizini hisoblansin;
- natijalarni yangi CSV faylga yozsin;
- qatnashish foizi 75 dan past bo‘lgan talabalar ro‘yxatini matnli faylda saqlasin.

**4-topshiriq. Matnli jurnal**

Dastur foydalanuvchidan qaydlarni qabul qilsin va ularni `a` rejimida `jurnal.txt` fayliga qo‘shsin. Alohida buyruq orqali jurnalni o‘qib ekranga chiqarsin. Bo‘sh qaydlarni qabul qilmasin va fayl bilan ishlashdagi xatolarni qayta ishlasin.

**5-topshiriq. Fayllarni tartiblash**

Berilgan katalog ichidagi `.txt` va `.csv` fayllarni aniqlang. Har bir tur uchun alohida katalog yarating va fayllarni mos katalogga ko‘chiring. Ko‘chirishdan avval maqsad yo‘lda xuddi shu nomdagi fayl bor-yo‘qligini tekshiring.

**6-topshiriq. Zaxira nusxa yaratish**

Berilgan loyiha katalogining nusxasini boshqa katalogga yarating. `shutil.copytree()` dan foydalaning. Nusxa yaratilgandan keyin fayllar sonini tekshirib, natijani `hisobot.txt` fayliga yozing.

### 7.6. Yakuniy nazorat savollari

1. Python’da matnli faylni satrma-satr o‘qish uchun qaysi usul qulay va u `read()` dan nimasi bilan farq qiladi?
2. `w`, `a` va `x` rejimlarining vazifalarini tushuntiring.
3. `with` operatori fayl resursini boshqarishda qanday yordam beradi?
4. `unlink()`, `rmdir()` va `shutil.rmtree()` qanday farqlanadi?
5. `reader` va `DictReader` o‘rtasidagi farq nimada? CSV dan o‘qilgan qiymatlarni nima sababdan turga aylantirish kerak?
6. Fayl bilan ishlashda yuzaga keladigan istisnolarni qanday qayta ishlash mumkin?

### Bob bo‘yicha xulosa

Ushbu bobda matnli fayllar, fayl tizimi va CSV jadvallari bilan ishlash bo‘yicha avval o‘rganilgan bilimlar kompleks amaliy vazifalarda birlashtirildi. Matnli fayllardan ma’lumot qidirish, satrlar va belgilar sonini hisoblash, CSV jadvalidan yozuvlarni o‘qish va filtrlash, natijalarni yangi fayllarga yozish usullari ko‘rib chiqildi.

Kompleks loyiha davomida `pathlib` yordamida fayl yo‘llari boshqarildi, `csv.DictReader` orqali jadval ma’lumotlari o‘qildi, noto‘g‘ri yozuvlar tekshirildi, hisob-kitoblar bajarildi va natijalar CSV hamda matnli hisobot shaklida saqlandi. Shuningdek, fayl mavjudligi, ruxsatlar, sarlavha va qiymatlarning to‘g‘riligini tekshirishning ahamiyati ko‘rsatildi.

Qo‘llanma yakunida talaba Python’da fayllarni ochish, o‘qish, yozish, oqimlarni boshqarish, fayl tizimida amallar bajarish hamda matnli va jadvalli ma’lumotlarni qayta ishlash bo‘yicha asosiy amaliy ko‘nikmalarga ega bo‘lishi kerak.
