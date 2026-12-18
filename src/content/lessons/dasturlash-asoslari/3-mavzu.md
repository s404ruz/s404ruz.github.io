---
title: "Python sintaksisi va kiritish-chiqarish operatorlari"
subtitle: "O‘zgaruvchilar va sodda ma’lumot turlari. Arifmetik amallar"
course: "dasturlash-asoslari"
kind: "mavzu"
number: 3
slug: "3-mavzu"
notionId: "319bf1d8-d31f-815c-a2e9-ed236869c98a"
updated: "2026-10-20T02:28:00.000Z"
---

![](/notion/3dcbf1d8d31f80db9321f9158bc459b8.webp)

### **Python dasturlash tili qanday ishlaydi? kompyuter uni qanday qayta ishlaydi?**

**Python** – bu yuqori darajadagi, interpretatsiya qilinadigan dasturlash tili. Odatda dasturchi yozgan matnli kod to'g'ridan-to'g'ri protsessor tushunadigan mashina kodiga o'girilmaydi. Kod avval kompilyator tomonidan **baytkodga** (bytecode) aylantiriladi. Baytkod – bu protsessor uchun emas, balki Python Virtual Mashinasi (PVM) deb ataluvchi arxitektura uchun mo'ljallangan past darajali ko'rsatmalar to'plami. PVM tsikl davomida ushbu baytkodni o'qiydi va uni C tili kutubxonalari orqali ketma-ket haqiqiy mashina buyruqlariga aylantirib, ijro etadi.

### **Pythonning joriy texnologik imkoniyatlari qanday?**

Hozirgi kunda Pythonning asosiy unumdorligi uning C, C++ va Fortran tillarida yozilgan quyi qatlam interfeyslari (C-API) orqali amalga oshiriladi.

- **Sun'iy intellekt va parallel hisoblashlar:** PyTorch, JAX va TensorFlow kabi freymvorklar Pythondan faqat interfeys (API) sifatida foydalanadi. Matritsa va tensor hisoblashlari, shuningdek xotirani boshqarish to'g'ridan-to'g'ri GPU apparat ta'minotiga uzatiladi. Bu interpretatorning ishlash sekinligini chetlab o'tish mexanizmidir.
- **Ko'p yadroli ishlash mexanizmi (Free-threading):** So'nggi Python versiyalarida (3.13 dan boshlab) GIL (Global Interpreter Lock) mexanizmi ixtiyoriy ravishda olib tashlanmoqda. GIL tizimi bitta jarayon (process) ichidagi ob'ektlarga bir vaqtda faqat bitta oqim (thread) o'zgarish kiritishiga ruxsat beruvchi qulf mexanizmi edi. Free-threading ushbu qulfni olib tashlaydi va CPU yadrolariga apparat darajasida parallel ishlash imkonini beradi.
- **JIT Kompilyatsiyasi:** CPython yadrosiga "Tier 2 JIT" (Just-In-Time) optimallashtiruvchisi joriy etilmoqda. U ishga tushish vaqtida (runtime) kodning tez-tez takrorlanadigan tsikllarini (hot loops) aniqlab, ularni baytkoddan to'g'ridan-to'g'ri protsessorning mashina kodiga o'giradi. Bu sof Python tsikllarining ishlash tezligini jiddiy oshiradi.

## O‘zgaruvchilar

O‘zgaruvchi (variable) — dastur bajarilishi jarayonida qiymati xotirada saqlanadigan va keyinchalik undan foydalanish imkonini beradigan nomlangan identifikatordir. Python tilida o‘zgaruvchi e’lon qilish alohida kalit so‘zni talab qilmaydi: o‘zgaruvchi unga qiymat berilgan (assignment) paytda yaratiladi.

Python’da o‘zgaruvchi nomi quyidagi qoidalarga bo‘ysunadi:

- o‘zgaruvchi nomi harf yoki pastki chiziq (`_`) bilan boshlanadi;
- nom tarkibida harflar, raqamlar va pastki chiziq ishlatilishi mumkin;
- nom Python tilining **kalit so‘zlari** (keywords) bilan bir xil bo‘lishi mumkin emas.

Python kalit so‘zlari ro‘yxati (ularni o‘zgaruvchi nomi sifatida ishlatish taqiqlanadi):

```javascript
False      await      else       import     pass
None       break      except     in         raise
True       class      finally    is         return
and        continue   for        lambda     try
as         def        from       nonlocal   while
assert     del        global     not        with
async      elif       if         or         yield
```

