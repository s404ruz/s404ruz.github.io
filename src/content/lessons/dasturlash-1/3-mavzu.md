---
title: "Taqqoslash va mantiqiy operatorlar"
subtitle: "if, else if, switch-case, ternar operatori"
course: "dasturlash-1"
kind: "mavzu"
number: 3
slug: "3-mavzu"
notionId: "26cbf1d8-d31f-8025-8e98-e75b7fdd8a9b"
updated: "2026-12-16T12:35:00.000Z"
---

### Shartli Ifodalar va taqqoslash amallari (C++)

**Shartli ifodalar** - bu ma'lum bir **shartni ifodalovchi** va **bool tipidagi qiymat** qaytaradigan ifodalar:

- **`true`** - agar shart to'g'ri bo'lsa
- **`false`** - agar shart noto'g'ri bo'lsa

Shartli ifodalarga **taqqoslash amallari** va **mantiqiy amallar** kiradi.

#### Taqqoslash amallari (Comparison Operators)

C++ dasturlash tilida quyidagi taqqoslash amallari mavjud:

- **`==`** **(Tenglik amali)**

Ikkala operand **teng** bo'lsa `true`, aks holda `false` qaytaradi:

```cpp
int a {10};
int b {4};
bool c {a == b};    // false (10 ≠ 4)
bool d {a == 10};   // true  (10 = 10)
```

- **`>`** **(Katta amali)**

Birinchi operand ikkinchisidan **katta** bo'lsa `true`, aks holda `false` qaytaradi:

```cpp
int a {10};
int b {4};
bool c {a > b};  // true (10 > 4)
```

- **`<`** **(Kichik amali)**

Birinchi operand ikkinchisidan **kichik** bo'lsa `true`, aks holda `false` qaytaradi:

```cpp
bool c {10 < 4}; // false (10 kichik emas 4 dan)
```

- **`<=`** **(Kichik yoki teng amali)**

Birinchi operand ikkinchisidan **kichik yoki teng** bo'lsa `true`, katta bo'lsa `false` qaytaradi:

```cpp
bool c = 10 <= 4;    // false (10 > 4)
bool d = 10 <= 14;   // true  (10 < 14)
```

- **`>=`** **(Katta yoki teng amali)**

Birinchi operand ikkinchisidan **katta yoki teng** bo'lsa `true`, kichik bo'lsa `false` qaytaradi:

```cpp
bool c = 10 >= 4;    // true  (10 > 4)
bool d = 10 >= 14;   // false (10 < 14)
```

- **`!=`** **(Teng emas amali)**

Operandlar **teng bo'lmasa** `true`, teng bo'lsa `false` qaytaradi:

cpp

```cpp
bool c {10 != 4};   // true  (10 ≠ 4)
bool d = 4 != 4;    // false (4 = 4)
```

### Mantiqiy Amallar

#### **`!`** **(NOT — mantiqiy inkor)**

Bu bitta operand bilan ishlaydigan (unar) amal boʻlib, agar operand `false` boʻlsa, `true` qaytaradi. Agar operand `true` boʻlsa, `false` qaytaradi.

```cpp
bool a {true};
bool b {!a};   // b ning qiymati false bo'ladi
bool c {!b};   // c ning qiymati true bo'ladi
```

#### **`&&`** **(AND — "VA" - mantiqiy ko'paytirish)**

Bu amal ikkala operandi ham `true` bo'lgandagina `true` qaytaradi. Agar kamida bitta operand `false` bo'lsa, natija `false` bo'ladi.

```cpp
bool a {true};
bool b {false};
bool c {a && b};    // false, chunki b - false
bool d {a && true}; // true, chunki ikkalasi ham true
```

#### **`||`** **(OR — "YOKI" yoki mantiqiy qo'shish)**

Bu amal kamida bitta operandi `true` bo'lsa, `true` qaytaradi. Faqatgina ikkala operandi ham `false` bo'lgandagina natija `false` bo'ladi.

