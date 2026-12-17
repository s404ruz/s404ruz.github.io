---
title: "Python kutubxonalari yordamida ma’lumotlarni tahlil qilish"
course: "dasturlash-asoslari"
kind: "mavzu"
number: 14
slug: "14-mavzu"
notionId: "423bf1d8-d31f-819c-993d-e30af55d5f98"
updated: "2026-12-01T07:55:00.000Z"
---

### Mundarija

1. Kutubxona tushunchasi va ma’lumotlar tahlili vositalari — ma’lumotlar tahlili bosqichlari, modul, paket va kutubxona farqi, standart va tashqi kutubxonalar, `pip` orqali o‘rnatish, `statistics` moduli, NumPy massivlari va vektorli hisob-kitoblar, kutubxonalar tezligi, SQL va Python kutubxonalarini birga ishlatish.
2. pandas asoslari: `Series` va `DataFrame` — pandas nima uchun kerak, `Series` yaratish va u bilan ishlash, `DataFrame` yaratish, jadval bilan tanishish (`head`, `info`, `describe`), ustun va satrlarni tanlash (`loc`, `iloc`), hisoblangan ustunlar, pandas, Excel va SQL qiyosi.
3. Ma’lumotlarni yuklash, tozalash va tayyorlash — CSV, Excel va SQLite’dan o‘qish, ma’lumot turlari va sanalar, bo‘sh qiymatlar (`NaN`), takroriy va noto‘g‘ri yozuvlar, “iflos” reyestrni tozalash amaliyoti, tozalangan ma’lumotni saqlash.
4. Filtrlash, saralash, guruhlash va birlashtirish — mantiqiy filtrlar va `query`, saralash va reyting, `groupby` va agregatlar, yig‘ma (pivot) jadvallar, `merge` yordamida jadvallarni birlashtirish, hisobni SQL’da yoki pandas’da bajarish.
5. Statistik tahlil — tavsifiy statistika, o‘rtacha va mediana farqi, tarqoqlik ko‘rsatkichlari, taqsimot va toifalash, chetga chiquvchi qiymatlarni aniqlash, korrelyatsiya, vaqt qatorlari va o‘sish sur’atlari.
6. Ma’lumotlarni vizualizatsiya qilish va natijalarni taqdim etish — matplotlib asoslari, grafik turlari va ularni tanlash, pandas yordamida tezkor grafiklar, bir nechta grafikli rasm, chalg‘ituvchi grafiklar, natijalarni Excel’ga eksport qilish.
7. Ma’lumotlarni tahlil qilish bo‘yicha kompleks amaliy mashg‘ulot — yuridik firmaning yarim yillik faoliyati bo‘yicha tahliliy hisobot: ma’lumotlarni yuklash va tekshirish, tushum dinamikasi, xizmatlar va advokatlar samaradorligi, mijozlar segmentlari, qarzdorlik tahlili, grafiklar, ko‘p varaqli Excel hisobot, mustaqil topshiriqlar va yakuniy nazorat savollari.

---

## 1-bob. Kutubxona tushunchasi va ma’lumotlar tahlili vositalari

### Bobning maqsadi

Ushbu bobda ma’lumotlarni tahlil qilish uchun yaratilgan Python kutubxonalari bilan tanishuv boshlanadi. 11–13-mavzularda ma’lumotlar bazasini loyihalash, unga ma’lumot yozish va murakkab SQL so‘rovlari yordamida javob olishni o‘rgandik. SQL ma’lumotlarni saqlash, tanlash va jamlashda juda kuchli. Biroq tahlilchining ishi shu bilan tugamaydi: olingan natijani tozalash, statistik ko‘rsatkichlarni hisoblash, dinamikani o‘rganish, grafik chizish va hisobotni Excel faylga tayyorlash ham kerak. Bu ishlarning barchasini “noldan” yozish uzoq va xatoga moyil. Shuning uchun dasturchilar tayyor **kutubxonalardan** foydalanadi.

Bob yakunida talaba ma’lumotlar tahlili qanday bosqichlardan iborat ekanini tushuntira olishi, modul, paket va kutubxona tushunchalarini farqlay olishi, tashqi kutubxonani o‘rnatib, uning versiyasini tekshira olishi, standart `statistics` moduli yordamida oddiy statistik ko‘rsatkichlarni hisoblay olishi, NumPy massivlari ustida vektorli amallarni bajara olishi hamda SQLite bazasidan olingan ma’lumotlarni kutubxona yordamida qayta ishlay olishi kerak.

### 1.1. Ma’lumotlar tahlili nima va unga nima uchun kutubxonalar kerak

**Ma’lumotlar tahlili** — bu xom ma’lumotlardan savolga javob beradigan, qaror qabul qilishga yordam beradigan xulosa olish jarayoni. Iqtisodchi tushum qanday o‘zgarayotganini, menejer qaysi xodim yoki xizmat samaraliroq ekanini, yurist esa qaysi shartnomalar bo‘yicha da’vo muddati yaqinlashayotganini bilmoqchi bo‘ladi. Ularning barchasi bir xil yo‘ldan yuradi:

| Bosqich              | Mazmuni                                      | Yuridik firma misolida                          | Vosita           | Mavzu           |
| -------------------- | -------------------------------------------- | ----------------------------------------------- | ---------------- | --------------- |
| 1. Savol qo‘yish     | Nimani bilmoqchimiz?                         | “Qaysi oylarda tushum kamaydi va nima uchun?”   | —                | —               |
| 2. Ma’lumot yig‘ish  | Kerakli ma’lumotni manbadan olish            | To‘lovlar va shartnomalarni bazadan olish       | SQL, `sqlite3`   | 12–13           |
| 3. Tozalash          | Xato, bo‘sh va takroriy yozuvlarni tuzatish  | Excel’dan kelgan reyestrdagi xatolarni tuzatish | pandas           | 14 (3-bob)      |
| 4. Tahlil            | Jamlash, guruhlash, statistik ko‘rsatkichlar | Oylik tushum, o‘rtacha to‘lov, o‘sish sur’ati   | pandas, NumPy    | 14 (4–5-boblar) |
| 5. Vizualizatsiya    | Natijani grafikda ko‘rsatish                 | Tushum dinamikasi grafigi                       | matplotlib       | 14 (6-bob)      |
| 6. Xulosa va hisobot | Natijani tushuntirish va taqdim etish        | Rahbariyat uchun Excel hisobot                  | pandas, openpyxl | 14 (6–7-boblar) |

Birinchi ikki bosqich oldingi mavzularda o‘rganildi. Ushbu mavzu qolgan to‘rt bosqichga bag‘ishlangan.

Nima uchun bu ishlar uchun alohida kutubxonalar kerak? Oddiy misolni ko‘raylik. 10-mavzuda to‘lovlar ro‘yxatining o‘rtacha qiymatini topish uchun sikl yozgan edik: yig‘indini hisoblash, elementlarni sanash, bo‘lish. Mediana uchun ro‘yxatni saralash va o‘rtadagi elementni topish kerak. Oylik guruhlash uchun lug‘at, grafik uchun esa yuzlab qator kod kerak bo‘lardi. Kutubxonada bu ishlarning har biri bitta qatorda bajariladi, kod esa oldindan minglab dasturchilar tomonidan sinovdan o‘tgan bo‘ladi.

**Muhim:** kutubxona dasturlash tilini o‘rganish zaruratini yo‘qotmaydi. Kutubxona funksiyalari ro‘yxatlar, lug‘atlar, funksiyalar va sikllar asosida qurilgan, ular bilan ishlash ham shu tushunchalarni talab qiladi. Oldingi mavzularda o‘rganilgan bilimlar endi “katta vositalar” bilan ishlash uchun poydevor bo‘ladi.

### 1.2. Modul, paket va kutubxona. Tashqi kutubxonalarni o‘rnatish

9-mavzuda ikki tushunchani o‘rgangan edik:

- **modul** — Python kodi yozilgan bitta `.py` fayl (masalan, 12-mavzudagi `baza.py`);
- **paket** — bir nechta moduldan iborat, `import` orqali yuklanadigan katalog.

**Kutubxona** — ma’lum bir sohadagi vazifalarni hal qilish uchun yaratilgan, bir yoki bir nechta paketdan iborat tayyor kodlar to‘plami. Masalan, pandas kutubxonasi o‘nlab ichki modullardan tashkil topgan, lekin biz uni bitta `import pandas` buyrug‘i bilan yuklaymiz.

Kutubxonalar ikki turga bo‘linadi:

| Turi                                 | Tavsif                                              | Misollar                                                     | O‘rnatish            |
| ------------------------------------ | --------------------------------------------------- | ------------------------------------------------------------ | -------------------- |
| Standart kutubxona                   | Python bilan birga keladi                           | `math`, `random`, `csv`, `sqlite3`, `datetime`, `statistics` | Shart emas           |
| Tashqi (uchinchi tomon) kutubxonalar | Alohida dasturchilar jamoalari tomonidan yaratiladi | NumPy, pandas, matplotlib, openpyxl                          | `pip install` orqali |

Ma’lumotlar tahlilida eng ko‘p ishlatiladigan tashqi kutubxonalar:

| Kutubxona      | Vazifasi                                                                         | Hayotiy o‘xshatish              | Ushbu mavzuda |
| -------------- | -------------------------------------------------------------------------------- | ------------------------------- | ------------- |
| **NumPy**      | Sonlar massivlari ustida tezkor hisob-kitoblar                                   | Kuchli kalkulyator              | 1-bob         |
| **pandas**     | Jadval ko‘rinishidagi ma’lumotlarni o‘qish, tozalash, guruhlash va tahlil qilish | Dasturlash mumkin bo‘lgan Excel | 2–5, 7-boblar |
| **matplotlib** | Grafik va diagrammalar chizish                                                   | Chizmachilik asboblari          | 6-bob         |
| **openpyxl**   | Excel (`.xlsx`) fayllarini o‘qish va yozish                                      | Excel bilan “tarjimon”          | 3, 6-boblar   |
| seaborn        | Statistik grafiklarni chiroyli va tez chizish                                    | —                               | Tushuncha     |
| SciPy          | Murakkab statistik testlar va matematik hisoblar                                 | —                               | Tushuncha     |
| scikit-learn   | Mashinali o‘qitish: bashorat qilish, mijozlarni guruhlash                        | —                               | Tushuncha     |

Oxirgi uchta kutubxona ushbu fan doirasidan tashqarida. Ular haqida “bunday vosita bor va u nima uchun kerak” darajasida bilish kifoya: masalan, bank kredit to‘lanmasligi ehtimolini bashorat qilish uchun scikit-learn’dan foydalanadi.

**Tashqi kutubxonalarni o‘rnatish**

Tashqi kutubxonalar Python’ning paketlar ombori **PyPI** (Python Package Index) da saqlanadi va `pip` dasturi yordamida o‘rnatiladi. Buyruq Python dasturi ichida emas, balki **buyruqlar satrida** (Windows’da “Command Prompt” yoki PowerShell, macOS’da “Terminal”) yoziladi:

```text
pip install numpy pandas matplotlib openpyxl
```

Agar kompyuterda bir nechta Python o‘rnatilgan bo‘lsa yoki `pip` buyrug‘i topilmasa, quyidagi ko‘rinish ishonchliroq:

```text
python -m pip install numpy pandas matplotlib openpyxl
```

Bu buyruq kutubxonalarni internetdan yuklab oladi va ular ishlashi uchun kerak bo‘lgan boshqa paketlarni ham avtomatik o‘rnatadi. Kutubxona bir marta o‘rnatiladi, keyin uni istalgan dasturda `import` qilish mumkin.

**Eslatma:** professional loyihalarda har bir loyiha uchun alohida **virtual muhit** (`venv`) yaratiladi. Virtual muhit — loyihaning o‘z kutubxonalari saqlanadigan alohida “quti”. U bir loyihada pandas’ning yangi versiyasi, boshqasida eskisi kerak bo‘lganda kutubxonalar bir-biriga xalal bermasligi uchun kerak. O‘quv mashg‘ulotlari uchun virtual muhitsiz ishlash ham mumkin. Google Colab yoki Anaconda kabi muhitlarda esa ushbu mavzudagi barcha kutubxonalar oldindan o‘rnatilgan bo‘ladi.

**1-misol. O‘rnatilgan kutubxonalar versiyasini tekshirish**

```python
import sys

import matplotlib
import numpy as np
import openpyxl
import pandas as pd

print("Python    :", sys.version.split()[0])
print("NumPy     :", np.__version__)
print("pandas    :", pd.__version__)
print("matplotlib:", matplotlib.__version__)
print("openpyxl  :", openpyxl.__version__)
```

Natija:

```text
Python    : 3.13.18
NumPy     : 2.5.3
pandas    : 3.0.5
matplotlib: 3.11.2
openpyxl  : 3.1.5
```

Kutubxona nomidan keyin yozilgan `as np` va `as pd` — **taxallus**. NumPy’ni `np`, pandas’ni `pd` deb yuklash butun dunyo bo‘ylab qabul qilingan kelishuv: hujjatlarda, kitoblarda va internetdagi misollarda aynan shu qisqartmalar ishlatiladi. Har bir kutubxonaning `__version__` atributi uning versiyasini ko‘rsatadi. Sizning kompyuteringizda versiyalar boshqacha bo‘lishi mumkin; ushbu qo‘llanmadagi natijalar yuqoridagi versiyalarda olingan.

Agar kutubxona o‘rnatilmagan bo‘lsa, `import` qatori `ModuleNotFoundError` istisnosini beradi. 9-mavzuda o‘rganilgan `try-except` yordamida foydalanuvchiga tushunarli xabar chiqarish mumkin.

**2-misol. Kutubxona o‘rnatilganini tekshirish**

```python
import importlib

KERAKLI = ["numpy", "pandas", "matplotlib", "openpyxl", "seaborn"]

for nomi in KERAKLI:
    try:
        kutubxona = importlib.import_module(nomi)
        print(f"✓ {nomi:<11} {kutubxona.__version__}")
    except ModuleNotFoundError:
        print(f"✗ {nomi:<11} o‘rnatilmagan: pip install {nomi}")
```

Natija:

```text
✓ numpy       2.5.3
✓ pandas      3.0.5
✓ matplotlib  3.11.2
✓ openpyxl    3.1.5
✗ seaborn     o‘rnatilmagan: pip install seaborn
```

`importlib.import_module()` funksiyasi kutubxonani nomi matn ko‘rinishida berilganda yuklaydi. Bu ro‘yxatdagi kutubxonalarni sikl ichida tekshirish imkonini beradi. Bizning kompyuterda seaborn o‘rnatilmagan va dastur to‘xtab qolmasdan, uni qanday o‘rnatishni ko‘rsatdi. Bunday tekshiruv dasturni boshqa kompyuterga ko‘chirishda foydali.

### 1.3. Standart kutubxona yordamida oddiy statistika: `statistics` moduli

Tashqi kutubxonalarga o‘tishdan oldin Python’ning o‘zida mavjud bo‘lgan `statistics` modulini ko‘raylik. U ro‘yxat ko‘rinishidagi sonlar uchun asosiy statistik ko‘rsatkichlarni hisoblaydi.

| Funksiya      | Ko‘rsatkich         | Ma’nosi                                           |
| ------------- | ------------------- | ------------------------------------------------- |
| `mean()`      | O‘rtacha arifmetik  | Yig‘indi / soni                                   |
| `median()`    | Mediana             | Saralangan qatordagi o‘rtadagi qiymat             |
| `mode()`      | Moda                | Eng ko‘p uchraydigan qiymat                       |
| `stdev()`     | Standart chetlanish | Qiymatlar o‘rtachadan qanchalik uzoqda tarqalgani |
| `quantiles()` | Kvantillar          | Qatorni teng qismlarga bo‘luvchi chegaralar       |

Bu ko‘rsatkichlarning ma’nosi 5-bobda batafsil tushuntiriladi. Hozir ularni bazadagi to‘lovlar uchun hisoblaymiz. Misollarda 12–13-mavzulardagi yuridik firma ish bazasidan foydalanamiz: `baza.py` moduli misollar bilan bir katalogda turishi kerak.

**3-misol. To‘lovlar bo‘yicha oddiy statistika**

```python
import statistics

import baza

baza.bazani_tayyorlash()
ulanish = baza.ulanish_ochish()
summalar = [qator[0] for qator in ulanish.execute("SELECT summa FROM tolovlar")]
ulanish.close()

print("To‘lovlar:", summalar)
print(f"Soni      : {len(summalar)}")
print(f"Jami      : {sum(summalar):,}")
print(f"O‘rtacha  : {statistics.mean(summalar):,.0f}")
print(f"Mediana   : {statistics.median(summalar):,.0f}")
print(f"Moda      : {statistics.mode(summalar):,}")
print(f"St. chetl.: {statistics.stdev(summalar):,.0f}")
print("Kvartillar:", statistics.quantiles(summalar, n=4))
```

Natija:

```text
To‘lovlar: [1000000, 2000000, 1000000, 800000, 3000000, 1600000]
Soni      : 6
Jami      : 9,400,000
O‘rtacha  : 1,566,667
Mediana   : 1,300,000
Moda      : 1,000,000
St. chetl.: 833,467
Kvartillar: [950000.0, 1300000.0, 2250000.0]
```

Bazadan olingan oltita to‘lovning o‘rtachasi 1,57 mln so‘m, medianasi esa 1,3 mln so‘m. Ular nega farq qiladi? Saralangan qatorni ko‘raylik: 800 000; 1 000 000; 1 000 000; 1 600 000; 2 000 000; 3 000 000. O‘rtada ikkita qiymat turibdi (1 000 000 va 1 600 000), mediana ularning o‘rtachasi. O‘rtacha arifmetik esa 3 mln so‘mlik katta to‘lov ta’sirida yuqoriga “tortilgan”. Moda 1 000 000, chunki bu summa ikki marta uchraydi.

`{:,}` formatlash belgisi minglarni vergul bilan ajratadi (8-mavzu). O‘zbek tilidagi hujjatlarda minglar bo‘shliq bilan ajratiladi (1 566 667), shuning uchun rasmiy hisobotda `f"{son:,}".replace(",", " ")` ko‘rinishidagi almashtirishdan foydalanish mumkin. Ushbu mavzudagi misollarda qisqalik uchun vergulli ko‘rinish qoldirildi. `statistics` moduli kichik hajmdagi ma’lumotlar uchun qulay, lekin uning imkoniyatlari cheklangan: u faqat bitta ro‘yxat bilan ishlaydi, jadvallarni guruhlay olmaydi va million sonli ro‘yxatda sekin ishlaydi. Shu sababli tahlilchilar NumPy va pandas’dan foydalanadi.

### 1.4. NumPy massivlari va vektorli hisob-kitoblar

**NumPy** (Numerical Python) — Python’da sonli hisob-kitoblar uchun asosiy kutubxona. pandas va matplotlib ham ichkaridan NumPy’ga tayanadi. Uning markaziy tushunchasi — **massiv** (`ndarray`).

Massiv tashqi ko‘rinishdan ro‘yxatga o‘xshaydi, lekin ikki muhim farqi bor:

| Xususiyat       | Ro‘yxat (`list`)                           | NumPy massivi (`ndarray`)                             |
| --------------- | ------------------------------------------ | ----------------------------------------------------- |
| Elementlar turi | Har xil bo‘lishi mumkin: `[1, "a", 2.5]`   | Barchasi bir xil turda (masalan, butun sonlar)        |
| Arifmetik amal  | `[1, 2] * 2` → `[1, 2, 1, 2]` (takrorlash) | `np.array([1, 2]) * 2` → `[2, 4]` (har bir elementga) |
| Tezlik          | Katta hajmda sekin                         | Ko‘p marta tez                                        |
| Qo‘llanilishi   | Umumiy maqsadlar                           | Sonli hisob-kitoblar                                  |

Massivning har bir elementiga sikl yozmasdan bir vaqtda amal bajarish **vektorli hisob-kitob** (vektorlashtirish) deyiladi. Hayotiy o‘xshatish: kassir 100 ta tovar narxini birma-bir o‘zgartirishi o‘rniga, butun do‘kondagi narxlarni “barchasiga 10 % qo‘sh” degan bitta buyruq bilan yangilaydi.

**4-misol. Massiv yaratish va vektorli amallar**

```python
import numpy as np

# 12-mavzudagi xizmatlar narxi (so‘m) va 4-shartnomadagi miqdorlar
narxlar = np.array([500_000, 800_000, 3_000_000, 300_000])
miqdorlar = np.array([1, 2, 1, 3])

print("Narxlar  :", narxlar)
print("Turi     :", narxlar.dtype, "| o‘lchami:", narxlar.shape)

qiymatlar = narxlar * miqdorlar          # element-element ko‘paytirish
print("Qiymatlar:", qiymatlar)
print("Jami     :", qiymatlar.sum())

qqs = qiymatlar * 0.12                   # 12 % QQS
print("QQS      :", qqs)
print("QQS bilan:", qiymatlar + qqs)

yangi_narx = np.round(narxlar * 1.10, -3)   # 10 % ga oshirish, mingga yaxlitlash
print("Yangi narxlar:", yangi_narx.astype(int))
```

Natija:

```text
Narxlar  : [ 500000  800000 3000000  300000]
Turi     : int64 | o‘lchami: (4,)
Qiymatlar: [ 500000 1600000 3000000  900000]
Jami     : 6000000
QQS      : [ 60000. 192000. 360000. 108000.]
QQS bilan: [ 560000. 1792000. 3360000. 1008000.]
Yangi narxlar: [ 550000  880000 3300000  330000]
```

`narxlar * miqdorlar` ifodasi ikki massivning mos elementlarini ko‘paytirdi: 500 000 × 1, 800 000 × 2 va hokazo. Ro‘yxatlar bilan buni `for` sikli yoki `zip()` yordamida yozish kerak bo‘lardi. `dtype` atributi elementlar turini (`int64` — 64 bitli butun son), `shape` esa massiv o‘lchamini ko‘rsatadi: `(4,)` to‘rt elementli bir o‘lchamli massivni bildiradi. Butun sonni kasr songa ko‘paytirganda natija kasr sonlar massiviga aylandi (`2160000.` kabi). `np.round(..., -3)` minggacha yaxlitlaydi, `astype(int)` esa natijani yana butun sonlarga o‘giradi. Sonlardagi `_` belgisi (`500_000`) faqat o‘qishni osonlashtiradi, Python uni e’tiborsiz qoldiradi.

**5-misol. Agregat funksiyalar va mantiqiy maska**

```python
import numpy as np

tolovlar = np.array([1_000_000, 2_000_000, 1_000_000, 800_000, 3_000_000, 1_600_000])

print("Jami     :", tolovlar.sum())
print("O‘rtacha :", tolovlar.mean())
print("Mediana  :", np.median(tolovlar))
print("Eng katta:", tolovlar.max(), "| indeksi:", tolovlar.argmax())
print("St. chetl:", tolovlar.std(ddof=1).round())

maska = tolovlar >= 1_500_000
print("\nMaska    :", maska)
print("Katta to‘lovlar:", tolovlar[maska])
print("Ularning soni  :", maska.sum(), "| jami:", tolovlar[maska].sum())
print("Ulushi, %      :", round(tolovlar[maska].sum() / tolovlar.sum() * 100, 1))
```

Natija:

```text
Jami     : 9400000
O‘rtacha : 1566666.6666666667
Mediana  : 1300000.0
Eng katta: 3000000 | indeksi: 4
St. chetl: 833467.0

Maska    : [False  True False False  True  True]
Katta to‘lovlar: [2000000 3000000 1600000]
Ularning soni  : 3 | jami: 6600000
Ulushi, %      : 70.2
```

NumPy agregat funksiyalari (`sum`, `mean`, `max`) `statistics` moduli bilan bir xil natija berdi. `argmax()` eng katta elementning o‘zini emas, uning **indeksini** qaytaradi: 3 mln so‘mlik to‘lov massivda 4-o‘rinda (indeksi 4). `std(ddof=1)` tanlanma standart chetlanishini hisoblaydi va `statistics.stdev()` bilan mos keladi; `ddof` parametrining ma’nosi 5-bobda tushuntiriladi.

`tolovlar >= 1_500_000` taqqoslashi har bir element uchun `True` yoki `False` qiymatidan iborat **mantiqiy maska** hosil qildi. Maskani kvadrat qavs ichida berish faqat `True` ga mos elementlarni tanlaydi. Bu SQL’dagi `WHERE` shartining NumPy’dagi ko‘rinishi. `maska.sum()` maskadagi `True` qiymatlarni sanaydi, chunki hisob-kitobda `True` 1 ga, `False` esa 0 ga teng (13-mavzudagi `SUM(shart)` usuli kabi). Natija: uchta katta to‘lov tushumning 70 foizini tashkil qiladi.

**Diqqat:** NumPy massivida mantiqiy shartlar `and`, `or` so‘zlari bilan emas, balki `&` (va), `|` (yoki) va `~` (emas) belgilari bilan birlashtiriladi, har bir shart esa qavsga olinadi: `(tolovlar > 900_000) & (tolovlar < 2_000_000)`. `and` yozilsa, Python xatolik beradi. Bu qoida pandas’da ham amal qiladi (4-bob).

**6-misol. Ikki o‘lchamli massiv: oylar va to‘lov usullari**

```python
import numpy as np

# Satrlar: aprel, may, iyun; ustunlar: naqd, karta, o‘tkazma (ming so‘m)
tushum = np.array([
    [800,    0, 2000],
    [  0,    0, 4000],
    [  0,    0, 1600],
])

print("O‘lchami      :", tushum.shape)
print("Jami          :", tushum.sum())
print("Oylar bo‘yicha :", tushum.sum(axis=1))
print("Usullar bo‘yicha:", tushum.sum(axis=0))
print("May oyi       :", tushum[1])
print("O‘tkazmalar   :", tushum[:, 2])
```

Natija:

```text
O‘lchami      : (3, 3)
Jami          : 8400
Oylar bo‘yicha : [2800 4000 1600]
Usullar bo‘yicha: [ 800    0 7600]
May oyi       : [   0    0 4000]
O‘tkazmalar   : [2000 4000 1600]
```

Ikki o‘lchamli massiv jadvalga o‘xshaydi: `shape` `(3, 3)` — 3 satr va 3 ustun. `axis` parametri hisob qaysi yo‘nalishda bajarilishini belgilaydi: `axis=1` har bir **satr** bo‘yicha (oylik jami), `axis=0` har bir **ustun** bo‘yicha (usullar bo‘yicha jami). `tushum[1]` ikkinchi satrni, `tushum[:, 2]` esa barcha satrlarning uchinchi ustunini tanlaydi. Biroq satr va ustunlarning nomi yo‘q: qaysi raqam qaysi oy ekanini dasturchi eslab qolishi kerak. Bu muammoni pandas kutubxonasi hal qiladi (2-bob).

### 1.5. Kutubxonalar nima uchun tez ishlaydi

Kutubxonalarning muhim afzalliklaridan biri — tezlik. NumPy’ning ichki qismi C tilida yozilgan va xotirada sonlarni zich, ketma-ket joylashtiradi. Python sikli esa har bir element uchun uning turini tekshiradi va alohida amal bajaradi. Farqni o‘lchab ko‘raylik.

**7-misol. Python sikli va NumPy tezligini solishtirish**

```python
import time

import numpy as np

tas = np.random.default_rng(14)                  # urug‘ (seed) = 14
summalar = tas.integers(100_000, 5_000_000, size=1_000_000)
royxat = summalar.tolist()
summalar[summalar > 1_000_000].sum()      # NumPy’ni “qizdirish” uchun bir marta

boshlanish = time.perf_counter()
jami = 0
for s in royxat:
    if s > 1_000_000:
        jami += s * 0.12
sikl_vaqti = time.perf_counter() - boshlanish

boshlanish = time.perf_counter()
jami_np = (summalar[summalar > 1_000_000] * 0.12).sum()
np_vaqti = time.perf_counter() - boshlanish

print(f"Elementlar soni: {len(royxat):,}")
print(f"Python sikli : {sikl_vaqti:.4f} s, natija {jami:,.0f}")
print(f"NumPy        : {np_vaqti:.4f} s, natija {jami_np:,.0f}")
print(f"NumPy taxminan {sikl_vaqti / np_vaqti:.0f} marta tez")
```

Natija:

```text
Elementlar soni: 1,000,000
Python sikli : 0.0595 s, natija 294,030,371,830
NumPy        : 0.0113 s, natija 294,030,371,830
NumPy taxminan 5 marta tez
```

Misolda bir million tasodifiy to‘lov yaratildi va 1 mln so‘mdan katta to‘lovlar uchun 12 % soliq yig‘indisi ikki usulda hisoblandi. Natijalar bir xil, lekin NumPy bir necha barobar tez ishladi. Vaqt kompyuterga qarab farq qiladi: ko‘pchilik kompyuterlarda farq o‘n va undan ortiq barobarga yetadi, shuning uchun sizda boshqa sonlar chiqishi tabiiy. Hisob-kitob murakkablashgani va ma’lumot hajmi oshgani sari farq ham kattalashadi. Kundalik tahlilda bu “hisobot bir soniyada tayyor” bilan “bir daqiqa kutish” orasidagi farqni anglatadi.

`np.random.default_rng(14)` tasodifiy sonlar generatorini yaratadi. 13-mavzudagi `katta_baza.py` kabi, bir xil **urug‘** (14) berilganda har safar aynan bir xil “tasodifiy” sonlar hosil bo‘ladi. `integers(a, b, size=n)` `a` dan `b` gacha bo‘lgan `n` ta butun son qaytaradi. `tolist()` esa massivni oddiy Python ro‘yxatiga aylantiradi. O‘lchashdan oldingi qatorda NumPy amali bir marta “bekorga” bajariladi: birinchi chaqiruvda kutubxona ichki tayyorgarlik ko‘radi, bu vaqt o‘lchov natijasini buzmasligi kerak.

**Amaliy tavsiya:** kutubxona bilan ishlaganda “har bir element uchun sikl” emas, “butun ustun yoki massiv uchun bitta amal” deb fikrlashga odatlaning. Agar pandas yoki NumPy kodida `for` sikli paydo bo‘lsa, odatda uning o‘rniga tayyor vektorli usul mavjud bo‘ladi.

### 1.6. SQL va Python kutubxonalarini birga ishlatish

Kutubxonalar SQL’ning o‘rnini bosmaydi, balki uni to‘ldiradi. Odatiy ish jarayoni quyidagicha:

```text
 ┌──────────────┐    SQL so‘rovi    ┌──────────────┐   tahlil, grafik   ┌──────────────┐
 │  Ma’lumotlar │ ────────────────> │    pandas    │ ─────────────────> │   Hisobot:   │
 │   bazasi     │  (filtr, JOIN,    │  DataFrame   │  (statistika,      │ Excel, PNG,  │
 │  (SQLite)    │   GROUP BY)       │  NumPy       │   dinamika)        │  xulosalar   │
 └──────────────┘                   └──────────────┘                    └──────────────┘
```

Vazifalarni taqsimlash qoidasi oddiy: ma’lumotlarni saqlash, tanlash va katta hajmda jamlash — bazaning ishi; tozalash, statistik tahlil, vizualizatsiya va hisobot tayyorlash — kutubxonalarning ishi. Bu qoidaga 4-bobda yana qaytamiz va uni katta bazada sinab ko‘ramiz.

**8-misol. Bazadan olingan ma’lumotni NumPy bilan tahlil qilish**

```python
import numpy as np

import baza

ulanish = baza.ulanish_ochish()
satrlar = ulanish.execute(
    """SELECT x.nomi, x.narx * sx.miqdor
       FROM shartnoma_xizmatlari sx
       JOIN xizmatlar x ON x.xizmat_id = sx.xizmat_id"""
).fetchall()
ulanish.close()

nomlar = np.array([s[0] for s in satrlar])
qiymatlar = np.array([s[1] for s in satrlar])

print("Shartnomalardagi xizmat qatorlari:", len(qiymatlar))
print(f"Jami sotuv : {qiymatlar.sum():,} so‘m")
print(f"O‘rtacha   : {qiymatlar.mean():,.0f} so‘m")

for nom in np.unique(nomlar):
    maska = nomlar == nom
    print(f"  {nom:<24} {maska.sum()} ta, {qiymatlar[maska].sum():>10,} so‘m")
```

Natija:

```text
Shartnomalardagi xizmat qatorlari: 8
Jami sotuv : 11,300,000 so‘m
O‘rtacha   : 1,412,500 so‘m
  Hujjat tayyorlash        1 ta,    900,000 so‘m
  Konsultatsiya            3 ta,  2,000,000 so‘m
  Shartnoma ekspertizasi   2 ta,  2,400,000 so‘m
  Sudda vakillik           2 ta,  6,000,000 so‘m
```

SQL so‘rovi xizmat nomi va har bir qator qiymatini qaytardi, NumPy esa ular ustida hisob-kitob qildi. `np.unique()` takrorlanmaydigan nomlarni alifbo tartibida qaytaradi, har bir nom uchun esa maska yordamida mos qiymatlar tanlandi. Natija to‘g‘ri, lekin kod noqulay: nomlar va qiymatlar ikki alohida massivda saqlanmoqda, guruhlash uchun esa sikl yozishga to‘g‘ri keldi. Jadval ko‘rinishidagi ma’lumotlar bilan ishlash uchun maxsus vosita kerak. Bu vosita — pandas kutubxonasi. Keyingi bobda aynan shu hisobot pandas yordamida bir necha qatorda yoziladi.

### Bob bo‘yicha xulosa

Ma’lumotlar tahlili savol qo‘yish, ma’lumot yig‘ish, tozalash, tahlil, vizualizatsiya va xulosa bosqichlaridan iborat. Ma’lumot yig‘ish SQL yordamida bajariladi, qolgan bosqichlar uchun esa Python kutubxonalaridan foydalaniladi. Kutubxona — muayyan sohadagi vazifalarni hal qiluvchi tayyor kodlar to‘plami. Standart kutubxona Python bilan birga keladi, tashqi kutubxonalar esa `pip install` buyrug‘i yordamida PyPI omboridan o‘rnatiladi. Ma’lumotlar tahlilining asosiy kutubxonalari — NumPy, pandas, matplotlib va openpyxl.

Standart `statistics` moduli kichik ro‘yxatlar uchun o‘rtacha, mediana, moda va standart chetlanishni hisoblaydi. NumPy massivi bir xil turdagi sonlardan iborat bo‘lib, uning ustida sikl yozmasdan vektorli amallar bajariladi; mantiqiy maska yordamida elementlar shart bo‘yicha tanlanadi. NumPy katta hajmdagi ma’lumotlarda Python siklidan o‘nlab marta tez ishlaydi. Biroq massivda satr va ustunlarning nomi yo‘q, shuning uchun jadval ko‘rinishidagi ma’lumotlar bilan ishlash uchun pandas kutubxonasi ishlatiladi.

### Nazorat savollari

1. Ma’lumotlar tahlili qanday bosqichlardan iborat? Ularning qaysilari SQL yordamida, qaysilari Python kutubxonalari yordamida bajariladi?
2. Modul, paket va kutubxona tushunchalari qanday farqlanadi? Standart va tashqi kutubxonalarga misollar keltiring.
3. Tashqi kutubxona qanday o‘rnatiladi? `pip` va PyPI nima? Virtual muhit nima uchun kerak?
4. NumPy massivi ro‘yxatdan qanday farq qiladi? `[1, 2] * 2` va `np.array([1, 2]) * 2` ifodalari qanday natija beradi?
5. Vektorli hisob-kitob nima va u nima uchun tez ishlaydi?
6. Mantiqiy maska nima? NumPy’da ikki shart qanday birlashtiriladi va nima uchun `and` ishlatib bo‘lmaydi?

### Amaliy topshiriqlar

**1-topshiriq.** O‘z kompyuteringizga NumPy, pandas, matplotlib va openpyxl kutubxonalarini o‘rnating. 2-misoldagi dasturni ishga tushirib, versiyalarni daftaringizga yozing. Ro‘yxatga `scipy` kutubxonasini qo‘shib, dastur o‘rnatilmagan kutubxona haqida qanday xabar berishini tekshiring.

**2-topshiriq.** Guruhingizdagi 10 nafar talabaning oylik stipendiyasi yoki xarajatlari (shartli sonlar) ro‘yxatini tuzing. `statistics` moduli yordamida o‘rtacha, mediana, moda va standart chetlanishni hisoblang. Ro‘yxatga bitta juda katta qiymat qo‘shib, qaysi ko‘rsatkich ko‘proq o‘zgarganini aniqlang va sababini tushuntiring.

**3-topshiriq.** Do‘kondagi 6 ta mahsulot narxi va sotilgan miqdorini NumPy massivlarida saqlang. Har bir mahsulot bo‘yicha tushumni, umumiy tushumni, 15 % chegirmadan keyingi narxlarni hisoblang. Tushumi o‘rtachadan yuqori bo‘lgan mahsulotlarni mantiqiy maska yordamida tanlang.

**4-topshiriq.** 6-misoldagi ikki o‘lchamli massivga iyul oyi uchun yangi satr qo‘shing (`np.vstack()` funksiyasidan foydalaning). Har bir to‘lov usulining umumiy tushumdagi ulushini foizda hisoblang.

**5-topshiriq.** 7-misolni 100 ming, 1 million va 5 million element uchun bajaring. Sikl va NumPy vaqtini jadvalga yozing. Elementlar soni oshishi bilan vaqt qanday o‘zgaradi?

**6-topshiriq.** 13-mavzudagi `katta_baza.py` yordamida yaratilgan bazadan barcha to‘lov summalarini oling va NumPy massiviga aylantiring. To‘lovlar soni, jami, o‘rtacha, mediana, eng kichik va eng katta to‘lovni hisoblang. 10 mln so‘mdan katta to‘lovlar soni va ularning tushumdagi ulushini toping.

## 2-bob. pandas asoslari: `Series` va `DataFrame`

### Bobning maqsadi

Ushbu bobda ma’lumotlar tahlilining eng mashhur kutubxonasi — pandas bilan tanishamiz. Iqtisodchi, menejer va yuristlar kundalik ishda ko‘pincha Excel jadvallaridan foydalanadi: satrlar — yozuvlar, ustunlar — ularning xususiyatlari. pandas xuddi shunday jadvallar bilan ishlaydi, lekin har bir amal dastur kodi bilan bajariladi. Shu tufayli tahlilni istalgan vaqtda qayta bajarish, yuz minglab satrli ma’lumotlarni qayta ishlash va hisobotni avtomatlashtirish mumkin bo‘ladi.

Bob yakunida talaba pandas’ning ikki asosiy tuzilmasi — `Series` va `DataFrame` ni farqlay olishi, ularni ro‘yxat, lug‘at va ma’lumotlar bazasidan yarata olishi, jadval tuzilishi va tarkibini `head`, `info`, `describe` yordamida o‘rgana olishi, ustun va satrlarni nom va tartib raqami bo‘yicha tanlay olishi, hisoblangan ustunlar qo‘sha olishi hamda pandas amallarini Excel va SQL’dagi mos amallar bilan solishtira olishi kerak.

### 2.1. pandas nima va `Series` tuzilmasi

**pandas** — jadval ko‘rinishidagi ma’lumotlarni o‘qish, tozalash, o‘zgartirish va tahlil qilish uchun mo‘ljallangan kutubxona. Uning nomi iqtisodiyotdagi “panel data” (panel ma’lumotlar) atamasidan kelib chiqqan: kutubxona dastlab moliyaviy tahlil uchun yaratilgan. Bugungi kunda u banklarda, statistika idoralarida, konsalting kompaniyalarida va ilmiy tadqiqotlarda keng qo‘llaniladi.

pandas’da ikkita asosiy tuzilma bor:

| Tuzilma     | Tavsif                                    | Excel’dagi o‘xshashi | Misol              |
| ----------- | ----------------------------------------- | -------------------- | ------------------ |
| `Series`    | Nomlangan (indekslangan) qiymatlar ustuni | Bitta ustun          | Xizmatlar narxlari |
| `DataFrame` | Bir nechta `Series` dan iborat jadval     | Butun varaq          | Mijozlar jadvali   |

`Series` — 1-bobdagi NumPy massiviga o‘xshaydi, lekin har bir qiymatning **indeksi** (yorlig‘i) bor. 1-bobning 6-misolida qaysi raqam qaysi oy ekanini eslab qolish kerak edi. `Series` da esa har bir qiymat o‘z nomi bilan saqlanadi.

**1-misol. Ro‘yxatdan** **`Series`** **yaratish**

```python
import pandas as pd

narxlar = pd.Series(
    [500_000, 800_000, 3_000_000, 300_000],
    index=["Konsultatsiya", "Shartnoma ekspertizasi", "Sudda vakillik", "Hujjat tayyorlash"],
    name="narx",
)

print(narxlar)
print("\nIndeks  :", list(narxlar.index))
print("Qiymatlar:", narxlar.values)
print("\nSudda vakillik narxi:", narxlar["Sudda vakillik"])
print("O‘rtacha narx       :", narxlar.mean())
print("\n10 % ga oshirilgan narxlar:")
print(narxlar * 1.1)
```

Natija:

```text
Konsultatsiya              500000
Shartnoma ekspertizasi     800000
Sudda vakillik            3000000
Hujjat tayyorlash          300000
Name: narx, dtype: int64

Indeks  : ['Konsultatsiya', 'Shartnoma ekspertizasi', 'Sudda vakillik', 'Hujjat tayyorlash']
Qiymatlar: [ 500000  800000 3000000  300000]

Sudda vakillik narxi: 3000000
O‘rtacha narx       : 1150000.0

10 % ga oshirilgan narxlar:
Konsultatsiya              550000.0
Shartnoma ekspertizasi     880000.0
Sudda vakillik            3300000.0
Hujjat tayyorlash          330000.0
Name: narx, dtype: float64
```

`Series` ekranga ikki ustun ko‘rinishida chiqadi: chapda indeks, o‘ngda qiymatlar. Pastki qatordagi `Name` — seriyaning nomi, `dtype` — qiymatlar turi. `narxlar["Sudda vakillik"]` qiymatni lug‘atdagi kabi kalit bo‘yicha oldi. `narxlar * 1.1` esa 1-bobdagi kabi vektorli amal: barcha narxlar sikl yozmasdan oshirildi, indekslar esa saqlanib qoldi.

`Series` ni lug‘atdan yaratish yanada qulay: lug‘at kalitlari indeksga, qiymatlari esa seriya qiymatlariga aylanadi.

**2-misol. Lug‘atdan** **`Series`** **yaratish: to‘lov usullari bo‘yicha tushum**

```python
import pandas as pd

tushum = pd.Series({"naqd": 800_000, "karta": 1_000_000, "otkazma": 7_600_000})

print(tushum)
print("\nJami:", tushum.sum())
print("\nUlushlar, %:")
print((tushum / tushum.sum() * 100).round(1))
print("\nKamayish tartibida:")
print(tushum.sort_values(ascending=False))
print("\n1 mln so‘mdan kam bo‘lmaganlar:")
print(tushum[tushum >= 1_000_000])
```

Natija:

```text
naqd        800000
karta      1000000
otkazma    7600000
dtype: int64

Jami: 9400000

Ulushlar, %:
naqd        8.5
karta      10.6
otkazma    80.9
dtype: float64

Kamayish tartibida:
otkazma    7600000
karta      1000000
naqd        800000
dtype: int64

1 mln so‘mdan kam bo‘lmaganlar:
karta      1000000
otkazma    7600000
dtype: int64
```

Bu misolda 1-bobda NumPy bilan bajarilgan amallar — ulush hisoblash, saralash, mantiqiy maska bo‘yicha tanlash — `Series` ustida bajarildi. Farqi shundaki, natijada har doim qaysi qiymat qaysi to‘lov usuliga tegishli ekani ko‘rinib turibdi. `sort_values(ascending=False)` kamayish tartibida saralaydi, `round(1)` esa bir xona aniqlikda yaxlitlaydi.

### 2.2. `DataFrame` yaratish

**`DataFrame`** — satr va ustunlardan iborat ikki o‘lchamli jadval. Uning har bir ustuni alohida `Series` bo‘lib, ustunlar har xil turda bo‘lishi mumkin: biri matn, boshqasi son, uchinchisi sana. Barcha ustunlar umumiy satr indeksiga ega.

```text
              ustunlar (columns)
              ┌──────────┬────────────┬───────────┐
   indeks →   │   nomi   │   toifa    │  telefon  │
              ├──────────┼────────────┼───────────┤
      0       │ Karimov  │ jismoniy   │ +99890... │   ← satr
      1       │ “Baraka” │ yuridik    │ +99871... │
      2       │ Azizova  │ jismoniy   │ +99893... │
              └──────────┴────────────┴───────────┘
                    ↑ har bir ustun — Series
```

`DataFrame` ni yaratishning bir nechta usuli bor. Eng ko‘p ishlatiladiganlari — lug‘atlar ro‘yxati (har bir lug‘at — bitta satr) va ro‘yxatlar lug‘ati (har bir kalit — bitta ustun).

**3-misol. Lug‘atlar ro‘yxati va ro‘yxatlar lug‘atidan** **`DataFrame`**

```python
import pandas as pd

# 1-usul: har bir lug‘at — bitta satr (10-mavzudagi csv.DictReader natijasi kabi)
mijozlar = pd.DataFrame([
    {"nomi": "Karimov Anvar", "toifa": "jismoniy", "shahar": "Toshkent"},
    {"nomi": "“Baraka Savdo” MChJ", "toifa": "yuridik", "shahar": "Samarqand"},
    {"nomi": "Azizova Malika", "toifa": "jismoniy", "shahar": "Toshkent"},
])
print(mijozlar)

# 2-usul: har bir kalit — bitta ustun
xizmatlar = pd.DataFrame({
    "nomi": ["Konsultatsiya", "Shartnoma ekspertizasi", "Sudda vakillik", "Hujjat tayyorlash"],
    "narx": [500_000, 800_000, 3_000_000, 300_000],
    "soat": [1, 3, 10, 2],
})
print()
print(xizmatlar)
print("\nO‘lchami:", xizmatlar.shape)
print("Ustunlar:", list(xizmatlar.columns))
print("Turlar:")
print(xizmatlar.dtypes)
```

Natija:

```text
                  nomi     toifa     shahar
0        Karimov Anvar  jismoniy   Toshkent
1  “Baraka Savdo” MChJ   yuridik  Samarqand
2       Azizova Malika  jismoniy   Toshkent

                     nomi     narx  soat
0           Konsultatsiya   500000     1
1  Shartnoma ekspertizasi   800000     3
2          Sudda vakillik  3000000    10
3       Hujjat tayyorlash   300000     2

O‘lchami: (4, 3)
Ustunlar: ['nomi', 'narx', 'soat']
Turlar:
nomi      str
narx    int64
soat    int64
dtype: object
```

pandas satrlarni avtomatik ravishda 0 dan boshlab raqamladi — bu **standart indeks**. `shape` atributi `(satrlar, ustunlar)` juftligini, `columns` — ustun nomlarini, `dtypes` esa har bir ustunning turini qaytaradi. Sonli ustunlar `int64` turiga, matnli ustunlar esa `str` turiga ega bo‘ldi.

**Eslatma:** pandas’ning 3.0 dan oldingi versiyalarida matnli ustunlar turi `object` deb ko‘rsatiladi. Bu farq kodning ishlashiga ta’sir qilmaydi.

Amaliyotda `DataFrame` kamdan-kam hollarda qo‘lda yoziladi. Odatda u fayldan yoki ma’lumotlar bazasidan yuklanadi. `pd.read_sql()` funksiyasi SQL so‘rovini bajaradi va natijani to‘g‘ridan-to‘g‘ri `DataFrame` ko‘rinishida qaytaradi. Ma’lumotlarni yuklash usullari 3-bobda batafsil o‘rganiladi, hozir esa ish bazasidagi jadvallarni o‘qib olamiz.

**4-misol. Ish bazasidan** **`DataFrame`** **yuklash**

```python
import pandas as pd

import baza

baza.bazani_tayyorlash()
ulanish = baza.ulanish_ochish()

tolovlar = pd.read_sql("SELECT * FROM tolovlar", ulanish)
shartnomalar = pd.read_sql("SELECT * FROM shartnomalar", ulanish)
ulanish.close()

print(tolovlar)
print()
print(shartnomalar)
```

Natija:

```text
   tolov_id  shartnoma_id        sana    summa     usul
0         1             1  2026-03-15  1000000    karta
1         2             2  2026-04-02  2000000  otkazma
2         3             2  2026-05-02  1000000  otkazma
3         4             3  2026-04-20   800000     naqd
4         5             4  2026-05-05  3000000  otkazma
5         6             4  2026-06-01  1600000  otkazma

   shartnoma_id        raqam  mijoz_id        sana        holat
0             1  SH-2026-001         1  2026-03-15  yakunlangan
1             2  SH-2026-002         2  2026-04-02         faol
2             3  SH-2026-003         3  2026-04-20         faol
3             4  SH-2026-004         4  2026-05-05         faol
4             5  SH-2026-005         2  2026-05-18        bekor
```

Bitta qator kod jadvalni ustun nomlari bilan birga yukladi. 12–13-mavzularda natijani chiroyli chiqarish uchun `natijani_chiqar()` yordamchi funksiyasini yozgan edik. pandas bu ishni o‘zi bajaradi: `print()` jadvalni tekislangan ustunlar bilan chiqaradi.

### 2.3. Jadval bilan tanishish: `head`, `info`, `describe`

Yangi ma’lumotlar to‘plami bilan ishlashni boshlashdan oldin tahlilchi uning tuzilishini o‘rganadi: nechta satr va ustun bor, ustunlar qaysi turda, bo‘sh qiymatlar bormi, sonlar qanday oraliqda. Buning uchun pandas’da maxsus metodlar bor:

| Metod / atribut                      | Natija                                                    |
| ------------------------------------ | --------------------------------------------------------- |
| `df.head(n)` / `df.tail(n)`          | Birinchi / oxirgi `n` ta satr (standart: 5)               |
| `df.sample(n)`                       | Tasodifiy `n` ta satr                                     |
| `df.shape`                           | Satrlar va ustunlar soni                                  |
| `df.info()`                          | Ustunlar, ularning turi va bo‘sh bo‘lmagan qiymatlar soni |
| `df.describe()`                      | Sonli ustunlar bo‘yicha asosiy statistika                 |
| `df["ustun"].value_counts()`         | Ustundagi har bir qiymat necha marta uchrashi             |
| `df["ustun"].unique()` / `nunique()` | Takrorlanmaydigan qiymatlar / ularning soni               |

**5-misol. Katta bazadagi to‘lovlar jadvalini o‘rganish**

13-mavzu 6-bobida `katta_baza.py` moduli yordamida 50 ming shartnomali sinov bazasi yaratilgan edi. Agar `katta_firma.db` fayli hali yo‘q bo‘lsa, uni `katta_baza.katta_bazani_yaratish()` buyrug‘i bilan yarating: u urug‘ 13 asosida har safar aynan bir xil ma’lumotlarni hosil qiladi.

```python
import pandas as pd

import baza
import katta_baza

if not katta_baza.KATTA_FAYL.exists():
    katta_baza.katta_bazani_yaratish()

ulanish = baza.ulanish_ochish(katta_baza.KATTA_FAYL)
tolovlar = pd.read_sql("SELECT * FROM tolovlar", ulanish)
ulanish.close()

print("O‘lchami:", tolovlar.shape)
print("\nBirinchi 5 ta satr:")
print(tolovlar.head())
print("\nTuzilishi:")
tolovlar.info()
```

Natija:

```text
O‘lchami: (85760, 5)

Birinchi 5 ta satr:
   tolov_id  shartnoma_id        sana    summa     usul
0         1             1  2025-11-10   800000    karta
1         2             1  2025-12-04   800000    karta
2         3             2  2025-07-12  3450000  otkazma
3         4             2  2025-08-08  3450000  otkazma
4         5             3  2025-06-04  1800000  otkazma

Tuzilishi:
<class 'pandas.DataFrame'>
RangeIndex: 85760 entries, 0 to 85759
Data columns (total 5 columns):
 #   Column        Non-Null Count  Dtype
---  ------        --------------  -----
 0   tolov_id      85760 non-null  int64
 1   shartnoma_id  85760 non-null  int64
 2   sana          85760 non-null  str  
 3   summa         85760 non-null  int64
 4   usul          85760 non-null  str  
dtypes: int64(3), str(2)
memory usage: 3.3 MB
```

`info()` metodi muhim ma’lumotlarni bitta jadvalda berdi: 85 mingdan ortiq satr va 5 ta ustun, har bir ustunda nechta bo‘sh bo‘lmagan (`Non-Null`) qiymat borligi va ustun turi. Barcha ustunlarda bo‘sh bo‘lmagan qiymatlar soni satrlar soniga teng, ya’ni bo‘sh qiymatlar yo‘q. `sana` ustuni hozircha matn (`str`) turida: SQLite sanalarni matn sifatida saqlaydi. Uni haqiqiy sana turiga o‘tkazish 3-bobda ko‘riladi. Oxirgi qatordagi `memory usage` jadval kompyuter xotirasida qancha joy egallashini ko‘rsatadi.

**Diqqat:** `info()` natijani o‘zi ekranga chiqaradi va `None` qaytaradi, shuning uchun uni `print(df.info())` ko‘rinishida yozish shart emas: aks holda natija oxirida ortiqcha `None` so‘zi paydo bo‘ladi.

**6-misol. Sonli va matnli ustunlarni o‘rganish**

```python
import pandas as pd

import baza
import katta_baza

ulanish = baza.ulanish_ochish(katta_baza.KATTA_FAYL)
tolovlar = pd.read_sql("SELECT * FROM tolovlar", ulanish)
ulanish.close()

print("Summa ustuni bo‘yicha statistika:")
print(tolovlar["summa"].describe().round())

print("\nTo‘lov usullari:")
print(tolovlar["usul"].value_counts())

print("\nUlushlar:")
print(tolovlar["usul"].value_counts(normalize=True).round(3))

print("\nTo‘lov qilingan shartnomalar soni:", tolovlar["shartnoma_id"].nunique())
print("Eng birinchi va oxirgi sana:", tolovlar["sana"].min(), tolovlar["sana"].max())
```

Natija:

```text
Summa ustuni bo‘yicha statistika:
count       85760.0
mean      2531469.0
std       2459525.0
min            38.0
25%        800000.0
50%       1861592.0
75%       3450000.0
max      21000000.0
Name: summa, dtype: float64

To‘lov usullari:
usul
otkazma    51391
karta      25678
naqd        8691
Name: count, dtype: int64

Ulushlar:
usul
otkazma    0.599
karta      0.299
naqd       0.101
Name: proportion, dtype: float64

To‘lov qilingan shartnomalar soni: 44594
Eng birinchi va oxirgi sana: 2025-01-01 2026-06-30
```

`describe()` sonli ustun uchun sakkizta ko‘rsatkichni berdi: soni (`count`), o‘rtacha (`mean`), standart chetlanish (`std`), eng kichik (`min`), kvartillar (`25%`, `50%`, `75%`) va eng katta (`max`) qiymat. 50 % kvartil — bu mediana. Eng kichik to‘lov atigi 38 so‘m ekani shubha uyg‘otadi: bunday “g‘alati” qiymatlarni aniqlash 5-bobda o‘rganiladi. Mediana o‘rtachadan sezilarli kichik: bu bir nechta juda katta to‘lov o‘rtachani yuqoriga tortayotganini bildiradi (5-bob). `value_counts()` har bir to‘lov usuli necha marta uchrashini kamayish tartibida sanadi, `normalize=True` parametri esa sonlar o‘rniga ulushlarni qaytardi. To‘lovlarning qariyb 60 foizi o‘tkazma orqali qilingan — `katta_baza.py` dagi `[6, 3, 1]` vaznlariga mos.

### 2.4. Ustun va satrlarni tanlash: `[]`, `loc`, `iloc`

Jadvaldan kerakli qismni tanlash — eng ko‘p bajariladigan amal. pandas’da buning uchun uch xil vosita bor:

| Yozuv                   | Nimani tanlaydi                                                     | Natija turi    |
| ----------------------- | ------------------------------------------------------------------- | -------------- |
| `df["summa"]`           | Bitta ustun                                                         | `Series`       |
| `df[["sana", "summa"]]` | Bir nechta ustun (ro‘yxat orqali)                                   | `DataFrame`    |
| `df.loc[satr, ustun]`   | Satr va ustunlarni **yorliq** (indeks qiymati, ustun nomi) bo‘yicha | Tanlovga qarab |
| `df.iloc[satr, ustun]`  | Satr va ustunlarni **tartib raqami** (0, 1, 2...) bo‘yicha          | Tanlovga qarab |

`loc` va `iloc` farqini kitob javonidagi kitoblar misolida tushunish mumkin: `loc` — kitobni nomi bo‘yicha olish (“Iqtisodiyot nazariyasi”ni bering), `iloc` — joylashuvi bo‘yicha olish (“chapdan uchinchi kitobni bering”).

**7-misol. Ustun va satrlarni tanlash**

```python
import pandas as pd

import baza

ulanish = baza.ulanish_ochish()
tolovlar = pd.read_sql("SELECT * FROM tolovlar", ulanish)
ulanish.close()

print("Bitta ustun (Series):")
print(tolovlar["summa"])

print("\nIkki ustun (DataFrame):")
print(tolovlar[["sana", "summa"]])

print("\niloc: birinchi ikki satr, birinchi uch ustun:")
print(tolovlar.iloc[0:2, 0:3])

print("\nloc: indeksi 2 dan 4 gacha bo‘lgan satrlar, ikki ustun:")
print(tolovlar.loc[2:4, ["sana", "usul"]])

print("\nBitta qiymat:", tolovlar.loc[4, "summa"], "|", tolovlar.iloc[4, 3])
```

Natija:

```text
Bitta ustun (Series):
0    1000000
1    2000000
2    1000000
3     800000
4    3000000
5    1600000
Name: summa, dtype: int64

Ikki ustun (DataFrame):
         sana    summa
0  2026-03-15  1000000
1  2026-04-02  2000000
2  2026-05-02  1000000
3  2026-04-20   800000
4  2026-05-05  3000000
5  2026-06-01  1600000

iloc: birinchi ikki satr, birinchi uch ustun:
   tolov_id  shartnoma_id        sana
0         1             1  2026-03-15
1         2             2  2026-04-02

loc: indeksi 2 dan 4 gacha bo‘lgan satrlar, ikki ustun:
         sana     usul
2  2026-05-02  otkazma
3  2026-04-20     naqd
4  2026-05-05  otkazma

Bitta qiymat: 3000000 | 3000000
```

Natijalarni diqqat bilan solishtiring. `iloc[0:2, 0:3]` Python’dagi kesmalar (6-mavzu) kabi ishlaydi: 0 va 1-satrlar, 0, 1 va 2-ustunlar; oxirgi chegara kirmaydi. `loc[2:4, ...]` esa yorliqlar bilan ishlaydi va oxirgi chegara **kiradi**: 2, 3 va 4-indeksli satrlar tanlandi. Bitta qiymatni olishda `loc[4, "summa"]` ustun nomidan, `iloc[4, 3]` esa ustunning tartib raqamidan foydalandi: `summa` — to‘rtinchi ustun (indeksi 3).

**Diqqat:** `loc` va `iloc` dagi kesma chegaralari turlicha ishlashi ko‘p uchraydigan xatolar manbai. Qoidani eslab qoling: `iloc` — Python kesmasi kabi (oxiri kirmaydi), `loc` — yorliqlar bo‘yicha (oxiri kiradi).

Standart indeks (0, 1, 2...) hamisha ham qulay emas. Agar jadvalda har bir satrni bir ma’noli aniqlaydigan ustun (11-mavzudagi birlamchi kalit kabi) bo‘lsa, uni indeksga aylantirish mumkin. Shundan keyin `loc` orqali satrni shu kalit bo‘yicha olish mumkin bo‘ladi.

**8-misol. Indeksni o‘rnatish va kalit bo‘yicha tanlash**

```python
import pandas as pd

import baza

ulanish = baza.ulanish_ochish()
shartnomalar = pd.read_sql("SELECT * FROM shartnomalar", ulanish)
ulanish.close()

shartnomalar = shartnomalar.set_index("raqam")
print(shartnomalar)

print("\nSH-2026-004 shartnomasi:")
print(shartnomalar.loc["SH-2026-004"])

print("\nIkki shartnomaning holati:")
print(shartnomalar.loc[["SH-2026-001", "SH-2026-005"], "holat"])

print("\nIndeksni qayta ustunga aylantirish:")
print(shartnomalar.reset_index().head(2))
```

Natija:

```text
             shartnoma_id  mijoz_id        sana        holat
raqam                                                       
SH-2026-001             1         1  2026-03-15  yakunlangan
SH-2026-002             2         2  2026-04-02         faol
SH-2026-003             3         3  2026-04-20         faol
SH-2026-004             4         4  2026-05-05         faol
SH-2026-005             5         2  2026-05-18        bekor

SH-2026-004 shartnomasi:
shartnoma_id             4
mijoz_id                 4
sana            2026-05-05
holat                 faol
Name: SH-2026-004, dtype: object

Ikki shartnomaning holati:
raqam
SH-2026-001    yakunlangan
SH-2026-005          bekor
Name: holat, dtype: str

Indeksni qayta ustunga aylantirish:
         raqam  shartnoma_id  mijoz_id        sana        holat
0  SH-2026-001             1         1  2026-03-15  yakunlangan
1  SH-2026-002             2         2  2026-04-02         faol
```

`set_index("raqam")` shartnoma raqamini satr yorlig‘iga aylantirdi va yangi jadval qaytardi. Shundan so‘ng `loc["SH-2026-004"]` shartnomani raqami bo‘yicha topdi; bitta satr tanlanganda natija `Series` bo‘ladi va ekranga “ustun nomi — qiymat” ko‘rinishida chiqadi. `reset_index()` teskari amalni bajaradi: yorliqlarni oddiy ustunga qaytaradi va standart raqamli indeksni tiklaydi.

**Muhim:** pandas metodlarining aksariyati jadvalni o‘zgartirmaydi, balki **yangi jadval qaytaradi**. Shuning uchun natijani o‘zgaruvchiga qayta yozish kerak: `shartnomalar = shartnomalar.set_index("raqam")`. Agar faqat `shartnomalar.set_index("raqam")` deb yozilsa, asl jadval o‘zgarmay qoladi. Bu xuddi matn metodlariga o‘xshaydi (3-mavzu): `ism.upper()` asl `ism` ni o‘zgartirmaydi.

### 2.5. Hisoblangan ustunlar va jadvalni o‘zgartirish

Excel’da yangi ustun qo‘shish uchun birinchi katakka formula yozib, uni pastga “cho‘zish” kerak. pandas’da esa butun ustun uchun bitta ifoda yoziladi va u barcha satrlarga birdaniga qo‘llanadi:

```python
df["yangi_ustun"] = ifoda
```

**9-misol. Hisoblangan ustunlar qo‘shish**

```python
import pandas as pd

import baza

ulanish = baza.ulanish_ochish()
tarkib = pd.read_sql(
    """SELECT sx.shartnoma_id, x.nomi AS xizmat, x.narx, sx.miqdor
       FROM shartnoma_xizmatlari sx
       JOIN xizmatlar x ON x.xizmat_id = sx.xizmat_id""",
    ulanish,
)
ulanish.close()

pd.set_option("display.width", 120)          # ekran kengligi (belgilarda)
pd.set_option("display.max_columns", None)   # barcha ustunlarni ko‘rsatish

tarkib["qiymat"] = tarkib["narx"] * tarkib["miqdor"]
tarkib["qqs"] = (tarkib["qiymat"] * 0.12).round().astype(int)
tarkib["jami"] = tarkib["qiymat"] + tarkib["qqs"]
tarkib["katta"] = tarkib["qiymat"] >= 1_500_000

print(tarkib)
print("\nUmumiy qiymat:", tarkib["qiymat"].sum(), "| QQS:", tarkib["qqs"].sum())
```

Natija:

```text
   shartnoma_id                  xizmat     narx  miqdor   qiymat     qqs     jami  katta
0             1           Konsultatsiya   500000       2  1000000  120000  1120000  False
1             2  Shartnoma ekspertizasi   800000       1   800000   96000   896000  False
2             2          Sudda vakillik  3000000       1  3000000  360000  3360000   True
3             3       Hujjat tayyorlash   300000       3   900000  108000  1008000  False
4             3           Konsultatsiya   500000       1   500000   60000   560000  False
5             4          Sudda vakillik  3000000       1  3000000  360000  3360000   True
6             4  Shartnoma ekspertizasi   800000       2  1600000  192000  1792000   True
7             5           Konsultatsiya   500000       1   500000   60000   560000  False

Umumiy qiymat: 11300000 | QQS: 1356000
```

Har bir yangi ustun bitta qatorda yaratildi va barcha sakkizta satr uchun hisoblandi. `katta` ustuni mantiqiy turga ega: taqqoslash natijasi `True` yoki `False`. Bunday ustunlar keyinchalik filtrlash uchun qulay (4-bob). `astype(int)` QQS summasini butun songa aylantirdi.

**Eslatma:** jadval ekranga sig‘masa, pandas o‘rtadagi ustunlarni `...` belgisi bilan yashiradi va oxirida `[8 rows x 8 columns]` kabi o‘lchamni ko‘rsatadi. Misol boshidagi ikki `pd.set_option()` qatori ekran kengligini 120 belgigacha oshiradi va barcha ustunlarni ko‘rsatishni buyuradi. Bu sozlamalar faqat ekranga chiqarishga ta’sir qiladi, ma’lumotlarning o‘zi o‘zgarmaydi. Keyingi misollarda keng jadvallar uchun ham shu qatorlardan foydalanamiz.

pandas’da matnli va sana ustunlari uchun maxsus “vositachilar” mavjud: `.str` matn metodlarini butun ustunga qo‘llaydi, `.dt` esa sanalar bilan ishlaydi (3-bob). Ularning yordamida 3-mavzudagi matn metodlari sikl yozmasdan har bir satrga qo‘llanadi.

**10-misol. Matnli ustunlar bilan ishlash, ustunlarni qayta nomlash va o‘chirish**

```python
import pandas as pd

import baza

ulanish = baza.ulanish_ochish()
tolovlar = pd.read_sql("SELECT * FROM tolovlar", ulanish)
ulanish.close()

tolovlar["oy"] = tolovlar["sana"].str[:7]               # '2026-05-02' → '2026-05'
tolovlar["usul"] = tolovlar["usul"].str.capitalize()    # 'otkazma' → 'Otkazma'
tolovlar["mln_som"] = tolovlar["summa"] / 1_000_000

tolovlar = tolovlar.drop(columns=["tolov_id"])
tolovlar = tolovlar.rename(columns={"shartnoma_id": "shartnoma", "summa": "summa_som"})

print(tolovlar)
print("\nOylar:", list(tolovlar["oy"].unique()))
```

Natija:

```text
   shartnoma        sana  summa_som     usul       oy  mln_som
0          1  2026-03-15    1000000    Karta  2026-03      1.0
1          2  2026-04-02    2000000  Otkazma  2026-04      2.0
2          2  2026-05-02    1000000  Otkazma  2026-05      1.0
3          3  2026-04-20     800000     Naqd  2026-04      0.8
4          4  2026-05-05    3000000  Otkazma  2026-05      3.0
5          4  2026-06-01    1600000  Otkazma  2026-06      1.6

Oylar: ['2026-03', '2026-04', '2026-05', '2026-06']
```

`str[:7]` har bir sanadan birinchi yetti belgini — yil va oyni — kesib oldi. Bu 13-mavzudagi `SUBSTR(sana, 1, 7)` funksiyasining pandas’dagi ko‘rinishi. `str.capitalize()` har bir qiymatning birinchi harfini katta qildi. `drop(columns=[...])` ko‘rsatilgan ustunlarni olib tashladi, `rename(columns={...})` esa lug‘at yordamida ustunlarni qayta nomladi: lug‘at kaliti — eski nom, qiymati — yangi nom.

**Amaliy tavsiya:** pandas’da `apply()` metodi orqali istalgan Python funksiyasini har bir satrga qo‘llash ham mumkin. Bu usul moslashuvchan, lekin u ichkaridan oddiy sikl kabi ishlaydi va katta jadvallarda sekin. Avval vektorli ifoda (`*`, `+`, `.str`, `.dt`) bilan yechish mumkinligini tekshiring, `apply()` ni esa boshqa iloji bo‘lmaganda ishlating.

### 2.6. pandas, Excel va SQL: amallar qiyosi

1-bobning 8-misolida shartnomalardagi xizmatlar bo‘yicha sotuv NumPy yordamida, sikl orqali hisoblangan edi. pandas’da xuddi shu hisobot bir necha qatorda yoziladi. Hozircha `groupby` metodining ishlash tamoyilini to‘liq tushunish shart emas: u 4-bobda batafsil o‘rganiladi.

**11-misol. Xizmatlar bo‘yicha sotuv: 1-bob 8-misolining pandas’dagi ko‘rinishi**

```python
import pandas as pd

import baza

ulanish = baza.ulanish_ochish()
tarkib = pd.read_sql(
    """SELECT x.nomi AS xizmat, x.narx * sx.miqdor AS qiymat
       FROM shartnoma_xizmatlari sx
       JOIN xizmatlar x ON x.xizmat_id = sx.xizmat_id""",
    ulanish,
)
ulanish.close()

hisobot = tarkib.groupby("xizmat")["qiymat"].agg(["count", "sum"])
hisobot["ulush"] = (hisobot["sum"] / hisobot["sum"].sum() * 100).round(1)
print(hisobot.sort_values("sum", ascending=False))
```

Natija:

```text
                        count      sum  ulush
xizmat                                       
Sudda vakillik              2  6000000   53.1
Shartnoma ekspertizasi      2  2400000   21.2
Konsultatsiya               3  2000000   17.7
Hujjat tayyorlash           1   900000    8.0
```

Natija 1-bobdagi bilan bir xil, lekin kod ancha qisqa va tushunarli: “xizmat bo‘yicha guruhlab, qiymatlarni sanab va qo‘shib chiq, so‘ng ulushni hisobla”. Bundan tashqari, natijaning o‘zi ham `DataFrame`: uni saralash, faylga yozish yoki grafikka aylantirish mumkin.

Quyidagi jadvalda ushbu mavzuda o‘rganiladigan asosiy pandas amallari va ularning Excel hamda SQL’dagi o‘xshashlari keltirilgan. Bu jadval oldingi mavzulardagi bilimlarni yangi vosita bilan bog‘lashga yordam beradi.

| Vazifa                    | Excel                        | SQL (12–13-mavzular)             | pandas                                      | Bob  |
| ------------------------- | ---------------------------- | -------------------------------- | ------------------------------------------- | ---- |
| Jadvalni ochish           | Faylni ochish                | `SELECT * FROM t`                | `pd.read_csv()`, `pd.read_sql()`            | 2, 3 |
| Ustunlarni tanlash        | Ustunlarni yashirish         | `SELECT a, b`                    | `df[["a", "b"]]`                            | 2    |
| Hisoblangan ustun         | Formula va uni cho‘zish      | `SELECT narx * miqdor AS qiymat` | `df["qiymat"] = df["narx"] * df["miqdor"]`  | 2    |
| Filtrlash                 | Filtr (voronka belgisi)      | `WHERE`                          | `df[df["summa"] > 1e6]`, `df.query()`       | 4    |
| Saralash                  | Saralash tugmasi             | `ORDER BY`                       | `df.sort_values()`                          | 4    |
| Guruhlash                 | Oraliq jami (Subtotal)       | `GROUP BY`                       | `df.groupby()`                              | 4    |
| Yig‘ma jadval             | PivotTable                   | `GROUP BY`  • `CASE`             | `df.pivot_table()`                          | 4    |
| Jadvallarni birlashtirish | `VLOOKUP` / `XLOOKUP`        | `JOIN`                           | `pd.merge()`                                | 4    |
| Bo‘sh qiymatlar           | Bo‘sh kataklar               | `NULL`, `IS NULL`                | `NaN`, `isna()`, `fillna()`                 | 3    |
| Statistika                | `AVERAGE`, `MEDIAN`, `STDEV` | `AVG` (mediana yo‘q)             | `mean()`, `median()`, `std()`, `describe()` | 5    |
| Grafik                    | Diagramma qo‘shish           | —                                | `df.plot()`, matplotlib                     | 6    |
| Faylga saqlash            | “Saqlash”                    | —                                | `df.to_csv()`, `df.to_excel()`              | 3, 6 |

pandas’ning Excel’dan asosiy afzalligi — **takrorlanuvchanlik**. Excel’da bajarilgan o‘nlab qo‘lda amallarni keyingi oy yangi fayl uchun yana qaytadan bajarish kerak. pandas dasturi esa yangi faylda bir zumda qayta ishga tushiriladi va har safar bir xil, tekshirilgan natija beradi. Bundan tashqari, Excel varag‘i bir million satrdan ortiq ma’lumotni sig‘dira olmaydi, pandas’da esa bunday cheklov yo‘q (faqat kompyuter xotirasi hajmi cheklaydi).

### Bob bo‘yicha xulosa

pandas — jadval ko‘rinishidagi ma’lumotlarni tahlil qilish kutubxonasi. Uning ikkita asosiy tuzilmasi bor: `Series` — indekslangan qiymatlar ustuni, `DataFrame` — umumiy indeksga ega ustunlardan iborat jadval. `Series` ro‘yxat yoki lug‘atdan, `DataFrame` esa lug‘atlar ro‘yxati, ro‘yxatlar lug‘ati yoki `pd.read_sql()` yordamida bevosita ma’lumotlar bazasidan yaratiladi. Ular ustida NumPy kabi vektorli amallar bajariladi, natijada esa yorliqlar saqlanib qoladi.

Yangi jadval bilan tanishish `shape`, `head()`, `info()`, `describe()` va `value_counts()` yordamida boshlanadi. Ustunlar kvadrat qavs orqali, satr va ustunlar esa `loc` (yorliq bo‘yicha, oxirgi chegara kiradi) va `iloc` (tartib raqami bo‘yicha, oxirgi chegara kirmaydi) orqali tanlanadi. Hisoblangan ustunlar butun ustun uchun bitta ifoda bilan qo‘shiladi, matnli ustunlarga esa `.str` orqali murojaat qilinadi. pandas metodlarining aksariyati yangi jadval qaytaradi, shuning uchun natijani o‘zgaruvchiga qayta yozish kerak.

### Nazorat savollari

1. `Series` va `DataFrame` qanday farqlanadi? Ularning Excel’dagi o‘xshashi nima?
2. `Series` va NumPy massivining asosiy farqi nimada? Bu farq tahlilda qanday afzallik beradi?
3. `DataFrame` ni yaratishning qanday usullarini bilasiz? `pd.read_sql()` funksiyasi nima qaytaradi?
4. Yangi ma’lumotlar to‘plami bilan tanishishda qaysi metodlardan foydalaniladi? `info()` va `describe()` qanday ma’lumot beradi?
5. `loc` va `iloc` qanday farqlanadi? `df.loc[2:4]` va `df.iloc[2:4]` nechta satr qaytaradi?
6. Nima uchun `df.set_index("raqam")` qatori yozilgandan keyin ham `df` jadvalining indeksi o‘zgarmay qolishi mumkin?

### Amaliy topshiriqlar

**1-topshiriq.** Guruhingizdagi 5 nafar talabaning familiyasi indeks, “Dasturlash asoslari” fanidan bahosi esa qiymat bo‘lgan `Series` yarating. O‘rtacha bahoni, eng yuqori bahoni olgan talabani (`idxmax()`) va bahosi 4 dan past bo‘lgan talabalarni toping.

**2-topshiriq.** Lug‘atlar ro‘yxati yordamida 6 ta mahsulotdan iborat `DataFrame` yarating: nomi, toifasi, narxi, ombordagi miqdori. Ombordagi qiymat (`narx * miqdor`) ustunini qo‘shing. `info()` va `describe()` natijalarini tahlil qiling.

**3-topshiriq.** Ish bazasidagi `mijozlar` jadvalini `pd.read_sql()` yordamida yuklang. `stir` ustunida nechta qiymat borligini `info()` orqali aniqlang va natijani 12-mavzudagi `NULL` tushunchasi bilan izohlang.

**4-topshiriq.** Katta bazadagi `shartnomalar` jadvalini yuklang. Uning o‘lchamini, `holat` ustunidagi qiymatlar soni va ulushini, eng birinchi va eng oxirgi shartnoma sanasini aniqlang. Natijalarni `katta_baza.py` dagi `[65, 25, 10]` vaznlari bilan solishtiring.

**5-topshiriq.** 7-misoldagi `tolovlar` jadvalidan `loc` va `iloc` yordamida quyidagilarni tanlang: a) oxirgi uchta satr; b) faqat `sana` va `usul` ustunlari; c) 3-indeksli satrning `summa` qiymati. Har bir tanlovni ikki usulda yozing.

**6-topshiriq.** 9-misoldagi `tarkib` jadvaliga quyidagi ustunlarni qo‘shing: a) 10 % chegirmali narx; b) xizmat nomining birinchi so‘zi (`.str.split().str[0]`); c) qiymat 1 mln so‘mdan oshsa `True`, aks holda `False` bo‘lgan ustun. Keraksiz ustunlarni o‘chirib, qolganlarini o‘zbekcha nomlang.

## 3-bob. Ma’lumotlarni yuklash, tozalash va tayyorlash

### Bobning maqsadi

Ushbu bobda tahlilning eng ko‘p vaqt talab qiladigan, lekin ko‘pincha e’tibordan chetda qoladigan bosqichi — ma’lumotlarni tayyorlash o‘rganiladi. Tahlilchilar orasida mashhur ibora bor: “ishning 80 foizi ma’lumotni tozalash, 20 foizi esa tahlil”. Bank ko‘chirmasi, boshqa bo‘limdan kelgan Excel fayl yoki qo‘lda to‘ldirilgan reyestrda sanalar turli formatda yozilgan, summalar matn ko‘rinishida kiritilgan, ayrim kataklar bo‘sh qolgan, bir yozuv esa ikki marta takrorlangan bo‘lishi mumkin. Bunday ma’lumot asosida chiqarilgan xulosa noto‘g‘ri bo‘ladi, shuning uchun tahlil har doim tozalashdan boshlanadi.

Bob yakunida talaba CSV, Excel va SQLite manbalaridan ma’lumotlarni `DataFrame` ga yuklay olishi, ustun turlarini tekshirib, ularni kerakli turga (son, sana) o‘tkaza olishi, bo‘sh qiymatlarni aniqlab, ularni to‘ldirish yoki olib tashlash haqida asosli qaror qabul qila olishi, takroriy va noto‘g‘ri yozuvlarni topa olishi, “iflos” ma’lumotlarni tozalovchi funksiya yoza olishi hamda tozalangan ma’lumotni fayl yoki bazaga saqlay olishi kerak.

### 3.1. Ma’lumot manbalari: CSV, Excel va SQLite

pandas o‘nlab formatdagi ma’lumotlarni o‘qiy oladi. Funksiyalar nomi bir xil qolipda tuzilgan: o‘qish uchun `pd.read_<format>()`, yozish uchun `df.to_<format>()`.

| Manba                  | O‘qish            | Yozish          | Qo‘shimcha talab     |
| ---------------------- | ----------------- | --------------- | -------------------- |
| CSV fayl               | `pd.read_csv()`   | `df.to_csv()`   | —                    |
| Excel fayl (`.xlsx`)   | `pd.read_excel()` | `df.to_excel()` | openpyxl kutubxonasi |
| SQL ma’lumotlar bazasi | `pd.read_sql()`   | `df.to_sql()`   | `sqlite3` ulanishi   |
| JSON fayl              | `pd.read_json()`  | `df.to_json()`  | —                    |
| Veb-sahifadagi jadval  | `pd.read_html()`  | `df.to_html()`  | lxml kutubxonasi     |

10-mavzuda CSV fayllarni `csv` moduli yordamida o‘qigan va yozgan edik. O‘shanda o‘zbekcha harflar Excel’da to‘g‘ri ko‘rinishi uchun `utf-8-sig` kodirovkasidan, ustunlar Excel’da to‘g‘ri ajralishi uchun esa `;` ajratuvchidan foydalandik. pandas’da ham aynan shu parametrlar ishlatiladi.

**1-misol. CSV faylga yozish va uni qayta o‘qish**

```python
import pandas as pd

import baza

baza.bazani_tayyorlash()
ulanish = baza.ulanish_ochish()
tolovlar = pd.read_sql("SELECT * FROM tolovlar", ulanish)
ulanish.close()

tolovlar.to_csv("tolovlar.csv", sep=";", index=False, encoding="utf-8-sig")
print(open("tolovlar.csv", encoding="utf-8-sig").read())

notogri = pd.read_csv("tolovlar.csv", encoding="utf-8-sig")
print("Ajratuvchisiz o‘qilganda:", notogri.shape)
print(list(notogri.columns))

togri = pd.read_csv("tolovlar.csv", sep=";", encoding="utf-8-sig")
print("\nTo‘g‘ri o‘qilganda:", togri.shape)
print(togri.dtypes)
```

Natija:

```text
tolov_id;shartnoma_id;sana;summa;usul
1;1;2026-03-15;1000000;karta
2;2;2026-04-02;2000000;otkazma
3;2;2026-05-02;1000000;otkazma
4;3;2026-04-20;800000;naqd
5;4;2026-05-05;3000000;otkazma
6;4;2026-06-01;1600000;otkazma

Ajratuvchisiz o‘qilganda: (6, 1)
['tolov_id;shartnoma_id;sana;summa;usul']

To‘g‘ri o‘qilganda: (6, 5)
tolov_id        int64
shartnoma_id    int64
sana              str
summa           int64
usul              str
dtype: object
```

`to_csv()` jadvalni faylga yozdi. `index=False` parametri muhim: busiz pandas faylning birinchi ustuniga 0, 1, 2... indekslarini ham yozib qo‘yadi. Faylni o‘qishda ajratuvchi ko‘rsatilmasa, pandas standart ajratuvchi — vergulni kutadi va butun satrni **bitta** ustun deb o‘qiydi: natija 6 satr va 1 ustundan iborat bo‘ldi. Ajratuvchi to‘g‘ri berilganda esa jadval 5 ustun bilan tiklandi, pandas esa sonli ustunlarni avtomatik ravishda `int64` turiga o‘tkazdi.

**Amaliy tavsiya:** faylni o‘qigandan keyin har doim `shape` va `dtypes` ni tekshiring. Ustunlar soni kutilganidan kam bo‘lsa, ajratuvchi noto‘g‘ri; sonli ustun `str` turida bo‘lsa, unda son bo‘lmagan qiymatlar bor (3.2-bo‘lim).

Excel fayllar bilan ishlash ham xuddi shunday. Bitta Excel faylda bir nechta varaq bo‘lishi mumkin, shuning uchun o‘qishda kerakli varaq nomi `sheet_name` parametri bilan beriladi.

**2-misol. Excel fayl bilan ishlash**

```python
import pandas as pd

import baza

ulanish = baza.ulanish_ochish()
mijozlar = pd.read_sql("SELECT mijoz_id, nomi, toifa FROM mijozlar", ulanish)
xizmatlar = pd.read_sql("SELECT nomi, narx FROM xizmatlar", ulanish)
ulanish.close()

with pd.ExcelWriter("firma.xlsx") as yozuvchi:
    mijozlar.to_excel(yozuvchi, sheet_name="Mijozlar", index=False)
    xizmatlar.to_excel(yozuvchi, sheet_name="Xizmatlar", index=False)

varaqlar = pd.read_excel("firma.xlsx", sheet_name=None)    # barcha varaqlar
print("Varaqlar:", list(varaqlar))

narxlar = pd.read_excel("firma.xlsx", sheet_name="Xizmatlar")
print(narxlar)
```

Natija:

```text
Varaqlar: ['Mijozlar', 'Xizmatlar']
                     nomi     narx
0           Konsultatsiya   500000
1  Shartnoma ekspertizasi   800000
2          Sudda vakillik  3000000
3       Hujjat tayyorlash   300000
```

`pd.ExcelWriter` bitta Excel faylga bir nechta varaq yozish imkonini beradi. U `with` bloki ichida ishlatiladi (10-mavzu): blok tugaganda fayl avtomatik saqlanadi va yopiladi. `sheet_name=None` bilan o‘qilganda pandas **barcha** varaqlarni lug‘at ko‘rinishida qaytaradi: kalit — varaq nomi, qiymat — `DataFrame`. Excel bilan ishlash uchun openpyxl kutubxonasi o‘rnatilgan bo‘lishi kerak, lekin uni alohida `import` qilish shart emas: pandas uni o‘zi chaqiradi.

Ma’lumotlar bazasidan o‘qishda 12-mavzuda o‘rganilgan qoida amal qiladi: foydalanuvchi kiritgan qiymatlar so‘rov matniga qo‘shilmaydi, balki parametr sifatida uzatiladi. `pd.read_sql()` da buning uchun `params` argumenti bor.

**3-misol. Parametrli so‘rov va sanalarni o‘qish**

```python
import pandas as pd

import baza

ulanish = baza.ulanish_ochish()
sorov = """SELECT sh.raqam, m.nomi AS mijoz, t.sana, t.summa, t.usul
           FROM tolovlar t
           JOIN shartnomalar sh ON sh.shartnoma_id = t.shartnoma_id
           JOIN mijozlar m      ON m.mijoz_id = sh.mijoz_id
           WHERE t.sana BETWEEN ? AND ?"""

may = pd.read_sql(sorov, ulanish, params=("2026-05-01", "2026-06-30"),
                  parse_dates=["sana"])
ulanish.close()

print(may)
print()
print(may.dtypes)
```

Natija:

```text
         raqam                mijoz       sana    summa     usul
0  SH-2026-002  “Baraka Savdo” MChJ 2026-05-02  1000000  otkazma
1  SH-2026-004    “Orient Trans” AJ 2026-05-05  3000000  otkazma
2  SH-2026-004    “Orient Trans” AJ 2026-06-01  1600000  otkazma

raqam               str
mijoz               str
sana     datetime64[us]
summa             int64
usul                str
dtype: object
```

So‘rov uch jadvalni birlashtirdi va may–iyun oylaridagi to‘lovlarni qaytardi. `params` kortejidagi qiymatlar so‘rovdagi `?` belgilari o‘rniga xavfsiz tarzda qo‘yildi. `parse_dates=["sana"]` parametri `sana` ustunini matndan haqiqiy sana turiga (`datetime64`) o‘tkazdi. Bu turning afzalliklari keyingi bo‘limda ko‘rsatiladi.

### 3.2. Ma’lumot turlari: sonlar, matnlar va sanalar

Har bir ustunning turi u bilan qanday amallar bajarish mumkinligini belgilaydi. Sonlarni qo‘shish va o‘rtachasini topish mumkin, matnlarni esa yo‘q. Sanalar orasidagi kunlar sonini hisoblash mumkin, matn ko‘rinishidagi sanalar orasida esa yo‘q.

| pandas turi                        | Ma’nosi                                      | Misol qiymatlar              |
| ---------------------------------- | -------------------------------------------- | ---------------------------- |
| `int64`                            | Butun son                                    | `1000000`, `3`               |
| `float64`                          | Kasr son (bo‘sh qiymat `NaN` ham shu turda)  | `1566666.67`, `NaN`          |
| `bool`                             | Mantiqiy qiymat                              | `True`, `False`              |
| `str` (eski versiyalarda `object`) | Matn                                         | `"otkazma"`, `"SH-2026-001"` |
| `datetime64`                       | Sana va vaqt                                 | `2026-05-05`                 |
| `category`                         | Takrorlanuvchi qiymatlar to‘plami (tejamkor) | `"faol"`, `"bekor"`          |

Turlarni o‘zgartirish uchun uch asosiy vosita ishlatiladi:

- `df["ustun"].astype(tur)` — qiymatlar to‘g‘ri bo‘lganda turni o‘zgartiradi;
- `pd.to_numeric(ustun, errors="coerce")` — matnni songa o‘tkazadi, o‘tkazib bo‘lmaydigan qiymatlarni `NaN` ga aylantiradi;
- `pd.to_datetime(ustun, errors="coerce")` — matnni sanaga o‘tkazadi, noto‘g‘ri sanalarni `NaT` (“Not a Time” — sana yo‘q) ga aylantiradi.

**4-misol. Sana ustuni bilan ishlash:** **`.dt`** **vositachisi**

```python
import pandas as pd

import baza

pd.set_option("display.width", 120)
pd.set_option("display.max_columns", None)

ulanish = baza.ulanish_ochish()
sh = pd.read_sql("SELECT raqam, sana, holat FROM shartnomalar", ulanish)
ulanish.close()

print("Turi o‘zgartirilishidan oldin:", sh["sana"].dtype)
sh["sana"] = pd.to_datetime(sh["sana"])
print("O‘zgartirilgandan keyin       :", sh["sana"].dtype)

BUGUN = pd.Timestamp("2026-07-05")
sh["yil"] = sh["sana"].dt.year
sh["oy"] = sh["sana"].dt.month
sh["chorak"] = sh["sana"].dt.quarter
sh["hafta_kuni"] = sh["sana"].dt.dayofweek + 1        # 1 — dushanba
sh["necha_kun"] = (BUGUN - sh["sana"]).dt.days
sh["muddat"] = sh["sana"] + pd.DateOffset(months=6)   # 6 oylik shartnoma

print()
print(sh)
```

Natija:

```text
Turi o‘zgartirilishidan oldin: str
O‘zgartirilgandan keyin       : datetime64[us]

         raqam       sana        holat   yil  oy  chorak  hafta_kuni  necha_kun     muddat
0  SH-2026-001 2026-03-15  yakunlangan  2026   3       1           7        112 2026-09-15
1  SH-2026-002 2026-04-02         faol  2026   4       2           4         94 2026-10-02
2  SH-2026-003 2026-04-20         faol  2026   4       2           1         76 2026-10-20
3  SH-2026-004 2026-05-05         faol  2026   5       2           2         61 2026-11-05
4  SH-2026-005 2026-05-18        bekor  2026   5       2           1         48 2026-11-18
```

Sana turiga o‘tkazilgan ustun bilan matnda bajarib bo‘lmaydigan amallarni bajarish mumkin. `.dt` vositachisi sananing qismlarini ajratib oladi: yil, oy, chorak, hafta kuni (`dayofweek` dushanbani 0 deb hisoblaydi, shuning uchun 1 qo‘shildi). Ikki sananing ayirmasi “vaqt oralig‘i” beradi, `.dt.days` esa uni kunlarga aylantiradi: 1-shartnoma tuzilganiga 112 kun bo‘lgan. `pd.DateOffset(months=6)` sanaga olti oy qo‘shdi, oyning uzunligi turlicha ekanini pandas o‘zi hisobga oladi. 13-mavzuda bunday hisoblar uchun SQLite’ning `JULIANDAY()` va `DATE(sana, '+6 months')` funksiyalaridan foydalangan edik.

`BUGUN` o‘zgarmasi 13-mavzudagi kelishuvga muvofiq qat’iy sana sifatida berildi: natijalar qo‘llanmadagi bilan bir xil chiqishi uchun. Haqiqiy dasturda `pd.Timestamp.today().normalize()` yoziladi.

**5-misol. Matnni songa o‘tkazish va xatoli qiymatlar**

```python
import pandas as pd

summalar = pd.Series(["1200000", "800 000", "1,5 mln", "", "950000", "abc"])
print("Asl qiymatlar:", list(summalar))

try:
    summalar.astype(int)
except ValueError as xato:
    print("astype xatosi:", xato)

sonlar = pd.to_numeric(summalar, errors="coerce")
print("\nto_numeric(errors='coerce'):")
print(sonlar)

tozalangan = summalar.str.replace(" ", "")
print("\nBo‘shliqlar olib tashlangandan keyin:")
print(pd.to_numeric(tozalangan, errors="coerce"))
```

Natija:

```text
Asl qiymatlar: ['1200000', '800 000', '1,5 mln', '', '950000', 'abc']
astype xatosi: invalid literal for int() with base 10: '800 000'

to_numeric(errors='coerce'):
0    1200000.0
1          NaN
2          NaN
3          NaN
4     950000.0
5          NaN
dtype: float64

Bo‘shliqlar olib tashlangandan keyin:
0    1200000.0
1     800000.0
2          NaN
3          NaN
4     950000.0
5          NaN
dtype: float64
```

`astype(int)` birinchi noto‘g‘ri qiymatda to‘xtadi va xatolik berdi. `pd.to_numeric(..., errors="coerce")` esa songa aylantirib bo‘lmaydigan barcha qiymatlarni `NaN` bilan almashtirdi va dastur to‘xtamadi. Diqqat qiling: `"800 000"` ham `NaN` ga aylandi, chunki unda bo‘shliq bor. Bo‘shliqlar `.str.replace(" ", "")` bilan olib tashlangandan keyin u to‘g‘ri o‘qildi. `"1,5 mln"` va `"abc"` kabi qiymatlarni esa avtomatik tuzatib bo‘lmaydi: ular bo‘yicha manbaga murojaat qilish kerak.

**Diqqat:** `errors="coerce"` xatolarni “yashiradi”: noto‘g‘ri qiymatlar jimgina `NaN` ga aylanadi. Shuning uchun o‘tkazishdan keyin har doim nechta `NaN` paydo bo‘lganini tekshiring va ularni asl qiymatlar bilan solishtiring. Aks holda muhim to‘lov hisobotdan sezdirmasdan tushib qolishi mumkin.

### 3.3. Bo‘sh qiymatlar: `NaN`

12-mavzuda ma’lumotlar bazasidagi `NULL` — “qiymat noma’lum” degan ma’noni bildirishini o‘rgandik. pandas’da bunday qiymatlar `NaN` (“Not a Number”), sanalar uchun `NaT`, ba’zan esa `None` ko‘rinishida bo‘ladi. Ularning barchasi bir xil tushunchani — **yo‘q qiymatni** — anglatadi.

| Amal                                   | Metod                | Izoh                                          |
| -------------------------------------- | -------------------- | --------------------------------------------- |
| Bo‘sh qiymatni aniqlash                | `isna()` / `notna()` | Har bir katak uchun `True`/`False`            |
| Ustunlar bo‘yicha sanash               | `df.isna().sum()`    | Har bir ustunda nechta bo‘sh qiymat bor       |
| Bo‘sh qiymatli satrlarni olib tashlash | `dropna()`           | `subset=` bilan faqat ayrim ustunlar bo‘yicha |
| Bo‘sh qiymatni to‘ldirish              | `fillna(qiymat)`     | Doimiy qiymat, o‘rtacha, mediana va hokazo    |

**6-misol. Bo‘sh qiymatlarni aniqlash va to‘ldirish**

```python
import pandas as pd

import baza

ulanish = baza.ulanish_ochish()
mijozlar = pd.read_sql("SELECT nomi, toifa, stir FROM mijozlar", ulanish)
ulanish.close()

print(mijozlar)
print("\nBo‘sh qiymatlar soni:")
print(mijozlar.isna().sum())

print("\nSTIR’i ko‘rsatilmagan mijozlar:")
print(mijozlar[mijozlar["stir"].isna()]["nomi"].tolist())

mijozlar["stir"] = mijozlar["stir"].fillna("ko‘rsatilmagan")
print()
print(mijozlar)
```

Natija:

```text
                  nomi     toifa       stir
0        Karimov Anvar  jismoniy        NaN
1  “Baraka Savdo” MChJ   yuridik  305123456
2       Azizova Malika  jismoniy        NaN
3    “Orient Trans” AJ   yuridik  307654321
4       Olimov Sherzod  jismoniy        NaN

Bo‘sh qiymatlar soni:
nomi     0
toifa    0
stir     3
dtype: int64

STIR’i ko‘rsatilmagan mijozlar:
['Karimov Anvar', 'Azizova Malika', 'Olimov Sherzod']

                  nomi     toifa            stir
0        Karimov Anvar  jismoniy  ko‘rsatilmagan
1  “Baraka Savdo” MChJ   yuridik       305123456
2       Azizova Malika  jismoniy  ko‘rsatilmagan
3    “Orient Trans” AJ   yuridik       307654321
4       Olimov Sherzod  jismoniy  ko‘rsatilmagan
```

Bazadagi `NULL` qiymatlar pandas’ga bo‘sh qiymat (`NaN`) sifatida o‘tdi. `isna().sum()` har bir ustun bo‘yicha bo‘sh qiymatlarni sanadi: faqat `stir` ustunida uchta bo‘sh qiymat bor. `mijozlar["stir"].isna()` maskasi STIR’i yo‘q mijozlarni tanladi (13-mavzudagi `WHERE stir IS NULL` ning pandas’dagi ko‘rinishi). `fillna()` esa bo‘sh kataklarni ko‘rsatilgan matn bilan to‘ldirdi.

Bo‘sh qiymat bilan nima qilish kerakligi uning **ma’nosiga** bog‘liq. Bu texnik emas, balki mazmunli qaror:

| Holat                              | Misol                             | To‘g‘ri yechim                                 |
| ---------------------------------- | --------------------------------- | ---------------------------------------------- |
| Qiymat tabiatan bo‘lmaydi          | Jismoniy shaxsning STIR’i         | Bo‘sh qoldirish yoki “ko‘rsatilmagan”          |
| Qiymat ma’lum, lekin kiritilmagan  | Shartnoma sanasi                  | Manbadan aniqlash; tahlilda alohida belgilash  |
| Qiymatning yo‘qligi 0 ni anglatadi | Biror oyda to‘lov bo‘lmagan       | 0 bilan to‘ldirish                             |
| Qiymat taxminiy baholanishi mumkin | So‘rovnomada yoshi ko‘rsatilmagan | Mediana bilan to‘ldirish (ehtiyotkorlik bilan) |
| Yozuv tahlil uchun yaroqsiz        | Summasi yo‘q to‘lov               | Olib tashlash va hisobotda qayd etish          |

**7-misol. Bo‘sh qiymatlarning hisob-kitobga ta’siri**

```python
import numpy as np
import pandas as pd

ish_haqi = pd.DataFrame({
    "xodim": ["Rahimov", "Sobirova", "Qodirov", "Yusupov", "Nazarova"],
    "bolim": ["Sud", "Sud", "Korporativ", "Korporativ", "Korporativ"],
    "bonus": [2_000_000, np.nan, 1_500_000, np.nan, 1_000_000],
})
print(ish_haqi)

print("\nsum()  :", ish_haqi["bonus"].sum())
print("mean() :", ish_haqi["bonus"].mean())
print("count():", ish_haqi["bonus"].count(), "| len():", len(ish_haqi))

print("\nBo‘sh qiymat 0 deb hisoblansa:")
print("mean() :", ish_haqi["bonus"].fillna(0).mean())

print("\nBonusi bor xodimlar:")
print(ish_haqi.dropna(subset=["bonus"]))
```

Natija:

```text
      xodim       bolim      bonus
0   Rahimov         Sud  2000000.0
1  Sobirova         Sud        NaN
2   Qodirov  Korporativ  1500000.0
3   Yusupov  Korporativ        NaN
4  Nazarova  Korporativ  1000000.0

sum()  : 4500000.0
mean() : 1500000.0
count(): 3 | len(): 5

Bo‘sh qiymat 0 deb hisoblansa:
mean() : 900000.0

Bonusi bor xodimlar:
      xodim       bolim      bonus
0   Rahimov         Sud  2000000.0
2   Qodirov  Korporativ  1500000.0
4  Nazarova  Korporativ  1000000.0
```

`np.nan` — qo‘lda bo‘sh qiymat yozish usuli. pandas’ning agregat funksiyalari `NaN` qiymatlarni **tashlab ketadi**: `sum()` faqat uchta qiymatni qo‘shdi, `mean()` esa yig‘indini 3 ga bo‘ldi (SQL’dagi `AVG` ham xuddi shunday ishlaydi, 13-mavzu 3-bob). `count()` bo‘sh bo‘lmagan qiymatlarni, `len()` esa barcha satrlarni sanaydi. Agar bo‘sh qiymat “bonus berilmagan”, ya’ni 0 degan ma’noni bildirsa, o‘rtacha 1,5 mln emas, 0,9 mln so‘m bo‘ladi. Bitta jadvaldan ikki xil xulosa chiqdi: qaysi biri to‘g‘ri ekanini faqat ma’lumot mazmunini bilgan mutaxassis aytib bera oladi.

**Muhim:** bo‘sh qiymatlarni “o‘ylamasdan” 0 bilan to‘ldirish yoki olib tashlash tahlildagi eng ko‘p uchraydigan xatolardan biri. Qaror qabul qilinganidan keyin uni hisobotda yozib qo‘ying: “bonus ko‘rsatilmagan 2 nafar xodim hisobga olinmadi”.

### 3.4. Takroriy va noto‘g‘ri yozuvlar

Ma’lumotlar bazasida `PRIMARY KEY` va `UNIQUE` cheklovlari (11-mavzu) takroriy yozuvlarga yo‘l qo‘ymaydi. Excel fayl yoki boshqa tizimdan kelgan ma’lumotda esa bunday himoya yo‘q: bitta to‘lov ikki marta kiritilgan bo‘lishi mumkin. Bundan tashqari, matnli qiymatlar bir xil ma’noda, lekin turlicha yozilgan bo‘ladi: `"otkazma"`, `"O‘tkazma"`, `" otkazma "`. Kompyuter uchun bular uch xil qiymat.

| Muammo                       | Aniqlash                                  | Tuzatish                                      |
| ---------------------------- | ----------------------------------------- | --------------------------------------------- |
| To‘liq takroriy satrlar      | `df.duplicated()`                         | `df.drop_duplicates()`                        |
| Kalit bo‘yicha takrorlanish  | `df.duplicated(subset=[...])`             | `drop_duplicates(subset=[...], keep="first")` |
| Ortiqcha bo‘shliqlar         | `value_counts()`                          | `.str.strip()`                                |
| Harf registri farqi          | `value_counts()`                          | `.str.lower()`                                |
| Bir ma’noli turli yozuvlar   | `unique()`                                | `.replace({...})`                             |
| Mantiqan noto‘g‘ri qiymatlar | Shart bilan maska: `df[df["summa"] <= 0]` | Olib tashlash yoki tuzatish                   |

**8-misol. Takroriy yozuvlar va bir xil qiymatlarning turlicha yozilishi**

```python
import pandas as pd

reyestr = pd.DataFrame({
    "hujjat": ["T-101", "T-102", "T-102", "T-103", "T-104", "T-105"],
    "summa":  [1_000_000, 2_000_000, 2_000_000, 800_000, 3_000_000, 1_600_000],
    "usul":   ["Karta", "otkazma", "otkazma", " naqd", "O‘tkazma", "OTKAZMA "],
})
print(reyestr)

print("\nTakroriy satrlar:", reyestr.duplicated().sum())
reyestr = reyestr.drop_duplicates()

print("\nTozalashdan oldin:", reyestr["usul"].unique().tolist())
reyestr["usul"] = (reyestr["usul"]
                   .str.strip()
                   .str.lower()
                   .replace({"o‘tkazma": "otkazma"}))
print("Tozalashdan keyin:", reyestr["usul"].unique().tolist())

print()
print(reyestr.groupby("usul")["summa"].sum())
```

Natija:

```text
  hujjat    summa      usul
0  T-101  1000000     Karta
1  T-102  2000000   otkazma
2  T-102  2000000   otkazma
3  T-103   800000      naqd
4  T-104  3000000  O‘tkazma
5  T-105  1600000  OTKAZMA 

Takroriy satrlar: 1

Tozalashdan oldin: ['Karta', 'otkazma', ' naqd', 'O‘tkazma', 'OTKAZMA ']
Tozalashdan keyin: ['karta', 'otkazma', 'naqd']

usul
karta      1000000
naqd        800000
otkazma    6600000
Name: summa, dtype: int64
```

`duplicated()` har bir satr o‘zidan oldingi satrlardan birining aynan nusxasi ekanini tekshiradi va bitta takroriy satr topdi (`T-102`). `drop_duplicates()` uni olib tashladi, birinchi uchragan nusxa qoldi. To‘lov usullari besh xil ko‘rinishda yozilgan edi. Metodlar zanjiri ularni bir xil holatga keltirdi: `strip()` boshidagi va oxiridagi bo‘shliqlarni olib tashladi, `lower()` barcha harflarni kichik qildi, `replace()` esa lug‘at bo‘yicha `"o‘tkazma"` ni bazadagi `"otkazma"` yozuviga almashtirdi. Shundan keyingina guruhlash to‘g‘ri natija berdi: tozalanmaganida `"otkazma"`, `"O‘tkazma"` va `"OTKAZMA "` uch xil guruh bo‘lib chiqardi.

Metodlar zanjirini qavs ichida bir nechta qatorga bo‘lib yozish kodni o‘qishni osonlashtiradi: har bir qatorda bitta amal.

### 3.5. “Iflos” reyestrni tozalash: amaliy holat

Endi o‘rganilgan usullarni haqiqiy vaziyatga yaqin masalada qo‘llaymiz. Firma buxgalteriyasi bank va kassadan kelgan to‘lovlarni Excel’da qo‘lda yuritadi va oy oxirida uni CSV faylga saqlab, tahlilchiga yuboradi. Fayl quyidagicha ko‘rinadi:

```text
Sana;Shartnoma;Mijoz;Summa;Usul
02.04.2026;SH-2026-002;“Baraka Savdo” MChJ;2 000 000;otkazma
20.04.2026;SH-2026-003;Azizova Malika ;800000;Naqd
2026-05-02;SH-2026-002;“baraka savdo” mchj;1000000;O‘tkazma
05.05.2026;SH-2026-004;“Orient Trans” AJ;3 000 000 so‘m;otkazma
05.05.2026;SH-2026-004;“Orient Trans” AJ;3 000 000 so‘m;otkazma
12.05.2026;SH-2026-003;Azizova Malika;;karta
18.05.2026;SH-2026-001;Karimov Anvar;-500000;karta
31.05.2026;SH-2026-003;azizova malika;400000;KARTA
01.06.2026;SH-2026-004;“Orient Trans” AJ;1600000;otkazma
15.06.2026;sh-2026-005;“Baraka Savdo” MChJ;500000;naqd
31.06.2026;SH-2026-003;Azizova Malika;300000;karta
```

Faylni diqqat bilan ko‘rib chiqsak, bir nechta muammoni sezish mumkin:

| № | Muammo                                                  | Qaysi satrlarda     |
| - | ------------------------------------------------------- | ------------------- |
| 1 | Sanalar ikki xil formatda: `02.04.2026` va `2026-05-02` | 3-satr              |
| 2 | Mavjud bo‘lmagan sana: 31-iyun                          | Oxirgi satr         |
| 3 | Summa matn ko‘rinishida: bo‘shliqlar, “so‘m” so‘zi      | 1, 4, 5-satrlar     |
| 4 | Summa ko‘rsatilmagan                                    | 6-satr              |
| 5 | Manfiy summa (qaytarilgan to‘lov yoki xato)             | 7-satr              |
| 6 | To‘liq takrorlangan yozuv                               | 4 va 5-satrlar      |
| 7 | Mijoz nomida ortiqcha bo‘shliq va harf registri farqi   | 2, 3, 8-satrlar     |
| 8 | To‘lov usuli va shartnoma raqami turlicha yozilgan      | 2, 3, 8, 10-satrlar |

Bu muammolarni tuzatuvchi funksiya yozamiz. Funksiya nafaqat tozalangan jadvalni, balki **tozalash hisobotini** ham qaytaradi: qaysi bosqichda nechta yozuv olib tashlandi. Bunday hisobot tahlil natijasiga ishonch hosil qilish uchun zarur.

**9-misol. Reyestrni tozalash funksiyasi**

```python
"""To‘lovlar reyestrini tozalash moduli."""
import pandas as pd

USULLAR = {"o‘tkazma": "otkazma", "otkazma": "otkazma",
           "karta": "karta", "naqd": "naqd"}

def reyestrni_tozalash(df):
    """Reyestrni tozalaydi. (tozalangan_jadval, hisobot_royxati) qaytaradi."""
    df = df.copy()
    hisobot = [f"Boshlang‘ich yozuvlar: {len(df)}"]

    # 1. Ustun nomlari: kichik harf, bo‘shliqsiz
    df.columns = df.columns.str.strip().str.lower()

    # 2. Matnli ustunlar: ortiqcha bo‘shliqlar va yozilish shakli
    df["mijoz"] = df["mijoz"].str.strip().str.title()
    df["shartnoma"] = df["shartnoma"].str.strip().str.upper()
    df["usul"] = df["usul"].str.strip().str.lower().map(USULLAR)

    # 3. Summa: raqam bo‘lmagan belgilarni olib tashlash va songa o‘tkazish
    df["summa"] = pd.to_numeric(
        df["summa"].str.replace(r"[^\d-]", "", regex=True), errors="coerce")

    # 4. Sana: ikki xil format, har biri aniq ko‘rsatiladi; noto‘g‘risi NaT
    nuqtali = pd.to_datetime(df["sana"], format="%d.%m.%Y", errors="coerce")
    xalqaro = pd.to_datetime(df["sana"], format="%Y-%m-%d", errors="coerce")
    df["sana"] = nuqtali.fillna(xalqaro)

    # 5. Yaroqsiz yozuvlarni olib tashlash (har bir sabab alohida)
    tekshiruvlar = [
        ("sanasi noto‘g‘ri", df["sana"].isna()),
        ("summasi yo‘q", df["summa"].isna()),
        ("summasi musbat emas", df["summa"] <= 0),
        ("usuli noma’lum", df["usul"].isna()),
    ]
    yaroqsiz = pd.Series(False, index=df.index)
    for sabab, maska in tekshiruvlar:
        yangi = maska & ~yaroqsiz
        if yangi.any():
            hisobot.append(f"Olib tashlandi ({sabab}): {yangi.sum()}")
        yaroqsiz |= maska
    df = df[~yaroqsiz]

    # 6. Takroriy yozuvlar
    takror = df.duplicated()
    if takror.any():
        hisobot.append(f"Olib tashlandi (takroriy yozuv): {takror.sum()}")
    df = df[~takror]

    df["summa"] = df["summa"].astype("int64")
    hisobot.append(f"Tozalangan yozuvlar: {len(df)}")
    return df.reset_index(drop=True), hisobot
```

Funksiyadagi yangi vositalarni ko‘rib chiqaylik:

- `df.copy()` — asl jadvalning nusxasi. Funksiya unga berilgan jadvalni “buzmasligi” uchun barcha o‘zgarishlar nusxada bajariladi.
- `df.columns.str.strip().str.lower()` — ustun nomlarini ham matn sifatida tozalash mumkin: `Sana` → `sana`.
- `str.title()` — har bir so‘zning birinchi harfini katta qiladi: `azizova malika` → `Azizova Malika`.
- `map(USULLAR)` — har bir qiymatni lug‘at bo‘yicha almashtiradi. `replace()` dan farqi: lug‘atda yo‘q qiymat `NaN` ga aylanadi. Bu bizga kerak: noma’lum to‘lov usuli darhol aniqlanadi.
- `str.replace(r"[^\d-]", "", regex=True)` — **muntazam ifoda** (regular expression) yordamida raqam va minus belgisidan boshqa barcha belgilarni olib tashlaydi: `"3 000 000 so‘m"` → `"3000000"`. Muntazam ifodalar matndan naqsh bo‘yicha qidirishning kuchli vositasi; ular haqida batafsil to‘xtalmaymiz, bu yerda `[^\d-]` “raqam ham, minus ham bo‘lmagan har qanday belgi” degan ma’noni bildiradi.
- `format="%d.%m.%Y"` — sana qolipi: `%d` kun, `%m` oy, `%Y` to‘rt xonali yil (10-mavzudagi `datetime.strptime()` bilan bir xil belgilar). Har bir format alohida o‘qiladi: birinchi urinishda `02.04.2026` ko‘rinishidagi sanalar, ikkinchisida `2026-05-02` ko‘rinishidagilar tanib olinadi, qolganlari `NaT` bo‘ladi. `nuqtali.fillna(xalqaro)` birinchi natijadagi bo‘sh joylarni ikkinchisidan to‘ldiradi. 31-iyun ikkala formatda ham sana emas, shuning uchun u `NaT` bo‘lib qoladi.
- `yaroqsiz |= maska` — maskalarni “yoki” orqali yig‘ish: biror tekshiruvdan o‘tmagan satr yaroqsiz deb belgilanadi. `maska & ~yaroqsiz` esa faqat **yangi** topilgan yaroqsiz satrlarni sanaydi, shunda bitta satr hisobotda ikki marta ko‘rsatilmaydi.
- `reset_index(drop=True)` — satrlar o‘chirilgandan keyin indeksni 0, 1, 2... qilib qayta raqamlaydi; `drop=True` eski indeksni ustun sifatida saqlamaslikni bildiradi.

**Diqqat:** pandas’da `pd.to_datetime(df["sana"], format="mixed", dayfirst=True)` yozuvi ham bor: u har bir sanani alohida “taxmin qiladi” va kunni birinchi deb hisoblaydi. Bu qisqa yozuv xavfli. Ushbu funksiyaning dastlabki variantini aynan shunday yozib sinaganimizda, `2026-05-02` sanasi 2-may emas, **5-fevral** deb o‘qildi: `dayfirst=True` qoidasi xalqaro formatdagi sanaga ham qo‘llandi. Xato hech qanday ogohlantirishsiz o‘tib ketdi va faqat natijani qo‘lda tekshirganda sezildi. Xulosa: sanalar formati ma’lum bo‘lsa, uni `format` parametrida aniq ko‘rsating, natijani esa albatta tanlab tekshiring.

**10-misol. Tozalash funksiyasini qo‘llash**

```python
import pandas as pd

from tozalash import reyestrni_tozalash

pd.set_option("display.width", 120)

xom = pd.read_csv("tolovlar_reyestri.csv", sep=";", encoding="utf-8-sig", dtype=str)
print("Xom ma’lumot turlari:", dict(xom.dtypes.astype(str)))

toza, hisobot = reyestrni_tozalash(xom)

print("\n".join(hisobot))
print()
print(toza)
print()
print(toza.dtypes)
print(f"\nJami tushum: {toza['summa'].sum():,} so‘m")
```

Natija:

```text
Xom ma’lumot turlari: {'Sana': 'str', 'Shartnoma': 'str', 'Mijoz': 'str', 'Summa': 'str', 'Usul': 'str'}
Boshlang‘ich yozuvlar: 11
Olib tashlandi (sanasi noto‘g‘ri): 1
Olib tashlandi (summasi yo‘q): 1
Olib tashlandi (summasi musbat emas): 1
Olib tashlandi (takroriy yozuv): 1
Tozalangan yozuvlar: 7

        sana    shartnoma                mijoz    summa     usul
0 2026-04-02  SH-2026-002  “Baraka Savdo” Mchj  2000000  otkazma
1 2026-04-20  SH-2026-003       Azizova Malika   800000     naqd
2 2026-05-02  SH-2026-002  “Baraka Savdo” Mchj  1000000  otkazma
3 2026-05-05  SH-2026-004    “Orient Trans” Aj  3000000  otkazma
4 2026-05-31  SH-2026-003       Azizova Malika   400000    karta
5 2026-06-01  SH-2026-004    “Orient Trans” Aj  1600000  otkazma
6 2026-06-15  SH-2026-005  “Baraka Savdo” Mchj   500000     naqd

sana         datetime64[us]
shartnoma               str
mijoz                   str
summa                 int64
usul                    str
dtype: object

Jami tushum: 9,300,000 so‘m
```

Tozalash hisobotida har bir qarorning izi bor: 11 ta yozuvdan to‘rttasi aniq sabab bilan olib tashlandi. Toza jadvalda sanalar `datetime64` turida, summalar butun son, mijoz nomlari, shartnoma raqamlari va to‘lov usullari esa bir xil ko‘rinishda. CSV fayl `dtype=str` parametri bilan o‘qildi: barcha ustunlar matn sifatida olindi va pandas’ning o‘zi turlarni “taxmin qilishiga” yo‘l qo‘yilmadi. Turlar tozalash vaqtida aniq va nazorat ostida o‘zgartirildi.

Olib tashlangan yozuvlarni e’tiborsiz qoldirib bo‘lmaydi. Manfiy summa mijozga pul qaytarilganini bildirishi mumkin, 31-iyun sanasi esa kiritishdagi xato. Bunday yozuvlarni alohida faylga saqlab, buxgalteriyaga aniqlashtirish uchun qaytarish to‘g‘ri amaliyot (6-topshiriq).

**Diqqat:** `str.title()` tirnoq ichidagi kompaniya nomlarini ham o‘zgartiradi: `“baraka savdo” mchj` → `“Baraka Savdo” Mchj`. Qisqartmalar buzildi: `MChJ` o‘rniga `Mchj`, `AJ` o‘rniga `Aj` hosil bo‘ldi. Shuning uchun mijoz nomlarini tahlilda ishlatishdan oldin ularni ma’lumotlar bazasidagi rasmiy nomlar bilan solishtirish (4-bobdagi `merge` yordamida) yoki mijozlarni nomi bo‘yicha emas, identifikatori (shartnoma raqami, STIR) bo‘yicha birlashtirish ishonchliroq.

### 3.6. Tozalangan ma’lumotni saqlash

Tozalangan ma’lumot keyingi tahlil uchun saqlanadi. Odatda u CSV yoki Excel faylga yoziladi yoki ma’lumotlar bazasidagi alohida jadvalga yuklanadi. `df.to_sql()` metodi `DataFrame` ni bitta buyruq bilan SQL jadvaliga aylantiradi.

| `to_sql()` parametri  | Vazifasi                                        |
| --------------------- | ----------------------------------------------- |
| `name`                | Jadval nomi                                     |
| `con`                 | Ma’lumotlar bazasiga ulanish                    |
| `if_exists="fail"`    | Jadval mavjud bo‘lsa, xatolik beradi (standart) |
| `if_exists="replace"` | Jadvalni o‘chirib, qaytadan yaratadi            |
| `if_exists="append"`  | Mavjud jadval oxiriga satrlar qo‘shadi          |
| `index=False`         | Indeksni alohida ustun sifatida yozmaslik       |

**11-misol. Tozalangan reyestrni bazaga va faylga saqlash**

```python
import pandas as pd

import baza
from tozalash import reyestrni_tozalash

xom = pd.read_csv("tolovlar_reyestri.csv", sep=";", encoding="utf-8-sig", dtype=str)
toza, _ = reyestrni_tozalash(xom)

toza.to_csv("tolovlar_toza.csv", sep=";", index=False, encoding="utf-8-sig")

ulanish = baza.ulanish_ochish()
yozildi = toza.to_sql("reyestr_import", ulanish, if_exists="replace", index=False)
print("Bazaga yozilgan satrlar:", yozildi)

tekshiruv = pd.read_sql(
    """SELECT r.shartnoma, COUNT(*) AS soni, SUM(r.summa) AS reyestrda,
              (SELECT SUM(t.summa) FROM tolovlar t
               JOIN shartnomalar sh ON sh.shartnoma_id = t.shartnoma_id
               WHERE sh.raqam = r.shartnoma) AS bazada
       FROM reyestr_import r
       GROUP BY r.shartnoma""",
    ulanish,
)
ulanish.close()

tekshiruv["farq"] = tekshiruv["reyestrda"] - tekshiruv["bazada"].fillna(0)
print(tekshiruv)
```

Natija:

```text
Bazaga yozilgan satrlar: 7
     shartnoma  soni  reyestrda     bazada      farq
0  SH-2026-002     2    3000000  3000000.0       0.0
1  SH-2026-003     2    1200000   800000.0  400000.0
2  SH-2026-004     2    4600000  4600000.0       0.0
3  SH-2026-005     1     500000        NaN  500000.0
```

Tozalangan reyestr ish bazasiga `reyestr_import` nomli yangi jadval sifatida yozildi. `to_sql()` jadval tuzilishini `DataFrame` ustunlari asosida o‘zi yaratdi. Endi reyestrni 13-mavzuda o‘rganilgan SQL vositalari yordamida bazadagi to‘lovlar bilan solishtirish mumkin. Bu buxgalteriyada **solishtirish dalolatnomasi** (reconciliation) deb ataladigan muhim jarayon: ikki manbadagi ma’lumotlar bir-biriga mos kelishi tekshiriladi.

Natija qiziqarli farqlarni ko‘rsatdi. `SH-2026-003` bo‘yicha reyestrda bazadagidan 400 ming so‘m ko‘p to‘lov bor: 31-maydagi karta orqali to‘lov bazaga kiritilmagan. `SH-2026-005` — bekor qilingan shartnoma, lekin reyestrda unga 500 ming so‘m to‘lov yozilgan: buni yurist va buxgalter birgalikda aniqlashtirishi kerak. `SH-2026-004` bo‘yicha esa reyestr va baza mos keldi; agar takroriy yozuv olib tashlanmaganida, bu yerda ham soxta 3 mln so‘mlik farq chiqardi.

**Eslatma:** `to_sql()` yangi jadvalni yaratganda unga birlamchi kalit, tashqi kalit va `CHECK` cheklovlarini qo‘shmaydi (11-mavzu). Shuning uchun u import qilingan ma’lumotni vaqtincha saqlash va tahlil qilish uchun qulay. Asosiy jadvallarga yozish esa 12-mavzudagi kabi, oldindan yaratilgan sxema va `INSERT` so‘rovlari orqali bajarilishi kerak.

### Bob bo‘yicha xulosa

pandas CSV, Excel, SQL va boshqa manbalardan ma’lumotlarni `read_*` funksiyalari yordamida o‘qiydi va `to_*` metodlari yordamida yozadi. CSV fayllar uchun ajratuvchi (`sep`) va kodirovka (`encoding`), Excel uchun varaq nomi (`sheet_name`), SQL uchun so‘rov parametrlari (`params`) ko‘rsatiladi. Fayl o‘qilgandan keyin uning o‘lchami va ustunlar turi albatta tekshiriladi. Sanalar `pd.to_datetime()` yordamida sana turiga o‘tkaziladi va `.dt` vositachisi orqali ularning qismlari ajratiladi, sanalar ayirmasi hisoblanadi. Matn ko‘rinishidagi sonlar `pd.to_numeric(..., errors="coerce")` bilan o‘tkaziladi; noto‘g‘ri qiymatlar `NaN` ga aylanadi va ularni tekshirish kerak.

Bo‘sh qiymatlar `isna()` bilan aniqlanadi, `fillna()` bilan to‘ldiriladi yoki `dropna()` bilan olib tashlanadi. Agregat funksiyalar `NaN` ni hisobga olmaydi, shuning uchun bo‘sh qiymatlar bilan bog‘liq qaror natijaga bevosita ta’sir qiladi va mazmunan asoslangan bo‘lishi kerak. Takroriy yozuvlar `duplicated()` va `drop_duplicates()` bilan, turlicha yozilgan matnli qiymatlar esa `str.strip()`, `str.lower()`, `replace()` va `map()` bilan tozalanadi. Tozalash funksiya ko‘rinishida yoziladi va har bir qadam bo‘yicha hisobot beradi. Tozalangan ma’lumot faylga yoki `to_sql()` orqali bazaga saqlanadi va boshqa manbalar bilan solishtiriladi.

### Nazorat savollari

1. pandas qaysi manbalardan ma’lumot o‘qiy oladi? CSV faylni o‘qishda `sep` va `encoding` parametrlari nima uchun muhim?
2. `to_csv()` da `index=False` parametri yozilmasa, nima bo‘ladi?
3. `astype()` va `pd.to_numeric(..., errors="coerce")` qanday farqlanadi? Ikkinchisining qanday xavfi bor?
4. Sanani matn sifatida emas, `datetime64` turida saqlashning qanday afzalliklari bor? `.dt` vositachisi yordamida qanday ma’lumotlarni olish mumkin?
5. Bo‘sh qiymat `mean()` va `sum()` natijasiga qanday ta’sir qiladi? Bo‘sh qiymatni 0 bilan to‘ldirish qachon to‘g‘ri, qachon xato?
6. “Iflos” ma’lumotlarda qanday muammolar uchraydi? Tozalash funksiyasi nima uchun hisobot ham qaytarishi kerak?

### Amaliy topshiriqlar

**1-topshiriq.** Ish bazasidagi `shartnomalar` va `mijozlar` jadvallarini birlashtiruvchi so‘rov natijasini `pd.read_sql()` bilan o‘qing va uni `shartnomalar.xlsx` fayliga, holatlar bo‘yicha alohida varaqlarga (“faol”, “yakunlangan”, “bekor”) yozing. Faylni Excel’da ochib tekshiring.

**2-topshiriq.** Katta bazadagi `shartnomalar` jadvalini yuklab, `sana` ustunini sana turiga o‘tkazing. Har bir shartnoma uchun yil, chorak, hafta kuni va `BUGUN = "2026-07-05"` sanasigacha o‘tgan kunlar sonini hisoblang. Qaysi hafta kunida eng ko‘p shartnoma tuzilgan?

**3-topshiriq.** O‘zingiz 10 ta yozuvdan iborat “iflos” talabalar ro‘yxatini CSV ko‘rinishida tuzing: familiyalarda ortiqcha bo‘shliqlar va turlicha harflar, baholarda matn (“besh”, “4,5”), bo‘sh kataklar, takroriy satr. Uni tozalovchi funksiya yozing va tozalash hisobotini chiqaring.

**4-topshiriq.** 7-misoldagi jadvalga “oylik_maosh” ustunini qo‘shing, unda ham bitta bo‘sh qiymat bo‘lsin. Bo‘limlar bo‘yicha o‘rtacha bonusni uch usulda hisoblang: bo‘sh qiymatlarni tashlab ketib, 0 bilan to‘ldirib va bo‘lim medianasi bilan to‘ldirib. Natijalarni solishtiring va har bir usul qachon o‘rinli ekanini yozing.

**5-topshiriq.** `reyestrni_tozalash()` funksiyasiga yana ikkita tekshiruv qo‘shing: a) sanasi `BUGUN` dan keyin bo‘lgan (kelajakdagi) to‘lovlar; b) shartnoma raqami `SH-YYYY-NNN` qolipiga mos kelmaydigan yozuvlar (`str.match(r"SH-\d{4}-\d{3}$")`). Reyestrga mos sinov satrlarini qo‘shib, funksiyani tekshiring.

**6-topshiriq.** `reyestrni_tozalash()` funksiyasini shunday o‘zgartiringki, u olib tashlangan yozuvlarni ham alohida `DataFrame` sifatida, “sabab” ustuni bilan qaytarsin. Ularni `aniqlashtirish.xlsx` fayliga yozing — bu fayl buxgalteriyaga qaytariladi.

## 4-bob. Filtrlash, saralash, guruhlash va birlashtirish

### Bobning maqsadi

Ushbu bobda tozalangan ma’lumotlardan savollarga javob olish usullari o‘rganiladi. 13-mavzuda bunday savollarga SQL yordamida javob bergan edik: `WHERE` bilan filtrlash, `ORDER BY` bilan saralash, `GROUP BY` bilan guruhlash va `JOIN` bilan jadvallarni birlashtirish. pandas’da ham xuddi shu amallar mavjud, faqat ular Python kodi ko‘rinishida yoziladi va natija darhol keyingi tahlil, grafik yoki hisobot uchun tayyor `DataFrame` bo‘ladi. Bundan tashqari, pandas’da SQL’da yozish noqulay bo‘lgan amallar, masalan, yig‘ma (pivot) jadvallar bitta buyruq bilan bajariladi.

Bob yakunida talaba mantiqiy maskalar va `query()` yordamida ko‘p mezonli filtrlar tuza olishi, jadvalni bir yoki bir nechta ustun bo‘yicha saralay olishi va eng katta qiymatlarni topa olishi, `groupby()` yordamida guruhlar bo‘yicha jamlovchi ko‘rsatkichlarni hisoblay olishi, `pivot_table()` va `crosstab()` bilan yig‘ma jadvallar tuza olishi, `merge()` yordamida jadvallarni birlashtira olishi hamda hisobning qaysi qismini SQL’da, qaysi qismini pandas’da bajarish maqsadga muvofiqligini asoslay olishi kerak.

### 4.1. Mantiqiy filtrlar va `query()`

1-bobda NumPy massivini mantiqiy maska yordamida filtrlagan edik. pandas’da ham filtrlash xuddi shunday ishlaydi: ustun ustidagi taqqoslash `True`/`False` qiymatlaridan iborat `Series` hosil qiladi, uni kvadrat qavs ichida berish esa faqat `True` ga mos satrlarni qoldiradi.

| SQL (13-mavzu, 1-bob)             | pandas maskasi                           | `query()` ko‘rinishi                    |
| --------------------------------- | ---------------------------------------- | --------------------------------------- |
| `WHERE summa > 1000000`           | `df[df["summa"] > 1_000_000]`            | `df.query("summa > 1_000_000")`         |
| `WHERE a AND b`                   | `df[(shart_a) & (shart_b)]`              | `df.query("a and b")`                   |
| `WHERE a OR b`                    | `df[(shart_a) | (shart_b)]`              | `df.query("a or b")`                    |
| `WHERE NOT a`                     | `df[~(shart_a)]`                         | `df.query("not a")`                     |
| `WHERE usul IN ('karta', 'naqd')` | `df[df["usul"].isin(["karta", "naqd"])]` | `df.query("usul in ['karta', 'naqd']")` |
| `WHERE summa BETWEEN x AND y`     | `df[df["summa"].between(x, y)]`          | `df.query("@x <= summa <= @y")`         |
| `WHERE stir IS NULL`              | `df[df["stir"].isna()]`                  | `df.query("stir.isna()")`               |
| `WHERE nomi LIKE '%Savdo%'`       | `df[df["nomi"].str.contains("Savdo")]`   | —                                       |

**1-misol. Mantiqiy maskalar bilan filtrlash**

```python
import pandas as pd

import baza

baza.bazani_tayyorlash()
ulanish = baza.ulanish_ochish()
tolovlar = pd.read_sql("SELECT * FROM tolovlar", ulanish, parse_dates=["sana"])
ulanish.close()

print("May oyida o‘tkazma orqali kelgan, kamida 1 mln so‘mlik to‘lovlar:")
maska = ((tolovlar["sana"].dt.month == 5)
         & (tolovlar["usul"] == "otkazma")
         & (tolovlar["summa"] >= 1_000_000))
print(tolovlar[maska])

print("\nKarta yoki naqd orqali to‘lovlar:")
print(tolovlar[tolovlar["usul"].isin(["karta", "naqd"])])

print("\n900 mingdan 2 mln so‘mgacha bo‘lgan, o‘tkazma bo‘lmagan to‘lovlar:")
print(tolovlar[tolovlar["summa"].between(900_000, 2_000_000)
               & ~(tolovlar["usul"] == "otkazma")])
```

Natija:

```text
May oyida o‘tkazma orqali kelgan, kamida 1 mln so‘mlik to‘lovlar:
   tolov_id  shartnoma_id       sana    summa     usul
2         3             2 2026-05-02  1000000  otkazma
4         5             4 2026-05-05  3000000  otkazma

Karta yoki naqd orqali to‘lovlar:
   tolov_id  shartnoma_id       sana    summa   usul
0         1             1 2026-03-15  1000000  karta
3         4             3 2026-04-20   800000   naqd

900 mingdan 2 mln so‘mgacha bo‘lgan, o‘tkazma bo‘lmagan to‘lovlar:
   tolov_id  shartnoma_id       sana    summa   usul
0         1             1 2026-03-15  1000000  karta
```

Birinchi natija 13-mavzu 1-bobidagi buxgalter so‘rovi bilan bir xil: ikkita to‘lov. Murakkab maska bir nechta qatorga bo‘lib yozildi: tashqi qavslar Python’ga ifoda davom etayotganini bildiradi. Har bir shart o‘z qavsida, chunki `&` va `|` belgilari taqqoslash belgilaridan oldin bajariladi; qavssiz `tolovlar["usul"] == "otkazma" & ...` ifodasi xatolik beradi. `between()` ham SQL’dagi `BETWEEN` kabi chegaralarni o‘z ichiga oladi: oraliqqa 1 mln, 1,6 mln va 2 mln so‘mlik to‘lovlar kirdi. Ulardan faqat karta orqali qilingan to‘lov qoldi, qolganlari o‘tkazma bo‘lgani uchun `~` (“emas”) sharti bilan chiqarib tashlandi.

Ko‘p shartli filtrlarni `query()` metodi yordamida SQL’ga yaqinroq ko‘rinishda yozish mumkin. Shart matn sifatida beriladi, ustunlar nomi esa to‘g‘ridan-to‘g‘ri ishlatiladi. Dasturdagi o‘zgaruvchiga murojaat qilish uchun uning nomi oldiga `@` belgisi qo‘yiladi.

**2-misol.** **`query()`** **yordamida filtrlash**

```python
import pandas as pd

import baza

ulanish = baza.ulanish_ochish()
tolovlar = pd.read_sql("SELECT * FROM tolovlar", ulanish, parse_dates=["sana"])
ulanish.close()

print(tolovlar.query("usul == 'otkazma' and summa >= 1_500_000"))

chegara = 1_000_000
usullar = ["karta", "naqd"]
print()
print(tolovlar.query("summa <= @chegara and usul in @usullar"))

print()
print(tolovlar.query("sana >= '2026-05-01'")[["sana", "summa"]])
```

Natija:

```text
   tolov_id  shartnoma_id       sana    summa     usul
1         2             2 2026-04-02  2000000  otkazma
4         5             4 2026-05-05  3000000  otkazma
5         6             4 2026-06-01  1600000  otkazma

   tolov_id  shartnoma_id       sana    summa   usul
0         1             1 2026-03-15  1000000  karta
3         4             3 2026-04-20   800000   naqd

        sana    summa
2 2026-05-02  1000000
4 2026-05-05  3000000
5 2026-06-01  1600000
```

`query()` matni o‘qish uchun qulay: `and`, `or`, `not`, `in` so‘zlari ishlatiladi, qavslar esa faqat mantiqiy guruhlash uchun kerak. `@chegara` va `@usullar` dasturdagi o‘zgaruvchilar qiymatini oldi. Sana turidagi ustunni matnli sana bilan solishtirish ham mumkin: pandas `'2026-05-01'` ni avtomatik ravishda sanaga aylantiradi.

**Amaliy tavsiya:** ikkala usul ham bir xil natija beradi. Oddiy filtrlar uchun `query()` qisqaroq va o‘qishga qulay. Maskalar esa murakkabroq hollarda kerak: `.str.contains()`, `.dt` vositachisi yoki bir necha joyda qayta ishlatiladigan maska. Muhimi, bitta loyihada bir xil uslubga amal qilish.

### 4.2. Tahlil uchun ma’lumotlar to‘plami. Saralash va reyting

Bobning keyingi misollarida 13-mavzudagi katta bazadan foydalanamiz. Har safar bir nechta jadvalni alohida yuklab, birlashtirmaslik uchun kichik yordamchi modul yozamiz. U 13-mavzuning 5-bobidagi `shartnoma_holati` ko‘rinishiga o‘xshash SQL so‘rovini bajaradi va har bir shartnoma bo‘yicha bitta satrdan iborat **tahliliy jadval** qaytaradi. Og‘ir ish — uch jadvaldagi yuz minglab satrlarni birlashtirish va jamlash — SQL’da bajariladi, pandas esa tayyor natijani oladi.

**3-misol.** **`malumot.py`** **— tahliliy jadvallarni yuklash moduli**

```python
"""14-mavzu: katta bazadan tahlil uchun jadvallarni yuklash."""
import numpy as np
import pandas as pd

import baza
import katta_baza

BUGUN = pd.Timestamp("2026-07-05")   # dasturda: pd.Timestamp.today().normalize()

SHARTNOMALAR_SQL = """
WITH
    qiymatlar AS (
        SELECT sx.shartnoma_id, SUM(x.narx * sx.miqdor) AS qiymat,
               COUNT(*) AS xizmatlar_soni
        FROM shartnoma_xizmatlari sx
        JOIN xizmatlar x ON x.xizmat_id = sx.xizmat_id
        GROUP BY sx.shartnoma_id
    ),
    tushumlar AS (
        SELECT shartnoma_id, SUM(summa) AS tolangan
        FROM tolovlar
        GROUP BY shartnoma_id
    )
SELECT sh.raqam, sh.sana, sh.holat,
       m.mijoz_id, m.nomi AS mijoz, m.toifa,
       a.familiya || ' ' || a.ism AS advokat,
       q.xizmatlar_soni, q.qiymat,
       COALESCE(t.tolangan, 0) AS tolangan
FROM shartnomalar sh
JOIN mijozlar m           ON m.mijoz_id = sh.mijoz_id
JOIN qiymatlar q          ON q.shartnoma_id = sh.shartnoma_id
LEFT JOIN tushumlar t     ON t.shartnoma_id = sh.shartnoma_id
JOIN shartnoma_advokat sa ON sa.shartnoma_id = sh.shartnoma_id
                         AND sa.rol = 'asosiy'
JOIN advokatlar a         ON a.advokat_id = sa.advokat_id
"""

def _ulanish():
    if not katta_baza.KATTA_FAYL.exists():
        katta_baza.katta_bazani_yaratish()
    return baza.ulanish_ochish(katta_baza.KATTA_FAYL)

def shartnomalar_yuklash():
    """Har bir shartnoma bo‘yicha bitta satr: qiymat, to‘langan, qarz."""
    ulanish = _ulanish()
    df = pd.read_sql(SHARTNOMALAR_SQL, ulanish, parse_dates=["sana"])
    ulanish.close()
    # Bekor qilingan shartnoma bo‘yicha qarz yo‘q
    df["qarz"] = np.where(df["holat"] == "bekor", 0, df["qiymat"] - df["tolangan"])
    return df

def tolovlar_yuklash():
    """Barcha to‘lovlar: sana, summa, usul va shartnoma raqami."""
    ulanish = _ulanish()
    df = pd.read_sql(
        """SELECT t.tolov_id, sh.raqam, t.sana, t.summa, t.usul
           FROM tolovlar t
           JOIN shartnomalar sh ON sh.shartnoma_id = t.shartnoma_id""",
        ulanish, parse_dates=["sana"])
    ulanish.close()
    return df
```

Modulda ikkita yangi vosita bor. `np.where(shart, a, b)` — vektorli “agar-aks holda”: shart bajarilgan satrlarda `a`, qolganlarida `b` qiymatini oladi (Excel’dagi `ЕСЛИ`/`IF` funksiyasi yoki SQL’dagi `CASE` kabi). Bekor qilingan shartnomalar uchun qarz 0 deb belgilandi, chunki mijoz ular bo‘yicha pul to‘lashi shart emas. `_ulanish()` funksiyasi nomining boshidagi pastki chiziq — Python’dagi kelishuv: bu funksiya modul ichida ishlatish uchun mo‘ljallangan, tashqaridan chaqirilmaydi. `BUGUN` o‘zgarmasi 13-mavzudagi kabi qat’iy sana sifatida berildi.

**4-misol. Tahliliy jadvalni yuklash va saralash**

```python
import pandas as pd

import malumot

pd.set_option("display.width", 120)
pd.set_option("display.max_columns", None)

sh = malumot.shartnomalar_yuklash()
print("O‘lchami:", sh.shape)
print(sh.head(3).T)          # T — jadvalni “ag‘darish”: ustunlar satrga aylanadi

print("\nEng katta qarzli 5 ta faol shartnoma:")
ustunlar = ["raqam", "mijoz", "holat", "qiymat", "tolangan", "qarz"]
print(sh.sort_values("qarz", ascending=False)[ustunlar].head(5))

print("\nHolat bo‘yicha, so‘ng qiymat bo‘yicha kamayish tartibida:")
print(sh.sort_values(["holat", "qiymat"], ascending=[True, False])
        [["raqam", "holat", "qiymat"]].head(4))
```

Natija:

```text
O‘lchami: (50000, 11)
                                   0                    1                    2
raqam                 SH-2025-000001       SH-2025-000002       SH-2025-000003
sana             2025-11-02 00:00:00  2025-07-02 00:00:00  2025-05-29 00:00:00
holat                    yakunlangan          yakunlangan          yakunlangan
mijoz_id                        8927                 3087                  207
mijoz           “Trans Logistika” AJ        Azizov Bekzod        Yusupov Jasur
toifa                        yuridik             jismoniy             jismoniy
advokat               Hasanov Bekzod       Ergashev Anvar       Nazarov Zarina
xizmatlar_soni                     2                    3                    3
qiymat                       1600000              6900000              5400000
tolangan                     1600000              6900000              5400000
qarz                               0                    0                    0

Eng katta qarzli 5 ta faol shartnoma:
                raqam               mijoz holat    qiymat  tolangan      qarz
32575  SH-2025-032576      Sobirov Nodira  faol  22500000   1467461  21032539
11466  SH-2026-011467     Xolmatov Kamola  faol  20500000    384728  20115272
43534  SH-2026-043535      Ergashev Laylo  faol  18900000         0  18900000
14144  SH-2026-014145  “Agro Orient” MChJ  faol  18600000         0  18600000
4767   SH-2025-004768  “Invest Farm” MChJ  faol  20500000   2292941  18207059

Holat bo‘yicha, so‘ng qiymat bo‘yicha kamayish tartibida:
                raqam  holat    qiymat
31763  SH-2025-031764  bekor  22500000
19194  SH-2026-019195  bekor  21000000
671    SH-2025-000672  bekor  20500000
3754   SH-2026-003755  bekor  20500000
```

Tahliliy jadval 50 ming satr va 11 ustundan iborat: har bir shartnoma uchun mijoz, asosiy advokat, xizmatlar soni, qiymat, to‘langan summa va qarz. Ustunlar ko‘p bo‘lgani uchun birinchi uchta satr `T` (transpose — ag‘darish) atributi yordamida ko‘rsatildi: ustun nomlari chapda, har bir shartnoma esa alohida ustunda. Keng jadvalni tezda ko‘zdan kechirishning qulay usuli. `sort_values("qarz", ascending=False)` jadvalni qarz bo‘yicha kamayish tartibida saraladi, `head(5)` esa birinchi beshtasini oldi (SQL’dagi `ORDER BY qarz DESC LIMIT 5`). Bir nechta ustun bo‘yicha saralashda ustunlar ro‘yxati va har biri uchun tartib (`ascending=[True, False]`) beriladi: avval holat bo‘yicha alifbo tartibida, bir xil holat ichida esa qiymat bo‘yicha kamayish tartibida.

**5-misol. Eng katta qiymatlar va reyting**

```python
import pandas as pd

import malumot

pd.set_option("display.width", 120)

sh = malumot.shartnomalar_yuklash()

faol = sh.query("holat == 'faol' and toifa == 'yuridik'")
print("Yuridik shaxslarning eng katta qarzli 3 ta faol shartnomasi:")
print(faol.nlargest(3, "qarz")[["raqam", "mijoz", "qarz"]])

print("\nEng arzon 3 ta shartnoma:")
print(sh.nsmallest(3, "qiymat")[["raqam", "qiymat", "xizmatlar_soni"]])

mijoz = sh[sh["mijoz_id"] == 3918][["raqam", "holat", "qiymat"]].copy()
mijoz["orin"] = mijoz["qiymat"].rank(ascending=False, method="min").astype(int)
print("\n3918-mijoz shartnomalarining qiymat bo‘yicha reytingi:")
print(mijoz.sort_values("orin"))
```

Natija:

```text
Yuridik shaxslarning eng katta qarzli 3 ta faol shartnomasi:
                raqam               mijoz      qarz
14144  SH-2026-014145  “Agro Orient” MChJ  18600000
4767   SH-2025-004768  “Invest Farm” MChJ  18207059
14359  SH-2026-014360    “Invest Agro” AJ  18000000

Eng arzon 3 ta shartnoma:
              raqam  qiymat  xizmatlar_soni
34   SH-2025-000035  300000               1
140  SH-2025-000141  300000               1
159  SH-2025-000160  300000               1

3918-mijoz shartnomalarining qiymat bo‘yicha reytingi:
                raqam        holat    qiymat  orin
19502  SH-2026-019503         faol  17500000     1
4705   SH-2025-004706         faol  15500000     2
11965  SH-2025-011966  yakunlangan  15100000     3
20860  SH-2025-020861  yakunlangan   8400000     4
28891  SH-2026-028892         faol   8100000     5
27434  SH-2025-027435         faol   7500000     6
38970  SH-2025-038971  yakunlangan   7500000     6
46665  SH-2026-046666         faol   6200000     8
33693  SH-2025-033694  yakunlangan   5900000     9
44579  SH-2025-044580  yakunlangan   3600000    10
44103  SH-2026-044104  yakunlangan   3500000    11
49580  SH-2025-049581  yakunlangan   2400000    12
18955  SH-2025-018956  yakunlangan    900000    13
```

`nlargest(n, ustun)` va `nsmallest(n, ustun)` — “saralab, birinchi n tasini olish” amalining qisqa va tezroq ko‘rinishi. `rank()` har bir qiymatga o‘rin beradi: `method="min"` bo‘lganda teng qiymatlar bir xil, eng kichik o‘rinni oladi, keyingi o‘rin esa o‘tkazib yuboriladi (13-mavzu 5-bobidagi `RANK()` oyna funksiyasi kabi). 3918-mijozning 7,5 mln so‘mlik ikki shartnomasi 6-o‘rinni bo‘lishdi, keyingi shartnoma esa 7-emas, 8-o‘rinni oldi. Eng arzon shartnomalar 300 ming so‘mlik: ularda bittagina “Hujjat tayyorlash” xizmati bor.

### 4.3. Guruhlash: `groupby()`

`groupby()` — pandas’ning eng kuchli vositalaridan biri. U SQL’dagi `GROUP BY` kabi “ajrat — hisobla — birlashtir” (split — apply — combine) tamoyili asosida ishlaydi:

```text
   Ajratish (split)          Hisoblash (apply)         Birlashtirish (combine)
 ┌──────────────────┐      ┌───────────────────┐      ┌──────────────────────┐
 │ faol    │ 3 mln  │ ──>  │ faol: 3+5 = 8 mln │      │ holat  │ jami       │
 │ faol    │ 5 mln  │      ├───────────────────┤ ──>  │ faol   │ 8 mln      │
 │ bekor   │ 1 mln  │ ──>  │ bekor: 1 mln      │      │ bekor  │ 1 mln      │
 │ yakun.  │ 2 mln  │ ──>  │ yakun.: 2 mln     │      │ yakun. │ 2 mln      │
 └──────────────────┘      └───────────────────┘      └──────────────────────┘
```

Guruhlash natijasini olishning uch asosiy usuli bor:

| Yozuv                                                                      | Natija                                | SQL’dagi o‘xshashi                             |
| -------------------------------------------------------------------------- | ------------------------------------- | ---------------------------------------------- |
| `df.groupby("holat")["qiymat"].sum()`                                      | Bitta ustun, bitta agregat            | `SELECT holat, SUM(qiymat) ... GROUP BY holat` |
| `df.groupby("holat")["qiymat"].agg(["count", "sum", "mean"])`              | Bitta ustun, bir nechta agregat       | `COUNT(qiymat), SUM(qiymat), AVG(qiymat)`      |
| `df.groupby("holat").agg(soni=("raqam", "count"), jami=("qiymat", "sum"))` | Har xil ustunlar, nomlangan natijalar | `COUNT(raqam) AS soni, SUM(qiymat) AS jami`    |

Uchinchi usul — **nomlangan agregatsiya** — hisobotlarda eng qulayi: natija ustunlariga darhol tushunarli nom beriladi.

**6-misol. Holat bo‘yicha guruhlash**

```python
import pandas as pd

import malumot

pd.set_option("display.width", 120)
pd.set_option("display.max_columns", None)
pd.set_option("display.float_format", "{:,.0f}".format)

sh = malumot.shartnomalar_yuklash()

print(sh.groupby("holat")["qiymat"].sum())

print()
hisobot = sh.groupby("holat").agg(
    soni=("raqam", "count"),
    qiymat=("qiymat", "sum"),
    tolangan=("tolangan", "sum"),
    ortacha_qiymat=("qiymat", "mean"),
    qarz=("qarz", "sum"),
)
hisobot["ulush_%"] = hisobot["soni"] / hisobot["soni"].sum() * 100
print(hisobot)
print("\nJami shartnomalar:", hisobot["soni"].sum())
```

Natija:

```text
holat
bekor           29221500000
faol            85754900000
yakunlangan    180426200000
Name: qiymat, dtype: int64

              soni        qiymat      tolangan  ortacha_qiymat         qarz  ulush_%
holat                                                                               
bekor         4934   29221500000             0       5,922,477            0       10
faol         14555   85754900000   36672612773       5,891,783  49082287227       29
yakunlangan  30511  180426200000  180426200000       5,913,480            0       61

Jami shartnomalar: 50000
```

Birinchi natija — guruhlar bo‘yicha bitta ko‘rsatkich (`Series`). Ikkinchisi — nomlangan agregatsiya bilan tuzilgan to‘liq hisobot. Unga guruhlashdan keyin hisoblangan `ulush_%` ustuni qo‘shildi. Natijada guruhlash ustuni (`holat`) indeksga aylandi.

`pd.set_option("display.float_format", "{:,.0f}".format)` sozlamasi barcha kasr sonlarni minglar ajratilgan va kasr qismisiz ko‘rsatadi. Busiz katta summalar `1.234568e+10` kabi “ilmiy” ko‘rinishda chiqishi mumkin. Bu sozlama ham faqat ekranga chiqarishga ta’sir qiladi.

Hisobotdan bir nechta xulosa chiqadi. Yakunlangan shartnomalarda qarz 0: ular to‘liq to‘langan. Faol shartnomalar bo‘yicha esa qiymatning yarmidan ko‘pi (49,1 mlrd / 85,8 mlrd ≈ 57 %) hali to‘lanmagan. `float_format` sozlamasi faqat kasr sonlarga ta’sir qildi: butun sonli ustunlar (`soni`, `qiymat`) avvalgidek ko‘rsatildi, `ulush_%` esa butun songacha yaxlitlab chiqarildi. Bekor qilingan shartnomalarda to‘lov ham, qarz ham yo‘q: `katta_baza.py` ularga to‘lov yaratmagan.

**7-misol. Bir nechta ustun va oy bo‘yicha guruhlash**

```python
import pandas as pd

import malumot

pd.set_option("display.width", 120)

sh = malumot.shartnomalar_yuklash()
sh = sh[sh["holat"] != "bekor"]

print("Mijoz toifasi va holat bo‘yicha:")
print(sh.groupby(["toifa", "holat"])["qiymat"].agg(["count", "mean"]).round(0))

sh["oy"] = sh["sana"].dt.to_period("M")
oylik = sh.groupby("oy").agg(shartnomalar=("raqam", "count"),
                             qiymat_mln=("qiymat", "sum"))
oylik["qiymat_mln"] = (oylik["qiymat_mln"] / 1_000_000).round(1)
print("\n2026-yil oylari bo‘yicha yangi shartnomalar:")
print(oylik.loc["2026-01":])
```

Natija:

```text
Mijoz toifasi va holat bo‘yicha:
                      count       mean
toifa    holat                        
jismoniy faol         10222  5869918.0
         yakunlangan  21257  5913454.0
yuridik  faol          4333  5943365.0
         yakunlangan   9254  5913540.0

2026-yil oylari bo‘yicha yangi shartnomalar:
         shartnomalar  qiymat_mln
oy                               
2026-01          2562     15330.3
2026-02          2296     13640.9
2026-03          2588     15017.5
2026-04          2464     14839.3
2026-05          2509     14786.6
2026-06          2588     15242.8
```

Ikki ustun bo‘yicha guruhlashda indeks ikki darajali bo‘ldi: tashqi daraja — toifa, ichki daraja — holat. Bunday indeks **ko‘p darajali indeks** (`MultiIndex`) deyiladi. Yuridik shaxslar bilan tuzilgan shartnomalar o‘rtacha qiymati jismoniy shaxslarnikidan deyarli farq qilmaydi: bu sinov ma’lumotlarining tasodifiy hosil qilinganini aks ettiradi.

`dt.to_period("M")` sanani **davrga** — butun oyga aylantiradi: `2026-05-18` → `2026-05`. Bu 13-mavzudagi `STRFTIME('%Y-%m', sana)` ning pandas’dagi ko‘rinishi, faqat natija matn emas, balki maxsus “oy” turi: uni saralash va oraliq bo‘yicha tanlash mumkin. `oylik.loc["2026-01":]` 2026-yil yanvaridan boshlab barcha oylarni tanladi.

**8-misol. Guruhlarni filtrlash (****`HAVING`** **ning o‘xshashi) va guruh ichidagi ulush**

```python
import pandas as pd

import malumot

pd.set_option("display.width", 120)

sh = malumot.shartnomalar_yuklash()
sh = sh[sh["holat"] != "bekor"]

mijozlar = sh.groupby(["mijoz_id", "mijoz"]).agg(
    shartnomalar=("raqam", "count"),
    qiymat=("qiymat", "sum"),
    qarz=("qarz", "sum"),
)

doimiy = mijozlar[mijozlar["shartnomalar"] >= 12]            # HAVING COUNT(*) >= 12
print("12 va undan ortiq shartnoma tuzgan mijozlar:", len(doimiy))
print(doimiy.sort_values("qiymat", ascending=False).head())

advokat = sh.groupby("advokat")["qiymat"].sum()
sh["advokat_ulushi_%"] = sh["qiymat"] / sh.groupby("advokat")["qiymat"].transform("sum") * 100
print("\nAdvokatlar soni:", advokat.size)
print(sh[["raqam", "advokat", "qiymat", "advokat_ulushi_%"]].head(3).round(4))
```

Natija:

```text
12 va undan ortiq shartnoma tuzgan mijozlar: 17
                                shartnomalar     qiymat      qarz
mijoz_id mijoz                                                   
3918     Sobirov Sherzod                  13  102100000  35172076
6048     “Logistika Agro” MChJ            14   91800000   4481915
7112     “Orient Savdo” AJ                14   88500000  21178461
5039     “Agro Trans” MChJ                12   82400000  14517542
1312     Ergashev Dilnoza                 12   75600000  11622738

Advokatlar soni: 25
            raqam         advokat   qiymat  advokat_ulushi_%
0  SH-2025-000001  Hasanov Bekzod  1600000            0.0148
1  SH-2025-000002  Ergashev Anvar  6900000            0.0674
2  SH-2025-000003  Nazarov Zarina  5400000            0.0517
```

Guruhlangan natija ham oddiy `DataFrame`, shuning uchun uni odatdagi maska bilan filtrlash mumkin. Bu SQL’dagi `HAVING` bilan bir xil: avval guruhlanadi, keyin guruhlar shart bo‘yicha tanlanadi. 10 ming mijozdan faqat 17 nafari 12 va undan ortiq shartnoma tuzgan.

`transform("sum")` metodi `agg()` dan farqli ravishda guruhni bitta satrga “siqmaydi”: u har bir satr uchun o‘sha satr tegishli bo‘lgan guruhning yig‘indisini qaytaradi. Natija asl jadval bilan bir xil uzunlikda bo‘lgani uchun uni yangi ustun sifatida qo‘shish mumkin. Shu tariqa har bir shartnomaning o‘z advokati umumiy portfelidagi ulushi hisoblandi. SQL’da bunday hisob uchun 13-mavzudagi oyna funksiyasi (`SUM(...) OVER (PARTITION BY ...)`) kerak bo‘lardi.

### 4.4. Yig‘ma jadvallar: `pivot_table()` va `crosstab()`

**Yig‘ma jadval** (pivot table) — bir ko‘rsatkichni ikki o‘lchov bo‘yicha jamlaydigan jadval: satrlarda bir o‘lchov (masalan, oylar), ustunlarda ikkinchisi (masalan, to‘lov usullari), kataklarda esa ko‘rsatkich (tushum). Excel foydalanuvchilariga bu vosita “Сводная таблица” / “PivotTable” nomi bilan tanish. SQL’da uni yozish uchun har bir ustun uchun alohida `SUM(CASE WHEN ...)` ifodasi kerak bo‘lardi, pandas’da esa u bitta buyruq.

| `pivot_table()` parametri | Vazifasi                                  | Excel PivotTable’dagi joyi     |
| ------------------------- | ----------------------------------------- | ------------------------------ |
| `index`                   | Satrlar o‘lchovi                          | “Строки” / “Rows”              |
| `columns`                 | Ustunlar o‘lchovi                         | “Столбцы” / “Columns”          |
| `values`                  | Jamlanadigan ko‘rsatkich                  | “Значения” / “Values”          |
| `aggfunc`                 | Agregat funksiya (`sum`, `mean`, `count`) | Qiymat maydoni sozlamasi       |
| `margins=True`            | “Jami” satr va ustunini qo‘shish          | “Общие итоги” / “Grand Totals” |
| `fill_value=0`            | Bo‘sh kataklarni to‘ldirish               | —                              |

**9-misol. Oylar va to‘lov usullari bo‘yicha tushum**

```python
import pandas as pd

import malumot

pd.set_option("display.width", 120)

tol = malumot.tolovlar_yuklash()
tol = tol[tol["sana"] >= "2026-01-01"]
tol["oy"] = tol["sana"].dt.to_period("M")

yigma = tol.pivot_table(index="oy", columns="usul", values="summa",
                        aggfunc="sum", margins=True, margins_name="Jami")
print("2026-yil tushumi, mln so‘m:")
print((yigma / 1_000_000).round(1))

ulush = pd.crosstab(tol["oy"], tol["usul"], normalize="index") * 100
print("\nHar oyda to‘lovlar sonining usullar bo‘yicha taqsimoti, %:")
print(ulush.round(1))
```

Natija:

```text
2026-yil tushumi, mln so‘m:
usul       karta    naqd  otkazma     Jami
oy                                        
2026-01   3834.7  1336.3   7573.8  12744.8
2026-02   3407.6  1160.1   6848.7  11416.4
2026-03   3750.7  1285.3   7934.1  12970.0
2026-04   3675.2  1272.3   7624.8  12572.3
2026-05   4065.4  1311.1   7703.2  13079.7
2026-06   3910.2  1233.2   7162.3  12305.6
Jami     22643.7  7598.3  44846.9  75088.9

Har oyda to‘lovlar sonining usullar bo‘yicha taqsimoti, %:
usul     karta  naqd  otkazma
oy                           
2026-01   29.8  10.1     60.1
2026-02   30.0  10.4     59.6
2026-03   29.8   9.8     60.3
2026-04   30.6  10.0     59.5
2026-05   30.3   9.7     60.0
2026-06   30.6  10.0     59.3
```

Bitta `pivot_table()` chaqiruvi olti oy va uchta to‘lov usuli bo‘yicha tushumni hisobladi, `margins=True` esa “Jami” satri va ustunini qo‘shdi. Butun jadvalni bir million so‘mga bo‘lish va yaxlitlash vektorli amal sifatida birdaniga bajarildi.

`pd.crosstab()` — yig‘ma jadvalning maxsus turi: u ikki o‘lchov bo‘yicha **yozuvlar sonini** sanaydi. `normalize="index"` har bir satrni 100 % ga keltiradi: har oyda to‘lovlarning qariyb 60 foizi o‘tkazma, 30 foizi karta va 10 foizi naqd orqali qilingan. Bu ulushlar oydan oyga deyarli o‘zgarmagan.

**Amaliy tavsiya:** yig‘ma jadval rahbariyat hisobotining eng ko‘p so‘raladigan shakli. Uni Excel’ga yozish (6-bob) yoki grafikka aylantirish (6-bob) bir qator kod bilan bajariladi.

### 4.5. Jadvallarni birlashtirish: `merge()`

Ko‘pincha kerakli ma’lumotlar turli jadvallarda bo‘ladi: to‘lovlar bir jadvalda, shartnomalar ikkinchisida, mijozlar uchinchisida. Ularni bazada `JOIN` bilan birlashtirish mumkin (13-mavzu, 4-bob). Lekin ma’lumotlar har doim ham bitta bazada bo‘lmaydi: biri bazada, ikkinchisi Excel faylda, uchinchisi boshqa tizimdan kelgan CSV faylda bo‘lishi mumkin. Bunday hollarda jadvallar pandas’da `pd.merge()` yordamida birlashtiriladi.

| `merge()` parametri      | Qiymati                                           | SQL’dagi o‘xshashi                          |
| ------------------------ | ------------------------------------------------- | ------------------------------------------- |
| `on="ustun"`             | Ikkala jadvalda bir xil nomli kalit               | `ON a.ustun = b.ustun` yoki `USING (ustun)` |
| `left_on`, `right_on`    | Kalitlar nomi har xil bo‘lganda                   | `ON a.x = b.y`                              |
| `how="inner"`            | Faqat juftligi bor satrlar (standart)             | `INNER JOIN`                                |
| `how="left"`             | Chap jadvalning barcha satrlari                   | `LEFT JOIN`                                 |
| `how="outer"`            | Ikkala jadvalning barcha satrlari                 | `FULL OUTER JOIN`                           |
| `indicator=True`         | Satr qaysi jadvaldan kelganini ko‘rsatuvchi ustun | —                                           |
| `validate="many_to_one"` | Bog‘lanish turini tekshirish                      | —                                           |

**10-misol.** **`inner`** **va** **`left`** **birlashtirish**

```python
import pandas as pd

import baza

pd.set_option("display.width", 120)

ulanish = baza.ulanish_ochish()
shartnomalar = pd.read_sql("SELECT shartnoma_id, raqam, mijoz_id, holat FROM shartnomalar", ulanish)
mijozlar = pd.read_sql("SELECT mijoz_id, nomi FROM mijozlar", ulanish)
tolovlar = pd.read_sql("SELECT shartnoma_id, summa FROM tolovlar", ulanish)
ulanish.close()

sh = shartnomalar.merge(mijozlar, on="mijoz_id")
print("Shartnoma + mijoz (inner):")
print(sh)

jami = tolovlar.groupby("shartnoma_id", as_index=False)["summa"].sum()
holat = sh.merge(jami, on="shartnoma_id", how="left", indicator=True)
holat["summa"] = holat["summa"].fillna(0).astype(int)
print("\nBarcha shartnomalar va to‘langan summa (left):")
print(holat[["raqam", "nomi", "holat", "summa", "_merge"]])

print("\nTo‘lovsiz shartnomalar:", holat.query("_merge == 'left_only'")["raqam"].tolist())
```

Natija:

```text
Shartnoma + mijoz (inner):
   shartnoma_id        raqam  mijoz_id        holat                 nomi
0             1  SH-2026-001         1  yakunlangan        Karimov Anvar
1             2  SH-2026-002         2         faol  “Baraka Savdo” MChJ
2             3  SH-2026-003         3         faol       Azizova Malika
3             4  SH-2026-004         4         faol    “Orient Trans” AJ
4             5  SH-2026-005         2        bekor  “Baraka Savdo” MChJ

Barcha shartnomalar va to‘langan summa (left):
         raqam                 nomi        holat    summa     _merge
0  SH-2026-001        Karimov Anvar  yakunlangan  1000000       both
1  SH-2026-002  “Baraka Savdo” MChJ         faol  3000000       both
2  SH-2026-003       Azizova Malika         faol   800000       both
3  SH-2026-004    “Orient Trans” AJ         faol  4600000       both
4  SH-2026-005  “Baraka Savdo” MChJ        bekor        0  left_only

To‘lovsiz shartnomalar: ['SH-2026-005']
```

Birinchi birlashtirish har bir shartnomaga mijoz nomini qo‘shdi: `merge()` `mijoz_id` qiymatlari teng bo‘lgan satrlarni juftladi. Ikkinchisida avval to‘lovlar shartnomalar bo‘yicha jamlandi (`as_index=False` guruhlash ustunini indeksga emas, oddiy ustunga qoldiradi), so‘ng `how="left"` bilan birlashtirildi. Natijada to‘lovi bo‘lmagan 5-shartnoma ham saqlanib qoldi, uning summasi esa `NaN` bo‘lgani uchun 0 bilan to‘ldirildi. `indicator=True` qo‘shgan `_merge` ustuni har bir satrning kelib chiqishini ko‘rsatadi: `both` — juftligi topilgan, `left_only` — faqat chap jadvalda bor. Bu 13-mavzu 4-bobidagi “juftsiz yozuvlarni topish” vazifasining pandas’dagi yechimi.

13-mavzuda `JOIN` bilan bog‘liq eng xavfli xato — **satrlar ko‘payishi** o‘rganilgan edi: “ko‘p” tomonli ikki jadval bir kalit orqali birlashtirilsa, satrlar bir-biriga ko‘paytiriladi va yig‘indilar noto‘g‘ri chiqadi. pandas’da ham xuddi shu xato yuz beradi, lekin unga qarshi maxsus himoya bor: `validate` parametri.

**11-misol. Satrlar ko‘payishi xavfi va** **`validate`** **himoyasi**

```python
import pandas as pd

import baza

ulanish = baza.ulanish_ochish()
tarkib = pd.read_sql("SELECT shartnoma_id, xizmat_id, miqdor FROM shartnoma_xizmatlari", ulanish)
tolovlar = pd.read_sql("SELECT shartnoma_id, summa FROM tolovlar", ulanish)
ulanish.close()

print("To‘lovlar jami (to‘g‘ri):", tolovlar["summa"].sum())

xato = tolovlar.merge(tarkib, on="shartnoma_id")
print("Birlashtirilgandan keyin satrlar:", len(tolovlar), "→", len(xato))
print("To‘lovlar jami (noto‘g‘ri):", xato["summa"].sum())

try:
    tolovlar.merge(tarkib, on="shartnoma_id", validate="many_to_one")
except pd.errors.MergeError as e:
    print("\nvalidate xatoni ushladi:", str(e).splitlines()[0])
```

Natija:

```text
To‘lovlar jami (to‘g‘ri): 9400000
Birlashtirilgandan keyin satrlar: 6 → 11
To‘lovlar jami (noto‘g‘ri): 17800000

validate xatoni ushladi: Merge keys are not unique in right dataset; not a many-to-one merge
```

To‘lovlar jadvalida bir shartnomaga bir nechta to‘lov, xizmatlar tarkibida esa bir nechta xizmat to‘g‘ri keladi. Ular birlashtirilganda 2-shartnomaning 2 ta to‘lovi uning 2 ta xizmatiga ko‘paytirildi va 4 ta satr hosil bo‘ldi; 4-shartnomada ham xuddi shunday, 3-shartnomaning yagona to‘lovi esa 2 marta takrorlandi. Natijada satrlar 6 tadan 11 taga ko‘paydi, tushum esa 9,4 mln o‘rniga 17,8 mln so‘m bo‘lib chiqdi. Dastur hech qanday xatolik bermadi — bu xatoning eng xavfli tomoni.

`validate="many_to_one"` parametri pandas’ga “o‘ng jadvalda har bir kalit faqat bir marta uchraydi” degan kutishni bildiradi. Kutish bajarilmagani uchun pandas `MergeError` istisnosini berdi va noto‘g‘ri hisob-kitob boshlanmasdan to‘xtadi. To‘g‘ri yechim 13-mavzudagi kabi: “ko‘p” tomonli jadvallarni **avval** kalit bo‘yicha jamlash, keyin birlashtirish (10-misoldagi `jami` jadvali shunday tayyorlandi).

**Muhim:** muhim hisobotlarda `merge()` ni har doim `validate` parametri bilan yozish va birlashtirishdan oldin va keyin satrlar sonini tekshirish yaxshi odat. Bir necha belgilik qo‘shimcha kod soatlab xato qidirishdan qutqaradi.

### 4.6. Hisobni SQL’da yoki pandas’da bajarish

Endi ikki vosita — SQL va pandas — bir xil ishlarni bajara olishini ko‘rdik. Qaysi birini qachon ishlatish kerak? 13-mavzu 6-bobida Python va SQL’dagi hisobni qiyoslagan edik; endi pandas’ni ham qo‘shamiz. Xizmatlar bo‘yicha sotuvni uch usulda hisoblaymiz.

**12-misol. Bir xil hisobotni uch usulda tayyorlash**

```python
import time

import pandas as pd

import baza
import katta_baza

ulanish = baza.ulanish_ochish(katta_baza.KATTA_FAYL)

def olchash(nomi, funksiya):
    boshlanish = time.perf_counter()
    natija = funksiya()
    print(f"{nomi:<38} {time.perf_counter() - boshlanish:6.3f} s")
    return natija

def butunlay_sqlda():
    return pd.read_sql(
        """SELECT x.nomi, SUM(x.narx * sx.miqdor) AS sotuv
           FROM shartnoma_xizmatlari sx
           JOIN xizmatlar x ON x.xizmat_id = sx.xizmat_id
           JOIN shartnomalar sh ON sh.shartnoma_id = sx.shartnoma_id
           WHERE sh.holat <> 'bekor'
           GROUP BY x.nomi""", ulanish).set_index("nomi")["sotuv"]

def jadvallarni_pandasda_birlashtirish():
    sx = pd.read_sql("SELECT * FROM shartnoma_xizmatlari", ulanish)
    x = pd.read_sql("SELECT * FROM xizmatlar", ulanish)
    sh = pd.read_sql("SELECT shartnoma_id, holat FROM shartnomalar", ulanish)
    df = (sx.merge(x, on="xizmat_id", validate="many_to_one")
            .merge(sh, on="shartnoma_id", validate="many_to_one"))
    df = df[df["holat"] != "bekor"]
    return (df["narx"] * df["miqdor"]).groupby(df["nomi"]).sum()

def python_siklida():
    narx = dict(ulanish.execute("SELECT xizmat_id, narx FROM xizmatlar"))
    nom = dict(ulanish.execute("SELECT xizmat_id, nomi FROM xizmatlar"))
    holat = dict(ulanish.execute("SELECT shartnoma_id, holat FROM shartnomalar"))
    natija = {}
    for sh_id, x_id, miqdor in ulanish.execute("SELECT * FROM shartnoma_xizmatlari"):
        if holat[sh_id] != "bekor":
            natija[nom[x_id]] = natija.get(nom[x_id], 0) + narx[x_id] * miqdor
    return pd.Series(natija)

a = olchash("1) Hammasi SQL’da", butunlay_sqlda)
b = olchash("2) Jadvallar pandas’da birlashtirildi", jadvallarni_pandasda_birlashtirish)
c = olchash("3) Python sikli va lug‘atlar", python_siklida)
ulanish.close()

print("\nNatijalar bir xilmi:", a.sort_index().equals(b.sort_index()),
      a.sort_index().equals(c.sort_index()))
print((a.sort_values(ascending=False) / 1e9).round(2).rename("sotuv, mlrd so‘m"))
```

Natija:

```text
1) Hammasi SQL’da                       0.044 s
2) Jadvallar pandas’da birlashtirildi   0.176 s
3) Python sikli va lug‘atlar            0.088 s

Natijalar bir xilmi: True True
nomi
Sudda vakillik            68.50
Soliq nizolari            56.62
Intellektual mulk         44.64
Korporativ maslahat       33.28
Mehnat nizolari           27.00
Shartnoma ekspertizasi    18.13
Konsultatsiya             11.28
Hujjat tayyorlash          6.72
Name: sotuv, mlrd so‘m, dtype: float64
```

Uchala usul aynan bir xil natija berdi (`equals()` ikki seriya to‘liq mos kelishini tekshiradi), vaqt esa farq qildi; sizning kompyuteringizda sonlar boshqacha bo‘lishi mumkin. Eng tez usul — hammasini SQL’da bajarish. Bunda bazadan atigi 8 ta satr o‘qildi. Ikkinchi va uchinchi usullarda esa 100 mingdan ortiq satr dasturga uzatildi. Diqqat qiling: pandas varianti bu yerda hatto Python siklidan ham sekin chiqdi. Sababi pandas hisobining o‘zida emas, balki jadvallarni bazadan `DataFrame` ga o‘tkazish va birlashtirishga ketgan vaqtda. Ma’lumotlar bazasi boshqa kompyuterda (serverda) joylashgan bo‘lsa, bunday uzatish yanada sekinlashadi.

Amaliyotda quyidagi qoidaga amal qilinadi:

| Vazifa                                            | Qayerda bajarish ma’qul | Sababi                                            |
| ------------------------------------------------- | ----------------------- | ------------------------------------------------- |
| Kerakli satr va ustunlarni tanlash                | SQL                     | Ortiqcha ma’lumot uzatilmaydi; indekslar ishlaydi |
| Katta jadvallarni birlashtirish va jamlash        | SQL                     | Baza bu ish uchun maxsus optimallashtirilgan      |
| Bazadan tashqaridagi manbalar bilan birlashtirish | pandas                  | Excel, CSV va baza bitta jadvalda birlashadi      |
| Murakkab statistika, dinamika, o‘sish sur’ati     | pandas                  | SQL’da yozish noqulay yoki imkonsiz               |
| Yig‘ma jadvallar                                  | pandas                  | Bitta buyruq                                      |
| Grafiklar va Excel hisobot                        | pandas, matplotlib      | SQL’da bunday vosita yo‘q                         |

Boshqacha aytganda, SQL — “ombor”, pandas — “ishxona”: ombordan faqat kerakli xomashyo olinadi, ishlov esa ishxonada beriladi. `malumot.py` moduli aynan shu tamoyil asosida qurilgan.

### Bob bo‘yicha xulosa

pandas’da satrlar mantiqiy maska yoki `query()` yordamida filtrlanadi. Maskadagi shartlar `&`, `|`, `~` bilan birlashtiriladi va har biri qavsga olinadi; `isin()`, `between()`, `isna()`, `str.contains()` SQL’dagi `IN`, `BETWEEN`, `IS NULL`, `LIKE` ga mos keladi. Jadval `sort_values()` bilan bir yoki bir nechta ustun bo‘yicha saralanadi, eng katta va eng kichik qiymatlar `nlargest()`, `nsmallest()` bilan topiladi, `rank()` esa o‘rin beradi.

`groupby()` “ajrat — hisobla — birlashtir” tamoyili asosida ishlaydi. Nomlangan agregatsiya (`agg(nom=("ustun", "funksiya"))`) tushunarli hisobot ustunlarini hosil qiladi, `dt.to_period("M")` sanalarni oylar bo‘yicha guruhlashga imkon beradi, guruhlangan natija esa oddiy maska bilan filtrlanadi. `transform()` guruh ko‘rsatkichini har bir satrga qaytaradi. `pivot_table()` ikki o‘lchov bo‘yicha yig‘ma jadval, `crosstab()` esa yozuvlar soni yoki ulushlari jadvalini tuzadi. `merge()` jadvallarni SQL’dagi `JOIN` kabi birlashtiradi; `how` parametri birlashtirish turini, `indicator` juftsiz yozuvlarni, `validate` esa satrlar ko‘payishi xavfini nazorat qiladi. Kerakli ma’lumotlarni tanlash va katta hajmda jamlash SQL’da, murakkab tahlil, yig‘ma jadvallar va hisobotlar esa pandas’da bajariladi.

### Nazorat savollari

1. pandas’da ikki shart qanday birlashtiriladi? Nima uchun har bir shart qavsga olinadi? `query()` metodining afzalligi nimada?
2. `sort_values()`, `nlargest()` va `rank()` qanday farqlanadi? `rank(method="min")` teng qiymatlarga qanday o‘rin beradi?
3. `groupby()` qanday tamoyil asosida ishlaydi? Nomlangan agregatsiya qanday yoziladi?
4. `agg()` va `transform()` qanday farqlanadi? Har biriga misol keltiring.
5. Yig‘ma jadval nima? `pivot_table()` va `crosstab()` ning parametrlari Excel PivotTable’dagi qaysi maydonlarga mos keladi?
6. `merge()` da satrlar ko‘payishi qachon yuz beradi? `validate` va `indicator` parametrlari qanday yordam beradi?

### Amaliy topshiriqlar

**1-topshiriq.** Ish bazasidagi to‘lovlar jadvali uchun 13-mavzu 1-bobidagi 1-topshiriq so‘rovlarini pandas’da ikki usulda — mantiqiy maska va `query()` bilan — yozing. Natijalar SQL natijasi bilan bir xil ekanini tekshiring.

**2-topshiriq.** Tahliliy jadvaldan (`malumot.shartnomalar_yuklash()`) quyidagilarni toping: a) 2026-yilning birinchi choragida jismoniy shaxslar bilan tuzilgan, qiymati 10 mln so‘mdan yuqori faol shartnomalar soni; b) qarzi eng katta 10 ta shartnoma va ularning advokatlari; c) to‘langan ulushi (`tolangan / qiymat`) eng past 5 ta faol shartnoma.

**3-topshiriq.** Advokatlar bo‘yicha hisobot tuzing: shartnomalar soni, umumiy qiymat, to‘langan summa, qarz, yakunlangan shartnomalar soni (`holat == "yakunlangan"` maskasining yig‘indisi orqali). Natijani qiymat bo‘yicha saralang va har bir advokatga `rank()` yordamida o‘rin bering.

**4-topshiriq.** Mijoz toifasi (satrlar) va shartnoma holati (ustunlar) bo‘yicha yig‘ma jadval tuzing: a) shartnomalar soni; b) o‘rtacha qiymat; c) qarz yig‘indisi. Har biriga “Jami” satr va ustunini qo‘shing.

**5-topshiriq.** `xizmatlar` jadvalini Excel faylga yozing, unga “bo‘lim” ustunini qo‘lda qo‘shing (masalan, “Sud ishlari”, “Korporativ”, “Maslahat”). Faylni o‘qib, katta bazadagi xizmatlar tarkibi bilan `merge()` orqali birlashtiring va bo‘limlar bo‘yicha sotuvni hisoblang. `validate` parametridan foydalaning.

**6-topshiriq.** 12-misolga to‘rtinchi usul qo‘shing: SQL faqat filtrlash va birlashtirishni bajarsin (`GROUP BY` siz), guruhlash esa pandas’da bajarilsin. To‘rt usulning vaqti va bazadan uzatilgan satrlar sonini jadvalga yozing. Xulosa chiqaring.

## 5-bob. Statistik tahlil

### Bobning maqsadi

Ushbu bobda katta hajmdagi ma’lumotlarni statistik jihatdan qayta ishlash usullari o‘rganiladi. 4-bobda ma’lumotlarni guruhlash va jamlashni o‘rgandik: “jami qancha?”, “nechta?”, “o‘rtacha qancha?”. Biroq bitta son ko‘pincha butun manzarani bermaydi. O‘rtacha to‘lov 2,5 mln so‘m ekanidan to‘lovlarning ko‘pchiligi shu atrofda ekani kelib chiqmaydi. Tushum o‘tgan oyga nisbatan 10 % kamaygani esa har doim ham xavotirli signal emas. Statistika ma’lumotlarning “markazi”, tarqalishi, shakli, g‘ayrioddiy qiymatlari, ko‘rsatkichlar orasidagi bog‘liqlik va vaqt bo‘yicha o‘zgarishini o‘lchash vositalarini beradi. Bu vositalar iqtisodchi uchun bozor tahlilida, menejer uchun samaradorlikni baholashda, yurist uchun esa sud amaliyoti va moliyaviy hujjatlarni tekshirishda kerak.

Bob yakunida talaba o‘rtacha, mediana va modaning farqini tushuntirib, har biri qachon o‘rinli ekanini aniqlay olishi, standart chetlanish, kvartillar va variatsiya koeffitsienti yordamida ma’lumotlar tarqoqligini baholay olishi, sonli ma’lumotlarni oraliqlar va segmentlarga ajrata olishi, chetga chiquvchi qiymatlarni topa olishi, ikki ko‘rsatkich orasidagi korrelyatsiyani hisoblab, uni to‘g‘ri talqin qila olishi hamda vaqt qatorlari uchun oylik jamlash, o‘sish sur’ati va sirpanuvchi o‘rtachani hisoblay olishi kerak.

### 5.1. Markaziy tendensiya: o‘rtacha, mediana va moda

**Markaziy tendensiya ko‘rsatkichlari** “odatiy” qiymatni bitta son bilan ifodalaydi. 1-bobda ular bilan qisqacha tanishgan edik:

| Ko‘rsatkich        | Ta’rifi                                                                  | pandas     | Qachon qulay                                                               |
| ------------------ | ------------------------------------------------------------------------ | ---------- | -------------------------------------------------------------------------- |
| O‘rtacha arifmetik | Yig‘indi / soni                                                          | `mean()`   | Qiymatlar nisbatan bir tekis taqsimlanganda; jami summani rejalashtirishda |
| Mediana            | Saralangan qatorning o‘rtasidagi qiymat: yarmi undan kichik, yarmi katta | `median()` | Juda katta yoki juda kichik qiymatlar bo‘lganda (daromad, narx, to‘lov)    |
| Moda               | Eng ko‘p uchraydigan qiymat                                              | `mode()`   | Toifali ma’lumotlarda, eng “ommabop” variantni topishda                    |

O‘rtacha va mediananing farqini tushunish uchun mashhur misolni ko‘raylik: agar kafeda o‘tirgan o‘nta oddiy xodim yoniga millioner kelib o‘tirsa, “o‘rtacha daromad” bir zumda bir necha barobar oshadi, lekin xonadagilarning birortasi ham boyib qolmaydi. Mediana esa deyarli o‘zgarmaydi.

**1-misol. Firma xodimlarining ish haqi: o‘rtacha va mediana**

```python
import pandas as pd

maosh = pd.Series(
    [4.5, 5.0, 5.5, 6.0, 6.0, 6.5, 7.0, 8.0, 9.0],
    index=["kotib", "kuryer", "yordamchi", "yurist-1", "yurist-2",
           "yurist-3", "buxgalter", "advokat-1", "advokat-2"],
    name="mln so‘m",
)
print(f"Xodimlar: {len(maosh)}, o‘rtacha: {maosh.mean():.2f}, "
      f"mediana: {maosh.median():.2f}, moda: {maosh.mode().tolist()}")

maosh["boshqaruvchi hamkor"] = 60.0
print(f"Xodimlar: {len(maosh)}, o‘rtacha: {maosh.mean():.2f}, "
      f"mediana: {maosh.median():.2f}, moda: {maosh.mode().tolist()}")

print("\nO‘rtachadan ko‘p oladiganlar:", (maosh > maosh.mean()).sum(), "kishi")
print("Medianadan ko‘p oladiganlar:", (maosh > maosh.median()).sum(), "kishi")
```

Natija:

```text
Xodimlar: 9, o‘rtacha: 6.39, mediana: 6.00, moda: [6.0]
Xodimlar: 10, o‘rtacha: 11.75, mediana: 6.25, moda: [6.0]

O‘rtachadan ko‘p oladiganlar: 1 kishi
Medianadan ko‘p oladiganlar: 5 kishi
```

To‘qqiz xodimdan iborat jamoada o‘rtacha va mediana bir-biriga yaqin. Boshqaruvchi hamkorning 60 mln so‘mlik maoshi qo‘shilganda o‘rtacha qariyb ikki barobar oshdi, mediana esa atigi 0,25 ga o‘zgardi. Endi o‘n kishidan faqat bittasi “o‘rtachadan ko‘p” oladi: o‘rtacha arifmetik bu jamoadagi odatiy maoshni ifodalamay qo‘ydi. `mode()` har doim `Series` qaytaradi, chunki eng ko‘p uchraydigan qiymat bir nechta bo‘lishi mumkin.

**Muhim:** davlat statistika idoralari aholi daromadi va uy-joy narxlari haqida ma’lumot berganda ko‘pincha aynan **mediana**dan foydalanadi. Agar hisobotda faqat o‘rtacha ko‘rsatilgan bo‘lsa, uning yoniga medianani ham qo‘shib qo‘yish xulosani ancha ishonchli qiladi. Bu, masalan, sud ekspertizasida “odatiy” xizmat narxini aniqlashda ham muhim.

Endi katta bazadagi ma’lumotlarga o‘tamiz. Ushbu bobning misollarida 4-bobda yozilgan `malumot.py` modulidan foydalaniladi: u misollar bilan bir katalogda turishi kerak.

**2-misol. Shartnomalar qiymati va to‘lovlar bo‘yicha tavsifiy statistika**

```python
import pandas as pd

import malumot

pd.set_option("display.float_format", "{:,.0f}".format)

sh = malumot.shartnomalar_yuklash()
tol = malumot.tolovlar_yuklash()

jadval = pd.DataFrame({
    "shartnoma qiymati": sh["qiymat"].describe(),
    "to‘lov summasi": tol["summa"].describe(),
})
print(jadval)

print("\nEng ko‘p uchraydigan shartnoma qiymati:", sh["qiymat"].mode()[0])
print("Shu qiymatli shartnomalar soni:", (sh["qiymat"] == sh["qiymat"].mode()[0]).sum())
print("O‘rtacha / mediana nisbati:",
      round(sh["qiymat"].mean() / sh["qiymat"].median(), 2), "|",
      round(tol["summa"].mean() / tol["summa"].median(), 2))
```

Natija:

```text
       shartnoma qiymati  to‘lov summasi
count             50,000          85,760
mean           5,908,052       2,531,469
std            3,869,712       2,459,525
min              300,000              38
25%            2,800,000         800,000
50%            5,300,000       1,861,592
75%            8,500,000       3,450,000
max           22,500,000      21,000,000

Eng ko‘p uchraydigan shartnoma qiymati: 3000000
Shu qiymatli shartnomalar soni: 1790
O‘rtacha / mediana nisbati: 1.11 | 1.36
```

Ikki `describe()` natijasi bitta jadvalga ustun sifatida joylashtirildi va ularni yonma-yon solishtirish imkoni paydo bo‘ldi. Shartnomalar qiymatida o‘rtacha va mediana bir-biriga yaqin (nisbati 1,11). To‘lovlarda esa o‘rtacha medianadan 36 % katta: bir nechta yirik to‘lov o‘rtachani yuqoriga tortadi. Eng ko‘p uchraydigan shartnoma qiymati — 3 mln so‘m, bu “Sudda vakillik” xizmatining bitta narxiga teng: bunday shartnomalar qariyb 1 800 ta.

### 5.2. Tarqoqlik ko‘rsatkichlari

Ikki advokatning o‘rtacha shartnoma qiymati bir xil bo‘lishi mumkin, lekin birida barcha shartnomalar 5–6 mln so‘m atrofida, ikkinchisida esa 0,3 mln dan 20 mln gacha. Bu farqni **tarqoqlik** (dispersiya) ko‘rsatkichlari o‘lchaydi.

| Ko‘rsatkich               | Ta’rifi                                                   | pandas                            | Izoh                                                 |
| ------------------------- | --------------------------------------------------------- | --------------------------------- | ---------------------------------------------------- |
| Qamrov (размах)           | `max − min`                                               | `max() - min()`                   | Juda sodda, bitta g‘ayrioddiy qiymatga sezgir        |
| Dispersiya                | O‘rtachadan chetlanishlar kvadratining o‘rtachasi         | `var()`                           | O‘lchov birligi “so‘m kvadrat” — talqin qilish qiyin |
| Standart chetlanish       | Dispersiyaning kvadrat ildizi                             | `std()`                           | O‘lchov birligi asl ma’lumot bilan bir xil           |
| Kvartillar oralig‘i (IQR) | `Q3 − Q1`: qiymatlarning o‘rtadagi yarmi egallagan oraliq | `quantile(0.75) - quantile(0.25)` | G‘ayrioddiy qiymatlarga chidamli                     |
| Variatsiya koeffitsienti  | `std / mean × 100 %`                                      | `std() / mean()`                  | Turli o‘lchamdagi to‘plamlarni solishtirish uchun    |

Standart chetlanishning ma’nosini oddiy qoida bilan tushunish mumkin: qiymatlar o‘rtacha atrofida taxminan bir xil tarqalgan bo‘lsa, ularning **uchdan ikki qismi** “o‘rtacha ± bitta standart chetlanish” oralig‘ida bo‘ladi.

**Eslatma:** pandas’dagi `std()` va `var()` standart holatda **tanlanma** formulasidan foydalanadi: chetlanishlar yig‘indisi `n` ga emas, `n − 1` ga bo‘linadi (`ddof=1`). Bu ma’lumot butun to‘plam emas, balki undan olingan qism bo‘lganda aniqroq baho beradi. NumPy’dagi `np.std()` esa standart holatda `n` ga bo‘ladi (`ddof=0`). 1-bobning 5-misolida aynan shuning uchun `std(ddof=1)` yozilgan edi. Katta to‘plamlarda bu farq deyarli sezilmaydi.

**3-misol. Advokatlar portfeli: o‘rtacha bir xil, tarqoqlik har xil**

```python
import pandas as pd

import malumot

pd.set_option("display.width", 120)

sh = malumot.shartnomalar_yuklash()
sh = sh[sh["holat"] != "bekor"]

stat = sh.groupby("advokat")["qiymat"].agg(
    soni="count",
    ortacha="mean",
    mediana="median",
    st_chetlanish="std",
    q1=lambda s: s.quantile(0.25),
    q3=lambda s: s.quantile(0.75),
)
stat["iqr"] = stat["q3"] - stat["q1"]
stat["variatsiya_%"] = stat["st_chetlanish"] / stat["ortacha"] * 100

natija = (stat / [1, 1e6, 1e6, 1e6, 1e6, 1e6, 1e6, 1]).round(2)
natija = natija.sort_values("variatsiya_%")
natija = natija[["soni", "ortacha", "mediana", "st_chetlanish", "iqr", "variatsiya_%"]]
natija["soni"] = natija["soni"].astype(int)
print("Advokatlar bo‘yicha shartnoma qiymati (mln so‘m):")
print(pd.concat([natija.head(3), natija.tail(3)]))
```

Natija:

```text
Advokatlar bo‘yicha shartnoma qiymati (mln so‘m):
                  soni  ortacha  mediana  st_chetlanish   iqr  variatsiya_%
advokat                                                                    
Sobirov Anvar     1833     5.95      5.4           3.75  5.50         63.06
Olimov Laylo      1756     5.98      5.5           3.82  5.42         63.82
Ismoilov Malika   1819     5.84      5.3           3.73  5.20         63.90
Nazarov Zarina    1795     5.82      5.3           3.92  5.90         67.33
Karimov Dilnoza   1798     5.71      5.0           3.85  5.60         67.44
Abdullayev Akmal  1887     5.82      5.3           3.93  6.00         67.47
```

`agg()` ichida tayyor funksiya nomlari (`"mean"`, `"std"`) bilan birga **lambda funksiyalar** ham ishlatildi (8-mavzu). `lambda s: s.quantile(0.25)` har bir guruhning birinchi kvartilini hisoblaydi. Butun jadvalni ro‘yxatga bo‘lish (`stat / [1, 1e6, ...]`) har bir ustunni mos sonlarga bo‘ladi: sonlar ustuni va foizlar o‘zgarmaydi, summalar esa million so‘mga aylanadi. Ekranga sig‘ishi uchun `q1` va `q3` ustunlari chiqarilmadi. `pd.concat()` ikki jadvalni ustma-ust birlashtirdi: variatsiyasi eng kichik va eng katta uchta advokat.

Natijalar qiziqarli: barcha advokatlarning o‘rtacha shartnoma qiymati 5,7–6,0 mln so‘m atrofida, standart chetlanish esa 3,8–3,9 mln so‘m. Variatsiya koeffitsienti 63–67 % — bu yuqori tarqoqlik: firmada arzon maslahatlar ham, qimmat sud ishlari ham bir xil uchraydi. Sinov bazasida advokatlarga shartnomalar tasodifiy taqsimlangani uchun ular orasidagi farq kichik. Haqiqiy firmada esa bu jadval advokatlarning ixtisoslashuvini ko‘rsatadi: kimdir faqat yirik korporativ ishlar bilan, kimdir esa ko‘plab kichik maslahatlar bilan shug‘ullanadi.

**4-misol. Kvantillar: “10 % eng yirik” chegarasi**

```python
import pandas as pd

import malumot

sh = malumot.shartnomalar_yuklash()
sh = sh[sh["holat"] != "bekor"]

chegaralar = sh["qiymat"].quantile([0.1, 0.25, 0.5, 0.75, 0.9, 0.99])
print("Shartnoma qiymati kvantillari (mln so‘m):")
print((chegaralar / 1e6).round(1))

yirik_chegara = chegaralar[0.9]
yirik = sh[sh["qiymat"] >= yirik_chegara]
ulush = yirik["qiymat"].sum() / sh["qiymat"].sum() * 100
print(f"\nEng yirik shartnomalar (≥ {yirik_chegara / 1e6:.1f} mln): {len(yirik)} ta, "
      f"{len(yirik) / len(sh) * 100:.1f} %")
print(f"Ularning qiymatdagi ulushi: {ulush:.1f} %")
```

Natija:

```text
Shartnoma qiymati kvantillari (mln so‘m):
0.10     1.3
0.25     2.8
0.50     5.3
0.75     8.5
0.90    11.4
0.99    16.5
Name: qiymat, dtype: float64

Eng yirik shartnomalar (≥ 11.4 mln): 4594 ta, 10.2 %
Ularning qiymatdagi ulushi: 23.4 %
```

**Kvantil** — qatorni berilgan nisbatda bo‘luvchi qiymat. 0,9-kvantil (90-persentil) shuni bildiradi: shartnomalarning 90 % i undan arzon, 10 % i esa qimmat. Kvartillar — 0,25, 0,5 va 0,75 kvantillar, mediana esa 0,5-kvantil. Natija biznes uchun muhim xulosa beradi: shartnomalarning o‘ndan bir qismi firma portfelining qariyb to‘rtdan bir qismini tashkil qiladi. Menejment nuqtai nazaridan bu mijozlar bilan alohida ishlash kerak.

### 5.3. Taqsimot va toifalash: `value_counts()`, `cut()`, `qcut()`

**Taqsimot** — qiymatlar qanday oraliqlarda va qanchalik tez-tez uchrashi. Uni o‘rganish uchun sonli qiymatlar odatda **oraliqlarga** (interval) ajratiladi va har bir oraliqdagi yozuvlar sanaladi. Bunday jadval chastotalar jadvali deyiladi, uning grafigi esa gistogramma (6-bob).

pandas’da sonli ustunni toifalarga ajratishning ikki usuli bor:

| Funksiya                                  | Qanday ajratadi                                         | Misol                                                              |
| ----------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------ |
| `pd.cut(ustun, bins=[...], labels=[...])` | Oldindan berilgan **chegaralar** bo‘yicha               | “3 mln gacha — kichik, 3–10 mln — o‘rta, 10 mln dan ortiq — yirik” |
| `pd.qcut(ustun, q=4, labels=[...])`       | Har bir guruhda **teng sondagi** yozuv bo‘ladigan qilib | “Mijozlarning 25 foizidan iborat to‘rt guruh”                      |

`pd.cut()` 13-mavzu 2-bobidagi `CASE WHEN ... THEN ...` ifodasining pandas’dagi qisqa ko‘rinishi.

**5-misol. Shartnomalarni qiymat bo‘yicha toifalash**

```python
import pandas as pd

import malumot

pd.set_option("display.width", 120)

sh = malumot.shartnomalar_yuklash()
sh = sh[sh["holat"] != "bekor"].copy()

print("Xizmatlar soni bo‘yicha taqsimot:")
print(sh["xizmatlar_soni"].value_counts().sort_index())

sh["toifa_qiymat"] = pd.cut(
    sh["qiymat"],
    bins=[0, 1_000_000, 3_000_000, 10_000_000, float("inf")],
    labels=["mayda (≤1 mln)", "kichik (1–3 mln)", "o‘rta (3–10 mln)", "yirik (>10 mln)"],
)
jadval = sh.groupby("toifa_qiymat", observed=True).agg(
    soni=("raqam", "count"), qiymat_mlrd=("qiymat", "sum"))
jadval["soni_%"] = (jadval["soni"] / jadval["soni"].sum() * 100).round(1)
jadval["qiymat_%"] = (jadval["qiymat_mlrd"] / jadval["qiymat_mlrd"].sum() * 100).round(1)
jadval["qiymat_mlrd"] = (jadval["qiymat_mlrd"] / 1e9).round(1)
print("\nQiymat toifalari:")
print(jadval)
```

Natija:

```text
Xizmatlar soni bo‘yicha taqsimot:
xizmatlar_soni
1    15105
2    15011
3    14950
Name: count, dtype: int64

Qiymat toifalari:
                   soni  qiymat_mlrd  soni_%  qiymat_%
toifa_qiymat                                          
mayda (≤1 mln)     3755          2.5     8.3       1.0
kichik (1–3 mln)   9527         20.7    21.1       7.8
o‘rta (3–10 mln)  24960        156.8    55.4      58.9
yirik (>10 mln)    6824         86.2    15.1      32.4
```

`pd.cut()` har bir shartnomani berilgan chegaralar bo‘yicha to‘rt toifadan biriga joylashtirdi. Chegaralar `(0, 1 mln]` ko‘rinishida tushuniladi: chap chegara kirmaydi, o‘ng chegara kiradi, ya’ni roppa-rosa 1 mln so‘mlik shartnoma “mayda” toifaga tushadi. `float("inf")` — cheksizlik: oxirgi oraliqning yuqori chegarasi yo‘q. Natija `category` turidagi ustun bo‘ladi, `observed=True` esa guruhlashda faqat haqiqatda uchragan toifalarni ko‘rsatishni bildiradi.

Toifalar jadvali son va qiymat ulushlari orasidagi nomutanosiblikni ko‘rsatadi: yirik shartnomalar soni bo‘yicha 15 %, lekin qiymatning uchdan bir qismini beradi. Mayda shartnomalar esa sonining 8 % ini tashkil qilsa-da, daromaddagi ulushi atigi 1 %. Firma daromadining asosiy qismi o‘rta toifadagi shartnomalardan keladi. Iqtisodiyotda bunday nomutanosiblik **Pareto tamoyili** (“natijaning katta qismini sabablarning kichik qismi beradi”) bilan bog‘lab tushuntiriladi.

**6-misol. Mijozlarni segmentlarga ajratish:** **`qcut()`**

```python
import pandas as pd

import malumot

pd.set_option("display.width", 120)

sh = malumot.shartnomalar_yuklash()
sh = sh[sh["holat"] != "bekor"]

mijozlar = sh.groupby("mijoz_id").agg(
    toifa=("toifa", "first"),
    shartnomalar=("raqam", "count"),
    qiymat=("qiymat", "sum"),
)
mijozlar["segment"] = pd.qcut(mijozlar["qiymat"], q=4,
                              labels=["D (quyi)", "C", "B", "A (yuqori)"])

segment = mijozlar.groupby("segment", observed=True).agg(
    mijozlar=("qiymat", "count"),
    min_mln=("qiymat", "min"),
    max_mln=("qiymat", "max"),
    ortacha_shartnoma=("shartnomalar", "mean"),
    jami_mlrd=("qiymat", "sum"),
)
segment["ulush_%"] = segment["jami_mlrd"] / segment["jami_mlrd"].sum() * 100
segment[["min_mln", "max_mln"]] /= 1e6
segment["jami_mlrd"] /= 1e9
print(segment.round(1))

print("\nA segmentidagi mijozlar toifasi:")
print(mijozlar[mijozlar["segment"] == "A (yuqori)"]["toifa"].value_counts(normalize=True).round(3))
```

Natija:

```text
            mijozlar  min_mln  max_mln  ortacha_shartnoma  jami_mlrd  ulush_%
segment                                                                      
D (quyi)        2471      0.3     15.9                2.5       24.9      9.3
C               2475     16.0     25.3                3.9       51.1     19.2
B               2463     25.4     35.9                5.0       74.6     28.0
A (yuqori)      2461     36.0    102.1                6.8      115.6     43.4

A segmentidagi mijozlar toifasi:
toifa
jismoniy    0.699
yuridik     0.301
Name: proportion, dtype: float64
```

`pd.qcut(..., q=4)` mijozlarni umumiy shartnomalar qiymati bo‘yicha to‘rtta teng guruhga ajratdi: har bir segmentda mijozlarning to‘rtdan bir qismi bor. Chegaralar esa ma’lumotlarning o‘zidan aniqlandi. Natija marketing va mijozlar bilan ishlashda keng qo‘llanadigan **ABC tahlil**ga o‘xshaydi: “A” segmentdagi mijozlar firma portfelining 43 % ini ta’minlaydi va o‘rtacha 7 tacha shartnoma tuzgan, “D” segmentdagilar esa atigi 9 % ini. `"first"` agregati guruhdagi birinchi qiymatni oladi: har bir mijozning toifasi o‘zgarmagani uchun shu yetarli. `segment[[...]] /= 1e6` ikki ustunni bir vaqtda bo‘ldi.

### 5.4. Chetga chiquvchi qiymatlar

**Chetga chiquvchi qiymat** (outlier, anomaliya) — boshqalardan keskin farq qiladigan qiymat. U ikki xil sababga ko‘ra paydo bo‘ladi: yoki bu **xato** (kiritishda ortiqcha nol qo‘yilgan), yoki **haqiqiy, lekin g‘ayrioddiy** hodisa (juda yirik shartnoma, shubhali tranzaksiya). Birinchi holatda uni tuzatish, ikkinchisida esa alohida o‘rganish kerak. Auditorlar va moliyaviy nazorat organlari aynan shunday qiymatlarni qidiradi.

Chetga chiquvchi qiymatlarni aniqlashning keng tarqalgan ikki usuli:

| Usul                          | Qoida                                                               | Afzalligi                                                                              |
| ----------------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| **IQR qoidasi** (Tyuki usuli) | `Q1 − 1,5 × IQR` dan kichik yoki `Q3 + 1,5 × IQR` dan katta         | G‘ayrioddiy qiymatlarning o‘ziga bog‘liq emas; nosimmetrik taqsimotlarda ham ishlaydi  |
| **z-baho**                    | `z = (x − o‘rtacha) / std`; odatda z 3 dan katta yoki −3 dan kichik | Oddiy; har bir qiymat o‘rtachadan nechta standart chetlanish uzoqda ekanini ko‘rsatadi |
| **Biznes qoidasi**            | Soha bilimi asosidagi chegara                                       | Eng aniq: “10 ming so‘mdan kam to‘lov bo‘lishi mumkin emas”                            |

**7-misol. To‘lovlardagi chetga chiquvchi qiymatlar**

```python
import pandas as pd

import malumot

pd.set_option("display.width", 120)

tol = malumot.tolovlar_yuklash()
s = tol["summa"]

q1, q3 = s.quantile(0.25), s.quantile(0.75)
iqr = q3 - q1
quyi, yuqori = q1 - 1.5 * iqr, q3 + 1.5 * iqr
print(f"Q1 = {q1:,.0f}, Q3 = {q3:,.0f}, IQR = {iqr:,.0f}")
print(f"IQR chegaralari: {quyi:,.0f} … {yuqori:,.0f}")
print(f"Yuqori chegaradan katta: {(s > yuqori).sum()} ta ({(s > yuqori).mean() * 100:.1f} %)")

z = (s - s.mean()) / s.std()
print(f"|z| > 3 bo‘lganlar: {(z.abs() > 3).sum()} ta, eng kichigi {s[z > 3].min():,}")

mayda = tol[s < 10_000]
print(f"\nBiznes qoidasi (10 ming so‘mdan kam): {len(mayda)} ta to‘lov")
print(mayda.nsmallest(5, "summa"))
print("\nUlarning to‘lov tartibi bo‘yicha joyi:")
tartib = tol.sort_values("sana").groupby("raqam").cumcount() + 1
print(tartib[mayda.index].value_counts().sort_index())
```

Natija:

```text
Q1 = 800,000, Q3 = 3,450,000, IQR = 2,650,000
IQR chegaralari: -3,175,000 … 7,425,000
Yuqori chegaradan katta: 4254 ta (5.0 %)
|z| > 3 bo‘lganlar: 1791 ta, eng kichigi 9,915,121

Biznes qoidasi (10 ming so‘mdan kam): 268 ta to‘lov
       tolov_id           raqam       sana  summa     usul
25863     25864  SH-2025-015104 2025-01-12     38  otkazma
25864     25865  SH-2025-015104 2025-02-12     38  otkazma
72554     72555  SH-2026-042307 2026-05-31     78    karta
45382     45383  SH-2025-026466 2025-08-15    307  otkazma
45383     45384  SH-2025-026466 2025-09-17    307    karta

Ularning to‘lov tartibi bo‘yicha joyi:
1    116
2     96
3     56
Name: count, dtype: int64
```

Uch usul uch xil natija berdi va har biri o‘z savoliga javob beradi. IQR qoidasiga ko‘ra 7,4 mln so‘mdan katta to‘lovlar “chetga chiquvchi” hisoblanadi, ular to‘lovlarning 5 % ini tashkil etadi. To‘lovlar taqsimoti nosimmetrik (o‘ngga cho‘zilgan) bo‘lgani uchun yuqori chegaradan o‘tgan qiymatlar ko‘p; ular xato emas, balki yirik shartnomalar bo‘yicha to‘lovlar. Quyi chegara manfiy chiqdi: IQR qoidasi mayda to‘lovlarni “g‘ayrioddiy” deb topa olmadi. z-baho bo‘yicha esa taxminan 10 mln so‘mdan katta, haqiqatan ham noyob to‘lovlar ajraldi.

Eng qiziqarli natijani biznes qoidasi berdi: 268 ta to‘lov 10 ming so‘mdan kam, eng kichigi 38 so‘m. Bunday summani hech bir mijoz yuridik xizmat uchun to‘lamaydi. Oxirgi jadval ularning shartnoma bo‘yicha nechanchi to‘lov ekanini ko‘rsatadi: mayda to‘lovlar birinchi, ikkinchi va uchinchi to‘lovlar orasida taqsimlangan, ya’ni bitta shartnoma bo‘yicha bir nechta mayda to‘lov ketma-ket kelgan (38 so‘mlik ikki to‘lov kabi). `groupby("raqam").cumcount()` har bir shartnoma ichidagi to‘lovlarni sana tartibida 0, 1, 2... deb raqamlaydi, 1 qo‘shilganda esa tartib raqami hosil bo‘ladi. Bu sinov bazasini yaratgan dasturning xususiyati: faol shartnomalar uchun to‘lanadigan summa tasodifiy ulush sifatida olingan va ba’zan juda kichik chiqqan. Haqiqiy firmada bunday holat tizimdagi xatoni yoki sinov uchun kiritilgan yozuvlarni bildirishi mumkin va uni buxgalteriya bilan aniqlashtirish kerak.

**Muhim:** chetga chiquvchi qiymatni avtomatik o‘chirib tashlash — xato. Avval uning sababini aniqlang. Statistik usullar faqat “bu yerga qarang” deb ko‘rsatadi, qaror esa soha mutaxassisi tomonidan qabul qilinadi.

### 5.5. Bog‘liqlik: korrelyatsiya

Iqtisodchilar va menejerlar ko‘pincha ikki ko‘rsatkich bir-biri bilan bog‘liqmi, degan savolni beradi: reklama xarajati oshsa, sotuv ham oshadimi? Shartnomadagi xizmatlar ko‘p bo‘lsa, uning qiymati ham kattami? Bunday bog‘liqlikning kuchi va yo‘nalishi **korrelyatsiya koeffitsienti** (Pirson koeffitsienti) bilan o‘lchanadi. U −1 dan +1 gacha bo‘lgan son:

| Koeffitsient | Ma’nosi                                                      | Misol                                     |
| ------------ | ------------------------------------------------------------ | ----------------------------------------- |
| +1 ga yaqin  | Kuchli to‘g‘ri bog‘liqlik: biri oshsa, ikkinchisi ham oshadi | Ish soati va ish haqi (soatbay to‘lovda)  |
| 0 atrofida   | Chiziqli bog‘liqlik yo‘q                                     | Mijoz telefon raqami va shartnoma qiymati |
| −1 ga yaqin  | Kuchli teskari bog‘liqlik: biri oshsa, ikkinchisi kamayadi   | Narx va talab                             |

Amaliyotda koeffitsientning absolyut qiymati 0,7 dan katta bo‘lsa — kuchli, 0,3–0,7 — o‘rtacha, 0,3 dan kichik bo‘lsa — kuchsiz bog‘liqlik deb qabul qilinadi.

**8-misol. Shartnoma ko‘rsatkichlari orasidagi korrelyatsiya**

```python
import pandas as pd

import malumot

pd.set_option("display.width", 120)

sh = malumot.shartnomalar_yuklash()
faol = sh[sh["holat"] == "faol"].copy()
faol["tolangan_ulush"] = faol["tolangan"] / faol["qiymat"]
faol["yoshi_kun"] = (malumot.BUGUN - faol["sana"]).dt.days
pd.set_option("display.max_columns", None)

ustunlar = ["xizmatlar_soni", "qiymat", "tolangan", "qarz", "tolangan_ulush", "yoshi_kun"]
print("Faol shartnomalar bo‘yicha korrelyatsiya matritsasi:")
print(faol[ustunlar].corr().round(2))

print("\nXizmatlar soni bo‘yicha o‘rtacha qiymat (mln so‘m):")
print((faol.groupby("xizmatlar_soni")["qiymat"].mean() / 1e6).round(2))
```

Natija:

```text
Faol shartnomalar bo‘yicha korrelyatsiya matritsasi:
                xizmatlar_soni  qiymat  tolangan  qarz  tolangan_ulush  yoshi_kun
xizmatlar_soni            1.00    0.62      0.42  0.49           -0.01       0.01
qiymat                    0.62    1.00      0.68  0.78            0.00       0.00
tolangan                  0.42    0.68      1.00  0.07            0.61       0.06
qarz                      0.49    0.78      0.07  1.00           -0.52      -0.04
tolangan_ulush           -0.01    0.00      0.61 -0.52            1.00       0.10
yoshi_kun                 0.01    0.00      0.06 -0.04            0.10       1.00

Xizmatlar soni bo‘yicha o‘rtacha qiymat (mln so‘m):
xizmatlar_soni
1    2.96
2    5.89
3    8.87
Name: qiymat, dtype: float64
```

`corr()` barcha sonli ustunlar juftliklari uchun korrelyatsiya koeffitsientini hisoblab, **korrelyatsiya matritsasini** qaytardi. Diagonalda har doim 1 turadi: har bir ustun o‘zi bilan to‘liq bog‘liq. Matritsa diagonalga nisbatan simmetrik.

Natijalarni talqin qilaylik. Xizmatlar soni va qiymat orasida o‘rtacha musbat bog‘liqlik bor (0,6 atrofida): xizmatlar ko‘p bo‘lsa, shartnoma odatda qimmatroq. Pastki jadval buni aniq raqamlarda ko‘rsatadi. Qiymat va qarz orasidagi bog‘liqlik kuchliroq: qimmat shartnomalarda qarz ham katta. To‘langan ulush va qarz orasida esa o‘rtacha kuchli **teskari** bog‘liqlik bor (−0,52): bu tabiiy, chunki ko‘p to‘langan shartnomada kam qarz qoladi. Shartnoma “yoshi” va to‘langan ulush orasida esa bog‘liqlik juda kuchsiz (0,1), garchi “eski shartnomalar ko‘proq to‘langan bo‘lishi kerak” deb kutish mumkin edi. Bu sinov bazasida to‘lanadigan ulush tasodifiy tanlangani bilan izohlanadi. Haqiqiy ma’lumotlarda bu ko‘rsatkich mijozlarning to‘lov intizomi haqida muhim signal bo‘lardi.

**Diqqat:** korrelyatsiya **sabab-oqibat** bog‘liqligini isbotlamaydi. Yozda muzqaymoq savdosi va suvga cho‘kish hodisalari bir vaqtda ko‘payadi, lekin biri ikkinchisining sababi emas: ikkalasiga ham issiq havo ta’sir qiladi. Huquqshunoslar uchun bu ayniqsa muhim: statistik bog‘liqlik dalil bo‘lishi mumkin, lekin u sababiy bog‘lanishni o‘zi isbotlamaydi. Bundan tashqari, Pirson koeffitsienti faqat **chiziqli** bog‘liqlikni o‘lchaydi va chetga chiquvchi qiymatlarga sezgir.

### 5.6. Vaqt qatorlari: dinamika va o‘sish sur’atlari

**Vaqt qatori** — vaqt bo‘yicha tartiblangan kuzatuvlar: kunlik tushum, oylik shartnomalar soni, choraklik foyda. Iqtisodiy tahlilning katta qismi aynan vaqt qatorlari bilan bog‘liq. pandas’da ular uchun maxsus vositalar mavjud:

| Vosita              | Vazifasi                                                                                                               | Misol                                    |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `resample("ME")`    | Sana indeksi bo‘yicha davrlarga jamlash (`"D"` — kun, `"W"` — hafta, `"ME"` — oy oxiri, `"QE"` — chorak, `"YE"` — yil) | Kunlik to‘lovlardan oylik tushum         |
| `pct_change()`      | Oldingi davrga nisbatan o‘zgarish ulushi                                                                               | Oyma-oy o‘sish sur’ati                   |
| `pct_change(12)`    | 12 davr oldingi qiymatga nisbatan o‘zgarish                                                                            | O‘tgan yilning shu oyiga nisbatan o‘sish |
| `diff()`            | Oldingi davrdan farq (mutlaq)                                                                                          | +1,2 mlrd so‘m                           |
| `rolling(3).mean()` | Sirpanuvchi o‘rtacha: oxirgi 3 davr o‘rtachasi                                                                         | Mavsumiy tebranishlarni silliqlash       |
| `cumsum()`          | Jamlanma yig‘indi                                                                                                      | Yil boshidan buyon tushum                |
| `shift(1)`          | Qiymatlarni bir davrga surish                                                                                          | “O‘tgan oy” ustuni                       |

`resample()` ishlashi uchun jadval indeksi sana turida bo‘lishi kerak. Buning uchun `set_index("sana")` ishlatiladi.

**9-misol. Oylik tushum dinamikasi**

```python
import pandas as pd

import malumot

pd.set_option("display.width", 120)

tol = malumot.tolovlar_yuklash()
oylik = tol.set_index("sana")["summa"].resample("ME").sum() / 1e9   # mlrd so‘m

dinamika = pd.DataFrame({"tushum": oylik})
dinamika["farq"] = dinamika["tushum"].diff()
dinamika["osish_%"] = dinamika["tushum"].pct_change() * 100
dinamika["sirpanuvchi_3"] = dinamika["tushum"].rolling(3).mean()
dinamika["yil_osish_%"] = dinamika["tushum"].pct_change(12) * 100
dinamika["yil_boshidan"] = dinamika["tushum"].groupby(dinamika.index.year).cumsum()

dinamika.index = dinamika.index.to_period("M")
print("Oylik tushum, mlrd so‘m:")
print(dinamika.round(2))
```

Natija:

```text
Oylik tushum, mlrd so‘m:
         tushum  farq  osish_%  sirpanuvchi_3  yil_osish_%  yil_boshidan
sana                                                                    
2025-01    6.48   NaN      NaN            NaN          NaN          6.48
2025-02   10.10  3.63    55.99            NaN          NaN         16.58
2025-03   12.43  2.33    23.02           9.67          NaN         29.01
2025-04   12.20 -0.23    -1.84          11.58          NaN         41.21
2025-05   13.05  0.85     6.97          12.56          NaN         54.26
2025-06   12.34 -0.71    -5.46          12.53          NaN         66.59
2025-07   12.92  0.59     4.75          12.77          NaN         79.51
2025-08   12.55 -0.37    -2.89          12.60          NaN         92.06
2025-09   12.07 -0.48    -3.84          12.51          NaN        104.13
2025-10   12.82  0.75     6.22          12.48          NaN        116.95
2025-11   12.23 -0.59    -4.62          12.37          NaN        129.17
2025-12   12.83  0.61     4.99          12.63          NaN        142.01
2026-01   12.74 -0.09    -0.70          12.60        96.78         12.74
2026-02   11.42 -1.33   -10.42          12.33        13.00         24.16
2026-03   12.97  1.55    13.61          12.38         4.36         37.13
2026-04   12.57 -0.40    -3.07          12.32         3.06         49.70
2026-05   13.08  0.51     4.04          12.87         0.24         62.78
2026-06   12.31 -0.77    -5.92          12.65        -0.25         75.09
```

Bitta jadval tushum dinamikasining olti xil ko‘rinishini berdi:

- `farq` va `osish_%` — oldingi oyga nisbatan mutlaq va nisbiy o‘zgarish. Birinchi oyda ular `NaN`, chunki solishtiradigan oldingi oy yo‘q.
- `sirpanuvchi_3` — oxirgi uch oyning o‘rtachasi. U oyma-oy tebranishlarni “silliqlaydi” va asosiy tendensiyani ko‘rsatadi: 2025-yil mayidan boshlab tushum oyiga 12,3–12,9 mlrd so‘m atrofida barqaror.
- `yil_osish_%` — o‘tgan yilning shu oyiga nisbatan o‘zgarish. U faqat 2026-yil uchun hisoblandi, chunki 2025-yil uchun o‘tgan yil ma’lumoti yo‘q.
- `yil_boshidan` — har yil boshidan buyon jamlanma tushum. `groupby(dinamika.index.year).cumsum()` yig‘indini har yil yanvarida noldan boshlaydi.

Jadvaldagi eng katta “o‘sish” 2025-yil fevralida (+56 %) va martida (+23 %) ko‘rinadi, 2026-yil yanvarida esa o‘tgan yilga nisbatan ikki barobar o‘sish. Bu xulosalar **noto‘g‘ri** bo‘lardi: sinov bazasi 2025-yil 1-yanvardan boshlanadi, yanvarda faqat yangi shartnomalarning birinchi to‘lovlari tushgan, ikkinchi va uchinchi to‘lovlar esa keyingi oylarda keladi. Ya’ni 2025-yil yanvari va fevrali “to‘liq bo‘lmagan” davrlar. Shuning uchun yillik taqqoslashda 2026-yil yanvarini emas, martdan keyingi oylarni solishtirish to‘g‘ri: ularda o‘tgan yilga nisbatan o‘zgarish 0–4 % oralig‘ida.

**Muhim:** vaqt qatorlarini tahlil qilishda davr **to‘liq** ekaniga ishonch hosil qiling: ma’lumotlar boshlangan birinchi oy, hali tugamagan joriy oy va kalendar xususiyatlari (fevralda 28 kun, bayram kunlari) o‘sish sur’atlarini keskin buzishi mumkin. 13-mavzuning 7-bobida iyul oyi uchun “−100 %” ko‘rsatkichi ham xuddi shunday “to‘liq bo‘lmagan davr” edi.

**10-misol. Choraklik ko‘rsatkichlar va mavsumiylik**

```python
import pandas as pd

import malumot

sh = malumot.shartnomalar_yuklash()
sh = sh[sh["holat"] != "bekor"].set_index("sana").sort_index()

chorak = sh.resample("QE").agg({"raqam": "count", "qiymat": "sum"})
chorak.columns = ["shartnomalar", "qiymat_mlrd"]
chorak["qiymat_mlrd"] = (chorak["qiymat_mlrd"] / 1e9).round(1)
chorak["ortacha_mln"] = (chorak["qiymat_mlrd"] * 1000 / chorak["shartnomalar"]).round(2)
chorak.index = chorak.index.to_period("Q")
print("Choraklar bo‘yicha yangi shartnomalar:")
print(chorak)

hafta = sh.groupby(sh.index.dayofweek)["raqam"].count()
hafta.index = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"]
print("\nHafta kunlari bo‘yicha shartnomalar:")
print(hafta)
print(f"Farq (eng ko‘p / eng kam): {hafta.max() / hafta.min():.3f}")
```

Natija:

```text
Choraklar bo‘yicha yangi shartnomalar:
        shartnomalar  qiymat_mlrd  ortacha_mln
sana                                          
2025Q1          7492         44.1         5.89
2025Q2          7409         44.1         5.95
2025Q3          7581         44.6         5.88
2025Q4          7577         44.4         5.86
2026Q1          7446         44.0         5.91
2026Q2          7561         44.9         5.94

Hafta kunlari bo‘yicha shartnomalar:
Du    6511
Se    6437
Ch    6488
Pa    6421
Ju    6355
Sh    6384
Ya    6470
Name: raqam, dtype: int64
Farq (eng ko‘p / eng kam): 1.025
```

`resample("QE")` shartnomalarni choraklar bo‘yicha jamladi, `agg()` ga berilgan lug‘at esa har bir ustun uchun o‘z agregatini belgiladi: `raqam` sanaldi, `qiymat` qo‘shildi. Choraklik ko‘rsatkichlar barqaror: har chorakda 7,5 ming atrofida yangi shartnoma, o‘rtacha qiymati 5,9 mln so‘m atrofida. Hafta kunlari bo‘yicha taqsimot ham deyarli tekis. Haqiqiy firmada esa dam olish kunlarida shartnomalar keskin kamayishi, choraklar oxirida esa ko‘payishi kutilgan bo‘lardi. Bunday takrorlanuvchi o‘zgarishlar **mavsumiylik** deyiladi. Sinov bazasidagi sanalar bir tekis tasodifiy tanlangani uchun bunday qonuniyat yo‘q va bu tahlil natijasining o‘zida ko‘rinib turibdi.

**Eslatma:** vaqt qatorlari bo‘yicha kelajakni bashorat qilish (masalan, keyingi chorak tushumini) uchun maxsus statistik modellar mavjud. Ular `statsmodels` kabi kutubxonalarda amalga oshirilgan va ekonometrika fanida o‘rganiladi. Ushbu bobda o‘rganilgan sirpanuvchi o‘rtacha va o‘sish sur’atlari esa bunday modellarning asosi hisoblanadi.

### Bob bo‘yicha xulosa

Markaziy tendensiya ko‘rsatkichlari — o‘rtacha, mediana va moda — “odatiy” qiymatni ifodalaydi. O‘rtacha juda katta qiymatlarga sezgir, mediana esa ularga chidamli, shuning uchun daromad, narx va to‘lovlar kabi ma’lumotlarda ikkalasini birga keltirish kerak. Tarqoqlik standart chetlanish, kvartillar oralig‘i va variatsiya koeffitsienti bilan o‘lchanadi; kvantillar esa “eng yirik 10 %” kabi chegaralarni aniqlaydi. `pd.cut()` sonli qiymatlarni berilgan chegaralar bo‘yicha, `pd.qcut()` esa teng sondagi guruhlarga ajratadi; ular yordamida toifalash va mijozlar segmentatsiyasi bajariladi.

Chetga chiquvchi qiymatlar IQR qoidasi, z-baho va soha bilimiga asoslangan biznes qoidalari bilan aniqlanadi. Ular avtomatik o‘chirilmaydi, balki sababi o‘rganiladi. Korrelyatsiya koeffitsienti ikki ko‘rsatkich orasidagi chiziqli bog‘liqlikning kuchi va yo‘nalishini ko‘rsatadi, lekin sabab-oqibatni isbotlamaydi. Vaqt qatorlari `resample()` bilan davrlarga jamlanadi, `pct_change()` va `diff()` o‘zgarishni, `rolling()` sirpanuvchi o‘rtachani, `cumsum()` esa jamlanma yig‘indini hisoblaydi. Dinamikani talqin qilishda to‘liq bo‘lmagan davrlar va ma’lumotlarning hosil bo‘lish tartibi albatta hisobga olinadi.

### Nazorat savollari

1. O‘rtacha arifmetik va mediana qanday farqlanadi? Nima uchun daromadlar haqidagi statistikada ko‘pincha mediana ishlatiladi?
2. Standart chetlanish nimani o‘lchaydi? Variatsiya koeffitsienti qachon standart chetlanishdan qulayroq?
3. Kvantil va kvartil nima? 0,9-kvantil qanday tushuniladi?
4. `pd.cut()` va `pd.qcut()` qanday farqlanadi? Har biri qanday vazifada qo‘llanadi?
5. Chetga chiquvchi qiymatlarni aniqlashning qanday usullarini bilasiz? Nima uchun ularni avtomatik o‘chirib bo‘lmaydi?
6. Korrelyatsiya koeffitsienti qanday qiymatlarni qabul qiladi va ular qanday talqin qilinadi? Nima uchun korrelyatsiya sabab-oqibatni isbotlamaydi? Vaqt qatorlarini tahlil qilishda “to‘liq bo‘lmagan davr” qanday xatoga olib keladi?

### Amaliy topshiriqlar

**1-topshiriq.** O‘zingiz tanlagan sohadan (masalan, Toshkentdagi kvartira narxlari yoki do‘kon savdosi) 15 ta shartli qiymatdan iborat `Series` tuzing, ular orasida 1–2 ta juda katta qiymat bo‘lsin. O‘rtacha, mediana, moda, standart chetlanish va IQR ni hisoblang. Katta qiymatlar olib tashlanganda qaysi ko‘rsatkichlar ko‘proq o‘zgaradi?

**2-topshiriq.** Tahliliy jadval asosida mijoz toifasi (jismoniy/yuridik) bo‘yicha shartnoma qiymatining o‘rtachasi, medianasi, standart chetlanishi, variatsiya koeffitsienti, 10- va 90-persentillarini hisoblang. Natijalarni bitta jadvalda chiqaring va xulosa yozing.

**3-topshiriq.** To‘lovlarni summasi bo‘yicha `pd.cut()` yordamida beshta oraliqqa ajrating (chegaralarni o‘zingiz tanlang). Har bir oraliq uchun to‘lovlar soni, jami summa va ulushlarni hisoblang. So‘ng xuddi shu ishni `pd.qcut(q=5)` bilan bajaring va natijalarni solishtiring.

**4-topshiriq.** Mijozlarni 6-misoldagidek segmentlarga ajrating, lekin endi faqat 2026-yil ma’lumotlari asosida. Har bir segmentdagi mijozlar sonini, ularning qarzi yig‘indisini va qarzning segment qiymatidagi ulushini hisoblang. Qaysi segment bilan ishlashga ko‘proq e’tibor qaratish kerak?

**5-topshiriq.** Har bir advokat uchun shartnomalar qiymati bo‘yicha z-bahoni hisoblang va `|z| > 2.5` bo‘lgan shartnomalarni toping (`groupby().transform()` yordamida har bir advokatning o‘z o‘rtachasi va standart chetlanishidan foydalaning). Natijani butun firma bo‘yicha hisoblangan z-baho bilan solishtiring.

**6-topshiriq.** 9-misoldagi jadvalni to‘lov usullari bo‘yicha alohida hisoblang: har bir usul uchun oylik tushum, oyma-oy o‘sish sur’ati va 3 oylik sirpanuvchi o‘rtacha. Naqd to‘lovlar ulushi vaqt o‘tishi bilan o‘zgaryaptimi? 2025-yilning birinchi ikki oyini tahlildan chiqarib, xulosangizni qayta tekshiring.

## 6-bob. Ma’lumotlarni vizualizatsiya qilish va natijalarni taqdim etish

### Bobning maqsadi

Ushbu bobda tahlil natijalarini grafiklar va hisobot fayllari ko‘rinishida taqdim etish o‘rganiladi. Oldingi boblarda hisoblangan jadvallar to‘g‘ri va aniq, lekin 18 oylik tushum jadvalidan tendensiyani ko‘rish uchun har bir sonni o‘qib, solishtirish kerak. Grafikda esa xuddi shu ma’lumot bir qarashda tushuniladi: tushum o‘syaptimi, qayerda keskin o‘zgarish bo‘lgan, qaysi xizmat boshqalardan ajralib turibdi. Rahbariyat majlisi, ilmiy ish, sud ekspertizasi yoki davlat organi uchun hisobot tayyorlashda to‘g‘ri tanlangan grafik va tartibli Excel fayl ko‘pincha o‘nlab sahifali matndan ko‘ra ta’sirchanroq bo‘ladi.

Bob yakunida talaba matplotlib kutubxonasi yordamida chiziqli, ustunli, doiraviy, gistogramma va nuqtali grafiklar chiza olishi, grafikka sarlavha, o‘q yozuvlari va izohlar qo‘sha olishi, vazifaga mos grafik turini tanlay olishi, pandas’ning `plot()` metodi yordamida tezkor grafik qura olishi, bir rasmda bir nechta grafikni joylashtira olishi, chalg‘ituvchi grafiklarni taniy olishi hamda natijalarni bir necha varaqli, formatlangan Excel faylga eksport qila olishi kerak.

### 6.1. matplotlib asoslari

**matplotlib** — Python’dagi eng keng tarqalgan grafik chizish kutubxonasi. pandas ham grafiklarni ichkaridan aynan matplotlib yordamida chizadi. Kutubxonaning asosiy moduli `matplotlib.pyplot` bo‘lib, uni `plt` taxallusi bilan yuklash qabul qilingan.

matplotlib’da har bir grafik ikki darajali tuzilmaga ega:

```text
 ┌─────────────────── Figure (rasm, “qog‘oz varag‘i”) ──────────────────┐
 │                                                                      │
 │   ┌──────────────── Axes (koordinatalar tizimi, grafik) ─────────┐   │
 │   │  Sarlavha (title)                                            │   │
 │   │  ▲                                                           │   │
 │   │  │ y o‘qi (ylabel)        ╱╲      ╱──                        │   │
 │   │  │                   ╱───╱  ╲────╱      ← chiziq (plot)      │   │
 │   │  │              ╱───╱                                        │   │
 │   │  └──────────────────────────────────────────▶ x o‘qi (xlabel)│   │
 │   └──────────────────────────────────────────────────────────────┘   │
 └──────────────────────────────────────────────────────────────────────┘
```

- **Figure** — butun rasm: o‘lchami, fon rangi, faylga saqlash.
- **Axes** — rasm ichidagi bitta grafik: o‘qlar, chiziqlar, ustunlar, sarlavha. Bitta rasmda bir nechta `Axes` bo‘lishi mumkin (6.4-bo‘lim).

Grafik yaratishning tavsiya etiladigan usuli: `fig, ax = plt.subplots()` buyrug‘i bilan rasm va grafikni yaratish, so‘ng `ax` ning metodlari orqali grafikni chizish va bezash.

| Metod                                                  | Vazifasi                             |
| ------------------------------------------------------ | ------------------------------------ |
| `ax.plot(x, y)`                                        | Chiziqli grafik                      |
| `ax.bar(x, y)` / `ax.barh(y, x)`                       | Vertikal / gorizontal ustunli grafik |
| `ax.pie(qiymatlar)`                                    | Doiraviy grafik                      |
| `ax.hist(qiymatlar, bins=n)`                           | Gistogramma                          |
| `ax.scatter(x, y)`                                     | Nuqtali grafik                       |
| `ax.set_title()`, `ax.set_xlabel()`, `ax.set_ylabel()` | Sarlavha va o‘q yozuvlari            |
| `ax.legend()`                                          | Shartli belgilar (izoh)              |
| `ax.grid()`                                            | To‘r chiziqlari                      |
| `fig.savefig("fayl.png")`                              | Rasmni faylga saqlash                |
| `plt.show()`                                           | Rasmni ekranda ko‘rsatish            |

**1-misol. Birinchi grafik: oylik tushum dinamikasi**

```python
import matplotlib.pyplot as plt

import malumot

tol = malumot.tolovlar_yuklash()
oylik = tol.set_index("sana")["summa"].resample("ME").sum() / 1e9
oylik = oylik["2025-03":]                      # to‘liq bo‘lmagan oylarsiz (5-bob)

fig, ax = plt.subplots(figsize=(9, 4))
ax.plot(oylik.index, oylik.values, marker="o", color="tab:blue", label="Oylik tushum")
ax.axhline(oylik.mean(), color="gray", linestyle="--",
           label=f"O‘rtacha: {oylik.mean():.1f} mlrd")

ax.set_title("Yuridik firmaning oylik tushumi")
ax.set_xlabel("Oy")
ax.set_ylabel("mlrd so‘m")
ax.set_ylim(0, 14)
ax.grid(alpha=0.3)
ax.legend()

fig.tight_layout()
fig.savefig("tushum_dinamikasi.png", dpi=150)
print("Grafik saqlandi: tushum_dinamikasi.png")
```

Natija:

```text
Grafik saqlandi: tushum_dinamikasi.png
```

![Yuridik firmaning oylik tushumi](/notion/423bf1d8d31f81c98110cf16901d1861.svg)

Dastur grafikni chizib, uni PNG faylga saqladi. Koddagi har bir qator grafikning bitta elementiga javob beradi:

- `plt.subplots(figsize=(9, 4))` — kengligi 9, balandligi 4 dyuym bo‘lgan rasm va unda bitta grafik yaratadi;
- `ax.plot(x, y, marker="o")` — chiziq chizadi va har bir nuqtani doiracha bilan belgilaydi; `label` izohdagi nom;
- `ax.axhline()` — gorizontal chiziq: bu yerda o‘rtacha tushum darajasi; `linestyle="--"` uni uzuq chiziq qiladi;
- `ax.set_ylim(0, 14)` — y o‘qini 0 dan boshlaydi (bunining sababi 6.5-bo‘limda tushuntiriladi);
- `ax.grid(alpha=0.3)` — och to‘r chiziqlari; `alpha` shaffoflik darajasi (0 — ko‘rinmas, 1 — to‘liq);
- `fig.tight_layout()` — yozuvlar bir-birining ustiga tushmasligi uchun elementlarni avtomatik joylashtiradi;
- `fig.savefig(..., dpi=150)` — rasmni saqlaydi; `dpi` (dots per inch) — aniqlik: 150 hujjat va taqdimotlar uchun yetarli.

**Eslatma:** dasturni kompyuterda ishga tushirganda grafikni ekranda ko‘rish uchun oxiriga `plt.show()` qatorini qo‘shing: u grafik oynasini ochadi va oyna yopilguncha dasturni to‘xtatib turadi. Jupyter Notebook va Google Colab’da grafik `plt.show()` siz ham hujayra ostida ko‘rinadi. `savefig()` ni `show()` dan **oldin** chaqiring: oyna yopilgandan keyin rasm bo‘sh bo‘lib qoladi.

Grafikdan darhol ko‘rinadi: tushum 2025-yil martidan beri 12–13 mlrd so‘m oralig‘ida barqaror, eng past nuqta — 2026-yil fevrali. 5-bobdagi jadvaldan bu xulosani chiqarish uchun 16 ta sonni solishtirish kerak edi.

### 6.2. Grafik turlari va ularni tanlash

Grafik turini tanlash “qaysi biri chiroyli” degan savolga emas, balki “qanday savolga javob beryapman” degan savolga bog‘liq.

| Savol                                   | Grafik turi                                 | Misol                         | matplotlib                   |
| --------------------------------------- | ------------------------------------------- | ----------------------------- | ---------------------------- |
| Vaqt o‘tishi bilan qanday o‘zgardi?     | Chiziqli                                    | Oylik tushum                  | `plot()`                     |
| Qaysi biri katta, qaysi kichik?         | Ustunli (ko‘p toifa bo‘lsa — gorizontal)    | Xizmatlar bo‘yicha sotuv      | `bar()`, `barh()`            |
| Butunning qanday qismlardan iboratligi? | Doiraviy (2–5 qism) yoki to‘plangan ustunli | To‘lov usullari ulushi        | `pie()`, `bar(..., bottom=)` |
| Qiymatlar qanday taqsimlangan?          | Gistogramma                                 | To‘lov summalari              | `hist()`                     |
| Ikki ko‘rsatkich bog‘liqmi?             | Nuqtali                                     | Qiymat va qarz                | `scatter()`                  |
| Guruhlar taqsimotini solishtirish       | “Quti” grafigi (boxplot)                    | Advokatlar bo‘yicha qiymatlar | `boxplot()`                  |

**2-misol. Gorizontal ustunli grafik: xizmatlar bo‘yicha sotuv**

```python
import matplotlib.pyplot as plt
import pandas as pd

import baza
import katta_baza

ulanish = baza.ulanish_ochish(katta_baza.KATTA_FAYL)
sotuv = pd.read_sql(
    """SELECT x.nomi, SUM(x.narx * sx.miqdor) / 1e9 AS mlrd
       FROM shartnoma_xizmatlari sx
       JOIN xizmatlar x ON x.xizmat_id = sx.xizmat_id
       JOIN shartnomalar sh ON sh.shartnoma_id = sx.shartnoma_id
       WHERE sh.holat <> 'bekor'
       GROUP BY x.nomi
       ORDER BY mlrd""", ulanish).set_index("nomi")["mlrd"]
ulanish.close()

fig, ax = plt.subplots(figsize=(8, 4.5))
ustunlar = ax.barh(sotuv.index, sotuv.values, color="tab:green")
ax.bar_label(ustunlar, fmt="%.1f", padding=3)

ax.set_title("Xizmatlar bo‘yicha sotuv (2025-yil yanvar – 2026-yil iyun)")
ax.set_xlabel("mlrd so‘m")
ax.set_xlim(0, sotuv.max() * 1.12)
ax.spines[["top", "right"]].set_visible(False)

fig.tight_layout()
fig.savefig("xizmatlar_sotuvi.png", dpi=150)
print(sotuv.round(1).to_string())
```

Natija:

```text
nomi
Hujjat tayyorlash          6.7
Konsultatsiya             11.3
Shartnoma ekspertizasi    18.1
Mehnat nizolari           27.0
Korporativ maslahat       33.3
Intellektual mulk         44.6
Soliq nizolari            56.6
Sudda vakillik            68.5
```

![Xizmatlar bo‘yicha sotuv](/notion/423bf1d8d31f81e7bee3f502a7b738a3.svg)

Xizmatlar nomi uzun bo‘lgani uchun **gorizontal** ustunlar tanlandi: vertikal ustunlar ostida nomlar bir-biriga kirib ketardi. So‘rovda `ORDER BY mlrd` o‘sish tartibida saralagan, `barh()` esa birinchi elementni pastga chizadi, shuning uchun eng katta xizmat tepada turibdi. `ax.bar_label()` har bir ustun yoniga uning qiymatini yozdi: o‘quvchi aniq sonni o‘qi bo‘yicha taxmin qilishi shart emas. `ax.spines[...]` grafik atrofidagi ramkaning yuqori va o‘ng chiziqlarini olib tashladi — bu grafikni “yengilroq” qiladi. `to_string()` esa `Series` ni qo‘shimcha `Name` va `dtype` qatorlarisiz chiqaradi.

**3-misol. Doiraviy grafik va gistogramma**

```python
import matplotlib.pyplot as plt

import malumot

tol = malumot.tolovlar_yuklash()

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11, 4.5))

# 1. To‘lov usullari ulushi (summa bo‘yicha)
ulush = tol.groupby("usul")["summa"].sum().sort_values(ascending=False)
nomlar = {"otkazma": "O‘tkazma", "karta": "Karta", "naqd": "Naqd"}
ax1.pie(ulush.values, labels=[nomlar[u] for u in ulush.index], autopct="%.1f%%",
        startangle=90, counterclock=False, pctdistance=0.78,
        wedgeprops={"width": 0.45})
ax1.set_title("Tushumning to‘lov usullari bo‘yicha tarkibi")

# 2. To‘lov summalarining taqsimoti
mln = tol["summa"] / 1e6
ax2.hist(mln, bins=42, range=(0, 21), color="tab:purple", edgecolor="white")
ax2.axvline(mln.median(), color="black", linestyle="--", label=f"Mediana: {mln.median():.2f}")
ax2.axvline(mln.mean(), color="tab:red", linestyle=":", label=f"O‘rtacha: {mln.mean():.2f}")
ax2.set_title("To‘lov summalarining taqsimoti")
ax2.set_xlabel("To‘lov summasi, mln so‘m (oraliq kengligi 0,5 mln)")
ax2.set_ylabel("To‘lovlar soni")
ax2.legend()

fig.tight_layout()
fig.savefig("ulush_va_taqsimot.png", dpi=150)
print((ulush / ulush.sum() * 100).round(1).to_string())
```

Natija:

```text
usul
otkazma    59.9
karta      30.1
naqd       10.0
```

![To‘lov usullari ulushi va to‘lovlar taqsimoti](/notion/423bf1d8d31f81ca838af8d55ea66a92.svg)

`plt.subplots(1, 2)` bir rasmda yonma-yon ikkita grafik yaratdi, ular `ax1` va `ax2` o‘zgaruvchilariga taqsimlandi. Doiraviy grafikda `autopct="%.1f%%"` har bir bo‘lakka foizni yozdi (`%%` — foiz belgisining o‘zi), `wedgeprops={"width": 0.45}` esa grafikni “halqa” (donut) ko‘rinishiga keltirdi, `pctdistance=0.78` foizlarni halqaning o‘rtasiga joylashtirdi. `startangle=90` va `counterclock=False` bo‘laklarni soat yo‘nalishida, “soat 12” dan boshlab joylashtiradi — o‘qish uchun eng tabiiy tartib.

Gistogramma 5-bobda olingan xulosalarni ko‘rgazmali tasdiqlaydi: taqsimot o‘ngga cho‘zilgan: eng ko‘p to‘lovlar 0–2 mln so‘m oralig‘ida, summa oshgani sari ularning soni kamayib boradi, o‘ngda esa 20 mln gacha cho‘zilgan uzun “dum” bor. Aynan shu “dum” o‘rtachani (qizil chiziq) medianadan (qora chiziq) o‘ngga surib qo‘ygan. `bins=42` va `range=(0, 21)` 0 dan 21 mln gacha bo‘lgan oraliqni har biri 0,5 mln dan iborat 42 ta bo‘lakka ajratdi.

**Diqqat:** doiraviy grafikni faqat 2–5 ta bo‘lak bo‘lganda va ular **butunni** tashkil qilganda ishlating. Inson ko‘zi burchaklarni uzunliklarga qaraganda yomonroq solishtiradi: sakkizta xizmatning ulushini doiraviy grafikda solishtirish qiyin, gorizontal ustunlarda esa oson.

**4-misol. Nuqtali grafik: shartnoma qiymati va qarz**

```python
import matplotlib.pyplot as plt

import malumot

sh = malumot.shartnomalar_yuklash()
faol = sh[sh["holat"] == "faol"].sample(1500, random_state=14)

fig, ax = plt.subplots(figsize=(7, 5))
for toifa, rang in [("jismoniy", "tab:blue"), ("yuridik", "tab:orange")]:
    qism = faol[faol["toifa"] == toifa]
    ax.scatter(qism["qiymat"] / 1e6, qism["qarz"] / 1e6, s=12, alpha=0.5,
               color=rang, label=toifa)

ax.plot([0, 23], [0, 23], color="gray", linewidth=1, linestyle="--")
ax.text(3, 16, "qarz = qiymat\n(hech narsa to‘lanmagan)", color="gray", fontsize=9)
ax.set_title("Faol shartnomalar: qiymat va qarz (1 500 ta tasodifiy shartnoma)")
ax.set_xlabel("Shartnoma qiymati, mln so‘m")
ax.set_ylabel("Qarz, mln so‘m")
ax.legend(title="Mijoz toifasi")
ax.grid(alpha=0.3)

fig.tight_layout()
fig.savefig("qiymat_va_qarz.png", dpi=150)
print("Korrelyatsiya:", round(faol["qiymat"].corr(faol["qarz"]), 2))
```

Natija:

```text
Korrelyatsiya: 0.78
```

![Qiymat va qarz](/notion/423bf1d8d31f81519ddbedcbf8b5f1d3.svg)

Nuqtali grafikda har bir nuqta — bitta shartnoma. 14,5 ming faol shartnomaning barchasi chizilsa, nuqtalar bir-birining ustiga tushib, “dog‘” hosil qiladi. Shuning uchun `sample(1500, random_state=14)` yordamida 1 500 ta tasodifiy shartnoma tanlandi (`random_state` — urug‘, natija har safar bir xil bo‘lishi uchun). `alpha=0.5` nuqtalarni yarim shaffof qiladi: ular ustma-ust tushgan joylar to‘qroq ko‘rinadi. Toifalar sikl ichida turli rangda chizildi. Uzuq diagonal chiziq — “qarz = qiymat” chegarasi: unga yotgan nuqtalar hali bir so‘m ham to‘lanmagan shartnomalar, undan qanchalik pastda bo‘lsa, shuncha ko‘p to‘langan. `ax.text()` grafikka izoh matnini qo‘shdi.

Grafik 5-bobdagi 0,78 korrelyatsiya koeffitsientining “orqasida” nima turganini ko‘rsatadi: nuqtalar diagonal bo‘ylab yelpig‘ich shaklida tarqalgan. Ustun shaklidagi vertikal qatorlar esa xizmatlar narxining qat’iy ekani bilan bog‘liq: bir xil qiymatli shartnomalar bitta vertikal chiziqda turadi.

### 6.3. pandas yordamida tezkor grafiklar

pandas’dagi `Series` va `DataFrame` obyektlarining `plot()` metodi bor. U matplotlib’ni chaqiradi va indeksni x o‘qiga, ustunlarni esa alohida chiziq yoki ustunlarga avtomatik joylashtiradi. Bu tahlil jarayonida natijani tezda ko‘rib olish uchun juda qulay.

| `kind` parametri    | Grafik turi                                   |
| ------------------- | --------------------------------------------- |
| `"line"` (standart) | Chiziqli                                      |
| `"bar"` / `"barh"`  | Ustunli                                       |
| `"hist"`            | Gistogramma                                   |
| `"pie"`             | Doiraviy                                      |
| `"scatter"`         | Nuqtali (`x=` va `y=` ustunlari ko‘rsatiladi) |
| `"box"`             | “Quti” grafigi                                |
| `"area"`            | Maydonli                                      |

**5-misol. Yig‘ma jadvaldan to‘plangan ustunli grafik**

```python
import matplotlib.pyplot as plt

import malumot

tol = malumot.tolovlar_yuklash()
tol = tol[tol["sana"] >= "2026-01-01"]
tol["oy"] = tol["sana"].dt.strftime("%Y-%m")

yigma = tol.pivot_table(index="oy", columns="usul", values="summa", aggfunc="sum") / 1e9
yigma = yigma[["otkazma", "karta", "naqd"]]

ax = yigma.plot(kind="bar", stacked=True, figsize=(8, 4.5), rot=0,
                color=["tab:blue", "tab:orange", "tab:green"],
                title="2026-yil tushumi to‘lov usullari bo‘yicha")
ax.set_xlabel("")
ax.set_ylabel("mlrd so‘m")
ax.legend(["O‘tkazma", "Karta", "Naqd"], loc="lower right")

plt.tight_layout()
plt.savefig("usullar_boyicha.png", dpi=150)
print(yigma.round(2))
```

Natija:

```text
usul     otkazma  karta  naqd
oy                           
2026-01     7.57   3.83  1.34
2026-02     6.85   3.41  1.16
2026-03     7.93   3.75  1.29
2026-04     7.62   3.68  1.27
2026-05     7.70   4.07  1.31
2026-06     7.16   3.91  1.23
```

![2026-yil tushumi to‘lov usullari bo‘yicha](/notion/423bf1d8d31f81758d47f9c62dd11b72.svg)

4-bobning 9-misolidagi yig‘ma jadval bitta `plot()` chaqiruvi bilan grafikka aylandi. `stacked=True` har bir oyning ustunlarini ustma-ust qo‘ydi: ustunning umumiy balandligi oylik tushumni, rangli qismlar esa usullar ulushini ko‘rsatadi. `rot=0` x o‘qidagi yozuvlarni burmasdan gorizontal qoldirdi. `dt.strftime("%Y-%m")` sanani matnga aylantirdi (10-mavzudagi `strftime` bilan bir xil). `plot()` metodi `Axes` obyektini qaytaradi, shuning uchun grafikni odatdagi `ax.set_...()` metodlari bilan bezash davom ettirildi.

**6-misol. Guruhlar taqsimotini solishtirish: “quti” grafigi**

```python
import matplotlib.pyplot as plt

import malumot

sh = malumot.shartnomalar_yuklash()
sh = sh[sh["holat"] != "bekor"].copy()
sh["qiymat_mln"] = sh["qiymat"] / 1e6

ax = sh.boxplot(column="qiymat_mln", by="xizmatlar_soni", figsize=(7, 4.5),
                grid=False, widths=0.5)
ax.set_title("Shartnoma qiymati xizmatlar soni bo‘yicha")
ax.set_xlabel("Shartnomadagi xizmatlar soni")
ax.set_ylabel("mln so‘m")
plt.suptitle("")

plt.tight_layout()
plt.savefig("quti_grafigi.png", dpi=150)
print(sh.groupby("xizmatlar_soni")["qiymat_mln"].describe()[["25%", "50%", "75%", "max"]])
```

Natija:

```text
                25%  50%   75%   max
xizmatlar_soni                      
1               1.2  2.4   4.5   9.0
2               3.5  5.4   8.0  16.5
3               6.0  8.5  11.3  22.5
```

![Quti grafigi](/notion/423bf1d8d31f81ccac98ca74915098a7.svg)

“Quti” grafigi (boxplot) taqsimotni beshta son bilan ko‘rsatadi. Qutining pastki va yuqori chegaralari — birinchi va uchinchi kvartillar (`25%`, `75%`), ichidagi chiziq — mediana. Qutidan chiqqan “mo‘ylovlar” 5-bobdagi IQR qoidasi chegaralarigacha cho‘ziladi, ulardan tashqaridagi doirachalar esa chetga chiquvchi qiymatlar. Bitta grafikda uch guruh solishtirildi: xizmatlar soni ortgani sari qiymat medianasi va tarqoqligi ham ortadi. `by=` parametri guruhlash ustunini bildiradi. pandas bunday grafikka avtomatik “Boxplot grouped by...” umumiy sarlavhasini qo‘shadi, `plt.suptitle("")` uni olib tashladi.

### 6.4. Bir nechta grafikli rasm: hisobot paneli

Rahbariyat uchun hisobotlarda bir nechta grafik bitta sahifada joylashtiriladi. Bunday rasm **dashboard** (boshqaruv paneli) deyiladi. matplotlib’da u `plt.subplots(satrlar, ustunlar)` yordamida yaratiladi: natijada `Axes` obyektlari jadvali (NumPy massivi) qaytadi va har bir grafikka uning satr va ustun raqami orqali murojaat qilinadi.

**7-misol. To‘rt grafikli hisobot paneli**

```python
import matplotlib.pyplot as plt
import pandas as pd

import malumot

sh = malumot.shartnomalar_yuklash()
tol = malumot.tolovlar_yuklash()
ish = sh[sh["holat"] != "bekor"]

fig, ax = plt.subplots(2, 2, figsize=(12, 8))
fig.suptitle("Yuridik firma: 2026-yil 1-yarim yillik ko‘rsatkichlari", fontsize=15)

# (0, 0) Oylik tushum: 2025 va 2026 yillar solishtiruvi
oylik = tol.set_index("sana")["summa"].resample("ME").sum() / 1e9
for yil, rang in [(2025, "tab:gray"), (2026, "tab:blue")]:
    qism = oylik[oylik.index.year == yil].iloc[:6]
    ax[0, 0].plot(range(1, 7), qism.values, marker="o", color=rang, label=str(yil))
ax[0, 0].set_xticks(range(1, 7), ["Yan", "Fev", "Mar", "Apr", "May", "Iyun"])
ax[0, 0].set_ylim(0, 14)
ax[0, 0].set_title("Oylik tushum, mlrd so‘m")
ax[0, 0].legend()

# (0, 1) Holatlar bo‘yicha shartnomalar soni
holat = sh["holat"].value_counts()
ax[0, 1].bar(holat.index, holat.values, color=["tab:green", "tab:orange", "tab:red"])
ax[0, 1].bar_label(ax[0, 1].containers[0], fmt="{:,.0f}")
ax[0, 1].set_title("Shartnomalar holati")

# (1, 0) Advokatlar: 5 ta eng ko‘p qiymatli portfel
top = (ish.groupby("advokat")["qiymat"].sum() / 1e9).nlargest(5).sort_values()
ax[1, 0].barh(top.index, top.values, color="tab:purple")
ax[1, 0].bar_label(ax[1, 0].containers[0], fmt="%.1f", padding=3)
ax[1, 0].set_xlim(0, top.max() * 1.15)
ax[1, 0].set_title("Eng yirik portfelli 5 advokat, mlrd so‘m")

# (1, 1) Faol shartnomalar qarzining “yoshi” bo‘yicha taqsimoti
faol = sh[(sh["holat"] == "faol") & (sh["qarz"] > 0)].copy()
faol["yoshi"] = pd.cut((malumot.BUGUN - faol["sana"]).dt.days,
                       bins=[0, 90, 180, 365, 10_000],
                       labels=["0–3 oy", "3–6 oy", "6–12 oy", "1 yildan ortiq"])
qarz = faol.groupby("yoshi", observed=True)["qarz"].sum() / 1e9
ax[1, 1].bar(qarz.index.astype(str), qarz.values, color="tab:red")
ax[1, 1].bar_label(ax[1, 1].containers[0], fmt="%.1f")
ax[1, 1].set_title("Qarzlar shartnoma yoshi bo‘yicha, mlrd so‘m")

for a in ax.flat:
    a.spines[["top", "right"]].set_visible(False)

fig.tight_layout()
fig.savefig("hisobot_paneli.png", dpi=150)
print("Qarzlar yoshi bo‘yicha:", qarz.round(2).to_dict())
```

Natija:

```text
Qarzlar yoshi bo‘yicha: {'0–3 oy': 14.93, '3–6 oy': 6.61, '6–12 oy': 13.85, '1 yildan ortiq': 13.7}
```

![Hisobot paneli](/notion/423bf1d8d31f816aad1fc4a473930628.svg)

`plt.subplots(2, 2)` to‘rtta grafik uchun joy ajratdi, `ax[satr, ustun]` esa har biriga murojaat qilish imkonini berdi. `fig.suptitle()` butun rasm uchun umumiy sarlavha qo‘ydi. Yangi vositalar:

- `set_xticks(joylar, yozuvlar)` — x o‘qidagi bo‘linmalar joyi va yozuvlarini qo‘lda belgilaydi: 1–6 raqamlari o‘rniga oylar nomi;
- `ax.containers[0]` — grafikka oxirgi qo‘shilgan ustunlar guruhi; `bar_label()` ga uzatiladi;
- `fmt="{:,.0f}"` — ustun ustidagi sonni minglar ajratilgan holda yozish;
- `ax.flat` — ikki o‘lchamli `Axes` jadvalini bir o‘lchamli ketma-ketlikka aylantiradi: barcha to‘rt grafik uchun ramkani bitta sikl bilan sozlash mumkin bo‘ldi.

Panel to‘rtta savolga bir vaqtda javob beradi. Yuqori chapdagi grafik 5-bobdagi xulosani tasdiqlaydi: 2025-yilning birinchi ikki oyi to‘liq bo‘lmagani sababli past, martdan boshlab esa ikki yil chiziqlari deyarli ustma-ust. Pastki chapdagi grafik advokatlar portfellari deyarli teng ekanini ko‘rsatadi (sinov bazasida shartnomalar tasodifiy taqsimlangan). Pastki o‘ngdagi grafik esa yurist uchun muhim: qarzlarning qariyb uchdan bir qismi (13,7 mlrd so‘m) bir yildan eski shartnomalarga tegishli. Da’vo muddati (Fuqarolik kodeksi bo‘yicha umumiy muddat — uch yil) yaqinlashib kelayotgan bunday qarzlar bo‘yicha choralarni kechiktirmaslik kerak.

### 6.5. Chalg‘ituvchi grafiklar va to‘g‘ri vizualizatsiya qoidalari

Grafik — kuchli ta’sir vositasi va u ma’lumotni noto‘g‘ri talqin qilishga ham olib kelishi mumkin. Bu ba’zan bexosdan, ba’zan esa ataylab qilinadi: reklamada, siyosiy chiqishlarda, hatto korporativ hisobotlarda. Eng ko‘p uchraydigan usul — **y o‘qini noldan boshlamaslik**.

**8-misol. Bir xil ma’lumot, ikki xil taassurot**

```python
import matplotlib.pyplot as plt

advokatlar = ["Rahimov", "Sobirova", "Qodirov"]
tushum = [11.6, 12.1, 12.4]                    # mlrd so‘m

fig, (chap, ong) = plt.subplots(1, 2, figsize=(10, 4))

chap.bar(advokatlar, tushum, color="tab:red")
chap.set_ylim(11.5, 12.5)
chap.set_title("Chalg‘ituvchi: y o‘qi 11,5 dan boshlanadi")

ong.bar(advokatlar, tushum, color="tab:blue")
ong.set_ylim(0, 14)
ong.set_title("To‘g‘ri: y o‘qi 0 dan boshlanadi")

for ax in (chap, ong):
    ax.bar_label(ax.containers[0], fmt="%.1f")
    ax.set_ylabel("Tushum, mlrd so‘m")

fig.tight_layout()
fig.savefig("chalgituvchi_grafik.png", dpi=150)
print(f"Haqiqiy farq: {(tushum[2] / tushum[0] - 1) * 100:.1f} %")
```

Natija:

```text
Haqiqiy farq: 6.9 %
```

![Chalg‘ituvchi va to‘g‘ri grafik](/notion/423bf1d8d31f816bb585ec3a48f9b5ee.svg)

Ikkala grafik aynan bir xil sonlarni ko‘rsatadi. Chap grafikda Qodirovning ustuni Rahimovnikidan qariyb o‘n barobar baland ko‘rinadi, haqiqiy farq esa atigi 7 %. Ustunli grafikda ko‘z ustunlarning **uzunligini** solishtiradi, shuning uchun ustunlar albatta noldan boshlanishi kerak. Chiziqli grafikda bu qoida unchalik qat’iy emas: u asosan o‘zgarish shaklini ko‘rsatadi, lekin u holda ham o‘q noldan boshlanmaganini o‘quvchiga aniq ko‘rsatish lozim.

Sifatli grafikning asosiy qoidalari:

| Qoida                                          | Izoh                                                                                            |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Sarlavha savolga javob bersin                  | “Grafik 1” emas, “Tushum martdan beri barqaror” yoki hech bo‘lmaganda “Oylik tushum, mlrd so‘m” |
| O‘qlar va o‘lchov birliklari yozilsin          | “mlrd so‘m”, “shartnomalar soni”, “%”                                                           |
| Ustunli grafik noldan boshlansin               | Aks holda farqlar bo‘rttirib ko‘rsatiladi                                                       |
| Ortiqcha bezaklar bo‘lmasin                    | 3D effektlar, soyalar, keraksiz ranglar o‘qishni qiyinlashtiradi                                |
| Ranglar ma’noli bo‘lsin                        | Bir xil toifa barcha grafiklarda bir xil rangda; qizil — salbiy signal                          |
| Toifalar tartibli bo‘lsin                      | Ustunlar kattalik bo‘yicha saralangan bo‘lsa, solishtirish oson                                 |
| Manba va davr ko‘rsatilsin                     | “Firma ma’lumotlar bazasi, 2025-yil yanvar – 2026-yil iyun”                                     |
| Ranglarni ajrata olmaydiganlarni hisobga olish | Qizil-yashil juftligidan qochish, belgilar va yozuvlardan foydalanish                           |

**Eslatma:** matplotlib’dan tashqari boshqa vizualizatsiya kutubxonalari ham bor. **seaborn** statistik grafiklarni (taqsimot, korrelyatsiya “issiqlik xaritasi”) bir qatorda va chiroyli dizaynda chizadi. **plotly** esa brauzerda ochiladigan **interaktiv** grafiklar yaratadi: sichqoncha bilan nuqta ustiga borganda uning qiymati ko‘rinadi, grafikni kattalashtirish mumkin. Ular matplotlib asosidagi bilimlarga tayanadi va ehtiyoj tug‘ilganda mustaqil o‘rganilishi mumkin.

### 6.6. Natijalarni Excel’ga eksport qilish

Tahlil natijasi ko‘pincha Excel faylda topshiriladi: rahbar, buxgalter yoki mijoz uni o‘zi ochib, ko‘rib chiqishi va zarur bo‘lsa, o‘z hisob-kitoblarini qo‘shishi mumkin. 3-bobda `to_excel()` yordamida oddiy fayl yozgan edik. Endi uni hisobotga aylantiramiz: bir nechta varaq, tushunarli ustun nomlari, mos ustun kengligi, sonlar formati, qotirilgan sarlavha satri va grafik rasmi.

pandas faylni yozadi, formatlash esa openpyxl kutubxonasi orqali bajariladi. `pd.ExcelWriter` obyekti ichidagi `book` atributi openpyxl’ning ish kitobi, `sheets` esa varaqlar lug‘ati.

| openpyxl vositasi                          | Vazifasi                                                        |
| ------------------------------------------ | --------------------------------------------------------------- |
| `varaq.column_dimensions["A"].width = 30`  | A ustunining kengligi                                           |
| `katak.number_format = "#,##0"`            | Sonlar formati: minglar ajratilgan, kasr qismisiz               |
| `katak.font = Font(bold=True)`             | Qalin shrift                                                    |
| `varaq.freeze_panes = "A2"`                | Birinchi satrni qotirish (pastga aylantirganda ko‘rinib turadi) |
| `varaq.auto_filter.ref = varaq.dimensions` | Ustunlarga filtr tugmalarini qo‘shish                           |
| `varaq.add_image(Image("rasm.png"), "E2")` | Rasmni varaqqa joylashtirish                                    |

**9-misol. Formatlangan ko‘p varaqli Excel hisobot**

```python
import pandas as pd
from openpyxl.drawing.image import Image
from openpyxl.styles import Font

import malumot

sh = malumot.shartnomalar_yuklash()
tol = malumot.tolovlar_yuklash()
ish = sh[sh["holat"] != "bekor"]

oylik = (tol.set_index("sana")["summa"].resample("ME").sum()
         .to_frame("Tushum, so‘m"))
oylik.index = oylik.index.strftime("%Y-%m")
oylik.index.name = "Oy"
oylik["O‘zgarish, %"] = (oylik["Tushum, so‘m"].pct_change() * 100).round(1)

advokatlar = ish.groupby("advokat").agg(
    **{"Shartnomalar": ("raqam", "count"),
       "Qiymat, so‘m": ("qiymat", "sum"),
       "To‘langan, so‘m": ("tolangan", "sum"),
       "Qarz, so‘m": ("qarz", "sum")}
).sort_values("Qiymat, so‘m", ascending=False)
advokatlar.index.name = "Advokat"

qarzdorlar = (sh[sh["qarz"] > 0]
              .nlargest(100, "qarz")[["raqam", "sana", "mijoz", "advokat", "qiymat", "qarz"]]
              .rename(columns={"raqam": "Shartnoma", "sana": "Sana", "mijoz": "Mijoz",
                               "advokat": "Advokat", "qiymat": "Qiymat, so‘m",
                               "qarz": "Qarz, so‘m"}))

with pd.ExcelWriter("firma_hisoboti.xlsx", engine="openpyxl") as yozuvchi:
    oylik.to_excel(yozuvchi, sheet_name="Oylik tushum")
    advokatlar.to_excel(yozuvchi, sheet_name="Advokatlar")
    qarzdorlar.to_excel(yozuvchi, sheet_name="Qarzdorlar (top-100)", index=False)

    for varaq in yozuvchi.book.worksheets:
        for ustun in varaq.columns:
            harf = ustun[0].column_letter
            uzunlik = max(len(str(k.value)) if k.value is not None else 0 for k in ustun)
            varaq.column_dimensions[harf].width = min(uzunlik + 3, 40)
            for katak in ustun[1:]:
                if isinstance(katak.value, (int, float)) and katak.column > 1:
                    katak.number_format = "#,##0"
                elif hasattr(katak.value, "year"):
                    katak.number_format = "dd.mm.yyyy"
        for katak in varaq[1]:
            katak.font = Font(bold=True)
        varaq.freeze_panes = "A2"
        varaq.auto_filter.ref = varaq.dimensions

    for katak in yozuvchi.sheets["Oylik tushum"]["C"][1:]:
        katak.number_format = "0.0"
    yozuvchi.sheets["Oylik tushum"].add_image(Image("tushum_dinamikasi.png"), "E2")

tekshiruv = pd.read_excel("firma_hisoboti.xlsx", sheet_name=None)
for nomi, jadval in tekshiruv.items():
    print(f"{nomi:<22} {jadval.shape[0]:>4} satr, {jadval.shape[1]} ustun")
print()
print(tekshiruv["Advokatlar"].head(3).to_string(index=False))
```

Natija:

```text
Oylik tushum             18 satr, 3 ustun
Advokatlar               25 satr, 5 ustun
Qarzdorlar (top-100)    100 satr, 6 ustun

         Advokat  Shartnomalar  Qiymat, so‘m  To‘langan, so‘m  Qarz, so‘m
 Mirzayev Bekzod          1868   11017500000       8919453244  2098046756
Abdullayev Akmal          1887   10989100000       8955854257  2033245743
 Hasanov Dilnoza          1821   10941800000       8919333394  2022466606
```

Dastur uch varaqli Excel hisobot yaratdi va uni qayta o‘qib, tarkibini tekshirdi. Faylni Excel’da ochsangiz, har bir varaqda sarlavha satri qalin va qotirilgan, ustunlar kengligi mazmuniga moslangan, summalar `12 744 803 117` kabi minglar ajratilgan ko‘rinishda, sanalar `05.11.2026` formatida va har bir ustunda filtr tugmasi bo‘ladi. “Oylik tushum” varag‘iga 1-misolda saqlangan grafik rasmi ham joylashtirildi.

Koddagi muhim jihatlar:

- `agg(**{...})` — nomlangan agregatsiyani lug‘at orqali berish. Ustun nomlarida bo‘shliq, vergul va tutuq belgisi bo‘lgani uchun ularni oddiy `nom=(...)` ko‘rinishida yozib bo‘lmaydi; `**` lug‘atni nomlangan argumentlarga “yoyadi” (8-mavzu).
- Ustun kengligi har bir ustundagi eng uzun qiymat bo‘yicha hisoblandi, lekin 40 belgidan oshirilmadi.
- `isinstance(katak.value, (int, float))` faqat sonli kataklarga son formatini, `hasattr(katak.value, "year")` esa sana kataklariga sana formatini qo‘llaydi. `katak.column > 1` sharti birinchi ustunni (indeks ustunini) o‘zgartirmaydi.
- `"O‘zgarish, %"` ustuni uchun format alohida belgilandi: `"0.0"` — bir xona kasr.

**Amaliy tavsiya:** Excel hisobotdagi sonlarni Python’da matnga aylantirib (`"12 744 803"`) yozmang: Excel ularni son sifatida taniy olmaydi va foydalanuvchi ular ustida hisob-kitob qila olmaydi. Sonlar son bo‘lib qolsin, ko‘rinishi esa `number_format` bilan sozlansin. 13-mavzudagi CSV fayllar ham shu qoida asosida yozilgan edi.

### Bob bo‘yicha xulosa

matplotlib — Python’ning asosiy grafik kutubxonasi. Har bir grafik `Figure` (rasm) va unga joylashgan `Axes` (koordinatalar tizimi) dan iborat; ular `plt.subplots()` bilan yaratiladi. Grafik `plot()`, `bar()`, `barh()`, `pie()`, `hist()`, `scatter()` metodlari bilan chiziladi, `set_title()`, `set_xlabel()`, `set_ylabel()`, `legend()`, `grid()`, `bar_label()` bilan bezatiladi va `savefig()` bilan faylga saqlanadi. Grafik turi savolga qarab tanlanadi: dinamika — chiziqli, solishtirish — ustunli, tarkib — doiraviy yoki to‘plangan ustunli, taqsimot — gistogramma va “quti” grafigi, bog‘liqlik — nuqtali grafik.

pandas’ning `plot()` metodi `DataFrame` va `Series` dan bevosita grafik chizadi va tahlil jarayonida natijani tezda ko‘rish uchun qulay. `plt.subplots(satrlar, ustunlar)` bir rasmda bir nechta grafikdan iborat hisobot panelini yaratadi. Ustunli grafiklarda o‘q noldan boshlanishi, o‘lchov birliklari va manba ko‘rsatilishi shart, aks holda grafik chalg‘itishi mumkin. Natijalar `pd.ExcelWriter` yordamida ko‘p varaqli Excel faylga yoziladi, openpyxl orqali esa ustun kengligi, sonlar formati, qotirilgan sarlavha, filtrlar va rasmlar qo‘shiladi.

### Nazorat savollari

1. matplotlib’da `Figure` va `Axes` qanday farqlanadi? `fig, ax = plt.subplots()` qatori nima qaytaradi?
2. Quyidagi savollarga qaysi grafik turi mos keladi va nima uchun: a) yil davomida tushum qanday o‘zgardi; b) qaysi filial ko‘p savdo qildi; c) mijozlar yoshi qanday taqsimlangan; d) narx va sotuv hajmi bog‘liqmi?
3. Doiraviy grafikni qachon ishlatish o‘rinli va qachon undan voz kechish kerak?
4. Gistogramma va ustunli grafik qanday farqlanadi? Gistogrammada `bins` parametri nimaga ta’sir qiladi?
5. Nima uchun ustunli grafikda y o‘qi noldan boshlanishi kerak? Chalg‘ituvchi grafiklarning yana qanday turlarini bilasiz?
6. Excel hisobotga sonlarni matn sifatida emas, son sifatida yozish nima uchun muhim? openpyxl yordamida Excel varag‘ida qanday sozlamalarni o‘zgartirish mumkin?

### Amaliy topshiriqlar

**1-topshiriq.** 1-misoldagi grafikka 3 oylik sirpanuvchi o‘rtacha chizig‘ini (5-bob) boshqa rangda qo‘shing. Eng yuqori va eng past tushumli oylarni `ax.annotate()` yordamida strelka bilan belgilang.

**2-topshiriq.** Mijoz toifasi (jismoniy/yuridik) bo‘yicha oylik yangi shartnomalar sonini ikkita chiziq ko‘rinishida bitta grafikda chizing. So‘ng xuddi shu ma’lumotni to‘plangan ustunli grafik ko‘rinishida chizing. Qaysi grafik qanday savolga yaxshiroq javob beradi?

**3-topshiriq.** 5-bobdagi mijozlar segmentlari (A, B, C, D) uchun ikkita grafik chizing: mijozlar soni va ular keltirgan daromad. Grafiklarni bitta rasmda yonma-yon joylashtiring va umumiy sarlavha qo‘ying. Grafiklardan qanday xulosa chiqadi?

**4-topshiriq.** To‘lov summalari uchun gistogrammani `bins=10`, `bins=40` va `bins=200` bilan chizing (uchta grafik bitta rasmda). Oraliqlar soni taassurotga qanday ta’sir qiladi? Qaysi biri eng to‘g‘ri manzarani beradi?

**5-topshiriq.** Internetdan yoki gazetadan chalg‘ituvchi grafikka misol toping (yoki 8-misolga o‘xshash o‘zingiz yarating). Unda qaysi qoida buzilganini aniqlang va to‘g‘ri variantini matplotlib’da chizing.

**6-topshiriq.** 9-misoldagi Excel hisobotga to‘rtinchi varaq — “Xizmatlar” qo‘shing: xizmat nomi, shartnomalar soni, sotuv, ulush (%). Ulush ustuniga foiz formatini (`"0.0%"`; buning uchun ulushni 100 ga ko‘paytirmasdan yozing) qo‘llang va varaqqa 2-misoldagi grafikni joylashtiring.

## 7-bob. Ma’lumotlarni tahlil qilish bo‘yicha kompleks amaliy mashg‘ulot

### Bobning maqsadi

Ushbu bobda avvalgi boblarda o‘rganilgan barcha vositalar — ma’lumotlarni SQL orqali yuklash, ularning sifatini tekshirish, guruhlash, yig‘ma jadvallar, `merge`, statistik ko‘rsatkichlar, segmentatsiya, vaqt qatorlari, grafiklar va Excel eksport — yagona amaliy loyihada birlashtiriladi. 13-mavzuning 7-bobida firma rahbariyati uchun SQL asosidagi hisobotlar dasturi yaratilgan edi. U “qancha?” degan savollarga tez javob berardi. Endi esa “nima uchun?”, “qanday o‘zgardi?”, “qayerda xavf bor?” degan savollarga javob beradigan **tahliliy hisobot** tayyorlanadi: u o‘tgan yil bilan solishtiradi, mijozlarni segmentlarga ajratadi, qarzlarni yoshi va xavfi bo‘yicha tasniflaydi, natijani grafiklar paneli va ko‘p varaqli Excel fayl ko‘rinishida taqdim etadi.

Bob yakunida talaba buyurtmachining og‘zaki tavsiflangan tahliliy talablarini aniq vazifalarga ajrata olishi, har bir vazifa uchun mos pandas vositalarini tanlay olishi, tahlilni ma’lumotlar sifatini tekshirishdan boshlay olishi, hisob-kitoblarni alohida funksiyalarga ajratib, ularni bitta dasturda birlashtira olishi, natijalarni grafik va Excel hisobot ko‘rinishida tayyorlay olishi hamda olingan raqamlarni iqtisodiy, boshqaruv va huquqiy nuqtai nazardan to‘g‘ri talqin qila olishi kerak.

### 7.1. Loyiha vazifasi: yarim yillik tahliliy hisobot

**Buyurtmachi talabi (og‘zaki tavsif)**

“_Iyul oyi boshida ta’sischilar yig‘ilishi bo‘ladi. Bizga 2026-yilning birinchi yarmi bo‘yicha tahliliy hisobot kerak. Birinchidan, asosiy ko‘rsatkichlar: tushum, yangi shartnomalar, o‘rtacha shartnoma qiymati — va ularning o‘tgan yilning shu davriga nisbatan o‘zgarishi. Ikkinchidan, tushum oyma-oy qanday o‘zgargani. Uchinchidan, qaysi xizmatlar daromad keltirmoqda va qaysi advokatlar samaraliroq ishlamoqda; faqat shartnomalar hajmi emas, pulni qanchalik yig‘ib olayotgani ham muhim. To‘rtinchidan, mijozlarimiz kimlar: daromadning asosiy qismini kim beradi? Beshinchidan, qarzlar: qancha, qanchadan beri va qaysilari xavfli; eng katta qarzdorlarning ro‘yxati yuridik bo‘limga kerak. Hammasi bitta Excel faylda va bir sahifali grafiklar bilan bo‘lsin. Raqamlarga ishonishimiz uchun dastur avval ma’lumotlarni tekshirsin._”

**Talablarni vazifalarga va vositalarga ajratish**

| Talab                               | Funksiya                     | Asosiy vositalar                                                  | Bob     |
| ----------------------------------- | ---------------------------- | ----------------------------------------------------------------- | ------- |
| Ma’lumotlarni olish                 | `malumotlarni_yuklash()`     | `pd.read_sql()`, `parse_dates`, `merge(validate=...)`, `np.where` | 2, 3, 4 |
| Raqamlarning ishonchliligi          | `malumotlarni_tekshirish()`  | Mantiqiy maskalar, `isna()`, `duplicated()`, `isin()`             | 3, 5    |
| Asosiy ko‘rsatkichlar va o‘tgan yil | `asosiy_korsatkichlar()`     | Sana oralig‘i (`between`), `mean`, `median`, nisbiy o‘zgarish     | 4, 5    |
| Tushum dinamikasi                   | `tushum_dinamikasi()`        | `resample("ME")`, `shift(12)`, `pct_change()`                     | 5       |
| Xizmatlar                           | `xizmatlar_tahlili()`        | `merge`, `groupby().agg()`, `nunique`, ulush                      | 4       |
| Advokatlar samaradorligi            | `advokatlar_samaradorligi()` | Nomlangan agregatsiya, lambda, `rank()`                           | 4, 5    |
| Mijozlar segmentlari                | `mijozlar_segmentlari()`     | `pd.qcut()`, segment ko‘rsatkichlari                              | 5       |
| Qarzlar: yosh va xavf               | `qarzdorlik_tahlili()`       | `pd.cut()`, `pivot_table(margins=True)`, `nlargest()`             | 4, 5    |
| Grafiklar paneli                    | `grafiklar_chizish()`        | `plt.subplots(2, 2)`, guruhlangan va to‘plangan ustunlar          | 6       |
| Excel hisobot                       | `excel_yozish()`             | `pd.ExcelWriter`, openpyxl formatlash, rasm                       | 6       |

**Loyihadagi kelishuvlar**

| Kelishuv                                                                                                                                          | Sababi                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Hisobot davri `DAVR` o‘zgarmasida, o‘tgan yilning shu davri undan avtomatik hisoblanadi                                                           | Keyingi yarim yil uchun bitta qatorni o‘zgartirish kifoya                        |
| Bekor qilingan shartnomalar qiymat, xizmatlar, advokatlar va segmentlar tahliliga kiritilmaydi; ularning ulushi alohida ko‘rsatiladi              | Ular daromad emas, lekin ularning ko‘payishi signal                              |
| Advokat samaradorligi ikki ko‘rsatkich bilan baholanadi: **yig‘ish darajasi** (to‘langan / qiymat) va **yakunlash darajasi** (yakunlangan / jami) | Faqat shartnoma hajmi bo‘yicha baholash pulni yig‘ib olish sifatini ko‘rsatmaydi |
| Qarz xavfi to‘langan ulushga qarab aniqlanadi: 25 % gacha — yuqori, 50 % gacha — o‘rta, undan ko‘p — past (13-mavzudagi kabi)                     | Muntazam to‘layotgan mijoz kam to‘layotgandan kamroq xavfli                      |
| Mijozlar segmenti davr ichidagi shartnomalar qiymati bo‘yicha teng to‘rt guruhga bo‘linadi (A — eng yuqori)                                       | ABC tahlilning soddalashtirilgan ko‘rinishi                                      |
| Sinov bazasidagi ma’lumotlar o‘zgarmaydi, `BUGUN` qat’iy sana                                                                                     | Natijalar qo‘llanmadagi bilan bir xil chiqishi uchun                             |

### 7.2. Loyiha tuzilishi

**Loyiha kataloglari tuzilishi**

```text
yuridik_tahlil/
├── baza.py                       (12-mavzu, 1-bob: SXEMA va ulanish)
├── katta_baza.py                 (13-mavzu, 6-bob: katta hajmdagi sinov bazasi)
├── hisobot.py                    (ushbu bob)
├── data/
│   └── katta_firma.db
└── natijalar/
    ├── yarim_yillik_panel.png
    └── yarim_yillik_hisobot.xlsx
```

13-mavzudagi `tahlil.py` loyihasi bilan bir xil katalog tuzilishidan foydalaniladi: agar `data/katta_firma.db` fayli bo‘lmasa, dastur uni `katta_baza.py` yordamida o‘zi yaratadi.

**Dastur qismlari**

```text
hisobot.py
├── Sozlamalar:  BAZA_FAYLI, NATIJALAR, BUGUN, DAVR, OTGAN_DAVR, MAYDA_TOLOV, SQL so‘rovlar
├── Yuklash:     malumotlarni_yuklash(), malumotlarni_tekshirish()
├── Tahlil:      davrda(), asosiy_korsatkichlar(), tushum_dinamikasi(), xizmatlar_tahlili(),
│                advokatlar_samaradorligi(), mijozlar_segmentlari(), qarzdorlik_tahlili()
├── Natijalar:   grafiklar_chizish(), excel_yozish(), chiroyli()
└── Boshqaruv:   main()
```

Dastur 13-mavzudagi tamoyilga amal qiladi: har bir tahlil funksiyasi `DataFrame` qabul qiladi va **hech narsa chiqarmasdan** natija `DataFrame` ini qaytaradi. Ekranga chiqarish (`chiroyli()` yordamida), grafik chizish va faylga yozish `main()` va maxsus funksiyalar zimmasida. Shu tufayli bitta tahlil natijasi ham ekranda, ham grafikda, ham Excel varag‘ida ishlatildi. Ma’lumotlar bazadan **bir marta** yuklanadi, barcha tahlillar esa xotiradagi jadvallar ustida bajariladi.

### 7.3. Kompleks loyiha kodi

**1-misol. Loyihaning to‘liq dasturiy kodi (****`hisobot.py`****)**

```python
"""Yuridik firma: yarim yillik tahliliy hisobot (14-mavzu, 7-bob)."""
import time
from pathlib import Path

import matplotlib
matplotlib.use("Agg")                  # grafiklar oynasiz, faqat faylga chiziladi
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from openpyxl.styles import Font

import baza
import katta_baza

# ------------------------------------------------------------------ Sozlamalar
BAZA_FAYLI = Path("data/katta_firma.db")
NATIJALAR = Path("natijalar")
BUGUN = pd.Timestamp("2026-07-05")     # dasturda: pd.Timestamp.today().normalize()
DAVR = (pd.Timestamp("2026-01-01"), pd.Timestamp("2026-06-30"))
OTGAN_DAVR = (DAVR[0] - pd.DateOffset(years=1), DAVR[1] - pd.DateOffset(years=1))
MAYDA_TOLOV = 10_000                   # bundan kichik to‘lov shubhali (5-bob)

SHARTNOMALAR_SQL = """
WITH qiymatlar AS (
    SELECT sx.shartnoma_id, SUM(x.narx * sx.miqdor) AS qiymat
    FROM shartnoma_xizmatlari sx JOIN xizmatlar x ON x.xizmat_id = sx.xizmat_id
    GROUP BY sx.shartnoma_id)
SELECT sh.shartnoma_id, sh.raqam, sh.sana, sh.holat,
       m.mijoz_id, m.nomi AS mijoz, m.toifa,
       a.familiya || ' ' || a.ism AS advokat, q.qiymat
FROM shartnomalar sh
JOIN mijozlar m           ON m.mijoz_id = sh.mijoz_id
JOIN qiymatlar q          ON q.shartnoma_id = sh.shartnoma_id
JOIN shartnoma_advokat sa ON sa.shartnoma_id = sh.shartnoma_id AND sa.rol = 'asosiy'
JOIN advokatlar a         ON a.advokat_id = sa.advokat_id
"""
TARKIB_SQL = """
SELECT sx.shartnoma_id, x.nomi AS xizmat, x.narx * sx.miqdor AS summa
FROM shartnoma_xizmatlari sx JOIN xizmatlar x ON x.xizmat_id = sx.xizmat_id
"""
TOLOVLAR_SQL = "SELECT tolov_id, shartnoma_id, sana, summa, usul FROM tolovlar"

# ------------------------------------------------------------------ Yuklash
def malumotlarni_yuklash():
    """Bazadan uchta jadvalni oladi va shartnomalarga to‘lov ko‘rsatkichlarini qo‘shadi."""
    if not BAZA_FAYLI.exists():
        BAZA_FAYLI.parent.mkdir(exist_ok=True)
        katta_baza.katta_bazani_yaratish(BAZA_FAYLI)
    ulanish = baza.ulanish_ochish(BAZA_FAYLI)
    sh = pd.read_sql(SHARTNOMALAR_SQL, ulanish, parse_dates=["sana"])
    tarkib = pd.read_sql(TARKIB_SQL, ulanish)
    tol = pd.read_sql(TOLOVLAR_SQL, ulanish, parse_dates=["sana"])
    ulanish.close()

    tolangan = tol.groupby("shartnoma_id")["summa"].sum().rename("tolangan")
    sh = sh.merge(tolangan, on="shartnoma_id", how="left", validate="one_to_one")
    sh["tolangan"] = sh["tolangan"].fillna(0).astype("int64")
    sh["qarz"] = np.where(sh["holat"] == "bekor", 0, sh["qiymat"] - sh["tolangan"])
    sh["tolangan_ulush"] = sh["tolangan"] / sh["qiymat"]
    return sh, tarkib, tol

def malumotlarni_tekshirish(sh, tarkib, tol):
    """Ma’lumotlar sifatini tekshiradi: (tekshiruv, soni, holat) ro‘yxati."""
    birinchi = tol.merge(sh[["shartnoma_id", "sana"]], on="shartnoma_id",
                         suffixes=("", "_sh"), validate="many_to_one")
    tekshiruvlar = [
        ("Bo‘sh qiymatlar (shartnomalar)", int(sh.isna().sum().sum()), "xato"),
        ("Takroriy shartnoma raqamlari", int(sh["raqam"].duplicated().sum()), "xato"),
        ("Musbat bo‘lmagan to‘lovlar", int((tol["summa"] <= 0).sum()), "xato"),
        ("Shartnomadan oldingi to‘lovlar", int((birinchi["sana"] < birinchi["sana_sh"]).sum()), "xato"),
        ("Qiymatidan ortiq to‘langan shartnomalar", int((sh["qarz"] < 0).sum()), "xato"),
        ("Bekor qilingan, lekin to‘lovi bor", int(((sh["holat"] == "bekor") & (sh["tolangan"] > 0)).sum()), "xato"),
        ("Tarkibsiz shartnomalar", int((~sh["shartnoma_id"].isin(tarkib["shartnoma_id"])).sum()), "xato"),
        (f"{MAYDA_TOLOV:,} so‘mdan kichik to‘lovlar", int((tol["summa"] < MAYDA_TOLOV).sum()), "ogohlantirish"),
    ]
    return [(nomi, soni, "✓" if soni == 0 else ("✗" if daraja == "xato" else "!"))
            for nomi, soni, daraja in tekshiruvlar]

# ------------------------------------------------------------------ Tahlil
def davrda(df, davr, ustun="sana"):
    return df[df[ustun].between(*davr)]

def asosiy_korsatkichlar(sh, tol):
    """Rahbariyat uchun asosiy ko‘rsatkichlar (KPI) va o‘tgan yilning shu davri."""
    natija = {}
    for nom, davr in [("2026-yil 1-yarmi", DAVR), ("2025-yil 1-yarmi", OTGAN_DAVR)]:
        t = davrda(tol, davr)
        s = davrda(sh, davr)
        ish = s[s["holat"] != "bekor"]
        natija[nom] = {
            "Tushum, mlrd so‘m": t["summa"].sum() / 1e9,
            "To‘lovlar soni": len(t),
            "Yangi shartnomalar": len(s),
            "Bekor qilinganlar ulushi, %": (s["holat"] == "bekor").mean() * 100,
            "Shartnomalar qiymati, mlrd so‘m": ish["qiymat"].sum() / 1e9,
            "O‘rtacha shartnoma, mln so‘m": ish["qiymat"].mean() / 1e6,
            "Mediana shartnoma, mln so‘m": ish["qiymat"].median() / 1e6,
        }
    kpi = pd.DataFrame(natija)
    kpi["O‘zgarish, %"] = (kpi.iloc[:, 0] / kpi.iloc[:, 1] - 1) * 100
    return kpi.round(2)

def tushum_dinamikasi(tol):
    """Davr oylari bo‘yicha tushum, oyma-oy va yillik o‘zgarish."""
    oylik = tol.set_index("sana")["summa"].resample("ME").sum()
    df = pd.DataFrame({"tushum": oylik, "otgan_yil": oylik.shift(12)})
    df["oyma_oy_%"] = df["tushum"].pct_change() * 100
    df["yillik_%"] = (df["tushum"] / df["otgan_yil"] - 1) * 100
    df = df.loc[DAVR[0]:DAVR[1]]
    df.index = df.index.strftime("%Y-%m")
    df.index.name = "oy"
    return df

def xizmatlar_tahlili(sh, tarkib):
    """Davrdagi (bekor qilinmagan) shartnomalar bo‘yicha xizmatlar sotuvi."""
    ish = davrda(sh, DAVR).query("holat != 'bekor'")[["shartnoma_id"]]
    df = tarkib.merge(ish, on="shartnoma_id", validate="many_to_one")
    natija = df.groupby("xizmat").agg(shartnomalar=("shartnoma_id", "nunique"),
                                      sotuv=("summa", "sum"))
    natija["ulush_%"] = natija["sotuv"] / natija["sotuv"].sum() * 100
    natija["ortacha_chek"] = natija["sotuv"] / natija["shartnomalar"]
    return natija.sort_values("sotuv", ascending=False)

def advokatlar_samaradorligi(sh):
    """Davrda tuzilgan shartnomalar bo‘yicha asosiy advokatlar ko‘rsatkichlari."""
    s = davrda(sh, DAVR).query("holat != 'bekor'")
    df = s.groupby("advokat").agg(
        shartnomalar=("raqam", "count"),
        qiymat=("qiymat", "sum"),
        tolangan=("tolangan", "sum"),
        yakunlangan=("holat", lambda h: (h == "yakunlangan").sum()),
    )
    df["yigish_%"] = df["tolangan"] / df["qiymat"] * 100
    df["yakunlash_%"] = df["yakunlangan"] / df["shartnomalar"] * 100
    df["orin"] = df["qiymat"].rank(ascending=False, method="min").astype(int)
    return df.sort_values("orin")

def mijozlar_segmentlari(sh):
    """Davrda shartnoma tuzgan mijozlarni qiymat bo‘yicha 4 segmentga ajratadi."""
    s = davrda(sh, DAVR).query("holat != 'bekor'")
    mijoz = s.groupby("mijoz_id").agg(toifa=("toifa", "first"),
                                      shartnomalar=("raqam", "count"),
                                      qiymat=("qiymat", "sum"), qarz=("qarz", "sum"))
    mijoz["segment"] = pd.qcut(mijoz["qiymat"].rank(method="first"), q=4,
                               labels=["D", "C", "B", "A"])
    df = mijoz.groupby("segment", observed=True).agg(
        mijozlar=("qiymat", "count"),
        yuridik_ulushi_pct=("toifa", lambda t: (t == "yuridik").mean() * 100),
        ortacha_shartnoma=("shartnomalar", "mean"),
        qiymat=("qiymat", "sum"),
        qarz=("qarz", "sum"),
    )
    df["qiymat_ulushi_%"] = df["qiymat"] / df["qiymat"].sum() * 100
    return df.sort_index(ascending=False)

def qarzdorlik_tahlili(sh):
    """Faol shartnomalar qarzi: yosh va xavf bo‘yicha yig‘ma jadval, eng yirik qarzdorlar."""
    q = sh[(sh["holat"] == "faol") & (sh["qarz"] > 0)].copy()
    q["yoshi"] = pd.cut((BUGUN - q["sana"]).dt.days, bins=[0, 90, 180, 365, 10_000],
                        labels=["0–3 oy", "3–6 oy", "6–12 oy", "1 yildan ortiq"])
    q["xavf"] = pd.cut(q["tolangan_ulush"], bins=[-0.01, 0.25, 0.5, 1],
                       labels=["yuqori", "o‘rta", "past"])
    yigma = q.pivot_table(index="yoshi", columns="xavf", values="qarz", aggfunc="sum",
                          observed=True, margins=True, margins_name="Jami") / 1e9
    mijozlar = (q.groupby(["mijoz_id", "mijoz", "toifa"])
                 .agg(shartnomalar=("raqam", "count"), qarz=("qarz", "sum"),
                      tolangan_ulush=("tolangan_ulush", "mean"),
                      eng_eski=("sana", "min"))
                 .nlargest(15, "qarz").reset_index())
    mijozlar["kun"] = (BUGUN - mijozlar["eng_eski"]).dt.days
    return yigma, mijozlar

# ------------------------------------------------------------------ Natijalar
def grafiklar_chizish(dinamika, xizmatlar, segmentlar, qarz_yigma, fayl):
    """Rahbariyat uchun to‘rt grafikli panel."""
    fig, ax = plt.subplots(2, 2, figsize=(13, 8.5))
    fig.suptitle("Yuridik firma: 2026-yil 1-yarim yillik tahliliy hisobot", fontsize=15)

    oylar = [o[5:] for o in dinamika.index]
    x = np.arange(len(oylar))
    ax[0, 0].bar(x - 0.2, dinamika["otgan_yil"] / 1e9, 0.4, label="2025", color="tab:gray")
    ax[0, 0].bar(x + 0.2, dinamika["tushum"] / 1e9, 0.4, label="2026", color="tab:blue")
    ax[0, 0].set_xticks(x, oylar)
    ax[0, 0].set_title("Oylik tushum, mlrd so‘m (o‘tgan yil bilan)")
    ax[0, 0].set_ylim(0, 16)
    ax[0, 0].legend(loc="upper center", ncol=2)

    xs = (xizmatlar["sotuv"] / 1e9).sort_values()
    ax[0, 1].barh(xs.index, xs.values, color="tab:green")
    ax[0, 1].bar_label(ax[0, 1].containers[0], fmt="%.1f", padding=3)
    ax[0, 1].set_xlim(0, xs.max() * 1.15)
    ax[0, 1].set_title("Xizmatlar bo‘yicha sotuv, mlrd so‘m")

    ulush = segmentlar["qiymat_ulushi_%"]
    ax[1, 0].bar(["A", "B", "C", "D"], ulush.values, color="tab:purple")
    ax[1, 0].bar_label(ax[1, 0].containers[0], fmt="%.1f%%")
    ax[1, 0].set_title("Mijozlar segmentlarining qiymatdagi ulushi (har biri — 25 % mijoz)")

    jadval = qarz_yigma.drop(index="Jami", columns="Jami")
    pastki = np.zeros(len(jadval))
    for xavf, rang in [("yuqori", "tab:red"), ("o‘rta", "tab:orange"), ("past", "tab:olive")]:
        ax[1, 1].bar(jadval.index.astype(str), jadval[xavf], bottom=pastki,
                     label=xavf, color=rang)
        pastki += jadval[xavf].values
    ax[1, 1].set_title("Qarz shartnoma yoshi va xavf darajasi bo‘yicha, mlrd so‘m")
    ax[1, 1].set_ylim(0, 19)
    ax[1, 1].legend(title="Xavf", loc="upper center", ncol=3)

    for a in ax.flat:
        a.spines[["top", "right"]].set_visible(False)
    fig.tight_layout()
    fig.savefig(fayl, dpi=150)
    plt.close(fig)

def excel_yozish(varaqlar, fayl, rasm=None):
    """Lug‘atdagi jadvallarni formatlangan varaqlar sifatida bitta Excel faylga yozadi."""
    from openpyxl.drawing.image import Image
    with pd.ExcelWriter(fayl, engine="openpyxl") as yozuvchi:
        for nomi, (df, indeks) in varaqlar.items():
            df.to_excel(yozuvchi, sheet_name=nomi, index=indeks)
        for varaq in yozuvchi.book.worksheets:
            for ustun in varaq.columns:
                kenglik = max(len(str(k.value or "")) for k in ustun)
                varaq.column_dimensions[ustun[0].column_letter].width = min(kenglik + 3, 38)
                for katak in ustun[1:]:
                    if isinstance(katak.value, float):
                        katak.number_format = "#,##0.0" if abs(katak.value) < 1000 else "#,##0"
                    elif isinstance(katak.value, int):
                        katak.number_format = "#,##0"
                    elif hasattr(katak.value, "year"):
                        katak.number_format = "dd.mm.yyyy"
            for katak in varaq[1]:
                katak.font = Font(bold=True)
            varaq.freeze_panes = "B2"
        if rasm:
            yozuvchi.book["Xulosa"].add_image(Image(rasm), "F2")

def chiroyli(df, mln=(), mlrd=(), foiz=()):
    """Ekranga chiqarish uchun nusxa: summalarni mln/mlrd so‘mga aylantiradi."""
    df = df.copy()
    for u in mln:
        df[u] = (df[u] / 1e6).round(1)
    for u in mlrd:
        df[u] = (df[u] / 1e9).round(2)
    for u in foiz:
        df[u] = df[u].round(1)
    return df

# ------------------------------------------------------------------ Boshqaruv
def main():
    pd.set_option("display.width", 130)
    pd.set_option("display.max_columns", None)
    boshlanish = time.perf_counter()
    NATIJALAR.mkdir(exist_ok=True)

    sh, tarkib, tol = malumotlarni_yuklash()
    print(f"Yuklandi: {len(sh):,} shartnoma, {len(tarkib):,} xizmat qatori, "
          f"{len(tol):,} to‘lov  (davr: {DAVR[0]:%d.%m.%Y} – {DAVR[1]:%d.%m.%Y})")

    print("\n=== 1. Ma’lumotlar sifati ===")
    sifat = malumotlarni_tekshirish(sh, tarkib, tol)
    for nomi, soni, belgi in sifat:
        print(f"{belgi} {nomi:<42} {soni:>6}")

    kpi = asosiy_korsatkichlar(sh, tol)
    print("\n=== 2. Asosiy ko‘rsatkichlar ===")
    print(kpi.to_string(float_format=lambda v: f"{v:,.2f}"))

    dinamika = tushum_dinamikasi(tol)
    print("\n=== 3. Tushum dinamikasi, mlrd so‘m ===")
    print(chiroyli(dinamika, mlrd=["tushum", "otgan_yil"], foiz=["oyma_oy_%", "yillik_%"]))

    xizmatlar = xizmatlar_tahlili(sh, tarkib)
    print("\n=== 4. Xizmatlar ===")
    print(chiroyli(xizmatlar, mlrd=["sotuv"], mln=["ortacha_chek"], foiz=["ulush_%"]))

    advokatlar = advokatlar_samaradorligi(sh)
    print("\n=== 5. Advokatlar (eng yuqori va eng past 3 o‘rin) ===")
    chiq = chiroyli(advokatlar, mlrd=["qiymat", "tolangan"], foiz=["yigish_%", "yakunlash_%"])
    print(pd.concat([chiq.head(3), chiq.tail(3)]))
    print(f"Yig‘ish darajasi oralig‘i: {advokatlar['yigish_%'].min():.1f} – "
          f"{advokatlar['yigish_%'].max():.1f} %")

    segmentlar = mijozlar_segmentlari(sh)
    print("\n=== 6. Mijozlar segmentlari ===")
    print(chiroyli(segmentlar, mlrd=["qiymat", "qarz"],
                   foiz=["yuridik_ulushi_pct", "ortacha_shartnoma", "qiymat_ulushi_%"]))

    qarz_yigma, qarzdorlar = qarzdorlik_tahlili(sh)
    print("\n=== 7. Qarzdorlik: yosh × xavf, mlrd so‘m ===")
    print(qarz_yigma.round(2))
    print("\nEng yirik 5 qarzdor:")
    print(chiroyli(qarzdorlar.head(5), mln=["qarz"])
          .assign(tolangan_ulush=lambda d: (d["tolangan_ulush"] * 100).round(1))
          [["mijoz", "toifa", "shartnomalar", "qarz", "tolangan_ulush", "kun"]]
          .to_string(index=False))

    rasm = NATIJALAR / "yarim_yillik_panel.png"
    grafiklar_chizish(dinamika, xizmatlar, segmentlar, qarz_yigma, rasm)
    excel = NATIJALAR / "yarim_yillik_hisobot.xlsx"
    excel_yozish({
        "Xulosa": (kpi, True),
        "Sifat": (pd.DataFrame(sifat, columns=["Tekshiruv", "Soni", "Holat"]), False),
        "Dinamika": (dinamika, True),
        "Xizmatlar": (xizmatlar, True),
        "Advokatlar": (advokatlar, True),
        "Segmentlar": (segmentlar, True),
        "Qarz (yosh × xavf)": (qarz_yigma, True),
        "Qarzdorlar": (qarzdorlar, False),
    }, excel, rasm=rasm)

    print(f"\nTayyor: {time.perf_counter() - boshlanish:.1f} s. Fayllar: {rasm}, {excel}")

if __name__ == "__main__":
    main()
```

Natija:

```text
Yuklandi: 50,000 shartnoma, 99,793 xizmat qatori, 85,760 to‘lov  (davr: 01.01.2026 – 30.06.2026)

=== 1. Ma’lumotlar sifati ===
✓ Bo‘sh qiymatlar (shartnomalar)                  0
✓ Takroriy shartnoma raqamlari                    0
✓ Musbat bo‘lmagan to‘lovlar                      0
✓ Shartnomadan oldingi to‘lovlar                  0
✓ Qiymatidan ortiq to‘langan shartnomalar         0
✓ Bekor qilingan, lekin to‘lovi bor               0
✓ Tarkibsiz shartnomalar                          0
! 10,000 so‘mdan kichik to‘lovlar               268

=== 2. Asosiy ko‘rsatkichlar ===
                                 2026-yil 1-yarmi  2025-yil 1-yarmi  O‘zgarish, %
Tushum, mlrd so‘m                           75.09             66.59         12.76
To‘lovlar soni                          29,737.00         25,667.00         15.86
Yangi shartnomalar                      16,675.00         16,514.00          0.97
Bekor qilinganlar ulushi, %                 10.00              9.77          2.41
Shartnomalar qiymati, mlrd so‘m             88.86             88.27          0.66
O‘rtacha shartnoma, mln so‘m                 5.92              5.92         -0.05
Mediana shartnoma, mln so‘m                  5.40              5.40          0.00

=== 3. Tushum dinamikasi, mlrd so‘m ===
         tushum  otgan_yil  oyma_oy_%  yillik_%
oy                                             
2026-01   12.74       6.48       -0.7      96.8
2026-02   11.42      10.10      -10.4      13.0
2026-03   12.97      12.43       13.6       4.4
2026-04   12.57      12.20       -3.1       3.1
2026-05   13.08      13.05        4.0       0.2
2026-06   12.31      12.34       -5.9      -0.3

=== 4. Xizmatlar ===
                        shartnomalar  sotuv  ulush_%  ortacha_chek
xizmat                                                            
Sudda vakillik                  3806  22.95     25.8           6.0
Soliq nizolari                  3791  18.83     21.2           5.0
Intellektual mulk               3733  14.97     16.8           4.0
Korporativ maslahat             3682  11.00     12.4           3.0
Mehnat nizolari                 3745   9.07     10.2           2.4
Shartnoma ekspertizasi          3767   6.05      6.8           1.6
Konsultatsiya                   3780   3.78      4.3           1.0
Hujjat tayyorlash               3696   2.21      2.5           0.6

=== 5. Advokatlar (eng yuqori va eng past 3 o‘rin) ===
                  shartnomalar  qiymat  tolangan  yakunlangan  yigish_%  yakunlash_%  orin
advokat                                                                                   
Hasanov Dilnoza            640    3.93      3.03          381      77.1         59.5     1
Ismoilov Dilnoza           649    3.88      2.98          381      76.7         58.7     2
Ismoilov Malika            629    3.78      2.86          381      75.6         60.6     3
Sobirov Malika             569    3.30      2.51          346      76.3         60.8    23
Karimov Dilnoza            591    3.28      2.58          368      78.7         62.3    24
Abdullayev Jasur           564    3.27      2.39          318      73.0         56.4    25
Yig‘ish darajasi oralig‘i: 70.8 – 78.7 %

=== 6. Mijozlar segmentlari ===
         mijozlar  yuridik_ulushi_pct  ortacha_shartnoma  qiymat   qarz  qiymat_ulushi_%
segment                                                                                 
A            1943                31.2                3.1   44.35  10.94             49.9
B            1942                29.0                2.0   24.36   5.94             27.4
C            1942                30.7                1.5   14.57   3.56             16.4
D            1943                29.8                1.2    5.58   1.41              6.3

=== 7. Qarzdorlik: yosh × xavf, mlrd so‘m ===
xavf            yuqori  o‘rta   past   Jami
yoshi                                      
0–3 oy            6.49   6.30   2.13  14.93
3–6 oy            2.84   2.07   1.70   6.61
6–12 oy           6.43   4.15   3.28  13.85
1 yildan ortiq    6.18   4.26   3.26  13.70
Jami             21.94  16.78  10.37  49.08

Eng yirik 5 qarzdor:
           mijoz    toifa  shartnomalar  qarz  tolangan_ulush  kun
  Qodirov Sardor jismoniy             3  41.3            10.5  305
 “Farm Trans” XK  yuridik             4  39.8            26.2  425
Mirzayev Gulnora jismoniy             6  37.0            32.6  497
   Hasanov Jasur jismoniy             5  35.4            19.2  325
 Sobirov Sherzod jismoniy             5  35.2            29.4  445

Tayyor: 2.9 s. Fayllar: natijalar/yarim_yillik_panel.png, natijalar/yarim_yillik_hisobot.xlsx
```

![Yarim yillik tahliliy hisobot paneli](/notion/423bf1d8d31f8127a171e29086cf5c41.svg)

`natijalar/yarim_yillik_hisobot.xlsx` faylida sakkizta varaq hosil bo‘ladi: “Xulosa” (asosiy ko‘rsatkichlar jadvali va grafiklar paneli rasmi), “Sifat”, “Dinamika”, “Xizmatlar”, “Advokatlar”, “Segmentlar”, “Qarz (yosh × xavf)” va “Qarzdorlar”. Har bir varaqda sarlavha satri qalin, birinchi satr va birinchi ustun qotirilgan, summalar minglar ajratilgan holda ko‘rsatiladi.

**Dastur qanday ishlaydi?**

1. `matplotlib.use("Agg")` qatori grafiklarni ekranga chiqarmasdan, faqat faylga chizishni buyuradi. Hisobot dasturi grafik oynalarini ochmasligi kerak: u serverda yoki har oy avtomatik ishga tushirilishi mumkin. Bu qator `pyplot` yuklanishidan **oldin** yozilishi shart.
2. `malumotlarni_yuklash()` bazadan uchta jadvalni oladi. Shartnomalar so‘rovi qiymatni `WITH` bloki ichida hisoblaydi va asosiy advokatni ulaydi (13-mavzu, 4–5-boblar). To‘lovlar esa avval shartnomalar bo‘yicha jamlanib, so‘ng `merge(..., how="left", validate="one_to_one")` bilan qo‘shiladi: to‘lovi yo‘q shartnomalar saqlanib qoladi, satrlar ko‘payishi esa `validate` bilan nazorat qilinadi (4-bob). Qarz `np.where` bilan hisoblanadi: bekor qilingan shartnomada qarz yo‘q.
3. `malumotlarni_tekshirish()` sakkizta tekshiruvni bajaradi. Har biri “shubhali yozuvlar soni”ni beradi va natija ro‘yxat ko‘rinishida qaytadi. “Xato” darajasidagi tekshiruvlar 0 bo‘lishi shart (`✓`, aks holda `✗`), “ogohlantirish” esa e’tibor talab qiladi, lekin tahlilni to‘xtatmaydi (`!`). “Shartnomadan oldingi to‘lovlar” tekshiruvida to‘lovlar jadvaliga shartnoma sanasi `merge` qilinadi; ikkala jadvalda ham `sana` ustuni bo‘lgani uchun `suffixes=("", "_sh")` ikkinchisini `sana_sh` deb nomlaydi.
4. `davrda()` — kichik yordamchi funksiya: jadvaldan sanasi berilgan davrga tushgan satrlarni tanlaydi. `between(*davr)` dagi `*` kortejni ikki alohida argumentga “yoyadi” (8-mavzu).
5. `asosiy_korsatkichlar()` bir xil ko‘rsatkichlarni ikki davr uchun sikl ichida hisoblaydi va ularni lug‘atlar lug‘atiga yig‘adi. `pd.DataFrame(natija)` tashqi lug‘at kalitlarini ustunlarga, ichki kalitlarni esa satrlarga aylantiradi. Oxirgi ustun — nisbiy o‘zgarish.
6. `tushum_dinamikasi()` barcha 18 oy bo‘yicha oylik tushumni hisoblaydi, `shift(12)` esa har bir oy yoniga 12 oy oldingi qiymatni qo‘yadi. Davrga kesish **hisobdan keyin** bajariladi: aks holda yanvar uchun `oyma_oy_%` va `otgan_yil` qiymatlari bo‘sh qolardi.
7. `xizmatlar_tahlili()` xizmatlar tarkibini faqat davrdagi, bekor qilinmagan shartnomalar bilan `merge` qiladi. Shartnomalar soni `nunique` orqali sanaladi: bitta shartnomada xizmat bir martadan ortiq qatorda bo‘lmasa-da, bu usul ishonchliroq.
8. `advokatlar_samaradorligi()` nomlangan agregatsiyada lambda funksiyadan foydalanadi: `(h == "yakunlangan").sum()` guruhdagi yakunlangan shartnomalarni sanaydi. So‘ng ikki nisbiy ko‘rsatkich va `rank()` orqali o‘rin hisoblanadi.
9. `mijozlar_segmentlari()` mijozlarni davrdagi qiymat bo‘yicha `pd.qcut()` bilan to‘rt guruhga ajratadi. Qiymatning o‘zi emas, uning **tartib raqami** (`rank(method="first")`) bo‘linadi: ko‘p mijozlarning qiymati bir xil bo‘lgani uchun (masalan, roppa-rosa 3 mln so‘m) aks holda guruhlar chegarasi takrorlanib, `qcut()` xatolik beradi yoki guruhlar teng chiqmaydi.
10. `qarzdorlik_tahlili()` faol shartnomalar qarzini ikki o‘lchov bo‘yicha toifalaydi — shartnoma yoshi (`pd.cut` kunlar bo‘yicha) va xavf darajasi (`pd.cut` to‘langan ulush bo‘yicha) — va ular bo‘yicha `pivot_table` tuzadi. Eng yirik qarzdorlar mijoz **identifikatori** bo‘yicha guruhlanadi (pastdagi “Diqqat”ga qarang).
11. `grafiklar_chizish()` 6-bobdagi panelni rivojlantiradi: yuqori chapda ikki yil **guruhlangan ustunlar** (har bir oy uchun ikki ustun `x - 0.2` va `x + 0.2` joylarda), pastki o‘ngda esa **to‘plangan ustunlar** (`bottom=` parametri bilan har bir xavf darajasi oldingisining ustiga qo‘yiladi). `plt.close(fig)` rasmni xotiradan bo‘shatadi.
12. `excel_yozish()` varaqlar lug‘atini qabul qiladi: kalit — varaq nomi, qiymat — `(jadval, indeks_yozilsinmi)` jufti. Formatlash barcha varaqlar uchun bitta siklda bajariladi: kichik kasr sonlar (foizlar, mlrd) bir xona kasr bilan, katta sonlar minglar ajratilgan holda yoziladi. “Xulosa” varag‘iga panel rasmi joylashtiriladi.
13. `chiroyli()` faqat ekranga chiqarish uchun jadval nusxasini tayyorlaydi: summalarni mln yoki mlrd so‘mga aylantiradi va yaxlitlaydi. Excel faylga esa asl, yaxlitlanmagan sonlar yoziladi (6-bobdagi tavsiya).
14. `main()` barcha qadamlarni ketma-ket bajaradi, natijalarni ekranga chiqaradi, grafik va Excel faylni saqlaydi hamda umumiy vaqtni o‘lchaydi.

**Diqqat:** dasturning birinchi variantida eng yirik qarzdorlar `groupby(["mijoz", "toifa"])` bilan, ya’ni mijoz **nomi** bo‘yicha guruhlangan edi. Natijada ro‘yxat boshida “Abdullayev Bekzod — 77 ta shartnoma, 291 mln so‘m qarz” paydo bo‘ldi. Tekshirib ko‘rilganda, bu bitta mijoz emas, bir xil ism-familiyali o‘nlab turli mijozlar ekani ma’lum bo‘ldi: sinov bazasida 16 ta familiya va 14 ta ism bor, mijozlar esa 10 ming. Haqiqiy hayotda ham adashlar uchraydi. Xato `mijoz_id` ni guruhlash kalitiga qo‘shish bilan tuzatildi. Xulosa: guruhlash va birlashtirish har doim **noyob identifikator** (11-mavzudagi birlamchi kalit) bo‘yicha bajariladi, nom esa faqat ko‘rsatish uchun qo‘shiladi. Natija g‘ayrioddiy ko‘rinsa (bitta jismoniy shaxsda 77 ta shartnoma), uni albatta tekshiring.

### 7.4. Natijalarni tahlil qilish

**1-amaliy holat. Ma’lumotlar sifati**

Yetti asosiy tekshiruvdan barchasi o‘tdi: bo‘sh qiymatlar, takroriy raqamlar, manfiy to‘lovlar, shartnomadan oldin kelgan to‘lovlar, ortiqcha to‘lovlar yo‘q, bekor qilingan shartnomalarga pul tushmagan. Bu raqamlarga tayanish mumkinligini bildiradi. Yagona ogohlantirish — 10 ming so‘mdan kichik 268 ta to‘lov (5-bob). Ularning umumiy summasi tushumga sezilarli ta’sir qilmaydi, lekin hisobotda qayd etilishi va buxgalteriyaga aniqlashtirish uchun berilishi kerak. Haqiqiy firmada bunday tekshiruvlar har oy bajarilsa, xatolar o‘z vaqtida aniqlanadi.

**2-amaliy holat. Asosiy ko‘rsatkichlar (iqtisodiyot)**

Birinchi qarashda natija ajoyib: tushum o‘tgan yilning shu davriga nisbatan 12,8 % ga o‘sgan. Biroq boshqa ko‘rsatkichlar bu bilan mos kelmaydi: yangi shartnomalar soni atigi 1 % ga, ularning qiymati esa 0,7 % ga o‘sgan, o‘rtacha va mediana shartnoma qiymati umuman o‘zgarmagan. Shartnomalar deyarli ko‘paymagan bo‘lsa, tushum qanday qilib 13 % ga o‘sdi? Javob dinamika jadvalida: o‘sishning deyarli hammasi yanvar (+97 %) va fevral (+13 %) oylariga to‘g‘ri keladi. 5-bobda aniqlanganidek, 2025-yil yanvar-fevrali bazaning birinchi oylari bo‘lib, ularda oldingi shartnomalar bo‘yicha to‘lovlar yo‘q edi. Mart–iyun oylarida esa yillik o‘zgarish 0–4 % atrofida.

Demak, ta’sischilarga “tushum 12,8 % o‘sdi” deb emas, “taqqoslanadigan oylarda (mart–iyun) tushum o‘tgan yil darajasida, o‘rtacha +2 %” deb hisobot berish to‘g‘ri. Bu misol 5-bobdagi ogohlantirishni amalda ko‘rsatadi: bitta jami ko‘rsatkichni boshqalar bilan solishtirmasdan e’lon qilish noto‘g‘ri qarorlarga olib keladi. Bekor qilingan shartnomalar ulushi esa barqaror (10 % atrofida).

**3-amaliy holat. Xizmatlar va advokatlar (menejment)**

Xizmatlar tuzilmasi 13-mavzudagi xulosani tasdiqlaydi: xizmatlarning har biri deyarli bir xil sondagi shartnomaga kiritilgan, lekin “Sudda vakillik” va “Soliq nizolari” birgalikda sotuvning 47 % ini beradi. “O‘rtacha chek” ustuni bir shartnomadagi xizmat qiymatini ko‘rsatadi: sud vakilligida 6 mln, hujjat tayyorlashda esa 0,6 mln so‘m.

Advokatlar bo‘yicha jadval nima uchun bitta ko‘rsatkich yetarli emasligini ko‘rsatadi. Qiymat bo‘yicha birinchi o‘rindagi advokatning yig‘ish darajasi 77 %, 24-o‘rindagi advokatniki esa 78,7 % — butun firma bo‘yicha eng yuqorisi. Uning yakunlash darajasi ham yuqori (62 %). Ya’ni u kamroq, lekin “toza” ishlaydi. Oxirgi o‘rindagi advokatda esa ikkala ko‘rsatkich ham past (73 % va 56 %): rahbar bu advokatning ishini batafsil o‘rganishi kerak. Rag‘batlantirish tizimini faqat shartnomalar hajmiga bog‘lash advokatlarni “ko‘p shartnoma tuzish, lekin pulni yig‘masdan qoldirish”ga undashi mumkin.

**4-amaliy holat. Mijozlar segmentlari (menejment va marketing)**

Mijozlarning eng yuqori to‘rtdan bir qismi (A segment) davr qiymatining qariyb yarmini (49,9 %) beradi, eng quyi chorak (D) esa atigi 6 % ini. A segmentdagi mijoz yarim yil ichida o‘rtacha 3 ta shartnoma tuzgan, D segmentdagi esa 1 ta. Barcha segmentlarda yuridik shaxslar ulushi 30 % atrofida: sinov bazasida mijoz toifasi qiymatga bog‘liq emas. Amaliy xulosa: A segmentdagi qariyb 2 ming mijoz uchun shaxsiy menejer, chegirmalar yoki abonent xizmat taklif qilish mumkin, chunki ularni yo‘qotish daromadga eng ko‘p ta’sir qiladi. Ayni paytda ular eng katta qarzni ham (10,9 mlrd) ushlab turibdi.

**5-amaliy holat. Qarzdorlik (yurisprudensiya va moliya)**

Faol shartnomalar bo‘yicha jami qarz 49,1 mlrd so‘m — bu yarim yillik tushumning uchdan ikki qismi. Uning 45 % i (21,9 mlrd) “yuqori xavf” toifasida: bu shartnomalar qiymatining chorak qismi ham to‘lanmagan. Eng muhim hujayra — “1 yildan ortiq” va “yuqori” xavf kesishmasi: 6,2 mlrd so‘m. Bu shartnomalar bir yildan ortiq vaqt oldin tuzilgan va deyarli to‘lanmagan. Yuridik bo‘lim ular bo‘yicha birinchi navbatda talabnoma yuborishi, kelishuvga erishilmasa, da’vo muddati o‘tib ketmasdan sudga murojaat qilishi kerak. “0–3 oy” ustunidagi qarzlar esa tabiiy: yangi shartnomalar bo‘yicha to‘lovlar hali kelishi kerak.

Eng yirik qarzdorlar ro‘yxati aniq harakat rejasini beradi: har bir qatorda mijoz, shartnomalar soni, qarz miqdori, to‘langan ulush va eng eski shartnoma necha kun oldin tuzilgani bor. Masalan, birinchi o‘rindagi mijoz qiymatning atigi 10 % ini to‘lagan, uning eng eski shartnomasi esa 300 kundan ortiq vaqt oldin tuzilgan.

**Diqqat:** ushbu bobdagi ma’lumotlar sun’iy ravishda yaratilgan. Ulardan chiqarilgan xulosalar tahlil usulini ko‘rsatish uchun berildi. Haqiqiy tahlilda ma’lumotlar manbai, to‘liqligi va to‘g‘riligi har doim alohida tekshiriladi, xulosalar esa soha mutaxassislari bilan muhokama qilinadi.

### 7.5. Mustaqil kompleks topshiriqlar

Quyidagi topshiriqlarning har birida 7.1–7.3-bo‘limlardagi bosqichlarni bajaring: talablarni vazifalarga ajrating, har bir vazifa uchun pandas vositalarini tanlang, ma’lumotlar sifatini tekshiruvchi funksiya yozing, tahlillarni natija qaytaruvchi funksiyalar sifatida tashkil qiling, kamida bitta grafiklar paneli va ko‘p varaqli Excel hisobot tayyorlang hamda natijalarni yozma ravishda talqin qiling.

**1-topshiriq. Bank filiali kredit portfeli (iqtisodiyot)**

13-mavzu 7-bobidagi 1-topshiriqda yaratilgan kreditlar bazasi asosida (yoki NumPy yordamida kamida 20 000 ta kreditdan iborat sun’iy jadval yarating) quyidagilarni tahlil qiling: oylik kredit berish hajmi va o‘tgan yilga nisbatan o‘sish; kredit turlari bo‘yicha portfel tuzilmasi; qarz oluvchilarni kredit summasi bo‘yicha `qcut` bilan segmentlash; muddati o‘tgan qarzlarni kechikish kunlari (`cut`: 1–30, 31–90, 90+) va kredit turi bo‘yicha yig‘ma jadvalda ko‘rsatish; chetga chiquvchi kredit summalarini IQR qoidasi bilan aniqlash.

**2-topshiriq. Do‘konlar tarmog‘i savdosi (menejment)**

Kamida 3 ta filial, 30 ta mahsulot va bir yillik kunlik savdodan iborat sun’iy ma’lumotlar yarating (dam olish kunlari savdo yuqoriroq bo‘lsin). Tahlil qiling: filiallar bo‘yicha oylik savdo va 7 kunlik sirpanuvchi o‘rtacha; hafta kunlari bo‘yicha mavsumiylik; har bir filialda eng ko‘p sotilgan 5 mahsulot; mahsulotlarning ABC tahlili (savdoning 80 % ini beradigan mahsulotlar — A); narx va sotilgan miqdor orasidagi korrelyatsiya.

**3-topshiriq. Sud ishlari statistikasi (yurisprudensiya)**

Sud ishlari reyestri (ish turi, sudya, kelib tushgan va hal qilingan sana, natija) asosida: ish turlari bo‘yicha ko‘rib chiqish muddatining o‘rtachasi va medianasi (nega ular farq qiladi?); sudyalar bo‘yicha ko‘rib chiqish muddatining “quti” grafigi; qonunda belgilangan muddatdan oshgan ishlar ulushi; oylar bo‘yicha kelib tushgan va hal qilingan ishlar dinamikasi va “qoldiq” (hal qilinmagan ishlar soni) ning `cumsum()` orqali o‘zgarishi.

**4-topshiriq. Kadrlar tahlili (menejment)**

Xodimlar jadvali (bo‘lim, lavozim, ishga kirgan sana, ish haqi, jinsi, yoshi) uchun: bo‘limlar bo‘yicha ish haqining o‘rtachasi, medianasi va variatsiya koeffitsienti; ish staji (`cut`: 1 yilgacha, 1–3, 3–5, 5+) va ish haqi orasidagi bog‘liqlik; bo‘lim va jins bo‘yicha o‘rtacha ish haqi yig‘ma jadvali; bo‘lim o‘rtachasidan 30 % dan ortiq farq qiladigan ish haqlarini `transform()` yordamida aniqlash.

**5-topshiriq. Loyihani kengaytirish: qo‘shimcha tahlillar**

`hisobot.py` dasturiga quyidagilarni qo‘shing: a) `tolovlar_usullari()` — to‘lov usullari bo‘yicha oylik tushum va naqd to‘lovlar ulushining dinamikasi; b) advokatlar jadvaliga “o‘rtacha shartnoma qiymati” va “bekor qilingan shartnomalar ulushi” ustunlari; c) “Xulosa” varag‘iga taqqoslanadigan oylar (mart–iyun) bo‘yicha alohida “tushum o‘zgarishi” ko‘rsatkichi; d) `MAYDA_TOLOV` dan kichik to‘lovlar ro‘yxatini alohida “Aniqlashtirish” varag‘iga yozish.

**6-topshiriq. Loyihani kengaytirish: parametrli hisobot**

Dasturni shunday o‘zgartiringki, hisobot davri buyruqlar satridan berilsin: `python hisobot.py 2025-07-01 2025-12-31` (`sys.argv` dan foydalaning, 9-mavzu). Noto‘g‘ri sana kiritilganda tushunarli xabar chiqsin (`try-except`). Fayl nomlari davrga qarab hosil bo‘lsin (`hisobot_2025-07_2025-12.xlsx`). Dasturni ikki yarim yillik uchun ishga tushirib, natijalarni solishtiring.

### 7.6. Yakuniy nazorat savollari

1. Ma’lumotlar tahlili qanday bosqichlardan iborat? Kutubxona nima va ma’lumotlar tahlilida qaysi kutubxonalar ishlatiladi? NumPy massivi va vektorli hisob-kitobning afzalligi nimada?
2. pandas’dagi `Series` va `DataFrame` qanday tuzilmalar? Ma’lumotlar qanday manbalardan yuklanadi? `loc` va `iloc` qanday farqlanadi?
3. “Iflos” ma’lumotlarda qanday muammolar uchraydi va ular qanday tozalanadi? Bo‘sh qiymatlar va `errors="coerce"` bilan ishlashda qanday xavflar bor?
4. `groupby()`, `pivot_table()` va `merge()` qanday vazifalarni bajaradi? Ularning SQL’dagi o‘xshashlari qaysilar? Hisobning qaysi qismini SQL’da, qaysi qismini pandas’da bajarish ma’qul?
5. O‘rtacha, mediana, standart chetlanish, kvantillar va korrelyatsiya nimani ko‘rsatadi? Chetga chiquvchi qiymatlar qanday aniqlanadi? Vaqt qatorlarini tahlil qilishda qanday xatolarga yo‘l qo‘yish mumkin?
6. Grafik turi qanday tanlanadi? Chalg‘ituvchi grafiklarning qanday belgilari bor? Tahlil natijalari rahbariyatga qanday shaklda va qanday ehtiyot choralari bilan taqdim etiladi?

### Bob bo‘yicha xulosa

Ushbu bobda yuridik firma ta’sischilari uchun yarim yillik tahliliy hisobot dasturi buyurtmachining og‘zaki talabidan boshlab to‘liq ishlaydigan holatgacha yaratildi. Ma’lumotlar bazadan bir marta yuklandi va avvalo ularning sifati sakkizta tekshiruv bilan nazorat qilindi. So‘ng har bir talab alohida tahlil funksiyasiga aylantirildi: asosiy ko‘rsatkichlar va o‘tgan yil bilan solishtirish uchun sana oraliqlari va statistik ko‘rsatkichlar, dinamika uchun `resample`, `shift` va `pct_change`, xizmatlar va advokatlar uchun `merge`, nomlangan agregatsiya va `rank`, mijozlar uchun `qcut` segmentatsiyasi, qarzlar uchun `cut` va yig‘ma jadval. Natijalar grafiklar paneli va sakkiz varaqli formatlangan Excel hisobotda taqdim etildi.

Loyiha tahlilchi ishining ikki muhim tomonini ham ko‘rsatdi. Birinchidan, dasturning xatosiz ishlashi natijaning to‘g‘riligini kafolatlamaydi: mijozlarni nom bo‘yicha guruhlash xatosi g‘ayrioddiy natijaga qarab, 3-bobdagi sana xatosi esa natijani qo‘lda tekshirib topildi. Ikkinchidan, to‘g‘ri hisoblangan raqam ham noto‘g‘ri talqin qilinishi mumkin: 12,8 % lik tushum “o‘sishi” to‘liq bo‘lmagan davr bilan solishtirish natijasi bo‘lib chiqdi. Shu tariqa 9-mavzudagi modullar, 10-mavzudagi fayllar, 11–13-mavzulardagi relyatsion baza va SQL hamda ushbu mavzudagi NumPy, pandas, matplotlib va openpyxl kutubxonalari yagona tahliliy vazifada birlashtirildi.

Qo‘llanma yakunida talaba Python kutubxonalarini o‘rnatish va ulardan foydalanishni, ma’lumotlarni turli manbalardan yuklab, tozalashni, ularni filtrlash, guruhlash, birlashtirish va yig‘ma jadvallarga aylantirishni, tavsifiy statistika, segmentatsiya, chetga chiquvchi qiymatlar, korrelyatsiya va vaqt qatorlari tahlilini bajarishni, natijalarni grafiklar va Excel hisobotlar ko‘rinishida taqdim etishni hamda tahlil natijalarini tanqidiy baholashni bilishi kerak. Keyingi, 15-mavzuda sun’iy intellekt vositalari yordamida dastur kodini yozish, tekshirish va optimallashtirish o‘rganiladi. Ushbu mavzuda ko‘rilgan xatolar — sana formatini noto‘g‘ri tanish, nom bo‘yicha guruhlash, to‘liq bo‘lmagan davr bilan solishtirish — sun’iy intellekt taklif qilgan kodni ham albatta tekshirish kerakligini ko‘rsatadi.