Quyidagi misolda `name` nomli o‘zgaruvchiga satr qiymat berilgan:

```python
name = "Tom"
```

Bu yerda `name` — identifikator, `"Tom"` esa satr (string) qiymatdir.

### Nomlash uslublari

Amaliyotda o‘zgaruvchilarni nomlash uchun ko‘p uchraydigan ikki uslub qo‘llaniladi:

1) **camelCase** — har bir yangi so‘z bosh harf bilan boshlanadi:

```python
userName = "Tom"
```

2) **underscore_notation (snake_case)** — so‘zlar pastki chiziq bilan ajratiladi:

```python
user_name = "Tom"
```

### Registrga sezgirlik

Python registrga sezgir (case-sensitive) tildir. Shu sababli `name` va `Name` turli o‘zgaruvchilar hisoblanadi:

```python
# ikkita turli o‘zgaruvchi
name = "Tom"
Name = "Tom"
```

### O‘zgaruvchidan foydalanish va qiymatini o‘zgartirish

O‘zgaruvchi aniqlangach, undan dasturda foydalanish mumkin. Masalan, `print()` funksiyasi yordamida qiymatni konsolga chiqaramiz:

```python
name = "Tom"  # name o‘zgaruvchisini aniqlash
print(name)   # name o‘zgaruvchisining qiymatini konsolga chiqarish
```

O‘zgaruvchining muhim xususiyati — uning qiymati dastur davomida yangilanishi mumkin:

```python
name = "Tom"  # name o‘zgaruvchisi "Tom" ga teng
print(name)   # chiqaradi: Tom

name = "Bob"  # qiymatni "Bob" ga o‘zgartirish
print(name)   # chiqaradi: Bob
```

## Konsolga chiqarish

Python dasturlash tilida ma’lumotni konsol (terminal) oynasiga chiqarish uchun o‘rnatilgan `print()` funksiyasidan foydalaniladi. Funksiya chaqirilganda, chiqarilishi kerak bo‘lgan qiymat qavslar ichida beriladi:

```python
print("Hello METANIT.COM")
```

Ushbu kod konsolga `Hello METANIT.COM` satrini chiqaradi.

`print()` funksiyasining muhim xususiyati shundaki, odatiy holatda u berilgan qiymatdan so‘ng yangi qatorga o‘tadi. Masalan:

```python
print("Hello World")
print("Hello METANIT.COM")
print("Hello Python")
```

Natijada konsolda har bir xabar alohida qatorda ko‘rinadi:

```javascript
Hello World
Hello METANIT.COM
Hello Python
```

Amaliy masalalarda esa ba’zan bir nechta qiymatni bir qatorda chiqarish talab qilinadi. Bunday holatda `print()` funksiyasining satr oxirida qanday belgi qo‘shilishini `end` parametri orqali boshqarish mumkin. Umumiy ko‘rinish quyidagicha:

```python
print(qiymat, end=oxirgi_belgilar)
```

Odatiy holatda `end` parametri `"\n"` qiymatiga teng bo‘lib, bu yangi qator belgisini anglatadi. Shu sababli `print()` funksiyasi standart ishlash rejimida har bir chaqiruvdan so‘ng keyingi qatorga o‘tadi.

Quyidagi misolda `end=" "` berilishi natijasida xabarlar orasiga bo‘sh joy qo‘shiladi va chiqish bitta qatorda amalga oshadi:

```python
print("Hello World", end=" ")
print("Hello METANIT.COM", end=" ")
print("Hello Python")
```

Natija:

```javascript
Hello World Hello METANIT.COM Hello Python
```

`end` parametri sifatida faqat bitta belgi emas, balki bir nechta belgidan iborat satr ham berilishi mumkin. Masalan:

```python
print("Hello World", end=" and ")
print("Hello METANIT.COM", end=" and ")
print("Hello Python")
```

Natija:

```javascript
Hello World and Hello METANIT.COM and Hello Python
```

## Konsoldan kiritish

Konsolga chiqarish bilan bir qatorda, dastur foydalanuvchi tomonidan konsoldan kiritilgan ma’lumotlarni ham qabul qilishi mumkin. Python’da buning uchun `input()` funksiyasi qo‘llanadi.

`input()` funksiyasiga odatda foydalanuvchiga ko‘rsatiladigan kiritish taklifi (prompt) satr ko‘rinishida beriladi. Funksiya qaytargan natijani o‘zgaruvchiga saqlash mumkin. Masalan, foydalanuvchidan ism so‘rash:

```python
name = input("Ismingizni kiriting: ")
print(f"Sizning ismingiz: {name}")
```

Bu yerda `input()` funksiyasi `Ismingizni kiriting:`  xabarini chiqaradi va foydalanuvchi kiritgan qiymat `name` o‘zgaruvchisiga yoziladi. So‘ngra `print()` funksiyasi orqali natija konsolga chiqariladi. Dastur ishlashiga misol:

```javascript
Ismingizni kiriting: Eugene
Sizning ismingiz: Eugene
```

Bir nechta qiymat kiritish uchun ham xuddi shu yondashuvdan foydalaniladi:

```python
name = input("Your name: ")
age = input("Your age: ")
print(f"Name: {name}  Age: {age}")
```

Dastur ishlashiga misol:

```javascript
Your name: Tom
Your age: 37
Name: Tom  Age: 37
```

> ⚠️ **Eslatma:** `input()` funksiyasi orqali kiritilgan barcha qiymatlar dastlab `str`, ya’ni satr (matn) turida qabul qilinadi. Shuning uchun foydalanuvchi son kiritsa ham, u avval satr sifatida saqlanadi. Agar son bilan hisob-kitob qilish kerak bo‘lsa, keyinchalik mos turga (`int`, `float` va boshqalar) o‘tkazish talab etiladi.

## Ma’lumot turlari

O‘zgaruvchi ma’lum bir **ma’lumot turiga** mansub qiymatni saqlaydi. Python’da ko‘plab turlar mavjud, ammo boshlang‘ich bosqich uchun quyidagi asosiy turlar yetarlidir: `bool`, `int`, `float`, `complex` va `str`.

### Mantiqiy qiymatlar (bool)

`bool` turi ikki qiymatdan birini qabul qiladi: `True` (rost) yoki `False` (yolg‘on). U odatda shartlarni ifodalash va mantiqiy tekshiruvlarda ishlatiladi.

Misollar:

```python
isMarried = False
print(isMarried)    # False

isAlive = True
print(isAlive)      # True
```

### Butun sonlar (int)

`int` turi butun sonlarni ifodalaydi: 1, 4, 8, 50 va hokazo.

Misollar:

```python
age = 21
print("Yosh:", age)       # Yosh: 21

count = 15
print("Miqdor:", count)   # Miqdor: 15
```

Odatiy holatda sonlar o‘nlik sanoq sistemasida talqin qilinadi. Shunga qaramay, Python ikkilik, sakkizlik va o‘n oltilik sanoq sistemalarini ham qo‘llab-quvvatlaydi:

**Ikkilik** (binary) — `0b` prefiksi bilan:

```python
a = 0b11
b = 0b1011
c = 0b100001
print(a)    # o‘nlik sistemada 3
print(b)    # o‘nlik sistemada 11
print(c)    # o‘nlik sistemada 33
```

**Sakkizlik** (octal) — `0o` prefiksi bilan:

```python
a = 0o7
b = 0o11
c = 0o17
print(a)    # o‘nlik sistemada 7
print(b)    # o‘nlik sistemada 9
print(c)    # o‘nlik sistemada 15
```

**O‘n oltilik** (hexadecimal) — `0x` prefiksi bilan:

```python
a = 0x0A
b = 0xFF
c = 0xA1
print(a)    # o‘nlik sistemada 10
print(b)    # o‘nlik sistemada 255
print(c)    # o‘nlik sistemada 161
```

E’tibor bering: `print()` funksiyasi sonni chiqarishda, u qaysi sanoq sistemasida yozilganidan qat’i nazar, natijani odatda o‘nlik ko‘rinishda chiqaradi.

### Kasr sonlar (float)

`float` turi suzuvchi nuqtali (kasr) sonlarni ifodalaydi: 1.2, 34.76 va hokazo. Butun va kasr qismi nuqta (`.`) bilan ajratiladi.

Misollar:

```python
height = 1.68
pi = 3.14
weight = 68.
print(height)   # 1.68
print(pi)       # 3.14
print(weight)   # 68.0
```

`float` qiymatlarini eksponensial yozuvda ham berish mumkin:

```python
x = 3.9e3
print(x)  # 3900.0

x = 3.9e-3
print(x)  # 0.0039
```

Umuman olganda, `float` qiymatlar aniqligi cheklangan bo‘ladi (mashina aniqligi). Juda katta yoki juda kichik qiymatlar bilan ishlashda eksponensial yozuv amaliy qulaylik beradi.