```cpp
bool a {true};
bool b {false};
bool c {a || b};      // true, chunki a - true
bool d {b || false};  // false, chunki ikkalasi ham false
```

#### **`^`** **(XOR — istisno qiluvchi "YOKI")**

Bu amal operandlar **har xil** qiymatga ega bo'lgandagina `true` qaytaradi. Agar ikkala operand bir xil (`true` va `true` yoki `false` va `false`) bo'lsa, natija `false` bo'ladi.

```cpp
bool a {true};
bool b {false};
bool c {a ^ b};        // true, chunki qiymatlar har xil (true va false)
bool d {a ^ true};     // false, chunki qiymatlar bir xil (true va true)
```

> Taqqoslash amallari (`==`, `>`) mantiqiy amallardan (`&&`, `||`) yuqoriroq **ustuvorlikka (prioritetga)** ega. Shuning uchun `a == 5 && b > 8` ifodasida avval `a == 5` (`true`) va   
> `b > 8` (`false`) hisoblanadi, keyin esa shu natijalar (`true` && `false`) `&&` amaliga uzatiladi.

Mantiqiy amallar taqqoslash amallarini birlashtirish uchun juda qulay:

```cpp
#include <iostream>
 
int main()
{
    int a {5};
    int b {8};
    
    // std::boolalpha natijani "true" yoki "false" ko'rinishida chiqaradi
    std::cout << std::boolalpha;
 
    // a==5 (true) VA b>8 (false) => false
    bool result1 = a == 5 && b > 8;
    std::cout << "(a == 5 && b > 8) natijasi: " << result1 << std::endl;
 
    // a==5 (true) YOKI b>8 (false) => true
    bool result2 = a == 5 || b > 8;
    std::cout << "(a == 5 || b > 8) natijasi: " << result2 << std::endl;
}
```

`&&` va `||` operatorlari **"dangasa, lekin aqlli"** hisoblanadi. Ular natija aniq bo'lishi bilan ikkinchi shartni tekshirmaydi ham.

- `&&` uchun:

    ```c++
    bool result = (a == 6) && (b == 8); // a==6 birinchi shart
    ```

    Bu yerda birinchi shart `a == 6` darhol `false` natija beradi. `&&` amalining natijasi `true` bo'lishi uchun ikkala shart ham `true` bo'lishi kerak. Birinchisi `false` bo'ldimi, demak, ikkinchisi nima bo'lishidan qat'iy nazar, yakuniy natija baribir `false` bo'ladi. Shuning uchun kompilyator "dangasalik" qilib, `b == 8` shartini tekshirib ham o'tirmaydi.

- `||` uchun:

    ```c++
    bool result = (a == 5) || (b == 0); // a==5 birinchi shart
    ```

    Bu yerda birinchi shart `a == 5` darhol `true` natija beradi. `||` amalining natijasi `true` bo'lishi uchun kamida bitta shart `true` bo'lishi yetarli. Birinchisi `true` bo'ldimi, demak, yakuniy natija aniq `true`! Kompilyator `b == 0` shartini tekshirmaydi.

#### Operatorlar ustuvorligi

| Daraja     | Operatorlar       |
| ---------- | ----------------- |
| 1 (yuqori) | `!`               |
| 2          | `<` `<=` `>` `>=` |
| 3          | `==` `!=`         |
| 4          | `&&`              |
| 5 (past)   | `||`              |

## `if-else` Konstruksiyasi

`if-else` konstruksiyasi shartga bog'liq ravishda dastur oqimini bir nechta mumkin bo'lgan yo'llardan biriga yo'naltiradi. U shartning rostligini tekshiradi va agar shart rost bo'lsa, ma'lum bir instruksiyalar blokini bajaradi.

Eng sodda ko'rinishda `if` konstruksiyasi quyidagicha yoziladi:

```cpp
if (shart)
{
    // instruksiyalar;
}
```

