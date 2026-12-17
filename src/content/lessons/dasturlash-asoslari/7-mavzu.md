---
title: "Ma’lumot tuzilmalari"
subtitle: "lug‘atlar (dictionary) va to‘plamlar (set)"
course: "dasturlash-asoslari"
kind: "mavzu"
number: 7
slug: "7-mavzu"
notionId: "402bf1d8-d31f-81b2-9c04-f4ef84a315a6"
updated: "2026-11-23T07:21:00.000Z"
---

### Mundarija

1. Nima uchun ro'yxat yetmaydi? — parallel ro'yxatlar muammosi, kortejlar ro'yxati, qiymat bo'yicha qidirishning sekinligi, kalitni indeks sifatida ishlatish, kalit va qiymat g'oyasi.
2. Lug'at xotirada qanday saqlanadi? — `hash()` va katak raqami, to'qnashuv, qidirish tezligi, xeshlanadigan kalitlar, xotira va tezlik almashinuvi.
3. Lug'atni yaratish va unga murojaat — `{}` va `dict()`, `d[kalit]`, `get()`, `in` va `len()`, noyob kalitlar, ichma-ich qiymatlar, kortej va lug'at yozuvi.
4. Lug'atni o'zgartirish va aylanib chiqish — qo'shish va yangilash, `del`, `pop()`, `popitem()`, `clear()`, `update()`, `keys()`, `values()`, `items()`, aylanish paytida o'zgartirish xavfi.
5. Lug'at bilan tipik masalalar — chastota lug'ati, guruhlash, ichma-ich lug'at, lug'atlar ro'yxati, `copy()` va `deepcopy()` bilan nusxalash.
6. To'plam (set) — hash jadvali sifatida to'plam, noyoblik, `set()` va `{}`, `add()`, `update()`, `remove()`, `discard()`, `pop()`.
7. To'plam amallari — birlashma, kesishma, ayirma, simmetrik ayirma, qism to'plam, mantiqiy amallar bilan bog'liqlik, operatorlar va metodlar, `isdisjoint()`.
8. Lug'at va to'plam generatorlari — yozilish tartibi, shart bilan generator, `if-else`, teskari lug'at, qachon oddiy sikl ma'qul.
9. To'rt tuzilmani taqqoslash: list, tuple, dict, set — ikki xotira oilasi, tanlash tartibi, tuzilmalarni bir-biriga o'tkazish va birga ishlatish.
10. Amaliy masalalar yechimi — masalani yechish tartibi, restoran buyurtmasi, ovoz berish, parolni tekshirish, kutubxona, matn tahlili va telefon kitobi dasturi.

---

## 1-bob. Nima uchun ro'yxat yetmaydi?

### Bobning maqsadi

Ushbu bobda ma'lumotni nomi yoki kodi bo'yicha topish kerak bo'lganda ro'yxat va kortej tug'diradigan qiyinchilik, indeks bo'yicha murojaat bilan qiymat bo'yicha qidirish tezligining farqi hamda kalit va qiymat tushunchalari o'rganiladi. Bob yakunida talaba nima uchun kalitni indeks sifatida ishlatib bo'lmasligini tushuntira olishi, kalit va qiymat tushunchalarini izohlay olishi hamda ularni saqlash uchun Python'da lug'at qo'llanilishini asoslay olishi kerak.

### 1.1. Telefon kitobi

Telefon kitobi yaratmoqchimiz: har bir kontaktning ismi va raqami bor, ism bo'yicha raqamni topish kerak. Ro'yxatlarni bilganimiz uchun eng birinchi yo'l: ismlarni bitta ro'yxatda, raqamlarni boshqasida saqlash. `i`-o'rindagi ism `i`-o'rindagi raqamga mos keladi.

```python
ismlar = ["Ali", "Vali", "Zara"]
raqamlar = ["901112233", "935556677", "977778899"]

i = ismlar.index("Vali")
print(raqamlar[i])
```

Natija:

```text
935556677
```

Kod ishlaydi: `index()` (4.4-bo'lim) ismning indeksini topdi, shu indeks bo'yicha raqamni oldik. Endi bitta kontaktni o'chiramiz:

```python
ismlar = ["Ali", "Vali", "Zara"]
raqamlar = ["901112233", "935556677", "977778899"]

ismlar.remove("Ali")

i = ismlar.index("Vali")
print(raqamlar[i])
```

Natija:

```text
901112233
```

Bu **Alining** raqami, bizga esa Valining raqami kerak edi. Nima bo'ldi? Faqat `ismlar` ro'yxatidan o'chirdik, `raqamlar` esa o'z holicha qoldi. Natijada Vali 0-indeksga o'tdi, raqamlar ro'yxatida esa 0-indeksda hali ham Alining raqami turibdi. Ikkala ro'yxat o'rtasidagi moslik buzildi.

Gap shundaki, ism va raqam o'rtasidagi bog'lanish **dasturda hech qayerda yozilmagan**. U faqat "bir xil indeksda turishi" kelishuviga tayanadi. Bu kelishuvni har bir qo'shish, o'chirish va tartiblashda qo'lda saqlash kerak, bitta xato esa jimgina noto'g'ri natija beradi.

### 1.2. Kortejlar ro'yxati bilan urinish

7.5-bo'limda ko'rganimizdek, bir-biriga tegishli qiymatlar bitta kortejga joylanadi. Har bir kontaktni `(ism, raqam)` kortejiga aylantiramiz:

```python
kontaktlar = [("Ali", "901112233"), ("Vali", "935556677"), ("Zara", "977778899")]

qidiruv = "Vali"
natija = "topilmadi"

for ism, raqam in kontaktlar:
    if ism == qidiruv:
        natija = raqam

print(natija)
```

Natija:

```text
935556677
```

Moslik muammosi yo'qoldi: ism va raqam bitta kortejda turibdi, birini o'chirsak, ikkinchisi ham o'chadi. Lekin yangi muammo ko'zga tashlanadi: raqamni topish uchun **barcha kontaktlarni birma-bir ko'rib chiqishga** to'g'ri kelmoqda. Buni sanab ko'ramiz:

```python
kontaktlar = [("Ali", "901112233"), ("Vali", "935556677"), ("Zara", "977778899")]

qidiruv = "Zara"
solishtirish = 0
natija = "topilmadi"

for ism, raqam in kontaktlar:
    solishtirish += 1
    if ism == qidiruv:
        natija = raqam

print(natija, solishtirish)
```

Natija:

```text
977778899 3
```

3 ta kontakt bo'lganda 3 ta solishtirish. Telefon kitobida 1 000 000 ta kontakt bo'lsa-chi?

### 1.3. Indeks tez, qidirish sekin

Buning sababini ro'yxatning xotirada tuzilishidan ko'ramiz. 2-bo'limda (list/tuple qo'llanmasi) indeks bo'yicha murojaat bitta formulaga asoslanishini ko'rgan edik:

```text
element manzili = boshlang'ich manzil + indeks × katak o'lchami
```

Indeksni bilsak, kerakli katak manzili darhol hisoblanadi. Ro'yxat qancha uzun bo'lishidan qat'i nazar, hisob miqdori o'zgarmaydi.

Lekin **qiymat** bo'yicha qidirishda indeks noma'lum. `"Vali"` qaysi katakda turganini hech qanday formula aytib bermaydi: ro'yxat kataklarini boshidan boshlab birma-bir ochib solishtirish kerak. Eng yomon holatda, ya'ni kerakli qiymat oxirida bo'lsa yoki umuman bo'lmasa, **barcha** kataklarni ko'rib chiqishga to'g'ri keladi.

| Elementlar soni | Indeks bo'yicha murojaat | Qiymat bo'yicha qidirish (eng yomon holat) |
| --------------- | ------------------------ | ------------------------------------------ |
| 3               | 1 ta hisob               | 3 ta solishtirish                          |
| 1 000           | 1 ta hisob               | 1 000 ta solishtirish                      |
| 1 000 000       | 1 ta hisob               | 1 000 000 ta solishtirish                  |

Kortej ham, ro'yxat ham xotirada bir xil tuzilgan, shuning uchun bu kamchilik ikkalasiga tegishli. `in` operatori, `index()` va `count()` ham kataklarni shu usulda ko'radi (4.4-bo'lim).

### 1.4. Kalitni indeks sifatida ishlatish

Indeks bo'yicha murojaat tez ishlaydi. Unda ismni (yoki boshqa nomni) indeks sifatida ishlatsak-chi? Birinchi qadam: nomni songa aylantirish mumkin bo'lgan holatni ko'ramiz.

Masalan, oy raqami bo'yicha oydagi kunlar sonini topish kerak. Oy raqami (1 dan 12 gacha) o'zi kichik son, uni to'g'ridan-to'g'ri indeks qilib olish mumkin:

```python
kunlar = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

print(kunlar[3])
print(kunlar[12])
```

Natija:

```text
31
31
```

0-katak ishlatilmaydi, chunki oylar 1 dan boshlanadi. Bu yechim ishlaydi: qidirish yo'q, bitta hisob bilan topiladi. Endi mahsulot kodi bo'yicha narxni topish kerak, kodlar 6 xonali sonlar (`100000` dan `999999` gacha). Kodni indeks qilib olamiz:

```python
narx = [0] * 1000000

narx[482915] = 12500
narx[107340] = 8900
narx[935021] = 4300

print(narx[107340])
print(len(narx))
```

Natija:

```text
8900
1000000
```

Topish tez, lekin uchta mahsulot uchun **million katak** yaratishga to'g'ri keldi. Har bir katak 8 bayt, ya'ni `1 000 000 × 8 = 8 000 000` bayt (taxminan 8 MB). Shundan 999 997 ta katak bo'sh turibdi. Kodlar 8 xonali bo'lsa, ro'yxat 100 million katakka (taxminan 800 MB) o'sardi.

Ism yoki `"A-17"` kabi harfli kod bilan esa bu usul umuman ishlamaydi, chunki indeks faqat butun son bo'la oladi:

```python
ismlar = ["Ali", "Vali", "Zara"]

print(ismlar["Vali"])
```

Natija:

```text
TypeError: list indices must be integers or slices, not str
```

Muammo ikki qismdan iborat:

1. Nomni indeksga **o'zi** aylantiradigan mexanizm kerak.
2. Bu indeks juda katta bo'lmasligi, ya'ni xotira bekor sarflanmasligi kerak.

### 1.5. Kalit va qiymat

Python shu ikki talabni qondiradigan tuzilmani beradi: **lug'at** (dictionary). Unda har bir qiymat o'zining **kaliti** bilan birga saqlanadi, kalit esa ism, kod, so'z yoki boshqa o'zgarmas qiymat bo'lishi mumkin. Telefon kitobi masalasini qayta yechamiz:

```python
kontaktlar = {"Ali": "901112233", "Vali": "935556677", "Zara": "977778899"}

print(kontaktlar["Vali"])
```

Natija:

```text
935556677
```

Ism va raqam bitta tuzilmada juftlik bo'lib turibdi: ikkita ro'yxatni moslashtirish ham, kataklarni birma-bir ko'rish ham kerak emas. Kalit ism bo'lgani uchun ro'yxatdan farqli, indeks butun son bo'lishi shart emas. Boshqa sohadan misol: davlat nomi bo'yicha poytaxtni topish.

```python
poytaxtlar = {"O'zbekiston": "Toshkent", "Qirg'iziston": "Bishkek", "Tojikiston": "Dushanbe"}

print(poytaxtlar["Qirg'iziston"])
```

Natija:

```text
Bishkek
```

Lug'at kalitni indeksga qanday aylantirishi va nima uchun bunda xotira bekor sarflanmasligi keyingi bobda tushuntiriladi. Hozircha muhimi shu: lug'atda qidirish ro'yxatdagi kabi kataklarni birma-bir ko'rib chiqishni talab qilmaydi.

### 1.6. Taqqoslash: ro'yxat, kortej va lug'at

Ro'yxat, kortej va lug'atning elementga murojaat usulini taqqoslaymiz:

| Mezon                   | Ro'yxat, kortej                     | Lug'at                                     |
| ----------------------- | ----------------------------------- | ------------------------------------------ |
| Elementni ko'rsatish    | Indeks (0, 1, 2, ...)               | Kalit (ism, kod, so'z va h.k.)             |
| Murojaat misoli         | `ismlar[1]`                         | `kontaktlar["Vali"]`                       |
| Qiymat nimani anglatadi | Tartib raqami bo'yicha o'rni        | Kalit bilan bog'langan ma'lumot            |
| Nom bo'yicha topish     | Barcha kataklarni birma-bir ko'rish | Kalit bo'yicha to'g'ridan-to'g'ri murojaat |
| Bog'langan ma'lumot     | Alohida ro'yxatlar yoki kortejlar   | Bitta juftlikda                            |

### 1.7. Tipik xatolar

| Xato                                                           | Sababi                                                                   | To'g'ri yo'li                                            |
| -------------------------------------------------------------- | ------------------------------------------------------------------------ | -------------------------------------------------------- |
| Bog'langan ma'lumotni ikkita parallel ro'yxatda saqlash        | Moslik faqat indeksga tayanadi, qo'shish va o'chirishda buzilishi mumkin | Juftlik sifatida saqlash: kortejlar ro'yxati yoki lug'at |
| Ro'yxatga nom bilan murojaat qilish: `ismlar["Vali"]`          | Ro'yxat indeksi faqat butun son bo'ladi, `TypeError` chiqadi             | `index("Vali")` yoki lug'at ishlatish                    |
| `index()` bilan ro'yxatda yo'q qiymatni izlash                 | Qiymat topilmasa, `ValueError` chiqadi                                   | Avval `in` bilan tekshirish yoki lug'at ishlatish        |
| Katta kodni ro'yxat indeksi sifatida ishlatish                 | Millionlab bo'sh katak yaratiladi, xotira bekor sarflanadi               | Kalit–qiymat tuzilmasi (lug'at)                          |
| Qidirish tezligini ro'yxat uzunligiga bog'liq emas deb o'ylash | Qiymat bo'yicha qidirish kataklarni birma-bir ko'radi                    | Ko'p qidiruv kerak bo'lsa, lug'at ishlatish              |

`index()` xatosiga misol:

```python
ismlar = ["Ali", "Vali", "Zara"]

print(ismlar.index("Sardor"))
```

Natija:

```text
ValueError: 'Sardor' is not in list
```

### Bob bo'yicha xulosa

Bog'langan ma'lumotni (masalan, ism va telefon raqamini) ikkita parallel ro'yxatda saqlash moslikni faqat indeksga bog'laydi: bu moslik dasturda yozilmagan va bitta elementni o'chirish yoki qo'shish bilan osongina buziladi. Kortejlar ro'yxati bu muammoni hal qiladi, lekin qiymat bo'yicha qidirish baribir kataklarni birma-bir ko'rib chiqadi: n ta element bo'lsa, eng yomon holatda n ta solishtirish bajariladi.

Indeks bo'yicha murojaat tez, chunki indeks bitta formula bilan xotira manziliga aylanadi, qiymat bo'yicha qidirish uchun esa bunday formula yo'q. Kalitni indeks sifatida ishlatish faqat kalit kichik butun son bo'lganda qulay: katta kodlarda xotira bekor sarflanadi, ism va harfli kodlar esa indeks bo'la olmaydi. Shuning uchun har bir qiymatni o'z kaliti bilan juftlikda saqlaydigan lug'at kerak bo'ladi.

### Nazorat savollari

1. Bog'langan ma'lumotni (ism va raqam) ikkita parallel ro'yxatda saqlash qanday xatolarga olib kelishi mumkin?
2. Nima uchun ro'yxatda qiymat bo'yicha qidirish indeks bo'yicha murojaatdan sekin? 1 000 000 elementli ro'yxatda eng yomon holatda nechta solishtirish kerak?
3. Kalitni ro'yxat indeksi sifatida ishlatish qachon qulay va qachon xotirani bekor sarflaydi? Misol keltiring.
4. Kalit, qiymat va lug'at tushunchalarini o'z so'zlaringiz bilan ta'riflang.
5. Nima uchun ro'yxatga ism bilan murojaat qilib bo'lmaydi (`ismlar["Vali"]`)?

### Amaliy topshiriqlar

**1-topshiriq.** Uchta davlat va ularning poytaxtlarini ikkita parallel ro'yxatda saqlang. `index()` yordamida istalgan davlatning poytaxtini toping.

**2-topshiriq.** 1-topshiriqdagi ro'yxatlardan faqat davlatlar ro'yxatidan bitta davlatni `remove()` bilan o'chiring va qolgan davlatning poytaxti noto'g'ri chiqishini kuzating. Sababini yozing.

**3-topshiriq.** Kutubxonada 50 000 ta kitob bor, har bir kitob `(kod, nomi)` kortejida ro'yxatda saqlangan. Eng yomon holatda kod bo'yicha kitobni topish uchun nechta solishtirish kerak bo'ladi? Javobingizni asoslang.

**4-topshiriq.** Avtomobil raqami 7 belgidan iborat satr (masalan, `"01A123BC"`). Bu raqamni ro'yxat indeksi sifatida ishlatish mumkinmi? Sababini tushuntiring.

**5-topshiriq.** 6 xonali mahsulot kodlari uchun `[0] * 1000000` ro'yxati qancha xotira egallaydi (har bir katak 8 bayt)? Agar do'konda 20 000 ta mahsulot bo'lsa, shu kataklarning necha foizi band bo'ladi?

**6-topshiriq.** 1.5-bo'limdagi lug'atni o'zingiz yozib ishlating: `kontaktlar["Vali"]` raqamni qaytaradi. So'ng lug'atda yo'q ismni so'rab ko'ring (`kontaktlar["Sardor"]`) va chiqqan xato nomini yozib oling.

## 2-bob. Lug'at xotirada qanday saqlanadi?

### Bobning maqsadi

Ushbu bobda lug'atning xotirada saqlanishi: hash funksiya, hash jadvali, to'qnashuv va qidirish tezligining sababi, shuningdek kalit bo'la oladigan turlar o'rganiladi. Bob yakunida talaba lug'at kalitni xotiradagi katakka qanday aylantirishini tushuntira olishi, to'qnashuv nima ekanini izohlay olishi hamda nima uchun ro'yxat kalit bo'la olmasligini asoslay olishi kerak.

### 2.1. Kalitni indeksga aylantirish

1-bobda ikki muammoga duch keldik: nomni indeks sifatida ishlatib bo'lmaydi, katta sonni indeks qilsak, xotira bekor sarflanadi. Ikkalasini hal qilish uchun **kalitdan kichik indeks** hisoblab beradigan qoida kerak.

Buni kutubxona kartotekasi misolida tasavvur qilamiz. Kutubxonada 1 000 000 ta kitob kartochkasi bor. Ularni bitta uzun qatorga terib qo'ysak, kerakli kartochkani topish uchun hammasini ko'rib chiqishga to'g'ri keladi. Aksincha, 30 ta javon qilib, kitob kodidan oddiy qoida bilan javon raqamini hisoblasak (masalan, "kodni 30 ga bo'lgandagi qoldiq"), har bir kartochka o'zining javoniga tushadi. Qidirishda ham shu qoida bilan avval javon raqamini hisoblaymiz va faqat o'sha javonni ko'ramiz.

Lug'at ham xuddi shunday ishlaydi: kalitdan butun son hisoblanadi, bu son jadval katagining raqamiga aylantiriladi.

### 2.2. Hash funksiya: kalitdan son hisoblash

Python'da har bir o'zgarmas ob'ektdan butun son hisoblab beradigan `hash()` funksiyasi bor. Bu son **hash qiymati** deyiladi.

```python
print(hash(10), hash(25), hash(100))
print(hash("Vali") == hash("Vali"))
print(type(hash("Vali")))
```

Natija:

```text
10 25 100
True
<class 'int'>
```

Butun sonning hash qiymati o'zining qiymatiga teng. Satrdan esa katta butun son hisoblanadi. Muhimi, hash funksiyaning ikkita xususiyati:

1. **Bir xil kalit har doim bir xil son beradi.** Aks holda qiymatni keyin qayta topib bo'lmasdi.
2. **Son kalitning o'ziga bog'liq, joylashuviga emas.** Shuning uchun kalitni qidirishda ro'yxatni ko'rib chiqish shart emas.
> Satrlarning hash qiymati Python har ishga tushganda boshqacha bo'lishi mumkin. Shuning uchun biz satr hash qiymatlarining o'zini emas, faqat ularning tengligini ko'rsatdik.

Hash qiymati juda katta bo'lishi mumkin, jadval esa kichik. Uni jadval uzunligiga bo'lib, **qoldiqni** olamiz. Qoldiq har doim `0` dan `jadval uzunligi - 1` gacha bo'ladi, ya'ni jadval katagining to'g'ri indeksi:

```text
katak = hash(kalit) % jadval_uzunligi
```

2.2-bo'limdagi (list/tuple qo'llanmasi) indeks formulasi "indeks bo'yicha manzilni topadi" degan edi. Bu formula esa teskari ish qiladi: kalit bo'yicha **indeksni** topadi.

### 2.3. O'yinchoq hash jadvali

Bu g'oyani 1.4-bo'limdagi mahsulot kodlari misolida sinab ko'ramiz. U yerda 3 ta mahsulot uchun million katakli ro'yxat yaratishga to'g'ri kelgan edi. Endi uzunligi **8** bo'lgan jadval yaratamiz va har bir mahsulotni `hash(kod) % 8` katagiga joylaymiz. Katakda kod bilan narx birga, kortej ko'rinishida saqlanadi:

```python
jadval = [None] * 8

for kod, narx in [(482915, 12500), (107340, 8900), (935021, 4300)]:
    katak = hash(kod) % len(jadval)
    jadval[katak] = (kod, narx)

print(jadval)
```

Natija:

```text
[None, None, None, (482915, 12500), (107340, 8900), (935021, 4300), None, None]
```

Kodlar quyidagi kataklarga tushdi:

| Kalit (kod) | `hash(kod)` | `hash(kod) % 8` | Katak   |
| ----------- | ----------- | --------------- | ------- |
| 482915      | 482915      | 3               | 3-katak |
| 107340      | 107340      | 4               | 4-katak |
| 935021      | 935021      | 5               | 5-katak |

Endi narxni qidiramiz. Qidirish ro'yxatni ko'rib chiqmaydi: avval kalitdan katak raqami hisoblanadi, so'ng to'g'ridan-to'g'ri o'sha katakka murojaat qilinadi.

