---
title: "Modul va paketlar bilan ishlash"
subtitle: "Istisnolarni qayta ishlash"
course: "dasturlash-asoslari"
kind: "mavzu"
number: 9
slug: "9-mavzu"
notionId: "40fbf1d8-d31f-814d-a75e-c0899acad7a4"
updated: "2026-11-20T05:16:00.000Z"
---

### Mundarija

1. Modul va paketlar haqida umumiy tushuncha — modul va paket farqi, modullashtirish tamoyillari (yagona mas’uliyat, cohesion, low coupling), afzalliklari va loyiha katalog tuzilishi.
2. Python modullari bilan ishlash — `import`, `from ... import`, `as`, standart kutubxona (`math`, `random`, `datetime`, `os`), `__name__` va `__main__`, modullar orasida ma’lumot almashish.
3. Paketlar va tashqi kutubxonalar bilan ishlash — paket yaratish, `__init__.py`, ichki va tashqi paketlar, `pip`, `venv`, `requirements.txt` va versiyalar mosligi.
4. Istisnolar va xatoliklar nazariyasi — sintaktik, bajarilish vaqtidagi va mantiqiy xatolar, asosiy istisno turlari, iyerarxiya (`BaseException`, `Exception`) va traceback tahlili.
5. Istisnolarni qayta ishlash mexanizmlari — `try-except`, bir nechta `except`, `else`, `finally`, `as` orqali istisno obyekti, `raise` va keng tarqalgan xatolar.
6. Yakuniy amaliy mashg‘ulot — ko‘p modulli dastur, tashqi kutubxona (`requests`), kiritilgan ma’lumotni tekshirish, `try-except-else-finally`, talabalar ballari loyihasi va baholash mezonlari.

---

## 1-bob. Modul va paketlar haqida umumiy tushuncha

### Bobning maqsadi

Ushbu bobda Python dasturlash tilida modul va paket tushunchalari, ularning vazifalari hamda dasturiy ta’minotni modullashtirish tamoyillari o‘rganiladi. Bob yakunida talaba modul va paketning farqini tushuntira olishi, modulli yondashuvning afzalliklarini asoslay olishi va Python loyihasining sodda katalog tuzilishini izohlashi kerak.

### 1.1. Modul tushunchasi va uning vazifasi

Dastur hajmi va murakkabligi ortib borgani sari barcha buyruqlarni bitta faylda yozish noqulaylashadi. Bunday yondashuv kodni o‘qish, xatolarni topish, takroriy qismlarni qayta ishlatish va jamoa bo‘lib ishlashni qiyinlashtiradi. Ushbu muammoni hal qilish usullaridan biri — dastur kodini mantiqiy qismlarga ajratishdir.

**Modul** — Python tilida odatda alohida `.py` fayl ko‘rinishida saqlanadigan, o‘zgaruvchilar, funksiyalar, sinflar va bajariladigan buyruqlarni o‘z ichiga olishi mumkin bo‘lgan dasturiy birlikdir. Modul kodni mantiqiy guruhlash va boshqa fayllardan qayta foydalanish imkonini beradi.

Masalan, matematik amallarni bajaruvchi funksiyalarni `matematika.py` faylida, foydalanuvchi ma’lumotlarini tekshiruvchi funksiyalarni esa `tekshiruv.py` faylida saqlash mumkin. Asosiy dastur zarur funksiyalarni ushbu modullardan import qiladi.

**1-misol. Modul faylini yaratish**

Loyiha katalogida quyidagi ikki faylni yarataylik:

```text
loyiha/
├── matematika.py
└── main.py
```

`matematika.py` faylining mazmuni:

```python
def qoshish(a, b):
    return a + b

def ayirish(a, b):
    return a - b
```

`main.py` faylining mazmuni:

```python
import matematika

natija = matematika.qoshish(12, 8)
print("Yig‘indi:", natija)

farq = matematika.ayirish(12, 8)
print("Ayirma:", farq)
```

Natija:

```text
Yig‘indi: 20
Ayirma: 4
```

Bu misolda `matematika.py` mustaqil modul hisoblanadi. `main.py` faylida `import matematika` buyrug‘i orqali modul yuklanadi va undagi funksiyalar `modul_nomi.funksya_nomi()` shaklida chaqiriladi.

Modul faqat funksiyalardan iborat bo‘lishi shart emas. Unda doimiy qiymatlar, sinflar va boshqa obyektlar ham e’lon qilinishi mumkin.

**2-misol. Modul tarkibida o‘zgarmas qiymat va funksiya**

`konstantalar.py`:

```python
PI = 3.141592653589793

def aylana_yuzi(radius):
    return PI * radius ** 2
```

Asosiy fayl:

```python
import konstantalar

r = 5
yuza = konstantalar.aylana_yuzi(r)

print("Aylana yuzi:", yuza)
```

Natija:

```text
Aylana yuzi: 78.53981633974483
```

Demak, modul dastur kodining muayyan vazifaga tegishli qismini alohida saqlash, uni boshqa dastur qismlarida ishlatish va kodni tartibli tashkil etish uchun xizmat qiladi.

### 1.2. Paket tushunchasi va modullardan farqi

Dastur kengaygan sari modullar soni ko‘payadi. Ularni bitta katalogda saqlash ham tartibni ta’minlash uchun yetarli bo‘lmasligi mumkin. Shu sababli o‘zaro bog‘liq modullarni umumiy kataloglar asosida guruhlash qo‘llaniladi.

**Paket** — Python’da modullarni va boshqa paketlarni mantiqiy guruhlash uchun ishlatiladigan katalog tuzilmasidir. Oddiy paket odatda katalog ichida joylashadi va unda `__init__.py` fayli bo‘lishi mumkin. Zamonaviy Python versiyalarida namespace package deb ataladigan paketlar `__init__.py` faylisiz ham tashkil etilishi mumkin.

Masalan, elektron savdo tizimida mahsulotlar, buyurtmalar va to‘lovlarga oid modullarni alohida paketlarga ajratish mumkin:

```text
savdo_tizimi/
├── main.py
├── mahsulotlar/
│   ├── __init__.py
│   ├── katalog.py
│   └── ombor.py
├── buyurtmalar/
│   ├── __init__.py
│   └── boshqaruv.py
└── tolovlar/
    ├── __init__.py
    └── hisob.py
```

Ushbu tuzilmada `mahsulotlar`, `buyurtmalar` va `tolovlar` kataloglari paketlar sifatida tashkil etilgan. Ularning ichidagi `katalog.py`, `ombor.py`, `boshqaruv.py` va `hisob.py` fayllari modullardir.

**Modul va paketning asosiy farqlari:**

| Mezoni            | Modul                                    | Paket                                      |
| ----------------- | ---------------------------------------- | ------------------------------------------ |
| Asosiy ko‘rinishi | Odatda bitta `.py` fayl                  | Kataloglar tuzilmasi                       |
| Vazifasi          | Kodning muayyan qismini saqlash          | Modullarni guruhlash                       |
| Tarkibi           | Funksiya, sinf, o‘zgaruvchi va buyruqlar | Modullar va ichki paketlar                 |
| Foydalanish       | Modul import qilinadi                    | Paket yoki uning modullari import qilinadi |

**3-misol. Paket ichidagi moduldan foydalanish**

Yuqoridagi `savdo_tizimi` loyihasida `mahsulotlar/katalog.py` fayli quyidagicha bo‘lsin:

```python
def mahsulot_narxi(narx, soni):
    return narx * soni
```

Loyihaning `main.py` faylida undan foydalanish:

```python
from mahsulotlar import katalog

jami = katalog.mahsulot_narxi(15000, 3)
print("Jami qiymat:", jami, "so‘m")
```

Natija:

```text
Jami qiymat: 45000 so‘m
```

Bu misolda `mahsulotlar` — paket, `katalog` esa uning tarkibidagi modul hisoblanadi.

### 1.3. Dasturiy ta’minotda modullashtirish tamoyili

**Modullashtirish** — dasturiy ta’minotni vazifalari va mas’uliyatlari bo‘yicha mustaqil yoki nisbatan mustaqil qismlarga ajratish jarayonidir. Har bir modul ma’lum bir vazifani bajaradi va boshqa qismlar bilan aniq belgilangan interfeys orqali hamkorlik qiladi.

Masalan, talabalar ma’lumotlarini boshqaruvchi dastur quyidagi qismlarga ajratilishi mumkin:

- `talaba.py` — talaba obyektlari va ular haqidagi ma’lumotlar;
- `baholash.py` — ballarni hisoblash va baholash;
- `hisobot.py` — natijalarni ekranga yoki faylga chiqarish;
- `main.py` — dastur ishini tashkil etish.

Bunday ajratish har bir modulning vazifasini aniq belgilaydi. Masalan, baholash qoidasi o‘zgarsa, odatda faqat `baholash.py` modulini tahrirlash talab qilinadi.

Modullashtirishda quyidagi tamoyillarga rioya qilish maqsadga muvofiq:

1. **Yagona mas’uliyat.** Har bir modul imkon qadar bitta asosiy vazifa yoki yaqin vazifalar guruhiga javob berishi kerak.
2. **Yuqori bog‘liqlik (cohesion).** Modul ichidagi elementlar bir-biri bilan mazmunan bog‘liq bo‘lishi lozim.
3. **Past o‘zaro qaramlik (low coupling).** Modullar bir-birining ichki amalga oshirilishiga ortiqcha bog‘lanib qolmasligi kerak.
4. **Aniq interfeys.** Modul tashqi foydalanish uchun qaysi funksiyalar yoki sinflarni taqdim etishi tushunarli bo‘lishi zarur.
5. **Takroriy kodni kamaytirish.** Bir xil vazifani bajaruvchi kodni ko‘p joyda takrorlash o‘rniga umumiy modulga joylashtirish kerak.

Modullashtirish dastur kodini shunchaki ko‘p fayllarga bo‘lish degani emas. Ajratish mantiqiy va vazifaga asoslangan bo‘lishi kerak. Aks holda juda ko‘p mayda, bir-biriga ortiqcha bog‘langan modullar loyihani yanada murakkablashtirishi mumkin.

### 1.4. Modulli dasturlashning afzalliklari

Modulli dasturlash yirik va kichik loyihalarda bir qator amaliy afzalliklarni beradi.

**1. Kodni qayta ishlatish.** Bir marta yozilgan modul funksiyalaridan boshqa dasturlarda ham foydalanish mumkin. Bu bir xil kodni qayta yozish zaruratini kamaytiradi.

**2. O‘qish va tushunish qulayligi.** Har bir modulning vazifasi aniq bo‘lsa, dasturchi butun loyihani birdan o‘rganmasdan, kerakli qismni alohida tahlil qilishi mumkin.

**3. Xatolarni aniqlash va tuzatish.** Muammo qaysi vazifaga tegishli ekanligi aniqlanganda, tekshiruvni tegishli moduldan boshlash mumkin. Bu xatoni izlash jarayonini soddalashtiradi.

**4. Jamoaviy ishlab chiqish.** Dasturchilar turli modullar ustida parallel ishlashi mumkin. Bunda modullar o‘rtasidagi interfeyslar oldindan kelishib olinishi muhim.

**5. Sinovdan o‘tkazish qulayligi.** Har bir modulning funksiyalarini alohida test qilish mumkin. Bu xatolarni erta aniqlashga yordam beradi.

**6. Kengaytirish va xizmat ko‘rsatish.** Yangi imkoniyat qo‘shishda yoki mavjud qoidalarni o‘zgartirishda butun dasturni qayta yozish talab qilinmaydi; tegishli modulni o‘zgartirish ko‘pincha yetarli bo‘ladi.

Shu bilan birga, modulli tuzilma o‘z-o‘zidan sifatli dastur kafolati emas. Modullar orasidagi bog‘liqliklar noto‘g‘ri tashkil etilsa, import sikllari paydo bo‘lsa yoki umumiy holat (global state) nazoratsiz ishlatilsa, loyihani tushunish va sinash qiyinlashadi. Shuning uchun modullar chegarasini vazifalar va ma’lumotlar oqimiga qarab belgilash lozim.

### 1.5. Python modullari va paketlarining tuzilishi

Python dasturida modullar va paketlar fayl tizimidagi kataloglar orqali tashkil etiladi. Python import mexanizmi modul yoki paketni qidirishda belgilangan qidiruv yo‘llaridan foydalanadi. Amaliyotda loyiha ildiz katalogi, o‘rnatilgan paketlar va Python standart kutubxonasi muhim manbalar hisoblanadi.

Quyida o‘quv loyihasi uchun namunaviy tuzilma keltirilgan:

```text
universitet_dasturi/
├── main.py
├── talabalar/
│   ├── __init__.py
│   ├── model.py
│   └── royxat.py
├── baholash/
│   ├── __init__.py
│   └── hisoblash.py
└── umumiy/
    ├── __init__.py
    └── yordamchi.py
```

Ushbu loyihada:

- `main.py` — dasturning asosiy ishga tushirish fayli;
- `talabalar` — talabalar bilan bog‘liq modullarni saqlovchi paket;
- `baholash` — baholarni hisoblashga oid paket;
- `umumiy` — bir nechta modulda ishlatiladigan yordamchi funksiyalar paketi;
- `__init__.py` — oddiy paketni belgilash va paket import qilinayotganda bajariladigan boshlang‘ich kodni joylashtirish uchun ishlatilishi mumkin bo‘lgan fayl.

Python 3.3 va undan keyingi versiyalarda namespace package mexanizmi mavjudligi sababli barcha paketlarda `__init__.py` bo‘lishi shart emas. Biroq o‘quv loyihalarida va ko‘plab amaliy loyihalarda oddiy paket tuzilmasini aniq ko‘rsatish uchun ushbu fayl hanuz keng qo‘llaniladi.

**Modul va paketlarni nomlash qoidalari:**