### Kompleks sonlar (complex)

`complex` turi kompleks sonlarni `haqiqiy_qism + xayoliy_qism j` ko‘rinishida ifodalaydi. Xayoliy qismdan keyin `j` suffiksi yoziladi:

```python
complexNumber = 1 + 2j
print(complexNumber)   # (1+2j)
```

### Satrlar (str)

`str` turi matn (satr) qiymatlarini ifodalaydi. Satr bitta (`'...'`) yoki ikki (`"..."`) qo‘shtirnoq bilan yoziladi. Python 3.x da satrlar Unicode belgilar to‘plamiga asoslanadi.

Misollar:

```python
message = "Hello World!"
print(message)  # Hello World!

name = 'Tom'
print(name)  # Tom
```

Ko‘p qismli satrni bir nechta qatorga ajratib yozish mumkin. Bunda satrlar qo‘shtirnoqlarda bo‘ladi va umumiy ifoda qavs `()` ichida beriladi:

```python
text = ("Laudate omnes gentes laudate "
        "Magnificat in secula ")
print(text)
```

Ko‘p qatorli satr uch qo‘shtirnoq (`'''...'''` yoki `"""..."""`) yordamida aniqlanadi:

```python
text = '''Laudate omnes gentes laudate
Magnificat in secula
Et anima mea laudate
Magnificat in secula 
'''
print(text)
```

### Satrdagi boshqaruv ketma-ketliklari

Satr ichida maxsus boshqaruv ketma-ketliklari (escape sequences) ishlatilishi mumkin:

- `\\` — satr ichida `\` belgisi
- `\'` — satr ichida bitta qo‘shtirnoq
- `\"` — satr ichida ikki qo‘shtirnoq
- `\n` — yangi qatorga o‘tish
- `\t` — tablyatsiya (odatda 4 bo‘shliq)

Misol:

```python
text = "Message:\n\"Hello World\""
print(text)
```

Konsol chiqishi:

```javascript
Message:
"Hello World"
```

Ba’zan escape ketma-ketliklarini talqin qilmaslik kerak bo‘ladi. Bunday holatda **raw string** ishlatiladi va satr oldiga `r` qo‘yiladi:

```python
path = r"C:\python\name.txt"
print(path)
```

### Satrga qiymatlarni kiritish (f-string)

Python’da satr ichiga o‘zgaruvchilar qiymatini qulay kiritish uchun `f-string` mexanizmi mavjud. Bunda satr oldiga `f` qo‘yiladi va o‘zgaruvchilar `{}` ichida yoziladi:

```python
userName = "Tom"
userAge = 37
user = f"ism: {userName}  yosh: {userAge}"
print(user)   # ism: Tom  yosh: 37
```

## Dinamik tipizatsiya

Python dinamik tipizatsiyali tildir. Bu shuni anglatadiki, o‘zgaruvchi qat’iy ravishda bitta tur bilan “bog‘lanib qolmaydi”: o‘zgaruvchining turi unga biriktirilgan (assigned) qiymat turiga qarab belgilanadi.

Masalan, avval satr, keyin butun son qiymat biriktirish orqali o‘zgaruvchi turi o‘zgarishi mumkin:

```python
userId = "abc"  # str turi
print(userId)

userId = 234    # int turi
print(userId)
```

O‘zgaruvchining joriy turini tekshirish uchun `type()` funksiyasidan foydalaniladi:

```python
userId = "abc"       # str turi
print(type(userId))  # <class 'str'>

userId = 234         # int turi
print(type(userId))  # <class 'int'>
```

## Arifmetik operatorlar

Python barcha keng tarqalgan arifmetik amallarni qo'llab-quvvatlaydi:

## Asosiy arifmetik amallar

### `+` — Qo'shish

```python
print(6 + 2)  # 8
```

### `-` — Ayirish

```python
print(6 - 2)  # 4
```

### `*` — Ko'paytirish

```python
print(6 * 2)  # 12
```

### `/` — Bo'lish

```python
print(6 / 2)  # 3.0
```

### `//` — Butun son bo'lish

Bu amal bo'lish natijasining faqat butun qismini qaytaradi, kasr qismi tashlab yuboriladi:

```python
print(7 / 2)   # 3.5
print(7 // 2)  # 3
```

### `**` — Darajaga ko'tarish

```python
print(6 ** 2)  # 6 sonini 2-darajaga ko'taramiz. Natija — 36
```

### `%` — Bo'lishdan qoldiq olish