```python
jadval = [None] * 8

for kod, narx in [(482915, 12500), (107340, 8900), (935021, 4300)]:
    katak = hash(kod) % len(jadval)
    jadval[katak] = (kod, narx)

kod = 107340
katak = hash(kod) % len(jadval)

print(jadval[katak][1])
```

Natija:

```text
8900
```

Yutuq: million katak o'rniga 8 ta katak yetdi, qidirish esa hamon bitta hisob bilan bajariladi. Uchta mahsulot uchun jadvalda 5 ta bo'sh katak qoldi, ya'ni 1.4-bo'limdagi isrofgarchilik yo'qoldi.

### 2.4. To'qnashuv: ikki kalit bitta katakka tushsa

Jadval kichik, kalitlar esa ko'p, shuning uchun ikki xil kalit bitta katakka tushishi tabiiy. Bunday holat **to'qnashuv** (collision) deyiladi. Masalan, yangi mahsulot kodi `100003` ning katagini hisoblaymiz:

```python
print(hash(100003) % 8)
```

Natija:

```text
3
```

3-katak 482915 kodli mahsulot bilan band. Eng sodda yechim: band katak topilsa, **keyingi bo'sh katakni** izlash.

```python
jadval = [None] * 8

for kod, narx in [(482915, 12500), (107340, 8900), (935021, 4300)]:
    katak = hash(kod) % len(jadval)
    jadval[katak] = (kod, narx)

kod = 100003
katak = hash(kod) % len(jadval)

while jadval[katak] is not None:
    katak = (katak + 1) % len(jadval)

jadval[katak] = (kod, 7000)

print(katak)
print(jadval)
```

Natija:

```text
6
[None, None, None, (482915, 12500), (107340, 8900), (935021, 4300), (100003, 7000), None]
```

`100003` 3-katakka tushishi kerak edi, lekin 3, 4 va 5-kataklar band bo'lgani uchun u 6-katakka joylashdi. `% len(jadval)` jadval oxiriga yetganda yana boshiga qaytishni ta'minlaydi.

Qidirishda ham shu qoida bilan yuramiz. Avval hisoblangan katakni ko'ramiz. Agar u yerdagi kalit izlangan kalit bo'lmasa, keyingi katakka o'tamiz:

```python
jadval = [None, None, None, (482915, 12500), (107340, 8900), (935021, 4300), (100003, 7000), None]

kod = 100003
katak = hash(kod) % len(jadval)

while jadval[katak][0] != kod:
    katak = (katak + 1) % len(jadval)

print(jadval[katak][1])
```

Natija:

```text
7000
```

Bu yerda qiymat topilguncha 4 ta katak ko'rildi (3, 4, 5, 6). Shuning uchun katakda qiymatning o'zi emas, **kalit ham** saqlanadi: aks holda katakda turgan narx aynan bizning mahsulotimiznikimi yoki to'qnashgan boshqasinikimi, bilib bo'lmasdi.

### 2.5. Lug'atning tez ishlash sababi

Yuqoridagi model soddalashtirilgan: Python'da jadval tuzilishi va to'qnashuvlarni hal qilish usuli murakkabroq. Lekin asosiy g'oya o'zgarmaydi:

1. Kalitdan `hash()` bilan son hisoblanadi.
2. Son jadval uzunligiga bo'linib, katak raqami topiladi.
3. To'qnashuv bo'lsa, boshqa katakka o'tiladi, kalitlar solishtiriladi.

To'qnashuvlar kam bo'lishi uchun jadval to'lib qolmasligi kerak. Shuning uchun Python jadvalni taxminan uchdan ikki qismi to'lganda **kattaroq jadvalga ko'chiradi**. Katak ko'p bo'lsa, to'qnashuv kam bo'ladi va o'rtacha holatda kerakli kalit bir-ikki qadamda topiladi, lug'atda nechta element bo'lishidan qat'i nazar.

| Mezon                     | Ro'yxat                      | Lug'at                                             |
| ------------------------- | ---------------------------- | -------------------------------------------------- |
| Katak raqamini kim beradi | Dasturchi (indeks)           | `hash(kalit) % jadval_uzunligi`                    |
| Katakda nima saqlanadi    | Qiymatga havola              | Kalit va qiymatga havolalar                        |
| Bo'sh kataklar            | Yo'q                         | Bor (jadval to'lib qolmasligi uchun)               |
| Qiymat bo'yicha qidirish  | Kataklarni birma-bir ko'rish | Kalit bo'yicha to'g'ridan-to'g'ri katakka murojaat |
| Xotira                    | Kamroq                       | Ko'proq (tezlik evaziga)                           |

Lug'at ro'yxatdan ko'proq xotira egallashini tekshirish mumkin:

```python
import sys

l = [1, 2, 3]
d = {1: "a", 2: "b", 3: "c"}

print(sys.getsizeof(d) > sys.getsizeof(l))
```

Natija:

```text
True
```

Demak, lug'at **xotirani tezlikka almashtiradi**: ko'proq joy egallaydi, lekin qidirish deyarli ro'yxat uzunligiga bog'liq emas.

### 2.6. Lug'at kaliti bo'la oladigan qiymatlar

Hash funksiyaning birinchi xususiyatiga qaytamiz: bir xil kalit har doim bir xil son berishi kerak. Endi kalit o'zgaruvchan bo'lsa nima bo'lishini tasavvur qiling. Faraz qilaylik, kalit `[1, 2]` ro'yxati va u hash qiymatiga ko'ra 5-katakka joylashdi. Keyin ro'yxatni `[1, 2, 3]` ga o'zgartirsak, uning hash qiymati ham o'zgaradi. Endi qidirsak, boshqa katakka murojaat qilinadi va o'sha qiymat "yo'qolib" qoladi.

Shuning uchun Python o'zgaruvchan ob'ektlardan hash hisoblashni taqiqlaydi:

```python
print(hash((1, 2)) == hash((1, 2)))
print(hash([1, 2]))
```

Natija:

```text
True
TypeError: unhashable type: 'list'
```

Ikki shart: kalit **o'zgarmas** bo'lishi (hash qiymati hech qachon o'zgarmasligi uchun) va **teng** ob'ektlar bir xil hash qiymatiga ega bo'lishi kerak. Ikkinchi shart ham tekshiriladi: `1` va `1.0` o'zaro teng, shuning uchun hash qiymatlari ham teng.

```python
print(1 == 1.0)
print(hash(1) == hash(1.0))
```

Natija:

```text
True
True
```

Kalit sifatida ishlatiladigan va ishlatilmaydigan turlar:

| Tur                         | Misol                | Kalit bo'la oladimi?                              |
| --------------------------- | -------------------- | ------------------------------------------------- |
| `int`, `float`, `bool`      | `42`, `3.14`, `True` | Ha                                                |
| `str`                       | `"Vali"`             | Ha                                                |
| `None`                      | `None`               | Ha                                                |
| `tuple`                     | `(41.3, 69.2)`       | Ha, agar ichidagi elementlar ham o'zgarmas bo'lsa |
| `tuple`, ichida ro'yxat bor | `([1], 2)`           | Yo'q                                              |
| `list`                      | `[1, 2]`             | Yo'q                                              |
| Lug'at va to'plam           | `{...}`              | Yo'q                                              |

Kortejning ichida ro'yxat bo'lsa, u ham kalit bo'la olmaydi (6.6-bo'limda kortej o'zgarmas, lekin ichidagi ro'yxat o'zgaruvchan ekanini ko'rgan edik):

```python
print(hash(([1], 2)))
```

Natija:

```text
TypeError: unhashable type: 'list'
```

Bu cheklov faqat **kalitlarga** tegishli. Lug'atning qiymatlari istalgan tur bo'lishi mumkin, jumladan ro'yxat.

### 2.7. Lug'atdagi tartib

Hash jadvalida kataklar kalit hash qiymatiga qarab taqsimlanadi, shuning uchun jadvalning o'zi tartibni saqlamaydi. Python 3.7 versiyasidan boshlab esa lug'at **juftliklarning qo'shilish tartibini** alohida eslab qoladi:

```python
print({"z": 1, "a": 2, "m": 3})
```

Natija:

```text
{'z': 1, 'a': 2, 'm': 3}
```

Bu tartib faqat chiqarish va sikl uchun saqlanadi. Lug'atda ro'yxatdagidek `d[0]` ko'rinishidagi **indeks yo'q**: `0` ham boshqa kalit kabi qaraladi.

### 2.8. Tipik xatolar

| Xato                                                                       | Sababi                                                                              | To'g'ri yo'li                                            |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Ro'yxatni kalit qilish: `{[1, 2]: "a"}`                                    | Ro'yxat o'zgaruvchan, `TypeError` chiqadi                                           | Kortej ishlatish: `{(1, 2): "a"}`                        |
| Ichida ro'yxat bor kortejni kalit qilish                                   | Kortej ichidagi ro'yxat hash hisoblanishiga to'sqinlik qiladi                       | Ichida faqat o'zgarmas elementlar saqlash                |
| Lug'atga indeks bo'yicha murojaat qilish: `d[0]`                           | Lug'atda indeks yo'q, `0` oddiy kalit deb qaraladi, `KeyError` chiqadi              | Kalit bo'yicha murojaat qilish                           |
| `1`, `1.0` va `True` ni turli kalit deb o'ylash                            | Ular teng va hash qiymatlari ham teng, lug'at ularni bitta kalit deb hisoblaydi     | Kalit uchun bitta turdan foydalanish                     |
| `float` kalit ishlatish                                                    | Haqiqiy sonlarni hisoblashda aniqlik xatosi bo'ladi: `0.1 + 0.2` va `0.3` teng emas | Kalit sifatida butun son yoki satr ishlatish             |
| Satr hash qiymatini fayl yoki ma'lumotlar bazasida doimiy sifatida saqlash | Satrlarning hash qiymati har ishga tushirishda boshqacha bo'lishi mumkin            | Hash qiymatini faqat dastur ishlayotgan vaqtda ishlatish |

Lug'atga indeks bo'yicha murojaat qilish xatosi:

```python
d = {"a": 1}

print(d[0])
```

Natija:

```text
KeyError: 0
```

Bir xil kalitlar xatosi:

```python
d = {1: "bir", True: "rost"}

print(d)
```

Natija:

```text
{1: 'rost'}
```

`1` va `True` bitta kalit deb hisoblandi, shuning uchun ikkinchi juftlik birinchisining qiymatini almashtirdi.

`float` kalit xatosi:

```python
d = {0.3: "x"}

print(0.1 + 0.2 in d)
print(0.1 + 0.2)
```

Natija:

```text
False
0.30000000000000004
```

### Bob bo'yicha xulosa

Lug'at kalitdan `hash()` bilan butun son hisoblaydi, uni jadval uzunligiga bo'lib katak raqamini topadi va qiymatni shu katakka joylaydi. Qidirishda ham xuddi shu hisob bajariladi, shuning uchun kataklarni birma-bir ko'rish shart emas: million elementli lug'atda ham o'rtacha holatda bir-ikki qadam yetadi.

Ikki kalit bitta katakka tushsa (to'qnashuv), boshqa katakka o'tiladi, shuning uchun katakda qiymat bilan birga kalit ham saqlanadi. Kalit o'zgarmas (xeshlanadigan) bo'lishi shart: son, satr va kortej mumkin, ro'yxat mumkin emas. Lug'at ro'yxatdan ko'proq xotira egallaydi, ya'ni xotirani tezlikka almashtiradi. U juftliklarning qo'shilish tartibini eslab qoladi, lekin ro'yxatdagidek indeksga ega emas.

### Nazorat savollari

1. `hash()` nima va u qanday ikki xususiyatga ega bo'lishi kerak?
2. Kalitdan katak raqami qanday hisoblanadi? Formulani yozib, izohlang.
3. To'qnashuv nima? U qanday hal qilinadi va nima uchun katakda kalit ham saqlanadi?
4. Nima uchun lug'atda qidirish tezligi elementlar soniga deyarli bog'liq emas?
5. Nima uchun ro'yxat lug'at kaliti bo'la olmaydi, kortej esa bo'la oladi? Ichida ro'yxat bor kortej-chi?
6. Lug'at nima uchun ro'yxatdan ko'proq xotira egallaydi? Python jadvalni nima uchun kattalashtiradi?

### Amaliy topshiriqlar

**1-topshiriq.** `15`, `22` va `31` sonlarining hash qiymatini toping va ularni `8` kataklik jadvalga joylash uchun katak raqamlarini hisoblang. Qaysi ikkitasi to'qnashadi? Natija: `7`, `6`, `7`.

**2-topshiriq.** `5`, `"salom"`, `(1, 2)`, `[1, 2]`, `3.14`, `True`, `None` qiymatlarining har biridan `hash()` hisoblang. Qaysi biri xato beradi va nima uchun?

**3-topshiriq.** Mehmonxonada 8 kataklik jadval bor. Xona raqamlari: `101`, `205`, `311`, `411`, mehmonlar: `"Ali"`, `"Vali"`, `"Zara"`, `"Sardor"`. Har bir xonani `hash(xona) % 8` katagiga, to'qnashuv bo'lsa keyingi bo'sh katakka joylang. Qaysi xonalar to'qnashdi? Jadvalning oxirgi ko'rinishini yozing.

**4-topshiriq.** 3-topshiriqdagi jadvaldan `205` xonadagi mehmonni toping. Qidirish nechta katakni ko'rib chiqdi?

**5-topshiriq.** Nima uchun hash jadvali to'lib borgan sari sekinlashadi? Python nima uchun jadvalni taxminan uchdan ikki qismi to'lganda kattalashtiradi?

**6-topshiriq.** 2.4-bo'limdagi o'yinchoq jadvaldan qiymatni o'chirish uchun uning katagini `None` qilsak, qidirish qanday buzilishi mumkin? `100003` qidiruvi misolida tushuntiring.

## 3-bob. Lug'atni yaratish va unga murojaat

### Bobning maqsadi

Ushbu bobda lug'atni yaratish usullari, qiymatni kalit bo'yicha olish (`[]` va `get()`), kalit borligini `in` bilan tekshirish hamda kalit va qiymat turlari o'rganiladi. Bob yakunida talaba lug'atni turli usullar bilan yarata olishi, kalit yo'q bo'lganda dastur o'zini qanday tutishini tushuntira olishi va lug'at yozuvi kortej yozuvidan qaysi jihatlari bilan qulayroq ekanini asoslay olishi kerak.

### 3.1. Bitta foydalanuvchi ma'lumotini saqlash

Dasturda foydalanuvchining ismi, yoshi, shahri va faolligi (hisobi yoqilganmi) saqlanishi kerak. 7.5-bo'limda (list/tuple qo'llanmasi) bunday yozuv uchun kortej tavsiya etilgan edi:

```python
profil = ("Ali", 19, "Toshkent", True)

print(profil[2])
```

Natija:

```text
Toshkent
```

Kod ishlaydi, lekin `profil[2]` nimani anglatishini kodning o'ziga qarab bilib bo'lmaydi. 2-indeksda shahar turganini **eslab qolish** kerak. Maydonlar soni o'nlab bo'lsa, bu qiyinlashadi, tartib esa biror joyda o'zgarsa, kod jimgina noto'g'ri ishlaydi.

Har bir maydonga **nom** bersak-chi? Aynan shu ish uchun lug'at kerak:

```python
profil = {"ism": "Ali", "yosh": 19, "shahar": "Toshkent", "faol": True}

print(profil["shahar"])
print(profil)
```

Natija:

```text
Toshkent
{'ism': 'Ali', 'yosh': 19, 'shahar': 'Toshkent', 'faol': True}
```

`profil["shahar"]` kodning o'zi qaysi ma'lumot olinayotganini aytib turibdi. Qiymat esa tartibga emas, kalitga bog'langan.

Xotira nuqtai nazaridan `profil["shahar"]` 2-bobdagi jarayonni bajaradi: `"shahar"` kalitidan `hash()` hisoblanadi, jadval katagi topiladi, katakdagi kalit tekshiriladi va unga bog'langan qiymat qaytariladi. Qidirish uchun boshqa kalitlarni ko'rib chiqish shart emas.

### 3.2. Lug'atni yaratish usullari

**1. Figurali qavs bilan.** Juftliklar `kalit: qiymat` ko'rinishida, vergul bilan ajratib yoziladi. Bo'sh lug'at `{}` bilan yaratiladi.

**2.** **`dict()`** **funksiyasi bilan.** Uni ikki xil shaklda ishlatish mumkin: kalit-argumentlar bilan yoki juftliklar (kortejlar) ro'yxati bilan.

```python
a = {"ism": "Ali", "yosh": 19}
b = dict(ism="Ali", yosh=19)
c = dict([("ism", "Ali"), ("yosh", 19)])
d = {}

print(a)
print(a == b, b == c)
print(d)
print(type(d))
```

Natija:

```text
{'ism': 'Ali', 'yosh': 19}
True True
{}
<class 'dict'>
```

Uch usul ham bir xil lug'at yaratdi (`==` ularni teng deb topdi).

| Usul                           | Misol                                  | Izoh                                                                        |
| ------------------------------ | -------------------------------------- | --------------------------------------------------------------------------- |
| Figurali qavs                  | `{"ism": "Ali", "yosh": 19}`           | Eng ko'p ishlatiladi, kalit har qanday xeshlanadigan qiymat bo'lishi mumkin |
| `dict()` kalit-argument bilan  | `dict(ism="Ali", yosh=19)`             | Kalitlar tirnoqsiz yoziladi va har doim satr bo'ladi                        |
| `dict()` kortejlar ro'yxatidan | `dict([("ism", "Ali"), ("yosh", 19)])` | Har bir kortej `(kalit, qiymat)` juftligi bo'lishi kerak                    |
| Bo'sh lug'at                   | `{}` yoki `dict()`                     | Keyin to'ldirish uchun                                                      |

### 3.3. Kalit bo'yicha qiymatni olish

Qiymatni kvadrat qavs ichida kalitni yozib olish mumkin. Lekin bu usul kalit yo'q bo'lsa, xato beradi:

```python
profil = {"ism": "Ali", "yosh": 19, "shahar": "Toshkent"}

print(profil["telefon"])
```

Natija:

```text
KeyError: 'telefon'
```

Kalit mavjud bo'lmasa, dastur to'xtamasligi kerak bo'lgan holatlar ko'p. Buning uchun `get()` metodi bor. U kalit topilmasa, xato bermaydi, `None` yoki siz bergan **standart qiymatni** qaytaradi. Kalit borligini esa `in` operatori bilan tekshirish mumkin:

```python
profil = {"ism": "Ali", "yosh": 19, "shahar": "Toshkent"}

print(profil["ism"])
print(profil.get("shahar"))
print(profil.get("telefon"))
print(profil.get("telefon", "kiritilmagan"))
print("yosh" in profil)
print("telefon" in profil)
print(len(profil))
```

Natija:

```text
Ali
Toshkent
None
kiritilmagan
True
False
3
```

| Amal                     | Kalit bor bo'lsa   | Kalit yo'q bo'lsa          |
| ------------------------ | ------------------ | -------------------------- |
| `d[kalit]`               | Qiymatni qaytaradi | `KeyError` xatosini beradi |
| `d.get(kalit)`           | Qiymatni qaytaradi | `None` qaytaradi           |
| `d.get(kalit, standart)` | Qiymatni qaytaradi | `standart` ni qaytaradi    |
| `kalit in d`             | `True`             | `False`                    |

`in` operatori ro'yxatda kataklarni birma-bir ko'rib chiqardi (1.3-bo'lim). Lug'atda esa u ham `hash()` bilan to'g'ridan-to'g'ri katakka murojaat qiladi, shuning uchun lug'at qanchalik katta bo'lmasin, tez ishlaydi. `len(d)` esa juftliklar sonini qaytaradi.

Muhim: `in` faqat **kalitlar** orasidan qidiradi, qiymatlar orasidan emas. Qiymat bo'yicha qidirish keyingi bobda ko'riladi.

### 3.4. Kalitlar noyob bo'lishi kerak

Bir lug'atda bir xil kalit ikki marta bo'lmaydi. Agar uni takror yozsak, oxirgi qiymat avvalgisini **almashtiradi**:

```python
print({"a": 1, "b": 2, "a": 3})
```

Natija:

```text
{'a': 3, 'b': 2}
```

Bu 2-bobdagi qoidadan kelib chiqadi: bir xil kalit har doim bir xil katakka tushadi va u yerda faqat bitta qiymat turadi. Qiymatlar esa takrorlanishi mumkin: `{"a": 1, "b": 1}` to'g'ri.

### 3.5. Kalit va qiymat turlari

2-bobda kalit xeshlanadigan bo'lishi kerakligini ko'rdik. Amalda eng ko'p uchraydigan kalit turlari: satr, butun son va kortej.

**Butun son kalit.** Oy raqami bo'yicha oy nomini topish masalasiga qaytamiz (1.4-bo'lim). U yerda 0-katak bo'sh turgan edi, lug'atda esa faqat kerakli kalitlar saqlanadi:

```python
oylar = {1: "Yanvar", 2: "Fevral", 3: "Mart"}

print(oylar[3])
```

Natija:

```text
Mart
```

**Kortej kalit.** O'yin xaritasida har bir katakning koordinatasi `(x, y)` bitta kalit bo'lishi mumkin:

```python
xarita = {(0, 0): "boshlanish", (2, 3): "xazina", (1, 1): "qoya"}

print(xarita[(2, 3)])
print(xarita[2, 3])
print(xarita.get((5, 5), "bo'sh"))
```

Natija:

```text
xazina
xazina
bo'sh
```

`xarita[2, 3]` ham ishlaydi: 6.3-bo'limda ko'rganimizdek, vergul bilan yozilgan qiymatlar o'zi kortej bo'ladi.

**Qiymat turlari.** Kalitdan farqli, qiymat istalgan tur bo'lishi mumkin: son, satr, ro'yxat, kortej, hatto boshqa lug'at. Ro'yxat yoki lug'atga ichma-ich murojaat qilishda kvadrat qavslar ketma-ket yoziladi (list/tuple qo'llanmasining 5.4-bo'limidagi kabi):

```python
profil = {
    "ism": "Ali",
    "qiziqishlar": ["shaxmat", "suzish"],
    "manzil": {"shahar": "Toshkent", "ko'cha": "Navoiy"},
}

print(profil["qiziqishlar"][0])
print(profil["manzil"]["shahar"])
```

Natija:

```text
shaxmat
Toshkent
```

`profil["qiziqishlar"]` ro'yxatni qaytaradi, `[0]` esa shu ro'yxatning birinchi elementini oladi. Xuddi shunday `profil["manzil"]` ichki lug'atni qaytaradi, `["shahar"]` undan qiymat oladi.

Uzun lug'atni bir necha qatorga yozish mumkin. Bu o'qishni osonlashtiradi, Python esa qatorlar orasidagi bo'shliqlarni e'tiborsiz qoldiradi.

### 3.6. Taqqoslash: kortej va lug'at yozuvi

Bitta yozuvni kortejda va lug'atda saqlashni taqqoslaymiz:

| Mezon                 | Kortej yozuvi                       | Lug'at yozuvi                        |
| --------------------- | ----------------------------------- | ------------------------------------ |
| Maydonni ko'rsatish   | O'rni bilan: `profil[2]`            | Nomi bilan: `profil["shahar"]`       |
| Kodning o'qilishi     | Maydon ma'nosini eslab qolish kerak | Kodning o'zi ma'noni aytib turadi    |
| Tartib o'zgarsa       | Kod jimgina noto'g'ri ishlaydi      | Ta'sir qilmaydi                      |
| O'zgaruvchanlik       | O'zgarmas                           | O'zgaruvchan                         |
| Yo'q maydonni so'rash | `IndexError`                        | `KeyError` yoki `get()` bilan `None` |
| Xotira                | Kamroq                              | Ko'proq (2.5-bo'lim)                 |

