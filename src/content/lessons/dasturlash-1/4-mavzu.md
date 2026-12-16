---
title: "Takrorlanuvchi jarayonlar"
subtitle: "for, while, do-while, range-for. break va continue"
course: "dasturlash-1"
kind: "mavzu"
number: 4
slug: "4-mavzu"
notionId: "277bf1d8-d31f-8059-af5b-c4e39ad8e362"
updated: "2026-12-16T12:35:00.000Z"
---

C++ dasturlash tilida sikllar ma'lum bir shart bajarilib turganda, kodning ma'lum bir qismini qayta-qayta bajarish uchun ishlatiladi. Bu kodni takrorlashdan saqlaydi va dasturni ancha samarali qiladi. C++ da uchta asosiy sikl turi mavjud: `while`, `for` va `do...while`.

## `while` sikli

`while` sikli uning sharti rost (`true`) bo'lganda ma'lum bir kodni bajaradi. Uning umumiy ko'rinishi quyidagicha:

```cpp
while(shart)
{
    // bajariladigan amallar
}
```

`while` kalit so'zidan so'ng qavs ichida `true` yoki `false` qiymat qaytaradigan shart yoziladi. Shart rost bo'lsa, figurali qavslar ichidagi sikl tanasi bajariladi. Bu jarayon shart `false` qiymat qaytarguncha davom etadi.

Masalan, 1 dan 9 gacha bo'lgan sonlarning kvadratlarini chiqaramiz:

```cpp
#include <iostream>
 
int main()
{  
    int i {1};
    while(i < 10)
    {
        std::cout << i << " * " << i << " = " << i * i << std::endl;
        i++; // i ning qiymatini 1 ga oshirish (inkrement)
    }
}
```

Bu yerda `i < 10` sharti rost bo'lib turganda, `while` sikli ishlaydi. Sikl ichida sonning kvadrati konsolga chiqariladi va `i` o'zgaruvchisining qiymati bittaga oshiriladi. `i` ning qiymati 10 ga yetganda, `i < 10` sharti `false` bo'ladi va sikl o'z ishini yakunlaydi.

**Dastur natijasi:**

```bash
1 * 1 = 1
2 * 2 = 4
3 * 3 = 9
4 * 4 = 16
5 * 5 = 25
6 * 6 = 36
7 * 7 = 49
8 * 8 = 64
9 * 9 = 81
```

Siklning har bir marta aylanishi **iteratsiya** deb ataladi. Yuqoridagi misolda 9 ta iteratsiya bo'ldi.

> Agar sikl tanasi faqat bitta qator koddan iborat bo'lsa, figurali qavslarni ({}) tushirib qoldirish mumkin.

## `for` sikli

`for` sikli ko'pincha biror amalni oldindan belgilangan marta takrorlash uchun ishlatiladi. Uning umumiy ko'rinishi:

```bash
for (initsializator; shart; iteratsiya)
{
// sikl tanasi
}
```