- Modul va paket nomlari odatda kichik harflarda yoziladi.
- So‘zlar orasida bo‘sh joy ishlatilmaydi; zarur bo‘lsa, pastki chiziqdan foydalaniladi.
- Python kalit so‘zlari modul yoki paket nomi sifatida tanlanmaydi.
- Standart kutubxona yoki o‘rnatilgan boshqa paket nomlari bilan to‘qnashadigan nomlardan qochish kerak. Masalan, o‘z faylingizni `random.py` deb nomlash standart `random` modulini import qilishga xalaqit berishi mumkin.

**Muhim eslatma.** Import yo‘llari loyiha qanday ishga tushirilgani va Python’ning modul qidiruv yo‘llariga bog‘liq. Shu sababli murakkab loyihalarda faylni tasodifiy katalogdan ishga tushirish o‘rniga, loyihani paket sifatida to‘g‘ri tashkil etish va kerak bo‘lsa `python -m paket.modul` usulidan foydalanish tavsiya etiladi. Bu masala keyingi boblarda batafsil ko‘rib chiqiladi.

### Bob bo‘yicha xulosa

Modul — Python kodini alohida faylda mantiqiy tashkil etish vositasi, paket esa o‘zaro bog‘liq modullarni kataloglar orqali guruhlash mexanizmidir. Modullashtirish dasturiy ta’minotni tushunarli, qayta foydalanish mumkin bo‘lgan, sinash va kengaytirish qulay qismlarga ajratishga yordam beradi. Bunda modullar vazifalari aniq belgilanishi, o‘zaro bog‘liqliklar esa imkon qadar kamaytirilishi lozim.

### O‘z-o‘zini tekshirish savollari

1. Python’da modul deb nimaga aytiladi?
2. Paketning moduldan asosiy farqi nimada?
3. Modullashtirish nima va u qanday muammoni hal qiladi?
4. Yagona mas’uliyat tamoyilining mazmunini tushuntiring.
5. Modullar orasidagi past o‘zaro qaramlik nima uchun muhim?
6. `__init__.py` fayli qanday vazifalarni bajarishi mumkin?

### Amaliy topshiriqlar

**1-topshiriq.** `salomlashuv.py` nomli modul yarating. Unda foydalanuvchi ismini parametr sifatida qabul qilib, salomlashuv matnini qaytaradigan `salom_ber(ism)` funksiyasini yozing. Funksiyani boshqa fayldan import qilib chaqiring.

**2-topshiriq.** `hisob.py` modulida to‘rt arifmetik amalni bajaruvchi funksiyalarni yarating. Asosiy faylda modulni import qilib, funksiyalarni turli qiymatlar bilan sinab ko‘ring.

**3-topshiriq.** `kutubxona` nomli paket yarating. Uning ichida `kitoblar.py` modulini tashkil eting va kamida uchta kitob nomini saqlash hamda ularni ekranga chiqarish funksiyalarini yozing.

**4-topshiriq.** Talabalar bilan ishlash uchun kamida uchta moduldan iborat loyiha katalogini loyihalashtiring. Har bir modulning vazifasini yozma ravishda izohlang.

**5-topshiriq.** Bitta katta dastur faylida joylashgan funksiyalarni vazifalariga qarab kamida uchta modulga ajrating. Qaysi kodlar qaysi modulga ko‘chirilganini va nima sababdan shunday ajratilganini tushuntiring.

---

## 2-bob. Python modullari bilan ishlash

### Bobning maqsadi

Ushbu bobda Python modullarini yaratish, ularni dasturga ulash va modul tarkibidagi obyektlardan foydalanish usullari o‘rganiladi. Shuningdek, standart kutubxona modullari, `__name__` va `__main__` o‘zgaruvchilarining vazifasi hamda modullar o‘rtasida ma’lumot almashish tamoyillari ko‘rib chiqiladi.

Bob yakunida talaba mustaqil modul yarata olishi, uni boshqa faylda import qilishi, import shakllarining farqini tushuntirishi va bir nechta moduldan tashkil topgan sodda Python dasturini tuza olishi kerak.

### 2.1. Modul yaratish va undan foydalanish

Python’da modul yaratish uchun odatda `.py` kengaytmali fayl hosil qilinadi. Fayl ichida funksiyalar, sinflar, o‘zgaruvchilar va boshqa Python buyruqlari joylashtirilishi mumkin. Moduldan foydalanish uchun uni boshqa Python faylida import qilish kerak.

Modul yaratish jarayonining asosiy bosqichlari:

1. Loyiha uchun katalog yarating.
2. Modul vazifasiga mos nom bilan `.py` fayl yarating.
3. Kerakli funksiyalar, sinflar yoki qiymatlarni modul ichida yozing.
4. Moduldan foydalanadigan asosiy faylni yarating.
5. Asosiy faylda modulni import qilib, uning obyektlarini chaqiring.

**1-misol. Sodda modul yaratish**

Loyiha tuzilishi:

```text
birinchi_loyiha/
├── salomlashuv.py
└── main.py
```

`salomlashuv.py` fayli:

```python
def salom_ber(ism):
    return f"Assalomu alaykum, {ism}!"

def xayrlash(ism):
    return f"Xayr, {ism}!"
```

`main.py` fayli:

```python
import salomlashuv

xabar = salomlashuv.salom_ber("Aziza")
print(xabar)

print(salomlashuv.xayrlash("Aziza"))
```

Natija:

```text
Assalomu alaykum, Aziza!
Xayr, Aziza!
```

Bu misolda `salomlashuv` modulining nomi orqali uning ichidagi funksiyalarga murojaat qilinmoqda. `import salomlashuv` buyrug‘i modulni import qiladi, funksiyalar esa `salomlashuv.salom_ber()` va `salomlashuv.xayrlash()` ko‘rinishida chaqiriladi.

Python modulni import qilganda, u birinchi marta yuklanayotgan bo‘lsa, modulning yuqori darajadagi buyruqlari bajariladi. Shu sababli modul ichida foydalanuvchi bilan muloqot qilish yoki keraksiz amallarni darhol bajarishdan qochish kerak. Odatda modulda qayta foydalaniladigan ta’riflar — funksiyalar, sinflar va konstantalar saqlanadi.

### 2.2. `import` operatori

`import` operatori modulni dasturga ulash uchun ishlatiladi. Modul import qilingach, uning nomi orqali modul tarkibidagi funksiyalar, sinflar va o‘zgaruvchilarga murojaat qilish mumkin.

Umumiy yozilish shakli:

```python
import modul_nomi
```

Bir nechta modulni import qilish mumkin:

```python
import math
import random
import datetime
```

Amaliyotda har bir modulni alohida qatorda yozish kodni o‘qishni osonlashtiradi.

**2-misol.** **`math`** **modulidan foydalanish**

```python
import math

son = 25

print("Kvadrat ildiz:", math.sqrt(son))
print("Sonning faktoriali:", math.factorial(5))
print("Pi qiymati:", math.pi)
```

Natija:

```text
Kvadrat ildiz: 5.0
Sonning faktoriali: 120
Pi qiymati: 3.141592653589793
```

Bu yerda `sqrt()` sonning kvadrat ildizini, `factorial()` faktorialni hisoblaydi, `pi` esa modulda aniqlangan matematik konstantadir.

**3-misol. Bir nechta moduldan foydalanish**

```python
import math
import random

burchak =  math.radians(60)
print("Sinus:", math.sin(burchak))

tasodifiy_son = random.randint(1, 10)
print("Tasodifiy son:", tasodifiy_son)
```

Natijada sinus qiymati taxminan `0.8660254037844386` bo‘ladi. Tasodifiy son esa 1 dan 10 gacha bo‘lgan butun sonlardan biri bo‘ladi. `random.randint(a, b)` funksiyasida ikkala chegara ham natijaga kiradi.

### 2.3. `from ... import` konstruksiyasi

Ba’zan modulning barcha nomi bilan murojaat qilish o‘rniga, undan faqat kerakli funksiya yoki qiymatni import qilish qulay bo‘ladi. Buning uchun `from ... import` konstruksiyasi ishlatiladi.

Umumiy shakli:

```python
from modul_nomi import obyekt_nomi
```

**4-misol. Moduldan bitta funksiyani import qilish**

```python
from math import sqrt

son = 81
natija = sqrt(son)

print("Kvadrat ildiz:", natija)
```

Natija:

```text
Kvadrat ildiz: 9.0
```

Bu holatda funksiya bevosita `sqrt()` nomi bilan chaqiriladi. `math.sqrt()` shaklida yozish talab qilinmaydi.

Bir nechta obyektni bitta konstruksiya orqali import qilish ham mumkin:

```python
from math import sqrt, pi, pow

print(sqrt(49))
print(pi)
print(pow(2, 3))
```

Barcha nomlarni `from modul import *` shaklida import qilish imkoniyati mavjud, biroq katta loyihalarda bu usul tavsiya etilmaydi. Sababi, qaysi nom qaysi moduldan kelgani noaniq bo‘lib qolishi va nomlar to‘qnashuvi yuzaga kelishi mumkin.

**5-misol. Nomlar to‘qnashuvi xavfi**

```python
from math import *

print(sqrt(64))
```

Kod ishlashi mumkin, lekin moduldan aynan qaysi nomlar import qilingani kodning o‘zidan darhol bilinmaydi. Shu sababli aniq obyektlarni import qilish yoki modul nomi orqali murojaat qilish ma’qul.

### 2.4. `as` yordamida modulga taxallus berish

Modul nomi uzun bo‘lsa yoki kodda qisqa nomdan foydalanish qulay bo‘lsa, `as` kalit so‘zi orqali taxallus (alias) beriladi.

Umumiy shakli:

```python
import modul_nomi as taxallus
```

**6-misol. Modulga taxallus berish**

```python
import math as m

print(m.sqrt(144))
print(m.pi)
```

Natija:

```text
12.0
3.141592653589793
```

Funksiyani import qilishda ham taxallus berish mumkin:

```python
from datetime import datetime as dt

hozir = dt.now()
print(hozir)
```

Natijada joriy sana va vaqt chiqariladi. Aniq ko‘rinish operatsion tizim va ishga tushirilgan vaqtdagi soatga bog‘liq.

Taxallus nomi qisqa va mazmunli bo‘lishi kerak. Juda noaniq taxalluslar kodni o‘qishni qiyinlashtiradi.

### 2.5. Standart kutubxona modullari

Python o‘rnatilishi bilan birga ko‘plab tayyor modullar va paketlar taqdim etiladi. Ular **standart kutubxona** deb ataladi. Standart kutubxona fayllar, sana-vaqt, matematik hisoblashlar, tasodifiy qiymatlar, operatsion tizim bilan ishlash va boshqa ko‘plab vazifalarni bajarishga yordam beradi.

Quyida keng qo‘llaniladigan ayrim modullar ko‘rib chiqiladi.

#### 2.5.1. `math` moduli

`math` moduli matematik funksiyalar va konstantalarni taqdim etadi.

Ko‘p ishlatiladigan elementlar:

| Element             | Vazifasi                                                    |
| ------------------- | ----------------------------------------------------------- |
| `math.sqrt(x)`      | x sonining kvadrat ildizini hisoblaydi                      |
| `math.pow(x, y)`    | x ning y-darajasini hisoblaydi va float qaytaradi           |
| `math.factorial(n)` | n sonining faktorialini hisoblaydi                          |
| `math.ceil(x)`      | x ni yuqoriga qarab eng yaqin butun songa yaxlitlaydi       |
| `math.floor(x)`     | x ni pastga qarab eng yaqin butun songa yaxlitlaydi         |
| `math.pi`           | π konstantasi                                               |
| `math.sin(x)`       | x burchak sinusini hisoblaydi; burchak radianlarda beriladi |

**7-misol. Matematik funksiyalar**

```python
import math

x = 7.6

print("Yuqoriga yaxlitlash:", math.ceil(x))
print("Pastga yaxlitlash:", math.floor(x))
print("Faktorial:", math.factorial(5))
print("Daraja:", math.pow(2, 4))
```

Natija:

```text
Yuqoriga yaxlitlash: 8
Pastga yaxlitlash: 7
Faktorial: 120
Daraja: 16.0
```

Eslatma: `math.factorial()` manfiy bo‘lmagan butun sonlar uchun qo‘llanadi. Noto‘g‘ri turdagi yoki ruxsat etilmagan qiymat berilsa, istisno yuzaga kelishi mumkin. Istisnolarni qayta ishlash keyingi boblarda batafsil o‘rganiladi.

#### 2.5.2. `random` moduli

`random` moduli psevdotasodifiy qiymatlar hosil qilish uchun ishlatiladi. U test ma’lumotlari yaratish, o‘yinlar va simulyatsiyalar kabi vazifalarda foydali.

| Funksiya                        | Vazifasi                                                       |
| ------------------------------- | -------------------------------------------------------------- |
| `random.random()`               | 0.0 dan katta yoki teng, 1.0 dan kichik float qiymat qaytaradi |
| `random.randint(a, b)`          | a va b chegaralarini ham qamrab olgan butun son qaytaradi      |
| `random.randrange(start, stop)` | Berilgan oraliqdan butun son tanlaydi; stop kirmaydi           |
| `random.choice(seq)`            | Ketma-ketlikdan bitta element tanlaydi                         |
| `random.shuffle(seq)`           | O‘zgaruvchan ketma-ketlik elementlarini joyida aralashtiradi   |

**8-misol. Tasodifiy son va element tanlash**

```python
import random

son = random.randint(1, 100)
ranglar = ["qizil", "yashil", "ko‘k"]
rang = random.choice(ranglar)

print("Tasodifiy son:", son)
print("Tanlangan rang:", rang)
```

Natija har bir ishga tushirishda o‘zgarishi mumkin. Shuning uchun natijani oldindan aniq aytib bo‘lmaydi.

Ilmiy tajriba yoki testlarda natijani takrorlash kerak bo‘lsa, `random.seed()` orqali boshlang‘ich qiymat belgilanishi mumkin. Biroq `random` moduli kriptografik xavfsizlik talab qilinadigan parol yoki maxfiy tokenlarni yaratish uchun mo‘ljallanmagan; bunday vazifalarda `secrets` modulidan foydalaniladi.

#### 2.5.3. `datetime` moduli

`datetime` moduli sana va vaqt qiymatlari bilan ishlash imkonini beradi. U sana, vaqt, sana-vaqt va vaqt oralig‘ini ifodalovchi obyektlarni taqdim etadi.

**9-misol. Joriy sana va vaqtni olish**

```python
from datetime import datetime, date

hozir = datetime.now()
bugun = date.today()

print("Joriy sana va vaqt:", hozir)
print("Bugungi sana:", bugun)
print("Yil:", bugun.year)
print("Oy:", bugun.month)
print("Kun:", bugun.day)
```

Natijadagi sana va vaqt dasturni ishga tushirgan qurilmaning mahalliy vaqt sozlamalariga bog‘liq.

Sana va vaqtni kerakli formatda chiqarish uchun `strftime()` metodidan foydalanish mumkin:

```python
from datetime import datetime

hozir = datetime.now()
formatlangan = hozir.strftime("%d.%m.%Y %H:%M")

print(formatlangan)
```

Masalan, natija `05.11.2026 14:30` ko‘rinishida bo‘lishi mumkin. Bu faqat format namunasi; haqiqiy qiymat ishga tushirish vaqtiga bog‘liq.

#### 2.5.4. `os` moduli

`os` moduli operatsion tizim bilan bog‘liq ayrim amallarni bajarish, katalog va fayl yo‘llari bilan ishlash, muhit o‘zgaruvchilarini o‘qish kabi imkoniyatlarni beradi.

| Funksiya yoki atribut | Vazifasi                                                |
| --------------------- | ------------------------------------------------------- |
| `os.getcwd()`         | Joriy ish katalogini qaytaradi                          |
| `os.listdir(path)`    | Katalog tarkibidagi nomlar ro‘yxatini qaytaradi         |
| `os.mkdir(path)`      | Yangi katalog yaratadi                                  |
| `os.remove(path)`     | Faylni o‘chiradi                                        |
| `os.environ`          | Muhit o‘zgaruvchilariga murojaat qilish imkonini beradi |

**10-misol. Joriy katalogni aniqlash**

```python
import os

joriy_katalog = os.getcwd()
print("Joriy katalog:", joriy_katalog)

elementlar = os.listdir(joriy_katalog)
print("Katalog tarkibi:")

for element in elementlar:
    print(element)
```

Natijada joriy ish katalogining manzili va uning ichidagi fayl hamda kataloglar nomi chiqariladi. Natija dasturning qayerdan ishga tushirilganiga bog‘liq.

Fayl yoki katalogni o‘chiruvchi buyruqlarni ishlatishda ehtiyot bo‘lish kerak. Masalan, `os.remove()` ko‘rsatilgan faylni o‘chiradi. Bunday amallarni sinovdan o‘tkazishda muhim ma’lumotlar joylashgan kataloglardan foydalanmaslik lozim.

### 2.6. `__name__` va `__main__` tushunchalari

Python har bir modul uchun maxsus `__name__` atributini belgilaydi. Modul bevosita dastur sifatida ishga tushirilganda, uning `__name__` qiymati `"__main__"` bo‘ladi. Modul boshqa moduldan import qilinganda esa `__name__` qiymati odatda modulning nomiga teng bo‘ladi.

Bu xususiyat modulni ham mustaqil sinash, ham boshqa dasturlarda qayta ishlatish imkonini beradi.

**11-misol.** **`__name__`** **qiymatini tekshirish**

`tekshiruv.py` fayli:

```python
print("Modul nomi:", __name__)
```

Agar ushbu fayl bevosita ishga tushirilsa, natija:

```text
Modul nomi: __main__
```

Agar boshqa faylda quyidagicha import qilinsa:

```python
import tekshiruv
```

unda import qilingan modul ichidagi `print` bajariladi va odatda quyidagi natija chiqadi:

```text
Modul nomi: tekshiruv
```

Modulning ayrim buyruqlarini faqat bevosita ishga tushirilganda bajarish uchun quyidagi konstruksiya qo‘llanadi:

```python
if __name__ == "__main__":
    # Modul bevosita ishga tushirilganda bajariladigan kod
    ...
```

**12-misol. Modulni mustaqil ishga tushirish va import qilish**

`hisoblash.py` fayli:

```python
def kvadrat(son):
    return son ** 2

def kub(son):
    return son ** 3

if __name__ == "__main__":
    qiymat = 4
    print("Kvadrat:", kvadrat(qiymat))
    print("Kub:", kub(qiymat))
```

Agar `hisoblash.py` bevosita ishga tushirilsa, natija:

```text
Kvadrat: 16
Kub: 64
```

Agar boshqa faylda `import hisoblash` deb yozilsa, funksiyalar modulga yuklanadi, lekin `if __name__ == "__main__":` ichidagi sinov kodi bajarilmaydi.

Bu usul modul ichidagi qayta foydalaniladigan funksiyalarni sinov yoki ishga tushirish kodidan ajratishga yordam beradi.

### 2.7. Modullar orasida ma’lumot almashish

Modulli dasturda bir modul boshqa moduldagi funksiyalarni chaqirishi, qiymatlarni argument sifatida uzatishi va qaytarilgan natijalardan foydalanishi mumkin. Bunday hamkorlik modul interfeyslari orqali amalga oshadi.

Ma’lumot almashishning sodda usullari:

- Funksiyaga argument uzatish;
- Funksiyadan qiymat qaytarish;
- Modulda aniqlangan konstantalardan foydalanish;
- Sinf obyektlarini yaratish va ulardan foydalanish.

**13-misol. Ikki modul o‘rtasida ma’lumot uzatish**

Loyiha tuzilishi:

```text
talabalar_loyihasi/
├── main.py
├── baholash.py
└── talaba.py
```

`baholash.py` fayli:

```python
def ortacha_ball(ball1, ball2, ball3):
    return (ball1 + ball2 + ball3) / 3

def yakuniy_baho(ortacha):
    if ortacha >= 86:
        return "A’lo"
    elif ortacha >= 71:
        return "Yaxshi"
    elif ortacha >= 56:
        return "Qoniqarli"
    else:
        return "Qoniqarsiz"
```

`talaba.py` fayli:

```python
def talaba_malumoti(ism, guruh):
    return {
        "ism": ism,
        "guruh": guruh
    }
```

`main.py` fayli:

```python
import baholash
import talaba

talaba_info = talaba.talaba_malumoti("Dilshod", "DI-21")

ball = baholash.ortacha_ball(90, 85, 88)
baho = baholash.yakuniy_baho(ball)

print("Talaba:", talaba_info["ism"])
print("Guruh:", talaba_info["guruh"])
print("O‘rtacha ball:", ball)
print("Yakuniy baho:", baho)
```

Natija:

```text
Talaba: Dilshod
Guruh: DI-21
O‘rtacha ball: 87.66666666666667
Yakuniy baho: A’lo
```

Ushbu misolda `main.py` ikki moduldan foydalanadi. `talaba` moduli talaba haqidagi ma’lumotlarni lug‘at ko‘rinishida qaytaradi, `baholash` moduli esa ballarni hisoblaydi va yakuniy bahoni aniqlaydi.

Modullar orasidagi ma’lumot almashishda imkon qadar funksiyalar argumentlari va qaytariladigan qiymatlardan foydalanish maqsadga muvofiq. Bir modulning ichki o‘zgaruvchilarini boshqa modullardan bevosita o‘zgartirish o‘rniga, aniq funksional interfeys yaratish kodning ishonchliligi va test qilinishini yaxshilaydi.

### Bob bo‘yicha xulosa

Python’da modul yaratish uchun `.py` fayl tashkil etiladi va boshqa fayllardan `import` yoki `from ... import` konstruksiyalari yordamida foydalaniladi. `as` kalit so‘zi modul yoki import qilinayotgan obyektga taxallus berish imkonini beradi. Python standart kutubxonasidagi `math`, `random`, `datetime` va `os` modullari ko‘plab kundalik dasturlash vazifalarini bajarishga yordam beradi.

`__name__` atributi modulning qanday ishga tushirilganini aniqlashda qo‘llanadi. `if __name__ == "__main__":` konstruksiyasi esa modul bevosita ishga tushirilgandagina bajarilishi kerak bo‘lgan kodni ajratish imkonini beradi. Modullar o‘rtasida ma’lumot almashish funksiyalar argumentlari, qaytariladigan qiymatlar va aniq interfeyslar orqali tashkil etilishi lozim.

### O‘z-o‘zini tekshirish savollari

1. `import` va `from ... import` konstruksiyalari o‘rtasidagi farq nimada?
2. `from modul import *` usulidan foydalanish nima uchun tavsiya etilmaydi?
3. `as` kalit so‘zining vazifasi nimadan iborat?
4. `__name__` atributi bevosita ishga tushirilgan modulda qanday qiymatga ega bo‘ladi?
5. `if __name__ == "__main__":` konstruksiyasi nima uchun kerak?
6. Modullar orasida ma’lumot almashishning qanday usullarini bilasiz?

### Amaliy topshiriqlar

**1-topshiriq.** `geometriya.py` modulini yarating. Unda to‘g‘ri to‘rtburchak yuzasi va perimetrini hisoblaydigan funksiyalarni yozing. Boshqa faylda modulni import qilib, natijalarni chiqaring.

**2-topshiriq.** `from ... import` yordamida `math` modulidan `sqrt`, `ceil` va `floor` funksiyalarini import qiling. Ularni turli sonlarda sinab ko‘ring.

**3-topshiriq.** `random` modulidan foydalanib, 1 dan 100 gacha bo‘lgan tasodifiy son hosil qiling. Foydalanuvchiga sonni topish imkonini beruvchi sodda o‘yin yarating.

**4-topshiriq.** `datetime` moduli yordamida tug‘ilgan sanani qabul qiluvchi va foydalanuvchining yoshini yillar bo‘yicha hisoblaydigan dastur tuzing. Sana noto‘g‘ri kiritilgan holatlarni hozircha aniqlash va izohlash bilan cheklaning; istisnolarni qayta ishlash 5-bobda batafsil o‘rganiladi.

**5-topshiriq.** `os` modulidan foydalanib, joriy katalogdagi fayl va kataloglar ro‘yxatini chiqaring. Natijani fayl va kataloglarga ajratib ko‘rsatishga harakat qiling.

**6-topshiriq.** `hisoblash.py` modulini yarating. Unda bir nechta matematik funksiyalar bo‘lsin. `if __name__ == "__main__":` yordamida modul bevosita ishga tushirilganda test kodlarini bajaring. Keyin modulni boshqa fayldan import qilib, test kodlari avtomatik bajarilmasligini tekshiring.

**7-topshiriq.** Talaba ma’lumotlari va baholash amallarini kamida uchta modulga ajratgan kichik loyiha yarating. Modullar o‘rtasidagi ma’lumot almashish yo‘lini sxema yoki izoh bilan tushuntiring.

---

## 3-bob. Paketlar va tashqi kutubxonalar bilan ishlash

### Bobning maqsadi

Ushbu bobda Python paketlarining tuzilishi, paket yaratish, `__init__.py` faylining vazifasi, ichki va tashqi paketlardan foydalanish, `pip` paket menejeri, virtual muhit va loyiha bog‘liqliklarini boshqarish usullari o‘rganiladi.

Bob yakunida talaba oddiy paket yarata olishi, tashqi kutubxonani o‘rnatib dasturga ulashi, loyiha uchun alohida virtual muhit tashkil etishi hamda `requirements.txt` fayli yordamida bog‘liqliklarni qayd etishi kerak.

### 3.1. Paket yaratish va uning katalog tuzilishi

Pythonda paket — modullarni mantiqiy guruhlarga birlashtirishga xizmat qiladigan katalog tuzilmasidir. Paket katta loyihalarda kodni mavzu yoki vazifalar bo‘yicha tartibga solish, nomlar to‘qnashuvini kamaytirish va modullarni qayta ishlatishni yengillashtirish imkonini beradi.

Oddiy paket ko‘pincha quyidagi elementlardan tashkil topadi:

- Paket nomi bilan atalgan katalog;
- Paket tarkibidagi modullar — `.py` fayllar;
- Odatdagi paketlarda paketni belgilovchi `__init__.py` fayli;
- Zaruratga qarab, ichki paketlar — quyi kataloglar.

**1-misol. Sodda paket tuzilishi**

Loyiha katalogi quyidagicha tashkil etilsin:

```text
universitet_loyihasi/
├── main.py
└── talabalar/
    ├── __init__.py
    ├── malumot.py
    └── baholash.py
```

`talabalar/malumot.py` fayli:

```python
def talaba_haqida(ism, guruh):
    return f"Talaba: {ism}, guruh: {guruh}"
```

`talabalar/baholash.py` fayli:

```python
def ortacha_ball(balllar):
    if not balllar:
        return 0
    return sum(balllar) / len(balllar)
```

`main.py` fayli:

```python
from talabalar.malumot import talaba_haqida
from talabalar.baholash import ortacha_ball

print(talaba_haqida("Madina", "DI-22"))

balllar = [85, 90, 78]
print("O‘rtacha ball:", ortacha_ball(balllar))
```

Natija:

```text
Talaba: Madina, guruh: DI-22
O‘rtacha ball: 84.33333333333333
```

Bu misolda `talabalar` — paket, `malumot` va `baholash` esa uning modullaridir. Nuqta bilan ajratilgan `talabalar.malumot` yozuvi modulning paket ichidagi joylashuvini bildiradi.

Loyihani ishga tushirishda Python paketni topa olishi uchun loyiha ildiz katalogi import qidiruv yo‘lida bo‘lishi kerak. Yuqoridagi misolda `main.py` faylini `universitet_loyihasi` katalogidan ishga tushirish mumkin:

```bash
python main.py
```

Katta loyihalarda paket modulini modul sifatida ishga tushirish uchun `python -m paket.modul` shakli ham qo‘llanadi. Ishga tushirish usuli import yo‘llariga ta’sir qilishi mumkin, shuning uchun loyiha tuzilishi va ishga tushirish nuqtasi izchil tanlanishi lozim.

### 3.2. `__init__.py` faylining vazifasi

`__init__.py` fayli odatdagi Python paketining katalogida joylashadi. U paket import qilinganda bajariladigan boshlang‘ich kodni saqlashi, paket darajasida ayrim nomlarni taqdim etishi yoki paketga oid sozlashlarni bajarishi mumkin.

Ko‘p hollarda fayl bo‘sh bo‘lishi ham mumkin. Bu paketning tuzilishini aniq ko‘rsatadi va paket darajasidagi import interfeysini tashkil etish imkonini beradi.

**2-misol.** **`__init__.py`** **orqali paket interfeysini belgilash**

Katalog tuzilishi:

```text
geometriya/
├── __init__.py
├── aylana.py
└── tortburchak.py
```

`geometriya/aylana.py` fayli:

```python
PI = 3.141592653589793

def yuza(radius):
    return PI * radius ** 2
```

`geometriya/tortburchak.py` fayli:

```python
def yuza(eni, boyi):
    return eni * boyi
```

`geometriya/__init__.py` fayli:

```python
from .aylana import yuza as aylana_yuzasi
from .tortburchak import yuza as tortburchak_yuzasi
```

Endi loyiha ildizidagi faylda quyidagicha foydalanish mumkin:

```python
from geometriya import aylana_yuzasi, tortburchak_yuzasi

print("Aylana yuzasi:", aylana_yuzasi(5))
print("To‘rtburchak yuzasi:", tortburchak_yuzasi(4, 6))
```

Natija:

```text
Aylana yuzasi: 78.53981633974483
To‘rtburchak yuzasi: 24
```

Bu yerda `.` belgisi joriy paketni anglatadi. `__init__.py` ichida ichki modullardan obyektlar import qilinib, paket darajasida qulay interfeys yaratilgan.

**Muhim izoh:** Python 3.3 versiyasidan boshlab namespace package deb ataladigan paketlarni `__init__.py` faylisiz ham tashkil etish mumkin. Biroq o‘quv loyihalari va odatiy paketlar uchun `__init__.py` faylidan foydalanish tushunarli va keng tarqalgan yondashuv hisoblanadi. `__init__.py` ichida og‘ir amallarni yoki kutilmagan yon ta’sirlarni bajarishdan saqlanish kerak, chunki paket import qilinganda ushbu fayl kodi bajariladi.

### 3.3. Ichki va tashqi paketlar

Python loyihalarida paketlarni kelib chiqishi va foydalanish usuliga ko‘ra shartli ravishda ichki hamda tashqi paketlarga ajratish mumkin.

**Ichki paketlar** — loyiha muallifi yoki jamoasi tomonidan aynan shu loyiha ehtiyojlari uchun yaratilgan paketlar. Ular loyiha katalogi tarkibida saqlanadi va odatda loyiha bilan birga boshqariladi.

**Tashqi paketlar** — boshqa ishlab chiquvchilar yoki tashkilotlar tomonidan yaratilgan, alohida tarqatiladigan va loyiha ehtiyojiga ko‘ra o‘rnatiladigan dasturiy kutubxonalardir. Ular Python standart kutubxonasiga kirmaydi.

Misollar:

| Paket yoki kutubxona | Turi                | Asosiy vazifasi                                   |
| -------------------- | ------------------- | ------------------------------------------------- |
| `talabalar`          | Loyiha ichki paketi | Talabalar ma’lumotlarini boshqarish               |
| `geometriya`         | Loyiha ichki paketi | Geometrik hisoblashlar                            |
| `requests`           | Tashqi kutubxona    | HTTP so‘rovlarini yuborish                        |
| `numpy`              | Tashqi kutubxona    | Ko‘p o‘lchamli massivlar va sonli hisoblashlar    |
| `pandas`             | Tashqi kutubxona    | Jadval ko‘rinishidagi ma’lumotlarni tahlil qilish |

Tashqi kutubxonadan foydalanishdan oldin uning hujjatlari, qo‘llab-quvvatlanadigan Python versiyalari, litsenziyasi va loyiha talablariga mosligini tekshirish maqsadga muvofiq.

### 3.4. `pip` paket menejeri

`pip` — Python paketlarini o‘rnatish, yangilash va o‘chirish uchun keng qo‘llaniladigan paket menejeri. U Python Package Index (PyPI) kabi paket indekslaridan kutubxonalarni yuklab olib, joriy Python muhitiga o‘rnatishi mumkin.

`pip` bilan ishlashda `python -m pip` shaklidan foydalanish ko‘pincha qulayroq. Chunki bu buyruq tanlangan Python interpretatoriga tegishli `pip` modulini ishga tushiradi.

Asosiy buyruqlar:

| Buyruq                                       | Vazifasi                                                             |
| -------------------------------------------- | -------------------------------------------------------------------- |
| `python -m pip --version`                    | pip versiyasi va qaysi Python muhitiga tegishliligini ko‘rsatadi     |
| `python -m pip install paket_nomi`           | Paketni o‘rnatadi                                                    |
| `python -m pip install --upgrade paket_nomi` | Paketni yangilaydi                                                   |
| `python -m pip uninstall paket_nomi`         | Paketni o‘chiradi                                                    |
| `python -m pip show paket_nomi`              | O‘rnatilgan paket haqida ma’lumot beradi                             |
| `python -m pip list`                         | Muhitdagi o‘rnatilgan paketlarni ko‘rsatadi                          |
| `python -m pip freeze`                       | O‘rnatilgan paketlar va versiyalarini ro‘yxat ko‘rinishida chiqaradi |

**3-misol. Paketni o‘rnatish**

Masalan, `requests` kutubxonasini o‘rnatish:

```bash
python -m pip install requests
```

O‘rnatilgan paket haqida ma’lumot olish:

```bash
python -m pip show requests
```

Paketni dasturda ishlatish:

```python
import requests

javob = requests.get("https://example.com", timeout=10)

print("HTTP holat kodi:", javob.status_code)
```

Ushbu misol internetga ulanishni talab qiladi. `timeout=10` so‘rovning cheksiz kutib qolishining oldini olishga yordam beradi. Tashqi serverga so‘rov yuborish bilan bog‘liq xatolar yuz berishi mumkin; ularni qayta ishlash 5–7-boblarda ko‘rib chiqiladi.

Paketni o‘rnatishdan oldin kerakli loyiha virtual muhiti faollashtirilganini tekshirish muhim. Aks holda paket boshqa Python muhitiga o‘rnatilib, loyiha ichida import qilinmasligi mumkin.

### 3.5. Tashqi kutubxonalarni o‘rnatish va ulash

Tashqi kutubxonadan foydalanish odatda quyidagi ketma-ketlikda bajariladi:

1. Loyiha uchun kerakli kutubxonani aniqlash.
2. Kutubxonaning rasmiy hujjatlari va moslik talablarini tekshirish.
3. Loyiha virtual muhitini yaratish va faollashtirish.
4. Kutubxonani `pip` yordamida o‘rnatish.
5. Kutubxonani Python faylida import qilish.
6. Kichik sinov dasturi orqali ishlashini tekshirish.

**4-misol.** **`requests`** **kutubxonasidan foydalanish**

Avval virtual muhit faollashtirilgan terminalda quyidagi buyruq bajariladi:

```bash
python -m pip install requests
```

So‘ng `main.py` faylida:

```python
import requests

def sahifa_holatini_tekshir(url):
    javob = requests.get(url, timeout=10)
    return javob.status_code

kod = sahifa_holatini_tekshir("https://example.com")
print("Server javobi:", kod)
```

Agar so‘rov muvaffaqiyatli bajarilsa, server qaytargan HTTP holat kodi chiqariladi. Masalan, `200` kodi so‘rov muvaffaqiyatli bajarilganini bildiradi. Biroq boshqa holat kodlari ham qaytishi mumkin; HTTP holat kodini tekshirish bilan so‘rovning texnik xatolarini qayta ishlash bir xil narsa emas.

Tashqi kutubxonalar bilan ishlaganda ularning funksiyalarini rasmiy hujjatlar asosida o‘rganish, versiyalar o‘rtasidagi farqlarni hisobga olish va loyihada faqat zarur kutubxonalardan foydalanish tavsiya etiladi.

### 3.6. Virtual muhit: `venv`

Turli Python loyihalari turli kutubxonalar yoki bir kutubxonaning turli versiyalariga muhtoj bo‘lishi mumkin. Barcha paketlarni bitta umumiy Python muhitiga o‘rnatish versiyalar to‘qnashuvi va loyiha ishlashidagi muammolarga olib kelishi ehtimoli bor.

**Virtual muhit** — muayyan loyiha uchun Python interpretatori va unga o‘rnatiladigan paketlarni alohida boshqarish imkonini beruvchi muhitdir. Python tarkibidagi `venv` moduli virtual muhit yaratish uchun ishlatiladi.

**5-misol. Virtual muhit yaratish**

Loyiha katalogiga o‘ting:

```bash
cd universitet_loyihasi
```

Virtual muhit yarating:

```bash
python -m venv .venv
```

Bu buyruq loyiha ichida `.venv` nomli katalog yaratadi.

Virtual muhitni faollashtirish operatsion tizimga qarab farq qiladi.

Windows (PowerShell):

```powershell
.venv\Scripts\Activate.ps1
```

Windows (Command Prompt):

```bash
.venv\Scripts\activate.bat
```

Linux yoki macOS (bash/zsh):

```bash
source .venv/bin/activate
```

Faollashtirilgan muhitda terminal buyruq satrida odatda `.venv` nomi ko‘rinadi. Endi paketlarni o‘rnatish shu virtual muhitga tegishli bo‘ladi.

Masalan:

```bash
python -m pip install requests
python -m pip list
```

Virtual muhitdan chiqish uchun:

```bash
deactivate
```

**Amaliy tavsiyalar:**

- Har bir mustaqil loyiha uchun alohida virtual muhit yarating.
- Virtual muhit katalogini odatda versiyalar nazorati tizimiga, masalan Git’ga kiritmang.
- `.venv` katalogini `.gitignore` faylida istisno qiling.
- Kutubxonalarni o‘rnatishdan oldin kerakli virtual muhit faollashtirilganini tekshiring.
- Jamoa a’zolari bir xil bog‘liqliklardan foydalanishi uchun paketlar ro‘yxatini loyiha bilan birga saqlang.

Virtual muhitni faollashtirish majburiy yagona usul emas. Ayrim holatlarda uning ichidagi Python interpretatorini to‘liq yo‘l bilan chaqirish ham mumkin. Muhimi, paketlarni o‘rnatish va dasturni ishga tushirishda bir xil muhitdan foydalanishdir.

### 3.7. `requirements.txt` fayli orqali bog‘liqliklarni boshqarish

Python loyihasi ishlashi uchun zarur bo‘lgan tashqi paketlar uning **bog‘liqliklari** (dependencies) hisoblanadi. Loyiha boshqa kompyuterda yoki jamoa a’zosining muhitida ishga tushirilganda kerakli paketlar va ularning versiyalari ma’lum bo‘lishi kerak.

`requirements.txt` fayli loyihaga zarur paketlar ro‘yxatini saqlash uchun keng qo‘llaniladigan oddiy matnli fayldir.

**6-misol.** **`requirements.txt`** **yaratish**

Virtual muhitda kerakli paketlar o‘rnatilgandan so‘ng:

```bash
python -m pip freeze > requirements.txt
```

Masalan, fayl ichida quyidagiga o‘xshash yozuvlar bo‘lishi mumkin:

```text
requests==2.32.3
certifi==2024.8.30
charset-normalizer==3.4.0
idna==3.10
urllib3==2.2.3
```

Bu qiymatlar faqat format namunasidir; amaldagi versiyalar o‘rnatilgan paketlarga qarab farq qiladi.

Boshqa kompyuterda yoki yangi virtual muhitda ushbu bog‘liqliklarni o‘rnatish:

```bash
python -m pip install -r requirements.txt
```

`pip freeze` joriy muhitdagi o‘rnatilgan paketlarni versiyalari bilan chiqaradi. Shu sababli loyiha uchun alohida virtual muhitdan foydalanish tavsiya etiladi: aks holda `requirements.txt` ichiga ushbu loyiha uchun zarur bo‘lmagan paketlar ham kirib qolishi mumkin.

Paket versiyasini belgilashning ayrim ko‘rinishlari:

| Yozilish              | Ma’nosi                                            |
| --------------------- | -------------------------------------------------- |
| `requests==2.32.3`    | Aynan 2.32.3 versiyasini talab qiladi              |
| `requests>=2.30`      | 2.30 yoki undan yuqori versiyaga ruxsat beradi     |
| `requests<3.0`        | 3.0 dan past versiyalarni talab qiladi             |
| `requests>=2.30,<3.0` | Ko‘rsatilgan oraliqdagi versiyalarga ruxsat beradi |

Versiyani aniq mahkamlash (pinning) loyihani qayta tiklashni osonlashtirishi mumkin. Biroq barcha loyihalarda barcha paketlarni bir xil usulda mahkamlash shart emas: tanlov loyiha turi, yetkazib berish jarayoni va bog‘liqliklarni boshqarish siyosatiga bog‘liq.

### 3.8. Paket versiyalari va moslik muammolari

Tashqi paketlar muntazam yangilanadi. Yangi versiyalar xatolarni tuzatishi, yangi imkoniyatlar qo‘shishi yoki avvalgi interfeyslarni o‘zgartirishi mumkin. Shu sababli bir versiyada ishlagan dastur boshqa versiyada xuddi shunday ishlashiga doimo kafolat yo‘q.

**Versiyalar mosligi** — Python interpretatori, operatsion tizim va o‘rnatilgan kutubxonalar versiyalarining o‘zaro muvofiq ishlash holatidir.

Moslik bilan bog‘liq keng tarqalgan muammolar:

1. **Python versiyasining mos kelmasligi.** Kutubxona joriy Python versiyasini qo‘llab-quvvatlamasligi mumkin.
2. **Paket versiyalarining to‘qnashuvi.** Bir paketning talab qilgan versiyasi boshqa paket talabiga zid kelishi mumkin.
3. **API o‘zgarishi.** Kutubxonaning yangi versiyasida funksiya nomi, argumentlari yoki ishlash tartibi o‘zgargan bo‘lishi mumkin.
4. **Eskirgan bog‘liqliklar.** Loyiha uzoq vaqt yangilanmagan paketlarga tayanishi mumkin.
5. **Muhitlar farqi.** Dastur ishlab chiqilgan kompyuter va ishga tushiriladigan serverdagi Python yoki tizim kutubxonalari farq qilishi mumkin.

Muammolarni kamaytirish uchun quyidagi amallar tavsiya etiladi:

- Loyihada ishlatiladigan Python versiyasini hujjatlashtirish;
- Har bir loyiha uchun alohida virtual muhitdan foydalanish;
- Kutubxonalarning rasmiy hujjatlari va moslik talablarini tekshirish;
- Bog‘liqliklar ro‘yxatini `requirements.txt` kabi faylda saqlash;
- Paketlarni yangilashdan oldin testlarni bajarish;
- Ishlayotgan loyihada paketlarni nazoratsiz ravishda ommaviy yangilamaslik;
- Xavfsizlik yangilanishlarini ham reja asosida kuzatib borish.

**7-misol. Loyiha muhitini qayta tiklash**

Yangi ish muhitida quyidagi ketma-ketlik bajariladi:

```bash
python -m venv .venv
```

Virtual muhit faollashtiriladi. So‘ng bog‘liqliklar o‘rnatiladi:

```bash
python -m pip install -r requirements.txt
```

O‘rnatilgan paketlar tekshiriladi:

```bash
python -m pip list
```

Shundan keyin loyiha testlari bajariladi. Bu jarayon loyiha muhitini boshqa kompyuterda qayta yaratishga yordam beradi, lekin operatsion tizim, Python versiyasi yoki tizim darajasidagi kutubxonalar farq qilsa, qo‘shimcha sozlash talab etilishi mumkin.

### Bob bo‘yicha xulosa

Python paketlari modullarni kataloglar asosida guruhlash va katta dasturiy loyihalarni tartibli tashkil etish imkonini beradi. Odatdagi paketlarda `__init__.py` fayli ishlatiladi; u paket import qilinganda bajariladigan kodni va paket darajasidagi interfeysni belgilashi mumkin. Namespace paketlar esa ayrim holatlarda ushbu faylsiz ham tashkil etiladi.

Tashqi kutubxonalar `pip` yordamida o‘rnatiladi va dasturga import orqali ulanadi. Har bir loyiha uchun `venv` yordamida alohida virtual muhit yaratish paketlar versiyalarining o‘zaro ta’sirini cheklashga yordam beradi. `requirements.txt` fayli esa loyiha bog‘liqliklarini qayd etish va boshqa muhitda qayta o‘rnatish uchun qo‘llanadi. Paket versiyalarini boshqarish, moslik talablarini tekshirish va testlarni bajarish dasturiy loyihaning barqarorligini ta’minlashda muhim ahamiyatga ega.

### O‘z-o‘zini tekshirish savollari

1. `__init__.py` faylining vazifasi nimadan iborat?
2. Namespace package nima va u `__init__.py` faylisiz tashkil etilishi mumkinmi?
3. Ichki va tashqi paketlar o‘rtasidagi farqni tushuntiring.
4. Virtual muhit nima uchun kerak va u `venv` yordamida qanday yaratiladi?
5. `requirements.txt` faylining vazifasi nimadan iborat?
6. Paket versiyalari o‘rtasidagi moslik muammolari qanday sabablarga ko‘ra yuzaga keladi?

### Amaliy topshiriqlar

**1-topshiriq.** `kutubxona` nomli paket yarating. Uning ichida kitoblar haqidagi ma’lumotlarni saqlovchi `kitoblar.py` va kitoblarni qidiruvchi `qidiruv.py` modullarini tashkil qiling. Asosiy faylda paketdan foydalaning.

**2-topshiriq.** `__init__.py` fayli orqali paket ichidagi kamida ikkita funksiyani import qiling va ularni paket nomi orqali chaqirish imkonini yarating.

**3-topshiriq.** `requests` kutubxonasini virtual muhitga o‘rnating. Uning versiyasini `pip show` yordamida aniqlang va oddiy HTTP so‘rov yuboruvchi dastur tuzing.

**4-topshiriq.** Yangi loyiha yarating va uning ichida `.venv` virtual muhitini tashkil qiling. Virtual muhitni operatsion tizimingizga mos buyruq bilan faollashtiring.

**5-topshiriq.** Virtual muhitga kamida bitta tashqi kutubxona o‘rnating. `pip freeze` natijasini `requirements.txt` fayliga yozing.

**6-topshiriq.** Yangi virtual muhit yarating va `requirements.txt` fayli yordamida paketlarni qayta o‘rnating. O‘rnatilgan paketlar ro‘yxatini tekshiring.

**7-topshiriq.** Ichki paket, tashqi kutubxona va standart kutubxonadan birgalikda foydalanadigan kichik loyiha yarating. Loyiha katalogi tuzilishini va har bir paketning vazifasini izohlang.

**8-topshiriq.** Loyiha uchun mos bo‘lgan paket versiyalarini tanlang. Versiyalarni `requirements.txt` faylida belgilang va boshqa virtual muhitda loyihani ishga tushirib ko‘ring.

---

## 4-bob. Istisnolar va xatoliklar nazariyasi

### Bobning maqsadi

Ushbu bobda dastur bajarilishi jarayonida yuzaga keladigan xatoliklar va istisnolar tushunchalari, ularning turlari hamda kelib chiqish sabablari o‘rganiladi. Python tilidagi keng tarqalgan istisnolar, istisnolar iyerarxiyasi va xatolik xabarlarini tahlil qilish usullari ko‘rib chiqiladi.

Bob yakunida talaba sintaktik xatolik, bajarilish vaqtidagi istisno va mantiqiy xatolikni farqlay olishi, keng tarqalgan istisnolarni aniqlashi, traceback ma’lumotlarini o‘qishi va xatolik sababini izohlashi kerak.

### 4.1. Xatolik va istisno tushunchalari

Dastur ishlab chiqish jarayonida kodni yozish, tekshirish yoki bajarish vaqtida turli muammolar yuzaga kelishi mumkin. Umumiy ma’noda bunday muammolar xatoliklar deb ataladi. Python’da esa dastur bajarilishi davomida odatiy bajarilish oqimini buzadigan holatlarning muhim qismi **istisnolar** (exceptions) orqali ifodalanadi.

**Istisno** — dastur bajarilishi davomida yuzaga keladigan va odatiy bajarilish oqimini o‘zgartiradigan hodisani ifodalovchi obyekt. Python’da istisnolar sinflar orqali tashkil etilgan. Masalan, nolga bo‘lish holati `ZeroDivisionError`, mavjud bo‘lmagan faylni ochishga urinish esa `FileNotFoundError` istisnosini yuzaga keltirishi mumkin.

Xatoliklarni tushunishda quyidagi farqlarni bilish muhim:

- **Sintaktik xatolik** — Python kodi grammatik qoidalariga mos yozilmaganda aniqlanadi. Bunday xatolik odatda dastur bajarilishidan oldingi tahlil jarayonida topiladi.
- **Bajarilish vaqtidagi istisno** — kod sintaktik jihatdan to‘g‘ri bo‘lsa-da, bajarilish jarayonida muayyan amalni bajarib bo‘lmaganda yuzaga keladi.
- **Mantiqiy xatolik** — dastur bajariladi, lekin algoritm yoki shart noto‘g‘ri tuzilganligi sababli kutilgan natijani bermaydi. Mantiqiy xatolik har doim ham istisno yuzaga keltirmaydi.

Dastur sifatini oshirish uchun ushbu holatlarni bir-biridan farqlash, sabablarini aniqlash va tegishli tuzatish usulini tanlash zarur.

### 4.2. Sintaktik va bajarilish vaqtidagi xatolar

#### 4.2.1. Sintaktik xatolar

Sintaktik xatolar Python tilining yozilish qoidalari buzilganda yuzaga keladi. Python kodni bajarishdan oldin uning sintaksisini tahlil qiladi. Sintaksis noto‘g‘ri bo‘lsa, dastur tegishli xabar bilan to‘xtaydi.

**1-misol. Ikki nuqtaning qo‘yilmasligi**

```python
if 10 > 5
    print("Shart bajarildi")
```

Bu kodda `if` shartidan keyin ikki nuqta qo‘yilmagan. To‘g‘ri yozilishi:

```python
if 10 > 5:
    print("Shart bajarildi")
```

**2-misol. Qavsning yopilmasligi**

```python
print("Salom"
```

To‘g‘ri ko‘rinishi:

```python
print("Salom")
```

Sintaktik xatoliklar odatda `SyntaxError` istisnosi bilan xabar qilinadi. Kiritilgan kodning ayrim noto‘g‘ri tuzilishlari `IndentationError` yoki uning quyi sinfi bo‘lgan `TabError` orqali ham ko‘rsatilishi mumkin.

#### 4.2.2. Bajarilish vaqtidagi istisnolar

Bajarilish vaqtidagi istisnolar kod sintaktik jihatdan to‘g‘ri bo‘lsa-da, bajarish jarayonida amalni bajarish imkonsiz yoki ruxsat etilmagan holat yuzaga kelganda paydo bo‘ladi.

**3-misol. Nolga bo‘lish**

```python
a = 15
b = 0

natija = a / b
print(natija)
```

Ushbu kodda nolga bo‘lish bajarilayotganligi sababli `ZeroDivisionError` yuzaga keladi.

**4-misol. Aniqlanmagan o‘zgaruvchidan foydalanish**

```python
print(natija)
```

Agar `natija` nomli o‘zgaruvchi avval aniqlanmagan bo‘lsa, `NameError` yuzaga keladi.

**5-misol. Mos kelmaydigan turdagi qiymatlar**

```python
son = 25
matn = "10"

natija = son + matn
```

Butun son va matnni ushbu ko‘rinishda qo‘shishga urinish `TypeError` istisnosini yuzaga keltiradi. Agar matndagi sonli qiymatni hisoblashda ishlatish kerak bo‘lsa, uni oldindan mos turga o‘tkazish lozim:

```python
son = 25
matn = "10"

natija = son + int(matn)
print(natija)
```

Natija:

```text
35
```

### 4.3. Istisnolarning kelib chiqish sabablari

Istisnolar turli omillar sababli yuzaga keladi. Ularni oldindan tushunish va dasturda ehtimoliy muammolarni hisobga olish ishonchli kod yozishga yordam beradi.

Keng tarqalgan sabablar:

1. **Noto‘g‘ri matematik amal.** Masalan, nolga bo‘lish yoki matematik funksiya uchun ruxsat etilmagan qiymat uzatish.
2. **Ma’lumot turi mos kelmasligi.** Son talab qilinadigan joyga matn yoki boshqa mos kelmaydigan obyekt uzatish.
3. **Mavjud bo‘lmagan nomdan foydalanish.** E’lon qilinmagan o‘zgaruvchi yoki funksiya nomini chaqirish.
4. **Indeks yoki kalitning mavjud emasligi.** Ro‘yxat chegarasidan tashqaridagi indeks yoki lug‘atda yo‘q kalitga murojaat qilish.
5. **Fayl va katalog muammolari.** Mavjud bo‘lmagan faylni ochish, ruxsat yetarli bo‘lmagan katalogga murojaat qilish.
6. **Ma’lumotni o‘zgartirishdagi muammolar.** Son bo‘lmagan matnni butun songa aylantirishga urinish.
7. **Tashqi resurslar bilan bog‘liq muammolar.** Tarmoq uzilishi, server javob bermasligi yoki tashqi kutubxona talab qilgan shartlarning bajarilmasligi.
8. **Dastur holatining noto‘g‘ri boshqarilishi.** Kutilmagan qiymat, noto‘g‘ri ketma-ketlik yoki obyekt holatidan foydalanish.

**6-misol. Ro‘yxat indeksidan chiqib ketish**

```python
mevalar = ["olma", "anor", "uzum"]

print(mevalar[5])
```

Ro‘yxatda 5-indeksli element mavjud emas. Natijada `IndexError` istisnosi yuzaga keladi.

**7-misol. Lug‘atda mavjud bo‘lmagan kalit**

```python
talaba = {
    "ism": "Madina",
    "guruh": "DI-22"
}

print(talaba["kurs"])
```

Lug‘atda `kurs` kaliti yo‘qligi sababli `KeyError` yuzaga keladi.

**8-misol. Matnni songa aylantirish**

```python
qiymat = "salom"
son = int(qiymat)
```

`"salom"` matnini butun songa aylantirib bo‘lmaydi. Natijada `ValueError` istisnosi yuzaga keladi.

### 4.4. Python tilidagi asosiy istisno turlari

Python standart kutubxonasida turli vaziyatlar uchun ko‘plab tayyor istisno sinflari mavjud. Quyidagi jadvalda amaliy dasturlashda tez-tez uchraydigan turlar keltirilgan.

| Istisno turi          | Yuzaga kelish sababi                                                     |
| --------------------- | ------------------------------------------------------------------------ |
| `SyntaxError`         | Kod sintaksisi noto‘g‘ri yozilgan                                        |
| `IndentationError`    | Kod blokidagi chekinish qoidalari buzilgan                               |
| `NameError`           | Aniqlanmagan nomdan foydalanilgan                                        |
| `TypeError`           | Amal yoki funksiya uchun mos bo‘lmagan turdagi obyekt ishlatilgan        |
| `ValueError`          | Obyekt turi mos, lekin qiymati amal uchun yaroqsiz                       |
| `ZeroDivisionError`   | Son nolga bo‘lingan                                                      |
| `IndexError`          | Ketma-ketlikda mavjud bo‘lmagan indeksga murojaat qilingan               |
| `KeyError`            | Lug‘atda mavjud bo‘lmagan kalit so‘ralgan                                |
| `AttributeError`      | Obyektda mavjud bo‘lmagan atribut yoki metodga murojaat qilingan         |
| `FileNotFoundError`   | Ko‘rsatilgan fayl yoki katalog topilmagan                                |
| `PermissionError`     | Fayl yoki resursga kirish uchun ruxsat yetarli emas                      |
| `ImportError`         | Modul yoki undan kerakli nomni import qilish muvaffaqiyatsiz bo‘lgan     |
| `ModuleNotFoundError` | Import qilinayotgan modul topilmagan                                     |
| `OSError`             | Operatsion tizim bilan bog‘liq amal bajarilishida muammo yuzaga kelgan   |
| `StopIteration`       | Iterator keyingi elementga ega bo‘lmaganda yuzaga keladigan maxsus holat |

`ModuleNotFoundError` — `ImportError` sinfining quyi sinfidir. Xuddi shuningdek, `FileNotFoundError` va `PermissionError` ham `OSError` bilan bog‘liq istisnolar hisoblanadi.

**9-misol. Bir nechta istisno holatini kuzatish**

Quyidagi kod qismlarini alohida-alohida ishga tushirib, yuzaga keladigan istisnolarni aniqlang:

```python
# ZeroDivisionError
print(10 / 0)

# IndexError
sonlar = [1, 2, 3]
print(sonlar[10])

# KeyError
lugat = {"ism": "Ali"}
print(lugat["yosh"])

# ValueError
print(int("abc"))

# TypeError
print("Natija: " + 10)
```

Har bir holatda Python istisno turi va xatolik sodir bo‘lgan joy haqida ma’lumot beradi. Ushbu kod qismlarini bir faylda ketma-ket ishga tushirish birinchi istisnoda bajarilishni to‘xtatadi; shu sababli ularni alohida tekshirish maqsadga muvofiq.

### 4.5. Istisnolar iyerarxiyasi

Python’da istisnolar sinflar iyerarxiyasi asosida tashkil etilgan. Ko‘pchilik dastur bajarilishi bilan bog‘liq istisnolar `Exception` sinfidan kelib chiqadi. `Exception` esa `BaseException` sinfining quyi sinfidir.

Soddalashtirilgan iyerarxiya:

```text
BaseException
├── SystemExit
├── KeyboardInterrupt
├── GeneratorExit
└── Exception
    ├── ArithmeticError
    │   └── ZeroDivisionError
    ├── LookupError
    │   ├── IndexError
    │   └── KeyError
    ├── OSError
    │   ├── FileNotFoundError
    │   └── PermissionError
    ├── ImportError
    │   └── ModuleNotFoundError
    ├── NameError
    ├── TypeError
    ├── ValueError
    └── RuntimeError
```

Bu sxema to‘liq iyerarxiya emas, balki muhim sinflarning soddalashtirilgan ko‘rinishidir. Python’da bundan tashqari ko‘plab boshqa istisno sinflari ham mavjud.

Iyerarxiyani bilish istisnolarni umumiy yoki aniq sinf bo‘yicha ajratishga yordam beradi. Masalan, `ZeroDivisionError` — `ArithmeticError` sinfining, `IndexError` esa `LookupError` sinfining quyi sinfidir.

**Muhim farq:** odatda dasturiy xatolarni qayta ishlashda `except Exception:` ishlatiladi. `BaseException` ni to‘g‘ridan-to‘g‘ri tutish ko‘p hollarda tavsiya etilmaydi, chunki u `KeyboardInterrupt`, `SystemExit` va `GeneratorExit` kabi dasturni to‘xtatish yoki boshqaruvni yakunlash bilan bog‘liq istisnolarni ham qamrab oladi. Ularni tasodifan yutib yuborish dastur boshqaruviga xalaqit berishi mumkin.

### 4.6. Istisnolarni aniqlash va tahlil qilish

Istisno yuzaga kelganda Python odatda traceback deb ataladigan xabarlar ketma-ketligini chiqaradi. Traceback dastur bajarilishi qaysi chaqiruvlar zanjiri orqali xatolik sodir bo‘lgan qatorga kelganini ko‘rsatadi.

Traceback tarkibida odatda quyidagi ma’lumotlar bo‘ladi:

- Fayl nomi va yo‘li;
- Xatolik yuz bergan qator raqami;
- Funksiya yoki modul chaqiruvlari zanjiri;
- Istisno turi;
- Istisnoning qisqa izohi.

**10-misol. Traceback ma’lumotini tahlil qilish**

```python
def bolish(a, b):
    return a / b

def natijani_chiqarish():
    qiymat = bolish(20, 0)
    print(qiymat)

natijani_chiqarish()
```

Ushbu kodda `bolish()` funksiyasiga ikkinchi argument sifatida nol uzatiladi. Natijada `ZeroDivisionError` yuzaga keladi.

Traceback tahlil qilinganda quyidagilarga e’tibor beriladi:

1. Xatolik turi — `ZeroDivisionError`.
2. Xatolik yuz bergan amal — `a / b`.
3. Xatolik sodir bo‘lgan funksiya — `bolish()`.
4. Funksiyani chaqirgan joy — `natijani_chiqarish()`.
5. Sabab — bo‘luvchi qiymati nolga teng.

Xatolikni tahlil qilishda faqat tracebackning oxirgi qatorini o‘qish bilan cheklanmaslik kerak. Chaqiruvlar zanjiri muammoning qayerdan boshlanganini aniqlashga yordam beradi.

#### Xatolikni tahlil qilishning amaliy ketma-ketligi

1. Dastur chiqargan xabarni to‘liq o‘qing.
2. Istisno turini aniqlang.
3. Traceback ichidan xatolik yuz bergan fayl va qatorni toping.
4. Shu qatordagi amal uchun ishlatilgan qiymatlar va ma’lumot turlarini tekshiring.
5. Xatolikning asl sababini aniqlang.
6. Kodni tuzating va muammoli holatni qayta sinab ko‘ring.

Xatolikni tahlil qilishda `print()` orqali oraliq qiymatlarni tekshirish, debugger vositalaridan foydalanish va kichik test holatlarini yaratish foydali. Dasturga tashqi kutubxona yoki fayl tizimi ta’sir qilayotgan bo‘lsa, ularning holati va sozlamalarini ham tekshirish zarur.

### Bob bo‘yicha xulosa

Dasturiy ta’minotda xatoliklar sintaktik, bajarilish vaqtidagi hamda mantiqiy ko‘rinishlarda uchrashi mumkin. Sintaktik xatolar kodning yozilish qoidalari buzilganda aniqlanadi. Bajarilish vaqtidagi istisnolar esa dastur ishlayotgan paytda muayyan amalni bajarish imkonsiz bo‘lganda yuzaga keladi. Mantiqiy xatoliklarda dastur bajarilishi mumkin, biroq natija algoritm talabiga mos kelmaydi.

Python’da istisnolar sinflar iyerarxiyasi asosida tashkil etilgan. `BaseException` yuqori sinf bo‘lib, odatiy dasturiy istisnolarning aksariyati `Exception` sinfidan kelib chiqadi. `SyntaxError`, `TypeError`, `ValueError`, `IndexError`, `KeyError`, `ZeroDivisionError` va fayl tizimiga oid istisnolar keng uchraydigan turlardir. Traceback xabarlarini to‘g‘ri o‘qish va tahlil qilish xatolik sababini aniqlashning muhim bosqichidir.

### O‘z-o‘zini tekshirish savollari

1. Xatolik va istisno tushunchalari o‘rtasidagi farq nimada?
2. Mantiqiy xatolik nima va u nima sababdan istisnodan farq qiladi?
3. `TypeError` va `ValueError` o‘rtasidagi farq nimada?
4. Python istisnolari iyerarxiyasida `BaseException` va `Exception` qanday o‘rin tutadi?
5. Traceback qanday ma’lumotlarni beradi?
6. Istisno sababini aniqlash va tahlil qilishning asosiy bosqichlarini tushuntiring.

### Amaliy topshiriqlar

**1-topshiriq.** Sintaktik xatoga ega beshta Python kodi yozing. Har biridagi xatoni aniqlang, kodni to‘g‘rilang va to‘g‘ri natijani oling.

**2-topshiriq.** Nolga bo‘lish, aniqlanmagan o‘zgaruvchi va mos kelmaydigan ma’lumot turlaridan foydalanish orqali uchta bajarilish vaqtidagi istisnoni yuzaga keltiring. Har bir istisno turini yozib qo‘ying.

**3-topshiriq.** Ro‘yxat va lug‘at bilan ishlashda `IndexError` hamda `KeyError` yuzaga keladigan dastur qismlarini tuzing.

**4-topshiriq.** `int()` funksiyasi yordamida matnni songa aylantirishga urining. Qaysi qiymatlar muvaffaqiyatli o‘tishi, qaysilari `ValueError` yuzaga keltirishini tajriba orqali aniqlang.

**5-topshiriq.** Faylni ochish jarayonida mavjud bo‘lmagan fayl nomidan foydalaning. Traceback xabaridan istisno turi, fayl nomi va xatolik qatorini aniqlang.

**6-topshiriq.** Berilgan kodda yuzaga keladigan istisnolarni aniqlang va ularni `BaseException`, `Exception` hamda tegishli quyi sinflar bilan bog‘lab tushuntiring.

**7-topshiriq.** Ikki yoki undan ortiq funksiya chaqiruvlaridan tashkil topgan dastur yarating. Ataylab xatolik yuzaga keltiring va traceback orqali chaqiruvlar zanjirini tahlil qiling.

**8-topshiriq.** O‘zingiz yozgan kichik dasturda kamida uchta mantiqiy xatolikni toping. Ularni istisnolar bilan adashtirmasdan, test va natijalarni tekshirish orqali tuzating.

---

## 5-bob. Istisnolarni qayta ishlash mexanizmlari

### Bobning maqsadi

Ushbu bobda Python dasturlarida istisnolarni boshqarishning asosiy vositalari o‘rganiladi. Xususan, `try-except` konstruksiyasi yordamida xatolarni tutish, bir nechta istisno turini alohida qayta ishlash, `else` va `finally` bloklaridan foydalanish, istisno obyektidan ma’lumot olish hamda `raise` orqali istisno yuzaga keltirish ko‘rib chiqiladi.

Bob yakunida talaba istisnolarni vaziyatga mos ravishda qayta ishlay olishi, xatolik yuz berganda dasturning boshqariladigan tarzda davom etishini yoki yakunlanishini ta’minlashi va noto‘g‘ri istisno boshqaruvi oqibatlarini tushuntira olishi kerak.

### 5.1. `try-except` konstruksiyasi

Python’da istisnolarni qayta ishlash uchun `try` va `except` bloklaridan foydalaniladi. `try` blokida istisno yuzaga kelishi mumkin bo‘lgan kod yoziladi. Agar ushbu kod bajarilishida ko‘rsatilgan turdagi istisno yuz bersa, boshqaruv mos `except` blokiga o‘tadi.

Umumiy sintaksis:

```python
try:
    # Istisno yuz berishi mumkin bo‘lgan amallar
    bajariladigan_kod
except IstisnoTuri:
    # Istisno yuz berganda bajariladigan kod
    xatoni_qayta_ishlash
```

**1-misol. Nolga bo‘lish holatini qayta ishlash**

```python
try:
    a = 20
    b = 0
    natija = a / b
    print("Natija:", natija)
except ZeroDivisionError:
    print("Xatolik: sonni nolga bo‘lish mumkin emas.")
```

Natija:

```text
Xatolik: sonni nolga bo‘lish mumkin emas.
```

Bu misolda `a / b` amali `ZeroDivisionError` istisnosini yuzaga keltiradi. Python `except ZeroDivisionError` blokini bajaradi va dastur ushbu blokdan keyingi buyruqlar bilan davom etishi mumkin.

**2-misol. Foydalanuvchi kiritgan qiymatni tekshirish**

```python
try:
    yosh = int(input("Yoshingizni kiriting: "))
    print("Sizning yoshingiz:", yosh)
except ValueError:
    print("Xatolik: butun son kiritishingiz kerak.")
```

Agar foydalanuvchi `25` kiritsa, qiymat butun songa aylantiriladi. Agar `yigirma besh` kabi son bo‘lmagan matn kiritsa, `int()` funksiyasi `ValueError` yuzaga keltiradi va `except` bloki bajariladi.

Istisno yuz berishi mumkin bo‘lgan kodni imkon qadar kichik `try` blokiga joylashtirish maqsadga muvofiq. Juda katta `try` bloki qaysi amal xatoga sabab bo‘lganini aniqlashni qiyinlashtirishi mumkin.

### 5.2. Bir nechta istisnolarni qayta ishlash

Bitta dastur qismida turli istisnolar yuzaga kelishi mumkin. Masalan, foydalanuvchi kiritgan qiymatni songa aylantirishda `ValueError`, hisoblashda esa `ZeroDivisionError` yuzaga kelishi ehtimoli bor. Bunday vaziyatda har bir istisno uchun alohida `except` blokini yozish mumkin.

**3-misol. Istisnolarni alohida qayta ishlash**

```python
try:
    son = int(input("Son kiriting: "))
    natija = 100 / son
    print("Natija:", natija)
except ValueError:
    print("Xatolik: butun son kiritilmadi.")
except ZeroDivisionError:
    print("Xatolik: nolga bo‘lish mumkin emas.")
```

Bu yerda:

- sonli bo‘lmagan matn kiritilsa, `ValueError` bloki bajariladi;
- `0` kiritilsa, `ZeroDivisionError` bloki bajariladi;
- boshqa xatolik yuz bermasa, hisoblash natijasi chiqariladi.

Bir nechta istisno turini bitta `except` blokida ham tutish mumkin. Buning uchun istisno sinflari kortej ko‘rinishida beriladi.

**4-misol. Bir nechta istisnoni bitta blokda tutish**

```python
try:
    son = int(input("Son kiriting: "))
    natija = 100 / son
    print(natija)
except (ValueError, ZeroDivisionError):
    print("Kiritilgan qiymatni qayta tekshiring.")
```

Agar turli istisnolar uchun bir xil javob yoki tiklash amali kerak bo‘lsa, bu usul qulay. Agar har bir istisnoga turlicha munosabat bildirish zarur bo‘lsa, alohida `except` bloklaridan foydalanish aniqroq bo‘ladi.

Istisnolarni tutish tartibida iyerarxiyani hisobga olish kerak. Avval aniqroq, ya’ni quyi sinflar, keyin umumiyroq ota sinflar yoziladi.

**5-misol. Aniq va umumiy istisnolar tartibi**

```python
try:
    qiymat = int(input("Butun son kiriting: "))
    print(100 / qiymat)
except ValueError:
    print("Qiymatni butun songa aylantirib bo‘lmadi.")
except Exception:
    print("Boshqa kutilmagan xatolik yuz berdi.")
```

`except Exception` umumiyroq istisnolarni tutadi. Shu sababli u aniq istisno bloklaridan keyin yoziladi. Aks holda umumiy blok mos istisnoni oldin tutib, keyingi aniq bloklarning bajarilishiga yo‘l qo‘ymasligi mumkin.

### 5.3. `else` blokidan foydalanish

`try-except` konstruksiyasida `else` bloki ham ishlatilishi mumkin. `else` bloki faqat `try` ichidagi kod istisnosiz bajarilganida ishga tushadi. Agar `try` ichida istisno yuz bersa, `else` bajarilmaydi.

Sintaksis:

```python
try:
    bajariladigan_kod
except IstisnoTuri:
    xatoni_qayta_ishlash
else:
    istisnosiz_holatdagi_kod
```

**6-misol. Hisoblash muvaffaqiyatli bajarilganda xabar chiqarish**

```python
try:
    a = int(input("Birinchi sonni kiriting: "))
    b = int(input("Ikkinchi sonni kiriting: "))
    natija = a / b
except ValueError:
    print("Xatolik: sonli qiymat kiriting.")
except ZeroDivisionError:
    print("Xatolik: ikkinchi son nol bo‘lmasligi kerak.")
else:
    print("Hisoblash muvaffaqiyatli bajarildi.")
    print("Natija:", natija)
```

Ushbu dasturda `else` bloki faqat ikkala qiymat ham songa aylantirilgan va bo‘lish amali xatosiz bajarilgan holatda ishlaydi.

`else` blokidan foydalanish muvaffaqiyatli bajariladigan amallarni xatoni qayta ishlash kodidan ajratib turadi. Bu kodning mantiqiy tuzilishini aniqroq qiladi. Istisno yuzaga kelishi mumkin bo‘lgan amallarni `else` ichiga emas, `try` ichiga joylashtirish kerak.

### 5.4. `finally` blokining vazifasi

`finally` bloki istisno yuz bergan-yuz bermaganidan qat’i nazar, `try` konstruksiyasidan chiqish jarayonida bajariladigan kodni joylashtirish uchun ishlatiladi. U ko‘pincha fayl, ulanish yoki boshqa resurslar bilan ishlash yakunida tozalash amallarini bajarishda qo‘llanadi.

Sintaksis:

```python
try:
    bajariladigan_kod
except IstisnoTuri:
    xatoni_qayta_ishlash
finally:
    yakuniy_amallar
```

**7-misol.** **`finally`** **blokining bajarilishi**

```python
try:
    son = int(input("Son kiriting: "))
    natija = 100 / son
    print("Natija:", natija)
except ValueError:
    print("Noto‘g‘ri qiymat kiritildi.")
except ZeroDivisionError:
    print("Nolga bo‘lish mumkin emas.")
finally:
    print("Dastur qismi yakunlandi.")
```

Bu misolda foydalanuvchi qanday qiymat kiritishidan qat’i nazar, boshqaruv ushbu konstruksiyadan chiqayotganda `finally` blokidagi xabar bajariladi.

**8-misol. Fayl bilan ishlashda resursni yopish**

```python
fayl = None

try:
    fayl = open("ma_lumot.txt", "r", encoding="utf-8")
    matn = fayl.read()
    print(matn)
except FileNotFoundError:
    print("Ko‘rsatilgan fayl topilmadi.")
finally:
    if fayl is not None:
        fayl.close()
        print("Fayl yopildi.")
```

Ushbu misolda fayl ochilgan bo‘lsa, `finally` blokida yopiladi. Agar fayl ochilmagan bo‘lsa, `fayl` qiymati `None` bo‘lib qoladi va yopish amali bajarilmaydi.

Amaliy Python dasturlarida fayllar bilan ishlashda `with open(...)` kontekst menejeridan foydalanish ko‘pincha qulayroq va xavfsizroq hisoblanadi. `with` bloki tugaganda fayl avtomatik yopiladi:

```python
try:
    with open("ma_lumot.txt", "r", encoding="utf-8") as fayl:
        matn = fayl.read()
        print(matn)
except FileNotFoundError:
    print("Fayl topilmadi.")
```

Demak, `finally` umumiy yakuniy amallar uchun foydali, `with` esa qo‘llab-quvvatlanadigan resurslarni boshqarishda maxsus va afzal mexanizm bo‘lishi mumkin.

### 5.5. Istisno obyektidan ma’lumot olish

`except` blokida `as` kalit so‘zi yordamida yuzaga kelgan istisno obyektini o‘zgaruvchiga biriktirish mumkin. Bu obyekt xatolik haqida qo‘shimcha ma’lumot beradi.

Sintaksis:

```python
try:
    bajariladigan_kod
except IstisnoTuri as xato:
    print(xato)
```

**9-misol. Istisno xabarini chiqarish**

```python
try:
    son = int("abc")
except ValueError as xato:
    print("Istisno turi:", type(xato).__name__)
    print("Xatolik tafsiloti:", xato)
```

Natija taxminan quyidagicha bo‘ladi:

```text
Istisno turi: ValueError
Xatolik tafsiloti: invalid literal for int() with base 10: 'abc'
```

Istisno obyektidan foydalanish xatolikni foydalanuvchiga tushunarli shaklda ko‘rsatish, jurnalga yozish yoki diagnostika qilish uchun foydali.

**10-misol. Xatolik ma’lumotini funksiyadan qaytarish**

```python
def sonni_tekshirish(matn):
    try:
        return int(matn)
    except ValueError as xato:
        print("Qiymatni songa aylantirishda xatolik:", xato)
        return None

natija = sonni_tekshirish("abc")

if natija is None:
    print("Son olinmadi.")
else:
    print("Kiritilgan son:", natija)
```

Bu misolda istisno funksiya ichida tutib olinadi va xatolik holati `None` qiymati orqali chaqiruvchi kodga bildiriladi. Bunday yondashuvni tanlashda `None` haqiqiy natija sifatida ishlatilmasligiga va chaqiruvchi kod bu holatni tekshirishiga e’tibor berish kerak.

### 5.6. `raise` operatori yordamida istisno yuzaga keltirish

Python’da `raise` operatori orqali istisnoni ataylab yuzaga keltirish mumkin. Bu dasturda noto‘g‘ri yoki ruxsat etilmagan holat aniqlanganda, bajarilishni to‘xtatish yoki xatolikni yuqori darajadagi kodga yetkazish uchun ishlatiladi.

Sintaksis:

```python
raise IstisnoTuri("Xatolik haqida xabar")
```

**11-misol. Noto‘g‘ri qiymat uchun istisno yuzaga keltirish**

```python
yosh = -5

if yosh < 0:
    raise ValueError("Yosh manfiy bo‘lishi mumkin emas.")

print("Yosh:", yosh)
```

Bu kodda yosh manfiy bo‘lgani sababli `ValueError` yuzaga keltiriladi. Istisno qayta ishlanmasa, dastur bajarilishi xatolik bilan yakunlanadi.

**12-misol. Funksiya ichida qiymatni tekshirish**

```python
def kvadrat_ildiz_uchun_tekshir(son):
    if son < 0:
        raise ValueError("Manfiy son uchun haqiqiy kvadrat ildiz aniqlanmagan.")
    return son ** 0.5

try:
    natija = kvadrat_ildiz_uchun_tekshir(-9)
    print("Natija:", natija)
except ValueError as xato:
    print("Hisoblash bajarilmadi:", xato)
```

Bu yondashuvda funksiya o‘ziga berilgan qiymatning yaroqliligini tekshiradi. Noto‘g‘ri qiymat olinsa, u natija qaytarish o‘rniga istisno yuzaga keltiradi. Chaqiruvchi kod esa ushbu istisnoni kerakli darajada qayta ishlashi mumkin.

`raise` operatori joriy istisnoni qayta yuzaga chiqarish uchun ham ishlatiladi. Masalan:

```python
try:
    son = int("abc")
except ValueError:
    print("Qiymatni qayta ishlashda xatolik aniqlandi.")
    raise
```

Bu yerda `raise` dan keyin istisno turi ko‘rsatilmagan. Natijada ayni `except` blokiga sabab bo‘lgan istisno o‘zgarishsiz qayta yuzaga chiqariladi. Istisnoni boshqa qatlamda qayta ishlash talab etilganda bu usul qo‘llanadi.

### 5.7. Istisnolarni qayta ishlashda keng tarqalgan xatolar

Istisnolarni qayta ishlash dastur ishonchliligini oshiradi, biroq noto‘g‘ri qo‘llansa, muammolarni yashirishi yoki yangi xatolarni keltirib chiqarishi mumkin.

**1. Barcha istisnolarni sababsiz tutish**

Quyidagi kod tavsiya etilmaydi:

```python
try:
    natija = 10 / 0
except:
    print("Xatolik yuz berdi.")
```

Tur ko‘rsatilmagan `except:` juda keng doiradagi istisnolarni, jumladan dastur ishini to‘xtatish bilan bog‘liq ayrim holatlarni ham tutishi mumkin. Natijada muhim boshqaruv signallari yashiriladi. Imkon qadar kutilayotgan aniq istisno turini ko‘rsatish kerak.

**2. Istisnoni jim yutib yuborish**

```python
try:
    natija = 10 / 0
except ZeroDivisionError:
    pass
```

`pass` istisno yuz berganini bildirmasdan davom etishga olib keladi. Agar xatolikni e’tiborsiz qoldirish aniq asoslanmagan bo‘lsa, bu yondashuv muammoni aniqlashni qiyinlashtiradi. Zarur bo‘lsa, xatolik jurnalga yozilishi yoki foydalanuvchiga tushuntirilishi kerak.

**3. Juda umumiy** **`try`** **blokidan foydalanish**

Bir nechta mustaqil amalni katta `try` blokiga joylashtirish xatolik qaysi amalda yuz berganini aniqlashni qiyinlashtiradi. `try` bloki faqat tegishli istisno yuz berishi mumkin bo‘lgan amallarni qamrab olishi maqsadga muvofiq.

**4. Noto‘g‘ri istisno turini tutish**

Masalan, `int("abc")` amali `ValueError` yuzaga keltiradi. Uni faqat `TypeError` bilan tutishga urinish kutilgan natijani bermaydi. Istisno turi bajarilayotgan amal va uning mumkin bo‘lgan xatoliklariga mos bo‘lishi kerak.

**5. Umumiy istisnoni aniq istisnodan oldin yozish**

`except Exception` ko‘plab odatiy istisnolarni qamrab oladi. Shu sababli u aniq istisnolar uchun yozilgan bloklardan keyin joylashtirilishi kerak.

**6. Xatolik xabarini noto‘g‘ri talqin qilish**

Istisno xabarini shunchaki foydalanuvchiga chiqarish yetarli bo‘lmasligi mumkin. Dasturchi istisno turini, tracebackni va muammoning asl sababini tahlil qilishi zarur. Foydalanuvchiga esa ichki texnik tafsilotlarni oshkor qilmaydigan, tushunarli xabar berish lozim.

**7. Istisnoni noto‘g‘ri joyda qayta yuzaga chiqarish**

Istisnoni tutib, keyin yangi istisno bilan almashtirishda asl sabab yo‘qolib qolmasligi kerak. Zarur hollarda asl istisnoni saqlash va istisnolarni zanjirlash mexanizmlaridan foydalanish keyingi boblarda batafsil ko‘rib chiqiladi.

### Bob bo‘yicha xulosa

Python’da istisnolarni qayta ishlashning asosiy vositasi `try-except` konstruksiyasidir. `try` blokida istisno yuz berishi mumkin bo‘lgan kod, `except` blokida esa muayyan istisnoga javob beruvchi amallar yoziladi. Bir nechta istisno turini alohida bloklarda yoki bitta kortej orqali qayta ishlash mumkin. Aniq istisnolar umumiy istisnolardan oldin ko‘rsatilishi lozim.

`else` bloki `try` ichidagi kod istisnosiz bajarilganda, `finally` bloki esa konstruksiyadan chiqish jarayonida yakuniy amallarni bajarish uchun ishlatiladi. `except ... as xato` shakli istisno obyektidan ma’lumot olish imkonini beradi. `raise` operatori esa dastur qoidalariga zid holat aniqlanganda istisnoni ataylab yuzaga keltirish yoki qayta chiqarish uchun xizmat qiladi.

Istisnolarni qayta ishlashda aniq turdagi istisnolarni tutish, xatolarni sababsiz yashirmaslik, `try` blokini ixcham saqlash va resurslarni to‘g‘ri boshqarish muhim hisoblanadi.

### O‘z-o‘zini tekshirish savollari

1. `try` va `except` bloklarining vazifalari nimadan iborat?
2. Nima uchun aniq istisnolar umumiy `Exception` blokidan oldin yozilishi kerak?
3. `else` bloki qachon bajariladi?
4. `finally` blokining vazifasi nimadan iborat va u `with` konstruksiyasidan nimasi bilan farq qiladi?
5. `raise` operatori nima uchun ishlatiladi va istisno qanday qayta yuzaga chiqariladi?
6. Nima uchun barcha istisnolarni sababsiz tutish yoki ularni `pass` bilan yashirish tavsiya etilmaydi?

### Amaliy topshiriqlar

**1-topshiriq.** Foydalanuvchidan ikkita son qabul qiluvchi va ularning bo‘linmasini hisoblovchi dastur tuzing. Noto‘g‘ri matn kiritilishi hamda nolga bo‘lish holatlarini alohida qayta ishlang.

**2-topshiriq.** Foydalanuvchidan yoshini so‘rang. Kiritilgan qiymat butun son bo‘lmasa `ValueError` ni tuting. Yosh manfiy bo‘lsa, `raise ValueError` orqali xatolik yuzaga keltiring.

**3-topshiriq.** Ro‘yxat indeksini foydalanuvchidan qabul qiling. Indeks noto‘g‘ri turda yoki ro‘yxat chegarasidan tashqarida bo‘lsa, tegishli istisnolarni qayta ishlang.

**4-topshiriq.** Sonni songa bo‘lish dasturini `try`, `except` va `else` bloklari yordamida tuzing. `else` blokida faqat muvaffaqiyatli hisoblash natijasini chiqaring.

**5-topshiriq.** Faylni ochish va o‘qish dasturini yozing. Fayl topilmagan holatni qayta ishlang. Fayl resursining to‘g‘ri yopilishini `with` yoki `finally` yordamida ta’minlang.

**6-topshiriq.** Bir nechta istisno turini bitta `except` blokida tutadigan dastur tuzing. So‘ng uni alohida `except` bloklari bilan qayta yozing va ikki yondashuvni taqqoslang.

**7-topshiriq.** Istisno obyektini `as` orqali qabul qiling. Uning sinf nomi va xabarini ekranga chiqaring. Xatolik xabarini foydalanuvchiga tushunarli shaklda qayta ifodalang.

**8-topshiriq.** Uchta funksiyadan tashkil topgan kichik dastur yarating. Ichki funksiyada istisno yuzaga keltiring, o‘rta qatlamda uni qayta ishlang yoki qayta chiqaring, asosiy qismda esa foydalanuvchiga yakuniy xabar bering.

---

## 6-bob. Yakuniy amaliy mashg‘ulot va bilimlarni mustahkamlash

### Bobning maqsadi

Ushbu bobning maqsadi — modul va paketlar bilan ishlash hamda istisnolarni qayta ishlash bo‘yicha olingan bilimlarni yagona amaliy dasturda qo‘llash. Mashg‘ulotlar Python funksiyalari, modullar, standart va tashqi kutubxonalar, `try-except`, `else` va `finally` konstruksiyalariga asoslanadi. Sinflar yaratish yoki sinflardan voris olish talab qilinmaydi.

Bob yakunida talaba dastur kodini bir nechta modulga ajrata olishi, tayyor kutubxonani ulashi, foydalanuvchi kiritgan ma’lumotni tekshirishi va kutiladigan istisnolarni boshqarishi kerak.

### 6.1. Bir nechta moduldan tashkil topgan dastur yaratish

Modulli dasturda turli vazifalar alohida fayllarga ajratiladi. Quyidagi oddiy kalkulyator misolida hisoblash funksiyalari bitta modulda, foydalanuvchi bilan muloqot esa asosiy faylda saqlanadi.

Loyiha tuzilishi:

```text
kalkulyator/
├── amallar.py
└── main.py
```

`amallar.py`:

```python
def qoshish(a, b):
    return a + b

def bolish(a, b):
    return a / b
```

`main.py`:

```python
from amallar import qoshish, bolish

try:
    a = float(input("Birinchi son: "))
    b = float(input("Ikkinchi son: "))
    print("Yig‘indi:", qoshish(a, b))
    print("Bo‘linma:", bolish(a, b))
except ValueError:
    print("Xatolik: sonli qiymat kiriting.")
except ZeroDivisionError:
    print("Xatolik: nolga bo‘lish mumkin emas.")
```

Muhokama: `amallar.py` hisoblash uchun javob beradi; `main.py` esa ma’lumot kiritish, natijani chiqarish va istisnolarni boshqaradi. Bu vazifalarni ajratish kodni tushunish va sinashni osonlashtiradi.

### 6.2. Tashqi kutubxonani loyihaga ulash

Tashqi paketdan foydalanish uchun uni tegishli Python muhitiga o‘rnatish kerak. Misol sifatida HTTP so‘rovlar bilan ishlashga mo‘ljallangan `requests` kutubxonasi olinadi.

Terminalda:

```bash
python -m pip install requests
```

Kutubxonadan foydalanish:

```python
import requests

try:
    javob = requests.get("https://example.com", timeout=5)
    javob.raise_for_status()
except requests.exceptions.RequestException as xato:
    print("So‘rov bajarilmadi:", xato)
else:
    print("HTTP holat kodi:", javob.status_code)
finally:
    print("So‘rovni tekshirish yakunlandi.")
```

Bu dasturda `timeout` javobni kutish vaqtini chegaralaydi. `raise_for_status()` HTTP xatolik holatlarida istisno yuzaga keltirishi mumkin. `RequestException` esa `requests` kutubxonasiga oid keng tarqalgan so‘rov xatolarini qamrab oladi. Internet aloqasi mavjud bo‘lmasa, xatolik xabari chiqishi mumkin.

### 6.3. Foydalanuvchi ma’lumotlarini tekshirish

Kiritilgan ma’lumotni tekshirish ikki bosqichda amalga oshiriladi: avval qiymat kerakli turga aylantiriladi, so‘ng uning mantiqiy chegaralari nazorat qilinadi.

```python
def bahoni_olish():
    while True:
        try:
            ball = float(input("Ballni kiriting (0–100): "))
            if not 0 <= ball <= 100:
                print("Ball 0 dan 100 gacha bo‘lishi kerak.")
                continue
        except ValueError:
            print("Iltimos, son kiriting.")
        else:
            return ball

ball = bahoni_olish()
print("Qabul qilingan ball:", ball)
```

`while` sikli noto‘g‘ri qiymat kiritilganda foydalanuvchiga qayta urinish imkonini beradi. `else` bloki faqat `try` bloki istisnosiz yakunlanganda bajariladi. Ushbu misolda sinflar va vorislik ishlatilmagan.

### 6.4. `try-except`, `else` va `finally` bilan ishlash

Quyidagi misol fayldan ma’lumot o‘qish jarayonidagi uch xil holatni ko‘rsatadi: fayl topilmasligi, muvaffaqiyatli o‘qish va yakuniy xabar.

```python
try:
    with open("natijalar.txt", "r", encoding="utf-8") as fayl:
        matn = fayl.read()
except FileNotFoundError:
    print("natijalar.txt fayli topilmadi.")
except PermissionError:
    print("Faylni o‘qish uchun ruxsat yo‘q.")
else:
    print("Fayl muvaffaqiyatli o‘qildi:")
    print(matn)
finally:
    print("Faylni o‘qish amali yakunlandi.")
```

`with` konstruksiyasi fayl ochilgan bo‘lsa, blok yakunlanganda uni yopishni ta’minlaydi. `finally` esa yakuniy xabarni chiqaradi. Shuni yodda tutish kerakki, `finally` bloki ishlashi barcha istisnolar qayta ishlanganini anglatmaydi.

### 6.5. Kompleks amaliy loyiha: talabalar ballarini hisoblash

**Loyiha vazifasi:** foydalanuvchidan talaba ismi va ballini olish, ballni tekshirish, bahoni aniqlash hamda natijani ekranga chiqarish. Loyiha ikkita moduldan tashkil topadi.

Loyiha tuzilishi:

```text
talaba_baholash/
├── baholash.py
└── main.py
```

`baholash.py`:

```python
def bahoni_aniqlash(ball):
    if not 0 <= ball <= 100:
        raise ValueError("Ball 0 dan 100 gacha bo‘lishi kerak.")

    if ball >= 86:
        return "A’lo"
    elif ball >= 71:
        return "Yaxshi"
    elif ball >= 56:
        return "Qoniqarli"
    return "Qoniqarsiz"
```

`main.py`:

```python
from baholash import bahoni_aniqlash

def main():
    ism = input("Talaba ismi: ").strip()

    if not ism:
        print("Talaba ismi bo‘sh bo‘lmasligi kerak.")
        return

    try:
        ball = float(input("Talaba balli (0–100): "))
        baho = bahoni_aniqlash(ball)
    except ValueError as xato:
        print("Ma’lumot xatosi:", xato)
    else:
        print("Talaba:", ism)
        print("Ball:", ball)
        print("Baho:", baho)
    finally:
        print("Tekshirish yakunlandi.")

if __name__ == "__main__":
    main()
```

**Izoh:** ballni bahoga aylantirish chegaralari ushbu mashg‘ulot uchun namunaviy qabul qilingan. Ta’lim muassasasining amaldagi baholash mezonlari boshqacha bo‘lsa, shartlar mos ravishda o‘zgartiriladi.

Sinash uchun quyidagi holatlarni tekshiring:

| Kiritilgan ball | Kutiladigan natija           |
| --------------- | ---------------------------- |
| 95              | A’lo                         |
| 75              | Yaxshi                       |
| 60              | Qoniqarli                    |
| 40              | Qoniqarsiz                   |
| -5              | Qiymat chegaradan tashqarida |
| 120             | Qiymat chegaradan tashqarida |
| abc             | Sonli qiymat kiritilmagan    |

**Mustaqil kengaytirish:** dasturni ketma-ket bir nechta talaba ma’lumotini qabul qiladigan qilib o‘zgartiring. Natijalarni ro‘yxatda saqlang va o‘rtacha ballni hisoblang. Zarur bo‘lsa, natijalarni matnli faylga yozish imkoniyatini qo‘shing.

### 6.6. Nazorat savollari va mustaqil topshiriqlar

**Nazorat savollari**

1. Modul va paket o‘rtasidagi asosiy farq nimada?
2. Tashqi kutubxona `pip` yordamida qanday o‘rnatiladi?
3. Virtual muhitdan foydalanishning afzalligi nimada?
4. `else` va `finally` bloklarining farqi nimada?
5. Nima uchun `except:` dan ehtiyotkorlik bilan foydalanish kerak?
6. Modulli dasturda istisnolarni qaysi qismda qayta ishlash qulay?

**Mustaqil topshiriqlar**

1. Uchta arifmetik amal bajaruvchi funksiyalardan iborat modul yarating va ularni asosiy dasturda chaqiring.
2. Sonni songa bo‘lish dasturini tuzing. `ValueError` va `ZeroDivisionError` holatlarini alohida qayta ishlang.
3. Foydalanuvchidan ro‘yxat indeksini qabul qilib, `IndexError` holatini qayta ishlang.
4. `random` modulidan foydalanib tasodifiy son hosil qiladigan dastur tuzing.
5. `requests` kutubxonasini o‘rnating va HTTP so‘rov xatolarini qayta ishlang.
6. Fayldan matn o‘qiydigan dastur tuzing. Fayl mavjud bo‘lmasa, tushunarli xabar chiqaring.
7. Kompleks loyihaga talabalar sonini ko‘paytirish va o‘rtacha ballni hisoblash funksiyasini qo‘shing.
8. Kompleks loyihadagi har bir modulning vazifasini izohlab, kamida beshta sinov holatini yozing.

### 6.7. Bilimlarni baholash mezonlari

Quyidagi mezonlar amaliy mashg‘ulotni 100 ballik tizimda baholash uchun namunaviy tavsiya sifatida beriladi.

| Baholash mezoni                               | Ball    |
| --------------------------------------------- | ------- |
| Modul va funksiyalarni to‘g‘ri tashkil etish  | 20      |
| Import va kutubxonalardan to‘g‘ri foydalanish | 15      |
| Ma’lumotlarni tekshirish                      | 20      |
| Istisnolarni to‘g‘ri qayta ishlash            | 25      |
| Dastur natijalarini sinash va izohlash        | 20      |
| **Jami**                                      | **100** |

### Qo‘llanma bo‘yicha yakuniy xulosa

Ushbu qo‘llanmada Python modullari va paketlari, standart va tashqi kutubxonalarni ulash, xatoliklarni aniqlash hamda `try-except`, `else`, `finally` va `raise` vositalari bilan istisnolarni boshqarish o‘rganildi. Yakuniy mashg‘ulotda bu bilimlar kichik modulli loyihaga birlashtirildi.

Qo‘llanma kirish darajasidagi talabalar uchun mo‘ljallangan bo‘lib, maxsus istisno sinflari yaratish va sinflardan voris olish kabi keyingi bosqich mavzularini talab qilmaydi. O‘zlashtirilgan ko‘nikmalar keyinchalik fayllar, ma’lumotlar bazalari va boshqa dasturiy tizimlar bilan ishlashda asos bo‘lib xizmat qiladi.