Qisqa qoida: maydonlar **nomi bilan** ataladigan yozuv uchun lug'at, **o'rni** ma'no beradigan va o'zgarmasligi kerak bo'lgan kichik qiymatlar to'plami uchun (koordinata, sana) kortej qulay.

### 3.7. Tipik xatolar

| Xato                                                           | Sababi                                                  | To'g'ri yo'li                                           |
| -------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| `d["telefon"]` bilan yo'q kalitga murojaat                     | `KeyError` chiqadi va dastur to'xtaydi                  | `d.get("telefon")` yoki avval `in` bilan tekshirish     |
| Kalitni tirnoqsiz yozish: `{ism: "Ali"}`                       | `ism` o'zgaruvchi deb qaraladi, `NameError` chiqadi     | Satr kalitni tirnoq ichida yozish: `{"ism": "Ali"}`     |
| `in` qiymat bo'yicha ham qidiradi deb o'ylash                  | `in` faqat kalitlarni tekshiradi                        | Qiymat bo'yicha qidirish uchun `values()` (keyingi bob) |
| `get()` natijasi `None` bo'lishi mumkinligini unutish          | `None` ustida amal bajarilsa, `TypeError` chiqadi       | Standart qiymat berish yoki natijani tekshirish         |
| Bir xil kalitni ikki marta yozish                              | Oxirgisi avvalgisini jimgina almashtiradi               | Kalitlarning noyobligini tekshirish                     |
| `dict()` ga noto'g'ri shakldagi ro'yxat berish: `dict([1, 2])` | Har bir element `(kalit, qiymat)` kortej bo'lishi kerak | `dict([(1, 2)])`                                        |

Kalitni tirnoqsiz yozish xatosi:

```python
d = {ism: "Ali"}
```

Natija:

```text
NameError: name 'ism' is not defined
```

`in` faqat kalitni tekshirishi:

```python
profil = {"ism": "Ali"}

print("ism" in profil)
print("Ali" in profil)
```

Natija:

```text
True
False
```

`get()` va `None` bilan bog'liq xato:

```python
profil = {"ism": "Ali"}

telefon = profil.get("telefon")

print(len(telefon))
```

Natija:

```text
TypeError: object of type 'NoneType' has no len()
```

### Bob bo'yicha xulosa

Lug'at `{kalit: qiymat}` ko'rinishida yoki `dict()` bilan yaratiladi, bo'sh lug'at esa `{}` bilan. Qiymat kalit bo'yicha olinadi: `d[kalit]` kalit yo'q bo'lsa `KeyError` beradi, `d.get(kalit)` esa `None` yoki berilgan standart qiymatni qaytaradi. `kalit in d` kalit borligini tekshiradi (qiymatni emas), `len(d)` esa juftliklar sonini beradi.

Kalitlar noyob: takror yozilsa, oxirgi qiymat qoladi. Kalit sifatida son, satr va kortej ishlatiladi. Qiymat istalgan tur bo'lishi mumkin, jumladan ro'yxat va boshqa lug'at, ichma-ich qiymatga esa ketma-ket kvadrat qavslar bilan murojaat qilinadi. Maydonlari nomlangan yozuv uchun lug'at, o'rni ma'no beradigan va o'zgarmasligi kerak bo'lgan qiymatlar uchun kortej qulay.

### Nazorat savollari

1. Bitta yozuvni kortejda va lug'atda saqlash orasidagi farqni tushuntiring. Qaysi holatda qaysi biri qulay?
2. `d[kalit]`, `d.get(kalit)` va `d.get(kalit, standart)` orasidagi farq nimada? Qaysi biri kalit yo'q bo'lsa xato beradi?
3. `in` operatori lug'atda nimani tekshiradi? Qiymat bo'yicha tekshirish uchun nima kerak va u nima uchun sekinroq?
4. Lug'atda kalitlar noyobligi nimani anglatadi? `{"a": 1, "a": 3}` yozuvida nima bo'ladi?
5. Kalit va qiymat uchun qaysi turlardan foydalanish mumkin?
6. Ichma-ich qiymatga qanday murojaat qilinadi? Nima uchun `get()` ni ketma-ket ishlatish xavfsizroq?

### Amaliy topshiriqlar

**1-topshiriq.** Kitob ma'lumotini lug'atda saqlang: nomi, muallifi, nashr yili, sahifalar soni. Har bir maydonni alohida chiqaring.

**2-topshiriq.** Avtomobil lug'ati yarating: marka, model, ishlab chiqarilgan yil, rang. `get()` yordamida `"narx"` kalitini so'rang va yo'q bo'lsa `"noma'lum"` chiqaring.

**3-topshiriq.** Bitta lug'atni uch usulda yarating: figurali qavs bilan, `dict()` kalit-argument bilan va kortejlar ro'yxatidan. Ularning o'zaro tengligini `==` bilan tekshiring. Natija `True` bo'lishi kerak.

**4-topshiriq.** O'yin xaritasi: `{(0, 0): "boshlanish", (2, 3): "xazina", (1, 1): "qoya"}`. Foydalanuvchidan `x` va `y` koordinatalarini kiritishni so'rang va katakda nima borligini chiqaring. Katak lug'atda bo'lmasa, `"bo'sh"` chiqsin.

**5-topshiriq.** Restoran menyusini ichma-ich lug'at sifatida yozing: `"taomlar"` kaliti ostida taomlar ro'yxati, `"ichimliklar"` kaliti ostida ichimlik nomi va narxi lug'ati. Birinchi taomni va birorta ichimlik narxini chiqaring.

**6-topshiriq.** `d[kalit]` va `d.get(kalit)` dan qaysi biri kalit yo'qligi xatosini "yashiradi"? Qanday holatda bu qulay, qanday holatda xavfli? Misollar keltiring.

**7-topshiriq.** Quyidagi kodlar natijasini avval o'zingiz taxmin qiling, keyin dasturni ishga tushirib tekshiring.

```python
d = {"a": 1, "b": 2, "a": 3}

print(d)
print(len(d))
```

```python
d = {"x": 10}

print(d.get("y"))
print(d.get("y", 0))
print("x" in d)
print(10 in d)
```

## 4-bob. Lug'atni o'zgartirish va aylanib chiqish

### Bobning maqsadi

Ushbu bobda lug'atga yangi juftlik qo'shish, qiymatni yangilash, juftlikni o'chirish (`del`, `pop`, `popitem`, `clear`), ikki lug'atni `update()` bilan birlashtirish va lug'at bo'ylab sikl yuritish (`keys()`, `values()`, `items()`) o'rganiladi. Bob yakunida talaba lug'atni o'zgartirish va aylanib chiqish amallarini bajara olishi hamda aylanish paytida lug'atni o'zgartirish nima uchun xavfli ekanini tushuntira olishi kerak.

### 4.1. Juftlik qo'shish va qiymatni yangilash

Omborxonada tovarlar va ularning soni lug'atda saqlanadi. Yangi tovar keldi, boshqasining soni o'zgardi. Ro'yxatda yangi element qo'shish uchun `append()` kerak edi. Lug'atda esa buning uchun bitta **tenglik** yetarli: `d[kalit] = qiymat`.

```python
ombor = {"olma": 50, "nok": 30}

ombor["banan"] = 20
ombor["olma"] = 45
ombor["nok"] += 10

print(ombor)
```

Natija:

```text
{'olma': 45, 'nok': 40, 'banan': 20}
```

Bir xil yozuv ikki xil ish bajardi:

- `ombor["banan"] = 20`: bunday kalit yo'q edi, shuning uchun **yangi juftlik qo'shildi**;
- `ombor["olma"] = 45`: bunday kalit bor edi, shuning uchun uning **qiymati almashtirildi**;
- `ombor["nok"] += 10`: avval qiymat o'qildi (`30`), unga `10` qo'shildi va natija (`40`) shu kalitga yozildi.

Xotira nuqtai nazaridan bu 2-bobdagi jarayonning yozish varianti. Kalitdan `hash()` hisoblanadi va katak topiladi. Agar katakda shu kalit turgan bo'lsa, qiymatga havola **almashtiriladi**. Katak bo'sh bo'lsa, kalit va qiymat unga **yoziladi**. Jadval to'lib borsa, Python uni kattaroq jadvalga ko'chiradi.

`+=` kalit mavjud bo'lishini talab qiladi, chunki avval qiymat o'qiladi. Yo'q kalit bilan `KeyError` chiqadi.

### 4.2. Juftlikni o'chirish

Tovar sotilib bo'ldi yoki mahsulot ro'yxatdan chiqarildi. Lug'atda o'chirishning to'rtta usuli bor, ular nimani qaytarishi va qaysi juftlikni o'chirishi bilan farq qiladi:

- `del d[kalit]` — kalit bo'yicha o'chiradi, hech narsa qaytarmaydi;
- `d.pop(kalit)` — kalit bo'yicha o'chiradi va **o'chirilgan qiymatni qaytaradi**. Standart qiymat berilsa, kalit yo'q holatda xato o'rniga o'sha qiymat qaytariladi;
- `d.popitem()` — **oxirgi qo'shilgan** juftlikni `(kalit, qiymat)` kortejida qaytaradi va o'chiradi;
- `d.clear()` — barcha juftliklarni o'chiradi.

```python
ombor = {"olma": 45, "nok": 40, "banan": 20, "uzum": 15}

del ombor["uzum"]
print(ombor)

sotildi = ombor.pop("banan")
print(sotildi)
print(ombor)

print(ombor.pop("shaftoli", 0))

oxirgi = ombor.popitem()
print(oxirgi)
print(ombor)

ombor.clear()
print(ombor)
```

Natija:

```text
{'olma': 45, 'nok': 40, 'banan': 20}
20
{'olma': 45, 'nok': 40}
0
('nok', 40)
{'olma': 45}
{}
```

O'chirish xotirada qanday bajariladi? 2.4-bo'limdagi o'yinchoq jadvalda katakni oddiygina `None` qilsak, qidirish zanjiri uzilib qolishi mumkin edi (2-bobning 6-topshirig'i). Shuning uchun Python o'chirilgan katakni bo'sh qoldirmaydi, unga **"o'chirilgan"** belgisini qo'yadi. Qidiruv bu belgidan o'tib ketaveradi, yangi juftlik esa keyinroq shu katakni qayta ishlatishi mumkin.

Yo'q kalitni o'chirishga urinish xatoga olib keladi (`pop()` standart qiymat berilmagan holatda). Bo'sh lug'atdan `popitem()` ham xato beradi:

```python
ombor = {}

ombor.popitem()
```

Natija:

```text
KeyError: 'popitem(): dictionary is empty'
```

### 4.3. Ikki lug'atni birlashtirish

Valyuta kurslari bir lug'atda saqlanadi. Yangi kurslar keldi: ba'zilari eskisini almashtiradi, ba'zilari yangi valyuta. Har birini alohida `d[kalit] = qiymat` bilan yozish o'rniga, `update()` metodi bilan hammasini bir yo'la qo'shish mumkin:

```python
kurs = {"USD": 12600, "EUR": 13700}
yangi = {"EUR": 13750, "RUB": 140}

kurs.update(yangi)

print(kurs)
print(yangi)
```

Natija:

```text
{'USD': 12600, 'EUR': 13750, 'RUB': 140}
{'EUR': 13750, 'RUB': 140}
```

`update()` qoidasi oddiy: yangi lug'atdagi har bir juftlik uchun kalit bor bo'lsa, qiymat **almashtiriladi**, yo'q bo'lsa, **qo'shiladi**. Ikkinchi lug'at (`yangi`) o'zgarmaydi. Kalit-argument bilan ham yozish mumkin: `kurs.update(GBP=16000)`.

> Misollardagi valyuta kurslari taxminiy raqamlar bo'lib, faqat kod ishlashini ko'rsatish uchun olingan.

### 4.4. Lug'at bo'ylab aylanib chiqish

Ro'yxat bo'ylab `for x in royxat` bilan yurilardi. Lug'atda esa nimani aylanib chiqish kerakligini aniq aytish lozim: kalitlarnimi, qiymatlarnimi yoki juftliklarnimi? Buning uchun uchta metod bor:

- `d.keys()` — kalitlar;
- `d.values()` — qiymatlar;
- `d.items()` — `(kalit, qiymat)` juftliklari.

Oddiy `for kalit in d` esa kalitlar bo'ylab yuradi.

```python
kurs = {"USD": 12600, "EUR": 13750, "RUB": 140}

for kalit in kurs:
    print(kalit)

print(kurs.keys())
print(kurs.values())
print(kurs.items())
```

Natija:

```text
USD
EUR
RUB
dict_keys(['USD', 'EUR', 'RUB'])
dict_values([12600, 13750, 140])
dict_items([('USD', 12600), ('EUR', 13750), ('RUB', 140)])
```

Juftliklar `(kalit, qiymat)` kortejlari ko'rinishida beriladi. Shuning uchun siklda 6.5-bo'limdagi (list/tuple qo'llanmasi) paketdan chiqarish ishlatiladi:

```python
kurs = {"USD": 12600, "EUR": 13750, "RUB": 140}

for valyuta, narx in kurs.items():
    print(f"1 {valyuta} = {narx} so'm")
```

Natija:

```text
1 USD = 12600 so'm
1 EUR = 13750 so'm
1 RUB = 140 so'm
```

`values()` va `keys()` natijasi bilan ham umumiy funksiyalarni ishlatish mumkin:

```python
kurs = {"USD": 12600, "EUR": 13750, "RUB": 140}

print(len(kurs))
print(sum(kurs.values()))
print(max(kurs.values()))
print(sorted(kurs))
print(sorted(kurs.items()))
print(140 in kurs.values())
```

Natija:

```text
3
26490
13750
['EUR', 'RUB', 'USD']
[('EUR', 13750), ('RUB', 140), ('USD', 12600)]
True
```

`sorted(kurs)` kalitlarni alifbo tartibida, `sorted(kurs.items())` esa juftliklarni kalit bo'yicha tartiblaydi. Kortejlar elementma-element solishtirilgani uchun saralash birinchi element, ya'ni kalit bo'yicha bo'ladi (7.5-bo'lim).

E'tibor bering: `140 in kurs.values()` qiymat bo'yicha qidirish bo'lib, u **kataklarni birma-bir ko'radi** (1.3-bo'lim). Kalit bo'yicha `"RUB" in kurs` esa bitta hisob bilan bajariladi.

#### Ko'rinish ob'ekti

`keys()`, `values()` va `items()` ro'yxat qaytarmaydi. Ular lug'atning **ko'rinishini** (view) qaytaradi: bu lug'atning o'zidagi ma'lumotga "oyna" bo'lib, nusxa emas. Lug'at o'zgarsa, ko'rinish ham o'zgaradi:

```python
d = {"a": 1}
k = d.keys()

d["b"] = 2

print(k)
print(list(k))
```

Natija:

```text
dict_keys(['a', 'b'])
['a', 'b']
```

Ko'rinishni oddiy ro'yxatga aylantirish kerak bo'lsa, `list()` ishlatiladi.

#### Aylanish paytida qiymatni o'zgartirish mumkin, lug'at o'lchamini esa yo'q

Sikl davomida mavjud kalitlarning **qiymatini** o'zgartirish xavfsiz:

```python
ombor = {"olma": 5, "nok": 0, "banan": 8}

for tovar in ombor:
    ombor[tovar] += 10

print(ombor)
```

Natija:

```text
{'olma': 15, 'nok': 10, 'banan': 18}
```

Lekin sikl davomida juftlik **qo'shish yoki o'chirish** lug'at o'lchamini o'zgartiradi va Python xato beradi:

```python
ombor = {"olma": 5, "nok": 0, "banan": 8}

for tovar in ombor:
    if ombor[tovar] == 0:
        del ombor[tovar]
```

Natija:

```text
RuntimeError: dictionary changed size during iteration
```

Bu list/tuple qo'llanmasining 4.10-bo'limidagi xatoga o'xshash, faqat lug'at uni jimgina o'tkazib yubormaydi, balki xato bilan to'xtatadi. To'g'ri yo'li: **kalitlar nusxasi** ustida yurish:

```python
ombor = {"olma": 5, "nok": 0, "banan": 8}

for tovar in list(ombor):
    if ombor[tovar] == 0:
        del ombor[tovar]

print(ombor)
```

Natija:

```text
{'olma': 5, 'banan': 8}
```

`list(ombor)` kalitlarning alohida ro'yxatini yaratdi, shuning uchun lug'atdan o'chirish siklga ta'sir qilmadi.

### 4.5. Amallar jadvali va taqqoslash

| Amal                                  | Vazifasi                   | Lug'atni o'zgartiradimi? | Nima qaytaradi?    |
| ------------------------------------- | -------------------------- | ------------------------ | ------------------ |
| `d[k] = v`                            | Qo'shadi yoki yangilaydi   | Ha                       | —                  |
| `del d[k]`                            | Kalit bo'yicha o'chiradi   | Ha                       | —                  |
| `d.pop(k)`                            | Kalit bo'yicha o'chiradi   | Ha                       | O'chirilgan qiymat |
| `d.popitem()`                         | Oxirgi juftlikni o'chiradi | Ha                       | `(kalit, qiymat)`  |
| `d.update(boshqa)`                    | Boshqa lug'atni qo'shadi   | Ha                       | `None`             |
| `d.clear()`                           | Hammasini o'chiradi        | Ha                       | `None`             |
| `d.get(k)`                            | Qiymatni oladi             | Yo'q                     | Qiymat yoki `None` |
| `d.keys()`, `d.values()`, `d.items()` | Kalit, qiymat, juftliklar  | Yo'q                     | Ko'rinish ob'ekti  |

Ro'yxat va lug'atdagi o'xshash amallarni taqqoslaymiz:

| Amal                   | Ro'yxat                               | Lug'at                                |
| ---------------------- | ------------------------------------- | ------------------------------------- |
| Qo'shish               | `r.append(x)`                         | `d[k] = v`                            |
| Elementni almashtirish | `r[i] = x`                            | `d[k] = v`                            |
| O'chirish              | `del r[i]`, `r.pop(i)`, `r.remove(x)` | `del d[k]`, `d.pop(k)`                |
| Hammasini o'chirish    | `r.clear()`                           | `d.clear()`                           |
| Birlashtirish          | `r.extend(boshqa)`                    | `d.update(boshqa)`                    |
| Aylanib chiqish        | `for x in r`                          | `for k in d`, `for k, v in d.items()` |

### 4.6. Tipik xatolar

| Xato                                             | Sababi                                                         | To'g'ri yo'li                                       |
| ------------------------------------------------ | -------------------------------------------------------------- | --------------------------------------------------- |
| `d.append(...)`                                  | Lug'atda `append` metodi yo'q, `AttributeError` chiqadi        | `d[kalit] = qiymat`                                 |
| Aylanish paytida kalit qo'shish yoki o'chirish   | Lug'at o'lchami o'zgaradi, `RuntimeError` chiqadi              | `for k in list(d):` yoki yangi lug'at yig'ish       |
| Yo'q kalitni `del` yoki `pop(k)` bilan o'chirish | `KeyError` chiqadi                                             | `d.pop(k, None)` yoki avval `in` bilan tekshirish   |
| `d[k] += 1` yo'q kalit uchun                     | Avval qiymat o'qiladi, `KeyError` chiqadi                      | `d[k] = d.get(k, 0) + 1`                            |
| `for k, v in d:` (`items()` unutilgan)           | Sikl faqat kalitlarni beradi, kalitni ikkiga ajratib bo'lmaydi | `for k, v in d.items():`                            |
| `d.keys()[0]` kabi indeks ishlatish              | Ko'rinish ob'ekti indeksni qo'llab-quvvatlamaydi               | `list(d.keys())[0]`                                 |
| `update()` bilan qiymatlarni jimgina yo'qotish   | Mavjud kalitning qiymati yangisi bilan almashtiriladi          | Birlashtirishdan oldin umumiy kalitlarni tekshirish |

Yo'q kalit uchun `+=` xatosi:

```python
soni = {}

soni["a"] += 1
```

Natija:

```text
KeyError: 'a'
```

`items()` unutilgan holat:

```python
kurs = {"USD": 12600, "EUR": 13750}

for k, v in kurs:
    print(k, v)
```

Natija:

```text
ValueError: too many values to unpack (expected 2)
```

Bu yerda sikl `"USD"` satrini `k, v` ga ajratishga urinadi, satr esa 3 ta harfdan iborat. Kalit aynan ikki belgili bo'lsa (masalan, `"ab"`), xato chiqmaydi, `k` va `v` esa harflar bo'lib qoladi, bu esa topish qiyin xatoga olib keladi.

Ko'rinishga indeks bilan murojaat qilish xatosi:

```python
kurs = {"USD": 12600, "EUR": 13750}

print(kurs.keys()[0])
```

Natija:

```text
TypeError: 'dict_keys' object is not subscriptable
```

### Bob bo'yicha xulosa

`d[kalit] = qiymat` bitta yozuvda ikki ish bajaradi: kalit yo'q bo'lsa juftlikni qo'shadi, bor bo'lsa qiymatini almashtiradi. O'chirish uchun `del` (qaytarmaydi), `pop(kalit)` (qiymatni qaytaradi), `popitem()` (oxirgi juftlikni qaytaradi) va `clear()` (hammasini o'chiradi) ishlatiladi. Python o'chirilgan katakka "o'chirilgan" belgisini qo'yadi. `update(boshqa)` ikki lug'atni birlashtiradi: umumiy kalitlar qiymati almashtiriladi, yangilari qo'shiladi.

`keys()`, `values()` va `items()` lug'atning jonli ko'rinishini beradi, juftliklar bo'ylab esa `for k, v in d.items()` bilan yuriladi. Qiymat bo'yicha qidirish (`v in d.values()`) kataklarni birma-bir ko'radi, kalit bo'yicha qidirish esa bitta hisob bilan bajariladi. Aylanish paytida qiymatni o'zgartirish mumkin, lekin kalit qo'shish yoki o'chirish `RuntimeError` beradi: buning uchun `list(d)` nusxasi ustida yuriladi.

### Nazorat savollari

1. `d[kalit] = qiymat` yozuvi qanday ikki ishni bajaradi? Xotirada bu qanday ko'rinadi?
2. `del`, `pop`, `popitem` va `clear` orasidagi farqlarni tushuntiring.
3. `update()` metodi mavjud kalit va yangi kalitlar bilan qanday ishlaydi?
4. `keys()`, `values()` va `items()` nimani qaytaradi? Ko'rinish ob'ekti ro'yxatdan nimasi bilan farq qiladi?
5. Nima uchun lug'atni aylanib chiqish paytida kalit qo'shish yoki o'chirish xato beradi? To'g'ri yo'li qanday?
6. Python nima uchun o'chirilgan katakni bo'shatmaydi, "o'chirilgan" belgisini qo'yadi?

### Amaliy topshiriqlar

**1-topshiriq.** Omborxona lug'atini yarating: `{"un": 100, "shakar": 40}`. Yangi tovar qo'shing, bitta tovar sonini yangilang va ikkinchisiga `+=` bilan qo'shimcha miqdor qo'shing. Natijani chiqaring.

**2-topshiriq.** 1-topshiriqdagi lug'atdan bitta tovarni `pop()` bilan olib tashlang, qaytgan qiymatni va qolgan lug'atni chiqaring. Yo'q tovarni `pop("tuz", 0)` bilan olishga urinib, natijani kuzating.

**3-topshiriq.** Ikkita lug'at berilgan: `{"non": 4000, "sut": 12000}` va `{"sut": 12500, "tuxum": 15000}`. Birinchisini `update()` bilan yangilang. Natija `{'non': 4000, 'sut': 12500, 'tuxum': 15000}` bo'lishi kerak.

**4-topshiriq.** `{"non": 5, "sut": 0, "tuxum": 12, "yog'": 0}` lug'atidan soni `0` bo'lgan tovarlarni xatosiz o'chiring. Ikki usulda yeching: `list(d)` nusxasi bilan va yangi lug'at yig'ish bilan. Natija `{'non': 5, 'tuxum': 12}` bo'lishi kerak.

**5-topshiriq.** Telefon kitobi dasturini yozing (1-bob). `while` sikli ichida menyu bo'lsin: 1 — kontakt qo'shish, 2 — raqamni qidirish, 3 — kontaktni o'chirish, 0 — chiqish. Yo'q kontakt so'ralsa, xato o'rniga xabar chiqsin.

**6-topshiriq.** `keys()` ko'rinishi "jonli" ekanini isbotlang: ko'rinishni o'zgaruvchiga saqlang, lug'atga yangi juftlik qo'shing va ko'rinishni qayta chiqaring. Bu xotirada nusxa yaratilmasligi bilan qanday bog'liq?

**7-topshiriq.** Quyidagi kod natijasini avval o'zingiz taxmin qiling, keyin dasturni ishga tushirib tekshiring.

```python
d = {"a": 1, "b": 2, "c": 3}

print(d.pop("b"))
d.update({"c": 30, "d": 4})
print(d)
print(d.popitem())
```

## 5-bob. Lug'at bilan tipik masalalar

### Bobning maqsadi

Ushbu bobda lug'at yordamida qiymatlarni sanash (chastota lug'ati), elementlarni belgisi bo'yicha guruhlash, ichma-ich lug'atlar va lug'atlar ro'yxati bilan ishlash hamda lug'atni nusxalash o'rganiladi. Bob yakunida talaba tipik masalalarni lug'at yordamida yecha olishi va nima uchun `b = a` yozuvi lug'atdan nusxa olmasligini tushuntira olishi kerak.

### 5.1. Matndagi so'zlar chastotasi

List/tuple qo'llanmasining 9.5-bo'limida ballar chastotasini ro'yxat bilan sanagan edik: ballning o'zi ro'yxat indeksi vazifasini bajargan. Bu usul faqat kichik butun sonlar uchun ishlaydi. So'zlarni sanash kerak bo'lsa, so'zni indeks qilib bo'lmaydi, qanday so'zlar uchrashi ham oldindan noma'lum.

Lug'at bu masalani tabiiy yechadi: **kalit** — so'zning o'zi, **qiymat** — uning soni. Avval matnni so'zlarga ajratamiz. Buning uchun satrning `split()` metodi ishlatiladi: u satrni bo'shliqlar bo'yicha bo'lib, so'zlar ro'yxatini qaytaradi.

```python
matn = "bir ikki bir uch ikki bir"

print(matn.split())
```

Natija:

```text
['bir', 'ikki', 'bir', 'uch', 'ikki', 'bir']
```

Endi har bir so'z uchun hisoblagichni yuritamiz. So'z lug'atda bor bo'lsa, sonini bittaga oshiramiz, yo'q bo'lsa, `1` qiymati bilan qo'shamiz:

```python
matn = "bir ikki bir uch ikki bir"

soni = {}

for soz in matn.split():
    if soz in soni:
        soni[soz] += 1
    else:
        soni[soz] = 1

print(soni)
```

Natija:

```text
{'bir': 3, 'ikki': 2, 'uch': 1}
```

3.3-bo'limda o'rgangan `get()` metodi bilan bu kodni qisqartirish mumkin: `get(soz, 0)` so'z yo'q bo'lsa `0` qaytaradi, shuning uchun `if-else` kerak bo'lmaydi.

```python
matn = "bir ikki bir uch ikki bir"

soni = {}

for soz in matn.split():
    soni[soz] = soni.get(soz, 0) + 1

print(soni)
```

Natija avvalgisi bilan bir xil. Xuddi shu qolip har qanday elementni sanashda ishlaydi, masalan harflarni:

```python
harflar = {}

for h in "mississippi":
    harflar[h] = harflar.get(h, 0) + 1

print(harflar)
```

Natija:

```text
{'m': 1, 'i': 4, 's': 4, 'p': 2}
```

Eng ko'p uchragan so'zni topish uchun juftliklarni aylanib chiqamiz va hozirgacha topilgan eng katta sonni eslab boramiz:

```python
soni = {"bir": 3, "ikki": 2, "uch": 1}

eng_soz = ""
eng_soni = 0

for soz, n in soni.items():
    if n > eng_soni:
        eng_soni = n
        eng_soz = soz

print(eng_soz, eng_soni)
```

Natija:

```text
bir 3
```

**Xotira nuqtai nazaridan.** Ro'yxatli usulda jadval uzunligi eng katta kalitga qarab belgilanardi va ko'p katak bo'sh qolardi (1.4-bo'lim). Chastota lug'atida esa faqat **haqiqatan uchragan** kalitlar uchun joy ajratiladi. Qanday so'zlar uchrashini oldindan bilish shart emas.

### 5.2. Elementlarni belgisi bo'yicha guruhlash

Bu safar sonini emas, **elementlarning o'zini** guruhlash kerak. Masalan, mevalar nomlarini uzunligi bo'yicha guruhlash: kalit — so'z uzunligi, qiymat — shu uzunlikdagi so'zlar **ro'yxati**.

```python
sozlar = ["olma", "nok", "uzum", "anor", "banan", "gilos"]

guruh = {}

for soz in sozlar:
    n = len(soz)
    if n not in guruh:
        guruh[n] = []
    guruh[n].append(soz)

print(guruh)
```

Natija:

```text
{4: ['olma', 'uzum', 'anor'], 3: ['nok'], 5: ['banan', 'gilos']}
```

Kod qadamlari: har bir so'z uchun uzunlik hisoblanadi; bunday kalit lug'atda yo'q bo'lsa, bo'sh ro'yxat yaratiladi; so'z shu kalitga tegishli ro'yxatga qo'shiladi. `guruh[n]` lug'atdagi ro'yxatga **havolani** beradi, shuning uchun `append` shu ro'yxatning o'zini o'zgartiradi.

Bu qolipni `setdefault()` metodi qisqartiradi: `d.setdefault(kalit, standart)` kalit bor bo'lsa, uning qiymatini qaytaradi. Yo'q bo'lsa, kalitni `standart` qiymat bilan **qo'shib**, shu qiymatni qaytaradi.

```python
sozlar = ["olma", "nok", "uzum", "anor", "banan", "gilos"]

guruh = {}

for soz in sozlar:
    guruh.setdefault(len(soz), []).append(soz)

print(guruh)
```

Natija avvalgisi bilan bir xil:

```text
{4: ['olma', 'uzum', 'anor'], 3: ['nok'], 5: ['banan', 'gilos']}
```

### 5.3. Ichma-ich lug'atlar

Shaharlar bo'yicha ob-havo ma'lumoti saqlanadi: har bir shaharning harorati va namligi bor. Har bir shahar uchun **o'z lug'ati** bo'lgan lug'at, ya'ni **ichma-ich lug'at** qulay:

```python
havo = {
    "Toshkent": {"harorat": 18, "namlik": 45},
    "Samarqand": {"harorat": 16, "namlik": 50},
    "Buxoro": {"harorat": 21, "namlik": 38},
}

print(havo["Buxoro"]["harorat"])
```

Natija:

```text
21
```

`havo["Buxoro"]` ichki lug'atni qaytaradi, `["harorat"]` esa undan qiymatni oladi. Ichki qiymatni o'zgartirish, yangi shahar qo'shish va barcha shaharlar bo'ylab yurish ham shunday bajariladi:

```python
havo = {
    "Toshkent": {"harorat": 18, "namlik": 45},
    "Samarqand": {"harorat": 16, "namlik": 50},
    "Buxoro": {"harorat": 21, "namlik": 38},
}

havo["Toshkent"]["harorat"] = 20
havo["Xiva"] = {"harorat": 23, "namlik": 35}

for shahar, m in havo.items():
    print(f"{shahar}: {m['harorat']} daraja, namlik {m['namlik']}%")
```

Natija:

```text
Toshkent: 20 daraja, namlik 45%
Samarqand: 16 daraja, namlik 50%
Buxoro: 21 daraja, namlik 38%
Xiva: 23 daraja, namlik 35%
```

O'rtacha haroratni hisoblash uchun barcha ichki lug'atlardan haroratni yig'amiz. Bunda `values()` va ro'yxat generatori (list/tuple qo'llanmasining 8-bo'limi) ishlatiladi:

```python
havo = {
    "Toshkent": {"harorat": 20, "namlik": 45},
    "Samarqand": {"harorat": 16, "namlik": 50},
    "Buxoro": {"harorat": 21, "namlik": 38},
    "Xiva": {"harorat": 23, "namlik": 35},
}

harorat = [m["harorat"] for m in havo.values()]

print(harorat)
print(sum(harorat) / len(harorat))
```

Natija:

```text
[20, 16, 21, 23]
20.0
```

Ichma-ich lug'atda kalit yo'qligi ikki bosqichda xatoga olib kelishi mumkin. `get()` ni ketma-ket ishlatish buning oldini oladi: tashqi `get()` kalit yo'q bo'lsa, bo'sh lug'at `{}` qaytaradi, ichki `get()` esa shu bo'sh lug'atdan xato bermasdan standart qiymat oladi.

```python
havo = {"Toshkent": {"harorat": 20, "namlik": 45}}

print(havo.get("Namangan", {}).get("harorat", "ma'lumot yo'q"))
```

Natija:

```text
ma'lumot yo'q
```

### 5.4. Lug'atlar ro'yxati

Do'kon buyurtmalari: har birida raqami, mijoz ismi va summasi bor. Har bir buyurtma — maydonlari nomlangan yozuv, ya'ni lug'at. Ularning to'plami esa soni o'zgaradigan ro'yxat. Natijada **lug'atlar ro'yxati** paydo bo'ladi (list/tuple qo'llanmasining 7.5-bo'limidagi kortejlar ro'yxatiga o'xshash, lekin maydonlar nomli):

```python
buyurtmalar = [
    {"id": 1, "mijoz": "Ali", "summa": 45000},
    {"id": 2, "mijoz": "Vali", "summa": 120000},
    {"id": 3, "mijoz": "Ali", "summa": 30000},
]

print(buyurtmalar[1]["mijoz"])

katta = [b["id"] for b in buyurtmalar if b["summa"] > 40000]
print(katta)
```

Natija:

```text
Vali
[1, 2]
```

Bu yerda ikki qolip birlashadi: avval ro'yxatdan indeks bilan yozuv olinadi, keyin lug'atdan kalit bilan maydon. Har bir mijozning jami summasini hisoblash uchun 5.1-bo'limdagi sanash qolipini qo'llaymiz, faqat `1` o'rniga summani qo'shamiz:

```python
buyurtmalar = [
    {"id": 1, "mijoz": "Ali", "summa": 45000},
    {"id": 2, "mijoz": "Vali", "summa": 120000},
    {"id": 3, "mijoz": "Ali", "summa": 30000},
]

jami = {}

for b in buyurtmalar:
    jami[b["mijoz"]] = jami.get(b["mijoz"], 0) + b["summa"]

print(jami)
```

Natija:

```text
{'Ali': 75000, 'Vali': 120000}
```

| Mezon                | Kortejlar ro'yxati                   | Lug'atlar ro'yxati                |
| -------------------- | ------------------------------------ | --------------------------------- |
| Maydonga murojaat    | O'rni bilan: `b[2]`                  | Nomi bilan: `b["summa"]`          |
| Kodning o'qilishi    | Maydon tartibini eslab qolish kerak  | Kodning o'zi ma'noni aytib turadi |
| Yozuvni o'zgartirish | Mumkin emas, yangi kortej yaratiladi | Mumkin: `b["summa"] = 50000`      |
| Maydon qo'shish      | Mumkin emas                          | Mumkin                            |
| Xotira               | Kamroq                               | Ko'proq                           |

### 5.5. Lug'atni nusxalash

List/tuple qo'llanmasining 5-bo'limida ro'yxat misolida ko'rgan hodisa lug'atda ham aynan shunday. `b = a` yangi lug'at yaratmaydi, **ikkinchi nom** beradi:

```python
a = {"ism": "Ali", "ball": 3}
b = a

b["ball"] = 5

print(a)
```

Natija:

```text
{'ism': 'Ali', 'ball': 5}
```

Mustaqil nusxa uchun `copy()` metodi ishlatiladi. U **yangi hash jadvali** yaratadi va unga eski kalit hamda qiymatlarga havolalarni ko'chiradi:

```python
a = {"ism": "Ali", "ball": 5}
c = a.copy()

c["ball"] = 9

print(a)
print(c)
```

Natija:

```text
{'ism': 'Ali', 'ball': 5}
{'ism': 'Ali', 'ball': 9}
```

`copy()` **yuzaki** nusxa beradi: qiymatlarning o'zi nusxalanmaydi. Qiymat o'zgaruvchan ob'ekt (ro'yxat yoki boshqa lug'at) bo'lsa, u ikkala lug'atda umumiy qoladi:

```python
a = {"ism": "Ali", "qiziqish": ["shaxmat"]}
b = a.copy()

b["qiziqish"].append("suzish")

print(a)
```

Natija:

```text
{'ism': 'Ali', 'qiziqish': ['shaxmat', 'suzish']}
```

To'liq mustaqil nusxa uchun `copy.deepcopy()` kerak:

```python
import copy

a = {"ism": "Ali", "qiziqish": ["shaxmat"]}
c = copy.deepcopy(a)

c["qiziqish"].append("suzish")

print(a)
print(c)
```

Natija:

```text
{'ism': 'Ali', 'qiziqish': ['shaxmat']}
{'ism': 'Ali', 'qiziqish': ['shaxmat', 'suzish']}
```

| Usul               | Yangi lug'at yaratiladimi? | Ichki o'zgaruvchan ob'ektlar nusxalanadimi? |
| ------------------ | -------------------------- | ------------------------------------------- |
| `b = a`            | Yo'q, ikkinchi nom         | Yo'q                                        |
| `a.copy()`         | Ha                         | Yo'q, umumiy qoladi                         |
| `copy.deepcopy(a)` | Ha                         | Ha                                          |

### 5.6. Qoliplar jadvali

Bu bobdagi qoliplarni umumlashtiramiz:

| Qolip            | Kalit                | Qiymat                   | Misol                       |
| ---------------- | -------------------- | ------------------------ | --------------------------- |
| Sanash           | Sanalayotgan element | Soni                     | Matndagi so'zlar chastotasi |
| Guruhlash        | Guruh belgisi        | Elementlar ro'yxati      | So'zlar uzunligi bo'yicha   |
| Ichma-ich lug'at | Obyekt nomi          | Uning maydonlari lug'ati | Shahar → ob-havo ma'lumoti  |
| Yig'indi         | Guruh belgisi        | Qiymatlar yig'indisi     | Mijoz → jami summa          |

### 5.7. Tipik xatolar

| Xato                                                | Sababi                                                | To'g'ri yo'li                                  |
| --------------------------------------------------- | ----------------------------------------------------- | ---------------------------------------------- |
| `soni[soz] += 1` (yo'q so'z uchun)                  | Avval qiymat o'qiladi, kalit yo'q, `KeyError` chiqadi | `soni[soz] = soni.get(soz, 0) + 1`             |
| `guruh[n].append(x)` ro'yxat yaratilmasdan          | Kalit yo'q, `KeyError` chiqadi                        | Avval `guruh[n] = []` yoki `setdefault(n, [])` |
| Barcha kalitlar uchun bitta umumiy ro'yxatni berish | Hamma kalit bitta ob'ektga qaraydi                    | Har bir kalit uchun alohida `[]` yaratish      |
| So'zlarni sanashda `split()` ni unutish             | Sikl satr bo'ylab harflarni aylanadi                  | `for soz in matn.split():`                     |
| `havo["Namangan"]["harorat"]` (yo'q shahar uchun)   | Tashqi kalit yo'q, `KeyError` chiqadi                 | `havo.get("Namangan", {}).get("harorat")`      |
| Ichma-ich lug'atni `copy()` bilan nusxalash         | Ichki lug'at va ro'yxatlar umumiy qoladi              | `copy.deepcopy()`                              |
| `b = a` bilan nusxa olish                           | Yangi lug'at yaratilmaydi, ikkinchi nom beriladi      | `a.copy()`                                     |

`split()` unutilgan holat:

```python
matn = "bir bir"

soni = {}

for soz in matn:
    soni[soz] = soni.get(soz, 0) + 1

print(soni)
```

Natija:

```text
{'b': 2, 'i': 2, 'r': 2, ' ': 1}
```

Umumiy ro'yxat xatosi:

```python
bosh = []
guruh = {"a": bosh, "b": bosh}

guruh["a"].append(1)

print(guruh)
```

Natija:

```text
{'a': [1], 'b': [1]}
```

### Bob bo'yicha xulosa

Sanash uchun chastota lug'ati ishlatiladi: `d[k] = d.get(k, 0) + 1`. Unda faqat haqiqatan uchragan kalitlar saqlanadi, shuning uchun qanday kalitlar uchrashini oldindan bilish shart emas. Guruhlash uchun qiymat sifatida ro'yxat ishlatiladi, `setdefault(kalit, [])` esa qatorni qisqartiradi.

Ichma-ich lug'atga ketma-ket kvadrat qavslar bilan murojaat qilinadi, yo'q kalit xavfi bo'lsa `get(kalit, {})` ketma-ketligi ishlatiladi. Lug'atlar ro'yxati nomli maydonli yozuvlar to'plamini saqlaydi: yozuv indeks bilan, maydon kalit bilan olinadi. `b = a` faqat ikkinchi nom beradi, `copy()` yuzaki nusxa yaratadi, ichki o'zgaruvchan ob'ektlar uchun esa `copy.deepcopy()` kerak.

### Nazorat savollari

1. Chastota lug'atini to'ldirish qolipini yozing va nima uchun `get(k, 0)` ishlatilishini tushuntiring.
2. Guruhlashda qiymat nima uchun ro'yxat bo'ladi? `setdefault()` nima qiladi?
3. Qachon ichma-ich lug'at, qachon lug'atlar ro'yxati qulay?
4. `b = a`, `a.copy()` va `copy.deepcopy(a)` lug'atda qanday farq qiladi?
5. Nima uchun ballar chastotasini ro'yxat indeksi bilan hisoblash usuli so'zlar chastotasi uchun yaramaydi?

### Amaliy topshiriqlar

**1-topshiriq.** `"salom dunyo salom"` matnidagi so'zlar chastotasini hisoblang. Natija `{'salom': 2, 'dunyo': 1}` bo'lishi kerak.

**2-topshiriq.** Uchta kitob haqidagi ma'lumotni ichma-ich lug'at sifatida yozing: kalit — kitob nomi, qiymat — `{"muallif": ..., "yil": ...}` lug'ati. Barcha kitoblarni `for nomi, m in ...items()` sikli bilan chiqaring.

**3-topshiriq.** `["olma", "anor", "nok", "uzum", "olcha", "nashvati"]` ro'yxatini so'zning birinchi harfi bo'yicha guruhlang. Natija `{'o': ['olma', 'olcha'], 'a': ['anor'], 'n': ['nok', 'nashvati'], 'u': ['uzum']}` bo'lishi kerak.

**4-topshiriq.** 5.4-bo'limdagi `buyurtmalar` ro'yxati uchun har bir mijozning buyurtmalari **sonini** hisoblang (summani emas). Natija `{'Ali': 2, 'Vali': 1}` bo'lishi kerak.

**5-topshiriq.** Xarid cheki berilgan: `["non", "sut", "non", "tuxum", "non", "sut"]`. Eng ko'p sotib olingan tovar nomini va sonini toping. Natija `non 3` bo'lishi kerak.

**6-topshiriq.** `{"ism": "Ali", "qiziqish": ["shaxmat"]}` lug'atini `copy()` va `deepcopy()` bilan nusxalang. Nusxadagi ro'yxatga element qo'shib, asl lug'at qaysi holatda o'zgarishini ko'rsating va xotira rasmini chizing.

**7-topshiriq.** Quyidagi kod natijasini avval o'zingiz taxmin qiling, keyin dasturni ishga tushirib tekshiring.

```python
d = {"p": {"q": [10, 20, 30]}}

print(d["p"]["q"][1])
print(d.get("r", {}).get("q", "yo'q"))
```

## 6-bob. To'plam (set)

### Bobning maqsadi

Ushbu bobda to'plam (set) tuzilmasi, uning xotirada qanday tuzilgani, to'plamni yaratish usullari hamda undagi elementlarni qo'shish va o'chirish o'rganiladi. Bob yakunida talaba takrorlanuvchi elementlarni to'plam yordamida olib tashlay olishi, nima uchun `in` tekshiruvi tez ishlashini izohlay olishi va `{}` yozuvi nima uchun bo'sh to'plam emasligini tushuntira olishi kerak.

### 6.1. Takrorlanuvchi qiymatlarni olib tashlash

Elektron pochta orqali ro'yxatga yozilganlar bazasi bor. Ba'zi odamlar ikki marta yozilgan, har bir manzil esa bir marta qolishi kerak. List/tuple qo'llanmasining 9.4-bo'limida buni ro'yxat va `not in` bilan yechgan edik: har bir element natijada borligini tekshirib, yo'q bo'lsa qo'shardik. Lekin `not in` har safar natija ro'yxatini boshidan ko'rib chiqadi (1.3-bo'lim), ro'yxat kattalashgan sari dastur sekinlashadi.

Python bu masala uchun maxsus tuzilma beradi: **to'plam** (`set`). U bir xil elementni ikki marta saqlamaydi.

```python
pochtalar = ["ali@mail.uz", "vali@mail.uz", "ali@mail.uz", "zara@mail.uz", "vali@mail.uz"]

noyob = set(pochtalar)

print(len(pochtalar), len(noyob))
print(sorted(noyob))
```

Natija:

```text
5 3
['ali@mail.uz', 'vali@mail.uz', 'zara@mail.uz']
```

5 ta yozuvdan 3 ta noyob manzil qoldi. Bitta `set()` chaqiruvi uchta qatorli sikl o'rnini bosdi. To'plamni tartiblab chiqarish uchun `sorted()` ishlatdik, chunki to'plamning o'zida tartib yo'q (6.2-bo'limda sababini ko'ramiz).

Butun sonlar bilan ham shunday:

```python
sonlar = [3, 1, 3, 2, 1, 4]

print(set(sonlar))
```

Natija:

```text
{1, 2, 3, 4}
```

To'plam figurali qavs bilan yoziladi, lekin lug'atdan farqli, ichida `kalit: qiymat` juftliklari emas, faqat qiymatlar turadi.

### 6.2. Qiymatsiz lug'at sifatida to'plam

To'plam 2-bobdagi hash jadvali asosida qurilgan, faqat lug'atdan farqli, **qiymatlarsiz**: katakda faqat elementning o'zi saqlanadi. Elementni qo'shishda quyidagilar bajariladi:

1. Elementdan `hash()` hisoblanadi va katak raqami topiladi.
2. Katak bo'sh bo'lsa, element yoziladi.
3. Katakda **shu element allaqachon** turgan bo'lsa, hech narsa o'zgarmaydi.

Bir xil element har doim bir xil katakka tushadi, shuning uchun uni ikkinchi marta qo'shishga urinish yangi element yaratmaydi. Takrorlanuvchilar "o'zi yo'qoladi".

Shu tuzilishdan to'plamning barcha xususiyatlari kelib chiqadi:

- **`in`** **tez ishlaydi.** Element bor-yo'qligini tekshirish uchun hamma kataklarni ko'rish shart emas: `hash()` bilan katak topilib, faqat shu katakka qaraladi. Lug'atdagi kalit bo'yicha qidirish kabi.
- **Elementlar xeshlanadigan bo'lishi kerak.** Ro'yxat to'plam elementi bo'la olmaydi, kortej (ichida ro'yxat bo'lmasa) bo'la oladi (2.6-bo'lim).
- **Indeks yo'q.** Elementning joyi `hash()` ga bog'liq, tartib raqamiga emas, shuning uchun `s[0]` kabi murojaat mavjud emas.
- **Tartib kafolatlanmaydi.** Elementlar hash qiymatiga qarab taqsimlanadi. Satrlarning hash qiymati har ishga tushirishda boshqacha bo'lishi mumkin (2.2-bo'lim), shuning uchun satrlar to'plamini chiqarishda tartib har safar o'zgarishi mumkin. Yuqoridagi `{1, 2, 3, 4}` o'sish tartibida chiqqani tasodif: butun sonning hash qiymati o'ziga teng va u kichik jadvalga shunday joylashgan. Bunga tayanib bo'lmaydi.

