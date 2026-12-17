---
title: "Takrorlash operatorlari (Loops)"
course: "dasturlash-asoslari"
kind: "mavzu"
number: 5
slug: "5-mavzu"
notionId: "31abf1d8-d31f-81a8-a363-ed0fe52f7455"
updated: "2026-10-20T02:28:00.000Z"
---

## Sikllar

Sikllar (takrorlash konstruktsiyalari) dasturda bir xil yoki o‘xshash amallarni ko‘p marotaba bajarish uchun qo‘llaniladi. Sikl odatda quyidagi ikki tarkibiy qismdan iborat bo‘ladi:

- **shart yoki to‘plam** (sikl qachon va nechta marta ishlashini belgilaydi);
- **sikl tanasi** (har bir takrorlanishda bajariladigan buyruqlar bloki).

Python tilida sikllarning asosiy ikki turi mavjud:

- `while`
- `for`

---

### `while` sikli

`while` sikli har bir iteratsiya (takrorlanish) boshida shartni tekshiradi. Shart `True` bo‘lsa, sikl tanasi bajariladi. Shart `False` bo‘lganda esa sikl to‘xtaydi.

Umumiy ko‘rinishi:

```python
while shartli_ifoda:
    amallar
```

`while` dan keyin yozilgan `shartli_ifoda` `True` yoki `False` qiymat qaytarishi kerak. Sikl tanasi esa indentatsiya (odatda **4 ta bo‘shliq**) bilan ichkariga suriladi.

Quyidagi misolda `number` qiymati 5 dan kichik bo‘lguncha sikl ishlaydi:

```python
number = 1

while number < 5:
    print(f"number = {number}")
    number += 1
print("Dastur tugadi")
```

Bu yerda sikl tanasi ikki amaldan iborat:

```python
print(f"number = {number}")  # qiymatni chiqaradi
number += 1                  # qiymatni 1 ga oshiradi
```

> ⚠️ **Eslatma:** `print("Dastur tugadi")` qatori sikl tanasiga kirmaydi, chunki u ichkariga surilmagan. Shu sababli u sikl qanday yakunlanishidan qat’i nazar **har doim** bajariladi.

Siklning ishlash jarayonini quyidagicha ifodalash mumkin:

| Iteratsiya | `number` qiymati | Shart `number < 5` | Natija                   |
| ---------- | ---------------- | ------------------ | ------------------------ |
| 1          | 1                | True               | `number = 1` chiqariladi |
| 2          | 2                | True               | `number = 2` chiqariladi |
| 3          | 3                | True               | `number = 3` chiqariladi |
| 4          | 4                | True               | `number = 4` chiqariladi |
| —          | 5                | False              | Sikldan chiqiladi        |

Natija:

```javascript
number = 1
number = 2
number = 3
number = 4
Dastur tugadi
```

#### `while` da `else` bloki

Python’da `while` sikliga `else` blokini ham qo‘shish mumkin. `else` bloki sikl **odatiy tarzda tugaganda**, ya’ni shart `False` bo‘lib sikl to‘xtaganidan keyin bajariladi:

```python
number = 1

while number < 5:
    print(f"number = {number}")
    number += 1
else:
    print(f"number = {number}. Sikl tugadi")
print("Dastur tugadi")
```

Natija:

```javascript
number = 1
number = 2
number = 3
number = 4
number = 5. Sikl tugadi
Dastur tugadi
```

`else` bloki, ayniqsa, shart **boshidan** `False` bo‘lib chiqsa foydali bo‘ladi:

```python
number = 10

while number < 5:
    print(f"number = {number}")
    number += 1
else:
    print(f"number = {number}. Sikl tugadi")
```

Bu yerda `number = 10` bo‘lgani uchun `number < 5` sharti darhol `False` bo‘ladi. Natijada sikl tanasi bir marta ham bajarilmaydi va to‘g‘ridan-to‘g‘ri `else` blokiga o‘tiladi.

---

### `for` sikli

`for` sikli ma’lum bir **to‘plam** (iterable) elementlarini ketma-ket aylanib chiqib, har bir element uchun sikl tanasini bajaradi.

Umumiy ko‘rinishi:

```python
for o'zgaruvchi in to'plam:
    amallar
```