- **initsializator**: Sikl boshlanishidan oldin bir marta bajariladi. Odatda bu yerda sikl hisoblagichi (o'zgaruvchi) e'lon qilinadi va unga boshlang'ich qiymat beriladi.
- **shart**: Har bir iteratsiya boshlanishidan oldin tekshiriladi. Agar rost bo'lsa, sikl tanasi bajariladi. Aks holda, sikl to'xtaydi.
- **iteratsiya**: Sikl tanasi bajarib bo'linganidan so'ng amalga oshiriladi. Odatda bu yerda hisoblagichning qiymati o'zgartiriladi (masalan, bittaga oshiriladi).

Keling, yuqoridagi sonlarning kvadratlarini hisoblash dasturini `for` sikli yordamida qayta yozamiz:

```cpp
#include <iostream>
 
int main()
{  
    for(int i {1}; i < 10; i++)
    {
        std::cout << i << " * " << i << " = " << i * i << std::endl;
    }
}
```

Bu yerda:

1. `int i {1}` – `i` nomli hisoblagich yaratildi va unga 1 qiymati berildi.
2. `i < 10` – sikl `i` ning qiymati 10 dan kichik bo'lguncha davom etishi belgilandi.
3. `i++` – har bir iteratsiyadan so'ng `i` ning qiymati 1 ga oshirib boriladi.

Natija `while` sikli bilan bir xil bo'ladi. 

`for` siklining qismlarini yozish majburiy emas, lekin nuqtali vergullar (`;`) saqlanishi kerak:

```cpp
int i {1};
for(; i < 10;)
{
    std::cout << i << " * " << i << " = " << i * i << std::endl;
    i++;
}
```

Bu yerda hisoblagichni initsializatsiya qilish sikldan tashqarida, qiymatini o'zgartirish esa sikl tanasida bajarilmoqda.

### `for-each` uslubidagi sikl (diapazonli `for`)

Bu `for` siklining maxsus shakli bo'lib, massivlar, qatorlar (string) va boshqa ketma-ketliklar bilan ishlash uchun mo'ljallangan.

```cpp
for(tur o'zgaruvchi : ketma-ketlik)
{
    // instruksiyalar;
}
```

Bu sikl berilgan ketma-ketlikdagi har bir elementni navbatma-navbat olib, vaqtinchalik o'zgaruvchiga yuklaydi va sikl tanasini bajaradi.

Masalan, butun sonlar ketma-ketligini ekranga chiqarish:

```cpp
#include <iostream>
  
int main()
{  
    for (int n : {2, 3, 4, 5})
    {
        std::cout << n << std::endl;
    }
}
```

Bu yerda sikl `{2, 3, 4, 5}` ketma-ketligidagi har bir sonni `n` o'zgaruvchisiga olib, konsolga chiqaradi.

## `do...while` sikli

`do...while` sikli `while` ga o'xshaydi, lekin unda shart sikl tanasi bajarib bo'linganidan keyin tekshiriladi. Shu sababli, `do...while` siklining tanasi shart qanoatlantirmasa ham, **kamida bir marta** bajarilishini kafolatlaydi.

Uning umumiy ko'rinishi:

```cpp
do
{
    // instruksiyalar
}
while(shart);
```

Masalan:

```cpp
#include <iostream>
 
int main()
{  
    int i {6};
    do
    {
        std::cout << i << std::endl;
        i--;
    }
    while(i > 0);
}
```

Bu kod `i` ning qiymati 0 dan katta bo'lguncha 6 marta ishlaydi. Hatto `i` ning boshlang'ich qiymati shartga to'g'ri kelmasa ham (masalan, `i = -1`), sikl bir marta ishlaydi va `-1` ni ekranga chiqaradi, shundan so'ng shart tekshiriladi va sikl to'xtaydi.

## Ichma-ich joylashgan sikllar

Bir sikl ichida boshqa bir siklni ishlatish mumkin. Bu **ichma-ich joylashgan sikllar** deb ataladi. Ular matritsalar, jadvallar va boshqa murakkab tuzilmalar bilan ishlashda juda foydali.

Masalan, karra jadvalini chiqarish uchun ichma-ich `for` siklidan foydalanamiz:

```cpp
#include <iostream>
 
int main()
{  
    for (int i {1}; i < 10; i++)
    {
        for(int j {1}; j < 10; j++)
        {
            std::cout << i * j << "\t"; // \t - tabulyatsiya belgisi
        }
        std::cout << std::endl; // Yangi qatorga o'tish
    }
}
```

Tashqi sikl (`i` bo'yicha) qatorlarni, ichki sikl (`j` bo'yicha) esa har bir qatordagi ustunlarni boshqaradi.

## `break` va `continue` operatorlari

Bu operatorlar siklning bajarilishini boshqarishga yordam beradi.

- `break`: Bu operatorga duch kelganda, sikl o'z ishini **darhol to'xtatadi** va dastur sikldan keyingi qatordan ishlashni davom ettiradi.
- `continue`: Bu operator joriy iteratsiyani to'xtatadi va siklning **keyingi iteratsiyasiga** o'tadi. `continue` dan keyingi kodlar joriy iteratsiyada bajarilmaydi.

Masalan, 1 dan 10 gacha bo'lgan faqat toq sonlar yig'indisini topamiz:

```cpp
#include <iostream>
int main()
{
    int result {};
    for (int i {1}; i < 10; i++)
    {
        if (i % 2 == 0) // Agar son juft bo'lsa...
        {
            continue; // ...keyingi iteratsiyaga o'tish
        }
        result += i;
    }
    std::cout << "result = " << result << std::endl; // result = 25
}
```

Bu yerda `i` ning qiymati juft bo'lganda `continue` operatori `result += i;` qatorini o'tkazib yuboradi va siklni `i` ning keyingi qiymati bilan davom ettiradi.

## Cheksiz sikllar

Ba'zan sikl cheksiz aylanishi kerak bo'ladi (masalan, o'yinlarda yoki foydalanuvchidan doimiy ma'lumot kutadigan dasturlarda). Bunday sikllar `break` operatori yordamida to'xtatilishi mumkin.

```cpp
// for yordamida cheksiz sikl
for (;;) {
    // ...
}

// while yordamida cheksiz sikl
while (true) {
    // ...
}
```