| Mezon                     | Ro'yxat                      | To'plam                                 |
| ------------------------- | ---------------------------- | --------------------------------------- |
| Takrorlanuvchi elementlar | Bo'lishi mumkin              | Bo'lmaydi                               |
| Tartib                    | Saqlanadi, indeks bor        | Kafolatlanmaydi, indeks yo'q            |
| `in` tekshiruvi           | Kataklarni birma-bir ko'radi | `hash()` bilan to'g'ridan-to'g'ri katak |
| Element turi              | Istalgan                     | Faqat xeshlanadigan (o'zgarmas)         |
| O'zgaruvchanlik           | O'zgaruvchan                 | O'zgaruvchan                            |
| Xotira                    | Kamroq                       | Ko'proq                                 |

### 6.3. To'plamni yaratish

To'plamni ikki usulda yaratish mumkin: figurali qavs ichida elementlarni yozib yoki `set()` funksiyasi bilan. `set()` ketma-ketlikdan to'plam yasaydi.

```python
a = {1, 2, 3, 2}
b = set([5, 5, 6])
c = set()

print(a)
print(b)
print(c)
```

Natija:

```text
{1, 2, 3}
{5, 6}
set()
```

Bo'sh to'plam `set()` ko'rinishida chiqadi. `set()` satr va `range` bilan ham ishlaydi:

```python
print(sorted(set("salom")))
print(set(range(5)))
print({(1, 2), (1, 2)})
```

Natija:

```text
['a', 'l', 'm', 'o', 's']
{0, 1, 2, 3, 4}
{(1, 2)}
```

`set("salom")` satrning har bir **belgisini** alohida element qiladi. Ikkita bir xil kortej esa bitta element bo'lib qoldi.

#### Bo'sh to'plam `{}` emas

Figurali qavs bilan bo'sh to'plam yaratib bo'lmaydi: `{}` yozuvi **bo'sh lug'atni** bildiradi (3.2-bo'lim). Bo'sh to'plam faqat `set()` bilan yaratiladi:

```python
print(type({}))
print(type(set()))
```

Natija:

```text
<class 'dict'>
<class 'set'>
```

O'zgaruvchan ob'ektni to'plam elementi qilishga urinsak, xato chiqadi:

```python
s = {[1, 2], [3, 4]}
```

Natija:

```text
TypeError: unhashable type: 'list'
```

### 6.4. Elementlarni qo'shish va o'chirish

Blog yozuvlarining teglarini to'plamda saqlaymiz: teglar takrorlanmasligi kerak, tartibi esa muhim emas.

- `add(x)` — bitta element qo'shadi;
- `update(ketma-ketlik)` — ketma-ketlikdagi **barcha** elementlarni qo'shadi;
- `remove(x)` — elementni o'chiradi, element yo'q bo'lsa `KeyError` beradi;
- `discard(x)` — elementni o'chiradi, element yo'q bo'lsa **xato bermaydi**;
- `pop()` — **ixtiyoriy** elementni o'chirib, qaytaradi (tartib yo'qligi sababli qaysi element ekani oldindan noma'lum);
- `clear()` — hammasini o'chiradi.

```python
teglar = {"python", "dasturlash"}

teglar.add("set")
teglar.add("python")
print(sorted(teglar))

teglar.update(["algoritm", "xotira"])
print(sorted(teglar))

teglar.remove("xotira")
teglar.discard("mavjud emas")

print(len(teglar))
print("python" in teglar)
```

Natija:

```text
['dasturlash', 'python', 'set']
['algoritm', 'dasturlash', 'python', 'set', 'xotira']
4
True
```

Ikkinchi `add("python")` hech narsani o'zgartirmadi, chunki bunday element allaqachon bor edi. `discard("mavjud emas")` ham xato bermadi.

`pop()` va bo'sh to'plam:

```python
a = {7}

print(a.pop())
print(a)
```

Natija:

```text
7
set()
```

To'plam bo'ylab sikl yuritish mumkin, lekin elementlar tartibi kafolatlanmaydi:

```python
royxat = set()

for pochta in ["ali@mail.uz", "vali@mail.uz", "ali@mail.uz"]:
    if pochta in royxat:
        print(pochta, "- allaqachon ro'yxatda")
    else:
        royxat.add(pochta)

print(len(royxat))
```

Natija:

```text
ali@mail.uz - allaqachon ro'yxatda
2
```

Bu yerda `in` va `add` birgalikda ishlatildi: ro'yxatga olishda manzil takrorlanishi tekshirilmoqda. Bu tekshiruv qanchalik ko'p manzil bo'lmasin, tez bajariladi.

### 6.5. Taqqoslash: ro'yxat, lug'at va to'plam

Uchta tuzilmani elementni topish usuli bo'yicha taqqoslaymiz:

| Tuzilma | Elementni qanday ko'rsatamiz                     | `in` nimani tekshiradi | Tekshiruv tezligi                 |
| ------- | ------------------------------------------------ | ---------------------- | --------------------------------- |
| Ro'yxat | Indeks                                           | Qiymatni               | Kataklarni birma-bir ko'radi      |
| Lug'at  | Kalit                                            | Kalitni                | `hash()` bilan to'g'ridan-to'g'ri |
| To'plam | Ko'rsatib bo'lmaydi (faqat borligi tekshiriladi) | Elementni              | `hash()` bilan to'g'ridan-to'g'ri |

### 6.6. Tipik xatolar

| Xato                                                                                | Sababi                                                                             | To'g'ri yo'li                                                                                                                   |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `x = {}` ni bo'sh to'plam deb o'ylash                                               | `{}` bo'sh lug'atni yaratadi                                                       | `x = set()`                                                                                                                     |
| Ro'yxatni to'plam elementi qilish: `{[1, 2]}`                                       | Ro'yxat xeshlanmaydi, `TypeError` chiqadi                                          | Kortej ishlatish: `{(1, 2)}`                                                                                                    |
| To'plamga indeks bilan murojaat qilish: `s[0]`                                      | To'plamda indeks yo'q, `TypeError` chiqadi                                         | Sikl bilan yurish yoki `sorted(s)[0]`                                                                                           |
| Ro'yxatdan takrorlarni `set()` bilan olib tashlab, asl tartib saqlanadi deb o'ylash | To'plam tartibni saqlamaydi                                                        | Tartib kerak bo'lsa, ko'rilgan elementlarni to'plamda saqlab, natijani ro'yxatga tartib bilan yig'ish (6-bobning 4-topshirig'i) |
| `s.remove(x)` bilan yo'q elementni o'chirish                                        | `KeyError` chiqadi                                                                 | `s.discard(x)` yoki avval `in` bilan tekshirish                                                                                 |
| `add()` bilan `update()` ni adashtirish                                             | `add` argumentni bitta element qiladi, `update` esa ichidagi elementlarni qo'shadi | Bitta element uchun `add`, ko'p element uchun `update`                                                                          |
| `set("salom")` ni bitta elementli to'plam deb o'ylash                               | `set()` satrni belgilarga ajratadi                                                 | `{"salom"}`                                                                                                                     |

To'plamga indeks bilan murojaat qilish xatosi:

```python
s = {10, 20, 30}

print(s[0])
```

Natija:

```text
TypeError: 'set' object is not subscriptable
```

Tartib yo'qolishi:

```python
sonlar = [3, 1, 3, 2, 1, 4]

print(list(set(sonlar)))
```

Natija:

```text
[1, 2, 3, 4]
```

Birinchi uchragan tartib `[3, 1, 2, 4]` bo'lishi kerak edi.

`add()` va `update()` farqi:

```python
s = set()

s.add("abc")
s.update("xy")

print(sorted(s))
```

Natija:

```text
['abc', 'x', 'y']
```

`add("abc")` satrni bitta element qildi, `update("xy")` esa uni belgilarga ajratib qo'shdi.

Yo'q elementni `remove()` bilan o'chirish:

```python
teglar = {"python", "set"}

teglar.remove("java")
```

Natija:

```text
KeyError: 'java'
```

### Bob bo'yicha xulosa

To'plam noyob elementlarni saqlaydi: takrorlanuvchilar o'z-o'zidan yo'qoladi, ro'yxatdan takrorlarni olib tashlash uchun esa `set(royxat)` ishlatiladi. To'plam qiymatsiz lug'atga o'xshaydi: elementdan `hash()` hisoblanadi va shu bo'yicha katak topiladi, shuning uchun `in`, `add` va `remove` tez bajariladi.

To'plamda indeks yo'q, tartib kafolatlanmaydi, elementlar esa xeshlanadigan (o'zgarmas) bo'lishi shart. `{}` bo'sh lug'atni bildirgani uchun bo'sh to'plam `set()` bilan yaratiladi. Qo'shish uchun `add` va `update`, o'chirish uchun `remove` (yo'q bo'lsa xato), `discard` (xatosiz), `pop` (ixtiyoriy element) va `clear` ishlatiladi.

### Nazorat savollari

1. To'plam xotirada qanday tuzilgan va lug'atdan nimasi bilan farq qiladi?
2. Nima uchun to'plamda indeks yo'q va tartib kafolatlanmaydi?
3. `{}` va `set()` orasidagi farq nima?
4. `remove()` va `discard()` farqini tushuntiring. `pop()` qaysi elementni o'chiradi?
5. `add()` va `update()` qanday farq qiladi?
6. To'plam elementlari qanday bo'lishi kerak va nima uchun?

### Amaliy topshiriqlar

**1-topshiriq.** `[4, 2, 4, 7, 2, 9, 7]` ro'yxatidan takrorlarni olib tashlang. Noyob elementlar sonini va tartiblangan ro'yxatini chiqaring. Natija `4` va `[2, 4, 7, 9]` bo'lishi kerak.

**2-topshiriq.** `type({})` va `type(set())` ni chiqaring. Nima uchun ular turlicha?

**3-topshiriq.** `"dasturlash"` so'zida nechta noyob harf borligini toping. Natija `8` bo'lishi kerak.

**4-topshiriq.** `[3, 1, 3, 2, 1, 4]` ro'yxatidan takrorlarni, **birinchi uchragan tartibni saqlagan holda**, olib tashlang. Natija `[3, 1, 2, 4]` bo'lishi kerak. Ko'rilgan elementlarni saqlash uchun to'plam ishlating (`if x not in korilgan`, keyin `korilgan.add(x)`). List/tuple qo'llanmasining 9.4-bo'limidagi yechim bilan solishtiring: qaysi biri tezroq va nima uchun?

**5-topshiriq.** Foydalanuvchi `while` sikli bilan so'zlar kiritadi, `"stop"` kiritilganda tugaydi. Dastur nechta **noyob** so'z kiritilganini chiqarsin.

**6-topshiriq.** Nima uchun to'plamga ro'yxatni qo'shib bo'lmaydi, kortejni esa mumkin? Ichida ro'yxat bo'lgan kortej-chi?

**7-topshiriq.** Quyidagi kodlar natijasini avval o'zingiz taxmin qiling, keyin dasturni ishga tushirib tekshiring.

```python
sonlar = [5, 3, 5, 1, 3]

print(len(set(sonlar)))
print(sorted(set(sonlar)))
print(list(dict([(1, "a"), (2, "b")])))
```

```python
s = set()

s.add("ab")
s.update("cd")
s.discard("x")

print(sorted(s))
```

## 7-bob. To'plam amallari

### Bobning maqsadi

Ushbu bobda to'plamlar ustida birlashma, kesishma, ayirma va simmetrik ayirma amallari, qism to'plamni tekshirish hamda bu amallarning mantiqiy `and`, `or`, `not` operatorlariga mosligi o'rganiladi. Bob yakunida talaba to'plam amallarini bajara olishi, har bir amal to'plamlarning qaysi qismini bildirishini ko'rsata olishi hamda nima uchun to'plam amallari ro'yxatdagi sikllardan tezroq ekanini asoslay olishi kerak.

### 7.1. Ikki guruhni solishtirish

Ijtimoiy tarmoqda Ali va Valining do'stlari ro'yxati bor. Quyidagi savollarga javob kerak: umumiy do'stlari kimlar? Ikkalasining barcha do'stlari kim? Alining do'sti, lekin Valiga tanish bo'lmagan odamlar kimlar (Valiga tavsiya qilish uchun)?

Ro'yxatlar bilan umumiy do'stlarni topish uchun ichma-ich qidirish kerak:

```python
ali = ["Zara", "Sardor", "Madina", "Jasur"]
vali = ["Sardor", "Jasur", "Dilnoza"]

umumiy = []

for x in ali:
    if x in vali:
        umumiy.append(x)

print(umumiy)
```

Natija:

```text
['Sardor', 'Jasur']
```

Sikl ichidagi `x in vali` ham `vali` ro'yxatini birma-bir ko'rib chiqadi (1.3-bo'lim), ya'ni aslida ikkita ichma-ich sikl yashiringan. Do'stlar yuzlab bo'lsa, bu sekin ishlaydi. To'plamlarda esa har bir savol **bitta amal** bilan hal bo'ladi:

```python
ali = {"Zara", "Sardor", "Madina", "Jasur"}
vali = {"Sardor", "Jasur", "Dilnoza"}

print(sorted(ali & vali))
print(sorted(ali | vali))
print(sorted(ali - vali))
print(sorted(vali - ali))
print(sorted(ali ^ vali))
```

Natija:

```text
['Jasur', 'Sardor']
['Dilnoza', 'Jasur', 'Madina', 'Sardor', 'Zara']
['Madina', 'Zara']
['Dilnoza']
['Dilnoza', 'Madina', 'Zara']
```

Har bir amalning ma'nosi:

| Amal             | Yozilishi | Ma'nosi                                        | Misolimizda                        |
| ---------------- | --------- | ---------------------------------------------- | ---------------------------------- |
| Kesishma         | `A & B`   | Ikkalasida **ham** bor elementlar              | Umumiy do'stlar                    |
| Birlashma        | `A | B`   | Kamida bittasida bor elementlar (takrorlarsiz) | Ikkalasining barcha do'stlari      |
| Ayirma           | `A - B`   | `A` da bor, `B` da **yo'q** elementlar         | Alining do'sti, Valiga tanish emas |
| Simmetrik ayirma | `A ^ B`   | **Faqat bittasida** bor elementlar             | Umumiy bo'lmagan do'stlar          |

Ayirma **tartibga bog'liq**: `ali - vali` va `vali - ali` turli natija beradi. Qolgan uchta amalda tartib ahamiyatsiz.

### 7.2. Har bir amal to'plamning qaysi qismi?

Ikki to'plamni ikki qismga bo'linadigan tasvir sifatida ko'rish mumkin: faqat `A` ga tegishli qism, ikkalasiga tegishli qism va faqat `B` ga tegishli qism. Amallar shu qismlarni tanlab beradi. Aniq sonlar bilan ko'ramiz: `A = {1, 2, 3, 4}`, `B = {3, 4, 5, 6}`.

| Qism            | Elementlar           | Qaysi amal beradi |
| --------------- | -------------------- | ----------------- |
| Faqat `A` da    | `{1, 2}`             | `A - B`           |
| Ikkalasida      | `{3, 4}`             | `A & B`           |
| Faqat `B` da    | `{5, 6}`             | `B - A`           |
| Hammasi         | `{1, 2, 3, 4, 5, 6}` | `A | B`           |
| Faqat bittasida | `{1, 2, 5, 6}`       | `A ^ B`           |

```python
A = {1, 2, 3, 4}
B = {3, 4, 5, 6}

print(A - B)
print(A & B)
print(B - A)
print(A | B)
print(A ^ B)
```

Natija:

```text
{1, 2}
{3, 4}
{5, 6}
{1, 2, 3, 4, 5, 6}
{1, 2, 5, 6}
```

Bunday sonlar to'plami o'sish tartibida chiqadi (6.2-bo'limda aytilgandek, bu tartibga tayanib bo'lmaydi).

Har bir amalning metod ko'rinishi ham bor. Metodlarning farqi: ular argument sifatida **istalgan ketma-ketlikni** (masalan, ro'yxatni) qabul qiladi:

| Operator | Metod                       |
| -------- | --------------------------- |
| `A | B`  | `A.union(B)`                |
| `A & B`  | `A.intersection(B)`         |
| `A - B`  | `A.difference(B)`           |
| `A ^ B`  | `A.symmetric_difference(B)` |

```python
A = {1, 2}

print(A.union([2, 3]))
print(A | [2, 3])
```

Natija:

```text
{1, 2, 3}
TypeError: unsupported operand type(s) for |: 'set' and 'list'
```

Operatorlar ikkala tomonda ham to'plam talab qiladi, metodlar esa ikkinchi tomonda ro'yxat yoki boshqa ketma-ketlikni ham qabul qiladi.

### 7.3. To'plam amallari va mantiqiy operatorlar

To'plam amallari siz bilgan mantiqiy operatorlarning (`and`, `or`, `not`) ko'rinishidir. Elementning to'plamga tegishli ekani ikki qiymatli (`True` yoki `False`) savol: `x in A`. To'plam amallari shu ikki savolni birlashtiradi:

| To'plam amali | `x` unga tegishli bo'lishi sharti             |
| ------------- | --------------------------------------------- |
| `A | B`       | `x in A or x in B`                            |
| `A & B`       | `x in A and x in B`                           |
| `A - B`       | `x in A and not (x in B)`                     |
| `A ^ B`       | `(x in A) != (x in B)`, ya'ni faqat bittasida |

Buni sinab ko'ramiz. Quyidagi sikl har bir `x` uchun to'rtta amalning natijasini chiqaradi:

```python
A = {1, 2, 3}
B = {3, 4}

for x in [1, 3, 4, 5]:
    print(x, x in A | B, x in A & B, x in A - B, x in A ^ B)
```

Natija:

```text
1 True False True True
3 True True False False
4 True False False True
5 False False False False
```

| `x` | `x in A` | `x in B` | `A | B` | `A & B` | `A - B` | `A ^ B` |
| --- | -------- | -------- | ------- | ------- | ------- | ------- |
| 1   | Ha       | Yo'q     | Ha      | Yo'q    | Ha      | Ha      |
| 3   | Ha       | Ha       | Ha      | Ha      | Yo'q    | Yo'q    |
| 4   | Yo'q     | Ha       | Ha      | Yo'q    | Yo'q    | Ha      |
| 5   | Yo'q     | Yo'q     | Yo'q    | Yo'q    | Yo'q    | Yo'q    |

Shuni yodda tutish kerak: to'plam amallari `and` va `or` **kalit so'zlari bilan almashtirilmaydi**. `and` va `or` to'plamning o'zini mantiqiy qiymat sifatida ko'radi (bo'sh emas — `True`) va ikki operandning birini qaytaradi:

```python
print({1, 2} and {2, 3})
print({1, 2} or {2, 3})
```

Natija:

```text
{2, 3}
{1, 2}
```

Bu kesishma yoki birlashma emas. To'plamlar uchun `&` va `|` ishlatiladi.

### 7.4. Qism to'plam

Ish e'lonida nomzoddan kerakli ko'nikmalar talab qilinadi. Nomzodda **barcha** talab qilingan ko'nikmalar bormi? Bu "talab qilinganlar to'plami nomzod to'plamining **qismi**mi?" degan savol. Buning uchun `issubset()` metodi yoki `<=` operatori ishlatiladi:

```python
talab = {"python", "sql", "git"}
nomzod_1 = {"python", "sql", "git", "docker"}
nomzod_2 = {"python", "git"}

print(talab <= nomzod_1)
print(talab <= nomzod_2)
print(talab - nomzod_2)
```

Natija:

```text
True
False
{'sql'}
```

Birinchi nomzodda barcha ko'nikmalar bor. Ikkinchisiga `"sql"` yetishmaydi, buni ayirma bilan aniq ko'rsatdik: `talab - nomzod_2` talab qilingan, lekin nomzodda **yo'q** ko'nikmalar.

Boshqa tekshiruvlar:

| Yozilishi                       | Ma'nosi                                               |
| ------------------------------- | ----------------------------------------------------- |
| `A <= B` yoki `A.issubset(B)`   | `A` ning barcha elementlari `B` da bor (qism to'plam) |
| `A < B`                         | `A` qism to'plam, lekin `B` ga teng emas              |
| `A >= B` yoki `A.issuperset(B)` | `B` ning barcha elementlari `A` da bor                |
| `A.isdisjoint(B)`               | Umumiy elementlar yo'q                                |
| `A == B`                        | Elementlari bir xil (tartib ahamiyatsiz)              |

```python
print({1, 2} < {1, 2, 3})
print({1, 2} < {1, 2})
print({1, 2}.isdisjoint({3, 4}))
print({1, 2} == {2, 1})
```

Natija:

```text
True
False
True
True
```

### 7.5. To'plam amallarining tezligi

6.2-bo'limdan bilamizki, to'plamda element borligini tekshirish `hash()` bilan to'g'ridan-to'g'ri katakka murojaat qilishdir. Kesishmani hisoblashda Python odatda **kichikroq** to'plam elementlari bo'ylab yuradi va har birini kattaroq to'plamda shu tez tekshiruv bilan izlaydi. Ro'yxatlarda esa har bir `x in B` kataklarni birma-bir ko'radi.

| A hajmi   | B hajmi | Ro'yxatlar bilan (ichma-ich qidirish)     | To'plamlar bilan (`&`)          |
| --------- | ------- | ----------------------------------------- | ------------------------------- |
| 1 000     | 1 000   | Eng yomon holatda 1 000 000 solishtirish  | Taxminan 1 000 ta tez tekshiruv |
| 1 000 000 | 10      | Eng yomon holatda 10 000 000 solishtirish | Taxminan 10 ta tez tekshiruv    |

#### Amallar yangi to'plam yaratadi

`|`, `&`, `-`, `^` amallari asl to'plamlarni o'zgartirmaydi, **yangi to'plam** qaytaradi (list/tuple qo'llanmasining 4.8-bo'limidagi "yangi ob'ekt qaytaruvchi amal"). Asl to'plamni o'zgartirish kerak bo'lsa, `|=`, `&=`, `-=`, `^=` operatorlari yoki `update()` kabi metodlar ishlatiladi:

```python
a = {1, 2}
b = {2, 3}

c = a | b
print(a, c)

a |= b
print(a)
```

Natija:

```text
{1, 2} {1, 2, 3}
{1, 2, 3}
```

### 7.6. Tipik xatolar

| Xato                                                              | Sababi                                               | To'g'ri yo'li                                |
| ----------------------------------------------------------------- | ---------------------------------------------------- | -------------------------------------------- |
| `A + B` bilan to'plamlarni birlashtirish                          | To'plamlar uchun `+` amali yo'q, `TypeError` chiqadi | `A | B`                                      |
| `A and B` va `A or B` ni kesishma va birlashma deb o'ylash        | `and`, `or` operandlardan birini qaytaradi           | `A & B` va `A | B`                           |
| Operatorga ro'yxat berish: `A | [3]`                              | Operatorlar ikkala tomonda to'plam talab qiladi      | `A.union([3])` yoki `A | set([3])`           |
| `A - B` va `B - A` ni bir xil deb o'ylash                         | Ayirma tartibga bog'liq                              | Kerakli tartibni aniq yozish                 |
| Amal natijasi asl to'plamni o'zgartiradi deb o'ylash              | `A | B` yangi to'plam qaytaradi                      | `A |= B` yoki natijani o'zgaruvchiga saqlash |
| Qism to'plamni tekshirishda `in` ishlatish: `{1, 2} in {1, 2, 3}` | `in` to'plam ichidagi bitta **elementni** tekshiradi | `{1, 2} <= {1, 2, 3}`                        |

`+` xatosi:

```python
print({1, 2} + {3})
```

Natija:

```text
TypeError: unsupported operand type(s) for +: 'set' and 'set'
```

Qism to'plamni `in` bilan tekshirishga urinish:

```python
print({1, 2} in {1, 2, 3})
```

Natija:

```text
TypeError: unhashable type: 'set'
```

Bu xato 2.6-bo'limdagi qoidadan kelib chiqadi: `in` to'plam ichida element qidiradi, elementni qidirish uchun esa `hash()` hisoblanadi, to'plamning o'zi esa xeshlanmaydi.

### Bob bo'yicha xulosa

Ikki to'plam ustida to'rtta asosiy amal bor: birlashma `|`, kesishma `&`, ayirma `-` va simmetrik ayirma `^`. Ulardan faqat ayirma tartibga bog'liq. Bu amallar mantiqiy `or`, `and`, `and not` va "faqat bittasida" shartlariga mos keladi, lekin to'plamlar uchun `and` va `or` emas, aynan `&` va `|` ishlatiladi. Qism to'plam `<=` bilan, tenglik `==` bilan, umumiy element yo'qligi `isdisjoint()` bilan tekshiriladi.

Operatorlar ikkala tomonda to'plam talab qiladi, metodlar (`union`, `intersection`, `difference`) esa istalgan ketma-ketlikni qabul qiladi. Amallar yangi to'plam qaytaradi, asl to'plamni o'zgartirish uchun `|=`, `&=`, `-=`, `^=` ishlatiladi. To'plam amallari hash jadvaliga tayanadi, shuning uchun ro'yxatlardagi ichma-ich sikllarga qaraganda tezroq ishlaydi.

### Nazorat savollari

1. Birlashma, kesishma, ayirma va simmetrik ayirmaning ma'nosini tushuntiring. Qaysi amal tartibga bog'liq?
2. Har bir to'plam amalining mantiqiy ifodasini (`and`, `or`, `not`) yozing.
3. `{1, 2} and {2, 3}` va `{1, 2} & {2, 3}` natijalari nima uchun farq qiladi?
4. Operatorlar (`|`, `&`) va metodlar (`union`, `intersection`) orasida qanday farq bor?
5. `<=`, `<` va `isdisjoint()` nimani tekshiradi?
6. Nima uchun to'plam amallari ro'yxatlar ustidagi ichma-ich sikllardan tezroq ishlaydi?

### Amaliy topshiriqlar

**1-topshiriq.** Ikki do'stlar to'plamini o'zingiz tuzing (har birida kamida 4 ta ism). Umumiy do'stlarni, ikkalasining barcha do'stlarini va har birining faqat o'ziga tegishli do'stlarini toping.

**2-topshiriq.** `A = {1, 2, 3, 4}` va `B = {3, 4, 5, 6}` uchun beshta amalni bajaring va natijalarni chiqaring: `A | B`, `A & B`, `A - B`, `B - A`, `A ^ B`. Natijalar `{1, 2, 3, 4, 5, 6}`, `{3, 4}`, `{1, 2}`, `{5, 6}`, `{1, 2, 5, 6}` bo'lishi kerak.

**3-topshiriq.** Uch to'garak a'zolari berilgan: `shaxmat = {"Ali", "Vali", "Zara", "Sardor"}`, `suzish = {"Vali", "Madina", "Sardor"}`, `rasm = {"Zara", "Madina", "Jasur"}`. Toping: kamida bitta to'garakka qatnashganlar (`6` kishi); shaxmat va suzish ikkalasiga qatnashganlar (`{'Vali', 'Sardor'}`); faqat shaxmatga qatnashganlar (`{'Ali'}`).

**4-topshiriq.** Ish e'loni uchun talab qilinadigan ko'nikmalar `{"python", "sql", "git"}`. Uch nomzodning ko'nikmalar to'plamlarini o'zingiz tuzing. Har bir nomzod uchun mos kelishini va yetishmaydigan ko'nikmalarni chiqaring.

**5-topshiriq.** 3-topshiriqdagi to'garaklar uchun **kamida ikkita** to'garakka qatnashganlarni toping. Natija `{'Vali', 'Sardor', 'Zara', 'Madina'}` bo'lishi kerak. Maslahat: uchta kesishmani birlashtiring.

**6-topshiriq.** `{1, 2} and {2, 3}` va `{1, 2} & {2, 3}` natijalari nima uchun farq qiladi? Javobingizni mantiqiy operatorlarning ishlash qoidasi bilan bog'lab tushuntiring.

**7-topshiriq.** Quyidagi kod natijasini avval o'zingiz taxmin qiling, keyin dasturni ishga tushirib tekshiring.

```python
A = {1, 2, 3, 4}
B = {3, 4, 5}

print(A - B, B - A, A & B)
print(sorted(A ^ B))
print(A <= B)
```

## 8-bob. Lug'at va to'plam generatorlari

### Bobning maqsadi

Ushbu bobda lug'at va to'plam generatorlari, kalit–qiymat juftligini almashtirish kabi tipik qoliplar hamda generator bilan oddiy siklni tanlash mezonlari o'rganiladi. Bob yakunida talaba sikl bilan lug'at yig'ish kodini lug'at generatoriga aylantira olishi, to'plam generatorini yoza olishi va qaysi holatda oddiy sikl ma'qulroq ekanini asoslay olishi kerak.

### 8.1. Lug'atni yig'ishning qisqa yozuvi

O'yin inventarida buyumlar va ularning narxi bor. Bozorda narxlar ikki baravar oshdi, **yangi** narxlar lug'atini yaratish kerak. Sikl bilan:

```python
inventar = {"qilich": 100, "qalqon": 80, "dori": 15}

yangi = {}

for nom, narx in inventar.items():
    yangi[nom] = narx * 2

print(yangi)
```

Natija:

```text
{'qilich': 200, 'qalqon': 160, 'dori': 30}
```

List/tuple qo'llanmasining 8-bo'limida ro'yxat generatorini o'rgangan edik. Lug'at uchun ham xuddi shunday yozuv bor: kvadrat qavs o'rniga figurali qavs, ifoda o'rniga `kalit: qiymat` juftligi yoziladi.

```python
inventar = {"qilich": 100, "qalqon": 80, "dori": 15}

yangi = {nom: narx * 2 for nom, narx in inventar.items()}

print(yangi)
```

Natija avvalgisi bilan bir xil:

```text
{'qilich': 200, 'qalqon': 160, 'dori': 30}
```

Sikl qismlari generatordagi o'rniga quyidagicha to'g'ri keladi:

| Siklda                               | Lug'at generatorida                                           |
| ------------------------------------ | ------------------------------------------------------------- |
| `yangi = {}`                         | Figurali qavs ochiladi: natija yangi lug'at bo'ladi           |
| `yangi[nom] = narx * 2`              | `nom: narx * 2` juftligi **eng boshiga** yoziladi             |
| `for nom, narx in inventar.items():` | `for nom, narx in inventar.items()` juftlikdan keyin yoziladi |
| `if shart:`                          | `if shart` eng oxirida yoziladi                               |

Umumiy ko'rinishi:

```text
{kalit: qiymat  for element in ketma-ketlik  if shart}
```

**Xotira nuqtai nazaridan.** Generator ham yangi hash jadvalini yaratib, uni juftlik-juftlik to'ldirib boradi. Asl lug'at o'zgarmaydi. Bir xil kalit qayta uchrasa, 4.1-bo'limdagi qoida ishlaydi: yangi qiymat eskisini **almashtiradi**.

### 8.2. Shartli generatorlar va tipik qoliplar

**Tanlash (filtr).** `if` oxirida yoziladi va faqat shartni qanoatlantirgan juftliklar natijaga kiradi:

```python
inventar = {"qilich": 100, "qalqon": 80, "dori": 15}

print({nom: narx for nom, narx in inventar.items() if narx >= 50})
```

Natija:

```text
{'qilich': 100, 'qalqon': 80}
```

**Ikki xil qiymatdan birini tanlash.** `if-else` qiymat ifodasining ichida, boshida yoziladi (list/tuple qo'llanmasining 8.3-bo'limidagi qoida):

```python
inventar = {"qilich": 100, "qalqon": 80, "dori": 15}

print({nom: ("qimmat" if narx >= 50 else "arzon") for nom, narx in inventar.items()})
```

Natija:

```text
{'qilich': 'qimmat', 'qalqon': 'qimmat', 'dori': 'arzon'}
```

**Ketma-ketlikdan lug'at.** Manba lug'at bo'lishi shart emas. Ro'yxatdagi har bir so'z uchun uning uzunligini saqlaymiz:

```python
print({s: len(s) for s in ["olma", "nok", "banan"]})
```

Natija:

```text
{'olma': 4, 'nok': 3, 'banan': 5}
```

**Ikki parallel ro'yxatdan lug'at.** 1-bobdagi ikki ro'yxat (ismlar va raqamlar) muammosiga qaytamiz. Indeks yordamida ularni bitta lug'atga birlashtirish mumkin:

```python
ismlar = ["Ali", "Vali"]
raqamlar = ["901112233", "935556677"]

kontaktlar = {ismlar[i]: raqamlar[i] for i in range(len(ismlar))}

print(kontaktlar)
```

Natija:

```text
{'Ali': '901112233', 'Vali': '935556677'}
```

**Kalit va qiymatni almashtirish.** Ba'zan teskari qidirish kerak: qiymat bo'yicha kalitni topish. Buning uchun juftliklarni teskari yozamiz:

```python
id_lar = {"qilich": 1, "qalqon": 2, "dori": 3}

teskari = {v: k for k, v in id_lar.items()}

print(teskari)
print(teskari[2])
```

Natija:

```text
{1: 'qilich', 2: 'qalqon', 3: 'dori'}
qalqon
```

Bunda ikki shart bajarilishi kerak: qiymatlar **noyob** bo'lishi (aks holda ba'zi juftliklar yo'qoladi) va **xeshlanadigan** bo'lishi (chunki endi ular kalit bo'ladi, 2.6-bo'lim).

### 8.3. To'plam generatori

To'plam generatori ham figurali qavsda yoziladi, lekin ichida **bitta ifoda** turadi, `kalit: qiymat` juftligi emas:

```text
{ifoda  for element in ketma-ketlik  if shart}
```

Natija to'plam bo'lgani uchun takrorlanuvchilar o'z-o'zidan yo'qoladi. Avtomobil raqamlarida hududni bildiruvchi dastlabki ikki belgini ajratib, nechta turli hudud borligini topamiz. Satrdan kesim olish ro'yxatdagi kabi ishlaydi (list/tuple qo'llanmasining 3.3-bo'limi):

```python
raqamlar = ["01A123BC", "10B456DE", "01C789FG", "10A111HI", "01B222JK"]

hududlar = {r[:2] for r in raqamlar}

print(sorted(hududlar))
print(len(hududlar))
```

Natija:

```text
['01', '10']
2
```

5 ta raqamdan 2 ta noyob hudud kodi chiqdi. Boshqa misol: manfiy va musbat sonlarning kvadratlaridan takrorsiz to'plam:

```python
kvadratlar = {x * x for x in range(-3, 4)}

print(sorted(kvadratlar))
```

Natija:

```text
[0, 1, 4, 9]
```

`-3` va `3` bir xil kvadrat berdi, shuning uchun u to'plamda bir marta qoldi.

Uch turdagi generatorni taqqoslaymiz:

| Natija turi | Yozilishi            | Misol                         |
| ----------- | -------------------- | ----------------------------- |
| Ro'yxat     | `[ifoda for x in m]` | `[len(s) for s in sozlar]`    |
| Lug'at      | `{k: v for x in m}`  | `{s: len(s) for s in sozlar}` |
| To'plam     | `{ifoda for x in m}` | `{len(s) for s in sozlar}`    |

Bir xil manbaning o'zidan uchala natijani olish mumkin:

```python
sozlar = ["olma", "nok", "uzum", "banan"]

print([len(s) for s in sozlar])
print({s: len(s) for s in sozlar})
print(sorted({len(s) for s in sozlar}))
```

Natija:

```text
[4, 3, 4, 5]
{'olma': 4, 'nok': 3, 'uzum': 4, 'banan': 5}
[3, 4, 5]
```

Ro'yxatda takrorlar saqlanadi, lug'atda har bir so'z o'z uzunligi bilan juftlik bo'ladi, to'plamda esa faqat noyob uzunliklar qoladi.

### 8.4. Qachon generator, qachon oddiy sikl?

List/tuple qo'llanmasidagi qoida lug'at va to'plam uchun ham amal qiladi: generator **bir qatorga sig'sa va bir qarashda tushunarli bo'lsa**, ishlating.

| Generator qulay                                         | Oddiy sikl qulay                                                                              |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Bitta ifoda bilan yangi lug'at yoki to'plam yig'ilganda | Har qadamda bir nechta amal bajarilganda                                                      |
| Shart oddiy bo'lganda (bitta `if`)                      | Shartlar murakkab yoki ichma-ich bo'lganda                                                    |
| Natija yangi tuzilma bo'lganda                          | Maqsad tuzilma yaratish emas, boshqa ish bo'lganda (`print`, qiymatni o'zgartirish)           |
| Kalit va qiymat bitta ifodadan hisoblanganda            | Qiymatning o'zi murakkab hisob (masalan, ro'yxatga qo'shib borish, 5.2-bo'lim) talab qilganda |

Masalan, 5.2-bo'limdagi guruhlash masalasida har bir kalit ostida **ro'yxat yig'ilib boradi**. Buni bitta lug'at generatori bilan qulay yozib bo'lmaydi, oddiy sikl ancha tushunarli.

### 8.5. Tipik xatolar

| Xato                                                                     | Sababi                                                                  | To'g'ri yo'li                                                                         |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Takroriy kalitlar paydo bo'lishini hisobga olmaslik                      | Generator jimgina oxirgi qiymatni qoldiradi, ba'zi juftliklar yo'qoladi | Kalitlarning noyobligini tekshirish yoki qiymat sifatida ro'yxat yig'ish (sikl bilan) |
| Teskari lug'atda qiymat ro'yxat bo'lishi: `{v: k for k, v in d.items()}` | Ro'yxat xeshlanmaydi, `TypeError` chiqadi                               | Qiymatlarni kortejga aylantirish yoki teskarilamaslik                                 |
| `{k: v for k, v in d}` (`items()` unutilgan)                             | Sikl faqat kalitlarni beradi, kalitni ikkiga ajratib bo'lmaydi          | `for k, v in d.items()`                                                               |
| Ikki nuqtani unutish: `{nom, narx for ...}`                              | Bu lug'at emas, `SyntaxError` chiqadi                                   | `{nom: narx for ...}`                                                                 |
| Bo'sh `{}` ni to'plam generatori deb o'ylash                             | `{}` bo'sh lug'at                                                       | Bo'sh to'plam uchun `set()`                                                           |
| Juda murakkab, uzun generator yozish                                     | O'qish qiyinlashadi                                                     | Oddiy siklga qaytish                                                                  |

Takroriy kalitlar xatosi:

```python
sozlar = ["olma", "nok", "uzum", "banan"]

print({len(s): s for s in sozlar})
```

Natija:

```text
{4: 'uzum', 3: 'nok', 5: 'banan'}
```

`"olma"` va `"uzum"` bir xil uzunlikka ega (4), shuning uchun `"olma"` yo'qoldi. 5.2-bo'limdagi guruhlash ularning ikkalasini ham saqlagan edi.

Teskari lug'atda ro'yxat qiymat:

```python
d = {"a": [1, 2]}

print({v: k for k, v in d.items()})
```

Natija:

```text
TypeError: unhashable type: 'list'
```

### Bob bo'yicha xulosa

Lug'at generatori `{kalit: qiymat for element in ketma-ketlik if shart}` ko'rinishida yoziladi va yangi lug'at yaratadi. To'plam generatori `{ifoda for element in ketma-ketlik if shart}` ko'rinishida yoziladi va takrorlarni o'z-o'zidan yo'qotadi. `if` tanlash uchun oxirida, `if-else` esa ikki xil qiymat tanlash uchun qiymat ifodasi ichida yoziladi.

Teskari lug'at (`{v: k for k, v in d.items()}`) uchun qiymatlar noyob va xeshlanadigan bo'lishi kerak. Generator manbani o'zgartirmaydi, takroriy kalit qayta uchrasa, oxirgi qiymat qoladi. Qiymat murakkab hisob talab qilsa (masalan, guruhlash uchun ro'yxat yig'ish), oddiy sikl tushunarliroq bo'ladi.

### Nazorat savollari

1. Sikl bilan lug'at yig'ish kodining qismlari lug'at generatorida qayerga ko'chadi?
2. Lug'at generatori va to'plam generatori yozilishi bo'yicha qanday ajratiladi?
3. `if` va `if-else` generatorda qayerda yoziladi va nima uchun?
4. Teskari lug'at (`{v: k for k, v in d.items()}`) qachon ma'lumotni yo'qotadi yoki xato beradi?
5. Qanday holatda generator o'rniga oddiy sikl yozish ma'qul?

### Amaliy topshiriqlar

**1-topshiriq.** 1 dan 5 gacha sonlar va ularning kvadratlari lug'atini generator bilan yarating. Natija `{1: 1, 2: 4, 3: 9, 4: 16, 5: 25}` bo'lishi kerak.

**2-topshiriq.** `{"qilich": 100, "qalqon": 80, "dori": 15}` inventaridan narxi 50 va undan yuqori buyumlarni ajrating, so'ng barcha narxlarni ikki baravar oshirilgan lug'at yarating.

**3-topshiriq.** `{"qilich": 1, "qalqon": 2, "dori": 3}` lug'atining kalit va qiymatlarini almashtiring. So'ng `{"a": 1, "b": 1}` uchun xuddi shuni bajaring va nima uchun natijada faqat bitta juftlik qolganini tushuntiring.

**4-topshiriq.** `["olma", "nok", "uzum", "banan"]` so'zlaridan ikki natija oling: lug'at (`so'z: uzunligi`) va noyob uzunliklar to'plami. Natijalar `{'olma': 4, 'nok': 3, 'uzum': 4, 'banan': 5}` va `[3, 4, 5]` (tartiblangan) bo'lishi kerak.

**5-topshiriq.** 5.2-bo'limdagi guruhlash masalasini (so'zlarni uzunligi bo'yicha guruhlash) bitta lug'at generatori bilan yozishga urinib ko'ring. Nima uchun oddiy generator yetarli emas? Natijani oddiy sikl bilan solishtiring.

**6-topshiriq.** Quyidagi sikl kodini lug'at generatoriga aylantiring: `d = {}`, `for x in range(10):`, `if x % 2 == 0:`, `d[x] = x * x`. Natija `{0: 0, 2: 4, 4: 16, 6: 36, 8: 64}` bo'lishi kerak. Keyin teskarisini bajaring: `{s: len(s) for s in sozlar if len(s) > 3}` generatorini oddiy sikl bilan yozing.

**7-topshiriq.** Quyidagi kod natijasini avval o'zingiz taxmin qiling, keyin dasturni ishga tushirib tekshiring.

```python
d = {"a": 1, "b": 2, "c": 1}

print({v: k for k, v in d.items()})
print({k: v * 2 for k, v in d.items() if v == 1})
```

## 9-bob. To'rt tuzilmani taqqoslash: list, tuple, dict, set

### Bobning maqsadi

Ushbu bobda ro'yxat, kortej, lug'at va to'plamning xotirada tuzilishi, ularning asosiy farqlari, aniq vaziyatda tuzilmani tanlash qoidasi hamda tuzilmalarni bir-biriga o'tkazish va birga ishlatish usullari o'rganiladi. Bob yakunida talaba to'rt tuzilmani taqqoslay olishi, berilgan masala uchun mos tuzilmani asoslab tanlay olishi va tuzilmalarni bir-biriga o'tkazishda nima yo'qolishini tushuntira olishi kerak.

### 9.1. Ma'lumot uchun tuzilma tanlash savollari

Endi bizda to'rtta tuzilma bor. Yangi ma'lumot kelganda uni qaysi biriga joylash kerak? Tanlashdan oldin to'rtta savolga javob izlaymiz:

1. **Elementni qanday topamiz?** Tartib raqami bilanmi, nomi (kaliti) bilanmi yoki faqat "bormi yo'qmi" deb tekshiramizmi?
2. **Takrorlanuvchi qiymatlar kerakmi?**
3. **Tartib muhimmi?**
4. **Ma'lumot keyin o'zgaradimi?**

Bir xil to'rtta mahsulotni uchta tuzilmada saqlab, farqlarni ko'ramiz:

```python
r = ["non", "sut", "non", "tuxum"]
t = tuple(r)
s = set(r)

print(len(r), len(t), len(s))
print(r[0], t[0])
```

Natija:

```text
4 4 3
non non
```

Ro'yxat va kortej takrorlanuvchi `"non"` ni ikki marta saqlaydi va indeks bo'yicha murojaatni qo'llab-quvvatlaydi. To'plam esa uni bir marta saqlab, indeksga ega emas:

```python
s = {"non", "sut", "tuxum"}

print(s[0])
```

Natija:

```text
TypeError: 'set' object is not subscriptable
```

Bu farqlar tasodifiy emas: ular tuzilmalarning xotirada qanday joylashganidan kelib chiqadi.

### 9.2. Ikki xotira oilasi

To'rt tuzilma xotirada ikki xil usulda tuzilgan:

```text
Ketma-ket kataklar (list, tuple):

   [ ref0 | ref1 | ref2 | ref3 ]      katak manzili = boshlang'ich + indeks × o'lcham

Hash jadvali (dict, set):

   [ — | (k, v) | — | (k, v) | — | — ]   katak raqami = hash(kalit) % jadval uzunligi
```

- **Ro'yxat va kortej** (2-bo'lim, list/tuple qo'llanmasi): kataklar ketma-ket, har biriga tartib raqami (indeks) mos keladi. Kortejda bu kataklar yaratilgandan keyin qotirib qo'yiladi.
- **Lug'at va to'plam** (2 va 6-boblar): kataklar hash qiymatiga qarab taqsimlanadi. Lug'at katakda kalit va qiymatni, to'plam esa faqat elementni saqlaydi.

Shu ikki oiladan to'rtta tuzilmaning xususiyatlari kelib chiqadi:

| Xotira modeli      | Nimani beradi                                                 | Nimani berolmaydi                                                     |
| ------------------ | ------------------------------------------------------------- | --------------------------------------------------------------------- |
| Ketma-ket kataklar | Indeks, tartib, takrorlanuvchi elementlar, kesim              | Tez qidirish (qiymat bo'yicha kataklar birma-bir ko'riladi)           |
| Hash jadvali       | Qidirish va `in` tekshiruvi `hash()` bilan to'g'ridan-to'g'ri | Indeks, kesim, tartib raqami; elementlar xeshlanadigan bo'lishi shart |

### 9.3. Katta taqqoslash jadvali

| Mezon                                                    | Ro'yxat (`list`)             | Kortej (`tuple`)                | Lug'at (`dict`)                           | To'plam (`set`)                      |
| -------------------------------------------------------- | ---------------------------- | ------------------------------- | ----------------------------------------- | ------------------------------------ |
| Yozilishi                                                | `[1, 2, 3]`                  | `(1, 2, 3)`                     | `{"a": 1, "b": 2}`                        | `{1, 2, 3}`                          |
| Bo'sh holati                                             | `[]`                         | `()`                            | `{}`                                      | `set()`                              |
| Xotira modeli                                            | Ketma-ket kataklar           | Ketma-ket kataklar (qotirilgan) | Hash jadvali (kalit + qiymat)             | Hash jadvali (faqat element)         |
| Elementga murojaat                                       | Indeks: `r[0]`               | Indeks: `t[0]`                  | Kalit: `d["a"]`                           | Yo'q, faqat borligi tekshiriladi     |
| Tartib                                                   | Saqlanadi                    | Saqlanadi                       | Qo'shilish tartibi saqlanadi, indeks yo'q | Kafolatlanmaydi                      |
| Takrorlanuvchi qiymatlar                                 | Mumkin                       | Mumkin                          | Kalit noyob, qiymat takrorlanishi mumkin  | Mumkin emas                          |
| O'zgaruvchanlik                                          | O'zgaruvchan                 | O'zgarmas                       | O'zgaruvchan                              | O'zgaruvchan                         |
| Kesim                                                    | Ha                           | Ha                              | Yo'q                                      | Yo'q                                 |
| `in` tekshiruvi                                          | Kataklarni birma-bir ko'radi | Kataklarni birma-bir ko'radi    | Kalit bo'yicha tez                        | Tez                                  |
| Elementga talab                                          | Istalgan tur                 | Istalgan tur                    | Kalit xeshlanadigan bo'lishi kerak        | Element xeshlanadigan bo'lishi kerak |
| Xotira                                                   | Kam                          | Eng kam                         | Ko'p                                      | Ko'p                                 |
| Boshqa lug'at kaliti yoki to'plam elementi bo'la oladimi | Yo'q                         | Ha (ichi o'zgarmas bo'lsa)      | Yo'q                                      | Yo'q                                 |

Oxirgi qatordagi "yo'q" lar `TypeError` beradi:

```python
print({{"a": 1}: 2})
```

```text
TypeError: unhashable type: 'dict'
```

```python
print({{1, 2}})
```

```text
TypeError: unhashable type: 'set'
```

### 9.4. Aniq vaziyatda tuzilmani tanlash

Tanlash uchun quyidagi tartibda savollar beriladi:

1. Ma'lumotni **nomi yoki kodi bo'yicha** topish kerakmi (ism → raqam, so'z → soni)? **Ha**: lug'at.
2. Faqat **"bormi yo'qmi"** tekshirish, takrorsizlik yoki to'plamlar o'rtasida amallar (kesishma, ayirma) kerakmi? **Ha**: to'plam.
3. Aks holda ma'lumot **tartibli ketma-ketlik**. U dastur davomida **o'zgaradimi**? **Ha**: ro'yxat. **Yo'q**: kortej.

Aniq vaziyatlar:

| Vaziyat                                                      | Tanlov                  | Sababi                                                             |
| ------------------------------------------------------------ | ----------------------- | ------------------------------------------------------------------ |
| Foydalanuvchi kiritgan sonlarni yig'ish, tartib muhim        | Ro'yxat                 | Soni noma'lum, qo'shib boriladi, tartib saqlanadi                  |
| Nuqta koordinatalari `(x, y)`, sana `(yil, oy, kun)`         | Kortej                  | Qat'iy yozuv, tasodifan o'zgarmasligi kerak                        |
| Haftaning kunlari nomlari                                    | Kortej                  | Hech qachon o'zgarmaydi                                            |
| Telefon kitobi: ism → raqam                                  | Lug'at                  | Nomi bo'yicha topish                                               |
| Matndagi so'zlar chastotasi                                  | Lug'at                  | So'z → soni                                                        |
| O'yin xaritasi: koordinata → buyum                           | Lug'at (kalit — kortej) | Koordinata bo'yicha topish, koordinata esa o'zgarmas               |
| Elektron pochta ro'yxatiga yozilganlar                       | To'plam                 | Har bir manzil bir marta, tez tekshiruv                            |
| Ikki guruhning umumiy a'zolari                               | To'plam                 | `&` amali                                                          |
| Parolda taqiqlangan so'zlar ro'yxati                         | To'plam                 | Tez `in` tekshiruvi, tartib kerak emas                             |
| Buyurtmalar, har birida nomli maydonlar                      | Lug'atlar ro'yxati      | Ro'yxat kengayadi, har bir yozuv nomli maydonli                    |
| Manzillar yo'nalishi (tartib bilan)                          | Ro'yxat                 | Tartib muhim, takrorlanishi mumkin                                 |
| Birinchi uchragan tartibni saqlab, takrorlarni olib tashlash | Ro'yxat + to'plam       | Natija ro'yxatda, ko'rilganlar to'plamda (6-bobning 4-topshirig'i) |

### 9.5. Tuzilmalarni bir-biriga o'tkazish

Bir tuzilmadan ikkinchisiga o'tish uchun tuzilma nomi funksiya sifatida chaqiriladi: `list(...)`, `tuple(...)`, `set(...)`, `dict(...)`. O'tish **yangi ob'ekt** yaratadi va ba'zan ma'lumotning bir qismini yo'qotadi.

```python
d = {"a": 1, "b": 2}

print(list(d))
print(list(d.values()))
print(list(d.items()))
print(dict(list(d.items())) == d)
print(sorted(set(d)))
```

Natija:

```text
['a', 'b']
[1, 2]
[('a', 1), ('b', 2)]
True
['a', 'b']
```

`list(d)` va `set(d)` lug'atning **kalitlarini** beradi. Juftliklarni ro'yxatga aylantirib, so'ng `dict()` bilan qayta lug'atga qaytarish mumkin, ma'lumot yo'qolmaydi. Boshqa yo'nalishda esa yo'qotish bo'ladi:

```python
sonlar = [3, 1, 3, 2]

print(tuple(sonlar))
print(len(sonlar), len(set(sonlar)))
print(sorted(set(sonlar)))
```

Natija:

```text
(3, 1, 3, 2)
4 3
[1, 2, 3]
```

| O'tish                        | Nima yo'qoladi?                                        |
| ----------------------------- | ------------------------------------------------------ |
| Ro'yxat → kortej              | Hech narsa (faqat o'zgaruvchanlik)                     |
| Kortej → ro'yxat              | Hech narsa (o'zgaruvchan bo'ladi)                      |
| Ro'yxat yoki kortej → to'plam | Takrorlar va tartib                                    |
| To'plam → ro'yxat             | Hech narsa yo'qolmaydi, lekin tartib tasodifiy bo'ladi |
| Lug'at → ro'yxat (`list(d)`)  | Qiymatlar (faqat kalitlar qoladi)                      |
| Lug'at → `list(d.items())`    | Hech narsa                                             |
| Juftliklar ro'yxati → lug'at  | Takroriy kalitlar: oxirgi qiymat qoladi                |

### 9.6. Tuzilmalarni birga ishlatish

Haqiqiy masalalarda tuzilmalar ko'pincha bir-birining ichiga joylanadi. Eng ko'p uchraydigan qoliplar:

| Qolip                                   | Misol                              | Qachon qulay                                    |
| --------------------------------------- | ---------------------------------- | ----------------------------------------------- |
| Lug'atlar ro'yxati                      | `[{"id": 1, ...}, {"id": 2, ...}]` | Nomli maydonli yozuvlar to'plami (5.4-bo'lim)   |
| Kortejlar ro'yxati                      | `[("Ali", 19), ("Vali", 20)]`      | O'rni ma'no beradigan qisqa yozuvlar            |
| Kalit — ro'yxat (lug'at ichida ro'yxat) | `{4: ["olma", "uzum"]}`            | Guruhlash (5.2-bo'lim)                          |
| Kalit — lug'at (ichma-ich lug'at)       | `{"Toshkent": {"harorat": 20}}`    | Obyekt → uning maydonlari (5.3-bo'lim)          |
| Kalit — kortej                          | `{(2, 3): "xazina"}`               | Murakkab kalit, masalan koordinata (3.5-bo'lim) |
| Kalit — to'plam                         | `{"p1": {"python", "set"}}`        | Har bir obyektga noyob belgilar to'plami        |

Oxirgi qolipni ko'rib chiqamiz. Blog yozuvlariga teglar biriktirilgan: har bir yozuv uchun teglar **to'plami** (takrorlanmaydi, tartib kerak emas). Teglar bo'yicha qidirish va yozuvlarni solishtirish to'plam amallari bilan oson bajariladi:

```python
postlar = {"p1": {"python", "set"}, "p2": {"python", "dict"}, "p3": {"c++"}}

print([nom for nom, t in postlar.items() if "python" in t])
print(sorted(postlar["p1"] & postlar["p2"]))
print(sorted(postlar["p1"] | postlar["p2"]))
```

Natija:

```text
['p1', 'p2']
['python']
['dict', 'python', 'set']
```

Bu yerda uchta tuzilma birga ishladi: lug'at (yozuv nomi → teglar), to'plam (teglar to'plami) va ro'yxat generatori (natijalarni yig'ish). Har bir tuzilma o'z vazifasini bajaryapti: kalit bo'yicha topish, noyoblik va to'plam amallari, tartibli natija.

### 9.7. Tipik xatolar

| Xato                                                                | Sababi                                                                        | To'g'ri yo'li                                                   |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Hamma narsa uchun ro'yxat ishlatish                                 | Qidirish va takrorsizlik kerak bo'lganda ro'yxat kataklarni birma-bir ko'radi | Qidirish uchun lug'at, takrorsizlik uchun to'plam               |
| Tartib kerak bo'lganda to'plamdan foydalanish                       | To'plam tartibni saqlamaydi                                                   | Ro'yxat yoki ro'yxat + to'plam birikmasi                        |
| Takrorlanuvchi ma'lumotni to'plamga o'tkazib, qiymatlarni yo'qotish | `set()` takrorlarni olib tashlaydi                                            | Sanash kerak bo'lsa, chastota lug'ati (5.1-bo'lim)              |
| Lug'at yoki to'plamni kalit (element) qilish                        | Ular o'zgaruvchan, xeshlanmaydi                                               | Ma'lumotni kortejga aylantirib, kortejni kalit (element) qilish |
| `{}` ni bo'sh to'plam deb o'ylash                                   | `{}` bo'sh lug'at                                                             | `set()`                                                         |
| Lug'at va to'plamda indeks yoki kesim ishlatish                     | Hash jadvalida tartib raqami yo'q                                             | Lug'atda kalit, to'plamda `in`                                  |
| O'zgarmas ma'lumot uchun ro'yxat tanlash                            | Tasodifan o'zgartirish xavfi                                                  | Kortej                                                          |

Bo'sh `{}` xatosi (6.3-bo'limdagi qoidani eslang):

```python
x = {}

print(type(x))
```

Natija:

```text
<class 'dict'>
```

### Bob bo'yicha xulosa

Ro'yxat va kortej xotirada ketma-ket kataklar sifatida saqlanadi: ular indeks, tartib va takrorlanuvchi elementlar beradi, lekin qiymat bo'yicha qidirish sekin. Lug'at va to'plam hash jadvali: ular tez qidirishni beradi, lekin indeks va tartib raqami yo'q, kalit (element) esa xeshlanadigan bo'lishi kerak. Lug'at va to'plam xotirani tezlikka almashtiradi, shuning uchun ko'proq xotira egallaydi.

Tanlash tartibi quyidagicha: nomi bo'yicha topish kerak bo'lsa, lug'at; "bormi yo'qmi", takrorsizlik yoki to'plam amallari kerak bo'lsa, to'plam; aks holda o'zgaradigan ma'lumot uchun ro'yxat, o'zgarmaydigan uchun kortej. Tuzilmalar `list()`, `tuple()`, `set()` va `dict()` bilan bir-biriga o'tkaziladi: bunda yangi ob'ekt yaratiladi, ba'zan esa ma'lumot (takrorlar, tartib, qiymatlar) yo'qoladi. Tuzilmalar bir-birining ichida ham ishlatiladi: lug'atlar ro'yxati, kalit — ro'yxat, kalit — to'plam, kalit — kortej.

### Nazorat savollari

1. Ro'yxat, kortej, lug'at va to'plam xotirada qanday ikki oilaga bo'linadi? Bundan qanday xususiyatlar kelib chiqadi?
2. Ma'lumot uchun tuzilma tanlash tartibini (savollar ketma-ketligini) tushuntiring.
3. `list()`, `tuple()`, `set()` va `dict()` bilan o'tkazishlarda nima yo'qolishi mumkin?
4. Qaysi tuzilmalar lug'at kaliti yoki to'plam elementi bo'la oladi va qaysilari bo'la olmaydi?
5. Quyidagi vaziyatlar uchun tuzilmani tanlang va sababini yozing: sana, telefon kitobi, noyob elektron pochtalar, yo'l bo'yidagi shaharlar tartib bilan, o'yin xaritasi.
6. Lug'at ichida to'plam qachon qulay? Misol keltiring.

### Amaliy topshiriqlar

**1-topshiriq.** Quyidagi vaziyatlar uchun tuzilmani tanlang va sababini yozing: (a) xarid savati (tovar va soni); (b) oylarning nomlari; (c) mehmonxona mehmonlari ro'yxatiga yozilgan noyob telefon raqamlari; (d) yo'l bo'yidagi shaharlar tartib bilan; (e) valyuta nomi → kurs; (f) chek qatorlari (tovar, narx, soni).

**2-topshiriq.** Quyidagi kod nima chiqarishini avval taxmin qiling, keyin tekshiring: `print(len(set([1, 1, 2, 2, 3])))`, `print(list("salom"))`, `print(tuple({"a": 1, "b": 2}))`.

**3-topshiriq.** So'zlar ro'yxati berilgan: `["salom", "dunyo", "salom", "python", "dunyo", "salom"]`. Quyidagilarni toping: noyob so'zlar soni (to'plam bilan), har bir so'zning chastotasi (lug'at bilan), eng ko'p uchragan so'z.

**4-topshiriq.** `a = [5, 3, 8, 3, 1]` va `b = [3, 1, 9]` ro'yxatlari berilgan. `a` dagi tartibni saqlab, `b` da ham bor elementlarni toping. Tez tekshiruv uchun `b` ni oldindan to'plamga aylantiring. Natija `[3, 3, 1]` bo'lishi kerak. So'ng takrorlarsiz variantini toping: `[3, 1]`.

**5-topshiriq.** 1 000 000 ta elementli ma'lumotda 1 000 ta qiymat qidirilmoqda. Ro'yxatda, to'plamda va lug'atda eng yomon holatda nechta solishtirish/tekshiruv kerak? Javobingizni 1.3, 2.5 va 6.2-bo'limlardagi xotira modeliga tayanib bering.

**6-topshiriq.** Kichik kutubxona dasturi uchun ma'lumotlarni loyihalang: kitoblar (nomi, muallifi, yili), a'zolar (ismi, olgan kitoblari), mavjud kitoblar nomlari to'plami. Har bir qism uchun tuzilmani tanlab, sababini asoslang va ma'lumotning namunaviy ko'rinishini yozing.

## 10-bob. Amaliy masalalar yechimi

### Bobning maqsadi

Ushbu bobda oldingi boblarda o'rganilgan lug'at va to'plam vositalari ro'yxat, kortej, sikllar va shartli operatorlar bilan birga qo'llanilgan oltita to'liq yechilgan masala ko'rib chiqiladi. Bob yakunida talaba masala shartiga qarab ma'lumotni mos tuzilmada ifodalay olishi, bir dasturda turli tuzilmalarni birlashtira olishi va dastur natijasini oldindan qo'lda hisoblab, so'ng tekshira olishi kerak.

### 10.1. Masalani yechish tartibi

Har bir masalani quyidagi to'rt qadamda yechamiz:

1. **Ma'lumotni ifodalash.** Har bir qiymat qaysi tuzilmada saqlanadi? 9.4-bo'limdagi savollar tartibidan foydalaning: nomi bo'yicha topish kerakmi (lug'at)? Faqat "bormi yo'qmi" yoki takrorsizlik kerakmi (to'plam)? Aks holda, o'zgaradimi (ro'yxat) yoki yo'qmi (kortej)?
2. **Kerakli amalni aniqlash.** Sanash, guruhlash, qidirish, solishtirish yoki o'zgartirish?
3. **Kodni yozish.** Avval oddiy sikl bilan, keyin kerak bo'lsa generatorga o'tkazish.
4. **Tekshirish.** Natijani qo'lda hisoblab, dastur chiqargan natija bilan solishtirish.

### 10.2. 1-masala: restoran buyurtmasi

**Shart.** Restoran menyusi: `osh` — 35000, `lag'mon` — 28000, `choy` — 5000, `somsa` — 9000 so'm. Mijoz quyidagi taomlarni buyurtma qildi: `["osh", "choy", "osh", "pitsa", "somsa", "choy"]`. Toping: har bir taomdan nechta buyurtma qilinganini, umumiy summani va menyuda yo'q taomlarni.

**Tahlil.** Menyu — taom nomi bo'yicha narxni topish, ya'ni **lug'at**. Buyurtma — takrorlanuvchi, tartibli qiymatlar, ya'ni **ro'yxat**. Taomlar sonini **chastota lug'ati** bilan (5.1-bo'lim), menyuda yo'q taomlarni esa alohida **ro'yxatda** yig'amiz. Menyuda bor-yo'qligini `in` bilan tekshiramiz: lug'atda bu tez bajariladi (3.3-bo'lim).

**Yechim.**

```python
menyu = {"osh": 35000, "lag'mon": 28000, "choy": 5000, "somsa": 9000}
buyurtma = ["osh", "choy", "osh", "pitsa", "somsa", "choy"]

soni = {}
yoq = []
jami = 0

for taom in buyurtma:
    if taom in menyu:
        soni[taom] = soni.get(taom, 0) + 1
        jami += menyu[taom]
    else:
        yoq.append(taom)

print(soni)
print(jami)
print(yoq)
```

**Natija.**

```text
{'osh': 2, 'choy': 2, 'somsa': 1}
89000
['pitsa']
```

**Tekshirish.** `2 × 35000 + 2 × 5000 + 9000 = 70000 + 10000 + 9000 = 89000`.

**Izoh.** `menyu[taom]` xato bermaydi, chunki undan oldin `taom in menyu` tekshirildi. Tekshiruvsiz `"pitsa"` `KeyError` bergan bo'lardi (3.3-bo'lim). Agar menyu kortejlar ro'yxatida saqlansa edi, har bir buyurtma uchun narxni topishda ro'yxatni boshidan ko'rib chiqishga to'g'ri kelardi (1-bob).

### 10.3. 2-masala: ovoz berish

**Shart.** 8 nafar ro'yxatga olingan saylovchi (`v1`–`v8`) bor. Ovoz berganlar: `v1 → Ali`, `v2 → Vali`, `v3 → Ali`, `v4 → Zara`, `v5 → Ali`, `v7 → Vali`. Toping: har bir nomzodning ovozlari sonini, g'olibni, ovoz bermaganlarni va ishtirok foizini. Shuningdek, bitta saylovchi ikkinchi marta ovoz berishga urinsa, buni aniqlang.

**Tahlil.** Ro'yxatga olinganlar — takrorsiz to'plam (**to'plam**). Ovoz — "saylovchi → nomzod" juftligi, **lug'at**. Saylovchi raqami kalit bo'lgani uchun bitta saylovchining ikkita ovozi bo'lishi mumkin emas: kalit noyob (3.4-bo'lim). Ovoz bermaganlarni **to'plam ayirmasi** beradi: ro'yxatga olinganlardan ovoz berganlarni ayiramiz (7.1-bo'lim).

**Yechim.**

```python
royxat = {"v1", "v2", "v3", "v4", "v5", "v6", "v7", "v8"}
ovozlar = {"v1": "Ali", "v2": "Vali", "v3": "Ali", "v4": "Zara", "v5": "Ali", "v7": "Vali"}

soni = {}
for nomzod in ovozlar.values():
    soni[nomzod] = soni.get(nomzod, 0) + 1

eng_nomzod = ""
eng_soni = 0
for nomzod, n in soni.items():
    if n > eng_soni:
        eng_soni = n
        eng_nomzod = nomzod

bermagan = royxat - set(ovozlar)

print(soni)
print("G'olib:", eng_nomzod, eng_soni)
print("Ovoz bermaganlar:", sorted(bermagan))
print("Ishtirok:", len(ovozlar) / len(royxat) * 100, "%")
```

**Natija.**

```text
{'Ali': 3, 'Vali': 2, 'Zara': 1}
G'olib: Ali 3
Ovoz bermaganlar: ['v6', 'v8']
Ishtirok: 75.0 %
```

Ikkinchi marta ovoz berishga urinishni `in` bilan aniqlaymiz:

```python
ovozlar = {"v3": "Ali"}
yangi_ovoz = ("v3", "Zara")

if yangi_ovoz[0] in ovozlar:
    print(yangi_ovoz[0], "allaqachon ovoz bergan")
else:
    ovozlar[yangi_ovoz[0]] = yangi_ovoz[1]
```

Natija:

```text
v3 allaqachon ovoz bergan
```

**Tekshirish.** `Ali` ovozlari: `v1`, `v3`, `v5`, ya'ni 3 ta. `Vali`: `v2`, `v7`, ya'ni 2 ta. `Zara`: 1 ta. Ishtirok foizi: `6 / 8 × 100 = 75.0`.

**Izoh.** `ovozlar["v3"] = "Zara"` deb tekshiruvsiz yozilsa, ikkinchi ovoz birinchisini **jimgina almashtirardi** (4.1-bo'lim), chunki lug'at takroriy kalitga xato bermaydi. Shuning uchun yozishdan oldin `in` bilan tekshirish kerak. Bu yerda uch tuzilma birga ishladi: to'plam (kim ro'yxatda), lug'at (kim kimga ovoz bergan) va kortej (yangi ovoz juftligi).

### 10.4. 3-masala: parolni tekshirish

**Shart.** Parol quyidagi talablarga javob berishi kerak: kamida 8 belgi, mashhur parollar ro'yxatida bo'lmasligi, kamida bitta kichik harf, bitta katta harf va bitta raqam bo'lishi. `"Python2026"`, `"python"` va `"qwerty123"` parollarini tekshiring va nima yetishmasligini chiqaring. Mashhur parollar: `"12345678"`, `"password"`, `"qwerty123"`.

**Tahlil.** Mashhur parollarni tez tekshirish kerak: ular ko'p bo'lishi mumkin va faqat "bormi yo'qmi" muhim, ya'ni **to'plam**. Har bir turdagi belgilar (kichik harflar, katta harflar, raqamlar) ham to'plam. Paroldagi belgilar to'plamini `set(parol)` bilan olib, **kesishmani** tekshiramiz: kesishma bo'sh bo'lsa, shu turdagi belgi yo'q. Xatolarni **ro'yxatga** yig'amiz.

**Yechim.**

```python
taqiqlangan = {"12345678", "password", "qwerty123"}
kichik = set("abcdefghijklmnopqrstuvwxyz")
katta = set("ABCDEFGHIJKLMNOPQRSTUVWXYZ")
raqam = set("0123456789")

for parol in ["Python2026", "python", "qwerty123"]:
    belgilar = set(parol)
    xatolar = []

    if len(parol) < 8:
        xatolar.append("kamida 8 belgi kerak")
    if parol in taqiqlangan:
        xatolar.append("mashhur parol")
    if not (belgilar & kichik):
        xatolar.append("kichik harf kerak")
    if not (belgilar & katta):
        xatolar.append("katta harf kerak")
    if not (belgilar & raqam):
        xatolar.append("raqam kerak")

    if xatolar:
        print(parol, "->", xatolar)
    else:
        print(parol, "-> qabul qilindi")
```

**Natija.**

```text
Python2026 -> qabul qilindi
python -> ['kamida 8 belgi kerak', 'katta harf kerak', 'raqam kerak']
qwerty123 -> ['mashhur parol', 'katta harf kerak']
```

**Tekshirish.** `"python"` 6 belgidan iborat, unda katta harf ham, raqam ham yo'q. `"qwerty123"` uzunligi yetarli va raqam bor, lekin u taqiqlangan ro'yxatda va katta harfi yo'q.

**Izoh.** `belgilar & kichik` natijasi to'plam. **Bo'sh to'plam mantiqiy** **`False`**, bo'sh bo'lmagan to'plam esa `True` deb qaraladi, shuning uchun `not (belgilar & kichik)` "kichik harf yo'q" degani. Bu yerda to'plam amallari (`&`) mantiqiy operator (`not`) va shartli operatorlar bilan birga ishladi (7.3-bo'lim). `parol in taqiqlangan` tekshiruvi mashhur parollar millionta bo'lganda ham tez ishlaydi (6.2-bo'lim).

### 10.5. 4-masala: kutubxona

**Shart.** Kutubxonada 4 ta kitob bor: `k1 — Python`, `k2 — Algoritmlar`, `k3 — Bazalar`, `k4 — Tarmoqlar`. Qarzga berilgan kitoblar: `k2 → Ali`, `k4 → Vali`, `k1 → Ali`. Toping: hozir javonda turgan kitoblarni, har bir a'zoda qanday kitoblar borligini va `k2` qaytarilgandan keyin qarzdagi kitoblar soni hamda javondagi kitoblar kodlarini.

**Tahlil.** Kitoblar — kod bo'yicha nomni topish, **lug'at**. Qarzdagi kitoblar — "kitob kodi → a'zo" lug'ati. Javondagi kitoblar — barcha kodlardan qarzdagi kodlarni ayirish, ya'ni **to'plam ayirmasi**. Har bir a'zoning kitoblarini yig'ish — **guruhlash** (kalit — a'zo, qiymat — kitoblar ro'yxati, 5.2-bo'lim).

**Yechim.**

```python
kitoblar = {"k1": "Python", "k2": "Algoritmlar", "k3": "Bazalar", "k4": "Tarmoqlar"}
qarzda = {"k2": "Ali", "k4": "Vali", "k1": "Ali"}

mavjud = set(kitoblar) - set(qarzda)
print("Mavjud:", [kitoblar[k] for k in sorted(mavjud)])

azo_kitoblari = {}
for kod, azo in qarzda.items():
    azo_kitoblari.setdefault(azo, []).append(kitoblar[kod])

print(azo_kitoblari)

del qarzda["k2"]

print(len(qarzda), sorted(set(kitoblar) - set(qarzda)))
```

**Natija.**

```text
Mavjud: ['Bazalar']
{'Ali': ['Algoritmlar', 'Python'], 'Vali': ['Tarmoqlar']}
2 ['k2', 'k3']
```

**Tekshirish.** Dastlab faqat `k3` qarzga berilmagan. `Ali` da `k2` va `k1`. `k2` qaytarilgach, qarzda `k4` va `k1` qoladi (2 ta), javonda esa `k2` va `k3`.

**Izoh.** `set(kitoblar)` lug'atning **kalitlari** to'plamini beradi (9.5-bo'lim). `setdefault(azo, [])` har bir a'zo uchun bo'sh ro'yxatni faqat birinchi marta yaratadi. `del qarzda["k2"]` kalit mavjudligiga ishonch bor holatdagina xavfsiz. Aks holda `pop("k2", None)` ishlatiladi.

### 10.6. 5-masala: matn tahlili

**Shart.** Matn: `"bir kod bir qator kod ikki qator bir kod"`. Toping: har bir so'zning chastotasini, eng ko'p uchragan so'z(lar)ni, faqat bir marta uchragan so'zlarni, noyob so'zlar sonini va noyob so'zlarni uzunligi bo'yicha guruhlang.

**Tahlil.** Chastota — **lug'at** (so'z → soni). Eng ko'p uchragan so'zlar bir nechta bo'lishi mumkin (teng sonlar), shuning uchun faqat birinchisini emas, eng katta songa teng **barcha** so'zlarni olamiz. Noyob so'zlar soni — lug'at kalitlari soni. Guruhlash — kalit uzunlik, qiymat so'zlar **ro'yxati**.

**Yechim.**

```python
matn = "bir kod bir qator kod ikki qator bir kod"

soni = {}
for soz in matn.split():
    soni[soz] = soni.get(soz, 0) + 1

eng = max(soni.values())
eng_sozlar = [s for s, n in soni.items() if n == eng]
bir_marta = [s for s, n in soni.items() if n == 1]

uzunlik = {}
for soz in soni:
    uzunlik.setdefault(len(soz), []).append(soz)

print(soni)
print(eng_sozlar, eng)
print(bir_marta)
print(len(soni))
print(uzunlik)
```

**Natija.**

```text
{'bir': 3, 'kod': 3, 'qator': 2, 'ikki': 1}
['bir', 'kod'] 3
['ikki']
4
{3: ['bir', 'kod'], 5: ['qator'], 4: ['ikki']}
```

**Tekshirish.** Matnda 9 ta so'z bor: `bir` — 3 marta, `kod` — 3 marta, `qator` — 2 marta, `ikki` — 1 marta. Jami `3 + 3 + 2 + 1 = 9`.

**Izoh.** 5.1-bo'limdagi `if-else` bilan yozilgan usul o'rniga bu yerda qisqaroq `get()` qolipi ishlatildi. Ikkita so'z (`bir` va `kod`) teng eng ko'p uchraganini ro'yxat generatori ko'rsatdi: oddiy `if n > eng_soni` sikli faqat birinchisini topgan bo'lardi. Guruhlash lug'at generatori bilan emas, siklda yozildi, chunki qiymat ro'yxat bo'lib to'planib boradi (8.4-bo'lim).

### 10.7. 6-masala: telefon kitobi dasturi

**Shart.** 1-bobda boshlagan telefon kitobiga qaytamiz. Foydalanuvchi menyu orqali kontakt qo'shadi, raqamni qidiradi, kontaktni o'chiradi yoki dasturdan chiqadi. Yo'q kontakt so'ralsa, dastur xato bermasdan xabar chiqarsin.

**Tahlil.** Ismlar bo'yicha raqamni topish — **lug'at**. Menyu `while` sikli bilan takrorlanadi, tanlov `if-elif-else` bilan ajratiladi. Yo'q kalit uchun xato chiqmasligi uchun `get()` va `pop(kalit, None)` ishlatiladi (3.3 va 4.2-bo'limlar). Sikldan chiqish uchun `davom` o'zgaruvchisi (bayroq) ishlatiladi.

**Yechim.**

```python
print("1 - qo'shish, 2 - qidirish, 3 - o'chirish, 0 - chiqish")

kontaktlar = {}
davom = True

while davom:
    amal = input("Amal: ")

    if amal == "1":
        ism = input("Ism: ")
        kontaktlar[ism] = input("Raqam: ")
    elif amal == "2":
        ism = input("Ism: ")
        print(kontaktlar.get(ism, "topilmadi"))
    elif amal == "3":
        ism = input("Ism: ")
        if kontaktlar.pop(ism, None) is None:
            print("topilmadi")
        else:
            print("o'chirildi")
    elif amal == "0":
        davom = False
    else:
        print("noto'g'ri amal")
```

**Namuna.** Dastur ishga tushirilganda foydalanuvchi kiritgan qiymatlar va dastur javoblari (har bir `Amal:` yoki `Ism:` dan keyingi qiymatni foydalanuvchi kiritadi):

```text
1 - qo'shish, 2 - qidirish, 3 - o'chirish, 0 - chiqish
Amal: 1
Ism: Ali
Raqam: 901112233
Amal: 2
Ism: Ali
901112233
Amal: 2
Ism: Vali
topilmadi
Amal: 3
Ism: Ali
o'chirildi
Amal: 3
Ism: Ali
topilmadi
Amal: 0
```