Masalan, satr (string) belgilar ketma-ketligidan iborat. `for` yordamida satrning har bir belgisini alohida chiqarish mumkin:

```python
message = "Hello"

for c in message:
    print(c)
```

Natija:

```javascript
H
e
l
l
o
```

#### `range()` funksiyasi

`for` sikli amaliyotda ko‘pincha `range()` funksiyasi bilan birga ishlatiladi. `range()` sonlar ketma-ketligini hosil qiladi.

**1) Faqat maksimal qiymat berilganda** (`0` dan boshlaydi, oxirgi qiymat kiritilmaydi):

```python
for n in range(10):
    print(n, end=" ")
# 0 1 2 3 4 5 6 7 8 9
```

**2) Minimal va maksimal qiymat berilganda**:

```python
for n in range(4, 10):
    print(n, end=" ")
# 4 5 6 7 8 9
```

**3) Qadam (har nechta oshishi) berilganda**:

```python
for n in range(0, 10, 2):
    print(n, end=" ")
# 0 2 4 6 8
```

> 💡 `range(boshi, oxiri, qadam)` ko‘rinishida **oxiri** parametri ko‘rsatilgan qiymatni o‘z ichiga olmaydi.

#### `for` da `else` bloki

`for` siklida ham `else` bloki mavjud bo‘lishi mumkin. U sikl odatiy tugagach bajariladi:

```python
message = "Hello"
for c in message:
    print(c)
else:
    print(f"Oxirgi belgi: {c}. Sikl tugadi")
print("Dastur tugadi")
```

Natija:

```javascript
H
e
l
l
o
Oxirgi belgi: o. Sikl tugadi
Dastur tugadi
```

> 💡 `else` blokida siklda ishlatilgan o‘zgaruvchilarga (masalan, `c`) murojaat qilish mumkin.

---

### Ichma-ich sikllar

Bir sikl tanasi ichida yana boshqa sikl bo‘lishi mumkin. Bunday tuzilma **ichma-ich (nested) sikl** deyiladi. Masalan, ko‘paytirish jadvalini chiqarish:

```python
i = 1
j = 1
while i < 10:
    while j < 10:
        print(i * j, end="\t")
        j += 1
    print("\n")
    j = 1
    i += 1
```

Bu yerda:

- tashqi sikl `i` ni 1 dan 9 gacha oshiradi;
- har bir `i` uchun ichki sikl `j` ni 1 dan 9 gacha oshirib, `i * j` natijasini chiqaradi;
- ichki sikl tugagach, `j` qayta 1 ga tenglanadi.

`for` sikllari ham ichma-ich qo‘llanishi mumkin:

```python
for c1 in "ab":
    for c2 in "ba":
        print(f"{c1}{c2}")
```

Natija — `a` va `b` harflaridan tuziladigan kombinatsiyalar:

```javascript
ab
aa
bb
ba
```

---

### `break` va `continue` operatorlari

Sikl bajarilishini boshqarish uchun ikki ta maxsus operator mavjud:

| Operator   | Vazifasi                                        |
| ---------- | ----------------------------------------------- |
| `break`    | Sikldan to'liq chiqadi                          |
| `continue` | Joriy iteratsiyani o'tkazib, keyingisiga o'tadi |

#### `break` — sikldan chiqish

```python
number = 0
while number < 5:
    number += 1
    if number == 3:   # number 3 ga teng bo'lsa, sikldan chiqamiz
        break
    print(f"number = {number}")
```

Natija:

```javascript
number = 1
number = 2
```

Bu misolda `number` 3 ga yetganda `break` ishlaydi va sikl darhol to‘xtaydi.

#### `continue` — keyingi iteratsiyaga o‘tish

```python
number = 0
while number < 5:
    number += 1
    if number == 3:   # number 3 ga teng bo'lsa, bu iteratsiyani o'tkazib yuboramiz
        continue
    print(f"number = {number}")
```

Natija:

```javascript
number = 1
number = 2
number = 4
number = 5
```

Bu yerda `number` 3 ga teng bo‘lgan iteratsiyada `print` bajarilmaydi, lekin sikl keyingi iteratsiyalarni davom ettiradi.
