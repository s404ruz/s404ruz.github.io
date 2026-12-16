---
title: "Funksiyalar (def) va kodni mantiqiy qismlarga ajratish"
course: "dasturlash-asoslari"
kind: "mavzu"
number: 8
slug: "8-mavzu"
notionId: "40cbf1d8-d31f-81eb-8852-f7d81aa2412c"
updated: "2026-11-23T07:27:00.000Z"
---

## Mundarija:

1. Funksiya nima uchun kerak? — takrorlanuvchi kod muammosi, `def` va funksiya tuzilishi, chaqiruvlar steki va freym, lokal o'zgaruvchilar.
2. Parametr, argument va `return` — parametr va argument farqi, pozitsion uzatish, `print` va `return` farqi, `None`, bir nechta qiymat qaytarish.
3. Argument turlari — kalitli uzatish, standart qiymatli parametrlar, `*args` va `**kwargs`, argumentlarni `*` va `**` bilan ochib uzatish.
4. Xotirada nima sodir bo'ladi? — o'zgaruvchi nom sifatida, obyekt (identifikator, tur, qiymat), `is` va `==`, obyektga havola orqali uzatish, o'zgarmas va o'zgaruvchan obyektlar.
5. O'zgarmas tuzilmalar parametr sifatida — `int`, `str`, `tuple` parametrlari, yangi obyekt hosil bo'lishi, tuple ichidagi `list`, natijani `return` bilan qaytarish.
6. O'zgaruvchan tuzilmalar parametr sifatida — `list`, `dict`, `set` ni joyida o'zgartirish va qayta tayinlash farqi, `+=`, yon ta'sir, joyida o'zgartirish yoki yangi obyekt qaytarish.
7. Asl ma'lumotni himoya qilish — nusxa olish, sayoz va chuqur nusxa (`copy`, `deepcopy`), standart qiymat tuzog'i va `None` naqshi.
8. Tipik xatolar, nazorat savollari va amaliy topshiriqlar — xatolar jadvallari, funksiya ichidagi o'zgarish tashqariga ta'sir qilishini aniqlash qoidasi, umumiy savollar va topshiriqlar.
9. Yechilgan amaliy masalalar — to'qqizta masala: yangi ro'yxat qaytarish, joyida o'chirish, lug'at va to'plam bilan ishlash, `deepcopy`, xatolarni topish, mini-loyiha.

## 1-bo'lim. Funksiya nima uchun kerak?

### 1.1. Muammo: takrorlanuvchi kod

Do'konda uchta mahsulotga 15% chegirma qo'llab, yakuniy narxni chiqarish kerak. Hozirgi bilimlarimiz bilan dastur quyidagicha yoziladi:

```python
narx1 = 120000
print("Yakuniy narx:", narx1 - narx1 * 15 / 100)

narx2 = 80000
print("Yakuniy narx:", narx2 - narx2 * 15 / 100)

narx3 = 45000
print("Yakuniy narx:", narx3 - narx3 * 15 / 100)
```

Natija:

```javascript
Yakuniy narx: 102000.0
Yakuniy narx: 68000.0
Yakuniy narx: 38250.0
```

Dastur to'g'ri ishlaydi, lekin uchta savol tug'iladi:

1. Chegirma 15% dan 20% ga o'zgarsa, nechta joyni tuzatish kerak? (Uchta. Mahsulot 1000 ta bo'lsa, 1000 ta.)
2. Bitta joyda xato qilib qo'ysak, dastur qaysi mahsulotda noto'g'ri hisoblayotganini qanday topamiz?
3. Bir xil mantiq har safar qayta yozilsa, dasturni o'qish osonmi?

Demak, **bir xil amalni bir marta yozib, kerak bo'lganda qayta-qayta ishlatish** usuli kerak.

### 1.2. Javob: funksiya

> **Funksiya** — nom berilgan, qayta ishlatish mumkin bo'lgan kod bloki. U faqat chaqirilgandagina bajariladi.

Yuqoridagi dasturni funksiya bilan yozamiz:

```python
def chegirma_bilan(narx):
    print("Yakuniy narx:", narx - narx * 15 / 100)

chegirma_bilan(120000)
chegirma_bilan(80000)
chegirma_bilan(45000)
```

Natija oldingisi bilan bir xil. Endi chegirma foizi faqat **bitta joyda** turibdi.

Bu yerda `narx` nima ekani va qavs ichiga yozilgan qiymat qanday uzatilishi 2-bo'limda batafsil tushuntiriladi. Hozircha asosiy g'oyani tushunish kifoya: kod bir marta yoziladi, ko'p marta chaqiriladi.

Funksiya talabalarga yangi emas. `print()`, `len()`, `input()`, `range()` ham funksiyalar. Ularning ichki kodini biz yozmaganmiz, faqat nomi bilan chaqirganmiz. Endi shunday funksiyalarni o'zimiz yaratishni o'rganamiz.

### 1.3. Funksiyaning tuzilishi

```python
def salomlash():
    print("Salom!")
```