```python
print(7 % 2)  # 7 ni 2 ga bo'lgandagi qoldiq. Natija — 1
```

7 ga eng yaqin va 2 ga qoldiqqsiz bo'linadigan son — bu 6. Shuning uchun qoldiq 7 - 6 = 1 ga teng.

---

## Amallar tartibi (ustunlik)

Bir nechta amal ketma-ket ishlatilganda, ular **ustunlik tartibida** bajariladi. Ustunligi yuqori amal avval bajariladi:

| Amal         | Yo'nalish      |
| ------------ | -------------- |
| `**`         | O'ngdan chapga |
|   `• / // %` | Chapdan o'ngga |
|   `• -`      | Chapdan o'ngga |

Misol:

```python
number = 3 + 4 * 5 ** 2 + 7
print(number)  # 110
```

Bu yerda qadamlar quyidagicha:

1. `5 ** 2` = 25 (darajaga ko'tarish birinchi)
2. `4 * 25` = 100 (ko'paytirish ikkinchi)
3. `3 + 100` = 103 (qo'shish)
4. `103 + 7` = 110 (qo'shish)

Amallar tartibini o'zgartirish uchun **qavslar** ishlatiladi:

```python
number = (3 + 4) * (5 ** 2 + 7)
print(number)  # 224
```

> 💡 **Eslatma:** Arifmetik amallarda butun son (`int`) va kasr son (`float`) birga ishlatilsa, butun son avtomatik ravishda `float` turiga o'tkaziladi.

---

## Natijani o'zgaruvchiga qayta yozish amallari

Quyidagi amallar hisoblash natijasini darhol o'sha o'zgaruvchiga yozib qo'yadi:

| Amal  | Ma'nosi                  |
| ----- | ------------------------ |
| `+=`  | Qo'shib yozish           |
| `-=`  | Ayirib yozish            |
| `*=`  | Ko'paytirib yozish       |
| `/=`  | Bo'lib yozish            |
| `//=` | Butun bo'lib yozish      |
| `**=` | Darajaga ko'tarib yozish |
| `%=`  | Qoldiqni yozish          |

Misol:

```python
number = 10
number += 5
print(number)  # 15

number -= 3
print(number)  # 12

number *= 4
print(number)  # 48
```

---

## Yaxlitlash va `round()` funksiyasi

`float` turidagi sonlar bilan ishlashda natija ba'zan kutilganidan biroz farq qilishi mumkin:

```python
first_number = 2.0001
second_number = 5
third_number = first_number / second_number
print(third_number)  # 0.40002000000000004
```

Biz `0.40002` kutgan bo'lardik, lekin oxirida nollardan keyin `4` raqami paydo bo'ldi. Yana bir misol:

```python
print(2.0001 + 0.1)  # 2.1001000000000003
```

Bunday hollarda natijani yaxlitlash uchun `round()` funksiyasidan foydalanamiz:

```python
first_number = 2.0001
second_number = 0.1
third_number = first_number + second_number
print(round(third_number))  # 2
```

`round()` funksiyasiga yaxlitlanadigan son beriladi. Agar faqat bitta son berilsa, u eng yaqin butun songa yaxlitlanadi.

`round()` funksiyasiga ikkinchi son ham berilishi mumkin — bu kasr qismida nechta raqam qolishini bildiradi:

```python
first_number = 2.0001
second_number = 0.1
third_number = first_number + second_number
print(round(third_number, 4))  # 2.1001
```

Bu yerda `third_number` soni 4 ta kasr belgisigacha yaxlitlandi.

### Yaxlitlash qoidalari

```python
print(round(2.49))  # 2 — eng yaqin butun son 2
print(round(2.51))  # 3
```

Agar yaxlitlanadigan qism ikkita butun songa teng masofada bo'lsa, **eng yaqin juft** songa yaxlitlanadi:

```python
print(round(2.5))  # 2 — eng yaqin juft son
print(round(3.5))  # 4 — eng yaqin juft son
```

Ikkita kasr belgisiga yaxlitlash misollari:

```python
print(round(2.554, 2))     # 2.55
print(round(2.5551, 2))    # 2.56
print(round(2.554999, 2))  # 2.55
print(round(2.499, 2))     # 2.5
```

> ⚠️ **Diqqat:** `round()` funksiyasi har doim ham kutilgan natijani bermaydi. Buning sababi — kasr sonlar kompyuter xotirasida aynan saqlanolmaydi. Shuning uchun ba'zan quyidagicha kutilmagan natijalar chiqishi mumkin:
