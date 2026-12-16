---
title: "Mantiqiy va taqqoslash operatorlari"
subtitle: "Shartli operatorlar. Ichma-ich joylashtirilgan shart operatorlari"
course: "dasturlash-asoslari"
kind: "mavzu"
number: 4
slug: "4-mavzu"
notionId: "31abf1d8-d31f-8164-91a8-e669b9cc4781"
updated: "2026-11-02T05:26:00.000Z"
---

Python dasturlash tilida **shartli (mantiqiy) ifodalar** dastur oqimini boshqarish va turli holatlarni tekshirish uchun qo‘llaniladi. Bunday ifodalar odatda ikki qiymatni qabul qiladi va natija sifatida **mantiqiy qiymat** qaytaradi.

Python’da mantiqiy qiymatlar `bool` turi bilan ifodalanadi. `bool` turining faqat ikkita qiymati mavjud:

- `True` — ifoda to‘g‘ri
- `False` — ifoda noto‘g‘ri

---

## Taqqoslash amallari

Taqqoslash amallari ikki qiymatni o‘zaro solishtirib, mantiqiy natija qaytaradi. Python quyidagi taqqoslash amallarini qo‘llab-quvvatlaydi:

| Amal | Ma’nosi                                                                         |
| ---- | ------------------------------------------------------------------------------- |
| `==` | Agar ikkala qiymat **teng** bo‘lsa `True`, aks holda `False` qaytaradi          |
| `!=` | Agar ikkala qiymat **teng bo‘lmasa** `True`, aks holda `False` qaytaradi        |
| `>`  | Agar birinchi qiymat ikkinchisidan **katta** bo‘lsa `True` qaytaradi            |
| `<`  | Agar birinchi qiymat ikkinchisidan **kichik** bo‘lsa `True` qaytaradi           |
| `>=` | Agar birinchi qiymat ikkinchisidan **katta yoki teng** bo‘lsa `True` qaytaradi  |
| `<=` | Agar birinchi qiymat ikkinchisidan **kichik yoki teng** bo‘lsa `True` qaytaradi |

Misol:

```python
a = 5
b = 6
result = 5 == 6      # natijani o'zgaruvchiga saqlaymiz
print(result)        # False — 5 va 6 teng emas
print(a != b)        # True
print(a > b)         # False — 5, 6 dan kichik
print(a < b)         # True

bool1 = True
bool2 = False
print(bool1 == bool2)  # False — bool1 va bool2 teng emas
```

> 💡 Taqqoslash amallari satrlar, sonlar va mantiqiy qiymatlar bilan ishlaydi. Biroq taqqoslanayotgan ikkala qiymat odatda **bir xil turga** mansub bo‘lishi kerak.

---

## Mantiqiy amallar

Amaliy masalalarda ko‘pincha bir vaqtning o‘zida bir nechta shartni tekshirish talab etiladi. Bunday holatlarda mantiqiy amallar yordamida shartlar birlashtiriladi.

### `and` — va (ikkala shart ham to‘g‘ri bo‘lsa)

Umumiy ko‘rinishi:

```python
x and y
```

Bunda avval `x` baholanadi:

- agar `x` qiymati `False` bo‘lsa, natija sifatida shu qiymat qaytariladi;
- aks holda `y` baholanadi va `y` ning qiymati qaytariladi.

Misol:

```python
age = 22
weight = 58
result = age > 21 and weight == 58
print(result)  # True
```

Bu misolda `age > 21` ham, `weight == 58` ham `True` bo‘lgani sababli yakuniy natija `True`.

`and` operandlari faqat `True` va `False` bo‘lishi shart emas. Python’da istalgan qiymat mantiqiy kontekstda baholanishi mumkin:

```python
result = 4 and "w"
print(result)  # w — 4 True deb baholanadi, shuning uchun oxirgi qiymat qaytariladi

result = 0 and "w"
print(result)  # 0 — 0 False deb baholanadi
```

> 💡 Mantiqiy kontekstda `0` va bo‘sh satr `""` qiymatlari odatda `False` deb baholanadi. Qolgan barcha sonlar va bo‘sh bo‘lmagan satrlar odatda `True` deb baholanadi.

---

### `or` — yoki (kamida bitta shart to‘g‘ri bo‘lsa)

Umumiy ko‘rinishi:

```python
x or y
```

Bunda avval `x` baholanadi:

- agar `x` qiymati `True` bo‘lsa, natija sifatida shu qiymat qaytariladi;
- aks holda `y` baholanadi va `y` ning qiymati qaytariladi.

Misol:

```python
age = 22
isMarried = False
result = age > 21 or isMarried
print(result)  # True — chunki age > 21 ifodasi True
```

Istalgan qiymatlar bilan misol:

```python
result = 4 or "w"
print(result)  # 4 — 4 True deb baholanadi, birinchi qiymat qaytariladi

result = 0 or "w"
print(result)  # w — 0 False deb baholanadi, ikkinchi qiymat qaytariladi
```

---

### `not` — inkor (mantiqiy qiymatni teskari qiladi)

`not` operatori ifodaning mantiqiy qiymatini teskarisiga o‘zgartiradi:

- agar ifoda `False` bo‘lsa, `True` qaytaradi;
- agar ifoda `True` bo‘lsa, `False` qaytaradi.

Misol:

```python
age = 22
isMarried = False
print(not age > 21)   # False
print(not isMarried)  # True
print(not 4)          # False
print(not 0)          # True
```

---

## `in` operatori

`in` operatori biror qiymatning ma’lum bir to‘plam (ketma-ketlik) ichida mavjud yoki mavjud emasligini tekshiradi:

```python
qiymat in to'plam
```

Masalan, satr (string) belgilar ketma-ketligidan iborat. `in` operatori yordamida satr ichida ma’lum bir so‘z yoki qism satr borligini tekshirish mumkin:

```python
message = "hello world!"
hello = "hello"
print(hello in message)  # True — "hello" satri "hello world!" ichida bor

gold = "gold"
print(gold in message)   # False — "gold" satri "hello world!" ichida yo'q
```

Agar qiymatning to‘plamda **yo‘qligini** tekshirish kerak bo‘lsa, `not in` operatoridan foydalaniladi:

```python
message = "hello world!"
hello = "hello"
print(hello not in message)  # False — "hello" bor

gold = "gold"
print(gold not in message)   # True — "gold" yo'q
```

Shartli konstruktsiyalar dastur oqimini boshqarishning asosiy vositalaridan biridir. Ular **mantiqiy ifoda** (shart) natijasiga ko‘ra dastur bajarilishini turli tarmoqlarga yo‘naltiradi. Python dasturlash tilida shunday konstruktsiyalarning eng ko‘p qo‘llaniladigani — `if` konstruktsiyasidir.

`if` konstruktsiyasining umumiy sintaksisi quyidagicha:

```python
if mantiqiy_ifoda:
    amallar
[elif mantiqiy_ifoda:
    amallar]
[else:
    amallar]
```

Bu yerda:

- `mantiqiy_ifoda` — `True` yoki `False` qiymat qaytaradigan ifoda.
- `amallar` — shart bajarilganda (yoki bajarilmaganda) bajariladigan buyruqlar ketma-ketligi.

Eng sodda holatda `if` so‘zidan keyin mantiqiy ifoda yoziladi. Agar u `True` qiymat qaytarsa, `if` dan keyingi amallar bloki bajariladi. Python tilida blok chegaralari **indentatsiya** (qator boshidan bo‘shliq bilan surish) orqali belgilanadi. Odatda bu surish **4 ta bo‘shliq** bilan beriladi:

```python
language = "english"
if language == "english":
    print("Hello")
print("End")
```

Ushbu misolda `language` qiymati `"english"` ga teng bo‘lgani uchun `if` bloki ichidagi `print("Hello")` bajariladi. Natija:

```javascript
Hello
End
```

> ⚠️ **Eslatma:** `print("End")` qatori `if` blokiga tegishli emas, chunki u ichkariga surilmagan. Shu sababli u shart natijasidan qat’i nazar **har doim** bajariladi.

Agar `print("End")` qatorini ham ichkariga sursak, u `if` blokining bir qismi bo‘ladi:

```python
language = "english"
if language == "english":
    print("Hello")
    print("End")
```

---

## `else` bloki

Agar `if` sharti `False` bo‘lganda ham muayyan amal bajarilishini istasak, `else` blokidan foydalanamiz:

```python
language = "russian"
if language == "english":
    print("Hello")
else:
    print("Privet")
print("End")
```

Bu kodda quyidagi mantiq ishlaydi:

- Agar `language == "english"` sharti `True` bo‘lsa, `if` bloki bajariladi.
- Aks holda (`False` bo‘lsa), `else` bloki bajariladi.

Keltirilgan misolda shart `False` bo‘lgani uchun natija:

```javascript
Privet
End
```

`else` blokida ham bir nechta buyruq bo‘lishi mumkin. Bunda ularning barchasi bir xil indentatsiya darajasida bo‘lishi shart:

```python
language = "russian"
if language == "english":
    print("Hello")
    print("World")
else:
    print("Privet")
    print("Mir")
```

---

## `elif` bloki

Agar bir nechta turli shartlarni ketma-ket tekshirish zarur bo‘lsa, `elif` (else-if) blokidan foydalaniladi:

```python
language = "german"
if language == "english":
    print("Hello")
    print("World")
elif language == "german":
    print("Hallo")
    print("Welt")
else:
    print("Privet")
    print("Mir")
```

Dastur bajarilishi quyidagi tartibda amalga oshadi:

1. Avval `if` sharti tekshiriladi.
2. Agar u `False` bo‘lsa, navbatdagi `elif` sharti tekshiriladi.
3. Agar barcha shartlar `False` bo‘lsa, `else` bloki bajariladi (agar `else` yozilgan bo‘lsa).

Zaruratga ko‘ra bir nechta `elif` blokidan foydalanish mumkin:

```python
language = "german"
if language == "english":
    print("Hello")
elif language == "german":
    print("Hallo")
elif language == "french":
    print("Salut")
else:
    print("Privet")
```

---

## Ichma-ich `if` konstruktsiyalari

`if` konstruktsiyasi ichida yana boshqa `if` konstruktsiyasini yozish mumkin. Bunday tuzilma **ichma-ich (nested) shart operatori** deb yuritiladi:

```python
language = "english"
daytime = "morning"
if language == "english":
    print("English")
    if daytime == "morning":
        print("Good morning")
    else:
        print("Good evening")
```

Ushbu misolda:

- tashqi `if` `language` qiymatini tekshiradi;
- ichki `if/else` esa `daytime` qiymatiga qarab mos xabarni chiqaradi.

Natija:

```javascript
English
Good morning
```

> ⚠️ **Diqqat:** Ichma-ich `if` konstruktsiyalarida indentatsiya **hal qiluvchi ahamiyatga ega**. Noto‘g‘ri joylashtirilgan bo‘shliqlar dastur mantiqini butunlay o‘zgartirishi mumkin.
> 
> Quyidagi kod birinchi misolga o‘xshab ko‘rinsa ham, aslida boshqacha ishlaydi, chunki ikkinchi `if` tashqi blok ichida emas:

```python
language = "english"
daytime = "morning"
if language == "english":
    print("English")
if daytime == "morning":       # bu alohida if, ichki emas!
    print("Good morning")
else:
    print("Good evening")
```

Xuddi shuningdek, `elif` va `else` bloklari ichida ham ichma-ich `if` konstruktsiyalarini qo‘llash mumkin:

```python
language = "russian"
daytime = "morning"
if language == "english":
    if daytime == "morning":
        print("Good morning")
    else:
        print("Good evening")
else:
    if daytime == "morning":
        print("Dobroe utro")
    else:
        print("Dobryy vecher")
```