**Izoh.** `kontaktlar[ism] = ...` bir xil ismni kiritsa, raqamni **yangilaydi** (4.1-bo'lim). Bu qulay, lekin tasodifan ustidan yozish ehtimoli ham bor. Qo'shishdan oldin `if ism in kontaktlar` bilan tekshirish va foydalanuvchidan tasdiq so'rash mumkin. `pop(ism, None) is None` tekshiruvi qiymat o'chirilgan bo'lsa, uni qaytaradi (`None` emas), shuning uchun mavjud bo'lmagan kontakt aniq ajratiladi.

### 10.8. Tipik xatolar

| Xato                                                                  | Sababi                                                    | To'g'ri yo'li                                                |
| --------------------------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------ |
| Qidirish uchun ro'yxat yoki kortejlar ro'yxatini tanlash              | Qiymat bo'yicha qidirish kataklarni birma-bir ko'radi     | Lug'at yoki to'plam                                          |
| Yo'q kalitga `d[kalit]` bilan murojaat                                | `KeyError` chiqadi                                        | `in` bilan tekshirish, `get()` yoki `pop(kalit, standart)`   |
| Mavjud kalitga qiymat yozib, eskisini jimgina yo'qotish               | Lug'at takroriy kalitga xato bermaydi                     | Yozishdan oldin `in` bilan tekshirish                        |
| To'plam tartibiga tayanish                                            | To'plam tartibni saqlamaydi                               | Chiqarishda `sorted()` ishlatish                             |
| Eng ko'p uchragan elementlar bir nechta bo'lishi mumkinligini unutish | `n > eng_soni` sharti faqat birinchi topilganini saqlaydi | Eng katta sonni topib, unga teng barcha elementlarni yig'ish |
| Lug'at bo'ylab `for k, v in d:`                                       | `items()` unutilgan                                       | `for k, v in d.items()`                                      |
| Aylanish paytida lug'atdan o'chirish                                  | `RuntimeError` chiqadi                                    | `for k in list(d):`                                          |

### Bob bo'yicha xulosa

Ushbu bobda lug'at va to'plam oldingi boblarda o'rganilgan sikllar va shartlar bilan birga oltita amaliy masalada qo'llandi: restoran buyurtmasi, ovoz berish, parolni tekshirish, kutubxona, matn tahlili va telefon kitobi dasturi. Har bir masalada avval ma'lumotlar uchun mos tuzilma tanlandi: nomi bo'yicha topish kerak bo'lgan joyda lug'at, noyoblik va to'plam amallari kerak bo'lgan joyda to'plam, tartib va takrorlanish kerak bo'lgan joyda ro'yxat ishlatildi.

Qo'llanma bo'ylab uchta g'oya qayta-qayta uchradi. Birinchisi, hash jadvali: lug'at va to'plamning tez qidirish, noyoblik, indeks va tartib yo'qligi, xeshlanadigan kalit talabi kabi xususiyatlari kalitdan `hash()` bilan katak topish g'oyasidan kelib chiqadi. Ikkinchisi, xotira va tezlik almashinuvi: lug'at va to'plam ro'yxatdan ko'proq xotira egallaydi, lekin qidirish tezligi uzunlikka deyarli bog'liq emas. Uchinchisi, tuzilmani vazifaga qarab tanlash: nomi bo'yicha topish uchun lug'at, noyoblik va to'plam amallari uchun to'plam, tartib va o'zgaruvchanlik uchun ro'yxat va kortej.

Qo'llanma yakunida talaba lug'at va to'plamni yaratish, o'zgartirish va aylanib chiqish, ularning amallari va generatorlarini qo'llash hamda ma'lumot uchun mos tuzilmani asoslab tanlash bo'yicha asosiy amaliy ko'nikmalarga ega bo'lishi kerak.

### Nazorat savollari

1. Matn tahlili masalasida qaysi tuzilma qaysi vazifani bajardi (lug'at, ro'yxat, to'plam)?
2. Ovoz berish masalasida lug'at nima uchun takroriy ovozning oldini oladi? Tekshiruv bo'lmasa nima bo'ladi?
3. Parol tekshirishda to'plam kesishmasi va bo'sh to'plamning mantiqiy qiymati qanday ishlatildi?
4. Kutubxona masalasida to'plam ayirmasi va guruhlash qanday qo'llandi?
5. Ikki tuzilmani birga ishlatgan o'zingizning misolingizni o'ylab toping va tuzilmalar tanlovini asoslang.

### Amaliy topshiriqlar

**1-topshiriq.** Mehmonxonada xonalar `{101, 102, 103, 104}` to'plami, band xonalar esa `{101: "Ali", 103: "Vali"}` lug'ati. Bo'sh xonalarni to'plam ayirmasi bilan toping (natija `[102, 104]`). So'ng mehmon nomi bo'yicha xonani topish uchun teskari lug'at yarating (natija `{'Ali': 101, 'Vali': 103}`).

**2-topshiriq.** Narxlar lug'ati `{"non": 4000, "sut": 12000, "tuxum": 15000}` va savat ro'yxati `["non", "sut", "non", "olma"]` berilgan. Jami summani hisoblang, menyuda yo'q mahsulotlarni alohida chiqaring. Natija: jami `20000`, yo'q mahsulotlar `['olma']`.

**3-topshiriq.** Kinoteatr zalida o'rindiqlar `{"A1", "A2", "B1", "B2"}` to'plamida, band o'rindiqlar `{"A2", "B1"}` to'plamida. `while` sikli bilan foydalanuvchidan o'rindiq kodini so'rang: bo'sh bo'lsa, band qiling, band bo'lsa, xabar bering. `"stop"` kiritilganda tugasin va bo'sh o'rindiqlar ro'yxati chiqsin.

**4-topshiriq.** 10.4-bo'limdagi parol tekshiruviga yangi talab qo'shing: parolda kamida bitta maxsus belgi (`!`, `@`, `#`, `$`) bo'lishi kerak. Mos belgilar to'plamini yarating va `"Python@2026"` hamda `"Python2026"` parollarini tekshiring.

**5-topshiriq.** Teskari indeks yarating. Hujjatlar berilgan: `{"d1": "python kod", "d2": "kod algoritm", "d3": "python set"}`. Har bir so'z qaysi hujjatlarda uchrashini ko'rsatadigan lug'at (so'z → hujjatlar to'plami) yarating. Natijada `"python"` uchun `{'d1', 'd3'}`, `"kod"` uchun `{'d1', 'd2'}` bo'lishi kerak.

**6-topshiriq.** O'z sohangizdan (masalan, sport, musiqa, o'qish, savdo) kichik masala o'ylab toping. Ma'lumotlarni qaysi tuzilmalarda ifodalashni 9.4-bo'limdagi savollar tartibi bo'yicha asoslang va yechimni yozing.