| Qism              | Vazifasi                                                                      |
| ----------------- | ----------------------------------------------------------------------------- |
| `def`             | Funksiya e'lon qilinayotganini bildiruvchi kalit so'z (_define_ — ta'riflash) |
| `salomlash`       | Funksiya nomi. Chaqirishda shu nom ishlatiladi                                |
| `()`              | Qavslar. Parametrlar shu yerga yoziladi (hozircha bo'sh)                      |
| `:`               | Funksiya sarlavhasi tugadi, tana boshlanadi                                   |
| Surilgan qatorlar | Funksiya tanasi. 4 ta probel bilan suriladi                                   |

**Muhim qoida:** `def` funksiyani faqat **ta'riflaydi**, bajarmaydi. Yuqoridagi kodni ishga tushirsak, ekranda hech narsa chiqmaydi. Funksiya bajarilishi uchun uni **chaqirish** kerak:

```python
def salomlash():
    print("Salom!")

salomlash()
salomlash()
```

Natija:

```javascript
Salom!
Salom!
```

### 1.4. Funksiya chaqirilganda xotirada nima sodir bo'ladi?

Funksiya chaqirilganda dastur "boshqa joyga o'tib, keyin qaytib keladi". Savol: u qayerga qaytishni qanday biladi?

Bu savolga **chaqiruvlar steki** (_call stack_) javob beradi. Stek — xotiraning maxsus qismi bo'lib, "oxirgi kirgan birinchi chiqadi" (LIFO) tamoyilida ishlaydi, xuddi bir-birining ustiga qo'yilgan likopchalar kabi.

Funksiya chaqirilganda interpretator:

1. stekka yangi **freym** (_frame_) joylaydi. Unda funksiyaning lokal o'zgaruvchilari va qaytish manzili saqlanadi;
2. boshqaruvni funksiya tanasiga o'tkazadi;
3. funksiya tugagach, freymni stekdan **o'chiradi** va chaqirilgan joydan davom etadi.

Ichma-ich chaqiruvda buni kuzatamiz:

```python
def b():
    print("b boshlandi")
    print("b tugadi")

def a():
    print("a boshlandi")
    b()
    print("a tugadi")

a()
```

Natija:

```javascript
a boshlandi
b boshlandi
b tugadi
a tugadi
```

Stekning holati:

| Qadam                       | Stek (pastdan yuqoriga) |
| --------------------------- | ----------------------- |
| Dastur boshlandi            | `[asosiy dastur]`       |
| `a()` chaqirildi            | `[asosiy dastur, a]`    |
| `a` ichida `b()` chaqirildi | `[asosiy dastur, a, b]` |
| `b` tugadi                  | `[asosiy dastur, a]`    |
| `a` tugadi                  | `[asosiy dastur]`       |

Stek bilan bog'liq muhim natija bor. Funksiya tugaganda uning freymi o'chiriladi, demak **lokal o'zgaruvchilar ham yo'qoladi**:

```python
def hisobla():
    x = 10
    print(x)

hisobla()
print(x)
```

Natija:

```javascript
10
NameError: name 'x' is not defined
```

`x` faqat `hisobla()` freymi ichida mavjud edi. Freym o'chgach, `x` ham yo'q bo'ldi. Bu qoida 4–7-bo'limlarda ma'lumotlar tuzilmalarini uzatishni tushunishda asosiy rol o'ynaydi.

### 1.5. Taqqoslash

| Mezon              | Funksiyasiz                            | Funksiya bilan                          |
| ------------------ | -------------------------------------- | --------------------------------------- |
| Kod takrorlanishi  | Har safar qayta yoziladi               | Bir marta yoziladi                      |
| O'zgartirish       | Barcha nusxalarni topib tuzatish kerak | Bitta joyni tuzatish kifoya             |
| Xatoni topish      | Qiyin                                  | Xato bitta joyda lokalizatsiya qilinadi |
| O'qilishi          | Mantiq yig'indi ichida yo'qoladi       | Nom vazifani anglatadi                  |
| Alohida tekshirish | Mumkin emas                            | Funksiyani alohida sinash mumkin        |

### 1.6. Bu bo'limda ataylab qoldirilganlar

| Mavzu                                                | Qaysi bo'limda |
| ---------------------------------------------------- | -------------- |
| Parametr va argument tushunchalari                   | 2-bo'lim       |
| `return` bilan qiymat qaytarish                      | 2-bo'lim       |
| Argument turlari (kalitli, standart, `*args`)        | 3-bo'lim       |
| O'zgaruvchi nima ekani va xotirada qanday saqlanishi | 4-bo'lim       |

### 1.7. Nazorat savollari

1. Funksiya nima va nima uchun kerak?
2. `def` kalit so'zi funksiyani bajaradimi yoki ta'riflaydimi?
3. Chaqiruvlar steki nima? Nima uchun u "oxirgi kirgan birinchi chiqadi" tamoyilida ishlaydi?
4. Funksiya ichida e'lon qilingan o'zgaruvchi nega funksiyadan tashqarida ishlamaydi?
5. Siz ishlatgan qaysi tayyor funksiyalarni bilasiz?

### 1.8. Amaliy topshiriqlar

1. Ekranga "Dasturlashga xush kelibsiz!" yozuvini chiqaruvchi funksiya yarating va uni 3 marta chaqiring.
2. Ekranga 20 ta `*` belgisidan iborat chiziq chizuvchi `chiziq()` funksiyasini yozing. Uni matn tepasida va pastida ishlating.
3. `c()` funksiyasi `b()` ni, `b()` funksiyasi `a()` ni chaqirsin. Har biri boshida va oxirida xabar chiqarsin. Natijani oldindan taxmin qilib, so'ng dasturni ishga tushirib tekshiring va stek holatini jadval ko'rinishida yozing.
4. Funksiya ichida o'zgaruvchi yarating va uni tashqarida chiqarishga urining. Xato xabarini o'qib, sababini izohlang.

## 2-bo'lim. Parametr, argument va `return`

### 2.1. Muammo: funksiyaga ma'lumot qanday beriladi?

1-bo'limdagi `salomlash()` funksiyasi har safar bir xil matn chiqaradi. Turli kishilarga murojaat qilmoqchi bo'lsak-chi: "Salom, Ali!", "Salom, Vali!"? Har bir ism uchun alohida funksiya yozish yana kodning takrorlanishiga olib keladi.

Aslida bu muammoni 1.2-bo'limda `chegirma_bilan(narx)` funksiyasida allaqachon uchratgan edik: u turli narxlar bilan ishladi. Endi uni rasmiy ko'rib chiqamiz. Ikkita savol bor:

1. Funksiyaga tashqaridan ma'lumotni qanday berish mumkin?
2. Funksiya hisoblagan natijani tashqariga qanday qaytarish mumkin?

Birinchi savoldan boshlaymiz.

### 2.2. Javob: parametr va argument

> **Parametr** — funksiyani ta'riflashda qavs ichida yoziladigan nom. U funksiya qabul qiladigan ma'lumot uchun "o'rin" vazifasini bajaradi.  
> **Argument** — funksiyani chaqirishda qavs ichida uzatiladigan haqiqiy qiymat.

```python
def salomlash(ism):
    print("Salom,", ism + "!")

salomlash("Ali")
salomlash("Vali")
```

Natija:

```javascript
Salom, Ali!
Salom, Vali!
```

Bu yerda `ism` — parametr, `"Ali"` va `"Vali"` — argumentlar.

| Tushuncha | Qayerda yoziladi   | Misolda           |
| --------- | ------------------ | ----------------- |
| Parametr  | `def` sarlavhasida | `ism`             |
| Argument  | Chaqirish qatorida | `"Ali"`, `"Vali"` |

Eslab qolish uchun: parametr — qolip (bo'sh o'rin), argument — unga joylashadigan qiymat.

**Xotirada nima sodir bo'ladi?** `salomlash("Ali")` chaqirilganda 1.4-bo'limdagi jarayon takrorlanadi, faqat bitta qo'shimcha qadam bilan:

1. Stekda yangi freym yaratiladi.
2. Freym ichida parametr nomi bilan lokal o'zgaruvchi (`ism`) hosil bo'ladi.
3. Unga argument qiymati beriladi, xuddi `ism = "Ali"` yozilgandek.
4. Funksiya tanasi bajariladi.
5. Funksiya tugagach, freym (va u bilan `ism`) o'chiriladi.

Demak, **parametr — funksiya freymi ichidagi lokal o'zgaruvchi**, uning qiymati esa har bir chaqiruvda yangidan beriladi.

### 2.3. Argumentlar soni va tartibi

Funksiya bir nechta parametr qabul qilishi mumkin. Ular vergul bilan ajratiladi:

```python
def yuza(eni, boyi):
    print("Yuza:", eni * boyi)

yuza(5, 3)
```

Natija:

```javascript
Yuza: 15
```

Argumentlar parametrlarga **o'z o'rniga qarab** biriktiriladi: birinchi argument birinchi parametrga, ikkinchisi ikkinchisiga. Bunday uzatish **pozitsion uzatish** deyiladi.

| Parametr | Argument |
| -------- | -------- |
| `eni`    | `5`      |
| `boyi`   | `3`      |

Tartib muhim ekanini bo'lish amali ko'rsatadi:

```python
def bol(a, b):
    print(a / b)

bol(10, 2)
bol(2, 10)
```

Natija:

```javascript
5.0
0.2
```

Argumentlar soni parametrlar soniga teng bo'lishi shart. Aks holda Python xato beradi:

```python
yuza(5)
yuza(5, 3, 2)
```

Natija:

```javascript
TypeError: yuza() missing 1 required positional argument: 'boyi'
TypeError: yuza() takes 2 positional arguments but 3 were given
```

Argument sifatida nafaqat qiymat, balki o'zgaruvchi yoki ifoda ham yozish mumkin. Python avval ifodani hisoblaydi, so'ng **hosil bo'lgan qiymatni** uzatadi:

```python
def ikki_baravar(x):
    print(x * 2)

a = 7
ikki_baravar(7)
ikki_baravar(a)
ikki_baravar(2 + 3)
```

Natija:

```javascript
14
14
10
```

| Argument turi | Misol                 | Funksiyaga uzatiladigan qiymat |
| ------------- | --------------------- | ------------------------------ |
| Qiymat        | `ikki_baravar(7)`     | `7`                            |
| O'zgaruvchi   | `ikki_baravar(a)`     | `a` ning qiymati, ya'ni `7`    |
| Ifoda         | `ikki_baravar(2 + 3)` | hisoblangan `5`                |

Parametr nomi (`x`) va argument sifatida berilgan o'zgaruvchi nomi (`a`) bir xil bo'lishi shart emas.

### 2.4. Muammo: funksiya natijasini ishlatish

Endi ikkinchi savol. Kvadratni hisoblovchi funksiya yozamiz va natijani keyingi hisobda ishlatmoqchimiz:

```python
def kvadrat(x):
    print(x * x)

natija = kvadrat(4)
print("natija =", natija)
print(natija + 1)
```

Natija:

```javascript
16
natija = None
TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'
```

`print` qiymatni faqat **ekranga chiqaradi**. Funksiya esa tashqariga hech narsa bermadi, shuning uchun `natija` o'zgaruvchisida `None` turibdi. `None` — "qiymat yo'q" degan ma'noni bildiruvchi maxsus obyekt. Unga `1` ni qo'shib bo'lmaydi.

Kerak bo'lgan narsa: **natijani ekranga chiqarish emas, chaqirilgan joyga qaytarish**.

### 2.5. Javob: `return`

> **`return`** — funksiyani tugatadi va ko'rsatilgan qiymatni funksiya chaqirilgan joyga qaytaradi.

```python
def kvadrat(x):
    return x * x

natija = kvadrat(4)
print(natija)
print(natija + 1)
```

Natija:

```javascript
16
17
```

**Xotirada nima sodir bo'ladi?** `return x * x` bajarilganda:

1. `x * x` hisoblanadi (`16`).
2. Funksiya freymi stekdan o'chiriladi.
3. Funksiya chaqirilgan ifoda (`kvadrat(4)`) o'rniga **qaytarilgan qiymat** (`16`) qo'yiladi.

Shuning uchun funksiya chaqiruvini oddiy qiymat o'rnida ishlatish mumkin:

```python
print(kvadrat(3) + kvadrat(4))
print(kvadrat(kvadrat(2)))
```

Natija:

```javascript
25
16
```

Birinchi qatorda ifoda `kvadrat(3) + kvadrat(4)` → `9 + 16` → `25` tartibida hisoblanadi. Ikkinchi qatorda ichki chaqiruv birinchi bajariladi: `kvadrat(2)` → `4`, keyin `kvadrat(4)` → `16`.

**`return`** **funksiyani tugatadi.** Undan keyingi qatorlar bajarilmaydi:

```python
def tekshir(son):
    if son > 0:
        return "musbat"
    return "musbat emas"

print(tekshir(5))
print(tekshir(-2))
```

Natija:

```javascript
musbat
musbat emas
```

`tekshir(5)` chaqirilganda birinchi `return` bajariladi va funksiya shu yerda tugaydi, ikkinchi `return` ko'rilmaydi.

**`return`** **bo'lmasa-chi?** Funksiya tanasi `return`siz tugasa, Python avtomatik ravishda `None` qaytaradi:

```python
def salomlash(ism):
    print("Salom,", ism + "!")

natija = salomlash("Ali")
print(natija)
```

Natija:

```javascript
Salom, Ali!
None
```

### 2.6. Bir nechta qiymat qaytarish

Ba'zan funksiya bir nechta natija berishi kerak, masalan, sonlar ro'yxatining eng kichigi va eng kattasi. Buning uchun qiymatlar vergul bilan ajratib yoziladi:

```python
def min_max(sonlar):
    return min(sonlar), max(sonlar)

kichik, katta = min_max([4, 9, 1, 7])
print(kichik, katta)
print(min_max([4, 9, 1, 7]))
```

Natija:

```javascript
1 9
(1, 9)
```

Ikkinchi qator haqiqatni ochib beradi: funksiya **bitta obyekt**, ya'ni tuple qaytaradi. Qavssiz yozilgan `min(sonlar), max(sonlar)` tuple hosil qiladi (list va tuple qo'llanmasini eslang). Birinchi qatordagi `kichik, katta = ...` esa tuple'ni ochish (_unpacking_) amali.

Shu misolda `sonlar` parametriga **ro'yxat** uzatildi. Funksiyaga ma'lumotlar tuzilmalarini uzatishning o'ziga xos qoidalari bor, ular 5–7-bo'limlarda alohida o'rganiladi.

### 2.7. Taqqoslash: `print` va `return`

| Mezon                                       | `print`                          | `return`                                          |
| ------------------------------------------- | -------------------------------- | ------------------------------------------------- |
| Vazifasi                                    | Qiymatni ekranga chiqaradi       | Qiymatni chaqirilgan joyga qaytaradi              |
| Funksiyani tugatadimi                       | Yo'q                             | Ha                                                |
| Natijani o'zgaruvchiga saqlash mumkinmi     | Yo'q (`None` olinadi)            | Ha                                                |
| Natijani keyingi hisobda ishlatish mumkinmi | Yo'q                             | Ha                                                |
| Qachon kerak                                | Foydalanuvchiga ko'rsatish uchun | Natijani dasturning boshqa qismi ishlatishi uchun |

Amaliy qoida: **hisoblaydigan funksiya natijani qaytarsin, uni ekranga chiqarish-chiqarmaslikni esa chaqiruvchi hal qilsin.** Shunda funksiyani turli joylarda qayta ishlatish mumkin bo'ladi.

### 2.8. Bu bo'limda ataylab qoldirilganlar

| Mavzu                                                                               | Qaysi bo'limda |
| ----------------------------------------------------------------------------------- | -------------- |
| Kalitli uzatish (`ism="Ali"`), standart qiymatli parametrlar, `*args` va `**kwargs` | 3-bo'lim       |
| Argument parametrga aslida nima bo'lib biriktirilishi (nom va obyekt)               | 4-bo'lim       |
| Funksiya ichida parametrni o'zgartirish tashqariga ta'sir qiladimi                  | 5–6-bo'lim     |
| `list`, `dict`, `set` ni parametr sifatida uzatish                                  | 5–7-bo'lim     |

### 2.9. Nazorat savollari

1. Parametr va argument orasidagi farq nima? Ularning har biri qayerda yoziladi?
2. Funksiya chaqirilganda parametr xotirada qanday hosil bo'ladi?
3. Pozitsion uzatishda argumentlar tartibi nima uchun muhim?
4. Argumentlar soni parametrlar sonidan farq qilsa, nima bo'ladi?
5. `print` va `return` orasidagi asosiy farq nima?
6. `return` dan keyin yozilgan qatorlar bajariladimi?
7. Funksiya `return`siz tugasa, qanday qiymat qaytaradi?
8. Funksiya bir nechta qiymat qaytarganda aslida nechta obyekt qaytariladi va u qanday turda?

### 2.10. Amaliy topshiriqlar

1. `kub(x)` funksiyasini yozing: u sonning kubini qaytarsin. `kub(2) + kub(3)` ni hisoblab, natijani chiqaring.
2. `ortacha(a, b, c)` funksiyasini yozing: u uchta sonning o'rtacha qiymatini qaytarsin.
3. `juftmi(son)` funksiyasini yozing: son juft bo'lsa `True`, aks holda `False` qaytarsin.
4. `bolish(a, b)` funksiyasini yozing: u bo'linma (`//`) va qoldiqni (`%`) qaytarsin. Natijani ikkita o'zgaruvchiga oling.
5. `kvadrat(x)` funksiyasini avval `print`, so'ng `return` bilan yozing. Ikkala variantda ham `natija = kvadrat(5)` va `print(natija + 1)` ni bajarib, farqni tushuntiring.
6. 1.2-bo'limdagi `chegirma_bilan(narx)` funksiyasini `return` ishlatadigan qilib qayta yozing va uchta mahsulotning umumiy yakuniy narxini hisoblang.

## 3-bo'lim. Argument turlari

### 3.1. Muammo: pozitsion uzatish yetarlimi?

2-bo'limda argumentlarni faqat **o'rniga qarab** uzatdik. Parametrlar ko'payganda bu usulning kamchiliklari ko'rinadi:

```python
def profil(ism, yosh, shahar):
    print(ism, "|", yosh, "yosh |", shahar)

profil("Ali", 20, "Toshkent")
profil("Ali", "Toshkent", 20)
```

Natija:

```javascript
Ali | 20 yosh | Toshkent
Ali | Toshkent yosh | 20
```

Ikkinchi chaqiruvda tartib adashtirildi, lekin Python xato bermadi: u argumentlarni shunchaki o'rniga qarab biriktirdi. Natija esa ma'nosiz. Bundan to'rtta savol tug'iladi:

1. Tartibni adashtirmaslikning yo'li bormi?
2. `profil("Ali", 20, "Toshkent")` qatorini o'qib, har bir qiymat nima ekanini darrov tushunish mumkinmi?
3. Agar shahar deyarli hamma uchun "Toshkent" bo'lsa, uni har safar yozish shartmi?
4. Argumentlar sonini oldindan bilmasak-chi (masalan, istalgancha sonning yig'indisi)?

Har bir savolga alohida javob bor.

### 3.2. Javob 1–2: kalitli uzatish

> **Kalitli argument** (_keyword argument_) — qiymat parametr nomi bilan birga uzatiladi: `nom=qiymat`.

```python
profil(shahar="Samarqand", ism="Vali", yosh=22)
profil("Laylo", shahar="Buxoro", yosh=19)
```

Natija:

```javascript
Vali | 22 yosh | Samarqand
Laylo | 19 yosh | Buxoro
```

Birinchi qatorda tartib boshqacha, lekin natija to'g'ri, chunki Python qiymatni o'rniga emas, **nomiga qarab** biriktiradi. Chaqirish qatori ham o'z-o'zini tushuntiradi.

**Xotirada nima sodir bo'ladi?** Funksiya chaqirilganda yangi freym yaratiladi va uning ichida parametrlar to'ldiriladi:

1. Avval pozitsion argumentlar chapdan o'ngga, parametrlar ro'yxatidagi tartibda biriktiriladi.
2. Keyin kalitli argumentlar nomi bo'yicha mos parametrga biriktiriladi.
3. Har bir parametr **aynan bir marta** to'ldirilgan bo'lishi kerak.

Shu qoidadan uchta xato kelib chiqadi:

```python
profil(ism="Ali", 20, "Toshkent")
profil("Ali", ism="Vali", yosh=20, shahar="Namangan")
profil("Ali", 20, shaar="Namangan")
```

Natija:

```javascript
SyntaxError: positional argument follows keyword argument
TypeError: profil() got multiple values for argument 'ism'
TypeError: profil() got an unexpected keyword argument 'shaar'
```

| Xato                                         | Sababi                                                                   |
| -------------------------------------------- | ------------------------------------------------------------------------ |
| Kalitli argumentdan keyin pozitsion argument | Pozitsion argumentlar doim kalitlilardan **oldin** yozilishi kerak       |
| `got multiple values`                        | Bitta parametr ikki marta to'ldirilgan (`"Ali"` o'rniga ham, `ism=` ham) |
| `unexpected keyword argument`                | Bunday nomli parametr yo'q (nomda xato)                                  |

### 3.3. Javob 3: standart qiymatli parametr

> **Standart qiymat** (_default value_) — parametr ta'rifida `=` bilan beriladigan qiymat. Chaqirishda argument berilmasa, shu qiymat ishlatiladi.

```python
def profil(ism, yosh, shahar="Toshkent"):
    print(ism, "|", yosh, "yosh |", shahar)

profil("Ali", 20)
profil("Vali", 22, "Samarqand")
profil("Laylo", 19, shahar="Buxoro")
```

Natija:

```javascript
Ali | 20 yosh | Toshkent
Vali | 22 yosh | Samarqand
Laylo | 19 yosh | Buxoro
```

**Xotirada nima sodir bo'ladi?** `def` bajarilganda Python funksiya obyektini yaratadi va standart qiymatni **shu obyektning ichida saqlab qo'yadi**. Chaqirishda argument berilmagan parametr uchun saqlangan qiymat freymdagi lokal o'zgaruvchiga biriktiriladi. Standart qiymat bir marta, `def` bajarilgan paytda yaratilishi muhim: bu 7-bo'limda alohida xavfga olib keladi.

| Chaqirish                              | `shahar` qiymati | Sababi                                         |
| -------------------------------------- | ---------------- | ---------------------------------------------- |
| `profil("Ali", 20)`                    | `"Toshkent"`     | Argument berilmadi, standart qiymat olindi     |
| `profil("Vali", 22, "Samarqand")`      | `"Samarqand"`    | Argument berildi, standart qiymat ishlatilmadi |
| `profil("Laylo", 19, shahar="Buxoro")` | `"Buxoro"`       | Kalitli argument berildi                       |

**Qoida:** standart qiymatli parametrlar standart qiymatsizlardan **keyin** yozilishi kerak.

```python
def profil(shahar="Toshkent", ism, yosh):
    pass
```

Natija:

```javascript
SyntaxError: non-default argument follows default argument
```

Sababi: pozitsion chaqirishda `profil("Ali", 20)` yozilsa, Python `"Ali"` ni `shahar` ga biriktirgan bo'lardi, `ism` va `yosh` esa qiymatsiz qolardi. (Python 3.12 dan boshlab xato matni boshqacharoq yozilishi mumkin, ma'nosi o'zgarmaydi.)

### 3.4. Javob 4: `*args` — ixtiyoriy sondagi pozitsion argumentlar

```python
def yigindi(*sonlar):
    print(sonlar)
    jami = 0
    for s in sonlar:
        jami += s
    return jami

print(yigindi(2, 3))
print(yigindi(1, 2, 3, 4, 5))
print(yigindi())
```

Natija:

```javascript
(2, 3)
5
(1, 2, 3, 4, 5)
15
()
0
```

Parametr oldidagi `*` belgisi Python'ga shunday deydi: **barcha ortiqcha pozitsion argumentlarni bitta tuple'ga yig'.** Shuning uchun `sonlar` funksiya ichida oddiy tuple, uni `for` bilan aylanish, `len()` va indeks bilan ishlatish mumkin. Argument berilmasa, bo'sh tuple `()` bo'ladi.

Odatda bu parametr `args` deb nomlanadi (_arguments_), lekin nom ixtiyoriy, muhimi `*` belgisi.

`*args` oddiy parametrlar bilan birga kelishi mumkin. Oddiylari birinchi to'ldiriladi, qolgani tuple'ga tushadi:

```python
def f(a, *b):
    print(a, b)

f(1, 2, 3)
```

Natija:

```javascript
1 (2, 3)
```

### 3.5. `**kwargs` — ixtiyoriy sondagi kalitli argumentlar

```python
def malumot(**maydonlar):
    print(maydonlar)
    for kalit, qiymat in maydonlar.items():
        print(kalit, "=", qiymat)

malumot(ism="Ali", yosh=20)
```

Natija:

```javascript
{'ism': 'Ali', 'yosh': 20}
ism = Ali
yosh = 20
```

Ikkita `**` belgisi: **barcha ortiqcha kalitli argumentlarni bitta lug'atga (dict) yig'.** Argument nomlari lug'at kalitlariga, qiymatlari esa lug'at qiymatlariga aylanadi. Odatiy nomi — `kwargs` (_keyword arguments_).

### 3.6. Teskari amal: argumentlarni "ochib" uzatish

`*` va `**` chaqirish qatorida ham ishlatiladi, bu holda ular ma'lumotlar tuzilmasini argumentlarga **ochadi**:

```python
def yuza(eni, boyi):
    return eni * boyi

olchamlar = [5, 3]
print(yuza(*olchamlar))

maydon = {"eni": 5, "boyi": 3}
print(yuza(**maydon))
```

Natija:

```javascript
15
15
```

| Yozuv                           | Nimaga aylanadi                                                   |
| ------------------------------- | ----------------------------------------------------------------- |
| `yuza(*[5, 3])`                 | `yuza(5, 3)` — ro'yxat elementlari pozitsion argumentlar bo'ladi  |
| `yuza(**{"eni": 5, "boyi": 3})` | `yuza(eni=5, boyi=3)` — lug'at kalitlari parametr nomlari bo'ladi |

Lug'atdagi kalitlar parametr nomlari bilan mos kelishi shart.

### 3.7. Barcha turlarni birga ishlatish

Parametrlar ta'rifda quyidagi tartibda yoziladi: oddiy parametrlar, standart qiymatlilar, `*args`, `**kwargs`.

```python
def f(a, b=2, *args, **kwargs):
    print(a, b, args, kwargs)

f(1)
f(1, 3, 4, 5, x=6)
```

Natija:

```javascript
1 2 () {}
1 3 (4, 5) {'x': 6}
```

Ikkinchi chaqiruvda: `a=1`, `b=3`, ortiqcha pozitsion `4, 5` — `args` ga, ortiqcha kalitli `x=6` — `kwargs` ga tushdi.

### 3.8. Taqqoslash

| Usul              | Ta'rifda        | Chaqirishda   | Qachon qulay                      |
| ----------------- | --------------- | ------------- | --------------------------------- |
| Pozitsion         | `def f(a, b)`   | `f(1, 2)`     | Parametrlar kam, tartibi aniq     |
| Kalitli           | `def f(a, b)`   | `f(b=2, a=1)` | Parametrlar ko'p, o'qilishi muhim |
| Standart qiymatli | `def f(a, b=0)` | `f(1)`        | Qiymat ko'pincha bir xil          |
| `*args`           | `def f(*a)`     | `f(1, 2, 3)`  | Argumentlar soni noma'lum         |
| `**kwargs`        | `def f(**k)`    | `f(x=1, y=2)` | Argument nomlari noma'lum         |

### 3.9. Bu bo'limda ataylab qoldirilganlar

| Mavzu                                                            | Qaysi bo'limda                |
| ---------------------------------------------------------------- | ----------------------------- |
| Standart qiymat sifatida `[]` yoki `{}` ishlatish xavfi          | 7-bo'lim                      |
| Argument parametrga nom va obyekt sifatida qanday biriktirilishi | 4-bo'lim                      |
| Faqat kalitli (`*`) va faqat pozitsion (`/`) parametrlar         | Ushbu qo'llanmada ko'rilmaydi |

### 3.10. Nazorat savollari

1. Pozitsion va kalitli uzatish orasidagi farq nima?
2. Nima uchun pozitsion argumentlar kalitlilardan oldin yozilishi kerak?
3. `got multiple values for argument` xatosi qachon chiqadi?
4. Standart qiymat funksiya obyektida qachon va qayerda saqlanadi?
5. Standart qiymatli parametr nima uchun standart qiymatsizlardan keyin yozilishi kerak?
6. `*args` funksiya ichida qaysi turdagi obyekt bo'ladi? `**kwargs-chi`?
7. `f(*[1, 2])` va `f(**{"a": 1, "b": 2})` chaqiruvlari qanday chaqiruvga teng?

### 3.11. Amaliy topshiriqlar

1. `salom(ism, til="uz")` funksiyasini yozing: `til` "uz" bo'lsa "Salom, ...", "en" bo'lsa "Hello, ..." chiqarsin.
2. `kopaytma(*sonlar)` funksiyasini yozing: istalgancha sonning ko'paytmasini qaytarsin. Argument berilmasa, qanday qiymat qaytarishi mantiqiy? Asoslang.
3. `eng_katta(*sonlar)` funksiyasini `max()` ishlatmasdan yozing.
4. `chek(**mahsulotlar)` funksiyasini yozing: `chek(non=5000, sut=12000)` chaqirilganda har bir mahsulot narxini va umumiy summani chiqarsin.
5. `uchburchak_yuzi(asos, balandlik)` funksiyasini yozing. Uni bir xil natija beradigan uch xil usulda chaqiring: pozitsion, kalitli, ro'yxatni `*` bilan ochib.
6. `def f(a, b=2, *args, **kwargs)` funksiyasi uchun `f(1, 2, 3, x=4)` va `f(a=5, b=6)` chaqiruvlarida `a`, `b`, `args`, `kwargs` qiymatlarini oldindan yozib, so'ng dasturda tekshiring.

## 4-bo'lim. Xotirada nima sodir bo'ladi? O'zgaruvchi va obyekt

### 4.1. Muammo: ikki funksiya, ikki xil natija

Ikkita juda o'xshash funksiyani solishtiramiz. Ikkalasi ham parametrni o'zgartiradi:

```python
def f(x):
    x = x + 1

a = 5
f(a)
print(a)

def g(s):
    s.append(4)

b = [1, 2, 3]
g(b)
print(b)
```

Natija:

```javascript
5
[1, 2, 3, 4]
```

Birinchi holatda funksiya ichidagi o'zgarish tashqariga **ta'sir qilmadi**, ikkinchisida **ta'sir qildi**. Nima uchun? Savolni aniqroq qo'yamiz:

> Funksiyaga argument uzatilganda qiymatning **nusxasi** olinadimi yoki **o'zi** uzatiladimi?

Bu savolga javob berish uchun avval Python o'zgaruvchilarni xotirada qanday saqlashini bilish kerak.

### 4.2. O'zgaruvchi — quti emas, nom

Odatda o'zgaruvchi "qiymat saqlanadigan quti" deb tasavvur qilinadi. Python'da bunday emas.

Python'da har bir qiymat xotirada alohida **obyekt** sifatida yashaydi. Obyektning uchta xususiyati bor:

1. **identifikator** — xotiradagi o'rnini bildiruvchi noyob raqam (`id()` funksiyasi uni qaytaradi);
2. **tur** — `int`, `str`, `list` va hokazo;
3. **qiymat** — obyektning ichidagi ma'lumot.

O'zgaruvchi esa obyektning o'zi emas, unga **bog'langan nom** (havola). Nom — obyektga yopishtirilgan yorliq kabi: bitta obyektga bir nechta yorliq yopishtirish mumkin.

```python
a = [1, 2, 3]
b = a
print(a is b)
print(id(a) == id(b))
b.append(4)
print(a)
```

Natija:

```javascript
True
True
[1, 2, 3, 4]
```

`b = a` yangi ro'yxat yaratmadi. U `b` nomini `a` bog'langan **o'sha obyektning o'ziga** bog'ladi.

| Nom | Qaysi obyektga bog'langan |
| --- | ------------------------- |
| `a` | `[1, 2, 3, 4]` obyekti    |
| `b` | xuddi shu obyekt          |

Shuning uchun `b` orqali o'zgartirilgan obyekt `a` orqali ham o'zgargan ko'rinadi: obyekt bitta.

**`is`** **va** **`==`** **farqi.** `==` ikki obyektning **qiymatlari** tengligini, `is` esa ular **bitta obyekt**ligini tekshiradi:

```python
x = [1, 2]
y = [1, 2]
print(x == y)
print(x is y)
```

Natija:

```javascript
True
False
```

Qiymatlari bir xil, lekin xotirada ikkita alohida obyekt.

Endi son bilan shu amalni takrorlaymiz:

```python
a = 5
b = a
print(a is b)
b = b + 1
print(a, b)
print(a is b)
```

Natija:

```javascript
True
5 6
False
```

`b = b + 1` da `b + 1` hisoblanadi va **yangi obyekt** `6` hosil bo'ladi, keyin `b` nomi shu yangi obyektga **qayta bog'lanadi**. `a` esa eski obyekt `5` ga bog'langanicha qoladi.

Bundan ikkita asosiy qoida kelib chiqadi:

| Amal                        | Nima o'zgaradi                     | Boshqa nomlarga ta'siri                               |
| --------------------------- | ---------------------------------- | ----------------------------------------------------- |
| `nom = ...` (tayinlash)     | **Nom** boshqa obyektga bog'lanadi | Yo'q, boshqa nomlar o'z obyektida qoladi              |
| `nom.append(...)` kabi amal | **Obyektning o'zi** o'zgaradi      | Ha, shu obyektga bog'langan barcha nomlarda ko'rinadi |

### 4.3. Funksiyaga uzatilganda nima bo'ladi?

2.2-bo'limda parametr — freym ichidagi lokal o'zgaruvchi ekanini ko'rgan edik. Endi uni to'liq aniq aytamiz:

> Funksiya chaqirilganda parametr nomi freymda yaratiladi va **argument bog'langan obyektning o'ziga** bog'lanadi. Nusxa olinmaydi.

Buni `id()` bilan tekshiramiz:

```python
def f(p):
    print("ichida:    ", id(p))

a = [1, 2, 3]
print("tashqarida:", id(a))
f(a)
```

Natija (aniq raqam har bir kompyuterda boshqacha, muhimi — ikkalasi bir xil):

```javascript
tashqarida: 140234567890112
ichida:     140234567890112
```

| Freym         | Nom | Qaysi obyektga bog'langan |
| ------------- | --- | ------------------------- |
| Asosiy dastur | `a` | `[1, 2, 3]` obyekti       |
| `f` freymi    | `p` | xuddi shu obyekt          |

Python'ning bu usuli **obyektga havola orqali uzatish** (_call by object reference_, ba'zan _call by sharing_) deyiladi. Nusxalanadigan narsa — obyekt emas, **havola** (nom).

Endi 4.1-bo'limdagi savolga javob berish mumkin:

| Funksiya | Ichida nima bajariladi                                                              | Natija                                                     |
| -------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `f(x)`   | `x = x + 1`: yangi obyekt `6` hosil bo'ladi, **`x`** **nomi unga qayta bog'lanadi** | Tashqaridagi `a` hamon `5` obyektida, o'zgarmadi           |
| `g(s)`   | `s.append(4)`: **ro'yxat obyektining o'zi** o'zgaradi                               | Tashqaridagi `b` ham xuddi shu obyekt, o'zgarish ko'rinadi |

Funksiya ichidagi qayta tayinlash tashqi nomga ta'sir qilmasligining yana bir tipik ko'rinishi — ikki qiymatni almashtirish:

```python
def almashtir(x, y):
    x, y = y, x

a, b = 1, 2
almashtir(a, b)
print(a, b)
```

Natija:

```javascript
1 2
```

Funksiya ichida faqat lokal `x` va `y` nomlari qayta bog'landi. `a` va `b` o'z obyektlarida qoldi. To'g'ri yo'l — natijani `return` bilan qaytarish (2.6-bo'lim):

```python
def almashtir(x, y):
    return y, x

a, b = 1, 2
a, b = almashtir(a, b)
print(a, b)
```

Natija:

```javascript
2 1
```

### 4.4. O'zgarmas va o'zgaruvchan obyektlar

4.1-bo'limdagi ikki holat orasidagi yana bir farq: `5` obyektini o'zgartirib bo'lmaydi (`5` doim `5`), ro'yxatni esa o'zgartirish mumkin.

> **O'zgarmas** (_immutable_) obyekt yaratilgach, uning ichidagi qiymatni o'zgartirib bo'lmaydi. **O'zgaruvchan** (_mutable_) obyektning ichidagi qiymatni joyida o'zgartirish mumkin.

```python
s = "salom"
s[0] = "S"
```

```javascript
TypeError: 'str' object does not support item assignment
```

```python
t = (1, 2, 3)
t[0] = 9
```

```javascript
TypeError: 'tuple' object does not support item assignment
```

```python
royxat = [1, 2, 3]
royxat[0] = 9
print(royxat)
```

```javascript
[9, 2, 3]
```

| Tur                    | O'zgaruvchanmi?   |
| ---------------------- | ----------------- |
| `int`, `float`, `bool` | Yo'q (o'zgarmas)  |
| `str`                  | Yo'q (o'zgarmas)  |
| `tuple`                | Yo'q (o'zgarmas)  |
| `list`                 | Ha (o'zgaruvchan) |
| `dict`                 | Ha (o'zgaruvchan) |
| `set`                  | Ha (o'zgaruvchan) |

Shu jadval 5- va 6-bo'limlarning asosi: ma'lumotlar tuzilmasi funksiyaga uzatilganda uning o'zgarmas yoki o'zgaruvchan bo'lishi natijani belgilaydi.

### 4.5. Taqqoslash: argumentni uzatish usullari

| Usul                   | Nima uzatiladi                  | Funksiya ichidagi `=` asl o'zgaruvchiga ta'sir qiladimi | Qayerda uchraydi                   |
| ---------------------- | ------------------------------- | ------------------------------------------------------- | ---------------------------------- |
| Qiymat bo'yicha        | Qiymatning nusxasi              | Yo'q                                                    | C++ kabi tillardagi oddiy parametr |
| Havola bo'yicha        | O'zgaruvchining o'zi (taxallus) | Ha                                                      | C++ dagi `&` parametr              |
| Obyektga havola orqali | Obyektga havola nusxasi         | Yo'q (nom qayta bog'lanadi)                             | Python                             |

Python'da nusxa **obyektniki emas, havolaniki**. Shu sababli:

- funksiya ichida parametrga yangi qiymat **tayinlash** tashqi o'zgaruvchini o'zgartirmaydi;
- lekin uzatilgan **o'zgaruvchan obyektning o'zini** o'zgartirish tashqarida ham ko'rinadi.

### 4.6. Bu bo'limda ataylab qoldirilganlar

| Mavzu                                                                                                          | Qaysi bo'limda                |
| -------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| O'zgarmas obyektlar (`int`, `str`, `tuple`) parametr sifatida, tuple ichidagi list holati                      | 5-bo'lim                      |
| O'zgaruvchan obyektlar (`list`, `dict`, `set`) parametr sifatida: joyida o'zgartirish va qayta tayinlash farqi | 6-bo'lim                      |
| Obyektdan nusxa olish (`copy`, `deepcopy`)                                                                     | 7-bo'lim                      |
| Obyektlar xotiradan qachon o'chirilishi (axlat yig'ish)                                                        | Ushbu qo'llanmada ko'rilmaydi |
| Global o'zgaruvchilar va `global` kalit so'zi                                                                  | Ushbu qo'llanmada ko'rilmaydi |

### 4.7. Nazorat savollari

1. Python'da o'zgaruvchi nima? U "quti" tushunchasidan nimasi bilan farq qiladi?
2. Obyektning uchta xususiyatini ayting.
3. `b = a` yozilganda xotirada nima sodir bo'ladi? Nusxa olinadimi?
4. `is` va `==` operatorlari orasidagi farq nima?
5. `nom = ...` va `nom.append(...)` amallarining farqi nimada?
6. "Obyektga havola orqali uzatish" nimani anglatadi?
7. Nima uchun `almashtir(x, y)` funksiyasi (4.3-bo'limdagi birinchi variant) tashqi o'zgaruvchilarni almashtirmaydi?
8. O'zgarmas va o'zgaruvchan obyektlar orasidagi farq nima? Har biriga uchtadan misol keltiring.

### 4.8. Amaliy topshiriqlar

1. `a = [1, 2]`, `b = a`, `b.append(3)` kodidan keyin `a` nimaga teng bo'lishini oldindan yozing. So'ng dasturni ishga tushirib, `id(a)` va `id(b)` ni solishtiring.
2. `x = 10`, `y = x`, `y += 5` kodidan keyin `x` va `y` qiymatlarini va `x is y` natijasini taxmin qiling, keyin tekshiring. Nima uchun `x` o'zgarmadi?
3. `x = [1, 2]` va `y = [1, 2]` uchun `x == y` va `x is y` natijalarini oldindan ayting. So'ng `y = x` qilib, ikkala natijani qayta tekshiring.
4. 4.3-bo'limdagi `almashtir` funksiyasini `return` bilan to'g'ri yozing va `kichik, katta = ...` shaklida ikki sonni tartiblaydigan `tartibla(a, b)` funksiyasini yarating.
5. Quyidagi kod natijasini taxmin qiling va tushuntiring:

```python
def f(a, b):
    a = a + [4]
    b.append(4)

l1 = [1]
l2 = [1]
f(l1, l2)
print(l1, l2)
```

1. `42`, `"abc"`, `[1]`, `(1,)`, `{"a": 1}`, `{1, 2}`, `3.14`, `True` qiymatlarini o'zgarmas va o'zgaruvchanlarga ajrating. Har birini o'zgartirishga urinib, taxminingizni tekshiring.
2. `s = "salom"` va `s2 = s.upper()` dan keyin `s` o'zgardimi? `s` va `s2` ning `id` lari bir xilmi? Nima uchun?

## 5-bo'lim. O'zgarmas tuzilmalar parametr sifatida

### 5.1. Muammo: funksiya ichida o'zgartirsak, tashqarisi o'zgaradimi?

Funksiyaga son, matn yoki tuple uzatdik. Funksiya ichida uni "o'zgartirsak", tashqaridagi o'zgaruvchiga nima bo'ladi?

```python
def oshir(son):
    son += 1
    print("ichida:", son)

x = 10
oshir(x)
print("tashqarida:", x)
```

Natija:

```javascript
ichida: 11
tashqarida: 10
```

Funksiya ichida `son` o'zgardi, tashqarida `x` o'zgarmadi. Bu bo'limda uchta savolga javob beramiz:

1. Bu hodisa `int` uchungina to'g'rimi yoki `str` va `tuple` uchun ham?
2. Funksiya ichida o'zgarmas obyektni umuman o'zgartirishga urinsak, nima bo'ladi?
3. Funksiya o'zgartirgan qiymatni tashqariga qanday uzatadi?

### 5.2. `int` misolida: xotirada nima sodir bo'ladi?

4.3-bo'limdagi qoidani eslaymiz: parametr argument bog'langan **obyektning o'ziga** bog'lanadi. Funksiya ichida `son` va tashqarida `x` boshida bitta obyektga qarab turadi. Buni tekshiramiz:

```python
def tekshir(son, asl):
    print("1) bir xil obyektmi:", son is asl)
    son += 1
    print("2) bir xil obyektmi:", son is asl)
    print("son =", son, "asl =", asl)

x = 10
tekshir(x, x)
print("x =", x)
```

Natija:

```javascript
1) bir xil obyektmi: True
2) bir xil obyektmi: False
son = 11 asl = 10
x = 10
```

Qadamma-qadam:

| Qadam                  | `son` nomi                    | `asl` nomi                | Xotiradagi obyektlar |
| ---------------------- | ----------------------------- | ------------------------- | -------------------- |
| Chaqirilgandan keyin   | `10` obyektiga bog'langan     | `10` obyektiga bog'langan | `10`                 |
| `son += 1` bajarilgach | **`11`** obyektiga bog'langan | `10` obyektiga bog'langan | `10`, `11`           |

`son += 1` ning mohiyati `son = son + 1`. `int` o'zgarmas bo'lgani uchun `10` obyektining ichini `11` ga aylantirib bo'lmaydi. Python **yangi obyekt** **`11`** yaratadi va faqat lokal `son` nomini unga qayta bog'laydi. Tashqaridagi `x` hamon `10` obyektida turibdi.

> **Qoida.** O'zgarmas obyektni funksiya ichida o'zgartirib bo'lmaydi. "O'zgartirish" ko'rinishidagi har qanday amal **yangi obyekt** yaratadi va faqat lokal nomni unga bog'laydi. Shuning uchun asl argument har doim saqlanib qoladi.

Bu qoida barcha o'zgarmas turlarga tegishli: `int`, `float`, `bool`, `str`, `tuple`.

### 5.3. `str` parametr sifatida

```python
def katta_qil(matn):
    matn = matn.upper()
    print("ichida:", matn)

ism = "ali"
katta_qil(ism)
print("tashqarida:", ism)
```

Natija:

```javascript
ichida: ALI
tashqarida: ali
```

`matn.upper()` mavjud matnni o'zgartirmaydi, u **yangi satr** `"ALI"` qaytaradi. `matn = ...` esa lokal nomni shu yangi satrga bog'laydi. `ism` esa `"ali"` obyektida qoladi.

Funksiya ichida satrning bitta belgisini o'zgartirishga urinsak ham xuddi shunday bo'ladi, faqat bu holda Python xato beradi:

```python
def birinchi_harf(matn):
    matn[0] = "A"

birinchi_harf("ali")
```

```javascript
TypeError: 'str' object does not support item assignment
```

Bu xato foydali: funksiya argumentni **jimgina buzib qo'ya olmaydi**.

### 5.4. `tuple` parametr sifatida

```python
def birinchisini_almashtir(t):
    t = (99,) + t[1:]
    print("ichida:", t)

nuqta = (1, 2, 3)
birinchisini_almashtir(nuqta)
print("tashqarida:", nuqta)
```

Natija:

```javascript
ichida: (99, 2, 3)
tashqarida: (1, 2, 3)
```

`(99,) + t[1:]` yangi tuple hosil qildi, lokal `t` unga bog'landi. Asl `nuqta` tuple'i o'zgarmadi.

Tuple elementini to'g'ridan-to'g'ri o'zgartirishga urinish ham mumkin emas:

```python
def buz(t):
    t[0] = 99

buz((1, 2, 3))
```

```javascript
TypeError: 'tuple' object does not support item assignment
```

Demak, **tuple funksiyaga uzatilgan ma'lumotni himoyalashning oddiy usuli**: funksiya uni o'zgartira olmaydi.

### 5.5. Ehtiyot bo'ling: tuple ichidagi o'zgaruvchan obyekt

Tuple elementlarning o'zini emas, ularga **havolalarni** saqlaydi (4.2-bo'lim). Tuple'dagi havolalarni almashtirib bo'lmaydi, lekin havola ko'rsatayotgan obyekt o'zgaruvchan bo'lsa (masalan, `list`), uning ichini o'zgartirish mumkin:

```python
def qosh(t):
    t[1].append(4)

malumot = ("sonlar", [1, 2, 3])
qosh(malumot)
print(malumot)
```

Natija:

```javascript
('sonlar', [1, 2, 3, 4])
```

Tuple obyektining o'zi o'zgarmadi: uning 0- va 1-elementlari hamon avvalgi obyektlarga havola qiladi. Lekin 1-elementdagi `list` obyektining ichi o'zgardi.

| Amal                   | Natija      | Sababi                                                           |
| ---------------------- | ----------- | ---------------------------------------------------------------- |
| `malumot[1].append(4)` | Mumkin      | Tuple'dagi havola o'zgarmaydi, `list` obyektining ichi o'zgaradi |
| `malumot[1] = [9]`     | `TypeError` | Tuple'dagi havolani boshqasiga almashtirib bo'lmaydi             |

Xulosa: tuple **to'liq** o'zgarmas bo'lishi uchun uning barcha elementlari ham o'zgarmas bo'lishi kerak.

### 5.6. Natijani tashqariga uzatish: `return`

Uchinchi savolga javob: funksiya o'zgarmas argumentdan yangi qiymat hisoblasa, uni **qaytarishi** va chaqiruvchi o'zgaruvchiga qayta tayinlashi kerak.

```python
def oshir(son):
    return son + 1

x = 10
x = oshir(x)
print(x)
```

Natija:

```javascript
11
```

Bu usul 2.5-bo'limdagi `return` bilan bog'lanadi. Naqsh: **qiymatni qabul qil → yangisini hisobla → qaytar**.

### 5.7. Taqqoslash

| Funksiya ichidagi amal                 | Nima bo'ladi                                   | Tashqi o'zgaruvchiga ta'siri    |
| -------------------------------------- | ---------------------------------------------- | ------------------------------- |
| `son += 1`                             | Yangi `int` obyekt, lokal nom qayta bog'lanadi | Yo'q                            |
| `matn = matn.upper()`                  | Yangi `str` obyekt, lokal nom qayta bog'lanadi | Yo'q                            |
| `matn[0] = "A"`                        | `TypeError`                                    | Yo'q (amal bajarilmaydi)        |
| `t = t + (4,)`                         | Yangi `tuple`, lokal nom qayta bog'lanadi      | Yo'q                            |
| `t[0] = 99`                            | `TypeError`                                    | Yo'q (amal bajarilmaydi)        |
| `t[1].append(4)` (tuple ichida `list`) | Ichki `list` obyekti o'zgaradi                 | **Ha** (faqat shu ichki obyekt) |

### 5.8. Bu bo'limda ataylab qoldirilganlar

| Mavzu                                                                  | Qaysi bo'limda                |
| ---------------------------------------------------------------------- | ----------------------------- |
| `list`, `dict`, `set` parametr sifatida va ularning joyida o'zgarishi  | 6-bo'lim                      |
| Asl ma'lumotni himoyalash uchun nusxa olish (`copy`, `deepcopy`)       | 7-bo'lim                      |
| Kichik sonlar va satrlarning xotirada qayta ishlatilishi (_interning_) | Ushbu qo'llanmada ko'rilmaydi |

### 5.9. Nazorat savollari

1. Qaysi turlar o'zgarmas? Uchtasini ayting.
2. `son += 1` funksiya ichida `int` parametr uchun xotirada nima sodir qiladi?
3. Nima uchun funksiya ichida `str` parametrni "o'zgartirsak", tashqaridagi o'zgaruvchi o'zgarmaydi?
4. `matn.upper()` asl matnni o'zgartiradimi? U nimani qaytaradi?
5. O'zgarmas argumentdan hisoblangan yangi qiymatni funksiya tashqariga qanday uzatadi?
6. Nima uchun tuple funksiyaga uzatilgan ma'lumotni himoyalashning qulay usuli hisoblanadi?
7. Tuple ichidagi `list` funksiya ichida nima uchun o'zgarishi mumkin? Bu holda tuple "o'zgarmas" ekani nimani anglatadi?

### 5.10. Amaliy topshiriqlar

1. `kvadratga_oshir(son)` funksiyasini `son = son * son` shaklida, `return`siz yozing. Tashqaridagi o'zgaruvchi o'zgarishini tekshiring. So'ng `return` bilan to'g'rilang.
2. `bosh_harf(matn)` funksiyasini yozing: matnning birinchi harfini katta qilib qaytarsin. Asl matn o'zgarmaganini tekshiring.
3. `teskari(matn)` funksiyasini yozing: matnni teskari tartibda (`matn[::-1]`) qaytarsin.
4. `siljit(nuqta, dx, dy)` funksiyasini yozing: `(x, y)` tuple'ini qabul qilib, siljitilgan yangi tuple qaytarsin. Asl tuple o'zgarmaganini isbotlang.
5. `t = (1, [2, 3])` berilgan. `t[1]` ga `4` qo'shuvchi funksiya yozing. Natijani oldindan taxmin qiling. So'ng `t[1] = [9]` ni sinab, xatoni tushuntiring.
6. `id()` va `is` yordamida `son += 1` dan oldin va keyin parametr asl obyekt bilan bir xilmi ekanini aniqlang. Natijani jadval ko'rinishida yozing.
7. Quyidagi kod natijasini taxmin qiling va tushuntiring:

```python
def f(a, b, c):
    a += 1
    b += "!"
    c += (4,)
    print(a, b, c)

x, y, z = 1, "ha", (1, 2, 3)
f(x, y, z)
print(x, y, z)
```

## 6-bo'lim. O'zgaruvchan tuzilmalar parametr sifatida

### 6.1. Muammo: bu safar tashqarida ham o'zgaradi

5-bo'limda funksiya ichidagi o'zgartirish tashqariga ta'sir qilmasligini ko'rdik. Endi parametr sifatida ro'yxat uzatamiz:

```python
def qosh(royxat):
    royxat.append(99)
    print("ichida:", royxat)

sonlar = [1, 2, 3]
qosh(sonlar)
print("tashqarida:", sonlar)
```

Natija:

```javascript
ichida: [1, 2, 3, 99]
tashqarida: [1, 2, 3, 99]
```

Bu safar funksiyaning o'zgartirishi tashqarida **ko'rindi**. Bundan to'rtta savol tug'iladi:

1. Nima uchun endi tashqaridagi o'zgaruvchi ham o'zgardi?
2. Funksiya ichidagi **har qanday** amal tashqariga ta'sir qiladimi?
3. `dict` va `set` uchun ham shundaymi?
4. Bu xususiyat qachon foydali, qachon xavfli?

### 6.2. Xotirada nima sodir bo'ladi?

4.3-bo'limdagi qoida o'zgarmadi: parametr argument bog'langan obyektning **o'ziga** bog'lanadi, nusxa olinmaydi. Farq obyektning turida. 5.2-bo'limdagi tekshiruvni ro'yxat bilan takrorlaymiz:

```python
def qosh(royxat, asl):
    print("1) bir xil obyektmi:", royxat is asl)
    royxat.append(99)
    print("2) bir xil obyektmi:", royxat is asl)
    print("royxat =", royxat, "asl =", asl)

sonlar = [1, 2, 3]
qosh(sonlar, sonlar)
```

Natija:

```javascript
1) bir xil obyektmi: True
2) bir xil obyektmi: True
royxat = [1, 2, 3, 99] asl = [1, 2, 3, 99]
```

| Qadam                    | `royxat` nomi                    | `asl` nomi       | Xotiradagi obyektlar               |
| ------------------------ | -------------------------------- | ---------------- | ---------------------------------- |
| Chaqirilgandan keyin     | `[1, 2, 3]` obyektiga bog'langan | xuddi shu obyekt | bitta `list` obyekti               |
| `append(99)` bajarilgach | xuddi shu obyekt                 | xuddi shu obyekt | o'sha obyekt, endi `[1, 2, 3, 99]` |

5.2-bo'limda `son += 1` dan keyin ikkinchi tekshiruv `False` edi, chunki yangi obyekt yaratilgan edi. Bu yerda esa `True`: `append` yangi obyekt yaratmaydi, **mavjud obyektning ichini joyida o'zgartiradi**. Ro'yxat obyekti bitta bo'lgani uchun o'zgarish unga bog'langan har ikkala nomda ko'rinadi.

> **Qoida.** O'zgaruvchan obyekt funksiyaga uzatilganda, funksiya uni **joyida** o'zgartirsa, bu o'zgarish funksiyadan tashqarida ham ko'rinadi.

Funksiyaning o'z lokal doirasidan tashqaridagi narsaga ta'sir qilishi **yon ta'sir** (_side effect_) deyiladi.

### 6.3. Joyida o'zgartirish va qayta tayinlash

Birinchi savol hal bo'ldi. Ikkinchisiga o'tamiz: funksiya ichidagi qaysi amallar tashqariga ta'sir qiladi? Mezon 4.2-bo'limdagi ikki qoidadan kelib chiqadi: obyektning o'zi o'zgaradimi yoki nom boshqa obyektga bog'lanadimi.

```python
def f1(r):
    r.append(4)

def f2(r):
    r = r + [4]

def f3(r):
    r = [7, 8, 9]

def f4(r):
    r += [4]

a = [1, 2, 3]
f1(a)
print("f1:", a)

b = [1, 2, 3]
f2(b)
print("f2:", b)

c = [1, 2, 3]
f3(c)
print("f3:", c)

d = [1, 2, 3]
f4(d)
print("f4:", d)
```

Natija:

```javascript
f1: [1, 2, 3, 4]
f2: [1, 2, 3]
f3: [1, 2, 3]
f4: [1, 2, 3, 4]
```

| Funksiya | Amal            | Nima bo'ladi                                                    | Tashqariga ta'siri |
| -------- | --------------- | --------------------------------------------------------------- | ------------------ |
| `f1`     | `r.append(4)`   | Mavjud ro'yxat joyida o'zgaradi                                 | **Ha**             |
| `f2`     | `r = r + [4]`   | `r + [4]` **yangi** ro'yxat yaratadi, lokal `r` unga bog'lanadi | Yo'q               |
| `f3`     | `r = [7, 8, 9]` | Yangi ro'yxat, lokal `r` unga bog'lanadi                        | Yo'q               |
| `f4`     | `r += [4]`      | Ro'yxat uchun `+=` **joyida** ishlaydi (`extend` kabi)          | **Ha**             |

Eng muhim farq `f2` va `f4` o'rtasida: `r = r + [4]` bilan `r += [4]` bir xil ko'rinsa ham, birinchisi yangi obyekt yaratadi, ikkinchisi mavjudini o'zgartiradi.

| Amal turi           | Misollar                                                                                                   | Obyektga ta'siri                                             |
| ------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Joyida o'zgartirish | `r.append(x)`, `r.extend(...)`, `r.sort()`, `r.remove(x)`, `r.pop()`, `r[i] = x`, `del r[i]`, `r += [...]` | O'sha obyekt o'zgaradi, tashqarida ham ko'rinadi             |
| Qayta tayinlash     | `r = ...`, `r = r + [...]`, `r = sorted(r)`                                                                | Lokal nom boshqa obyektga bog'lanadi, tashqariga ta'sir yo'q |

### 6.4. `dict` va `set` uchun ham xuddi shunday

Uchinchi savolga javob: qoida obyektning turiga emas, uning **o'zgaruvchanligiga** bog'liq.

```python
def yosh_qosh(d):
    d["yosh"] = 20

odam = {"ism": "Ali"}
yosh_qosh(odam)
print(odam)
```

Natija:

```javascript
{'ism': 'Ali', 'yosh': 20}
```

```python
def elementni_qosh(s):
    s.add(5)

to_plam = {1, 2}
elementni_qosh(to_plam)
print(to_plam)
```

Natija:

```javascript
{1, 2, 5}
```

| Tur    | Joyida o'zgartiruvchi amallar                                 | Yangi obyekt yaratuvchi amallar |
| ------ | ------------------------------------------------------------- | ------------------------------- |
| `list` | `append`, `extend`, `sort`, `remove`, `pop`, `r[i] = x`, `+=` | `r = r + [...]`, `sorted(r)`    |
| `dict` | `d[k] = v`, `update`, `pop`, `del d[k]`                       | `d = {**d, k: v}`               |
| `set`  | `add`, `remove`, `discard`, `update`                          | `s = s | {x}`                   |

### 6.5. Ikki uslub: joyida o'zgartirish yoki yangisini qaytarish

O'zgaruvchan obyekt bilan ishlovchi funksiyani ikki xil yozish mumkin. Buni saralash misolida ko'ramiz:

```python
def tartibla_joyida(r):
    r.sort()

def tartibla_yangi(r):
    return sorted(r)

x = [3, 1, 2]
y = tartibla_yangi(x)
print(x, y)

tartibla_joyida(x)
print(x)
```

Natija:

```javascript
[3, 1, 2] [1, 2, 3]
[1, 2, 3]
```

| Mezon                     | Joyida o'zgartirish            | Yangi obyekt qaytarish  |
| ------------------------- | ------------------------------ | ----------------------- |
| Asl ma'lumot              | O'zgaradi                      | Saqlanadi               |
| Funksiya nimani qaytaradi | Odatda `None`                  | Yangi obyekt            |
| Xotira                    | Qo'shimcha obyekt yaratilmaydi | Yangi obyekt yaratiladi |
| Yon ta'sir                | Bor                            | Yo'q                    |

**Tipik xato.** Joyida o'zgartiruvchi funksiya `None` qaytaradi, shuning uchun natijani o'zgaruvchiga tayinlash ma'lumotni yo'qotadi:

```python
def qosh(r):
    r.append(4)

a = [1, 2, 3]
a = qosh(a)
print(a)
```

Natija:

```javascript
None
```

`qosh(a)` ro'yxatni o'zgartirdi, lekin `return` yo'qligi sababli `None` qaytardi va `a = ...` ro'yxatning o'rniga `None` ni yozib qo'ydi. Xuddi shu xato `a = a.sort()` ko'rinishida ham uchraydi.

### 6.6. Foyda va xavf

To'rtinchi savol. **Foydasi:** ro'yxat, lug'at yoki to'plam funksiyaga nusxalanmasdan uzatiladi. Million elementli ro'yxatni uzatish ham faqat bitta havolani nusxalashga teng, shuning uchun tez va xotirani tejaydi. Shuningdek, funksiya natijani `return`siz tashqariga "qoldirishi" mumkin.

**Xavfi:** funksiya o'z vazifasidan tashqari, kutilmagan ravishda boshqa joydagi ma'lumotni buzishi mumkin.

```python
def eng_kattani_ol(sonlar):
    sonlar.sort()
    return sonlar[-1]

ballar = [70, 95, 60, 88]
print(eng_kattani_ol(ballar))
print(ballar)
```

Natija:

```javascript
95
[60, 70, 88, 95]
```

Funksiya eng katta bahoni topdi, lekin buning uchun `ballar` ro'yxatini **tartiblab yubordi**. Dasturning boshqa qismi asl tartibga tayansa, xato paydo bo'ladi. Ma'lumotni bunday yon ta'sirdan himoya qilish usullari 7-bo'limda.

### 6.7. Taqqoslash: o'zgarmas va o'zgaruvchan parametrlar

| Mezon                                                      | O'zgarmas (5-bo'lim)      | O'zgaruvchan (6-bo'lim)                |
| ---------------------------------------------------------- | ------------------------- | -------------------------------------- |
| Turlar                                                     | `int`, `str`, `tuple`     | `list`, `dict`, `set`                  |
| Funksiya ichida joyida o'zgartirish                        | Mumkin emas               | Mumkin                                 |
| Funksiya ichidagi qayta tayinlash (`=`) tashqariga ta'siri | Yo'q                      | Yo'q                                   |
| Tashqariga ta'sir qilish yo'li                             | Faqat `return`            | Joyida o'zgartirish yoki `return`      |
| Asl argumentning saqlanishi                                | O'z-o'zidan kafolatlangan | Kafolatlanmagan, maxsus choralar kerak |

### 6.8. Bu bo'limda ataylab qoldirilganlar

| Mavzu                                                                  | Qaysi bo'limda |
| ---------------------------------------------------------------------- | -------------- |
| Asl ma'lumotni saqlash uchun nusxa olish (`copy`, kesim, `deepcopy`)   | 7-bo'lim       |
| Ichma-ich tuzilmalar (ro'yxat ichida ro'yxat) bilan nusxalash muammosi | 7-bo'lim       |
| Standart qiymat sifatida `[]` yoki `{}` ishlatish tuzog'i              | 7-bo'lim       |
| Barcha tipik xatolar jamlanmasi                                        | 8-bo'lim       |

### 6.9. Nazorat savollari

1. Nima uchun ro'yxatga funksiya ichida `append` qilinsa, tashqarida ham o'zgarish ko'rinadi?
2. `r.append(4)` va `r = r + [4]` orasidagi farq nima? Qaysi biri tashqariga ta'sir qiladi?
3. `r += [4]` ro'yxat uchun joyida ishlaydimi yoki yangi obyekt yaratadimi? U `r = r + [4]` dan nimasi bilan farq qiladi?
4. Funksiya ichida `r = [7, 8, 9]` yozilsa, tashqaridagi ro'yxat o'zgaradimi? Nima uchun?
5. `sort()` va `sorted()` orasidagi farq nima? Ular nimani qaytaradi?
6. `a = a.append(4)` nima uchun xato? `a` nimaga aylanadi?
7. `dict` va `set` uchun joyida o'zgartiruvchi amallarga ikkitadan misol keltiring.
8. Yon ta'sir nima? Uning foydasi va xavfi nimada?

### 6.10. Amaliy topshiriqlar

1. `ikkilash(sonlar)` funksiyasini yozing: ro'yxatdagi har bir elementni **joyida** 2 ga ko'paytirsin (indeks bilan `for` ishlating). Funksiya hech narsa qaytarmasin. Natijani tashqarida tekshiring.
2. `ikkilangan(sonlar)` funksiyasini yozing: **yangi** ro'yxat qaytarsin, asl ro'yxat o'zgarmasin. 1-topshiriq bilan farqini yozing.
3. `nomlar_qosh(royxat, *yangilar)` funksiyasini yozing: ro'yxatga istalgancha yangi nomni joyida qo'shsin (3.4-bo'limga qarang).
4. `narx_oshir(mahsulotlar, foiz)` funksiyasini yozing: `{nom: narx}` lug'atini qabul qilib, har bir narxni berilgan foizga joyida oshirsin.
5. `takrorsiz(royxat)` funksiyasini `set` yordamida yozing: takrorlanuvchi elementlarsiz **yangi** ro'yxat qaytarsin.
6. Quyidagi kod natijasini taxmin qiling va har bir qator uchun sababini tushuntiring:

```python
def f(a, b, c, d):
    a.append(1)
    b = b + [1]
    c += [1]
    d = [1]
    print(a, b, c, d)

l1, l2, l3, l4 = [], [], [], []
f(l1, l2, l3, l4)
print(l1, l2, l3, l4)
```

1. 6.6-bo'limdagi `eng_kattani_ol` funksiyasi `ballar` ro'yxatini buzmasligi uchun uni o'zgartirishning kamida ikki usulini o'ylab toping (7-bo'limda tekshiramiz).

## 7-bo'lim. Asl ma'lumotni himoya qilish

### 7.1. Muammo: funksiya ma'lumotimni buzmasligi kerak

6.6-bo'limda `eng_kattani_ol` funksiyasi eng katta bahoni topish uchun `ballar` ro'yxatini tartiblab yubordi. Funksiyalar yon ta'sirsiz ishlashi uchun nima qilish kerak? Bu bo'limda uchta savolga javob beramiz:

1. Funksiya argumentni o'zgartirmasligi uchun nusxani qanday olish mumkin?
2. Nusxa har doim yetarlimi, yoki ichma-ich tuzilmalarda muammo chiqadimi?
3. Parametrning standart qiymati o'zgaruvchan obyekt bo'lsa-chi? (3.3-bo'limda va'da qilingan tuzoq.)

### 7.2. Nusxa olish

4.2-bo'limda ko'rdik: `b = a` nusxa olmaydi, faqat ikkinchi nom beradi. Haqiqiy nusxa uchun **yangi obyekt** yaratish kerak.

```python
a = [1, 2, 3]
b = a.copy()
print(a is b, a == b)
b.append(4)
print(a, b)
```

Natija:

```javascript
False True
[1, 2, 3] [1, 2, 3, 4]
```

`a.copy()` xotirada yangi ro'yxat obyekti yaratdi va elementlarni unga ko'chirdi. Shuning uchun `a is b` — `False`, `a == b` — `True` (qiymatlar bir xil, obyektlar har xil, 4.2-bo'lim). Endi `b` ni o'zgartirish `a` ga ta'sir qilmaydi.

| Tur    | Nusxa olish usullari          |
| ------ | ----------------------------- |
| `list` | `a.copy()`, `a[:]`, `list(a)` |
| `dict` | `d.copy()`, `dict(d)`         |
| `set`  | `s.copy()`, `set(s)`          |

Bu bilan `eng_kattani_ol` ni tuzatamiz:

```python
def eng_kattani_ol(sonlar):
    nusxa = sonlar.copy()
    nusxa.sort()
    return nusxa[-1]

ballar = [70, 95, 60, 88]
print(eng_kattani_ol(ballar))
print(ballar)
```

Natija:

```javascript
95
[70, 95, 60, 88]
```

Asl ro'yxat endi o'zgarmadi. Asl ma'lumotni himoyalashning bir nechta yo'li bor:

| Yo'l                                  | Misol                           | Izoh                                                    |
| ------------------------------------- | ------------------------------- | ------------------------------------------------------- |
| Funksiya ichida nusxa olish           | `nusxa = sonlar.copy()`         | Himoya funksiya ichida, chaqiruvchi hech narsa qilmaydi |
| Yangi obyekt qaytaruvchi amal         | `sorted(sonlar)[-1]`            | Asl ro'yxatga umuman tegmaydi                           |
| Ma'lumotni o'zgartirmaydigan algoritm | `max(sonlar)`                   | Eng yaxshi yo'l: nusxa ham kerak emas                   |
| Chaqiruvchi nusxa uzatadi             | `eng_kattani_ol(ballar.copy())` | Himoya chaqiruvchi zimmasida                            |
| O'zgarmas tur uzatish                 | `tuple(ballar)`                 | Funksiya o'zgartira olmaydi (5.4-bo'lim)                |

Amaliy qoida: avval ma'lumotni **umuman o'zgartirmaydigan** yechimni qidiring. Funksiya argumentni joyida o'zgartirishi kerak bo'lsa, buni funksiya nomida (`tartibla_joyida`) yoki izohda aniq yozing.

### 7.3. Nusxa yetarlimi? Sayoz va chuqur nusxa

Ikkinchi savol. Ro'yxat ichida ro'yxat bo'lsa nima bo'ladi?

```python
a = [[1, 2], [3, 4]]
b = a.copy()
b[0].append(99)
print(a)
print(b)
```

Natija:

```javascript
[[1, 2, 99], [3, 4]]
[[1, 2, 99], [3, 4]]
```

`b` nusxa edi, lekin `a` baribir o'zgardi. Sababi xotirada: ro'yxat elementlarning o'zini emas, ularga **havolalarni** saqlaydi (5.5-bo'lim). `a.copy()` yangi **tashqi** ro'yxat yaratadi va unga havolalarni ko'chiradi. Ichki ro'yxatlar esa ko'chirilmaydi, ikkala tashqi ro'yxat ham **xuddi shu ichki obyektlarga** qaraydi:

```python
print(a is b)
print(a[0] is b[0])
```

```javascript
False
True
```

| Obyekt               | `a` ro'yxati       | `b` ro'yxati               |
| -------------------- | ------------------ | -------------------------- |
| Tashqi ro'yxat       | Alohida obyekt     | Alohida obyekt             |
| 0-element (`[1, 2]`) | Bitta ichki obyekt | **Xuddi shu** ichki obyekt |
| 1-element (`[3, 4]`) | Bitta ichki obyekt | **Xuddi shu** ichki obyekt |

Bunday nusxa **sayoz nusxa** (_shallow copy_) deyiladi: faqat birinchi daraja ko'chiriladi.

| Amal (`b` ustida)  | `a` ga ta'siri | Sababi                                          |
| ------------------ | -------------- | ----------------------------------------------- |
| `b.append([5, 6])` | Yo'q           | Faqat `b` ning tashqi ro'yxati o'zgaradi        |
| `b[0] = [0]`       | Yo'q           | `b` dagi havola almashadi, `a` dagi o'zgarmaydi |
| `b[0].append(99)`  | **Ha**         | Ikkala ro'yxatdagi 0-element bitta obyekt       |

Hamma darajani ko'chirish uchun **chuqur nusxa** (_deep copy_) kerak. U standart kutubxonadagi `copy` modulida bor, `import` bilan ulanadi:

```python
import copy

a = [[1, 2], [3, 4]]
b = copy.deepcopy(a)
b[0].append(99)
print(a)
print(b)
```

Natija:

```javascript
[[1, 2], [3, 4]]
[[1, 2, 99], [3, 4]]
```

`deepcopy` ichki obyektlarni ham yangidan yaratadi, shuning uchun `a` va `b` mutlaqo mustaqil.

Bu faqat ro'yxatga emas, ichida o'zgaruvchan obyekt bor har qanday tuzilmaga tegishli:

```python
guruh = {"a": [1, 2], "b": [3]}
y = guruh.copy()
y["a"].append(9)
print(guruh)
```

```javascript
{'a': [1, 2, 9], 'b': [3]}
```

| Mezon                        | Sayoz nusxa (`copy`)                         | Chuqur nusxa (`deepcopy`)        |
| ---------------------------- | -------------------------------------------- | -------------------------------- |
| Nima ko'chiriladi            | Faqat tashqi tuzilma                         | Barcha ichki darajalar           |
| Ichki o'zgaruvchan obyektlar | Umumiy                                       | Alohida                          |
| Qachon yetarli               | Elementlar o'zgarmas (`int`, `str`, `tuple`) | Ichida `list`, `dict`, `set` bor |
| Tezlik va xotira             | Tez, kam xotira                              | Sekinroq, ko'proq xotira         |

### 7.4. Standart qiymat tuzog'i

Uchinchi savol. 3.3-bo'limda standart qiymat `def` bajarilganda **bir marta** yaratilib, funksiya obyekti ichida saqlanishini aytgan edik. Standart qiymat o'zgaruvchan bo'lsa, nima bo'lishini ko'ramiz:

```python
def qosh(element, royxat=[]):
    royxat.append(element)
    return royxat

print(qosh(1))
print(qosh(2))
print(qosh(3))
```

Natija:

```javascript
[1]
[1, 2]
[1, 2, 3]
```

Har chaqiruvda yangi bo'sh ro'yxat kutilgan edi, lekin ro'yxat "eslab qolmoqda". Sababi xotirada:

1. `def` bajarilganda bo'sh ro'yxat obyekti **bir marta** yaratiladi va funksiya obyektida saqlanadi.
2. `royxat` argumentsiz chaqirilganda, `royxat` nomi **o'sha saqlangan obyektga** bog'lanadi.
3. `append` o'sha obyektni joyida o'zgartiradi (6.2-bo'lim). Keyingi chaqiruvda o'zgargan obyekt yana ishlatiladi.

Buni to'g'ridan-to'g'ri ko'rish mumkin (faqat tushunish uchun):

```python
print(qosh.__defaults__)
```

```javascript
([1, 2, 3],)
```

Funksiya obyektining ichida saqlangan standart qiymat chindan ham o'zgargan.

**To'g'ri yozish usuli:** standart qiymat sifatida o'zgarmas `None` ishlatiladi, yangi ro'yxat esa funksiya ichida, **har chaqiruvda** yaratiladi:

```python
def qosh(element, royxat=None):
    if royxat is None:
        royxat = []
    royxat.append(element)
    return royxat

print(qosh(1))
print(qosh(2))
print(qosh(3, [10]))
```

Natija:

```javascript
[1]
[2]
[10, 3]
```

`None` o'zgarmas obyekt, uni o'zgartirib bo'lmaydi. `if royxat is None` esa 4.2-bo'limdagi `is` bilan tekshiradi. Yangi `[]` har chaqiruvda freym ichida yaratiladi va chaqiruv tugagach yo'qoladi (1.4-bo'lim).

| Standart qiymat turi | Xavfsizmi? | Misol                                 |
| -------------------- | ---------- | ------------------------------------- |
| O'zgarmas            | Ha         | `0`, `""`, `"Toshkent"`, `()`, `None` |
| O'zgaruvchan         | **Yo'q**   | `[]`, `{}`, `set()`                   |

### 7.5. Taqqoslash

| Usul                           | Natija                             | Ichki obyektlar                                | Qachon ishlatiladi                                |
| ------------------------------ | ---------------------------------- | ---------------------------------------------- | ------------------------------------------------- |
| `b = a`                        | Nusxa emas, faqat yangi nom        | Umumiy                                         | Himoya uchun hech qachon                          |
| `a.copy()`, `a[:]`, `list(a)`  | Sayoz nusxa                        | Umumiy                                         | Elementlar o'zgarmas                              |
| `copy.deepcopy(a)`             | Chuqur nusxa                       | Alohida                                        | Ichma-ich o'zgaruvchan tuzilmalar                 |
| `sorted(a)` va shunga o'xshash | Yangi obyekt                       | Elementlar umumiy                              | Saralash va filtrlash                             |
| `tuple(a)` uzatish             | O'zgartirib bo'lmaydigan ko'rinish | Ichki o'zgaruvchan obyektlar o'zgarishi mumkin | Funksiya ma'lumotni o'zgartirmasligi kerak bo'lsa |

### 7.6. Bu bo'limda ataylab qoldirilganlar

| Mavzu                                                        | Qaysi bo'limda                |
| ------------------------------------------------------------ | ----------------------------- |
| Barcha tipik xatolar jamlanmasi                              | 8-bo'lim                      |
| O'z sinflaringiz obyektlarini nusxalash (`__copy__`)         | Ushbu qo'llanmada ko'rilmaydi |
| `frozenset` (o'zgarmas to'plam)                              | Ushbu qo'llanmada ko'rilmaydi |
| Nusxa olishning katta ma'lumotlardagi xotira va tezlik narxi | Ushbu qo'llanmada ko'rilmaydi |

### 7.7. Nazorat savollari

1. `b = a` ro'yxatdan nusxa oladimi? Nima uchun?
2. Ro'yxatdan nusxa olishning uchta usulini ayting.
3. Sayoz va chuqur nusxa orasidagi farq nima?
4. Nima uchun ichma-ich ro'yxatda `a.copy()` yetarli emas? Xotirada nima sodir bo'ladi?
5. `copy` qachon yetarli, `deepcopy` qachon kerak?
6. `def f(x, r=[])` nima uchun xavfli? Standart qiymat qachon va necha marta yaratiladi?
7. `None` bilan yozilgan naqsh bu muammoni qanday hal qiladi?
8. Funksiya argumentni o'zgartirmasligi uchun qanday yo'llar bor? Qaysi biri eng yaxshi va nima uchun?

### 7.8. Amaliy topshiriqlar

1. `eng_kattani_ol` funksiyasini uch usulda yozing: nusxa bilan, `sorted` bilan, `max` bilan. Har birida asl ro'yxat o'zgarmaganini tekshiring.
2. `qoshib_ber(royxat, element)` funksiyasini yozing: asl ro'yxatni o'zgartirmasdan, element qo'shilgan **yangi** ro'yxat qaytarsin.
3. `a = [[0, 0], [0, 0]]`, `b = a.copy()`, `b[0][0] = 5` dan keyin `a` nima bo'lishini oldindan yozing, tekshiring. Keyin `copy.deepcopy` bilan takrorlab, farqni tushuntiring.
4. `{"a": [1, 2], "b": [3]}` lug'atidan sayoz va chuqur nusxa oling. Nusxadagi ro'yxatlarni o'zgartirib, asl lug'atga ta'sirini solishtiring.
5. `talaba_qosh(ism, guruh=[])` funksiyasini yozib, uch marta chaqiring va natijani tushuntiring. So'ng `None` naqshi bilan to'g'rilang.
6. `__defaults__` yordamida 5-topshiriqdagi nosoz funksiyaning standart qiymati har chaqiruvdan keyin o'zgarganini isbotlang.
7. Quyidagi kod natijasini taxmin qiling va tushuntiring:

```python
def f(x, y=[]):
    y.append(x)
    return y

a = f(1)
b = f(2)
c = f(3, [])
print(a, b, c)
print(a is b)
```

## 8-bo'lim. Tipik xatolar, nazorat savollari va amaliy topshiriqlar

Bu bo'lim butun qo'llanmani jamlaydi: avval xatolar, keyin ularni oldindan aniqlash qoidasi, so'ng umumiy savollar va topshiriqlar.

### 8.1. Tipik xatolar jadvali

Quyidagi jadvallar xatolarni mavzu bo'yicha jamlaydi. "Sababi" ustunida xatoni tushuntirgan bo'lim ko'rsatilgan.

**A. Funksiya, parametr va** **`return`** **(1–2-bo'limlar)**

| Xato                                                        | Natijasi                                                | Sababi                                                              | To'g'risi                                                 |
| ----------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------- | --------------------------------------------------------- |
| `def salom(): ...` yozib, uni chaqirmaslik                  | Ekranda hech narsa chiqmaydi                            | `def` funksiyani faqat ta'riflaydi (1.3)                            | `salom()` deb chaqiring                                   |
| Funksiyada `print(x * x)` yozib, natijani hisobda ishlatish | `natija` — `None`, keyin `TypeError`                    | `print` qiymat qaytarmaydi, faqat ekranga chiqaradi (2.4)           | `return x * x`                                            |
| `kvadrat(3)` ni yozib, natijani saqlamaslik                 | Qiymat yo'qoladi                                        | `return` qiymatni chaqiruv o'rniga qo'yadi, uni saqlash kerak (2.5) | `n = kvadrat(3)`                                          |
| `return` dan keyin kod yozish                               | Bu qatorlar bajarilmaydi                                | `return` funksiyani tugatadi (2.5)                                  | Kodni `return` dan oldin yozing                           |
| Funksiya ichidagi o'zgaruvchini tashqarida ishlatish        | `NameError`                                             | Funksiya tugagach freym va lokal o'zgaruvchilar o'chadi (1.4)       | Qiymatni `return` bilan qaytaring                         |
| Argumentlar soni parametrlar soniga mos emas                | `TypeError: ... missing 1 required positional argument` | Har bir parametr to'ldirilishi kerak (2.3)                          | Argumentlar sonini tekshiring yoki standart qiymat bering |

**B. Argument uzatish va xotira (3–4-bo'limlar)**

| Xato                                                                        | Natijasi                                                    | Sababi                                                                    | To'g'risi                                 |
| --------------------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------- |
| `f(a=1, 2)`                                                                 | `SyntaxError: positional argument follows keyword argument` | Pozitsion argumentlar kalitlilardan oldin yoziladi (3.2)                  | `f(1, b=2)`                               |
| `f(1, a=2)`, bunda `a` birinchi parametr                                    | `TypeError: got multiple values for argument 'a'`           | Bitta parametr ikki marta to'ldirilgan (3.2)                              | Har parametrni bir marta bering           |
| `def f(a=1, b):`                                                            | `SyntaxError`                                               | Standart qiymatsiz parametr standart qiymatlidan keyin kela olmaydi (3.3) | `def f(b, a=1):`                          |
| `almashtir(x, y)` ichida `x, y = y, x` qilib, tashqarida almashishni kutish | Tashqaridagi o'zgaruvchilar o'zgarmaydi                     | Faqat lokal nomlar qayta bog'lanadi (4.3)                                 | `return y, x` va `a, b = almashtir(a, b)` |
| `b = a` ni nusxa deb o'ylash                                                | `b` o'zgarsa, `a` ham o'zgaradi                             | Bitta obyektga ikki nom bog'langan (4.2)                                  | `a.copy()` (7.2)                          |
| Qiymatlarni `is` bilan solishtirish                                         | Kutilmagan `False`                                          | `is` — bir xil obyekt, `==` — bir xil qiymat (4.2)                        | Qiymat uchun `==`, `None` uchun `is`      |

**C. Ma'lumotlar tuzilmalari parametr sifatida (5–7-bo'limlar)**

| Xato                                                                                     | Natijasi                                             | Sababi                                                      | To'g'risi                                      |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------- |
| `oshir(x)` chaqirib, `x` (son, matn) o'zgaradi deb kutish                                | `x` o'zgarmaydi                                      | O'zgarmas obyekt: lokal nom yangi obyektga bog'lanadi (5.2) | Funksiya `return` qilsin: `x = oshir(x)`       |
| `s[0] = "A"` yoki `t[0] = 99` (matn, tuple)                                              | `TypeError: ... does not support item assignment`    | `str` va `tuple` o'zgarmas (5.3, 5.4)                       | Yangi obyekt yarating                          |
| `a = a.append(4)` yoki `a = a.sort()`                                                    | `a` `None` bo'lib qoladi                             | Joyida o'zgartiruvchi metod `None` qaytaradi (6.5)          | `a.append(4)`; yangi ro'yxat uchun `sorted(a)` |
| Funksiya ichida `r = r + [4]` yoki `r = [...]` bilan tashqi ro'yxat o'zgaradi deb kutish | Tashqi ro'yxat o'zgarmaydi                           | Qayta tayinlash faqat lokal nomni o'zgartiradi (6.3)        | `r.append(4)` yoki `return`                    |
| `r += [4]` va `r = r + [4]` ni bir xil deb bilish                                        | Birinchisi tashqariga ta'sir qiladi, ikkinchisi yo'q | `+=` ro'yxatda joyida ishlaydi (6.3)                        | Qaysi biri kerakligini ongli tanlang           |
| Funksiya argumentni kutilmagan o'zgartiradi (masalan, `sonlar.sort()`)                   | Asl ma'lumot buziladi                                | Yon ta'sir (6.6)                                            | `sorted(...)`, `max(...)` yoki nusxa (7.2)     |
| Ichma-ich ro'yxatdan `a.copy()` bilan nusxa olish                                        | Ichki ro'yxat o'zgarsa, asl ham o'zgaradi            | Sayoz nusxa ichki obyektlarni umumiy qoldiradi (7.3)        | `copy.deepcopy(a)`                             |
| `def f(x, r=[])`                                                                         | Natijalar chaqiruvlar orasida to'planadi             | Standart qiymat bir marta yaratiladi (7.4)                  | `r=None` naqshi                                |

### 8.2. Xulosa: funksiya ichidagi o'zgarish tashqariga ta'sir qiladimi?

Qo'llanmaning asosiy savoli shu edi. Javobni uch qadamli tekshiruvga jamlaymiz:

| Qadam | Savol                                                                                                                                                                      | Javob                                                                                                                                      |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 1     | Parametr ustida nima qilinyapti: **nom qayta bog'lanyaptimi** (`r = ...`, o'zgarmas obyektda `+=`) yoki **obyektning o'zi o'zgaryaptimi** (`r.append(...)`, `r[i] = ...`)? | Nom qayta bog'lansa — tashqariga ta'sir **yo'q**. Obyektning o'zi o'zgarsa — 2-qadamga                                                     |
| 2     | Obyekt o'zgaruvchanmi?                                                                                                                                                     | `list`, `dict`, `set` bo'lsa — o'zgarish tashqarida **ko'rinadi**. `int`, `str`, `tuple` bo'lsa — amalning o'zi bajarilmaydi (`TypeError`) |
| 3     | Tashqarida shu obyektga boshqa nomlar ham bog'langanmi?                                                                                                                    | Ha bo'lsa — o'zgarish ularning barchasida ko'rinadi (4.2)                                                                                  |

| Parametr                       | Funksiya ichidagi amal                                      | Tashqariga ta'siri                             |
| ------------------------------ | ----------------------------------------------------------- | ---------------------------------------------- |
| `int`, `float`, `str`, `tuple` | Har qanday "o'zgartirish" (`+=`, `.upper()`, kesim)         | Yo'q: yangi obyekt, lokal nom qayta bog'lanadi |
| `list`, `dict`, `set`          | Joyida o'zgartirish (`append`, `d[k] = v`, `add`, `update`) | **Ha**                                         |
| `list`, `dict`, `set`          | Qayta tayinlash (`r = ...`, `r = r + [...]`)                | Yo'q                                           |
| Tuple ichidagi `list`          | Ichki ro'yxatni joyida o'zgartirish                         | **Ha** (faqat shu ichki obyekt)                |

> **Asosiy qoida.** Python funksiyaga **obyektga havolani** uzatadi. Parametr nomini qayta bog'lash tashqariga ta'sir qilmaydi. Obyektning o'zini o'zgartirish esa faqat obyekt o'zgaruvchan bo'lsa mumkin va tashqarida ham ko'rinadi. Asl ma'lumotni saqlash kerak bo'lsa, nusxa oling yoki yangi obyekt qaytaring.

### 8.3. Umumiy nazorat savollari

1. Funksiya chaqirilganda stek va freym qanday ishlaydi? Parametr bu jarayonda qanday hosil bo'ladi?
2. Python'da o'zgaruvchi nima? Argument uzatish usuli nima deyiladi va nima uchun?
3. Pozitsion, kalitli, standart qiymatli, `*args` va `**kwargs` uzatishni taqqoslang. Qachon qaysi biri qulay?
4. Nima uchun `int` va `str` parametrlarini funksiya ichida o'zgartirib bo'lmaydi? O'zgargan qiymatni tashqariga qanday uzatamiz?
5. Nima uchun `list` parametrini funksiya ichida o'zgartirish tashqarida ham ko'rinadi?
6. `r.append(4)`, `r = r + [4]` va `r += [4]` amallarini tashqariga ta'siri bo'yicha solishtiring.
7. Tuple o'zgarmas bo'lsa-da, funksiya uning ichidagi ro'yxatni nima uchun o'zgartira oladi?
8. Yon ta'sir nima? U qachon foydali, qachon xavfli?
9. Sayoz va chuqur nusxa orasidagi farqni xotira nuqtai nazaridan tushuntiring.
10. Standart qiymat sifatida `[]` nima uchun xavfli? U qanday to'g'rilanadi?
11. Funksiya argumentni o'zgartirmasligi uchun qanday yo'llar mavjud? Qaysi biri eng yaxshi?
12. `print` va `return` orasidagi farqni misol bilan tushuntiring.

### 8.4. Umumiy amaliy topshiriqlar

1. `statistika(*sonlar)` funksiyasini yozing: eng kichik, eng katta va o'rtacha qiymatni tuple ko'rinishida qaytarsin. Argument berilmasa, `None` qaytarsin.
2. `teskari_joyida(r)` (ro'yxatni joyida teskari qiladi) va `teskari_yangi(r)` (yangi teskari ro'yxat qaytaradi) funksiyalarini yozing. Ikkalasini sinab, asl ro'yxatga ta'sirini solishtiring.
3. `zaxira = {"non": 10, "sut": 5}` lug'ati berilgan. `zaxira_yangila(zaxira, **ozgarishlar)` funksiyasini yozing: `zaxira_yangila(zaxira, non=3, tuxum=12)` chaqirilganda lug'atni **joyida** yangilasin (mavjud miqdorga qo'shsin, yangi mahsulotni qo'shsin). So'ng asl lug'atni o'zgartirmay, yangi lug'at qaytaradigan variantini yozing.
4. `guruhlar = {"A": [80, 90], "B": [70]}` berilgan. `ballarni_oshir(guruhlar, qiymat)` funksiyasini yozing: har bir ballga `qiymat` qo'shilgan **yangi** lug'at qaytarsin. Asl `guruhlar` o'zgarmasligini isbotlang. Ichki ro'yxatlar borligini hisobga oling.
5. `yoz(xabar, jurnal=None)` funksiyasini yozing: `jurnal` berilmasa yangi ro'yxat yaratib, berilsa shu ro'yxatga xabarni qo'shib, ro'yxatni qaytarsin. Uchta chaqiruv bilan sinang.
6. Quyidagi kodda to'rtta xato bor. Har birini toping, sababini yozing va tuzating:

```python
def royxatga_qosh(element, royxat=[]):
    royxat.append(element)
    return royxat

def kvadratlar(sonlar):
    for i in range(len(sonlar)):
        sonlar[i] = sonlar[i] ** 2
    return sonlar

def katta_harf(matn):
    matn.upper()
    return matn

def oshir(son):
    son += 1

a = [1, 2, 3]
b = kvadratlar(a)
print(a, b)
x = 5
oshir(x)
print(x)
print(katta_harf("salom"))
print(royxatga_qosh(1), royxatga_qosh(2))
```

Kutilgan natija: `a` o'zgarmagan holda `[1, 2, 3] [1, 4, 9]`, keyin `6`, `SALOM`, `[1] [2]`.

1. Quyidagi kod natijasini taxmin qiling va har bir qatorni tushuntiring:

```python
def f(a, b=[], *args, **kwargs):
    b.append(a)
    args = args + (a,)
    kwargs["k"] = a
    return b, args, kwargs

x1 = f(1)
x2 = f(2, [], 3, p=4)
print(x1)
print(x2)
print(f(5))
```

1. **Mini-loyiha.** Talaba lug'at ko'rinishida beriladi: `{"ism": "Ali", "ballar": [80, 90]}`. Quyidagi funksiyalarni yozing:
    - `ball_qosh(talaba, ball)` — talabaning ballariga joyida ball qo'shadi, hech narsa qaytarmaydi;
    - `ortacha(talaba)` — o'rtacha ballni qaytaradi, talabani o'zgartirmaydi;
    - `eng_yaxshi(talabalar)` — talabalar ro'yxatidan o'rtacha balli eng yuqori talabani qaytaradi, ro'yxat va talabalarni o'zgartirmaydi;
    - `nusxa_bilan_qosh(talaba, ball)` — asl talabani o'zgartirmay, yangi ball qo'shilgan yangi talaba lug'atini qaytaradi.

    Har bir funksiyadan keyin asl ma'lumot kutilgandek o'zgargan yoki o'zgarmaganini `print`, `is` va `==` bilan tekshiring.

### 8.5. Qo'llanmada ko'rilmagan, keyin o'rganiladigan mavzular

| Mavzu                                                    | Izoh                                                                       |
| -------------------------------------------------------- | -------------------------------------------------------------------------- |
| Funksiyani parametr sifatida uzatish, `lambda`           | Funksiya ham obyekt, shuning uchun uni argument sifatida uzatish mumkin    |
| Rekursiya                                                | Funksiya o'zini chaqirishi; chaqiruvlar steki (1.4) bilan bevosita bog'liq |
| Nom doirasi (LEGB), `global`, `nonlocal`                 | Lokal o'zgaruvchilar (1.4) mavzusining davomi                              |
| Docstring va tur izohlari (_type hints_)                 | Funksiyani hujjatlash va parametr turlarini ko'rsatish                     |
| Faqat kalitli (`*`) va faqat pozitsion (`/`) parametrlar | 3-bo'limdagi uzatish turlarining kengaytmasi                               |
| Generatorlar va `yield`                                  | `return` ga o'xshash, lekin qiymatlarni birin-ketin beradi                 |

## 9-bo'lim. Yechilgan amaliy masalalar

### 9.1. Masalani yechishdan oldin

Har bir masalada funksiya yozishdan oldin to'rtta savolni bering:

| Qadam | Savol                                                                                               | Qayerdan javob olinadi |
| ----- | --------------------------------------------------------------------------------------------------- | ---------------------- |
| 1     | Parametr o'zgarmasmi yoki o'zgaruvchanmi?                                                           | 4.4                    |
| 2     | Asl ma'lumot o'zgarishi kerakmi (joyida) yoki o'zgarmay qolishi kerakmi (yangisini qaytarish)?      | 6.5                    |
| 3     | Asl ma'lumot saqlanishi kerak bo'lsa, ichma-ich o'zgaruvchan obyekt bormi (`copy` yoki `deepcopy`)? | 7.3                    |
| 4     | Yozgandan keyin: asl ma'lumot kutilgandek o'zgardimi yoki o'zgarmadimi?                             | `print`, `is`, `==`    |

### 9.2. Masala 1. Juft sonlarni ajratish (yangi ro'yxat qaytarish)

**Shart.** Sonlar ro'yxatidan faqat juft sonlardan iborat **yangi** ro'yxat qaytaruvchi funksiya yozing. Asl ro'yxat o'zgarmasin.

```python
def juftlar(sonlar):
    natija = []
    for s in sonlar:
        if s % 2 == 0:
            natija.append(s)
    return natija

asl = [3, 8, 5, 12, 7, 6]
j = juftlar(asl)
print(j)
print(asl)
```

Natija:

```javascript
[8, 12, 6]
[3, 8, 5, 12, 7, 6]
```

**Tushuntirish.** `natija` — funksiya freymidagi lokal nom. `return natija` bajarilganda freym o'chadi, lekin ro'yxat **obyekti** yo'qolmaydi: chaqiruvchi `j` nomi unga bog'lanadi (2.5, 4.2). Asl `asl` ro'yxatiga faqat o'qildi, shuning uchun u o'zgarmadi.

### 9.3. Masala 2. Toq sonlarni joyida o'chirish

**Shart.** Ro'yxatdan toq sonlarni **joyida** o'chiruvchi funksiya yozing (hech narsa qaytarmasin).

Avval ko'pchilik qiladigan xato variantga qaraymiz:

```python
def xato_variant(sonlar):
    for s in sonlar:
        if s % 2 != 0:
            sonlar.remove(s)

a = [3, 5, 8, 7, 7, 6]
xato_variant(a)
print(a)
```

Natija:

```javascript
[5, 8, 7, 6]
```

Toq sonlar (`5`, `7`) qolib ketdi. Sababi: `for` ro'yxatni indeks bo'yicha aylanadi. Element o'chirilganda keyingi elementlar chapga siljiydi va aylanish **keyingi elementni o'tkazib yuboradi**. Shuning uchun ro'yxatni aylanayotganda uning o'zini o'zgartirmaslik kerak.

To'g'ri yechim: aylanish **nusxa** ustida, o'zgartirish **asl** ro'yxatda (7.2-bo'lim):

```python
def toqlarni_ochir(sonlar):
    for s in sonlar.copy():
        if s % 2 != 0:
            sonlar.remove(s)

a = [3, 5, 8, 7, 7, 6]
toqlarni_ochir(a)
print(a)
```

Natija:

```javascript
[8, 6]
```

**Tushuntirish.** `sonlar.copy()` aylanish uchun alohida ro'yxat beradi, `sonlar.remove(s)` esa asl obyektni joyida o'zgartiradi. Funksiya hech narsa qaytarmaydi, chunki o'zgarish `a` orqali ko'rinadi (6.2).

### 9.4. Masala 3. Harflarni sanash (lug'at qaytarish)

**Shart.** Matndagi har bir harf necha marta uchrashini lug'at ko'rinishida qaytaring.

```python
def harflarni_sana(matn):
    sanoq = {}
    for harf in matn:
        if harf in sanoq:
            sanoq[harf] += 1
        else:
            sanoq[harf] = 1
    return sanoq

print(harflarni_sana("banan"))
```

Natija:

```javascript
{'b': 1, 'a': 2, 'n': 2}
```

**Tushuntirish.** Parametr `matn` — o'zgarmas `str` (5.3), uni o'zgartirishga hojat ham yo'q. Natija — funksiya ichida yaratilgan yangi lug'at, u `return` bilan chiqariladi.

### 9.5. Masala 4. Zaxirani yangilash (`**kwargs`, joyida va yangi)

**Shart.** `zaxira = {"non": 10, "sut": 5}` lug'ati berilgan. `zaxira_yangila(zaxira, **ozgarishlar)` funksiyasi lug'atni joyida yangilasin: mavjud mahsulot miqdoriga qo'shsin, yangi mahsulotni qo'shsin. Keyin asl lug'atni saqlaydigan variantini yozing.

```python
def zaxira_yangila(zaxira, **ozgarishlar):
    for mahsulot, miqdor in ozgarishlar.items():
        if mahsulot in zaxira:
            zaxira[mahsulot] += miqdor
        else:
            zaxira[mahsulot] = miqdor

zaxira = {"non": 10, "sut": 5}
zaxira_yangila(zaxira, non=3, tuxum=12)
print(zaxira)
```

Natija:

```javascript
{'non': 13, 'sut': 5, 'tuxum': 12}
```

Asl lug'atni saqlaydigan variant:

```python
def zaxira_yangi(zaxira, **ozgarishlar):
    yangi = zaxira.copy()
    for mahsulot, miqdor in ozgarishlar.items():
        if mahsulot in yangi:
            yangi[mahsulot] += miqdor
        else:
            yangi[mahsulot] = miqdor
    return yangi

zaxira2 = {"non": 10, "sut": 5}
yangi = zaxira_yangi(zaxira2, non=3, tuxum=12)
print(yangi)
print(zaxira2)
```

Natija:

```javascript
{'non': 13, 'sut': 5, 'tuxum': 12}
{'non': 10, 'sut': 5}
```

**Tushuntirish.** `**ozgarishlar` kalitli argumentlarni lug'atga yig'adi (3.5). Ikkinchi variantda sayoz nusxa (`copy()`) yetarli: qiymatlar o'zgarmas `int`, ichma-ich o'zgaruvchan obyekt yo'q (7.3).

### 9.6. Masala 5. Takrorlanuvchilarni olib tashlash (`set` yordamida)

**Shart.** Ro'yxatdan takrorlanuvchi elementlarni olib tashlang, elementlarning dastlabki tartibini saqlang. Yangi ro'yxat qaytaring.

```python
def takrorsiz(royxat):
    korilgan = set()
    natija = []
    for e in royxat:
        if e not in korilgan:
            korilgan.add(e)
            natija.append(e)
    return natija

print(takrorsiz([3, 1, 3, 2, 1, 5]))
```

Natija:

```javascript
[3, 1, 2, 5]
```

**Tushuntirish.** `korilgan` to'plami "bu element allaqachon uchraganmi?" savoliga tez javob beradi. To'plam funksiya freymida yaratiladi va `return` dan keyin yo'qoladi, tashqariga faqat `natija` chiqadi. `list(set(royxat))` yozish ham takrorlarni olib tashlaydi, lekin to'plamda tartib kafolatlanmagani uchun dastlabki tartib saqlanmasligi mumkin.

### 9.7. Masala 6. Ichma-ich ballarni oshirish (`deepcopy`)

**Shart.** `guruhlar = {"A": [80, 90], "B": [70]}` berilgan. Har bir ballga `qiymat` qo'shilgan **yangi** lug'at qaytaring. Asl `guruhlar` o'zgarmasin.

```python
import copy

def ballarni_oshir(guruhlar, qiymat):
    yangi = copy.deepcopy(guruhlar)
    for nom in yangi:
        for i in range(len(yangi[nom])):
            yangi[nom][i] += qiymat
    return yangi

guruhlar = {"A": [80, 90], "B": [70]}
y = ballarni_oshir(guruhlar, 5)
print(y)
print(guruhlar)
```

Natija:

```javascript
{'A': [85, 95], 'B': [75]}
{'A': [80, 90], 'B': [70]}
```

**Tushuntirish.** Lug'at qiymatlari — ro'yxatlar, ya'ni ichma-ich o'zgaruvchan obyektlar. Agar `deepcopy` o'rniga `guruhlar.copy()` yozilganda, ichki ro'yxatlar asl bilan umumiy qolardi va `yangi[nom][i] += qiymat` asl lug'atni ham o'zgartirardi: `print(guruhlar)` natijasi `{'A': [85, 95], 'B': [75]}` bo'lardi (7.3).

### 9.8. Masala 7. To'rtta xatoni topish (8.4-bo'lim, 6-topshiriq)

Xatoli kod va uning haqiqiy natijalari:

| Funksiya                            | Xato                                         | Haqiqiy natija                                                | Sababi                                                                                    |
| ----------------------------------- | -------------------------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `royxatga_qosh(element, royxat=[])` | Standart qiymat sifatida `[]`                | `print(royxatga_qosh(1), royxatga_qosh(2))` → `[1, 2] [1, 2]` | Standart ro'yxat bir marta yaratiladi, ikkala chaqiruv ham o'sha obyektni qaytaradi (7.4) |
| `kvadratlar(sonlar)`                | Argumentni joyida o'zgartirib, uni qaytarish | `print(a, b)` → `[1, 4, 9] [1, 4, 9]`                         | Asl ro'yxat buzildi, `a` va `b` — bitta obyekt (6.6)                                      |
| `katta_harf(matn)`                  | `matn.upper()` natijasi saqlanmagan          | `print(katta_harf("salom"))` → `salom`                        | `upper()` yangi satr qaytaradi, `matn` o'zgarmaydi (5.3)                                  |
| `oshir(son)`                        | `return` yo'q                                | `x` hamon `5`                                                 | Lokal nom qayta bog'lanadi va qiymat qaytarilmaydi (5.2)                                  |

Tuzatilgan kod:

```python
def royxatga_qosh(element, royxat=None):
    if royxat is None:
        royxat = []
    royxat.append(element)
    return royxat

def kvadratlar(sonlar):
    natija = []
    for s in sonlar:
        natija.append(s ** 2)
    return natija

def katta_harf(matn):
    return matn.upper()

def oshir(son):
    return son + 1

a = [1, 2, 3]
b = kvadratlar(a)
print(a, b)
x = 5
x = oshir(x)
print(x)
print(katta_harf("salom"))
print(royxatga_qosh(1), royxatga_qosh(2))
```

Natija:

```javascript
[1, 2, 3] [1, 4, 9]
6
SALOM
[1] [2]
```

### 9.9. Masala 8. Parametrlar bilan murakkab holat (8.4-bo'lim, 7-topshiriq)

```python
def f(a, b=[], *args, **kwargs):
    b.append(a)
    args = args + (a,)
    kwargs["k"] = a
    return b, args, kwargs

x1 = f(1)
x2 = f(2, [], 3, p=4)
print(x1)
print(x2)
print(f(5))
```

Natija:

```javascript
([1], (1,), {'k': 1})
([2], (3, 2), {'p': 4, 'k': 2})
([1, 5], (5,), {'k': 5})
```

| Chaqiruv           | `a` | `b`                                          | `args`            | `kwargs`                        | Izoh                                                      |
| ------------------ | --- | -------------------------------------------- | ----------------- | ------------------------------- | --------------------------------------------------------- |
| `f(1)`             | `1` | standart ro'yxat `[]`, so'ng `[1]`           | `()` → `(1,)`     | `{}` → `{'k': 1}`               | `b` argument berilmagani uchun saqlangan standart ro'yxat |
| `f(2, [], 3, p=4)` | `2` | berilgan yangi `[]`, so'ng `[2]`             | `(3,)` → `(3, 2)` | `{'p': 4}` → `{'p': 4, 'k': 2}` | Standart ro'yxatga tegilmadi                              |
| `f(5)`             | `5` | **o'sha** standart ro'yxat: `[1]` → `[1, 5]` | `(5,)`            | `{'k': 5}`                      | Birinchi chaqiruvdagi `1` hali ham ro'yxatda              |

**Tushuntirish.** `b` standart qiymat tuzog'iga tushadi (7.4): birinchi va uchinchi chaqiruv bitta ro'yxatni ishlatadi. Bu ro'yxatni `x1[0]` ham ko'rsatib turibdi, shuning uchun `f(5)` dan keyin `x1[0]` ham `[1, 5]` ga aylanadi. `args` esa har safar yangi tuple (o'zgarmas, `args + (a,)` yangisini yaratadi), `kwargs` har chaqiruvda yangi lug'at bo'ladi, shu sababli ular chaqiruvlar orasida aralashmaydi.

### 9.10. Masala 9. Talabalar (mini-loyiha, 8.4-bo'lim, 8-topshiriq)

```python
def ball_qosh(talaba, ball):
    talaba["ballar"].append(ball)

def ortacha(talaba):
    return sum(talaba["ballar"]) / len(talaba["ballar"])

def eng_yaxshi(talabalar):
    eng = talabalar[0]
    for t in talabalar:
        if ortacha(t) > ortacha(eng):
            eng = t
    return eng

def nusxa_bilan_qosh(talaba, ball):
    yangi = {"ism": talaba["ism"], "ballar": talaba["ballar"].copy()}
    yangi["ballar"].append(ball)
    return yangi

ali = {"ism": "Ali", "ballar": [80, 90]}
vali = {"ism": "Vali", "ballar": [70, 100, 85]}

ball_qosh(ali, 100)
print(ali)
print(ortacha(ali))
print(eng_yaxshi([ali, vali])["ism"])
print(eng_yaxshi([ali, vali]) is ali)

ali2 = nusxa_bilan_qosh(ali, 60)
print(ali2["ballar"])
print(ali["ballar"])
print(ali2 is ali, ali2["ballar"] is ali["ballar"])
```

Natija:

```javascript
{'ism': 'Ali', 'ballar': [80, 90, 100]}
90.0
Ali
True
[80, 90, 100, 60]
[80, 90, 100]
False False
```

| Funksiya           | Uslub                                       | Asl ma'lumotga ta'siri                                           |
| ------------------ | ------------------------------------------- | ---------------------------------------------------------------- |
| `ball_qosh`        | Joyida o'zgartirish, `None` qaytaradi       | `ali` o'zgardi                                                   |
| `ortacha`          | Faqat o'qish                                | O'zgarmadi                                                       |
| `eng_yaxshi`       | Mavjud obyektga **havola** qaytaradi        | O'zgarmadi, lekin natija asl obyektning o'zi (`is ali` → `True`) |
| `nusxa_bilan_qosh` | Yangi lug'at va ballar ro'yxatining nusxasi | O'zgarmadi                                                       |

**Tushuntirish.** `eng_yaxshi` nusxa emas, ro'yxatdagi talabaning o'zini qaytaradi: natijani o'zgartirsak, `ali` ham o'zgaradi. `nusxa_bilan_qosh` da `"ism"` o'zgarmas satr bo'lgani uchun uni ko'chirish kifoya, `"ballar"` o'zgaruvchan ro'yxat bo'lgani uchun uning nusxasi olinadi. Bu yerda `deepcopy` ham ishlardi, lekin ichki ro'yxat faqat butun sonlardan iborat bo'lgani uchun `copy()` yetarli.

### 9.11. Masalalar jamlanmasi

| Masala                    | Tuzilma                 | Uslub           | Asosiy g'oya                                                  | Bo'lim   |
| ------------------------- | ----------------------- | --------------- | ------------------------------------------------------------- | -------- |
| 1. Juft sonlar            | `list`                  | Yangi qaytarish | `return` obyektni saqlab qoladi                               | 2.5, 6.5 |
| 2. Toq sonlarni o'chirish | `list`                  | Joyida          | Aylanayotgan ro'yxatni o'zgartirmaslik, nusxa ustida aylanish | 6.3, 7.2 |
| 3. Harflarni sanash       | `str`, `dict`           | Yangi qaytarish | O'zgarmas parametr, yangi lug'at                              | 5.3      |
| 4. Zaxira                 | `dict`                  | Joyida va yangi | `**kwargs`, sayoz nusxa                                       | 3.5, 7.3 |
| 5. Takrorsiz              | `list`, `set`           | Yangi qaytarish | To'plam yordamchi tuzilma sifatida                            | 6.4      |
| 6. Ballarni oshirish      | `dict` ichida `list`    | Yangi qaytarish | `deepcopy`                                                    | 7.3      |
| 7. To'rt xato             | `list`, `str`, `int`    | Aralash         | Standart qiymat, yon ta'sir, `return`                         | 5–7      |
| 8. Murakkab parametrlar   | `list`, `tuple`, `dict` | Aralash         | Standart qiymat va `*args`, `**kwargs`                        | 3.7, 7.4 |
| 9. Talabalar              | `dict` ichida `list`    | Aralash         | Joyida, yangi va havola qaytarish                             | 6, 7     |
