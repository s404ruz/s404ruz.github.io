---
title: "Ma’lumot tuzilmalari"
subtitle: "ro‘yxatlar (list) va kortejlar (tuple)"
course: "dasturlash-asoslari"
kind: "mavzu"
number: 6
slug: "6-mavzu"
notionId: "3fcbf1d8-d31f-81c7-a07f-c4e63c84eda3"
updated: "2026-11-25T05:55:00.000Z"
---

### Mundarija

1. Nima uchun bitta o‘zgaruvchi yetmaydi? — ko‘p qiymatni alohida o‘zgaruvchilarda saqlash muammosi, xotira nuqtai nazari, bitta nom va indeks g‘oyasi, ma’lumotlar tuzilmasi va ketma-ketlik.
2. Ro‘yxat (list) xotirada qanday saqlanadi? — element manzilini hisoblash, indeks nima uchun 0 dan boshlanishi, havolalar, `[]`, `list()`, `range()` va `[0] * n` orqali ro‘yxat yaratish.
3. Ro‘yxat elementlari bilan ishlash — manfiy indeks, kesim (slicing), elementni o‘zgartirish, `for`, `range(len(...))` va `enumerate()` bilan sikl.
4. Ro‘yxat metodlari va amallari — `append`, `insert`, `extend`, `remove`, `pop`, `del`, `clear`, qidirish, `sort()` va `sorted()`, `len`, `min`, `max`, `sum`, joyida o‘zgartirish va yangi ob’ekt.
5. Nusxalash va ichma-ich ro‘yxatlar — `b = a` va ikkinchi nom, `==` va `is`, yuzaki va chuqur nusxa, jadval (matritsa), `[[0] * 3] * 3` xatosi.
6. Kortej (tuple) — o‘zgarmas ketma-ketlik, kortejni yaratish va vergulning roli, kortejdagi amallar, paketdan chiqarish, kortej ichidagi o‘zgaruvchan ob’ektlar.
7. Ro‘yxat va kortejni taqqoslash — o‘zgaruvchanlik, xotira va ma’no bo‘yicha farqlar, tanlash qoidalari, `list()` va `tuple()` orqali o‘zaro o‘tkazish.
8. Ro‘yxat generatorlari (list comprehension) — sikldan generatorga o‘tish, `if` va `if-else` shartlari, ikki `for` bilan jadval yaratish, generator va oddiy sikl tanlovi.
9. Amaliy masalalar yechimi — masalani yechish tartibi, bir o‘lchovli ro‘yxat, ichma-ich ro‘yxat va kortejlar ro‘yxati bo‘yicha yechilgan masalalar, mustaqil topshiriqlar va yakuniy nazorat savollari.

---

## 1-bob. Nima uchun bitta o‘zgaruvchi yetmaydi?

### Bobning maqsadi

Ushbu bobda bir nechta qiymatni alohida o‘zgaruvchilarda saqlash qanday muammolarga olib kelishi aniq masala asosida ko‘rib chiqiladi. Muammo xotira nuqtai nazaridan tahlil qilinadi va undan ma’lumotlar tuzilmasi, ketma-ketlik hamda indeks tushunchalari kelib chiqadi.

Bob yakunida talaba nima uchun ma’lumotlar tuzilmalariga ehtiyoj tug‘ilishini tushuntira olishi, ketma-ketlik va indeks tushunchalarini izohlay olishi kerak. Bu bob ro‘yxat va kortejlarni o‘rganishga tayyorgarlik hisoblanadi: ularning sintaksisi va metodlari keyingi boblarda batafsil ko‘riladi.

### 1.1. Masala: talabalar baholarini qayta ishlash

Bizga 5 nafar talabaning baholari berilgan: 85, 72, 90, 68 va 77. Ularning o‘rtacha bahosini hisoblash kerak.

Eng sodda yo‘l: har bir bahoni alohida o‘zgaruvchida saqlaymiz.

```python
baho1 = 85
baho2 = 72
baho3 = 90
baho4 = 68
baho5 = 77

jami = baho1 + baho2 + baho3 + baho4 + baho5
ortacha = jami / 5
print("O'rtacha baho:", ortacha)
```

Dastur natijasi:

```text
O'rtacha baho: 78.4
```

Dastur to‘g‘ri ishlaydi. Shunday bo‘lsa, muammo nimada?

### 1.2. Savol: talabalar soni ko‘paysa-chi?

Tasavvur qiling, guruhda 5 emas, 30 nafar talaba bor. Yoki 1000 nafar. Yuqoridagi usulda nima o‘zgaradi?

- 30 ta o‘zgaruvchi (`baho1`, `baho2`, ..., `baho30`) yozish kerak bo‘ladi.
- Yig‘indi ifodasida 30 ta nomni birma-bir yozib chiqish kerak bo‘ladi.
- `5` ga bo‘lish o‘rniga `30` ga bo‘lishni unutmaslik kerak.

Muammo faqat kod hajmida emas. Asosiy savol quyidagicha: **dasturchi ko‘p qiymatni siklda qayta ishlay oladimi?**

Siklda har bir qadamda `baho1`, `baho2`, `baho3`, ... nomlarini ketma-ket olish kerak, deylik. Buni quyidagicha yozib ko‘ramiz:

```python
baho1 = 85

i = 1
print("baho" + str(i))
```

Natija:

```text
baho1
```

Bu `85` emas. Dastur `"baho"` va `"1"` satrlarini birlashtirib, yangi **satr** hosil qildi. O‘zgaruvchining nomi satr sifatida yig‘ilsa, u o‘zgaruvchining qiymatiga aylanmaydi. Demak, alohida nomli o‘zgaruvchilarni sikl yordamida birma-bir olib bo‘lmaydi.

Yana bir holat: talabalar sonini dastur ishga tushganda foydalanuvchi kiritadi. Unda dasturni yozayotganimizda nechta o‘zgaruvchi kerakligini umuman bilmaymiz.

Shunday qilib, alohida o‘zgaruvchilar usuli uchta muammoga olib keladi:

1. **Kod hajmi** qiymatlar soniga qarab o‘sib boradi.
2. **Sikl ishlatib bo‘lmaydi**, chunki har bir qiymatning nomi alohida.
3. **Qiymatlar soni oldindan noma’lum** bo‘lsa, dasturni umuman yozib bo‘lmaydi.

### 1.3. Xotira nuqtai nazaridan qaraymiz

Muammo nima uchun yuzaga kelayotganini tushunish uchun xotirada nima sodir bo‘layotganiga qaraymiz.

O‘zgaruvchi xotiradagi qiymatga berilgan **nom**dir. `baho1`, `baho2`, ... deb alohida o‘zgaruvchi yaratganimizda, kompyuter har bir qiymatni mustaqil saqlaydi. Kompyuter nuqtai nazaridan bu 5 ta bir-biriga aloqasi yo‘q qiymatdir. U bu qiymatlar bitta guruhga tegishli ekanini "bilmaydi". Bu bog‘lanishni faqat biz, nomlarning oxiridagi raqamlarga qarab, tasavvurimizda o‘ylaymiz.

Bu holatni uyda alohida joylarda turgan 5 ta quti bilan solishtirish mumkin: har birining o‘z nomi bor, lekin ular orasida tartib ham, umumiy bog‘lanish ham yo‘q.

Agar qiymatlar **bir nom ostida, tartib bilan** saqlansa-chi? Bu holatni raqamlangan bo‘limlarga ega bitta javonga o‘xshatish mumkin:

```text
Alohida o'zgaruvchilar (bir-biriga bog'lanmagan):

  baho1 -> 85      baho2 -> 72      baho3 -> 90      baho4 -> 68      baho5 -> 77

Bitta nom ostida tartibli saqlash:

  baholar
  indeks:   0     1     2     3     4
         +-----+-----+-----+-----+-----+
         | 85  | 72  | 90  | 68  | 77  |
         +-----+-----+-----+-----+-----+
```

Bu yerda har bir qiymat endi nom bilan emas, **tartib raqami** bilan ajratiladi. Bu raqam **indeks** deb ataladi. Indeks 0 dan boshlanishiga e’tibor bering. Buning sababi 2-bobda xotira nuqtai nazaridan tushuntiriladi.

**Eslatma.** Yuqoridagi rasm soddalashtirilgan. Python xotirada qiymatlarni aslida qanday saqlashini (ya’ni ro‘yxat ichida qiymatning o‘zi emas, unga havola saqlanishini) 2-bobda ko‘ramiz.

### 1.4. Yechim: bitta nom, ko‘p qiymat

Yuqoridagi savolga javob quyidagicha: ko‘p qiymatni saqlash uchun **bitta nom** va **tartib raqami (indeks)** yetarli. Endi shu g‘oya asosida masalani qayta yechamiz:

```python
baholar = [85, 72, 90, 68, 77]

jami = 0
for b in baholar:
    jami += b

print("O'rtacha baho:", jami / len(baholar))
```

Natija:

```text
O'rtacha baho: 78.4
```

Natija avvalgisi bilan bir xil, lekin dastur tuzilishi o‘zgardi:

- barcha baholar bitta `baholar` nomi ostida turibdi;
- yig‘indini hisoblash uchun sikl ishlatildi;
- bo‘lish uchun `5` raqamini qo‘lda yozish o‘rniga `len(baholar)` (elementlar soni) ishlatildi.

Endi talabalar soni 30 ta bo‘lsa, dasturning faqat ro‘yxati o‘zgaradi, hisoblash qismi esa o‘z holicha qoladi.

Talabalar soni oldindan noma’lum bo‘lgan holat ham xuddi shunday hal bo‘ladi:

```python
n = int(input("Talabalar soni: "))
baholar = []

for _ in range(n):
    baholar.append(int(input("Baho: ")))

print("O'rtacha baho:", sum(baholar) / n)
```

Namuna uchun dastur ishga tushirilishi:

```text
Talabalar soni: 3
Baho: 80
Baho: 90
Baho: 70
O'rtacha baho: 80.0
```

**Eslatma.** `append` va `sum` ro‘yxat metodi va funksiyasi hisoblanadi. Ular 4-bobda batafsil o‘rganiladi. Hozircha ularning vazifasi shunday: `append` ro‘yxat oxiriga qiymat qo‘shadi, `sum` barcha qiymatlar yig‘indisini hisoblaydi.

**Ikki usulning taqqoslanishi**

| Mezon                                | Alohida o‘zgaruvchilar            | Bitta nom ostida tartibli saqlash |
| ------------------------------------ | --------------------------------- | --------------------------------- |
| Qiymatlar soni o‘zgarsa              | Kodni qayta yozish kerak          | Faqat ma’lumotning o‘zi o‘zgaradi |
| Sikl bilan ishlash                   | Mumkin emas                       | Mumkin                            |
| Qiymatga murojaat                    | Har birining nomi bo‘yicha        | Indeks bo‘yicha                   |
| Qiymatlar orasidagi bog‘lanish       | Dastur uchun mavjud emas          | Dastur uchun bitta butun          |
| Kod hajmi                            | Qiymatlar soniga mutanosib o‘sadi | Deyarli o‘zgarmaydi               |
| Soni oldindan noma’lum bo‘lgan holat | Yechib bo‘lmaydi                  | Oson yechiladi                    |

Shu paytgacha biz savolga javob qidirdik. Endi shu g‘oyani rasmiy tushunchalar bilan nomlaymiz.

**Ma’lumotlar tuzilmasi** (data structure) — bir nechta qiymatni xotirada tartibli saqlash va ular ustida amallar bajarish usulidir.

**Ketma-ketlik** (sequence) — qiymatlari tartib bilan joylashgan va har biriga indeks orqali murojaat qilish mumkin bo‘lgan ma’lumotlar tuzilmasi.

Indeks bo‘yicha murojaat qilish qiymatni olish uchun kvadrat qavs ishlatilishini bildiradi:

```python
baholar = [85, 72, 90, 68, 77]

print(baholar[0])
print(baholar[4])
```

Natija:

```text
85
77
```

Siz ketma-ketlik bilan avvaldan tanishsiz. **Satr** (`str`) ham ketma-ketlikdir: uning har bir belgisi o‘z indeksiga ega.

```python
soz = "Salom"
print(soz[0])
print(soz[4])
print(len(soz))
```

Natija:

```text
S
m
5
```

Python tilida ketma-ketlik turlariga quyidagilar kiradi:

| Tur              | Misol          | Qisqacha tavsifi                                            |
| ---------------- | -------------- | ----------------------------------------------------------- |
| `str` (satr)     | `"Salom"`      | Belgilar ketma-ketligi                                      |
| `list` (ro‘yxat) | `[85, 72, 90]` | Qiymatlar ketma-ketligi, keyin o‘zgartirish **mumkin**      |
| `tuple` (kortej) | `(85, 72, 90)` | Qiymatlar ketma-ketligi, keyin o‘zgartirish **mumkin emas** |

Shu jadvaldan keyingi boblar uchun muhim savol kelib chiqadi: qiymatlarni saqlab bo‘lgandan keyin ularni o‘zgartirish kerakmi? Agar kerak bo‘lsa, `list` ishlatiladi. Agar ma’lumot o‘zgarmasligi kerak bo‘lsa, `tuple` ishlatiladi. Bu farq 6- va 7-boblarda batafsil ko‘riladi.

### 1.5. Tipik xatolar

| Xato                                                                     | Sababi                                                   | To‘g‘ri yo‘li                                                 |
| ------------------------------------------------------------------------ | -------------------------------------------------------- | ------------------------------------------------------------- |
| Har bir qiymat uchun alohida o‘zgaruvchi yaratish: `baho1`, `baho2`, ... | Qiymatlar guruh ekani hisobga olinmagan                  | Qiymatlarni bitta ro‘yxatga joylash: `baholar = [85, 72, 90]` |
| O‘zgaruvchi nomini satr bilan yig‘ish: `"baho" + str(i)`                 | Natija satr bo‘ladi, o‘zgaruvchining qiymati emas        | Ro‘yxat va indeks ishlatish: `baholar[i]`                     |
| Indeksni 1 dan boshlash: 5 elementli ro‘yxatda `baholar[5]`              | Indeks 0 dan boshlanadi, oxirgi indeks 4                 | Oxirgi element indeksi: `len(baholar) - 1`                    |
| Bo‘sh ro‘yxat o‘rtachasini hisoblash: `sum(baholar) / len(baholar)`      | `len(baholar)` 0 ga teng bo‘lib, 0 ga bo‘lish yuz beradi | Hisoblashdan oldin ro‘yxat bo‘sh emasligini tekshirish        |

Birinchi xatoga misol (`baholar[5]`):

```python
baholar = [85, 72, 90, 68, 77]
print(baholar[5])
```

Natija:

```text
IndexError: list index out of range
```

Ikkinchi xatoga misol (bo‘sh ro‘yxat):

```python
baholar = []
print(sum(baholar) / len(baholar))
```

Natija:

```text
ZeroDivisionError: division by zero
```

### Bob bo‘yicha xulosa

Ko‘p qiymatni alohida o‘zgaruvchilarda saqlash kod hajmini oshiradi, sikl ishlatishga imkon bermaydi va qiymatlar soni oldindan noma’lum bo‘lganda umuman yaroqsiz bo‘lib qoladi. Yechim — qiymatlarni bitta nom ostida tartib bilan saqlash va har biriga tartib raqami (indeks) orqali murojaat qilish.

Bunday saqlash usuli ma’lumotlar tuzilmasi, uning tartibli turi esa ketma-ketlik deb ataladi. Python’da `str`, `list` va `tuple` ketma-ketliklar hisoblanadi: `list` o‘zgartirilishi mumkin, `tuple` esa mumkin emas.

### Nazorat savollari

1. 100 ta qiymatni alohida o‘zgaruvchilarda saqlash qanday muammolarga olib keladi?
2. Nima uchun `"baho" + str(i)` ifodasi `baho1` o‘zgaruvchisining qiymatini bermaydi?
3. Indeks nima? 5 elementli ketma-ketlikda oxirgi element indeksi nega 4 ga teng?
4. Ma’lumotlar tuzilmasi va ketma-ketlik tushunchalarini o‘z so‘zlaringiz bilan izohlang.
5. Satrni nima uchun ketma-ketlik deb hisoblash mumkin? Misol keltiring.
6. Quyidagi kod nima chiqaradi?

    ```python
    sonlar = [10, 20, 30, 40]
    print(sonlar[1])
    print(sonlar[3])
    print(len(sonlar))
    ```

### Amaliy topshiriqlar

**1-topshiriq.** 5 ta kunlik haroratni (masalan, 21, 24, 19, 23, 25) alohida o‘zgaruvchilarda saqlab, o‘rtacha haroratni hisoblang. So‘ng qiymatlar sonini 8 taga oshirib ko‘ring va dasturning nechta joyini o‘zgartirishga to‘g‘ri kelganini sanang.

**2-topshiriq.** Xuddi shu masalani ro‘yxat va `for` sikli yordamida yeching. Qiymatlar soni 8 taga oshganda dasturning nechta joyi o‘zgarishini sanang va 1-topshiriq natijasi bilan solishtiring.

**3-topshiriq.** Baholar ro‘yxatidan `max()` va `min()` funksiyalari yordamida eng yuqori va eng past bahoni toping va chiqaring. Ro‘yxat: `[85, 72, 90, 68, 77]`.

**4-topshiriq.** `"Dasturlash"` satrining birinchi va oxirgi harfini indeks yordamida chiqaring. Oxirgi harf indeksini `len()` yordamida hisoblang.

**5-topshiriq.** Foydalanuvchi avval talabalar sonini, so‘ng har bir talabaning bahosini kiritadi. Dastur o‘rtacha bahoni va o‘rtachadan yuqori baho olgan talabalar sonini chiqarsin.

**6-topshiriq.** Mulohaza yuriting: 5-topshiriqni faqat alohida o‘zgaruvchilar yordamida yechish mumkinmi? Javobingizni asoslang.

## 2-bob. Ro‘yxat (list) xotirada qanday saqlanadi?

### Bobning maqsadi

Ushbu bobda ro‘yxat xotirada qanday joylashishi, kompyuter elementni indeks bo‘yicha qanday tez topishi va indeks nima uchun 0 dan boshlanishi o‘rganiladi. Shuningdek, ro‘yxat qiymatlarning o‘zini emas, ularga **havolalarni** saqlashi va ro‘yxat yaratishning asosiy usullari ko‘rib chiqiladi.

Bob yakunida talaba element manzilini hisoblash formulasini tushuntira olishi, ro‘yxatning turli turdagi qiymatlarni saqlash sababini havola tushunchasi orqali izohlay olishi hamda ro‘yxatni `[]`, `list()`, `range()` va `[0] * n` yordamida yarata olishi kerak.

### 2.1. Savol: kompyuter `baholar[3]` ni qanday tez topadi?

1-bobda biz ro‘yxatdan indeks bo‘yicha qiymat olishni ko‘rdik: `baholar[3]`. Endi savol tug‘iladi: ro‘yxatda 5 ta emas, 1 000 000 ta element bo‘lsa ham, kompyuter kerakli elementni qanday qilib bir zumda topadi? U ro‘yxatni boshidan birma-bir ko‘rib chiqmaydi-ku.

Javobni topish uchun xotirani soddalashtirilgan holda tasavvur qilamiz. **Xotira** — bu ketma-ket joylashgan baytlar qatori bo‘lib, har bir bayt o‘zining **manzili** (tartib raqami) ga ega.

Agar ro‘yxatning katakchalari xotirada **ketma-ket** joylashgan va har birining o‘lchami **bir xil** bo‘lsa, istalgan katakning manzilini oddiy hisob bilan topish mumkin:

```text
element manzili = boshlang'ich manzil + indeks × katak o'lchami
```

Masalan, ro‘yxat 1000-manzildan boshlansin va har bir katak 8 bayt joy egallasin (64-bitli tizimlarda havola odatda shuncha joy oladi):

| Indeks | Hisob        | Manzil |
| ------ | ------------ | ------ |
| 0      | 1000 + 0 × 8 | 1000   |
| 1      | 1000 + 1 × 8 | 1008   |
| 2      | 1000 + 2 × 8 | 1016   |
| 3      | 1000 + 3 × 8 | 1024   |
| 4      | 1000 + 4 × 8 | 1032   |

Kompyuter bu yerda faqat bitta ko‘paytirish va bitta qo‘shishni bajaradi. Ro‘yxatda 5 ta element bo‘ladimi yoki million ta — hisob miqdori o‘zgarmaydi. Shuning uchun indeks bo‘yicha murojaat juda tez ishlaydi.

**Indeks nima uchun 0 dan boshlanadi?**

Yuqoridagi formulaga qarang. Indeks — bu ro‘yxat boshidan **necha katak uzoqlikda** ekanini bildiradi. Birinchi element boshlang‘ich joyning o‘zida turadi, ya’ni undan 0 katak uzoqlikda. Shuning uchun uning indeksi 0 ga teng.

Agar sanoq 1 dan boshlansa, formulaga har safar qo‘shimcha `indeks - 1` amali kerak bo‘lardi. Shu sababli ko‘pgina dasturlash tillarida indeks 0 dan boshlanadi.

Bundan yana bir xulosa chiqadi: 5 elementli ro‘yxatda indekslar 0 dan 4 gacha. Agar 5-indeksni so‘rasak, formula `1000 + 5 × 8 = 1040` manzilini beradi. Bu manzil ro‘yxatga tegishli emas. Python bunday holatni tekshiradi va `IndexError` xatosini chiqaradi.

### 2.2. Savol: turli turdagi qiymatlar qanday joylashadi?

Yuqoridagi formula bitta shartga tayanadi: barcha kataklar **bir xil o‘lchamda** bo‘lishi kerak. Lekin Python ro‘yxatiga turli turdagi qiymatlarni joylash mumkin:

```python
aralash = ["Ali", 19, 4.5, True]

for element in aralash:
    print(element, type(element))
```

Natija:

```text
Ali <class 'str'>
19 <class 'int'>
4.5 <class 'float'>
True <class 'bool'>
```

Satr, butun son, haqiqiy son va mantiqiy qiymat xotirada turli hajm egallaydi. Unda kataklar qanday qilib bir xil o‘lchamda bo‘ladi?

Javob: Python ro‘yxatning katagiga qiymatning **o‘zini** emas, uning xotiradagi joyiga **havola** (reference) ni yozadi. Havola — qiymat turgan manzil. Havolaning o‘lchami qiymat turiga bog‘liq emas, u har doim bir xil. Shuning uchun formula har qanday ro‘yxat uchun ishlayveradi.

Bu holatni quyidagicha tasavvur qilish mumkin:

```text
baholar -> +-------+-------+-------+
           | havola| havola| havola|     <- ro'yxat (bir xil o'lchamli kataklar)
           +-------+-------+-------+
  indeks:     0       1       2
              |       |       |
              v       v       v
             "Ali"    19     4.5          <- qiymatlar (turli o'lchamli ob'ektlar)
```

Havola ekanini kod bilan tekshirish mumkin. `id()` funksiyasi har bir ob’ektga xos noyob raqamni qaytaradi (CPython’da u odatda xotira manzili hisoblanadi).

```python
ism = "Ali"
guruh = [ism, ism]

print(id(guruh[0]) == id(guruh[1]))
print(id(guruh[0]) == id(ism))
```

Natija:

```text
True
True
```

Ro‘yxatning ikkala katagi ham `ism` o‘zgaruvchisi ko‘rsatayotgan **bitta** ob’ektga havola qilmoqda. Qiymatdan ikkita nusxa yaratilmadi.

**Eslatma.** Havolalar bilan bog‘liq asosiy xavf — ro‘yxatni nusxalash va o‘zgartirishda yuz beradigan kutilmagan holatlar. Ular 5-bobda alohida o‘rganiladi.

### 2.3. Ro‘yxat yaratish usullari

Xotirada ro‘yxat qanday tuzilganini bilgach, uni yaratish usullariga o‘tamiz.

**1. Kvadrat qavs orqali.** Elementlar vergul bilan ajratib yoziladi. Bo‘sh ro‘yxat ham yaratish mumkin.

```python
bosh = []
sonlar = [85, 72, 90]
aralash = ["Ali", 19, 4.5, True]

print(bosh)
print(sonlar)
print(aralash)
```

Natija:

```text
[]
[85, 72, 90]
['Ali', 19, 4.5, True]
```

**2.** **`list()`** **funksiyasi orqali.** U boshqa ketma-ketlikdan (masalan, satrdan) ro‘yxat yasaydi. Argument berilmasa, bo‘sh ro‘yxat hosil bo‘ladi.

```python
print(list())
print(list("Salom"))
print(list(range(5)))
```

Natija:

```text
[]
['S', 'a', 'l', 'o', 'm']
[0, 1, 2, 3, 4]
```

**3.** **`range()`** **orqali.** `range(start, stop, step)` sonlar ketma-ketligini yaratadi:

- `start` — boshlang‘ich qiymat (berilmasa, 0);
- `stop` — to‘xtash qiymati, u ketma-ketlikka **kirmaydi**;
- `step` — qadam (berilmasa, 1); u manfiy ham bo‘lishi mumkin.

`range()` ning o‘zi ro‘yxat emas, shuning uchun uni ko‘rish uchun `list()` ga uzatiladi:

```python
print(range(5))
print(list(range(1, 11, 2)))
print(list(range(10, 0, -1)))
```

Natija:

```text
range(0, 5)
[1, 3, 5, 7, 9]
[10, 9, 8, 7, 6, 5, 4, 3, 2, 1]
```

**4. Bir xil qiymatni takrorlash orqali.** Berilgan uzunlikdagi ro‘yxatni oldindan to‘ldirib olish kerak bo‘lganda qulay.

```python
nollar = [0] * 5
print(nollar)
```

Natija:

```text
[0, 0, 0, 0, 0]
```

**Ro‘yxat yaratish usullari jadvali**

| Usul                  | Misol               | Natija                      | Qachon qulay                                              |
| --------------------- | ------------------- | --------------------------- | --------------------------------------------------------- |
| Kvadrat qavs          | `[85, 72, 90]`      | `[85, 72, 90]`              | Qiymatlar oldindan ma’lum bo‘lganda                       |
| Bo‘sh ro‘yxat         | `[]` yoki `list()`  | `[]`                        | Ro‘yxatni keyin to‘ldirmoqchi bo‘lganda                   |
| `list()`  • satr      | `list("Salom")`     | `['S', 'a', 'l', 'o', 'm']` | Satrni belgilarga ajratganda                              |
| `list()`  • `range()` | `list(range(1, 6))` | `[1, 2, 3, 4, 5]`           | Sonlar ketma-ketligi kerak bo‘lganda                      |
| Takrorlash            | `[0] * 5`           | `[0, 0, 0, 0, 0]`           | Berilgan uzunlikdagi boshlang‘ich ro‘yxat kerak bo‘lganda |

Shu paytgacha savollarga javob qidirdik. Endi tushunchani rasmiy ta’riflaymiz.

**Ro‘yxat** (list) — qiymatlarga havolalarni xotirada ketma-ket saqlaydigan, tartiblangan va o‘zgartirilishi mumkin bo‘lgan ketma-ketlikdir. Ro‘yxat kvadrat qavs ichida, elementlar vergul bilan ajratilib yoziladi.

Ro‘yxatning asosiy xususiyatlari:

1. **Tartiblangan:** elementlar qo‘shilgan tartibda turadi va har biri o‘z indeksiga ega.
2. **Indeks 0 dan boshlanadi:** oxirgi element indeksi `len(ro'yxat) - 1` ga teng.
3. **Elementlar turli turda bo‘lishi mumkin,** chunki ro‘yxat qiymatni emas, havolani saqlaydi.
4. **O‘zgartirilishi mumkin** (mutable): ro‘yxat yaratilgandan keyin uning elementlarini o‘zgartirish, qo‘shish va o‘chirish mumkin. Bu 3- va 4-boblarda ko‘riladi.

Tuzilishini tekshirish uchun quyidagi kodni ishga tushiring:

```python
baholar = [85, 72, 90, 68, 77]

print(type(baholar))
print(len(baholar))
print(baholar[0], baholar[4])
```

Natija:

```text
<class 'list'>
5
85 77
```

### 2.4. Tipik xatolar

| Xato                                           | Sababi                                                                 | To‘g‘ri yo‘li               |
| ---------------------------------------------- | ---------------------------------------------------------------------- | --------------------------- |
| `list(1, 2, 3)`                                | `list()` faqat bitta argument qabul qiladi                             | `[1, 2, 3]` deb yozish      |
| `list(5)`                                      | `list()` ga ketma-ketlik berish kerak, bitta son esa ketma-ketlik emas | `list(range(5))` yoki `[5]` |
| `print(range(5))` dan `[0, 1, 2, 3, 4]` kutish | `range()` ro‘yxat emas, alohida tur                                    | `print(list(range(5)))`     |
| `baholar[len(baholar)]`                        | Oxirgi indeks `len(baholar) - 1` ga teng                               | `baholar[len(baholar) - 1]` |

Birinchi va ikkinchi xatolarga misol:

```python
list(1, 2, 3)
```

Natija:

```text
TypeError: list expected at most 1 argument, got 3
```

```python
list(5)
```

Natija:

```text
TypeError: 'int' object is not iterable
```

### Bob bo‘yicha xulosa

Ro‘yxat xotirada ketma-ket joylashgan, bir xil o‘lchamdagi kataklardan iborat. Indeks elementning ro‘yxat boshidan necha katak uzoqlikda ekanini bildiradi, shuning uchun u 0 dan boshlanadi va indeks bo‘yicha murojaat bitta hisob bilan, tez bajariladi.

Ro‘yxat kataklarida qiymatlarning o‘zi emas, ularga havolalar saqlanadi. Shu sababli bitta ro‘yxatga turli turdagi qiymatlarni joylash mumkin. Ro‘yxat `[]`, `list()`, `range()` yoki `[0] * n` yordamida yaratiladi.

### Nazorat savollari

1. Kompyuter ro‘yxat elementining manzilini qanday formula bilan topadi? Formuladagi har bir qismni izohlang.
2. Indeks nima uchun 0 dan boshlanadi?
3. Ro‘yxat turli turdagi qiymatlarni qanday qilib saqlay oladi? Havola tushunchasi yordamida tushuntiring.
4. `range(2, 10, 3)` qanday sonlar ketma-ketligini yaratadi? `stop` qiymati unga kiradimi?
5. `list(5)` nima uchun xato beradi? Uni qanday to‘g‘rilash mumkin?
6. Quyidagi kod nima chiqaradi?

    ```python
    a = list("Python")
    print(len(a))
    print(a[0], a[5])
    ```

### Amaliy topshiriqlar

**1-topshiriq.** Uchta ro‘yxat yarating: 5 ta butun sondan iborat ro‘yxat, 3 ta fan nomidan iborat ro‘yxat va `[ism, yosh, o'rtacha ball]` ko‘rinishidagi aralash ro‘yxat. Har birini va uzunligini chiqaring.

**2-topshiriq.** `list(range(...))` yordamida quyidagi ro‘yxatlarni hosil qiling: 1 dan 10 gacha sonlar; 2 dan 20 gacha juft sonlar; 10 dan 1 gacha kamayuvchi sonlar.

**3-topshiriq.** Ro‘yxat 2000-manzildan boshlanadi, har bir katak 8 bayt. 6-indeksli va 10-indeksli elementlarning manzilini formula yordamida hisoblang.

**4-topshiriq.** `x = [1, 2]` va `y = [x, x]` ro‘yxatlarini yarating. `id()` yordamida `y` ning ikkala elementi bitta ob’ektga havola qilishini isbotlang.

**5-topshiriq.** Foydalanuvchi son `n` kiritadi. Dastur `n` ta noldan iborat ro‘yxat yaratib, uni va uzunligini chiqarsin. Masalan, `n = 4` bo‘lsa, natija `[0, 0, 0, 0]` va `4` bo‘lishi kerak.

**6-topshiriq.** Indeks 1 dan boshlansa, element manzilini topish formulasi qanday o‘zgarardi? Bu o‘zgarish har bir murojaatda qo‘shimcha qanday amalni talab qilishini izohlang.

## 3-bob. Ro‘yxat elementlari bilan ishlash

### Bobning maqsadi

Ushbu bobda ro‘yxat elementlariga murojaat qilishning kengaytirilgan usullari — manfiy indeks va kesim (slice) — hamda ro‘yxat elementini o‘zgartirish xotirada nimani anglatishi o‘rganiladi. Shuningdek, ro‘yxat bo‘ylab siklni `for`, `range()` va `enumerate()` yordamida yuritish ko‘rib chiqiladi.

Bob yakunida talaba elementni ro‘yxat oxiridan olishi, ro‘yxatning kerakli qismini kesim bilan ajrata olishi, elementni indeks bo‘yicha o‘zgartira olishi va ro‘yxatni o‘zgartirish uchun qaysi sikl turi kerakligini asoslay olishi kerak.

### 3.1. Savol: ro‘yxatning oxirgi elementini qanday olamiz?

Bizda baholar ro‘yxati bor va uning **oxirgi** elementi kerak. 2-bobda o‘rganganimizdan foydalansak, oxirgi indeks `len(baholar) - 1` ga teng:

```python
baholar = [85, 72, 90, 68, 77]

print(baholar[len(baholar) - 1])
```

Natija:

```text
77
```

Bu to‘g‘ri ishlaydi, lekin yozish noqulay va xatoga moyil. Python bu holat uchun qulayroq yo‘l beradi: **manfiy indeks**. `-1` indeksi oxirgi elementni, `-2` oxiridan ikkinchisini bildiradi.

```python
baholar = [85, 72, 90, 68, 77]

print(baholar[0])
print(baholar[-1])
print(baholar[-2])
```

Natija:

```text
85
77
68
```

**Manfiy indeks xotirada qanday ishlaydi?**

Python manfiy indeksni ko‘rganda uni ro‘yxat uzunligiga qo‘shib, oddiy indeksga aylantiradi:

```text
baholar[-k]  ->  baholar[len(baholar) - k]
```

5 elementli ro‘yxat uchun indekslar quyidagicha mos keladi:

| Element       | 85 | 72 | 90 | 68 | 77 |
| ------------- | -- | -- | -- | -- | -- |
| Oddiy indeks  | 0  | 1  | 2  | 3  | 4  |
| Manfiy indeks | -5 | -4 | -3 | -2 | -1 |

Shunday qilib, manfiy indeks yangi imkoniyat qo‘shmaydi. U faqat `len(baholar) - k` yozuvining qisqa shaklidir. Ro‘yxat qancha uzun bo‘lishidan qat’i nazar, `-1` har doim oxirgi elementni beradi.

Manfiy indeks ham ro‘yxat chegarasidan chiqmasligi kerak. 5 elementli ro‘yxatda `baholar[-6]` yozilsa, `IndexError` xatosi chiqadi.

**Manfiy indeks** — elementni ro‘yxat oxiridan sanab olish usuli. `baholar[-k]` yozuvi `baholar[len(baholar) - k]` bilan teng.

### 3.2. Savol: ro‘yxatning faqat bir qismi kerak bo‘lsa-chi?

Masalan, dastlabki uchta bahoni yoki oxirgi ikkitasini ajratib olish kerak. Har bir elementni alohida indeks bilan olib, yangi ro‘yxat yig‘ish qulay emas. Buning uchun **kesim** (slice) ishlatiladi:

```text
ro'yxat[start:stop:step]
```

Bu `range(start, stop, step)` bilan bir xil qoidaga amal qiladi:

- `start` — boshlang‘ich indeks (berilmasa, 0);
- `stop` — to‘xtash indeksi, u kesimga **kirmaydi** (berilmasa, ro‘yxat oxirigacha);
- `step` — qadam (berilmasa, 1); manfiy bo‘lsa, teskari yo‘nalishda yuradi.

```python
baholar = [85, 72, 90, 68, 77]

print(baholar[1:4])
print(baholar[:3])
print(baholar[2:])
print(baholar[-2:])
print(baholar[::2])
print(baholar[::-1])
```

Natija:

```text
[72, 90, 68]
[85, 72, 90]
[90, 68, 77]
[68, 77]
[85, 90, 77]
[77, 68, 90, 72, 85]
```

| Kesim           | Ma’nosi                                | Natija                 |
| --------------- | -------------------------------------- | ---------------------- |
| `baholar[1:4]`  | 1-indeksdan 4-indeksgacha (4 kirmaydi) | `[72, 90, 68]`         |
| `baholar[:3]`   | Boshidan 3-indeksgacha                 | `[85, 72, 90]`         |
| `baholar[2:]`   | 2-indeksdan oxirigacha                 | `[90, 68, 77]`         |
| `baholar[-2:]`  | Oxirgi ikki element                    | `[68, 77]`             |
| `baholar[::2]`  | Har ikkinchi element                   | `[85, 90, 77]`         |
| `baholar[::-1]` | Teskari tartibda                       | `[77, 68, 90, 72, 85]` |

Indeksdan farqli o‘laroq, kesim ro‘yxat chegarasidan chiqib ketsa ham xato bermaydi. U mavjud elementlarnigina qaytaradi:

```python
baholar = [85, 72, 90, 68, 77]

print(baholar[3:100])
print(baholar[10:])
```

Natija:

```text
[68, 77]
[]
```

**Kesim xotirada qanday ishlaydi?**

Kesim **yangi ro‘yxat** yaratadi: tanlangan kataklardagi havolalar yangi ro‘yxatga ko‘chiriladi. Asl ro‘yxat o‘zgarmaydi.

```python
baholar = [85, 72, 90, 68, 77]
qism = baholar[1:4]

print(qism)
print(baholar)
```

Natija:

```text
[72, 90, 68]
[85, 72, 90, 68, 77]
```

**Kesim** (slice) — ro‘yxatning bir qismidan yangi ro‘yxat hosil qilish amali. U `ro'yxat[start:stop:step]` ko‘rinishida yoziladi, `stop` kesimga kirmaydi.

### 3.3. Savol: noto‘g‘ri qo‘yilgan bahoni qanday tuzatamiz?

Tasavvur qiling, ikkinchi talabaning bahosi 72 emas, 80 bo‘lib chiqdi. Ro‘yxatni qaytadan yaratmasdan, faqat bitta elementni almashtirish mumkinmi? Ha, buning uchun indeks bo‘yicha qiymat beriladi:

```python
baholar = [85, 72, 90, 68, 77]
bosh_id = id(baholar)

baholar[1] = 80

print(baholar)
print(id(baholar) == bosh_id)
```

Natija:

```text
[85, 80, 90, 68, 77]
True
```

Xotira nuqtai nazaridan bu quyidagicha: `baholar[1]` katagidagi havola eskisi (`72`) o‘rniga yangi ob’ektga (`80`) yo‘naltirildi. Ro‘yxatning o‘zi, ya’ni uning kataklari, xotirada o‘sha joyda qoldi. `True` natijasi ham shuni tasdiqlaydi: `baholar` oldingi ob’ektning o‘zi.

Bunday xususiyatga ega ob’ektlar **o‘zgaruvchan** (mutable) deb ataladi. Ro‘yxat shunday ob’ektdir. Hamma ketma-ketliklar ham shunday emas. Masalan, satr o‘zgarmasdir (immutable):

```python
soz = "Salom"
soz[0] = "s"
```

Natija:

```text
TypeError: 'str' object does not support item assignment
```

Shu farq tufayli keyingi boblarda bu masalaga qaytamiz: agar ma’lumotni o‘zgartirmaslik kerak bo‘lsa, qanday tuzilmadan foydalanamiz?

**O‘zgaruvchan ob’ekt** (mutable object) — yaratilgandan keyin tarkibini o‘sha ob’ektning o‘zida o‘zgartirish mumkin bo‘lgan ob’ekt. Ro‘yxat o‘zgaruvchan, satr esa o‘zgarmas ob’ektdir.

### 3.4. Savol: har bir bahoga 5 ball qo‘shish uchun ro‘yxat bo‘ylab qanday yuramiz?

Birinchi urinish: ro‘yxat elementlarini `for` sikli bilan ketma-ket olamiz.

```python
baholar = [85, 72, 90, 68, 77]

for b in baholar:
    b = b + 5

print(baholar)
```

Natija:

```text
[85, 72, 90, 68, 77]
```

Ro‘yxat o‘zgarmadi. Buning sababi xotirada: sikl o‘zgaruvchisi `b` har bir qadamda ro‘yxat katagidagi havolani **oladi**, ya’ni qiymatga yana bitta nom beradi. `b = b + 5` esa faqat `b` nomini yangi ob’ektga bog‘laydi. Ro‘yxatdagi katak esa eski qiymatni ko‘rsatib turaveradi.

Ro‘yxatni o‘zgartirish uchun katakni **indeks orqali** ko‘rsatish kerak:

```python
baholar = [85, 72, 90, 68, 77]

for i in range(len(baholar)):
    baholar[i] = baholar[i] + 5

print(baholar)
```

Natija:

```text
[90, 77, 95, 73, 82]
```

Bu yerda `range(len(baholar))` ro‘yxatning barcha indekslarini (0 dan 4 gacha) beradi, `baholar[i] = ...` esa shu indeksdagi katakni o‘zgartiradi.

Ba’zan elementning o‘zi ham, uning indeksi ham kerak bo‘ladi. Buning uchun `enumerate()` funksiyasi ishlatiladi: u har bir qadamda `(indeks, element)` juftligini qaytaradi.

```python
baholar = [85, 72, 90, 68, 77]

for i, b in enumerate(baholar):
    print(i, b)
```

Natija:

```text
0 85
1 72
2 90
3 68
4 77
```

Sanoqni 1 dan boshlash kerak bo‘lsa, `start=1` beriladi. Quyida f-satr ishlatilgan: `{}` ichidagi ifodaning qiymati satr ichiga qo‘yiladi.

```python
baholar = [85, 72, 90, 68, 77]

for tartib, b in enumerate(baholar, start=1):
    print(f"{tartib}-talaba: {b}")
```

Natija:

```text
1-talaba: 85
2-talaba: 72
3-talaba: 90
4-talaba: 68
5-talaba: 77
```

**Sikl usullarining taqqoslanishi**

| Usul                              | Qachon qulay                                          | Ro‘yxatni o‘zgartira oladimi?   |
| --------------------------------- | ----------------------------------------------------- | ------------------------------- |
| `for b in baholar:`               | Elementlarni faqat o‘qish kerak bo‘lganda             | Yo‘q, `b` faqat havola oladi    |
| `for i in range(len(baholar)):`   | Elementlarni o‘zgartirish yoki indeks kerak bo‘lganda | Ha, `baholar[i] = ...` orqali   |
| `for i, b in enumerate(baholar):` | Indeks ham, element ham kerak bo‘lganda               | Faqat `baholar[i] = ...` orqali |

### 3.5. Tipik xatolar

| Xato                                                    | Sababi                                                          | To‘g‘ri yo‘li                                               |
| ------------------------------------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------- |
| `baholar[-6]` (5 elementli ro‘yxatda)                   | Manfiy indeks ham chegaradan chiqmasligi kerak                  | Eng chetki manfiy indeks `-len(baholar)`                    |
| `baholar[1:4]` natijasida 4-indeksdagi elementni kutish | Kesimda `stop` indeksi kirmaydi                                 | Kerakli elementni kiritish uchun `stop` ni bittaga oshirish |
| `baholar[1:2]` va `baholar[1]` ni bir xil deb o‘ylash   | Kesim har doim ro‘yxat qaytaradi, indeks esa elementning o‘zini | Kesimdan ro‘yxat, indeksdan qiymat kutish                   |
| `for b in baholar: b = b + 5`                           | `b` faqat havolani oladi, ro‘yxat katagi o‘zgarmaydi            | `baholar[i] = baholar[i] + 5` va `range(len(baholar))`      |
| `baholar[5] = 100` bilan oxiriga qo‘shish               | Indeks bo‘yicha qiymat berish uchun katak mavjud bo‘lishi kerak | Oxiriga qo‘shish uchun `append` (4-bob)                     |
| `soz[0] = "s"`                                          | Satr o‘zgarmas ob’ekt                                           | Yangi satr yaratish                                         |

Uchinchi xatoga misol:

```python
baholar = [85, 72, 90, 68, 77]

print(baholar[1])
print(baholar[1:2])
```

Natija:

```text
72
[72]
```

Beshinchi xatoga misol:

```python
baholar = [85, 72, 90, 68, 77]
baholar[5] = 100
```

Natija:

```text
IndexError: list assignment index out of range
```

### Bob bo‘yicha xulosa

Manfiy indeks elementni ro‘yxat oxiridan sanab oladi: `baholar[-k]` yozuvi `baholar[len(baholar) - k]` bilan teng. Kesim `[start:stop:step]` ko‘rinishida yoziladi, `stop` kesimga kirmaydi va natijada yangi ro‘yxat hosil bo‘ladi.

Ro‘yxat o‘zgaruvchan ob’ekt bo‘lgani uchun uning elementini indeks bo‘yicha qiymat berib o‘zgartirish mumkin, satr esa o‘zgarmas. `for b in baholar` siklida `b` faqat havolani oladi, shuning uchun ro‘yxatni o‘zgartirish uchun indeks kerak: `range(len(baholar))` yoki `enumerate()`.

### Nazorat savollari

1. Manfiy indeks qanday ishlaydi? `baholar[-3]` qaysi oddiy indeksga mos keladi?
2. `baholar[1:4]` kesimiga 4-indeksdagi element kiradimi? Nima uchun?
3. Kesim asl ro‘yxatni o‘zgartiradimi? Javobingizni xotira nuqtai nazaridan izohlang.
4. Nima uchun `for b in baholar: b = b + 5` ro‘yxatni o‘zgartirmaydi?
5. `enumerate()` funksiyasi nima qaytaradi va u qachon qulay?
6. Quyidagi kod nima chiqaradi?

    ```python
    a = [10, 20, 30, 40, 50]
    
    print(a[-1], a[-3])
    print(a[1:3])
    print(a[::2])
    print(a[::-1])
    ```

### Amaliy topshiriqlar

**1-topshiriq.** `baholar = [85, 72, 90, 68, 77]` ro‘yxatining birinchi, oxirgi va o‘rtadagi elementini chiqaring. Har birini ham oddiy, ham manfiy indeks bilan yozing.

**2-topshiriq.** Shu ro‘yxatdan kesim yordamida quyidagilarni chiqaring: dastlabki 3 ta baho, oxirgi 2 ta baho, har ikkinchi baho va teskari tartibdagi baholar.

**3-topshiriq.** Ro‘yxatning ikkinchi elementini 80 ga o‘zgartirib, natijani chiqaring. So‘ng satr elementini xuddi shunday o‘zgartirishga urinib, xatoni kuzating.

**4-topshiriq.** Ro‘yxatdagi har bir bahoga 5 ball qo‘shing, lekin natija 100 dan oshmasin. Masalan, `[98, 60, 95]` ro‘yxati uchun natija `[100, 65, 100]` bo‘lishi kerak.

**5-topshiriq.** `[85, 55, 90, 48, 77]` ro‘yxati uchun `enumerate()` yordamida har bir talabaning bahosini `1-talaba: 85` ko‘rinishida chiqaring. 60 dan past baho olganlar yoniga "(qayta topshirish)" deb yozing.

**6-topshiriq.** Xotira rasmini chizib, nima uchun `for b in baholar: b = b + 5` ro‘yxatni o‘zgartirmasligini, `baholar[i] = baholar[i] + 5` esa o‘zgartirishini tushuntiring.

## 4-bob. Ro‘yxat metodlari va amallari

### Bobning maqsadi

Ushbu bobda ro‘yxatga element qo‘shish (`append`, `insert`, `extend`) va undan o‘chirish (`remove`, `pop`, `del`, `clear`) amallari xotirada qanday bajarilishi o‘rganiladi. Shuningdek, qidirish (`in`, `index`, `count`), saralash (`sort`, `sorted`, `reverse`) vositalari va `len`, `min`, `max`, `sum` funksiyalari ko‘rib chiqiladi.

Bob yakunida talaba ro‘yxat metodlarini to‘g‘ri qo‘llay olishi, ularning tezligini xotira modeli orqali izohlay olishi hamda qaysi amal ro‘yxatni joyida o‘zgartirishini, qaysi biri esa yangi qiymat qaytarishini ajrata olishi kerak.

### 4.1. Savol: ro‘yxatga yangi element qanday qo‘shiladi?

Avval bitta yangi atama bilan tanishamiz. **Metod** — muayyan turdagi ob’ektga tegishli funksiya bo‘lib, u nuqta orqali chaqiriladi: `baholar.append(68)`. Bu yozuvni "`baholar` ro‘yxatiga `append` amalini qo‘lla" deb o‘qish mumkin.

1-bobda talabalar soni oldindan noma’lum bo‘lgan holatni ko‘rgan edik: baholar dastur ishlayotgan paytda ketma-ket kiritiladi. Ro‘yxatni oldindan to‘liq yozib bo‘lmaydi, uni to‘ldirib borish kerak. Buning uchun uchta metod bor.

- **`append(x)`** — elementni ro‘yxat **oxiriga** qo‘shadi.
- **`insert(i, x)`** — elementni `i`-indeksga joylaydi, undan keyingilar suriladi.
- **`extend(boshqa)`** — boshqa ketma-ketlikning **hamma** elementlarini oxiriga qo‘shadi.

```python
baholar = [85, 72, 90]

baholar.append(68)
print(baholar)

baholar.insert(1, 80)
print(baholar)

baholar.extend([77, 95])
print(baholar)
```

Natija:

```text
[85, 72, 90, 68]
[85, 80, 72, 90, 68]
[85, 80, 72, 90, 68, 77, 95]
```

**Xotira nuqtai nazaridan**

2-bobda ro‘yxat katakchalari xotirada ketma-ket joylashishini ko‘rgan edik. Shu model bu metodlarning nima uchun farq qilishini tushuntiradi.

`append` oxiridagi bo‘sh joyga bitta havola yozadi. Boshqa kataklarga tegmaydi, shuning uchun u tez ishlaydi.

`insert` esa o‘rtadan joy ochishi kerak. Kataklar ketma-ket turgani uchun, qo‘yilayotgan joydan keyingi barcha havolalar bir katak o‘ngga suriladi:

```text
Boshlang'ich:           indeks:   0     1     2
                               [ 85 | 72 | 90 ]

baholar.insert(1, 80):
  1) 90 va 72 bir katak o'ngga suriladi
  2) bo'shagan 1-katakka 80 yoziladi

Natija:                 indeks:   0     1     2     3
                               [ 85 | 80 | 72 | 90 ]
```

Shuning uchun ro‘yxat boshiga yoki o‘rtasiga qo‘shish, oxiriga qo‘shishdan qimmatroq: surilishi kerak bo‘lgan elementlar soni ro‘yxat uzunligiga bog‘liq.

**`append`** **va** **`extend`** **farqi**

Bu ikki metod ko‘pincha adashtiriladi. `append` argumentni **bitta element** sifatida qo‘shadi, `extend` esa argument ichidagi elementlarni **birma-bir** qo‘shadi:

```python
a = [1, 2, 3]
a.append([4, 5])
print(a)

b = [1, 2, 3]
b.extend([4, 5])
print(b)

print(len(a), len(b))
```

Natija:

```text
[1, 2, 3, [4, 5]]
[1, 2, 3, 4, 5]
4 5
```

Birinchi holatda ro‘yxat ichida yana bir ro‘yxat paydo bo‘ldi, shuning uchun uzunlik 4 ga teng. Ichma-ich ro‘yxatlar 5-bobda alohida ko‘riladi.

**`+`** **amali**

Ikki ro‘yxatni `+` bilan ham birlashtirish mumkin. `extend` dan farqi shundaki, `+` mavjud ro‘yxatlarni o‘zgartirmaydi, **yangi ro‘yxat** yaratadi:

```python
a = [1, 2]
b = [3, 4]
c = a + b

print(c)
print(a)
```

Natija:

```text
[1, 2, 3, 4]
[1, 2]
```

### 4.2. Savol: elementni qanday o‘chiramiz?

Elementni o‘chirish uchun bir nechta vosita bor. `clear` dan tashqari, ular elementni **nimasi bo‘yicha** topishi bilan farq qiladi.

- `remove(x)` — **qiymat** bo‘yicha: birinchi uchragan `x` ni o‘chiradi.
- `pop(i)` — **indeks** bo‘yicha: elementni o‘chiradi va uni **qaytaradi**. Indeks berilmasa, oxirgi elementni oladi.
- `del ro'yxat[i]` — **indeks** yoki **kesim** bo‘yicha o‘chiradi, hech narsa qaytarmaydi.
- `clear()` — ro‘yxatni bo‘shatadi.

```python
baholar = [85, 72, 90, 68, 72]

baholar.remove(72)
print(baholar)

oxirgi = baholar.pop()
print(oxirgi)
print(baholar)

birinchi = baholar.pop(0)
print(birinchi)
print(baholar)
```

Natija:

```text
[85, 90, 68, 72]
72
[85, 90, 68]
85
[90, 68]
```

E’tibor bering: `remove(72)` ro‘yxatda ikki marta uchragan `72` ning faqat **birinchisini** o‘chirdi.

```python
sonlar = [10, 20, 30, 40, 50]

del sonlar[1]
print(sonlar)

del sonlar[1:3]
print(sonlar)

sonlar.clear()
print(sonlar)
```

Natija:

```text
[10, 30, 40, 50]
[10, 50]
[]
```

Xotirada o‘chirish `insert` ning teskarisiga o‘xshaydi: o‘chirilgan katakdan keyingi barcha havolalar bir katak **chapga** suriladi. Shuning uchun `pop()` (oxirgidan olish) tez, `pop(0)` esa (boshidan olish) hamma elementni surishni talab qiladi.

**Kesimga qiymat berish**

3-bobda kesim yangi ro‘yxat yaratishini ko‘rgan edik. Kesimni tenglik belgisining **chap** tomoniga qo‘ysak, ro‘yxatning o‘sha qismi almashtiriladi. Yangi qismning uzunligi eskisidan farq qilishi mumkin:

```python
a = [1, 2, 3, 4, 5]

a[1:3] = [20, 30, 40]
print(a)

a[1:3] = []
print(a)
```

Natija:

```text
[1, 20, 30, 40, 4, 5]
[1, 40, 4, 5]
```

Birinchi holatda 2 ta element 3 ta element bilan almashtirildi, ikkinchisida esa kesim bo‘sh ro‘yxat bilan almashtirilib, o‘chirib tashlandi.

### 4.3. Savol: ro‘yxatda qiymat bormi, qayerda va necha marta?

2-bobda indeks bo‘yicha murojaat bitta hisob bilan bajarilishini ko‘rdik. Lekin qiymat bo‘yicha qidirishda indeks noma’lum. Python ro‘yxat kataklarini boshidan boshlab birma-bir solishtirib chiqishga majbur. Buning uchun uchta vosita bor:

- `x in ro'yxat` — `x` bor yoki yo‘qligini `True` yoki `False` bilan qaytaradi;
- `index(x)` — `x` ning **birinchi** uchragan indeksini qaytaradi;
- `count(x)` — `x` necha marta uchrashini qaytaradi.

```python
baholar = [85, 72, 90, 68, 72]

print(90 in baholar)
print(100 in baholar)
print(baholar.index(72))
print(baholar.count(72))
```

Natija:

```text
True
False
1
2
```

### 4.4. Savol: baholarni tartiblash kerak. Asl ro‘yxat saqlansinmi?

Bu savolga javobga qarab turlicha vosita ishlatiladi:

- `sorted(ro'yxat)` — **yangi** tartiblangan ro‘yxat qaytaradi, asl ro‘yxat o‘zgarmaydi;
- `ro'yxat.sort()` — asl ro‘yxatning **o‘zini** tartiblaydi;
- `reverse()` — ro‘yxatni teskari aylantiradi (tartiblamaydi, faqat tartibni to‘ntaradi).

Kamayish tartibida saralash uchun `reverse=True` parametri beriladi.

```python
baholar = [85, 72, 90, 68, 77]

tartiblangan = sorted(baholar)
print(tartiblangan)
print(baholar)

baholar.sort()
print(baholar)

baholar.sort(reverse=True)
print(baholar)

baholar.reverse()
print(baholar)
```

Natija:

```text
[68, 72, 77, 85, 90]
[85, 72, 90, 68, 77]
[68, 72, 77, 85, 90]
[90, 85, 77, 72, 68]
[68, 72, 77, 85, 90]
```

### 4.5. Yordamchi funksiyalar: `len`, `min`, `max`, `sum`

Bu funksiyalar ro‘yxatni o‘zgartirmaydi, faqat u haqida ma’lumot beradi:

```python
baholar = [85, 72, 90, 68, 77]

print(len(baholar))
print(min(baholar))
print(max(baholar))
print(sum(baholar))
print("O'rtacha:", sum(baholar) / len(baholar))
```

Natija:

```text
5
68
90
392
O'rtacha: 78.4
```

1-bobda biz o‘rtacha bahoni sikl bilan hisoblagan edik. Endi bu masala bitta ifodaga sig‘di.

### 4.6. Qaysi amal ro‘yxatni o‘zgartiradi?

Bu bobdagi eng muhim farq: ba’zi amallar ro‘yxatning **o‘zini o‘zgartiradi** (va odatda `None` qaytaradi), boshqalari esa **yangi qiymat** qaytarib, asl ro‘yxatga tegmaydi.

| Amal              | Vazifasi                           | Ro‘yxatni o‘zgartiradimi? | Nima qaytaradi?     |
| ----------------- | ---------------------------------- | ------------------------- | ------------------- |
| `append(x)`       | Oxiriga element qo‘shadi           | Ha                        | `None`              |
| `insert(i, x)`    | `i`-o‘ringa element qo‘shadi       | Ha                        | `None`              |
| `extend(boshqa)`  | Boshqa ketma-ketlikni qo‘shadi     | Ha                        | `None`              |
| `remove(x)`       | Birinchi uchragan `x` ni o‘chiradi | Ha                        | `None`              |
| `pop(i)`          | Indeks bo‘yicha o‘chiradi          | Ha                        | O‘chirilgan element |
| `clear()`         | Ro‘yxatni bo‘shatadi               | Ha                        | `None`              |
| `sort()`          | Ro‘yxatni tartiblaydi              | Ha                        | `None`              |
| `reverse()`       | Tartibni teskari qiladi            | Ha                        | `None`              |
| `index(x)`        | `x` ning indeksini topadi          | Yo‘q                      | Indeks (son)        |
| `count(x)`        | `x` necha marta uchrashini sanaydi | Yo‘q                      | Son                 |
| `sorted(ro'yxat)` | Tartiblangan nusxa yaratadi        | Yo‘q                      | Yangi ro‘yxat       |
| `a + b`           | Ikki ro‘yxatni birlashtiradi       | Yo‘q                      | Yangi ro‘yxat       |

**Joyida o‘zgartirish** (in-place) — ob’ektning o‘zini o‘zgartirib, yangi ob’ekt yaratmaydigan amal. Ro‘yxat metodlarining ko‘pchiligi shunday, ular odatda `None` qaytaradi.

**Yangi ob’ekt qaytaruvchi amal** — asl ob’ektga tegmay, natijani alohida ob’ekt sifatida beradigan amal. Masalan, `sorted()`, `+`, kesim.

### 4.7. Tipik xatolar

| Xato                                                           | Sababi                                                                    | To‘g‘ri yo‘li                                                        |
| -------------------------------------------------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `natija = baholar.sort()`                                      | `sort()` ro‘yxatni joyida tartiblaydi va `None` qaytaradi                 | `baholar.sort()` deb alohida yozish yoki `sorted(baholar)` ishlatish |
| `baholar = baholar.append(88)`                                 | `append` `None` qaytaradi, ro‘yxat nomi `None` ga bog‘lanib qoladi        | Faqat `baholar.append(88)`                                           |
| Ro‘yxat qo‘shmoqchi bo‘lib `append([4, 5])` yozish             | `append` argumentni bitta element qiladi                                  | `extend([4, 5])`                                                     |
| Siklda shu ro‘yxatning o‘zidan element o‘chirish               | O‘chirilganda kataklar suriladi, sikl keyingi elementni o‘tkazib yuboradi | Yangi ro‘yxat yig‘ish yoki ro‘yxat nusxasi ustida yurish             |
| Ro‘yxatda yo‘q qiymatni `remove()` yoki `index()` bilan izlash | Qiymat topilmasa `ValueError` chiqadi                                     | Avval `x in ro'yxat` bilan tekshirish                                |
| Bo‘sh ro‘yxatdan `pop()` qilish                                | O‘chirilishi kerak element yo‘q, `IndexError` chiqadi                     | Avval ro‘yxat bo‘sh emasligini tekshirish                            |
| Turli turdagi qiymatlarni (son va satr) `sort()` qilish        | Ular o‘zaro solishtirilmaydi, `TypeError` chiqadi                         | Ro‘yxatda bir turdagi qiymatlar saqlash                              |

Birinchi xatoga misol:

```python
baholar = [85, 72, 90]
natija = baholar.sort()
print(natija)
```

Natija:

```text
None
```

To‘rtinchi xatoga misol: sikl bilan 60 dan past baholarni o‘chirmoqchimiz.

```python
baholar = [55, 50, 90, 77]

for b in baholar:
    if b < 60:
        baholar.remove(b)

print(baholar)
```

Natija:

```text
[50, 90, 77]
```

`50` o‘chmay qoldi. Sababi: `55` o‘chirilganda qolgan elementlar chapga surildi va `50` 0-katakka o‘tdi. Sikl esa keyingi, 1-katakka o‘tib ketdi va `50` ni ko‘rmadi.

To‘g‘ri yo‘li — yangi ro‘yxat yig‘ish:

```python
baholar = [55, 50, 90, 77]
yangi = []

for b in baholar:
    if b >= 60:
        yangi.append(b)

print(yangi)
```

Natija:

```text
[90, 77]
```

Yoki ro‘yxatning **nusxasi** (3-bobdagi kesim) ustida yurish:

```python
baholar = [55, 50, 90, 77]

for b in baholar[:]:
    if b < 60:
        baholar.remove(b)

print(baholar)
```

Natija:

```text
[90, 77]
```

Bu holatda sikl o‘zgarmaydigan nusxani aylanib chiqadi, o‘chirish esa asl ro‘yxatda bajariladi.

Beshinchi va oltinchi xatolarning xabarlari:

```python
baholar = [85, 72, 90]
baholar.remove(100)
```

```text
ValueError: list.remove(x): x not in list
```

```python
bosh = []
bosh.pop()
```

```text
IndexError: pop from empty list
```

### Bob bo‘yicha xulosa

Ro‘yxatga element `append` (oxiriga), `insert` (istalgan joyga) va `extend` (bir nechta element) yordamida qo‘shiladi, `remove` (qiymat bo‘yicha), `pop` (indeks bo‘yicha, qiymatni qaytaradi), `del` (indeks yoki kesim bo‘yicha) va `clear` (hammasini) yordamida o‘chiriladi. O‘rtadan qo‘shish va o‘chirish kataklarni surishni talab qiladi, shuning uchun oxiridan bajariladigan amallar tezroq.

`in`, `index` va `count` kataklarni birma-bir ko‘rib chiqadi. `sort()` ro‘yxatni joyida tartiblab, `None` qaytaradi, `sorted()` esa yangi ro‘yxat qaytaradi. `len`, `min`, `max` va `sum` ro‘yxatni o‘zgartirmaydi. Har bir amal uchun u ro‘yxatni joyida o‘zgartiradimi yoki yangi ob’ekt qaytaradimi — shuni bilish muhim.

### Nazorat savollari

1. `append`, `insert` va `extend` metodlari orasidagi farqni tushuntiring.
2. Nima uchun ro‘yxat oxiriga qo‘shish, uning boshiga qo‘shishdan tezroq? Xotira rasmi yordamida izohlang.
3. `remove` va `pop` qanday farq qiladi? Ularning har biri nimani qaytaradi?
4. `sort()` va `sorted()` ning farqi nimada? Qaysi birida asl ro‘yxat o‘zgaradi?
5. Nima uchun `natija = baholar.sort()` yozuvi kutilgan natijani bermaydi?
6. Quyidagi kod nima chiqaradi?

    ```python
    a = [3, 1, 2]
    a.append(5)
    a.insert(0, 9)
    a.remove(1)
    
    print(a)
    print(a.pop(), a)
    ```

### Amaliy topshiriqlar

**1-topshiriq.** Bo‘sh ro‘yxat yarating. Foydalanuvchidan 5 ta bahoni ketma-ket kiritishni so‘rab, ularni `append` bilan ro‘yxatga qo‘shing va ro‘yxatni chiqaring.

**2-topshiriq.** `baholar = [85, 72, 90, 68, 77]` ro‘yxatining ikkinchi o‘rniga 80 ni `insert` qiling, oxiriga esa `[88, 95]` ni `extend` bilan qo‘shing. Natijani chiqaring.

**3-topshiriq.** `sorted()` va `sort()` farqini kod bilan ko‘rsating: har ikki holatda asl ro‘yxatni chiqarib, o‘zgarganini yoki o‘zgarmaganini isbotlang.

**4-topshiriq.** `[55, 50, 90, 77]` ro‘yxatidan 60 dan past baholarni xatosiz o‘chiring. Natija `[90, 77]` bo‘lishi kerak. Ikki usulda yeching.

**5-topshiriq.** Baholar ro‘yxatidan eng yuqori uchta bahoni toping (`sort` va kesimdan foydalaning). `[85, 72, 90, 68, 77]` uchun natija `[90, 85, 77]` bo‘lishi kerak.

**6-topshiriq.** Xotira rasmi chizib, `pop()` va `pop(0)` ning qaysi biri tezroq ishlashini, nima uchunligini tushuntiring.

## 5-bob. Nusxalash va ichma-ich ro‘yxatlar

### Bobning maqsadi

Ushbu bobda `b = a` yozuvi nima uchun ro‘yxatni nusxalamasligi, yuzaki (shallow) va chuqur (deep) nusxa o‘rtasidagi farq hamda ichma-ich ro‘yxatlar (jadval, matritsa) bilan ishlash o‘rganiladi. Shuningdek, `[[0] * 3] * 3` yozuvi nima uchun kutilmagan natija berishi xotira nuqtai nazaridan tahlil qilinadi.

Bob yakunida talaba ikkinchi nom va nusxa tushunchalarini farqlay olishi, vaziyatga mos nusxalash usulini tanlay olishi, jadval elementiga ikki indeks bilan murojaat qila olishi va jadvalni to‘g‘ri usulda yarata olishi kerak.

### 5.1. Savol: `b = a` ro‘yxatni nusxalaydimi?

Baholar ro‘yxatining qo‘shimcha nusxasi kerak, deylik. Eng tabiiy yo‘l: yangi nomga qiymat berish. Natijani ko‘ramiz:

```python
a = [1, 2, 3]
b = a

b.append(4)

print(a)
print(b)
```

Natija:

```text
[1, 2, 3, 4]
[1, 2, 3, 4]
```

Faqat `b` ga element qo‘shdik, lekin `a` ham o‘zgardi. Nima uchun?

**Xotira nuqtai nazaridan**

2-bobda o‘zgaruvchi qiymatga berilgan **nom** ekanini ko‘rgan edik. `b = a` yozuvi yangi ro‘yxat yaratmaydi. U shu ro‘yxatga **yana bitta nom** beradi:

```text
a ---+
     +--> [ 1 | 2 | 3 | 4 ]     (bitta ro'yxat ob'ekti)
b ---+
```

Ikkala nom ham bitta ob’ektni ko‘rsatadi. `b.append(4)` esa shu ob’ektning o‘zini o‘zgartiradi (4-bobdagi "joyida o‘zgartirish"). Shuning uchun o‘zgarish ikkala nom orqali ko‘rinadi.

Buni `id()` va yangi `is` operatori bilan tekshirish mumkin. `a is b` ifodasi ikki nom **bitta ob’ektni** ko‘rsatayotganini tekshiradi (`id(a) == id(b)` ning qisqa shakli).

```python
a = [1, 2, 3]
b = [1, 2, 3]
c = a

print(a == b)
print(a is b)
print(a is c)
```

Natija:

```text
True
False
True
```

`==` ikki ro‘yxatning **qiymatlari** bir xilligini tekshiradi. `is` esa ikkalasi **bitta ob’ekt** ekanini tekshiradi. `a` va `b` qiymat jihatidan teng, lekin ular ikki alohida ob’ekt.

**Nega sonlarda bunday bo‘lmaydi?**

Sonlar bilan shunday holat kuzatilmaydi:

```python
x = 5
y = x
y = y + 1

print(x, y)
```

Natija:

```text
5 6
```

Sabab: `y = y + 1` mavjud ob’ektni o‘zgartirmaydi. U yangi ob’ekt (`6`) yaratib, `y` nomini unga **qayta bog‘laydi**. Son o‘zgarmas ob’ekt bo‘lgani uchun uni o‘zgartirishning boshqa yo‘li yo‘q.

Ro‘yxatda ham nomni qayta bog‘lash mumkin. Quyida `b + [4]` yangi ro‘yxat yaratadi (4.6-bo‘limdagi jadvalga qarang) va `b` shu yangi ro‘yxatga o‘tadi:

```python
a = [1, 2, 3]
b = a

b = b + [4]

print(a)
print(b)
```

Natija:

```text
[1, 2, 3]
[1, 2, 3, 4]
```

Shunday qilib, ikki xil amal bor:

- **ob’ektni o‘zgartirish** (`b.append(4)`): bu ob’ektga qarayotgan barcha nomlar o‘zgarishni ko‘radi;
- **nomni qayta bog‘lash** (`b = b + [4]`): faqat shu nom yangi ob’ektga o‘tadi, boshqa nomlar eskisida qoladi.

**Ikkinchi nom** (alias) — bitta ob’ektga bir nechta nom berilishi. `b = a` shunday holatni yaratadi.

**`==`** **va** **`is`**: `==` qiymatlar tengligini, `is` esa ikki nom bitta ob’ektni ko‘rsatishini tekshiradi.

### 5.2. Savol: mustaqil nusxani qanday olamiz?

Agar `b` va `a` bir-biriga bog‘liq bo‘lmasligi kerak bo‘lsa, **yangi ro‘yxat ob’ekti** yaratish kerak. Buning uchta yo‘li bor, ular bir xil natija beradi:

```python
a = [1, 2, 3]

b = a.copy()
c = a[:]
d = list(a)

b.append(4)

print(a)
print(b)
print(a is b, a is c, a is d)
```

Natija:

```text
[1, 2, 3]
[1, 2, 3, 4]
False False False
```

| Usul       | Izoh                                                                           |
| ---------- | ------------------------------------------------------------------------------ |
| `a.copy()` | Nusxalash uchun maxsus metod                                                   |
| `a[:]`     | Hamma elementlar kesimi (3-bobda kesim yangi ro‘yxat yaratishini ko‘rgan edik) |
| `list(a)`  | `list()` ro‘yxatdan ham yangi ro‘yxat yasaydi                                  |

Bu usullarning hammasi **yuzaki nusxa** (shallow copy) yaratadi. Xotirada bu quyidagicha: yangi ro‘yxat, ya’ni yangi kataklar yaratiladi va ularga eski ro‘yxatdagi havolalar ko‘chiriladi. Elementlarning o‘zi esa nusxalanmaydi:

```text
a --> [ ref0 | ref1 | ref2 ]
         |      |      |
         v      v      v
         1      2      3
         ^      ^      ^
         |      |      |
b --> [ ref0 | ref1 | ref2 ]
```

Elementlar son yoki satr bo‘lsa, bu yetarli: ular o‘zgarmas, shuning uchun ularni o‘zgartirib bo‘lmaydi va umumiy ob’ekt xavf tug‘dirmaydi. Elementlar o‘zgaruvchan bo‘lsa (masalan, ro‘yxat), vaziyat boshqacha. Bunga keyinroq qaytamiz.

**Yuzaki nusxa** (shallow copy) — yangi tashqi ro‘yxat, lekin ichidagi elementlar eski ob’ektlarning o‘zi. `copy()`, `a[:]`, `list(a)` shunday nusxa beradi.

### 5.3. Savol: ro‘yxat ichida ro‘yxat bo‘lsa-chi?

Talabalarning ikki fandan baholarini saqlash kerak. Har bir talaba uchun ikkita baho bor. Buning uchun **ichma-ich ro‘yxat** (jadval) ishlatiladi: tashqi ro‘yxatning har bir elementi o‘zi ham ro‘yxat.

```python
jadval = [[85, 72], [90, 68], [77, 95]]

print(jadval[1])
print(jadval[1][0])
print(len(jadval), len(jadval[0]))
```

Natija:

```text
[90, 68]
90
3 2
```

`jadval[1]` — tashqi ro‘yxatning 1-elementi, ya’ni `[90, 68]` ro‘yxati. `jadval[1][0]` esa shu ro‘yxatning 0-elementi. Ikkita kvadrat qavs ketma-ket qo‘llanyapti: avval qator tanlanadi, keyin shu qatordan element olinadi.

Xotirada tashqi ro‘yxatning kataklarida ichki ro‘yxatlarga havolalar turadi:

```text
jadval --> [ ref0 | ref1 | ref2 ]
              |      |      |
              v      v      v
          [85, 72] [90, 68] [77, 95]
```

Jadvalni qatorlar bo‘yicha aylanib chiqish va elementni o‘zgartirish:

```python
jadval = [[85, 72], [90, 68], [77, 95]]

for qator in jadval:
    print(sum(qator))

jadval[2][1] = 100
print(jadval)
```

Natija:

```text
157
158
172
[[85, 72], [90, 68], [77, 100]]
```

**Ichma-ich ro‘yxat** (nested list) — elementlari o‘zi ham ro‘yxat bo‘lgan ro‘yxat. Ikki o‘lchamli bo‘lsa, jadval yoki matritsa deyiladi.

### 5.4. Muammo: yuzaki nusxa ichma-ich ro‘yxatda

Endi jadvalning yuzaki nusxasini olib ko‘ramiz:

```python
a = [[1, 2], [3, 4]]
b = a.copy()

b[0].append(99)

print(a)
print(b)
```

Natija:

```text
[[1, 2, 99], [3, 4]]
[[1, 2, 99], [3, 4]]
```

`b` ni o‘zgartirdik, `a` ham o‘zgardi. Lekin `a.copy()` yangi ro‘yxat yaratgan edi-ku. Muammo nimada?

Yuzaki nusxa **tashqi** ro‘yxatni nusxalaydi, ichki ro‘yxatlarni esa yo‘q. 5.2-bo‘limdagi rasmga qarang: nusxa kataklarida eski havolalar turibdi. Demak, `a[0]` va `b[0]` bitta ichki ro‘yxatga qarab turibdi:

```text
a --> [ ref0 | ref1 ]
         |      |
         v      v
       [1, 2] [3, 4]
         ^      ^
         |      |
b --> [ ref0 | ref1 ]
```

`b[0].append(99)` ichki ro‘yxatning o‘zini o‘zgartirdi, uni esa `a` ham, `b` ham ko‘rsatib turibdi. Agar tashqi ro‘yxatning o‘zini o‘zgartirsak (masalan, `b[0] = [0]`), bu faqat `b` ning katagini almashtiradi va `a` ga ta’sir qilmaydi.

To‘liq mustaqil nusxa uchun **chuqur nusxa** (deep copy) kerak. U ichki ob’ektlarni ham rekursiv nusxalaydi. Buning uchun `copy` modulidagi `deepcopy()` funksiyasi ishlatiladi:

```python
import copy

a = [[1, 2], [3, 4]]
b = copy.deepcopy(a)

b[0].append(99)

print(a)
print(b)
```

Natija:

```text
[[1, 2], [3, 4]]
[[1, 2, 99], [3, 4]]
```

**Eslatma.** `import copy` qatori tayyor `copy` modulini dasturga ulaydi. Modullar bilan ishlash alohida mavzu bo‘lib, hozircha shu satrni yozish yetarli.

**Nusxalash usullarining taqqoslanishi**

| Usul                          | Yangi tashqi ro‘yxat yaratiladimi? | Ichki o‘zgaruvchan ob’ektlar nusxalanadimi? | Qachon qulay                                          |
| ----------------------------- | ---------------------------------- | ------------------------------------------- | ----------------------------------------------------- |
| `b = a`                       | Yo‘q, bitta ro‘yxat ikki nom bilan | Yo‘q                                        | Bir ro‘yxatga ikkinchi nom kerak bo‘lganda            |
| `a.copy()`, `a[:]`, `list(a)` | Ha                                 | Yo‘q, ular umumiy qoladi                    | Elementlar son, satr kabi o‘zgarmas bo‘lganda         |
| `copy.deepcopy(a)`            | Ha                                 | Ha                                          | Ichma-ich ro‘yxatlarda mustaqil nusxa kerak bo‘lganda |

**Chuqur nusxa** (deep copy) — tashqi ro‘yxat ham, uning ichidagi o‘zgaruvchan ob’ektlar ham yangidan yaratiladigan nusxa. `copy.deepcopy()` shunday nusxa beradi.

### 5.5. Klassik xato: `[[0] * 3] * 3`

3 qator va 3 ustundan iborat nollar jadvali kerak. `[0] * 3` yordamida bitta qator yasash mumkin edi (2-bob). Shu usulni jadvalga ham qo‘llab ko‘ramiz:

```python
jadval = [[0] * 3] * 3

jadval[0][0] = 1

print(jadval)
print(jadval[0] is jadval[1])
```

Natija:

```text
[[1, 0, 0], [1, 0, 0], [1, 0, 0]]
True
```

Faqat bitta elementni o‘zgartirdik, lekin uchala qatorda ham o‘zgardi. `*` amali bitta ichki ro‘yxatni yaratib, unga **havolani 3 marta takrorlaydi**. Uchala katak ham bitta ob’ektga qaraydi:

```text
jadval --> [ ref | ref | ref ]
              \     |     /
               v    v    v
               [0, 0, 0]          (bitta ob'ekt)
```

`[0] * 3` yozuvi esa xavfsiz, chunki `0` o‘zgarmas son va uni "umumiy" ob’ekt sifatida o‘zgartirib bo‘lmaydi.

To‘g‘ri yo‘li: har bir qator uchun **alohida** ichki ro‘yxat yaratish:

```python
jadval = []

for _ in range(3):
    jadval.append([0] * 3)

jadval[0][0] = 1

print(jadval)
```

Natija:

```text
[[1, 0, 0], [0, 0, 0], [0, 0, 0]]
```

Sikl har safar yangi `[0] * 3` ro‘yxatini yaratadi, shuning uchun qatorlar mustaqil. Buni qisqaroq yozish usuli (ro‘yxat generatori) 8-bobda ko‘riladi.

### 5.6. Tipik xatolar

| Xato                                                  | Sababi                                                                                       | To‘g‘ri yo‘li                           |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------- |
| `b = a` bilan nusxa olish                             | Yangi ob’ekt yaratilmaydi, faqat ikkinchi nom beriladi                                       | `b = a.copy()`                          |
| `b += [4]` ni `b = b + [4]` bilan bir xil deb o‘ylash | `+=` ro‘yxatni joyida o‘zgartiradi (`a` ham o‘zgaradi), `b + [4]` esa yangi ro‘yxat yaratadi | Nusxa olgandan keyin o‘zgartirish       |
| Ichma-ich ro‘yxatda `copy()` yetarli deb o‘ylash      | Ichki ro‘yxatlar umumiy qoladi                                                               | `copy.deepcopy()`                       |
| `[[0] * 3] * 3`                                       | `*` bitta ichki ro‘yxatga havolani takrorlaydi                                               | Siklda har bir qatorni alohida yaratish |
| `jadval[1, 0]` yozish                                 | Ro‘yxatda indekslar alohida kvadrat qavsda yoziladi                                          | `jadval[1][0]`                          |
| `a is b` ni `a == b` o‘rniga ishlatish                | `is` qiymatni emas, ob’ekt aynanligini tekshiradi                                            | Qiymatlarni solishtirish uchun `==`     |

`+=` ning ta’siri:

```python
a = [1, 2, 3]
b = a

b += [4]

print(a)
```

Natija:

```text
[1, 2, 3, 4]
```

Ikki indeksni vergul bilan yozishning xatosi:

```python
jadval = [[1, 2], [3, 4]]
print(jadval[1, 0])
```

Natija:

```text
TypeError: list indices must be integers or slices, not tuple
```

### Bob bo‘yicha xulosa

`b = a` yozuvi ro‘yxatni nusxalamaydi, balki o‘sha ob’ektga ikkinchi nom beradi: ro‘yxat o‘zgartirilsa, o‘zgarish ikkala nomda ham ko‘rinadi. Mustaqil nusxa uchun `a.copy()`, `a[:]` yoki `list(a)` ishlatiladi, lekin bu yuzaki nusxa — elementlarning o‘zi nusxalanmaydi. Elementlar o‘zgaruvchan ob’ekt bo‘lsa (masalan, ichma-ich ro‘yxat), to‘liq mustaqillik uchun `copy.deepcopy()` kerak.

Ichma-ich ro‘yxat elementiga ikki indeks bilan murojaat qilinadi: `jadval[i][j]`. `[[0] * 3] * 3` yozuvi bitta qatorni uch marta takrorlaydi, shuning uchun jadval qatorlarini siklda alohida yaratish kerak.

### Nazorat savollari

1. `b = a` yozuvi xotirada nima qiladi? Nima uchun `b` o‘zgarganda `a` ham o‘zgaradi?
2. `==` va `is` operatorlarining farqi nimada? Misol keltiring.
3. Yuzaki va chuqur nusxaning farqini xotira rasmi bilan tushuntiring.
4. `[[0] * 3] * 3` yozuvi nima uchun kutilgan jadvalni bermaydi? Uni qanday to‘g‘rilash mumkin?
5. `jadval[1][0]` yozuvini qadamma-qadam izohlang.
6. Quyidagi kod nima chiqaradi?

    ```python
    a = [1, [2, 3]]
    b = a.copy()
    
    b[0] = 100
    b[1].append(4)
    
    print(a)
    print(b)
    ```

### Amaliy topshiriqlar

**1-topshiriq.** `a = [1, 2, 3]` va `b = a` yarating. `b[0] = 100` qilib, ikkala ro‘yxatni chiqaring va natijani tushuntiring. So‘ng `b = a.copy()` bilan takrorlang.

**2-topshiriq.** `jadval = [[85, 72], [90, 68], [77, 95]]` uchun: `90` ni chiqaring, uchinchi qatorning ikkinchi elementini `100` ga o‘zgartiring va har bir qator yig‘indisini chiqaring.

**3-topshiriq.** 3 qator va 4 ustunli nollar jadvalini to‘g‘ri usulda yarating. `[1][2]` elementini `7` ga o‘zgartirib, faqat bitta element o‘zgarganini ko‘rsating.

**4-topshiriq.** `[[85, 72], [90, 68], [77, 95]]` jadvalining har bir ustun yig‘indisini hisoblang. Natija `[252, 235]` bo‘lishi kerak. Ikkita sikldan foydalaning.

**5-topshiriq.** Ichma-ich ro‘yxatning yuzaki va chuqur nusxasini oling. Ichki ro‘yxatni o‘zgartirib, ikkala holatdagi natijani solishtiring va xotira rasmini chizing.

**6-topshiriq.** `b += [4]` va `b = b + [4]` nima uchun `a` ga turlicha ta’sir qiladi? Javobingizni xotira rasmi va 4.6-bo‘limdagi jadvalga tayanib bering.

## 6-bob. Kortej (tuple)

### Bobning maqsadi

Ushbu bobda kortej (tuple) tushunchasi, uning ro‘yxatdan farqi, kortejni yaratish usullari, shu jumladan bir elementli kortej o‘rganiladi. Shuningdek, kortejda qaysi amallar ishlashi va qaysilari ishlamasligi, paketdan chiqarish (unpacking) hamda kortej ichidagi o‘zgaruvchan ob’ektlar ko‘rib chiqiladi.

Bob yakunida talaba kortejni to‘g‘ri yarata olishi, uning elementlarini paketdan chiqarish orqali o‘zgaruvchilarga ola bilishi hamda kortej o‘zgarmas bo‘lsa ham, uning ichidagi ro‘yxat nima uchun o‘zgara olishini xotira rasmi orqali tushuntira olishi kerak.

### 6.1. Savol: ma’lumot o‘zgarmasligi kerak bo‘lsa-chi?

Ba’zi qiymatlar guruhi yaratilgandan keyin o‘zgarmasligi kerak. Masalan, sana (yil, oy, kun), nuqta koordinatalari (x, y), rang (qizil, yashil, ko‘k). Bunday ma’lumotni ro‘yxatda saqlasak nima bo‘ladi?

```python
sana = [2026, 10, 16]

sana[1] = 13

print(sana)
```

Natija:

```text
[2026, 13, 16]
```

Oy raqami 13 bo‘lib qoldi. Ro‘yxat bunga hech qanday to‘sqinlik qilmaydi: u o‘zgaruvchan, 3-bobda ko‘rganimizdek, istalgan katagini almashtirish mumkin. Dasturda yuzlab joyda `sana` ishlatilsa, qaysidir joyda tasodifan buzib qo‘yish ehtimoli bor.

Shu yerdan savol tug‘iladi: **qiymatlar guruhini shunday saqlash mumkinmi, dastur uni o‘zgartirishga umuman ruxsat bermasin?** Javob: kortej.

**Kortej** (tuple) — tartiblangan va **o‘zgarmas** (immutable) ketma-ketlik. Yaratilgandan keyin uning kataklaridagi havolalarni almashtirib, katak qo‘shib yoki o‘chirib bo‘lmaydi. Kortej qiymatlarni vergul bilan ajratib yozish orqali hosil bo‘ladi, qavs ixtiyoriy.

### 6.2. Kortejni yaratish

Kortej qiymatlari **oddiy qavs** ichida, vergul bilan ajratib yoziladi:

```python
nuqta = (3, 4)
sana = (2026, 10, 16)
aralash = ("Ali", 19, 4.5)
bosh = ()

print(nuqta)
print(sana)
print(aralash)
print(bosh)
```

Natija:

```text
(3, 4)
(2026, 10, 16)
('Ali', 19, 4.5)
()
```

**Kortejni belgilovchi: qavs emas, vergul**

Qavslarsiz yozilgan, vergul bilan ajratilgan qiymatlar ham kortej hosil qiladi:

```python
t = 1, 2, 3

print(type(t))
print(t)
```

Natija:

```text
<class 'tuple'>
(1, 2, 3)
```

Shu sababli **bir elementli kortej** alohida yoziladi. Qavs matematikada guruhlash uchun ham ishlatiladi: `(5)` oddiy `5` soniga teng. Bir elementli kortejni vergul bildiradi:

```python
a = (5)
b = (5,)

print(type(a))
print(type(b))
```

Natija:

```text
<class 'int'>
<class 'tuple'>
```

**`tuple()`** **funksiyasi orqali**

`list()` kabi, `tuple()` ham boshqa ketma-ketlikdan kortej yasaydi:

```python
print(tuple())
print(tuple("Salom"))
print(tuple([85, 72, 90]))
print(tuple(range(4)))
```

Natija:

```text
()
('S', 'a', 'l', 'o', 'm')
(85, 72, 90)
(0, 1, 2, 3)
```

### 6.3. Kortejda qaysi amallar ishlaydi?

Xotirada kortej ham ro‘yxat kabi tuzilgan: ketma-ket joylashgan kataklar, ularda esa qiymatlarga havolalar (2-bob). Asosiy farq: kortej yaratilgandan keyin uning kataklari **qotirib qo‘yiladi**. Havolalarni boshqasiga almashtirib bo‘lmaydi, katak qo‘shib yoki o‘chirib ham bo‘lmaydi.

Shuning uchun faqat **o‘qish** amallari ishlaydi. Ular ro‘yxatdagi kabi:

```python
baholar = (85, 72, 90, 68, 72)

print(baholar[0])
print(baholar[-1])
print(baholar[1:4])
print(len(baholar))
print(72 in baholar)
print(baholar.count(72))
print(baholar.index(90))
print(max(baholar), sum(baholar))
```

Natija:

```text
85
72
(72, 90, 68)
5
True
2
2
90 387
```

E’tibor bering: kortejdan olingan kesim ham **kortej** bo‘ladi. Kortej bo‘ylab `for` sikli ham ro‘yxatdagidek yuradi.

O‘zgartirishga urinsak, Python xato beradi:

```python
nuqta = (3, 4)

nuqta[0] = 10
```

Natija:

```text
TypeError: 'tuple' object does not support item assignment
```

Kortejda `append`, `insert`, `remove`, `pop`, `sort`, `reverse` metodlari umuman yo‘q. Ularni chaqirsak, boshqa xato chiqadi:

```python
nuqta = (3, 4)

nuqta.append(5)
```

Natija:

```text
AttributeError: 'tuple' object has no attribute 'append'
```

Kortejning faqat ikkita metodi bor: `count` va `index`.

| Amal                                                   | Kortejda ishlaydimi? | Izoh                       |
| ------------------------------------------------------ | -------------------- | -------------------------- |
| Indeks bo‘yicha murojaat, manfiy indeks                | Ha                   | `t[0]`, `t[-1]`            |
| Kesim                                                  | Ha                   | Natija **kortej** bo‘ladi  |
| `len`, `min`, `max`, `sum`, `in`                       | Ha                   | Ro‘yxatdagi kabi           |
| `count`, `index`                                       | Ha                   | Ro‘yxatdagi kabi           |
| `for` sikli                                            | Ha                   | Ro‘yxatdagi kabi           |
| `+` va `*`                                             | Ha                   | Yangi kortej yaratadi      |
| `sorted(t)`                                            | Ha                   | Natija **ro‘yxat** bo‘ladi |
| Element qiymatini o‘zgartirish `t[i] = x`              | Yo‘q                 | `TypeError`                |
| `append`, `insert`, `extend`, `remove`, `pop`, `clear` | Yo‘q                 | `AttributeError`           |
| `sort`, `reverse`                                      | Yo‘q                 | `AttributeError`           |

`+`, `*` va `sorted` ishini ko‘rsatamiz:

```python
print((1, 2) + (3,))
print((0,) * 3)
print(sorted((3, 1, 2)))
```

Natija:

```text
(1, 2, 3)
(0, 0, 0)
[1, 2, 3]
```

**Kortejni "o‘zgartirish"**

Kortejning o‘zini o‘zgartirib bo‘lmaydi, lekin kerakli o‘zgarish bilan **yangi kortej** yaratish mumkin. Masalan, sananing oyini almashtiramiz:

```python
sana = (2026, 10, 16)

yangi = sana[:1] + (11,) + sana[2:]

print(yangi)
print(sana)
```

Natija:

```text
(2026, 11, 16)
(2026, 10, 16)
```

Asl kortej o‘zgarmadi, `yangi` esa alohida ob’ekt.

### 6.4. Savol: kortej elementlarini o‘zgaruvchilarga qanday olamiz?

Nuqta koordinatalarini alohida o‘zgaruvchilarda ishlatmoqchimiz. Indeks bilan yozish mumkin:

```python
nuqta = (3, 4)

x = nuqta[0]
y = nuqta[1]
```

Python buning uchun qisqa yo‘l beradi: **paketdan chiqarish** (unpacking). O‘zgaruvchilar tenglik belgisining chap tomonida vergul bilan yoziladi, o‘ng tomonda esa kortej turadi:

```python
nuqta = (3, 4)
x, y = nuqta

print(x, y)

yil, oy, kun = (2026, 10, 16)

print(yil, oy, kun)
```

Natija:

```text
3 4
2026 10 16
```

Bu usulni siz allaqachon ishlatgansiz. 3-bobdagi `for i, b in enumerate(baholar)` siklida `enumerate()` har qadamda `(indeks, element)` **kortejini** qaytaradi, `i, b` esa uni paketdan chiqaradi:

```python
for juft in enumerate(["a", "b"]):
    print(juft)
```

Natija:

```text
(0, 'a')
(1, 'b')
```

O‘zgaruvchilar soni elementlar soniga teng bo‘lishi shart:

```python
x, y = (1, 2, 3)
```

```text
ValueError: too many values to unpack (expected 2)
```

```python
a, b, c = (1, 2)
```

```text
ValueError: not enough values to unpack (expected 3, got 2)
```

**Ikki o‘zgaruvchining qiymatini almashtirish**

Odatda ikki qiymatni almashtirish uchun uchinchi, yordamchi o‘zgaruvchi kerak bo‘ladi. Paketdan chiqarish bilan buni bitta qatorda yozish mumkin:

```python
a = 1
b = 2

a, b = b, a

print(a, b)
```

Natija:

```text
2 1
```

Bu qanday ishlaydi? O‘ng tomondagi `b, a` avval `(2, 1)` kortejini yaratadi. Faqat shundan keyin u chap tomondagi `a` va `b` ga paketdan chiqariladi. Eski qiymatlar kortejda saqlanib turgani uchun ular yo‘qolmaydi.

**Bir nechta qiymat qaytarish**

Python’ning ba’zi funksiyalari bitta kortej qaytaradi, biz esa uni darhol paketdan chiqaramiz. Masalan, `divmod(a, b)` bo‘linma va qoldiqni birga beradi:

```python
print(divmod(17, 5))

bolinma, qoldiq = divmod(17, 5)

print(bolinma, qoldiq)
```

Natija:

```text
(3, 2)
3 2
```

Funksiya aslida "ikkita qiymat" emas, ikki elementli **bitta kortej** qaytaradi. O‘z funksiyalarimizni yozganimizda ham shu usuldan foydalanamiz.

**Paketdan chiqarish** (unpacking) — ketma-ketlik elementlarini bir vaqtning o‘zida bir nechta o‘zgaruvchiga berish: `x, y = (3, 4)`. O‘zgaruvchilar soni elementlar soniga teng bo‘lishi kerak.

### 6.5. Savol: kortej o‘zgarmas bo‘lsa, ichidagi hamma narsa ham o‘zgarmasmi?

Kortejning ichiga ro‘yxatni joylab ko‘ramiz:

```python
t = ([1, 2], 3)

t[0].append(99)

print(t)
```

Natija:

```text
([1, 2, 99], 3)
```

Kortej o‘zgardi. Bu qarama-qarshilik emas. Xotira rasmiga qaraymiz:

```text
t --> [ ref0 | ref1 ]        <- kataklar qotirilgan
         |      |
         v      v
      [1, 2]    3            <- ro'yxat o'zgaruvchan, son o'zgarmas
```

Kortej faqat o‘z kataklaridagi **havolalarni** qotirib qo‘yadi: `t[0]` har doim shu bitta ro‘yxatni ko‘rsatadi. Lekin ro‘yxatning o‘zi o‘zgaruvchan ob’ekt, uni o‘zgartirish mumkin. `t[0] = [0]` yozuvi esa katakdagi havolani almashtirishga urinadi va xato beradi:

```python
t = ([1, 2], 3)

t[0] = [0]
```

Natija:

```text
TypeError: 'tuple' object does not support item assignment
```

Demak, kortejning o‘zgarmasligi "qaysi ob’ektlarga havola qilishi" o‘zgarmasligini bildiradi. Ob’ektlarning o‘zi o‘zgaruvchan bo‘lsa, ularni o‘zgartirish mumkin. Shu sababli faqat o‘zgarmas elementlardan (sonlar, satrlar, boshqa kortejlar) tuzilgan kortej to‘liq o‘zgarmas hisoblanadi.

### 6.6. Tipik xatolar

| Xato                                                    | Sababi                                                            | To‘g‘ri yo‘li                                |
| ------------------------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------- |
| Bir elementli kortejni `(5)` deb yozish                 | Qavs guruhlash uchun ham ishlatiladi, natija oddiy son            | `(5,)`                                       |
| Tasodifan vergul qo‘yib kortej yaratish: `narx = 100,`  | Qavssiz vergul ham kortej hosil qiladi                            | Ortiqcha vergulni olib tashlash              |
| `nuqta[0] = 10`                                         | Kortej o‘zgarmas, `TypeError` chiqadi                             | Yangi kortej yaratish yoki ro‘yxat ishlatish |
| `kortej.append(x)`, `kortej.sort()`                     | Kortejda bunday metodlar yo‘q, `AttributeError` chiqadi           | Yangi kortej yaratish (`t + (x,)`)           |
| `sorted(kortej)` natijasini kortej deb kutish           | `sorted()` har doim ro‘yxat qaytaradi                             | `tuple(sorted(kortej))`                      |
| Paketdan chiqarishda o‘zgaruvchilar soni mos kelmasligi | Elementlar va o‘zgaruvchilar soni teng emas, `ValueError` chiqadi | Sonlarni tenglashtirish                      |
| Kortej ichidagi ro‘yxat ham o‘zgarmaydi deb o‘ylash     | Kortej faqat havolalarni qotiradi                                 | Ichida faqat o‘zgarmas elementlar saqlash    |

Tasodifiy vergulning ta’siri:

```python
narx = 100,

print(narx)
print(type(narx))
```

Natija:

```text
(100,)
<class 'tuple'>
```

### Bob bo‘yicha xulosa

Kortej — o‘zgarmas ketma-ketlik: yaratilgandan keyin uning elementlarini almashtirib, qo‘shib yoki o‘chirib bo‘lmaydi. Kortejni qavs emas, vergul belgilaydi, shuning uchun bir elementli kortej `(5,)` ko‘rinishida yoziladi. Kortejda faqat o‘qish amallari ishlaydi: indeks, kesim, `len`, `in`, `count`, `index` va `for`. O‘zgartirish kerak bo‘lsa, kerakli o‘zgarish bilan yangi kortej yaratiladi.

Paketdan chiqarish kortej elementlarini bir vaqtning o‘zida bir nechta o‘zgaruvchiga beradi va ikki qiymatni almashtirishni osonlashtiradi: `a, b = b, a`. Kortej faqat o‘z kataklaridagi havolalarni qotiradi, shuning uchun uning ichidagi o‘zgaruvchan ob’ekt (masalan, ro‘yxat) o‘zgartirilishi mumkin.

### Nazorat savollari

1. Nima uchun ba’zi ma’lumotlarni (sana, koordinata) ro‘yxatda emas, kortejda saqlagan ma’qul?
2. `(5)` va `(5,)` orasidagi farq nima? Kortejni nima belgilaydi: qavsmi yoki vergulmi?
3. Kortejda qaysi amallar ishlaydi va qaysilari ishlamaydi? Sababini kortej tuzilishi bilan izohlang.
4. `a, b = b, a` yozuvi qanday ishlaydi? Nima uchun qiymatlar yo‘qolmaydi?
5. Kortej o‘zgarmas bo‘lsa, nima uchun `t = ([1, 2], 3)` kortejida `t[0].append(99)` ishlaydi? Xotira rasmi bilan tushuntiring.
6. Quyidagi kod nima chiqaradi?

    ```python
    t = (10, 20, 30, 40)
    
    x, y, z, w = t
    x, w = w, x
    
    print(x, w)
    print(t)
    ```

### Amaliy topshiriqlar

**1-topshiriq.** Nuqta `(3, 4)`, sana `(2026, 10, 16)` va aralash `("Ali", 19, 4.5)` kortejlarini yarating. Har birining turini (`type`) va uzunligini chiqaring. `(5)` va `(5,)` ning turlarini solishtiring.

**2-topshiriq.** `baholar = (85, 72, 90, 68, 72)` kortejida: birinchi va oxirgi elementni, `[1:4]` kesimini, `72` soni va `90` ning indeksini, eng katta bahoni hamda yig‘indini chiqaring.

**3-topshiriq.** `sana = (2026, 10, 16)` kortejidan oyi `11` ga almashtirilgan yangi kortej yarating. Natija `(2026, 11, 16)` bo‘lishi kerak, asl kortej esa o‘zgarmasligi kerak.

**4-topshiriq.** `nuqta = (3, 4)` ni paketdan chiqarib `x` va `y` ga oling, so‘ng `x**2 + y**2` ni hisoblang. Natija `25` bo‘lishi kerak.

**5-topshiriq.** `divmod(125, 60)` yordamida 125 daqiqani soat va daqiqaga ajrating. Natijani `2 soat 5 daqiqa` ko‘rinishida chiqaring.

**6-topshiriq.** `t = ([1, 2], 3)` kortejida `t[0].append(99)` ishlashini, `t[0] = [0]` esa xato berishini isbotlang. Xotira rasmini chizib tushuntiring.

## 7-bob. Ro‘yxat va kortejni taqqoslash

### Bobning maqsadi

Ushbu bobda ro‘yxat va kortej orasidagi asosiy farqlar — o‘zgaruvchanlik, xotira va ma’lumotning ma’nosi — taqqoslanadi hamda ikkalasi ham ketma-ketlik bo‘lsa, nima uchun Python’da ikkita tur borligi tahlil qilinadi. Shuningdek, ro‘yxat va kortejni bir-biriga o‘tkazish usullari ko‘rib chiqiladi.

Bob yakunida talaba aniq vaziyatda ro‘yxat yoki kortejni asosli tanlay olishi, kortejlar ro‘yxati tuzilmasidan foydalana olishi va `list()`, `tuple()` funksiyalari yordamida ularni o‘zaro aylantira olishi kerak.

### 7.1. Savol: ikkalasi ham ketma-ketlik bo‘lsa, nega ikkita tur kerak?

Bir xil ma’lumotni ham ro‘yxatda, ham kortejda saqlab ko‘ramiz. Masalan, talabaning ismi, yoshi va kursi:

```python
talaba_r = ["Ali", 19, 3]
talaba_k = ("Ali", 19, 3)

print(talaba_r[0], talaba_r[-1])
print(talaba_k[0], talaba_k[-1])
print(len(talaba_r), len(talaba_k))
```

Natija:

```text
Ali 3
Ali 3
3 3
```

Ikkalasida ham indeks, manfiy indeks va `len` bir xil ishlaydi. Unda nima uchun Python ikkita turni taklif qiladi?

Javob uchta yo‘nalishda: **nima o‘zgartirilishi mumkin**, **xotirada qanday joylashgani** va **ma’lumot nimani anglatishi**. Ularni ketma-ket ko‘ramiz.

### 7.2. Ro‘yxat va kortej o‘rtasidagi uchta farq

**Birinchi farq: o‘zgaruvchanlik**

3-bobdan beri biz bilamizki, ro‘yxat **o‘zgaruvchan** (mutable), 6-bobda esa kortej **o‘zgarmas** (immutable) ekanini ko‘rdik. Bu farq barcha boshqa farqlarning asosi.

| Mezon                          | Ro‘yxat (`list`)                                                                                            | Kortej (`tuple`)                    |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Yozilishi                      | Kvadrat qavs: `[1, 2, 3]`                                                                                   | Oddiy qavs yoki vergul: `(1, 2, 3)` |
| O‘zgaruvchanligi               | O‘zgaruvchan                                                                                                | O‘zgarmas                           |
| Element qiymatini almashtirish | Mumkin: `a[0] = 5`                                                                                          | Mumkin emas (`TypeError`)           |
| Elementlar sonini o‘zgartirish | Mumkin (`append`, `remove`, ...)                                                                            | Mumkin emas                         |
| Metodlar soni                  | 11 ta (`append`, `insert`, `extend`, `remove`, `pop`, `clear`, `index`, `count`, `sort`, `reverse`, `copy`) | 2 ta (`count`, `index`)             |
| Turli turdagi elementlar       | Mumkin                                                                                                      | Mumkin                              |
| Kesim natijasi                 | Yangi ro‘yxat                                                                                               | Yangi kortej                        |
| Bir elementli ko‘rinishi       | `[5]`                                                                                                       | `(5,)`                              |

Bu jadvaldan muhim xulosa: o‘zgartirish **kerak** bo‘lmagan joyda ro‘yxat ishlatish ortiqcha imkoniyat beradi, ya’ni tasodifan buzish ehtimolini oshiradi (6.1-bo‘limdagi `sana` misolini eslang).

**Ikkinchi farq: xotira nuqtai nazaridan**

Ro‘yxat o‘sishi mumkin, shuning uchun u ichki hisob-kitob uchun qo‘shimcha ma’lumot va zaxira joy saqlaydi. Kortejning o‘lchami yaratilgan paytda qat’iy bo‘ladi, unga bunday zaxira kerak emas. Natijada bir xil elementli kortej odatda ro‘yxatdan **kamroq xotira** egallaydi:

```python
import sys

a = [1, 2, 3]
t = (1, 2, 3)

print(sys.getsizeof(t) < sys.getsizeof(a))
```

Natija:

```text
True
```

**Eslatma.** `sys.getsizeof()` ob’ekt xotirada egallagan baytlar sonini qaytaradi. Aniq son Python versiyasi va tizimga bog‘liq, shuning uchun biz faqat taqqoslash natijasini chiqardik. `import sys` qatori tayyor modulni ulaydi.

Xuddi shu sababga ko‘ra kortejni yaratish odatda ro‘yxatnikidan biroz tezroq. Lekin bu farq kichik. Ko‘pchilik dasturlarda ro‘yxat yoki kortej tanlashga **tezlik hal qiluvchi sabab bo‘lmaydi**. Asosiy sabab: ma’lumot o‘zgarishi kerakmi va u nimani anglatadi.

**Uchinchi farq: ma’lumotning ma’nosi**

Python dasturchilari orasida quyidagi an’ana qabul qilingan (bu qat’iy qoida emas, odat):

- **Ro‘yxat** — bir xil ma’noli qiymatlar to‘plami (baholar, narxlar, ismlar). Uzunligi o‘zgarishi mumkin, har bir element boshqasi bilan teng huquqli.
- **Kortej** — turli ma’noli maydonlardan tuzilgan bitta **yozuv**. Har bir o‘rin o‘z ma’nosiga ega: 0-o‘rinda ism, 1-o‘rinda yosh, 2-o‘rinda kurs.

Bu ikkisi birga ishlatiladi: bir nechta talaba yozuvlari **ro‘yxatda** saqlanadi, har bir talaba esa **kortej** bo‘ladi:

```python
talabalar = [("Vali", 20, 2), ("Ali", 19, 3)]

talabalar.append(("Zara", 18, 1))
print(len(talabalar))

for ism, yosh, kurs in talabalar:
    print(f"{ism}: {yosh} yosh, {kurs}-kurs")
```

Natija:

```text
3
Vali: 20 yosh, 2-kurs
Ali: 19 yosh, 3-kurs
Zara: 18 yosh, 1-kurs
```

Bu yerda ro‘yxatning o‘zgaruvchanligi kerak (yangi talaba qo‘shildi), har bir talaba yozuvining o‘zgarmasligi esa foydali (ism, yosh, kurs tasodifan almashib ketmaydi). Siklda kortej paketdan chiqarilyapti (6.4-bo‘lim).

Kortejlar ro‘yxatini tartiblash mumkin. Kortejlar elementma-element solishtiriladi: avval birinchi elementlar, ular teng bo‘lsa, ikkinchilari va hokazo:

```python
talabalar = [("Vali", 20, 2), ("Ali", 19, 3)]

print(sorted(talabalar))
```

Natija:

```text
[('Ali', 19, 3), ('Vali', 20, 2)]
```

### 7.3. Savol: qaysi birini tanlaymiz?

Tanlashda o‘zingizga uchta savol bering:

1. Elementlar soni yoki qiymatlari dastur ishlashi davomida **o‘zgaradimi**? Ha bo‘lsa, ro‘yxat.
2. Tartiblash, qo‘shish, o‘chirish kabi amallar **kerakmi**? Ha bo‘lsa, ro‘yxat.
3. Ma’lumot ma’nosi **qat’iy** yozuvga (har bir o‘rin o‘z ma’nosiga ega) o‘xshaydimi? Ha bo‘lsa, kortej.

Aniq vaziyatlar:

| Vaziyat                                  | Tanlov                           | Sababi                                      |
| ---------------------------------------- | -------------------------------- | ------------------------------------------- |
| Foydalanuvchi kiritgan baholarni yig‘ish | Ro‘yxat                          | Soni oldindan noma’lum, qo‘shib boriladi    |
| Nuqta koordinatalari `(x, y)`            | Kortej                           | Ikki qiymat qat’iy ma’noga ega, o‘zgarmaydi |
| Sana `(yil, oy, kun)`                    | Kortej                           | Bitta yozuv, tasodifan buzilmasligi kerak   |
| Haftaning kunlari nomlari                | Kortej                           | Hech qachon o‘zgarmaydi                     |
| Talabalar jadvali                        | Kortejlar ro‘yxati               | Ro‘yxat kengayadi, har bir yozuv qat’iy     |
| Tartiblanishi kerak bo‘lgan ma’lumot     | Ro‘yxat (`sort`) yoki `sorted()` | Kortejda `sort` yo‘q                        |
| Funksiya bir nechta qiymat qaytarishi    | Kortej                           | Python buni avtomatik qiladi (6.4-bo‘lim)   |

**Tanlash qoidalari:**

- Ma’lumot dastur davomida o‘zgarishi **kerak** bo‘lsa, **ro‘yxat** ishlatiladi.
- Ma’lumot bir marta yaratilib, keyin faqat o‘qilsa va tasodifan o‘zgarishdan himoyalash kerak bo‘lsa, **kortej** ishlatiladi.
- Ro‘yxat va kortejni `list()` va `tuple()` orqali bir-biriga aylantirish mumkin. Bunda yangi ob’ekt yaratiladi.
- Tezlik va xotira bo‘yicha farq kichik. Tanlovning asosiy mezoni: o‘zgaruvchanlik va ma’lumotning ma’nosi.

### 7.4. Ro‘yxat va kortejni o‘zaro o‘tkazish

Ba’zan o‘zgarmas ma’lumotni biroz o‘zgartirish yoki aksincha, ro‘yxatni qulflab qo‘yish kerak bo‘ladi. Buning uchun `list()` va `tuple()` funksiyalari ishlatiladi. Ular **yangi ob’ekt** yaratadi, asl ob’ekt esa o‘zgarmaydi:

```python
t = (3, 1, 2)

l = list(t)
l.append(0)
l.sort()

t2 = tuple(l)

print(t)
print(l)
print(t2)
```

Natija:

```text
(3, 1, 2)
[0, 1, 2, 3]
(0, 1, 2, 3)
```

Bu holatda `t` o‘zgarmay qoldi. Ro‘yxatga o‘tkazib o‘zgartirdik, so‘ng natijani yangi kortej qilib oldik. Xotira nuqtai nazaridan bu 5-bobdagi yuzaki nusxaga o‘xshaydi: yangi kataklar yaratiladi, ularga eski havolalar ko‘chiriladi.

Shunday qilib, kortej bilan "o‘zgartirish" quyidagi sxema bo‘yicha bajariladi:

```text
kortej  -->  list(kortej)  -->  o'zgartirish  -->  tuple(ro'yxat)  -->  yangi kortej
```

### 7.5. Tipik xatolar

| Xato                                                              | Sababi                                            | To‘g‘ri yo‘li                                                          |
| ----------------------------------------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------- |
| O‘zgarmas ma’lumot (sana, koordinata) uchun ham ro‘yxat ishlatish | Tasodifan o‘zgartirishdan himoya yo‘q             | Kortej ishlatish                                                       |
| Faqat tezlik uchun kortej tanlash                                 | Tezlik farqi kichik, asosiy mezon boshqa          | Avval o‘zgaruvchanlik va ma’noga qarash                                |
| `tuple(l)` natijasini o‘zgaruvchiga bermaslik                     | `tuple()` yangi ob’ekt qaytaradi, `l` o‘zgarmaydi | `t = tuple(l)`                                                         |
| `list(t)` ni o‘zgartirganda `t` ham o‘zgaradi deb o‘ylash         | `list(t)` yangi ro‘yxat yaratadi                  | O‘zgargan ma’lumot kerak bo‘lsa, `tuple(...)` bilan yana kortej qilish |
| Bitta sonni `tuple(5)` deb kortejga aylantirish                   | `tuple()` ketma-ketlik kutadi                     | `(5,)` yoki `tuple([5])`                                               |
| Ichida ro‘yxat bor kortejni "to‘liq o‘zgarmas" deb hisoblash      | Kortej faqat havolalarni qotiradi (6.5-bo‘lim)    | Ichida faqat o‘zgarmas elementlar saqlash                              |

Uchinchi xatoga misol:

```python
l = [1, 2]

tuple(l)

print(l)
```

Natija:

```text
[1, 2]
```

`tuple(l)` yangi kortej yaratdi, lekin natija hech qayerga saqlanmadi va `l` esa ro‘yxatligicha qoldi.

### Bob bo‘yicha xulosa

Ro‘yxat va kortej — ikkalasi ham tartiblangan ketma-ketlik, lekin ro‘yxat o‘zgaruvchan, kortej esa o‘zgarmas. Kortej odatda kamroq xotira egallaydi va tezroq yaratiladi, ammo bu farq kichik, shuning uchun tanlov asosan ma’lumotning ma’nosi bilan belgilanadi: an’anaga ko‘ra ro‘yxat — bir xil ma’noli qiymatlar to‘plami, kortej esa turli ma’noli maydonlardan tuzilgan yozuv.

Ikkala tuzilma ko‘pincha birga ishlatiladi, masalan, kortejlar ro‘yxati ko‘rinishida. Tanlash uchun uchta savol beriladi: ma’lumot o‘zgaradimi, kerakli amallar bormi, ma’lumot yozuvga o‘xshaydimi. `list()` va `tuple()` yangi ob’ekt yaratib, ro‘yxat va kortejni o‘zaro aylantiradi.

### Nazorat savollari

1. Ro‘yxat va kortej orasidagi asosiy farq nima? Boshqa farqlar undan qanday kelib chiqadi?
2. Nima uchun kortej odatda ro‘yxatdan kamroq xotira egallaydi?
3. Tezlik bo‘yicha farq kichik bo‘lsa, tanlashda nimaga tayanish kerak?
4. "Kortejlar ro‘yxati" tuzilmasi nima uchun qulay? Misol keltiring.
5. Quyidagi vaziyatlar uchun ro‘yxat yoki kortejni tanlang va sababini yozing: (a) haftaning kunlari nomlari; (b) darsga qatnashgan talabalar ismlari; (d) rang `(qizil, yashil, ko'k)`; (e) xarid savati.
6. Quyidagi kod nima chiqaradi?

    ```python
    t = (5, 3, 8)
    
    l = list(t)
    l.sort()
    l.append(1)
    
    print(t)
    print(l)
    print(tuple(l))
    ```

### Amaliy topshiriqlar

**1-topshiriq.** Bir xil `("Ali", 19, 3)` ma’lumotini ro‘yxatda va kortejda saqlang. Ikkalasining ham birinchi va oxirgi elementini, uzunligini chiqaring. Har biriga `append(...)` qo‘llab ko‘rib, natijani solishtiring.

**2-topshiriq.** `t = (4, 7, 1)` kortejini `list()` bilan ro‘yxatga aylantiring, oxiriga `9` qo‘shing va natijani yana kortejga aylantiring. Asl `t` o‘zgarmaganini isbotlang. Natija `(4, 7, 1, 9)` bo‘lishi kerak.

**3-topshiriq.** Talabalar jadvalini kortejlar ro‘yxati sifatida yarating: `[("Vali", 20, 2), ("Ali", 19, 3)]`. Unga yana ikki talaba qo‘shing va `for ism, yosh, kurs in talabalar` sikli bilan chiqaring.

**4-topshiriq.** 3-topshiriqdagi jadvalni `sorted()` bilan tartiblang. Natija kortejlarning birinchi elementi (ism) bo‘yicha tartiblanganini tushuntiring.

**5-topshiriq.** Quyidagi ma’lumotlar uchun ro‘yxat yoki kortejni tanlab, sababini yozing: oylarning nomlari, foydalanuvchi kiritgan sonlar, GPS koordinatasi, to‘lov cheki satrlari.

**6-topshiriq.** Ro‘yxat ichida ro‘yxat va kortej ichida ro‘yxat holatlarini solishtiring: qaysi birida tashqi qatlamni o‘zgartirish mumkin, qaysi birida ichki qatlamni? Xotira rasmini chizing.

## 8-bob. Ro‘yxat generatorlari (list comprehension)

### Bobning maqsadi

Ushbu bobda oddiy sikl bilan yig‘iladigan ro‘yxatni bitta ifodada yozish imkonini beruvchi ro‘yxat generatorlari (list comprehension) o‘rganiladi. Shartli generatorlar (`if` va `if-else`), ichma-ich ro‘yxatni generator bilan yaratish hamda generator va oddiy sikl o‘rtasidagi tanlov ko‘rib chiqiladi.

Bob yakunida talaba sikl kodini generatorga va aksincha o‘tkaza olishi, `if` va `if-else` ning generatordagi o‘rnini farqlay olishi hamda qachon generator, qachon oddiy sikl qulayroq ekanini asoslay olishi kerak.

### 8.1. Savol: sikl bilan ro‘yxat yig‘ishni qisqaroq yozish mumkinmi?

3-bobda har bir bahoga 5 ball qo‘shgan edik. Natijani **yangi ro‘yxat**da yig‘moqchi bo‘lsak, odatda quyidagicha yoziladi:

```python
baholar = [85, 72, 90, 68, 77]

natija = []
for b in baholar:
    natija.append(b + 5)

print(natija)
```

Natija:

```text
[90, 77, 95, 73, 82]
```

Bu kodda to‘rt qator bor, lekin ular faqat uchta narsani ifodalaydi: **bo‘sh ro‘yxat yaratish**, **manbani aylanib chiqish** va **har bir elementdan nima olish**. Bunday sxema dasturlashda juda ko‘p uchraydi. Python buning uchun qisqa yozuv beradi:

```python
baholar = [85, 72, 90, 68, 77]

natija = [b + 5 for b in baholar]

print(natija)
```

Natija avvalgisi bilan bir xil:

```text
[90, 77, 95, 73, 82]
```

Bu yozuv **ro‘yxat generatori** (list comprehension) deb ataladi.

**Siklning qismlari generatordagi qaysi o‘ringa to‘g‘ri keladi?**

Sikldan generatorga o‘tishni bosqichma-bosqich ko‘ramiz. Sikl uch qismdan iborat edi. Ularni generatorda quyidagicha ifodalaymiz:

| Siklda                 | Generatorda                                         |
| ---------------------- | --------------------------------------------------- |
| `natija = []` va `[`   | Kvadrat qavs ochiladi: natija yangi ro‘yxat bo‘ladi |
| `natija.append(b + 5)` | `b + 5` ifodasi **eng boshiga** yoziladi            |
| `for b in baholar:`    | `for b in baholar` ifodadan keyin yoziladi          |
| `]`                    | Kvadrat qavs yopiladi                               |

Umumiy ko‘rinishi:

```text
[ifoda  for element in ketma-ketlik]
```

**Xotira nuqtai nazaridan**

Generator har safar **yangi ro‘yxat ob’ekti** yaratadi: yangi kataklar hosil bo‘ladi va ularga natija qiymatlariga havolalar yoziladi. Manba ro‘yxat o‘zgarmaydi. Bu 4.6-bo‘limdagi "yangi ob’ekt qaytaruvchi amal" turiga kiradi (xuddi `sorted()` kabi).

```python
baholar = [85, 72, 90, 68, 77]

natija = [b + 5 for b in baholar]

print(baholar)
print(natija is baholar)
```

Natija:

```text
[85, 72, 90, 68, 77]
False
```

Generatorning manbasi faqat ro‘yxat bo‘lishi shart emas: `range`, satr, kortej yoki boshqa ketma-ketlik bo‘lishi mumkin.

```python
print([x * x for x in range(1, 6)])
print([harf.upper() for harf in "salom"])
```

Natija:

```text
[1, 4, 9, 16, 25]
['S', 'A', 'L', 'O', 'M']
```

**Ro‘yxat generatori** (list comprehension) — mavjud ketma-ketlik elementlari asosida yangi ro‘yxat yaratuvchi qisqa yozuv:

```text
[ifoda for element in ketma-ketlik]
[ifoda for element in ketma-ketlik if shart]
[ifoda_1 if shart else ifoda_2 for element in ketma-ketlik]
```

Generator manbani o‘zgartirmaydi va har doim yangi ro‘yxat ob’ekti qaytaradi.

### 8.2. Savol: faqat ba’zi elementlarni tanlash kerak bo‘lsa-chi?

Masalan, 75 va undan yuqori baholarni ajratib olish kerak. Sikl bilan:

```python
baholar = [85, 72, 90, 68, 77]

natija = []
for b in baholar:
    if b >= 75:
        natija.append(b)

print(natija)
```

Natija:

```text
[85, 90, 77]
```

Shart generatorda **oxirida** yoziladi:

```python
baholar = [85, 72, 90, 68, 77]

natija = [b for b in baholar if b >= 75]

print(natija)
```

Natija:

```text
[85, 90, 77]
```

Shart va o‘zgartirishni birga ishlatish ham mumkin:

```python
print([x * x for x in range(10) if x % 2 == 0])
```

Natija:

```text
[0, 4, 16, 36, 64]
```

Bu yerda avval `if` bilan juft sonlar tanlanadi, keyin har biri kvadratga ko‘tariladi.

Bu usul 4.7-bo‘limdagi muammoni ham hal qiladi: siklda ro‘yxatdan element o‘chirish xatosiz bajariladi.

```python
baholar = [55, 50, 90, 77]

baholar = [b for b in baholar if b >= 60]

print(baholar)
```

Natija:

```text
[90, 77]
```

Bu yerda `baholar` nomi **yangi** ro‘yxatga qayta bog‘landi (5.1-bo‘lim). Eski ro‘yxatga boshqa nom bilan murojaat qilinsa, u o‘zgarmay qoladi.

**`if`** **va** **`if-else`****: joylashuvi farq qiladi**

Elementlarni **tanlash** (ba’zilarini tashlab yuborish) uchun `if` **oxirida** yoziladi. Har bir element uchun **ikki xil qiymatdan birini tanlash** kerak bo‘lsa, `if-else` **boshida**, ifodaning ichida yoziladi:

```python
baholar = [85, 55, 90, 48]

print(["yaxshi" if b >= 60 else "past" for b in baholar])
print([b if b >= 60 else 0 for b in baholar])
```

Natija:

```text
['yaxshi', 'past', 'yaxshi', 'past']
[85, 0, 90, 0]
```

| Maqsad                                  | Shakli                           | Natija uzunligi                |
| --------------------------------------- | -------------------------------- | ------------------------------ |
| Tanlash (filtr)                         | `[ifoda for x in m if shart]`    | Manbadan qisqa bo‘lishi mumkin |
| Har bir elementni ikki xil o‘zgartirish | `[a if shart else b for x in m]` | Har doim manba bilan teng      |

### 8.3. Savol: jadvalni generator bilan qanday yaratamiz?

5.5-bo‘limda `[[0] * 3] * 3` yozuvi uchala qatorni bitta ob’ektga aylantirishini ko‘rgan edik. To‘g‘ri yo‘l sikl edi. Generator bilan buni bir qatorda yozish mumkin:

```python
jadval = [[0] * 3 for _ in range(3)]

jadval[0][0] = 1

print(jadval)
```

Natija:

```text
[[1, 0, 0], [0, 0, 0], [0, 0, 0]]
```

Nima uchun bu ishlaydi? Generatorning ifodasi (`[0] * 3`) **har bir qadamda qaytadan hisoblanadi** va har safar yangi ro‘yxat yaratadi. `[[0] * 3] * 3` da esa ifoda bir marta hisoblanadi, `*` esa unga havolani takrorlaydi. `_` nomi "bu o‘zgaruvchining qiymati kerak emas" degan odatiy belgi.

**Ikki** **`for`** **bilan generator**

Generatorda ikkita `for` ham bo‘lishi mumkin. Ular xuddi ichma-ich sikllardek, chapdan o‘ngga **tashqi sikldan ichkiga** o‘qiladi. Masalan, jadvalni bir o‘lchamli ro‘yxatga yoyish:

```python
jadval = [[85, 72], [90, 68], [77, 95]]

yassi = [x for qator in jadval for x in qator]

print(yassi)
```

Natija:

```text
[85, 72, 90, 68, 77, 95]
```

Bu quyidagi ichma-ich siklga teng:

```python
yassi = []
for qator in jadval:
    for x in qator:
        yassi.append(x)
```

### 8.4. Savol: generator har doim sikldan yaxshimi?

Yo‘q. Generator qisqa yozuv beradi, lekin qisqalik o‘qilishi qiyin bo‘lsa, foyda yo‘q.

| Generator qulay                             | Oddiy sikl qulay                                                                 |
| ------------------------------------------- | -------------------------------------------------------------------------------- |
| Bitta ifoda bilan yangi ro‘yxat yig‘ilganda | Har qadamda bir nechta amal bajarilganda                                         |
| Shart oddiy bo‘lganda (`if` bitta)          | Shartlar murakkab yoki ichma-ich bo‘lganda                                       |
| Natija yangi ro‘yxat bo‘lganda              | Maqsad ro‘yxat emas, boshqa ish bo‘lganda (`print`, faylga yozish, o‘zgartirish) |
| Bir qarashda tushunarli bo‘lganda           | O‘qish uchun qayta-qayta to‘xtab o‘ylash kerak bo‘lganda                         |

Umumiy qoida: generator **bir qatorga sig‘sa va bir qarashda tushunarli bo‘lsa**, ishlating. Aks holda oddiy sikl yozing. Generator odatda sikldan biroz tezroq ishlaydi, lekin asosiy sabab tezlik emas, o‘qilishi.

### 8.5. Tipik xatolar

| Xato                                                       | Sababi                                                                     | To‘g‘ri yo‘li                                             |
| ---------------------------------------------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------- |
| `[b for b in baholar if b >= 60 else 0]`                   | `else` bilan yozilganda shart ifodaning ichiga, boshiga o‘tadi             | `[b if b >= 60 else 0 for b in baholar]`                  |
| Yon ta’sir uchun generator yozish: `[print(x) for x in a]` | Generator `None` lardan iborat keraksiz ro‘yxat yaratadi                   | Oddiy `for` sikli                                         |
| Natijani saqlamaslik: `[b + 5 for b in baholar]`           | Generator manbani o‘zgartirmaydi, yangi ro‘yxat qaytaradi                  | `natija = [b + 5 for b in baholar]`                       |
| Qatorni tashqarida yaratib, generatorda takrorlash         | Ifoda har safar yangi ob’ekt yaratmaydi, bitta qatorga havola takrorlanadi | `[[0] * 3 for _ in range(3)]`                             |
| Ikki `for` tartibini chalkashtirish                        | Tashqi sikl birinchi yoziladi                                              | Avval ichma-ich siklni yozib, keyin generatorga o‘tkazish |
| Haddan tashqari murakkab generator                         | O‘qish qiyinlashadi                                                        | Oddiy siklga qaytish                                      |

Ikkinchi xatoga misol:

```python
a = [1, 2]

natija = [print(x) for x in a]

print(natija)
```

Natija:

```text
1
2
[None, None]
```

To‘rtinchi xatoga misol:

```python
qator = [0] * 3
jadval = [qator for _ in range(3)]

jadval[0][0] = 1

print(jadval)
```

Natija:

```text
[[1, 0, 0], [1, 0, 0], [1, 0, 0]]
```

Bu yerda `qator` bir marta yaratilgan va generator unga havolani uch marta takrorladi. Bu 5.5-bo‘limdagi xatoning o‘zi.

### Bob bo‘yicha xulosa

Ro‘yxat generatori `[ifoda for element in ketma-ketlik]` ko‘rinishida yoziladi va manbani o‘zgartirmasdan **yangi ro‘yxat** yaratadi. Elementlarni tanlash uchun `if` generator oxirida, ikki qiymatdan birini tanlash uchun esa `if-else` ifoda ichida, boshida yoziladi.

Ichma-ich ro‘yxatni `[[0] * 3 for _ in range(3)]` ko‘rinishida yaratish xavfsiz, chunki ifoda har qadamda qaytadan hisoblanadi. Generator bir qatorga sig‘sa va tushunarli bo‘lsa qulay; murakkab holatlarda yoki yon ta’sir kerak bo‘lsa, oddiy sikl afzalroq.

### Nazorat savollari

1. Sikl bilan ro‘yxat yig‘ish kodidan generatorga o‘tishda qaysi qism qayerga ko‘chadi?
2. `[x for x in m if shart]` va `[a if shart else b for x in m]` ning farqi nimada? Natija uzunligi qanday bo‘ladi?
3. Generator manba ro‘yxatni o‘zgartiradimi? Xotira nuqtai nazaridan tushuntiring.
4. Nima uchun `[[0] * 3 for _ in range(3)]` to‘g‘ri jadval beradi, `[[0] * 3] * 3` esa yo‘q?
5. Qanday holatda generator o‘rniga oddiy sikl yozish ma’qul?
6. Quyidagi kod nima chiqaradi?

    ```python
    print([x * 2 for x in range(5) if x % 2 == 1])
    print([x if x > 2 else 0 for x in range(5)])
    ```

### Amaliy topshiriqlar

**1-topshiriq.** 1 dan 10 gacha sonlarning kvadratlarini avval oddiy sikl bilan, keyin generator bilan hosil qiling. Natijalar bir xil bo‘lishi kerak.

**2-topshiriq.** `baholar = [85, 72, 90, 68, 77]` ro‘yxatidan 75 va undan yuqori baholarni ajrating. Natija `[85, 90, 77]` bo‘lishi kerak.

**3-topshiriq.** `["salom", "dunyo", "python"]` ro‘yxatidan ikkita ro‘yxat yarating: barcha so‘zlarning bosh harflar bilan yozilgan shakli va so‘zlar uzunliklari. Natijalar `['SALOM', 'DUNYO', 'PYTHON']` va `[5, 5, 6]` bo‘lishi kerak.

**4-topshiriq.** `[85, 55, 90, 48]` baholari uchun 60 va undan yuqori bo‘lsa `"yaxshi"`, aks holda `"past"` yozilgan ro‘yxat hosil qiling. Natija `['yaxshi', 'past', 'yaxshi', 'past']` bo‘lishi kerak.

**5-topshiriq.** `jadval = [[85, 72], [90, 68], [77, 95]]` jadvalidan generator yordamida ikkita ro‘yxat hosil qiling: bir o‘lchamli yoyilgan ro‘yxat `[85, 72, 90, 68, 77, 95]` va har bir qator yig‘indisi `[157, 158, 172]`.

**6-topshiriq.** 4 × 4 birlik matritsani generator bilan yarating: diagonalda `1`, qolgan joyda `0`. Natija `[[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]` bo‘lishi kerak. Ikki generatordan va `if-else` dan foydalaning.

## 9-bob. Amaliy masalalar yechimi

### Bobning maqsadi

Oldingi boblarda ro‘yxat va kortejning alohida vositalari o‘rganildi. Ushbu bobda ular **birga** qo‘llanadi: to‘liq yechilgan beshta masala ko‘rib chiqiladi. Har bir masalada avval **tahlil** (qaysi vosita nima uchun tanlanadi), keyin **yechim**, **natija** va **izoh** beriladi.

Bob yakunida talaba masalaga qarab ma’lumotni ro‘yxat yoki kortejda ifodalay olishi, o‘rganilgan vositalarni (indeks, kesim, metodlar, generator, paketdan chiqarish) bitta dasturda birlashtira olishi hamda dastur natijasini oldindan taxmin qilib, keyin tekshira olishi kerak.

### 9.1. Masalani yechish tartibi

Har bir masalani quyidagi to‘rt qadamda yechish tavsiya etiladi:

1. **Ma’lumotni ifodalash.** Qiymatlar qaysi tuzilmada saqlanadi? O‘zgaradimi, yozuvga o‘xshaydimi? (7.3-bo‘limdagi uchta savol.)
2. **Kerakli amalni aniqlash.** Nimani hisoblash, tanlash yoki o‘zgartirish kerak? Qaysi vosita mos keladi?
3. **Kodni yozish.** Avval oddiy sikl bilan, keyin kerak bo‘lsa generatorga o‘tkazish.
4. **Tekshirish.** Natijani qo‘lda hisoblab, dastur chiqargan natija bilan solishtirish.

### 9.2. Bir o‘lchovli ro‘yxatlar bo‘yicha masalalar

**1-masala: baholar tahlili**

**Shart.** 8 nafar talabaning baholari berilgan: `[85, 72, 90, 68, 77, 55, 48, 95]`. Quyidagilarni toping: talabalar soni, o‘rtacha baho, eng yuqori va eng past baho, o‘rtachadan yuqori baho olganlar soni, 60 va undan yuqori baho bilan o‘tganlar ro‘yxati.

**Tahlil.** Baholar bir xil ma’noli qiymatlar to‘plami, ularning soni o‘zgarishi mumkin, shuning uchun **ro‘yxat** mos. Hisoblash uchun `len`, `sum`, `max`, `min` (4.5-bo‘lim), tanlash uchun generator (8.2-bo‘lim) yetarli.

**Yechim.**

```python
baholar = [85, 72, 90, 68, 77, 55, 48, 95]

ortacha = sum(baholar) / len(baholar)
yuqori = [b for b in baholar if b > ortacha]
otganlar = [b for b in baholar if b >= 60]

print("Talabalar soni:", len(baholar))
print("O'rtacha:", ortacha)
print("Eng yuqori:", max(baholar))
print("Eng past:", min(baholar))
print("O'rtachadan yuqori:", len(yuqori))
print("O'tganlar:", otganlar)
```

**Natija.**

```text
Talabalar soni: 8
O'rtacha: 73.75
Eng yuqori: 95
Eng past: 48
O'rtachadan yuqori: 4
O'tganlar: [85, 72, 90, 68, 77, 95]
```

**Tekshirish.** Yig‘indi `590`, talabalar 8 ta, demak o‘rtacha `590 / 8 = 73.75`. Bundan yuqori baholar: `85`, `90`, `77`, `95`, ya’ni 4 ta.

**Izoh.** O‘rtacha bir marta hisoblanib, `ortacha` o‘zgaruvchisida saqlandi. Uni generator ichida har safar qayta hisoblash ham mumkin edi, lekin bu ortiqcha ish bo‘lardi. Ikkala generator ham asl `baholar` ro‘yxatini o‘zgartirmadi.

**2-masala: takrorlanuvchilarni olib tashlash**

**Shart.** `[3, 1, 3, 2, 1, 4]` ro‘yxatidan takrorlanuvchi qiymatlarni, birinchi uchragan tartibni saqlagan holda, olib tashlang.

**Tahlil.** Natijani bosqichma-bosqich yig‘amiz: har bir elementni ko‘rib chiqamiz va u natijada **hali yo‘q** bo‘lsagina qo‘shamiz. Bunda `in` operatorining teskarisi `not in` ishlatiladi.

**Yechim.**

```python
sonlar = [3, 1, 3, 2, 1, 4]

noyob = []
for x in sonlar:
    if x not in noyob:
        noyob.append(x)

print(noyob)
print(sonlar)
```

**Natija.**

```text
[3, 1, 2, 4]
[3, 1, 3, 2, 1, 4]
```

**Izoh.** `x not in noyob` har safar `noyob` ro‘yxatini boshidan tekshiradi (4.3-bo‘lim), shuning uchun ro‘yxat katta bo‘lsa, dastur sekinlashadi. Bu masalani samaraliroq yechish uchun to‘plam (`set`) tuzilmasi bor, u keyingi mavzuda o‘rganiladi. Yana bir e’tibor: asl `sonlar` ro‘yxati o‘zgarmadi, chunki biz yangi ro‘yxat yig‘dik. Asl ro‘yxatdan siklda o‘chirsak, 4.7-bo‘limdagi xatoga duch kelardik.

**3-masala: ballar chastotasi**

**Shart.** 9 nafar talaba 1 dan 5 gacha ball olgan: `[5, 3, 4, 5, 2, 5, 4, 3, 5]`. Har bir ballni necha talaba olganini aniqlang.

**Tahlil.** Ballar 1 dan 5 gacha, ya’ni juda cheklangan to‘plam. Har bir ball uchun hisoblagich kerak. Buning uchun ro‘yxat ishlatamiz va **ballning o‘zini indeks sifatida** qo‘llaymiz: `chastota[5]` ro‘yxatning 5-katagi, 5 ball olganlar sonini saqlaydi. Indekslar 0 dan boshlangani uchun 5 ball ham sig‘ishi uchun ro‘yxat uzunligi **6** bo‘lishi kerak (2.1-bo‘lim).

**Yechim.**

```python
ballar = [5, 3, 4, 5, 2, 5, 4, 3, 5]

chastota = [0] * 6

for b in ballar:
    chastota[b] += 1

for ball in range(1, 6):
    print(ball, "ball:", chastota[ball], "ta")
```

**Natija.**

```text
1 ball: 0 ta
2 ball: 1 ta
3 ball: 2 ta
4 ball: 2 ta
5 ball: 4 ta
```

**Tekshirish.** Chastotalar yig‘indisi `0 + 1 + 2 + 2 + 4 = 9`, talabalar soniga teng.

**Izoh.** Bu yerda indeks bo‘yicha murojaat (bitta hisob bilan bajariladi, 2.1-bo‘lim) hisoblagichni darhol topishga imkon berdi. `[0] * 6` yozuvi xavfsiz, chunki `0` o‘zgarmas son (5.5-bo‘lim). Bu usul faqat qiymatlar kichik butun sonlar bo‘lganda qulay. Ixtiyoriy qiymatlarni (masalan, so‘zlarni) sanash uchun lug‘at tuzilmasi mos keladi, u keyingi mavzuda ko‘riladi.

### 9.3. Ichma-ich ro‘yxat va kortejlar ro‘yxati bo‘yicha masalalar

**4-masala: baholar jadvali (ichma-ich ro‘yxat)**

**Shart.** 3 nafar talabaning 3 ta fandan baholari jadvalda berilgan: har bir qator — bitta talaba, har bir ustun — bitta fan.

```text
[[75, 80, 85],
 [70, 70, 70],
 [80, 90, 100]]
```

Har bir talabaning o‘rtacha bahosini (qatorlar bo‘yicha) va har bir fan bo‘yicha o‘rtacha bahoni (ustunlar bo‘yicha) toping.

**Tahlil.** Jadval — ichma-ich ro‘yxat (5.3-bo‘lim). **Qatorlar** tayyor ichki ro‘yxatlar, shuning uchun `sum(qator) / len(qator)` yetarli. **Ustunlar** esa tayyor emas: ustunni olish uchun har bir qatordan bir xil indeksdagi elementni yig‘ish kerak: `[qator[j] for qator in jadval]`.

**Yechim.**

```python
jadval = [[75, 80, 85], [70, 70, 70], [80, 90, 100]]

talaba_ortacha = [sum(qator) / len(qator) for qator in jadval]

fan_ortacha = []
for j in range(len(jadval[0])):
    ustun = [qator[j] for qator in jadval]
    fan_ortacha.append(sum(ustun) / len(ustun))

print("Talabalar bo'yicha:", talaba_ortacha)
print("Fanlar bo'yicha:", fan_ortacha)
```

**Natija.**

```text
Talabalar bo'yicha: [80.0, 70.0, 90.0]
Fanlar bo'yicha: [75.0, 80.0, 85.0]
```

**Tekshirish.** Birinchi talaba: `(75 + 80 + 85) / 3 = 80.0`. Birinchi fan: `(75 + 70 + 80) / 3 = 75.0`.

**Izoh.** Ikki xil yondashuv bor: qatorlar tayyor ro‘yxat bo‘lgani uchun ular bilan ishlash oson, ustunlar uchun esa har safar yangi ro‘yxat yig‘ishga to‘g‘ri keldi. `range(len(jadval[0]))` ustunlar sonini beradi, bu yerda `jadval[0]` birinchi qator, `len(...)` esa uning uzunligi, ya’ni fanlar soni.

**5-masala: talabalar ro‘yxati (kortejlar ro‘yxati)**

**Shart.** Talabalar `(ism, yosh, kurs)` ko‘rinishida berilgan: `[("Vali", 20, 2), ("Ali", 19, 3), ("Zara", 18, 1)]`. Quyidagilarni toping: barcha ismlar ro‘yxati, 2 va undan yuqori kurs talabalari ismlari, eng yosh talabaning ismi va yoshi.

**Tahlil.** Har bir talaba turli ma’noli maydonlardan tuzilgan yozuv, shuning uchun u **kortej**. Talabalar soni o‘zgarishi mumkin, shuning uchun ularning to‘plami **ro‘yxat** (7.2-bo‘lim). Maydonlarni olish uchun paketdan chiqarish qulay (6.4-bo‘lim).

**Yechim.**

```python
talabalar = [("Vali", 20, 2), ("Ali", 19, 3), ("Zara", 18, 1)]

ismlar = [ism for ism, yosh, kurs in talabalar]
yuqori_kurs = [ism for ism, yosh, kurs in talabalar if kurs >= 2]

eng_yosh_ism = talabalar[0][0]
eng_yosh = talabalar[0][1]

for ism, yosh, kurs in talabalar:
    if yosh < eng_yosh:
        eng_yosh = yosh
        eng_yosh_ism = ism

print(ismlar)
print(yuqori_kurs)
print("Eng yosh:", eng_yosh_ism, eng_yosh)
```

**Natija.**

```text
['Vali', 'Ali', 'Zara']
['Vali', 'Ali']
Eng yosh: Zara 18
```

**Izoh.** Eng yoshni topishda boshlang‘ich qiymat sifatida **birinchi talabaning yoshi** olindi. Agar boshlang‘ich qiymat sifatida `0` olinsa, `yosh < 0` sharti hech qachon bajarilmaydi va natija noto‘g‘ri chiqadi. Generatorlarda ham paketdan chiqarish ishlatilganiga e’tibor bering: `for ism, yosh, kurs in talabalar`.

### 9.4. Tipik xatolar

| Xato                                                              | Sababi                                                | To‘g‘ri yo‘li                                          |
| ----------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------ |
| Chastota ro‘yxatini juda kalta yaratish: `[0] * 5` (5 ball uchun) | Indekslar 0 dan 4 gacha, 5-indeks yo‘q                | Uzunlikni `eng katta qiymat + 1` qilish: `[0] * 6`     |
| Bo‘sh ro‘yxatning o‘rtachasini hisoblash                          | `len(...)` 0 ga teng, 0 ga bo‘lish yuz beradi         | Hisoblashdan oldin ro‘yxat bo‘sh emasligini tekshirish |
| Eng kichikni topishda boshlang‘ich qiymatni `0` qilish            | Hech qaysi element `0` dan kichik emas                | Boshlang‘ich qiymat sifatida birinchi elementni olish  |
| Ustun indeksini qatorlar sonidan olish: `range(len(jadval))`      | Ustunlar soni qatorlar soniga teng bo‘lmasligi mumkin | `range(len(jadval[0]))`                                |
| Katta ro‘yxatlarda `not in` bilan qidirish                        | Har safar butun ro‘yxat ko‘rib chiqiladi              | To‘plam ishlatish (keyingi mavzu)                      |
| Natijani asl ro‘yxat deb o‘ylash                                  | Generator va `+` yangi ro‘yxat yaratadi               | Natijani alohida nomga saqlash                         |

Birinchi xatoga misol:

```python
chastota = [0] * 5

chastota[5] += 1
```

Natija:

```text
IndexError: list index out of range
```

### 9.5. Mustaqil topshiriqlar

**1-topshiriq.** Haftalik harorat ro‘yxati berilgan: `[21, 24, 19, 23, 25, 20, 22]`. O‘rtacha haroratni, eng issiq kun tartib raqamini (1 dan boshlab) va o‘rtachadan issiq kunlar sonini toping. Natija: `22.0`, `5`, `3`.

**2-topshiriq.** `[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]` ro‘yxatidan juft va toq sonlarni ikkita alohida ro‘yxatga ajrating. Natija: `[2, 4, 6, 8, 10]` va `[1, 3, 5, 7, 9]`.

**3-topshiriq.** `[[1, 2, 3], [4, 5, 6]]` jadvalini transponirlang: qatorlar ustunga, ustunlar qatorga aylansin. Natija: `[[1, 4], [2, 5], [3, 6]]`. Maslahat: ikkita generatordan foydalaning.

**4-topshiriq.** Mahsulotlar `(nomi, narxi, soni)` ko‘rinishidagi kortejlar ro‘yxatida berilgan: `[("non", 4000, 3), ("sut", 12000, 2), ("tuxum", 15000, 1)]`. Umumiy summani va eng qimmat mahsulot nomini toping. Natija: `51000` va `tuxum`.

**5-topshiriq.** Pufakcha usulida saralashni yozing: qo‘shni ikki element solishtiriladi va noto‘g‘ri tartibda bo‘lsa, o‘rni almashtiriladi (`a[j], a[j + 1] = a[j + 1], a[j]`). Bu jarayon ro‘yxat tartiblanguncha takrorlanadi. `[5, 2, 9, 1]` uchun natija `[1, 2, 5, 9]` bo‘lishi kerak. Natijani `sorted()` bilan solishtiring. Saralash algoritmlari Ma’lumotlar tuzilmasi va algoritmlar kursida chuqurroq o‘rganiladi.

**6-topshiriq.** Mini-jurnal tuzing. Talabalar `(ism, [baholar])` ko‘rinishida berilgan: `[("Ali", [85, 90, 95]), ("Vali", [70, 65, 75]), ("Zara", [100, 90, 95])]`. Har bir talabaning o‘rtachasini chiqaring va eng yuqori o‘rtachali talabani toping. Natija: `Ali 90.0`, `Vali 70.0`, `Zara 95.0`, eng yaxshisi `Zara`. E’tibor bering: bu yerda kortej ichida ro‘yxat bor (6.5-bo‘lim).

### 9.6. Yakuniy nazorat savollari

1. Kesim asl ro‘yxatni o‘zgartiradimi? Nima uchun `for b in baholar: b = b + 5` ro‘yxatni o‘zgartirmaydi? (3-bob)
2. `sort()` va `sorted()`, `append()` va `extend()` orasidagi farqlarni tushuntiring. (4-bob)
3. `b = a`, `a.copy()` va `copy.deepcopy(a)` farqini xotira rasmi bilan tushuntiring. (5-bob)
4. Kortej o‘zgarmas bo‘lsa, nima uchun uning ichidagi ro‘yxatni o‘zgartirish mumkin? (6-bob)
5. Quyidagi vaziyatlar uchun ro‘yxat yoki kortejni tanlang va sababini yozing: sana, foydalanuvchi kiritgan sonlar, GPS koordinatasi, xarid savati. (7-bob)
6. Quyidagi kod nima chiqaradi?

    ```python
    a = [3, 1, 2]
    b = a
    c = a.copy()
    
    b.append(4)
    t = tuple(c)
    
    print(a)
    print(c)
    print(t)
    ```

### Bob bo‘yicha xulosa

Ushbu bobda ro‘yxat va kortej bo‘yicha avval o‘rganilgan bilimlar beshta to‘liq yechilgan masalada birlashtirildi: baholar tahlili, takrorlanuvchilarni olib tashlash, ballar chastotasi, baholar jadvali va talabalar ro‘yxati. Har bir masalada ma’lumotni ifodalash tuzilmasi tanlandi, mos vosita aniqlandi, kod yozildi va natija qo‘lda tekshirildi.

Qo‘llanma bo‘ylab uchta g‘oya qayta-qayta uchradi. Birinchisi — **xotira modeli**: ro‘yxat va kortej qiymatlarning o‘zini emas, ularga havolalarni saqlaydi va ko‘pchilik xatolar (nusxalash, ichma-ich ro‘yxat, `for b in baholar: b = ...`) shundan kelib chiqadi. Ikkinchisi — **o‘zgaruvchan va o‘zgarmas ob’ektlar**: ob’ektni o‘zgartirish (`append`) va nomni qayta bog‘lash (`b = b + [4]`) turli narsa. Uchinchisi — **joyida o‘zgartirish yoki yangi ob’ekt**: `sort()` va `sorted()`, `extend()` va `+` kabi juftliklarni farqlay olish kerak.

Qo‘llanma yakunida talaba ro‘yxat va kortejni yaratish, ularning elementlari bilan ishlash, metodlarni qo‘llash, ro‘yxatlarni to‘g‘ri nusxalash, ro‘yxat generatorlarini yozish hamda masalaga mos tuzilmani asosli tanlash bo‘yicha asosiy amaliy ko‘nikmalarga ega bo‘lishi kerak.