**Shart** sifatida `true` (rost) yoki `false` (yolg'on) qiymat qaytaradigan ifoda ishlatiladi. Agar shart `true` bo'lsa, `if` blokining ichidagi instruksiyalar bajariladi. Agar `false` bo'lsa, bu blok shunchaki "tashlab ketiladi" va dastur undan keyingi qatordan davom etadi.

**Misol (shart rost bo'lganda):**

```cpp
#include <iostream>
 
int main()
{
    int a {8};
    if(a == 8)
    {
        std::cout << "a == 8" << std::endl;
    }
    std::cout << "Dastur tugadi" << std::endl;
}
```

Bu yerda `a == 8` sharti rost (`true`), shuning uchun `if` bloki ichidagi `std::cout` ishlaydi. Natija:

```bash
a == 8
Dastur tugadi
```

**Misol (shart yolg'on bo'lganda):**

```cpp
#include <iostream>
 
int main()
{
    int a {8};
    if(a == 7) // Shart yolg'on (false)
    {
        std::cout << "a == 7" << std::endl;
    }
    std::cout << "Dastur tugadi" << std::endl;
}
```

Bu yerda `a == 7` sharti yolg'on (`false`), shuning uchun `if` bloki bajarilmaydi. Natija:

```cpp
Dastur tugadi
```

> **Muhim:** Agar `if` blokida faqat bitta instruksiya bo'lsa, figurali qavslarni (`{}`) yozmaslik mumkin.

**Misol:**

```cpp
if(a == 8)
    std::cout << "a == 8" << std::endl;
```

### `if-else` — "Aks holda"

`if` konstruksiyasining to'liq shakli `else` operatorini o'z ichiga oladi.

```cpp
if(shart)
{
    // Shart rost bo'lganda bajariladigan instruksiyalar
}
else
{
    // Shart yolg'on bo'lganda bajariladigan instruksiyalar
}
```

Bu konstruksiya "agar shart rost bo'lsa, buni bajar, **aks holda**, bunisini bajar" deb o'qiladi. Dastur yo `if` blokini, yo `else` blokini bajaradi, lekin hech qachon ikkalasini ham bajarmaydi.

```cpp
#include <iostream> 
 
int main()
{
    int n {21};
    if (n > 22)
    {
        std::cout << "n > 22" << std::endl;
    }
    else
    {
        std::cout << "n <= 22" << std::endl;
    }
}
```

Bu yerda `n > 22` sharti yolg'on, shuning uchun `else` bloki bajariladi va ekranga `"n <= 22"` yozuvi chiqadi.

### `if-else if-else` — Zanjirsimon shartlar

Ko'pincha bizda ikkita emas, balki bir nechta variant bo'ladi. Bunday hollarda `else if` konstruksiyasidan foydalanamiz.

```cpp
#include <iostream> 
 
int main()
{
    int n {22};
    if (n > 22)
    {
        std::cout << "n > 22" << std::endl;
    }
    else if (n < 22)
    {
        std::cout << "n < 22" << std::endl;
    }
    else // n > 22 ham, n < 22 ham bo'lmasa, demak, n == 22
    {
        std::cout << "n == 22" << std::endl;
    }
}
```

Dastur shartlarni ketma-ket tekshiradi. Qaysi biri birinchi bo'lib `true` natija bersa, o'sha blokni bajaradi va qolgan zanjirni tekshirmaydi. Eng oxiridagi `else` bloki yuqoridagi hech bir shart bajarilmaganda ishga tushadi.

- **Butun sonlar shart sifatida**

    Agar `if` shartida `bool` o'rniga butun son ishlatilsa, **Nol (****`0`****) bu** **`false`**, **noldan boshqa har qanday son esa** **`true`** deb qabul qilinadi.

- **Ichma-ich joylashgan** **`if`**

    `if` bloklari ichida boshqa `if` bloklarini ham yozish mumkin.

```cpp
if (a == 5)
{
// Bu blok faqat a=5 bo'lganda ishlaydi
if (b == 8)
{
// Bu blok faqat a=5 VA b=8 bo'lganda ishlaydi
std::cout << "a=5 va b=8" << std::endl;
}
}
```

#### **`if`** **ichida o'zgaruvchi e'lon qilish (C++17 dan boshlab)**

Ba'zan o'zgaruvchi faqat `if-else` bloki uchun kerak bo'ladi. Bunday o'zgaruvchini `if` shartining o'zida e'lon qilish mumkin:

```cpp
#include <iostream>
  
int main()
{
    int a {10};
    int b {3};
      
    if(int qoldiq {a % b}; qoldiq == 0)
    {
        std::cout << "a soni b ga qoldiqsiz bo'linadi" << std::endl;
    }
    else
    {
        // 'qoldiq' o'zgaruvchisi faqat shu yerda mavjud
        std::cout << "a ni b ga bo'lganda " << qoldiq << " qoldiq qoladi" << std::endl;
    }
    // Bu yerda 'qoldiq' o'zgaruvchisi mavjud emas!
}
```

Buning afzalligi shundaki, `qoldiq` o'zgaruvchisi faqat `if-else` bloki ichida "yashaydi" va tashqaridagi kodni "ifloslantirmaydi".

### Ternar Operatori (`? :`)

Ternar operatori — bu `if-else` konstruksiyasining juda qisqa va ixcham ko'rinishi. U uchta operand qabul qiladi:
`shart ? ifoda1 : ifoda2`

- Agar `shart` `true` bo'lsa, `ifoda1` bajariladi (yoki qaytariladi).
- Agar `shart` `false` bo'lsa, `ifoda2` bajariladi (yoki qaytariladi).

```cpp
int a=5, b=8, c;
if (a > b) {
    c = a;
} else {
    c = b;
}
// c = 8
```

**Ternar operatori bilan:**

```cpp
int a=5, b=8;
int c = (a > b) ? a : b; // Agar a>b bo'lsa c=a, aks holda c=b
// c = 8
```

### switch/case

Agar `if-else` zanjiri ketma-ket savollar berib, to'g'ri javobni topishga o'xshasa, `switch-case` ko'p qavatli binodagi liftga o'xshaydi. Siz unga aniq bir qavat raqamini berasiz va u to'g'ridan-to'g'ri o'sha qavatga boradi.

#### `switch-case` konstruksiyasi

`switch-case` konstruksiyasi bitta ifodaning qiymatini bir nechta mumkin bo'lgan qiymatlar to'plami bilan solishtirish imkonini beradi. Uning umumiy ko'rinishi quyidagicha:

```cpp
switch (ifoda)
{
    case qiymat_1:
        // instruksiyalar_1;
        break;
    case qiymat_2:
        // instruksiyalar_2;
        break;
    // ...
    default:
        // standart holatdagi instruksiyalar;
        break;
}
```

- `switch` kalit so'zidan keyin qavslar ichida qiymati tekshiriladigan **ifoda** yoziladi. Bu ifoda butun son (`int`, `char` kabi) yoki sanaladigan tur (`enum`) bo'lishi kerak. **`double`** **yoki** **`std::string`** **bilan ishlamaydi!**
- Ifodaning qiymati ketma-ket `case` kalit so'zidan keyingi **qiymatlar** bilan solishtiriladi.
- Agar moslik topilsa, o'sha `case` bloki ichidagi instruksiyalar bajariladi.
- `default` bloki (ixtiyoriy) yuqoridagi `case` larning birortasi ham mos kelmagan holda bajariladi.

#### `break` operatori

Har bir `case` blokining oxirida **`break`** operatori turadi. Uning vazifasi — mos kelgan blok bajarilgandan so'ng, butun `switch` konstruksiyasidan chiqib ketishni ta'minlash.
**Misol (break bilan):**

```cpp
#include <iostream>
 
int main()
{
    int x {2};
      
    switch(x)
    {
        case 1: 
            std::cout << "x = 1" << "\n";
            break;
        case 2: 
            std::cout << "x = 2" << "\n";
            break; // Dastur shu yerda switch'dan chiqib ketadi
        case 3: 
            std::cout << "x = 3" << "\n";
            break;
        default: 
            std::cout << "x noma'lum" << "\n";
            break;
    }
}
```

`x` ning qiymati 2 bo'lgani uchun `case 2:` bloki ishlaydi. `break` operatoriga duch kelgach, dastur `switch` dan chiqadi va qolgan `case` lar tekshirilmaydi. Natija:

```bash
x = 2
```

#### `break` bo'lmasa nima bo'ladi?

Agar `break` operatorini yozmasak, dastur mos kelgan `case` dan boshlab, keyingi `break` ga duch kelguncha (yoki `switch` tugaguncha) **barcha** **`case`** **larni ketma-ket bajarib ketaveradi**. Bunga "fallthrough" deyiladi.
**Misol (breaksiz):**

```cpp
#include <iostream>
 
int main()
{
    int x {2};
      
    switch(x)
    {
        case 1: 
            std::cout << "x = 1" << "\n";
        case 2: 
            std::cout << "x = 2" << "\n"; // Shu yerdan boshlaydi...
        case 3: 
            std::cout << "x = 3" << "\n"; // ...va davom etadi
        default: 
            std::cout << "x noma'lum" << "\n"; // ...va bu yerda tugaydi
    }
}
```

```bash
x = 2
x = 3
x noma'lum
```

#### **Shartlarni birlashtirish**

Bir nechta `case` uchun bitta instruksiyalar to'plamini belgilash mumkin. Bu "pastga yeyilish"(fallThrouhg) holatidan foydali maqsadda foydalanishdir.

```cpp
#include <iostream>
  
int main()
{
    int x {3};
        
    switch(x)
    {
        case 1:
        case 2: 
            std::cout << "x = 1 yoki 2" << "\n";
            break;
        case 3: 
        case 4:
            std::cout << "x = 3 yoki 4" << "\n";
            break;
        case 5:
            std::cout << "x = 5" << "\n";
            break;
    }
}
```

Bu yerda `x` ning qiymati 3 bo'lgani uchun dastur `case 3:` ga "sakraydi". U yerda hech qanday kod va `break` yo'qligi uchun pastga "yeyilib", `case 4:` blokini bajaradi. Natija: `x = 3 yoki 4`.

**`case`** **bloklarida o'zgaruvchilar**

Agar `case` bloki ichida o'zgaruvchi e'lon qilmoqchi bo'lsangiz, bu blokni **figurali qavslar** **`{}`** ichiga olishingiz shart. Bu o'zgaruvchi uchun alohida ko'rinish doirasini (scope) yaratadi.

```cpp
switch(x)
{
    case 1:
    {
        int a {10};
        std::cout << a << std::endl;
        break;
    }
    case 2:
    {
        int b {20};
        std::cout << b << std::endl;
        break;
    }
}
```

**`switch`** **bilan ishlashning zamonaviy usullari (C++17)**

C++17 standartidan boshlab, if kabi switch konstruksiyasining o'zida ham o'zgaruvchi e'lon qilish mumkin.

```text
switch (initsializatsiya; ifoda)
```

```cpp
#include <iostream>
  
int main()
{
    char op = '+';
    int n = 10;
    
    // 'k' o'zgaruvchisi faqat shu switch ichida "yashaydi"
    switch (int k {2}; op)
    {
        case '+':
            std::cout << n + k << std::endl; // 12
            break;
        case '-':
            std::cout << n - k << std::endl;
            break;
    }
    // Bu yerda 'k' o'zgaruvchisiga murojaat qilib bo'lmaydi
}
```

Bu usul o'zgaruvchining "yashash" doirasini cheklab, kodni toza saqlashga yordam beradi.
