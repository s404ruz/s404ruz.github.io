---
title: "Ko‘rsatkichlar (Pointers)"
subtitle: "& va * operatorlari. Constant Pointer va Pointer to Constant"
course: "dasturlash-1"
kind: "mavzu"
number: 10
slug: "10-mavzu"
notionId: "41dbf1d8-d31f-8115-ab4d-c178b94c89bb"
updated: "2026-12-16T12:36:00.000Z"
---

### Mundarija

1. Xotira manzili va `&` operatori — bayt va xotira modeli, o‘zgaruvchining nomi, turi, qiymati va manzili, manzil olish va uni ekranga chiqarish, `sizeof`.
2. Ko‘rsatkichlar: e’lon qilish va `*` operatori — ko‘rsatkich tushunchasi, e’lon qilish, manzil berish, qiymatga murojaat, ko‘rsatkich orqali o‘zgartirish va qayta yo‘naltirish, `&` va `*` bog‘liqligi.
3. Bo‘sh va aniqlanmagan ko‘rsatkichlar — aniqlanmagan ko‘rsatkich xavfi, `nullptr`, `NULL` va `0` farqi, ishlatishdan oldin tekshirish, osilib qolgan ko‘rsatkich, xavfsiz ishlash qoidalari.
4. O‘zgarmasga ko‘rsatkich va o‘zgarmas ko‘rsatkich — `const int*`, `int* const`, `const int* const`, o‘ngdan chapga o‘qish qoidasi, moslik qoidalari va to‘g‘ri tanlov.
5. Ko‘rsatkichni funksiyaga uzatish — manzil orqali asl qiymatni o‘zgartirish, `swap`, bir nechta natija qaytarish, `const` parametr, `nullptr` tekshiruvi, havola bilan taqqoslash, lokal manzilni qaytarish xatosi.
6. Kompleks amaliy loyiha: “Hisob-kitob yordamchisi” — funksiyalarni loyihalash, to‘liq kod, sinash, qasddan xato chaqirish, mustaqil kompleks topshiriqlar va yakuniy nazorat savollari.

---

## 1-bob. Xotira manzili va `&` operatori

### Bobning maqsadi

Ushbu bobda kompyuter xotirasining tuzilishi, bayt va xotira manzili tushunchalari, o‘zgaruvchining xotirada joylashuvi hamda `&` (manzil olish) operatori o‘rganiladi. Bob yakunida talaba o‘zgaruvchining nomi, turi, qiymati va manzilini bir-biridan farqlashi, `&` operatori yordamida manzilni olib ekranga chiqarishi hamda `sizeof` yordamida o‘zgaruvchi egallagan baytlar sonini aniqlashi kerak.

**Eslatma:** ko‘rsatkich arifmetikasi, massiv va ko‘rsatkich munosabati hamda dinamik xotira (`new` va `delete`) 11-mavzuda o‘rganiladi. Ko‘rsatkichga ko‘rsatkich, funksiya ko‘rsatkichlari va aqlli ko‘rsatkichlar keyingi kurslarda ko‘riladi.

### 1.1. Dastur ma’lumotni qayerda saqlaydi?

Dasturda quyidagi qatorni yozdik:

```cpp
int yosh = 20;
```

Keyingi qatorda `cout << yosh;` desak, kompyuter `20` sonini qayerdan topadi? “yosh” so‘zining o‘zi kompyuter uchun hech narsani anglatmaydi, u faqat dasturchi uchun qulay nom.

Javob quyidagicha: dastur ishlayotganda barcha o‘zgaruvchilar kompyuterning **operativ xotirasida** (RAM) saqlanadi. Xotirani juda uzun ko‘cha deb tasavvur qiling. Bu ko‘chada uylar ketma-ket joylashgan va har bir uyning o‘z raqami bor. Uy — xotiraning eng kichik yacheykasi (bayt), uy raqami esa uning **manzili**.

Kompilyator `int yosh = 20;` qatorini ko‘rganda ikkita ish qiladi:

1. Xotiradan `int` uchun yetarli bo‘sh joy ajratadi.
2. `yosh` nomini shu joyning manzili bilan bog‘laydi.

Demak, o‘zgaruvchi nomi aslida xotiradagi joyga qo‘yilgan qulay “yorliq”. Ish davomida biz manzilni ko‘rmaymiz, chunki kompilyator nomni manzilga o‘zi almashtirib beradi. Ammo ko‘rsatkichlarni tushunish uchun aynan shu manzilni ko‘ra olish va u bilan ishlay olish kerak. Shuning uchun bu mavzuni xotira manzilidan boshlaymiz: manzilni tushunmay turib ko‘rsatkichni tushunib bo‘lmaydi.

### 1.2. Bayt, manzil va xotira modeli

**Bit** — axborotning eng kichik birligi, u faqat `0` yoki `1` qiymat oladi. **Bayt** — 8 ta bitdan iborat birlik. Bir bayt $2^{8} = 256$ xil qiymat (0 dan 255 gacha) saqlay oladi.

Operativ xotira — baytlar ketma-ketligi. Har bir baytga 0 dan boshlab ketma-ket raqam beriladi. Bu raqam shu baytning **manzili** (address) deyiladi. Quyidagi jadval xotiraning o‘quv modelini ko‘rsatadi:

| Manzil | 1000 | 1001 | 1002 | 1003 | 1004 | 1005 | 1006 | 1007 |
| ------ | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| Bayt   | ?    | ?    | ?    | ?    | ?    | ?    | ?    | ?    |

Bu yerda `1000`, `1001` kabi oddiy sonlar faqat tushuntirish uchun olingan o‘quv modeli. Haqiqiy dasturda manzillar ancha katta bo‘ladi (masalan, `0x7ffc6faf43e4`).

**Manzillar nima uchun o‘n oltilik sanoq sistemasida yoziladi?**

Manzillar juda katta sonlar bo‘lgani uchun ularni o‘nlik sanoq sistemasida yozish noqulay. Dasturchilar o‘n oltilik (hexadecimal) sanoq sistemasidan foydalanadi. Unda 16 ta belgi ishlatiladi: `0–9` va `A–F` (`A = 10`, `B = 11`, ..., `F = 15`). Bitta o‘n oltilik raqam aynan 4 bitga to‘g‘ri keladi, shuning uchun ikkita raqam bitta baytni to‘liq ifodalaydi. O‘n oltilik son oldiga `0x` belgisi yoziladi:

| O‘nlik | O‘n oltilik |
| ------ | ----------- |
| 10     | `0xA`       |
| 15     | `0xF`       |
| 16     | `0x10`      |
| 255    | `0xFF`      |
| 4096   | `0x1000`    |

**Qancha manzil bo‘lishi mumkin?**

Agar manzil 32 bitdan iborat bo‘lsa, jami $2^{32} = 4\,294\,967\,296$ ta bayt manzillanadi, ya’ni 4 GB xotira. Manzillar `0` dan $2^{32} - 1 = 4\,294\,967\,295$ gacha (o‘n oltilikda `0xFFFFFFFF`) bo‘ladi. Zamonaviy kompyuterlarda manzil odatda 64 bit, ya’ni 8 bayt bilan yoziladi. Bu ma’lumot keyingi boblarda kerak bo‘ladi.

**Ko‘p baytli o‘zgaruvchi qaysi baytlarni egallaydi?**

Ko‘pgina o‘zgaruvchilar bitta baytga sig‘maydi. Masalan, `int` odatda 4 bayt egallaydi. Bunday o‘zgaruvchi xotirada **ketma-ket joylashgan** baytlarni band qiladi. Agar o‘zgaruvchi $A_{boshi}$ manzildan boshlansa va $n$ bayt egallasa, oxirgi band bayt manzili quyidagicha topiladi:

$$
A_{oxirgi} = A_{boshi} + n - 1
$$

Masalan, `int` (4 bayt) 1000-manzildan boshlansa, u $1000 + 4 - 1 = 1003$ gacha bo‘lgan baytlarni, ya’ni 1000, 1001, 1002 va 1003-baytlarni band qiladi.

### 1.3. O‘zgaruvchining to‘rt xususiyati: nom, tur, qiymat va manzil

Har bir o‘zgaruvchi to‘rtta xususiyatga ega:

| Xususiyat | Ma’nosi                                                                   | `int yosh = 20;` misolida                    |
| --------- | ------------------------------------------------------------------------- | -------------------------------------------- |
| Nom       | Dasturchi murojaat qiladigan so‘z                                         | `yosh`                                       |
| Tur       | Nechta bayt ajratilishini va baytlar qanday talqin qilinishini belgilaydi | `int`                                        |
| Qiymat    | Xotirada saqlanayotgan ma’lumot                                           | `20`                                         |
| Manzil    | O‘zgaruvchi egallagan birinchi baytning raqami                            | masalan, 1000 (dastur ishlaganda aniqlanadi) |

Xotirada bu quyidagicha ko‘rinadi (o‘quv modeli):

```text
Manzil:   1000   1001   1002   1003   1004   1005
         +---------------------------+------+------+
         |        yosh = 20          |  ??  |  ??  |
         +---------------------------+------+------+
          <------- 4 bayt (int) ----->
```

Tur nima uchun muhim? Chunki xotiradagi baytlarning o‘zi ma’no anglatmaydi. Tur kompilyatorga ikki narsani aytadi: o‘zgaruvchi uchun nechta bayt ajratish kerak va shu baytlarni qanday o‘qish kerak (butun son sifatidami, haqiqiy son sifatidami yoki belgi sifatidami). O‘zgaruvchi egallagan baytlar sonini `sizeof` operatori beradi.

**Asosiy atamalar**

| Atama                         | Izoh                                                               |
| ----------------------------- | ------------------------------------------------------------------ |
| Bayt (byte)                   | 8 bitdan iborat, xotiraning eng kichik manzillanadigan birligi     |
| Xotira manzili (address)      | Xotiradagi har bir baytning tartib raqami                          |
| O‘n oltilik son (hexadecimal) | 16 asosli sanoq sistemasi, `0x` belgisi bilan yoziladi             |
| O‘zgaruvchi                   | Xotiradagi nom berilgan joy                                        |
| Qiymat                        | O‘zgaruvchi egallagan baytlarda saqlanayotgan ma’lumot             |
| Tur                           | O‘zgaruvchi hajmini va baytlarni talqin qilish usulini belgilaydi  |
| `sizeof`                      | Tur yoki o‘zgaruvchi egallaydigan baytlar sonini beruvchi operator |
| Manzil olish operatori `&`    | O‘zgaruvchining manzilini beradi                                   |

**Eslatma.** `sizeof(char)` har doim `1` ga teng. Qolgan turlarning hajmi kompilyator va platformaga bog‘liq. Bu qo‘llanmadagi natijalar 64 bitli Linux tizimida `g++` bilan olingan: `int` — 4, `double` — 8, `long long` — 8 bayt.

### 1.4. Manzil olish operatori `&` va manzilni ekranga chiqarish

Savol: o‘zgaruvchining manzilini dasturda qanday ko‘rish mumkin?

Buning uchun C++ da **manzil olish operatori** `&` (address-of) mavjud. U o‘zgaruvchi nomi oldiga qo‘yiladi:

```cpp
&ozgaruvchi_nomi
```

`&` operatori o‘zgaruvchi egallagan **birinchi baytning manzilini** qaytaradi. Agar `yosh` 1000–1003 baytlarni egallagan bo‘lsa, `&yosh` natijasi `1000` bo‘ladi.

**1-misol. O‘zgaruvchining qiymati va manzili**

```cpp
#include <iostream>
using namespace std;

int main() {
    int yosh = 20;

    cout << "Qiymat: " << yosh << endl;
    cout << "Manzil: " << &yosh << endl;

    return 0;
}
```

Bosqichma-bosqich tushuntirish:

1. `int yosh = 20;` — xotiradan 4 bayt ajratiladi va unga `20` yoziladi.
2. `cout << yosh;` — o‘zgaruvchining **qiymati** chiqariladi.
3. `cout << &yosh;` — o‘zgaruvchining **manzili** chiqariladi.

Natija (namunaviy; manzil sizning kompyuteringizda boshqacha bo‘ladi):

```text
Qiymat: 20
Manzil: 0x7ffcab3236a4
```

**Muhim:** qiymat va manzil ikki xil narsa. `yosh` — uy ichidagi narsa (qiymat), `&yosh` esa uyning raqami (manzil).

**2-misol. Qiymatlar teng bo‘lsa, manzillar ham tengmi?**

Ikkita alohida o‘zgaruvchining qiymati bir xil bo‘lishi mumkin, lekin ular xotirada turli joylarni egallaydi:

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 10;
    int b = 10;

    cout << boolalpha;
    cout << "a == b   (qiymatlar tengmi?):  " << (a == b) << endl;
    cout << "&a == &b (manzillar tengmi?):  " << (&a == &b) << endl;

    return 0;
}
```

Natija:

```text
a == b   (qiymatlar tengmi?):  true
&a == &b (manzillar tengmi?):  false
```

`boolalpha` manipulyatori mantiqiy qiymatlarni `1` va `0` o‘rniga `true` va `false` shaklida chiqaradi. Natijadan ko‘rinadiki, `a` va `b` qiymatlari teng, ammo manzillari turlicha. Har bir o‘zgaruvchi o‘z joyiga ega.

**Eslatma.** `&` belgisi C++ da boshqa ma’nolarda ham ishlatiladi: `a & b` (ikki son ustida bitli “VA” amali) va `int& r = x;` (havola e’loni). Belgining ma’nosini u turgan joy belgilaydi. Bu bobda `&` faqat o‘zgaruvchi nomi oldida, ya’ni manzil olish ma’nosida ishlatiladi.

**Manzilni ekranga chiqarish**

`cout << &yosh;` yozuvi manzilni o‘n oltilik ko‘rinishda chiqaradi, chunki `cout` manzillarni shu shaklda yozadi. Ba’zan shu manzilni oddiy butun son sifatida ko‘rish kerak bo‘ladi. Buning uchun manzilni butun songa aylantirish mumkin:

```cpp
#include <iostream>
#include <cstdint>
using namespace std;

int main() {
    int x = 7;
    uintptr_t m = reinterpret_cast<uintptr_t>(&x);

    cout << "&x o'n oltilik ko'rinishda: " << &x << endl;
    cout << "Xuddi shu manzil o'nlik son: " << m << endl;
    cout << "Yana o'n oltilik: 0x" << hex << m << endl;

    return 0;
}
```

Bosqichma-bosqich tushuntirish:

1. `&x` — `x` ning manzili.
2. `reinterpret_cast\<uintptr_t>(&x)` — manzilni “manzillarni saqlashga yetarli kattalikdagi butun son”ga aylantiradi. `uintptr_t` turi `cstdint` kutubxonasida e’lon qilingan.
3. `hex` manipulyatori keyingi chiqariladigan butun sonni o‘n oltilik shaklda yozishni buyuradi.

Natija (namunaviy):

```text
&x o'n oltilik ko'rinishda: 0x7ffe98fd304c
Xuddi shu manzil o'nlik son: 140731465150540
Yana o'n oltilik: 0x7ffe98fd304c
```

Uch qatorda bitta manzil uch xil ko‘rinishda yozilgan: `0x7ffe98fd304c` o‘n oltilik yozuv, `140731465150540` esa shu sonning o‘nlik ko‘rinishi. Manzilni butun songa aylantirish faqat tushunish uchun kerak, oddiy dasturlarda bunga deyarli ehtiyoj tushmaydi.

**`char`** **turi uchun istisno**

`char` turidagi o‘zgaruvchining manzilini `cout << &harf;` shaklida chiqarib bo‘lmaydi. Sabab bob oxiridagi “Diqqat” qismida tushuntiriladi. To‘g‘ri yo‘li — manzilni “turi ko‘rsatilmagan manzil” (`void*`) ga aylantirish:

```cpp
cout << static_cast<void*>(&harf);
```

### 1.5. Amaliy misol: o‘zgaruvchilarning manzillari va hajmlari

Endi turli turdagi o‘zgaruvchilarning qiymati, hajmi va manzilini bir dasturda chiqaramiz:

```cpp
#include <iostream>
using namespace std;

int main() {
    char harf = 'A';
    bool tayyor = true;
    int son = 25;
    double narx = 3.5;
    long long katta = 1000000000000LL;

    cout << "char:      qiymat = " << harf << ", hajm = " << sizeof(harf)
         << " bayt, manzil = " << static_cast<void*>(&harf) << endl;
    cout << "bool:      qiymat = " << tayyor << ", hajm = " << sizeof(tayyor)
         << " bayt, manzil = " << &tayyor << endl;
    cout << "int:       qiymat = " << son << ", hajm = " << sizeof(son)
         << " bayt, manzil = " << &son << endl;
    cout << "double:    qiymat = " << narx << ", hajm = " << sizeof(narx)
         << " bayt, manzil = " << &narx << endl;
    cout << "long long: qiymat = " << katta << ", hajm = " << sizeof(katta)
         << " bayt, manzil = " << &katta << endl;

    return 0;
}
```

Natija (namunaviy):

```text
char:      qiymat = A, hajm = 1 bayt, manzil = 0x7ffc6faf43e2
bool:      qiymat = 1, hajm = 1 bayt, manzil = 0x7ffc6faf43e3
int:       qiymat = 25, hajm = 4 bayt, manzil = 0x7ffc6faf43e4
double:    qiymat = 3.5, hajm = 8 bayt, manzil = 0x7ffc6faf43e8
long long: qiymat = 1000000000000, hajm = 8 bayt, manzil = 0x7ffc6faf43f0
```

Natijani tahlil qilamiz. Manzillarning faqat oxirgi ikki raqamiga qarang va 1.2-bo‘limdagi $A_{oxirgi} = A_{boshi} + n - 1$ formulasini qo‘llang:

| O‘zgaruvchi           | Boshlang‘ich manzil (oxirgi 2 raqam) | Hajm | Egallagan baytlar |
| --------------------- | ------------------------------------ | ---- | ----------------- |
| `harf` (`char`)       | `e2`                                 | 1    | `e2`              |
| `tayyor` (`bool`)     | `e3`                                 | 1    | `e3`              |
| `son` (`int`)         | `e4`                                 | 4    | `e4` – `e7`       |
| `narx` (`double`)     | `e8`                                 | 8    | `e8` – `ef`       |
| `katta` (`long long`) | `f0`                                 | 8    | `f0` – `f7`       |

Ko‘rinib turibdiki, `int` turidagi `son` o‘zgaruvchisi `e4` dan `e7` gacha 4 baytni band qilgan, keyingi o‘zgaruvchi esa aynan undan keyingi manzildan (`e8`) boshlangan. O‘zgaruvchilar bir-birining ustiga yozilmaydi.

**Muhim.** O‘zgaruvchilarning xotirada qanday tartibda va qanday oraliq bilan joylashishini kompilyator hal qiladi. Boshqa kompilyatorda yoki boshqa sozlamalarda tartib va oraliqlar boshqacha bo‘lishi mumkin. Faqat quyidagi qoida doim to‘g‘ri: har bir o‘zgaruvchi o‘z baytlarini egallaydi va boshqa o‘zgaruvchi baytlari bilan kesishmaydi.

**Diqqat: keng tarqalgan xatolar**

| Xato                                                  | Sababi                                                      | To‘g‘ri yo‘li                                                  |
| ----------------------------------------------------- | ----------------------------------------------------------- | -------------------------------------------------------------- |
| Manzilni dastur matniga “qattiq” yozib qo‘yish        | Manzil dastur har ishga tushganda boshqacha bo‘lishi mumkin | Manzilni doim `&` bilan yangidan olish                         |
| `cout << &harf;` (`char` manzilini chiqarish)         | `cout` uni satr deb o‘ylab, nol belgigacha o‘qiydi          | `static_cast\<void*>(&harf)`                                   |
| `&5` yoki `&(a + b)`                                  | Manzil faqat xotirada o‘z joyi bor o‘zgaruvchining bo‘ladi  | `&` ni o‘zgaruvchi nomiga qo‘llash                             |
| `int m = &x;`                                         | Manzil butun son emas, alohida turdagi qiymat               | Manzilni saqlash uchun ko‘rsatkich kerak (2-bob)               |
| `x` va `&x` ni aralashtirish                          | Biri qiymat, ikkinchisi manzil                              | Nimani chiqarish yoki ishlatish kerakligini oldindan belgilash |
| `&x` butun o‘zgaruvchining hajmini beradi deb o‘ylash | `&x` faqat birinchi baytning manzili                        | Hajm uchun `sizeof(x)`                                         |

**Xato 1. Manzil har gal boshqacha**

Bir xil dasturni ikki marta ishga tushirsak, manzillar farq qilishi mumkin. 1.4-bo‘limdagi dasturning ikki xil ishga tushirilishi:

```text
Manzil: 0x7ffcab3236a4
Manzil: 0x7ffd431ed934
```

Operatsion tizim dastur uchun xotirani har safar boshqacha joylashtirishi mumkin. Shuning uchun dasturda biror manzilni “o‘zgarmas son” deb o‘ylash noto‘g‘ri.

**Xato 2.** **`char`** **manzilini chiqarish**

```cpp
char c = 'A';
cout << &c << endl;                    // XATO: natijasi oldindan ma'lum emas
cout << static_cast<void*>(&c) << endl; // to'g'ri
```

`&c` ning turi `char*` (“`char` turidagi o‘zgaruvchining manzili”). `cout` bunday manzilni C uslubidagi satrning boshi deb hisoblaydi va nol belgi (`'\0'`) uchramaguncha xotiradagi baytlarni belgi sifatida o‘qiydi. `c` dan keyin nol belgi bormi yoki yo‘qmi, oldindan noma’lum. Shuning uchun dastur `A` harfini, undan keyin esa tasodifiy belgilarni chiqarishi yoki ishdan chiqishi mumkin. Bunday holat **aniqlanmagan xatti-harakat** (undefined behavior) deyiladi. C++ da bunday xatolar kompilyator tomonidan ko‘rsatilmaydi, shuning uchun ehtiyot bo‘lish kerak.

**Xato 3. Manzili yo‘q narsaning manzilini olish**

```cpp
int a = 1, b = 2;
int* p1 = &(a + b);   // XATO
int* p2 = &5;         // XATO
```

Kompilyator quyidagi xabarni beradi:

```text
error: lvalue required as unary '&' operand
```

`a + b` natijasi vaqtinchalik qiymat, `5` esa o‘zgaruvchi emas, oddiy son. Ularning xotirada doimiy joyi yo‘q, shuning uchun manzili ham yo‘q. `&` operatorini faqat xotirada nomli joyi bor narsaga qo‘llash mumkin. (Yuqoridagi `int*` yozuvi nimani bildirishini keyingi bobda o‘rganamiz.)

**Xato 4. Manzilni butun songa o‘zlashtirish**

```cpp
int x = 5;
int m = &x;   // XATO
```

```text
error: invalid conversion from 'int*' to 'int'
```

Kompilyator xabaridagi `int*` — “`int` turidagi o‘zgaruvchining manzili” degan alohida tur. Uni oddiy `int` ga o‘zlashtirib bo‘lmaydi. Manzilni saqlash uchun maxsus o‘zgaruvchi — ko‘rsatkich kerak. Aynan shu keyingi bobning mavzusi.

### Bob bo‘yicha xulosa

Dastur ishlayotganda barcha o‘zgaruvchilar operativ xotirada saqlanadi. Xotira baytlardan iborat ketma-ketlik bo‘lib, har bir baytning 0 dan boshlanuvchi tartib raqami — manzili bor. Manzillar odatda o‘n oltilik sanoq sistemasida (`0x...`) yoziladi. Har bir o‘zgaruvchi nom, tur, qiymat va manzilga ega: tur o‘zgaruvchi necha bayt egallashini belgilaydi, manzil esa uning birinchi baytining raqami bo‘ladi. Ko‘p baytli o‘zgaruvchi ketma-ket joylashgan baytlarni band qiladi.

`&` operatori o‘zgaruvchining manzilini beradi. Uni faqat xotirada joyi bor narsaga (o‘zgaruvchiga) qo‘llash mumkin. Manzil dastur har ishga tushganda o‘zgarishi mumkin va u oddiy butun son emas, alohida turdagi qiymat. `char` turidagi o‘zgaruvchi manzilini chiqarishda `static_cast\<void*>(...)` ishlatiladi. Keyingi bobda ana shu manzilni saqlaydigan o‘zgaruvchi — ko‘rsatkich bilan tanishamiz.

### Nazorat savollari

1. Bayt nima va xotiradagi har bir baytning manzili qanday aniqlanadi?
2. Nima uchun xotira manzillari odatda o‘n oltilik sanoq sistemasida yoziladi?
3. `double narx = 3.5;` o‘zgaruvchisining nomi, turi, qiymati va manzilini ajratib ko‘rsating.
4. `&` operatori nimani qaytaradi? Bir necha bayt egallagan o‘zgaruvchi uchun qaysi baytning manzili olinadi?
5. Nima uchun `&5` yozuvi kompilyatsiya xatosiga olib keladi?
6. `char` turidagi o‘zgaruvchi manzilini chiqarishda nima uchun `static_cast\<void*>(...)` ishlatiladi?

### Amaliy topshiriqlar

**1-topshiriq.** `int`, `double` va `char` turidagi bittadan o‘zgaruvchi e’lon qiling. Har birining qiymati, hajmi (`sizeof`) va manzilini chiqaring. Eslatma: `char` manzilini chiqarishda `static_cast\<void*>` dan foydalaning.

**2-topshiriq.** `int a = 5, b = 5;` o‘zgaruvchilari uchun `a == b` va `&a == &b` ifodalarini hisoblab chiqaring. Natijalar nima uchun farq qilishini yozma tushuntiring. Kutilayotgan natija: `true` va `false`.

**3-topshiriq.** Bitta `int` o‘zgaruvchining manzilini o‘n oltilik va o‘nlik ko‘rinishda chiqaring (`reinterpret_cast\<uintptr_t>` yordamida). So‘ng qo‘lda hisoblab, `0x1F4` va `0xFF` sonlarini o‘nlik sanoq sistemasiga o‘tkazing (javoblar: `500` va `255`).

**4-topshiriq.** O‘quv modelida `int` o‘zgaruvchi 2000-manzildan, `double` o‘zgaruvchi esa 2004-manzildan boshlanadi. $A_{oxirgi} = A_{boshi} + n - 1$ formulasi bilan har bir o‘zgaruvchi egallagan baytlar oralig‘ini toping. Javob: 2000–2003 va 2004–2011.

**5-topshiriq.** 1.4-bo‘limdagi dasturni ketma-ket ikki marta ishga tushiring. Manzillar bir xil chiqdimi? Kuzatganingizni yozing va nima uchun dasturda manzilni o‘zgarmas son deb hisoblash mumkin emasligini tushuntiring.

**6-topshiriq.** Quyidagi kodda ikkita xato bor. Ularni toping, kompilyator xabarini taxmin qiling va sabablarini tushuntiring:

```cpp
int x = 4;
int m = &x;
cout << &(x + 1);
```

---

## 2-bob. Ko‘rsatkichlar: e’lon qilish va `*` operatori

### Bobning maqsadi

Ushbu bobda ko‘rsatkich (pointer) tushunchasi, uning xotiradagi tuzilishi, e’lon qilinishi, unga manzil berilishi hamda `*` (qiymatga murojaat) operatori o‘rganiladi. Bob yakunida talaba ko‘rsatkichni e’lon qila olishi, unga o‘zgaruvchining manzilini berishi, ko‘rsatkich orqali qiymatni o‘qishi va o‘zgartirishi, ko‘rsatkichni boshqa o‘zgaruvchiga yo‘naltirishi hamda `&` va `*` operatorlarining o‘zaro bog‘liqligini tushuntirishi kerak.

### 2.1. Manzilni saqlash muammosi va ko‘rsatkich tushunchasi

1-bobda `&` operatori yordamida o‘zgaruvchining manzilini olishni o‘rgandik. Lekin manzilni faqat ekranga chiqarib ko‘rishning o‘zi kam. Uni **saqlab qo‘yish** va keyinroq undan foydalanish kerak. Masalan, quyidagi urinish xato:

```cpp
int x = 5;
int m = &x;   // XATO: manzil int emas
```

Manzil oddiy butun son emas, alohida turdagi qiymat. Demak, uni saqlash uchun ham alohida turdagi o‘zgaruvchi kerak.

Hayotiy misol: kutubxonada kitobning o‘zi katalog kartochkasida emas. Kartochkada faqat “3-javon, 12-qator” deb yozilgan. Kartochka kitobning o‘zi emas, kitob turgan joyning manzili. Kartochkani olib, shu manzilga borsangiz, kitobni topasiz. Dasturlashda ham shunday: manzil yozilgan “kartochka” — bu **ko‘rsatkich**, kitob esa o‘zgaruvchining qiymati.

Ko‘rsatkich nima uchun kerak?

- manzil orqali o‘zgaruvchining qiymatini boshqa joydan turib o‘qish va o‘zgartirish uchun;
- funksiyaga qiymatni emas, uning joyini berib, funksiya asl o‘zgaruvchini o‘zgartira olishi uchun (5-bobda);
- keyingi mavzularda dinamik xotira va massivlar bilan ishlash uchun (11-mavzu).

**Ko‘rsatkich tushunchasi va uning xotiradagi tuzilishi**

**Ko‘rsatkich (pointer)** — qiymati boshqa o‘zgaruvchining xotira manzili bo‘lgan o‘zgaruvchi.

Ko‘rsatkich ham oddiy o‘zgaruvchi: u ham xotirada joy egallaydi, uning ham nomi, turi, qiymati va **o‘z manzili** bor. Farqi shundaki, uning qiymati — boshqa o‘zgaruvchining manzili.

| Xususiyat   | Oddiy o‘zgaruvchi `yosh` | Ko‘rsatkich `p`          |
| ----------- | ------------------------ | ------------------------ |
| Nom         | `yosh`                   | `p`                      |
| Tur         | `int`                    | `int*` (“`int` manzili”) |
| Qiymat      | `20` (oddiy son)         | `yosh` ning manzili      |
| O‘z manzili | `&yosh`                  | `&p`                     |

Xotira modeli (o‘quv modeli, manzillar soddalashtirilgan):

```text
Manzil:    1000                 2000
         +-----------+        +-----------+
         |    20     |        |   1000    |
         +-----------+        +-----------+
            yosh                   p
              ^                    |
              +--------------------+
                  p qiymati = yosh manzili
```

Ko‘rsatkich `p` 2000-manzilda joylashgan, uning ichida `1000` soni, ya’ni `yosh` o‘zgaruvchisining manzili turibdi. Shuning uchun aytamiz: “`p` o‘zgaruvchi `yosh` ga ko‘rsatadi”.

**1-misol. Ko‘rsatkich va u ko‘rsatayotgan o‘zgaruvchi**

```cpp
#include <iostream>
using namespace std;

int main() {
    int yosh = 20;
    int* p = &yosh;

    cout << "yosh qiymati:     " << yosh << endl;
    cout << "yosh manzili:     " << &yosh << endl;
    cout << "p ning qiymati:   " << p << endl;
    cout << "p ning manzili:   " << &p << endl;
    cout << "p ko'rsatgan qiymat: " << *p << endl;

    return 0;
}
```

Natija (namunaviy; manzillar sizning kompyuteringizda boshqacha bo‘ladi):

```text
yosh qiymati:     20
yosh manzili:     0x7ffefa59f8bc
p ning qiymati:   0x7ffefa59f8bc
p ning manzili:   0x7ffefa59f8c0
p ko'rsatgan qiymat: 20
```

Natijani tahlil qilamiz:

1. `yosh manzili` va `p ning qiymati` bir xil: `p` ichida aynan `yosh` ning manzili saqlanyapti.
2. `p ning manzili` boshqa: ko‘rsatkichning o‘zi ham xotirada alohida joy egallaydi.
3. Oxirgi qator hozircha tushunarsiz bo‘lishi mumkin: `*p` ifodasi nima ekanligini 2.4-bo‘limda o‘rganamiz.

**Ko‘rsatkich xotirada necha bayt joy egallaydi?**

Ko‘rsatkichning ichida manzil saqlanadi. Shuning uchun uning hajmi **manzilning hajmiga** teng, ko‘rsatayotgan o‘zgaruvchining hajmiga emas:

```cpp
#include <iostream>
using namespace std;

int main() {
    char c = 'A';
    int i = 25;
    double d = 3.5;
    long long l = 1000000000000LL;
    char* pc = &c;
    int* pi = &i;
    double* pd = &d;
    long long* pl = &l;

    cout << "sizeof(char)      = " << sizeof(char) << ", sizeof(char*)      = " << sizeof(pc) << endl;
    cout << "sizeof(int)       = " << sizeof(int) << ", sizeof(int*)       = " << sizeof(pi) << endl;
    cout << "sizeof(double)    = " << sizeof(double) << ", sizeof(double*)    = " << sizeof(pd) << endl;
    cout << "sizeof(long long) = " << sizeof(long long) << ", sizeof(long long*) = " << sizeof(pl) << endl;
    return 0;
}
```

Natija (64 bitli tizim):

```text
sizeof(char)      = 1, sizeof(char*)      = 8
sizeof(int)       = 4, sizeof(int*)       = 8
sizeof(double)    = 8, sizeof(double*)    = 8
sizeof(long long) = 8, sizeof(long long*) = 8
```

Ko‘rinib turibdiki, `char` 1 bayt, `double` 8 bayt egallasa ham, ularga ko‘rsatuvchi ko‘rsatkichlarning barchasi bir xil, 8 bayt joy egallaydi. 64 bitli tizimda manzil 64 bit, ya’ni quyidagicha hisoblanadi:

$$
8 \text{ bayt} \times 8 \text{ bit} = 64 \text{ bit}
$$

32 bitli tizimda esa manzil 4 bayt, shuning uchun ko‘rsatkich ham 4 bayt bo‘ladi. Demak, ko‘rsatkich hajmi tizimga bog‘liq, lekin bir tizim ichida **barcha ko‘rsatkichlar uchun bir xil**.

**Asosiy atamalar**

| Atama                           | Izoh                                                                                     |
| ------------------------------- | ---------------------------------------------------------------------------------------- |
| Ko‘rsatkich (pointer)           | Qiymati boshqa o‘zgaruvchining manzili bo‘lgan o‘zgaruvchi                               |
| Ko‘rsatkich turi                | Qaysi turdagi o‘zgaruvchining manzili saqlanishini bildiradi (`int*`, `double*` va h.k.) |
| Ko‘rsatish                      | Ko‘rsatkich qiymati o‘zgaruvchi manziliga teng bo‘lishi                                  |
| Qiymatga murojaat (dereference) | Ko‘rsatkich ko‘rsatayotgan joydagi qiymatga `*` operatori orqali kirish                  |
| Ko‘rsatilayotgan o‘zgaruvchi    | Ko‘rsatkich manzilini saqlayotgan o‘zgaruvchi                                            |

### 2.2. Ko‘rsatkichni e’lon qilish

Ko‘rsatkich e’loni quyidagi ko‘rinishda yoziladi:

```cpp
tur* nom;
```

Bu yerda `tur` — ko‘rsatkich **manzilini saqlaydigan o‘zgaruvchining turi**, `*` belgisi esa “bu ko‘rsatkich” degan ma’noni bildiradi.

| E’lon        | O‘qilishi                       | Saqlaydigan manzil            |
| ------------ | ------------------------------- | ----------------------------- |
| `int* p;`    | “`p` — `int` ga ko‘rsatkich”    | `int` turidagi o‘zgaruvchi    |
| `double* q;` | “`q` — `double` ga ko‘rsatkich” | `double` turidagi o‘zgaruvchi |
| `char* c;`   | “`c` — `char` ga ko‘rsatkich”   | `char` turidagi o‘zgaruvchi   |
| `bool* b;`   | “`b` — `bool` ga ko‘rsatkich”   | `bool` turidagi o‘zgaruvchi   |

**Nima uchun ko‘rsatkichning turi kerak?**

Manzil — bu faqat birinchi baytning raqami (1-bob). Xotiradagi baytlar o‘z-o‘zidan ma’no anglatmaydi. Shu manzildan nechta bayt o‘qish kerakligini va ularni qanday talqin qilishni bilish uchun tur kerak:

- `int*` bo‘lsa, manzildan boshlab 4 bayt o‘qiladi va butun son deb talqin qilinadi;
- `double*` bo‘lsa, 8 bayt o‘qiladi va haqiqiy son deb talqin qilinadi;
- `char*` bo‘lsa, 1 bayt o‘qiladi va belgi deb talqin qilinadi.

Shuning uchun ko‘rsatkichning turi ko‘rsatilayotgan o‘zgaruvchining turi bilan **bir xil** bo‘lishi shart.

**`*`** **belgisining yozilishi**

Quyidagi uchala yozuv ham to‘g‘ri va bir xil ma’noga ega:

```cpp
int* p;
int *p;
int * p;
```

Bu qo‘llanmada `int* p;` shaklidan foydalanamiz, chunki bunda “`int*` — tur, `p` — nom” ekani yaxshi ko‘rinadi.

**Muhim tuzoq: bitta qatorda bir nechta e’lon**

```cpp
int* x, y;     // x - ko'rsatkich, y esa ODDIY int!
```

`*` belgisi faqat o‘zidan keyingi nomga tegishli. Bu qatorda `x` — `int*`, `y` esa oddiy `int`. Tekshirib ko‘ramiz:

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 10;
    int* p1 = &a;
    int *p2 = &a;
    int * p3 = &a;
    cout << *p1 << " " << *p2 << " " << *p3 << endl;

    int* x, y;
    y = 5;
    x = &a;
    cout << *x << " " << y << endl;
    return 0;
}
```

Natija:

```text
10 10 10
10 5
```

`y = 5;` xatosiz ishladi, chunki `y` oddiy `int`. Agar `y` ham ko‘rsatkich bo‘lsa, `y = 5;` xato bo‘lar edi. **Qoida:** har bir ko‘rsatkichni alohida qatorda e’lon qiling yoki har bir nom oldiga `*` yozing: `int *x, *y;`.

**Eslatma.** E’lon qilingan, lekin hali manzil berilmagan ko‘rsatkich xavfli. Bu holat va uning oqibatlari 3-bobda alohida o‘rganiladi. Hozircha ko‘rsatkichni e’lon qilish bilan bir vaqtda unga manzil berishni odat qiling.

### 2.3. Ko‘rsatkichga manzil berish

Ko‘rsatkichga qiymat sifatida o‘zgaruvchining manzili beriladi. Manzilni `&` operatori beradi (1-bob). Buni ikki usulda yozish mumkin:

```cpp
int yosh = 20;

int* p = &yosh;     // 1-usul: e'lon qilish bilan birga

int* q;             // 2-usul: avval e'lon, keyin manzil berish
q = &yosh;
```

Bu yerda muhim qoidalar:

1. Tenglikning o‘ng tomonida **manzil** bo‘lishi kerak: `&yosh`, oddiy `yosh` emas.
2. Manzilning turi ko‘rsatkich turiga mos kelishi kerak.
3. Bitta o‘zgaruvchining manzilini bir nechta ko‘rsatkichga berish mumkin.
4. `&` faqat xotirada joyi bor narsaga (o‘zgaruvchiga) qo‘llanadi (1-bob, “Diqqat” qismi).

| Yozuv                             | To‘g‘rimi? | Sababi                                      |
| --------------------------------- | ---------- | ------------------------------------------- |
| `int a = 5; int* p = &a;`         | To‘g‘ri    | Turlari mos: `int*` ← `int` manzili         |
| `double d = 2.5; double* p = &d;` | To‘g‘ri    | Turlari mos: `double*` ← `double` manzili   |
| `int a = 5; int* p = a;`          | Xato       | O‘ng tomonda manzil emas, oddiy son turibdi |
| `double d = 2.5; int* p = &d;`    | Xato       | `double` manzili `int*` ga mos emas         |
| `int* p = 5;`                     | Xato       | Sonni manzil sifatida berib bo‘lmaydi       |

Ko‘rsatkichga manzil berilgach, ko‘rsatkichning qiymati shu o‘zgaruvchi egallagan **birinchi baytning manzili** bo‘ladi. Qolgan baytlarni kompilyator ko‘rsatkichning turidan (`int*` uchun 4 bayt) bilib oladi.

### 2.4. Qiymatga murojaat qilish: `*` operatori

Ko‘rsatkich ichida manzil bor. Endi shu manzildagi **qiymatga** qanday yetib boramiz? Buning uchun **qiymatga murojaat operatori** `*` (dereference) ishlatiladi. U ko‘rsatkich nomi oldiga qo‘yiladi:

```cpp
*korsatkich_nomi
```

`*p` yozuvi “`p` ichidagi manzilga bor va u yerdagi qiymatni ol” degan ma’noni bildiradi. Shu yerda ikki yozuvni farqlash juda muhim:

| Yozuv | Nimani bildiradi                          | `int yosh = 20; int* p = &yosh;` bo‘lganda |
| ----- | ----------------------------------------- | ------------------------------------------ |
| `p`   | Ko‘rsatkichning o‘z qiymati, ya’ni manzil | `yosh` ning manzili                        |
| `*p`  | Shu manzildagi qiymat                     | `20`                                       |
| `&p`  | Ko‘rsatkichning o‘zining manzili          | `p` o‘zgaruvchisi turgan joy manzili       |

Qisqa qoida: **`p`** **— manzil,** **`*p`** **— shu manzildagi qiymat.**

**2-misol.** **`*p`** **ni ifodalarda ishlatish**

`*p` ni xuddi shu turdagi oddiy o‘zgaruvchi kabi ishlatish mumkin:

```cpp
#include <iostream>
using namespace std;

int main() {
    int son = 42;
    int* p = &son;

    cout << "*p = " << *p << endl;
    cout << "*p + 8 = " << *p + 8 << endl;
    cout << "*p * 2 = " << *p * 2 << endl;
    cout << "son == *p: " << boolalpha << (son == *p) << endl;
    return 0;
}
```

Natija:

```text
*p = 42
*p + 8 = 50
*p * 2 = 84
son == *p: true
```

Bu yerda `*p + 8` — avval `*p` qiymati (42) olinadi, so‘ng unga 8 qo‘shiladi. Ko‘rsatkichning o‘zi (ya’ni manzil) o‘zgarmaydi.

**`*`** **belgisining uch xil ma’nosi**

Xuddi `&` kabi, `*` belgisi ham joyiga qarab turli ma’no beradi:

| Joyi                               | Misol     | Ma’nosi            |
| ---------------------------------- | --------- | ------------------ |
| Ikki qiymat orasida                | `a * b`   | Ko‘paytirish       |
| Turdan keyin, e’londa              | `int* p;` | “Ko‘rsatkich” turi |
| Mavjud ko‘rsatkich oldida, ifodada | `*p`      | Qiymatga murojaat  |

E’londagi `*` “bu ko‘rsatkich” deb aytadi, ifodadagi `*` esa “shu manzildagi qiymatni ol” deb buyuradi. Bu ikki holatni aralashtirmaslik kerak.

### 2.5. Ko‘rsatkich orqali qiymatni o‘zgartirish va uni boshqa o‘zgaruvchiga yo‘naltirish

`*p` faqat o‘qish uchun emas. U tenglikning chap tomonida ham turishi mumkin. Bunda ko‘rsatkich ko‘rsatayotgan **o‘zgaruvchining o‘zi** o‘zgaradi:

```cpp
#include <iostream>
using namespace std;

int main() {
    int son = 10;
    int* p = &son;

    cout << "Oldin:  son = " << son << ", *p = " << *p << endl;

    *p = 99;
    cout << "*p = 99 dan keyin: son = " << son << ", *p = " << *p << endl;

    *p = *p + 1;
    cout << "*p = *p + 1 dan keyin: son = " << son << endl;

    (*p)++;
    cout << "(*p)++ dan keyin: son = " << son << endl;

    son = 5;
    cout << "son = 5 dan keyin: *p = " << *p << endl;
    return 0;
}
```

Natija:

```text
Oldin:  son = 10, *p = 10
*p = 99 dan keyin: son = 99, *p = 99
*p = *p + 1 dan keyin: son = 100
(*p)++ dan keyin: son = 101
son = 5 dan keyin: *p = 5
```

Bosqichma-bosqich tushuntirish:

1. `*p = 99;` — `p` ichidagi manzilga borib, u yerdagi qiymatni 99 ga o‘zgartiradi. Bu manzil `son` ga tegishli, shuning uchun `son` ning o‘zi ham 99 bo‘ldi.
2. `*p = *p + 1;` — avval `*p` o‘qiladi (99), 1 qo‘shiladi, natija yana shu manzilga yoziladi.
3. `(*p)++;` — shu joydagi qiymatni 1 ga oshiradi. Qavs shart: u “avval `*`, keyin `++`” ekanini bildiradi.
4. Oxirgi qatorda teskari holat: `son` o‘zgardi, `*p` ham o‘zgardi, chunki ikkalasi bitta xotira joyini ko‘rsatadi.

Demak, `son` va `*p` — bitta joyga ikki xil nom bilan murojaat. Bu holat **taxallus** (alias) deyiladi: nom ham, ko‘rsatkich ham bir xil joyni boshqaradi. Aynan shu xususiyat tufayli funksiya ko‘rsatkich orqali tashqaridagi o‘zgaruvchini o‘zgartira oladi (5-bobda).

**Eslatma.** `*p++` yozuvi `(*p)++` dan farq qiladi: unda ko‘rsatkichning o‘zi siljiydi. Bu ko‘rsatkich arifmetikasiga tegishli bo‘lib, 11-mavzuda o‘rganiladi.

**Ko‘rsatkichni boshqa o‘zgaruvchiga yo‘naltirish**

Ko‘rsatkich bir o‘zgaruvchiga bog‘lanib qolmaydi. Unga yangi manzil berib, boshqa o‘zgaruvchiga yo‘naltirish mumkin. Bu yerda ikki xil amalni aniq ajratish kerak:

| Amal       | Nima o‘zgaradi?                                     |
| ---------- | --------------------------------------------------- |
| `p = &b;`  | **Ko‘rsatkichning o‘zi** (u endi `b` ga ko‘rsatadi) |
| `*p = 25;` | **Ko‘rsatkich ko‘rsatayotgan o‘zgaruvchi** qiymati  |

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 10, b = 20;
    int* p = &a;
    cout << "p -> a: *p = " << *p << endl;

    p = &b;
    cout << "p -> b: *p = " << *p << endl;

    *p = 25;
    cout << "a = " << a << ", b = " << b << endl;

    int* q = p;
    *q = 30;
    cout << "q = p dan keyin *q = 30: b = " << b << endl;
    cout << "p == q: " << boolalpha << (p == q) << endl;
    return 0;
}
```

Natija:

```text
p -> a: *p = 10
p -> b: *p = 20
a = 10, b = 25
q = p dan keyin *q = 30: b = 30
p == q: true
```

Bosqichma-bosqich tushuntirish:

1. `int* p = &a;` — `p` `a` ga ko‘rsatadi, `*p` = 10.
2. `p = &b;` — `p` ichidagi manzil almashdi. Endi `*p` = 20, chunki `p` `b` ga ko‘rsatadi. `a` o‘zgarmadi.
3. `*p = 25;` — `p` hozir `b` ga ko‘rsatayotgani uchun `b` 25 bo‘ldi. `a` hamon 10.
4. `int* q = p;` — `p` ichidagi manzil `q` ga nusxalandi. Endi ikkalasi ham `b` ga ko‘rsatadi, `*q = 30;` orqali `b` 30 bo‘ldi.
5. `p == q` — ikki ko‘rsatkichni solishtirish ularning **manzillarini** solishtiradi (ikkalasi bir joyga ko‘rsatsa, `true`).

Xotira modeli (`p = &b;` dan keyin):

```text
   a          b          p
+------+   +------+   +------+
|  10  |   |  20  |   | &b   |
+------+   +------+   +------+
                ^         |
                +---------+
```

### 2.6. `&` va `*` operatorlarining o‘zaro bog‘liqligi

`&` va `*` operatorlari bir-biriga teskari amallar bajaradi:

- `&` o‘zgaruvchidan **manzilga** o‘tadi;
- `*` manzildan **qiymatga** o‘tadi.

Shuning uchun ularni ketma-ket qo‘llasak, avvalgi holatga qaytamiz. `int x = 15; int* p = &x;` bo‘lsin:

| Ifoda | Qiymati          | Izoh                          |
| ----- | ---------------- | ----------------------------- |
| `&x`  | `x` ning manzili | o‘zgaruvchi → manzil          |
| `*&x` | `x` (ya’ni 15)   | manzil → yana qiymat          |
| `*p`  | `x` (ya’ni 15)   | `p` ichidagi manzildan qiymat |
| `&*p` | `p` (ya’ni `&x`) | qiymatning manziliga qaytish  |

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 15;
    int* p = &x;

    cout << "x         = " << x << endl;
    cout << "*&x       = " << *&x << endl;
    cout << "p == &x   : " << boolalpha << (p == &x) << endl;
    cout << "&*p == p  : " << (&*p == p) << endl;
    cout << "*p == x   : " << (*p == x) << endl;
    return 0;
}
```

Natija:

```text
x         = 15
*&x       = 15
p == &x   : true
&*p == p  : true
*p == x   : true
```

Ikkala operatorni umumiy ko‘rinishda bir jadvalga jamlaymiz:

| Operator | Qayerga qo‘yiladi  | Nima qaytaradi          | Misol |
| -------- | ------------------ | ----------------------- | ----- |
| `&`      | O‘zgaruvchi oldiga | O‘zgaruvchi manzili     | `&x`  |
| `*`      | Ko‘rsatkich oldiga | Ko‘rsatilayotgan qiymat | `*p`  |

Amalda `*&x` kabi yozuvlar deyarli ishlatilmaydi. Ular faqat ikki operatorning teskari ekanini tushunish uchun kerak.

### 2.7. Amaliy misol: ko‘rsatkich orqali ikki o‘zgaruvchi bilan ishlash

Do‘kondagi ikki mahsulot narxini ko‘rsatkichlar orqali boshqaramiz. Bu misolda 2.3–2.5-bo‘limlardagi barcha amallar birga qo‘llanadi.

**Masala.** `narx1 = 12000` va `narx2 = 8500` so‘m. 1-mahsulotga 2000 so‘m chegirma qilinadi, 2-mahsulot narxi 500 so‘mga oshadi. Jami narxni va qimmatroq narxni aniqlang. Qimmatroq mahsulot narxini nolga tushiring (aksiya). Barcha o‘zgartirishlarni ko‘rsatkichlar orqali bajaring.

```cpp
#include <iostream>
using namespace std;

int main() {
    int narx1 = 12000;
    int narx2 = 8500;
    int* p1 = &narx1;
    int* p2 = &narx2;

    cout << "Boshida:  narx1 = " << narx1 << ", narx2 = " << narx2 << endl;

    *p1 = *p1 - 2000;       // 1-mahsulotga chegirma
    *p2 += 500;             // 2-mahsulot narxi oshdi

    cout << "Keyin:    narx1 = " << narx1 << ", narx2 = " << narx2 << endl;

    int jami = *p1 + *p2;
    cout << "Jami: " << jami << endl;

    int* katta = (*p1 > *p2) ? p1 : p2;
    cout << "Qimmatroq narx: " << *katta << endl;

    *katta = 0;
    cout << "Qimmatroq narx nolga tushirildi: narx1 = " << narx1 << ", narx2 = " << narx2 << endl;
    return 0;
}
```

Natija:

```text
Boshida:  narx1 = 12000, narx2 = 8500
Keyin:    narx1 = 10000, narx2 = 9000
Jami: 19000
Qimmatroq narx: 10000
Qimmatroq narx nolga tushirildi: narx1 = 0, narx2 = 9000
```

Bosqichma-bosqich tushuntirish:

1. `p1` va `p2` ko‘rsatkichlari mos ravishda `narx1` va `narx2` ga yo‘naltirildi.
2. `*p1 = *p1 - 2000;` — `narx1` 12000 dan 10000 ga tushdi. `*p2 += 500;` — `narx2` 9000 bo‘ldi. O‘zgarishlar o‘zgaruvchilarning o‘zida ko‘rinadi.
3. `jami = *p1 + *p2` — qiymatlar ko‘rsatkichlar orqali o‘qilib qo‘shildi: 10000 + 9000 = 19000.
4. `katta` ko‘rsatkichiga shartli ifoda yordamida **manzil** tanlanadi: `*p1 > *p2` rost bo‘lgani uchun `katta = p1`. Qimmatroq narx — 10000.
5. `*katta = 0;` — `katta` hozir `narx1` ga ko‘rsatgani uchun `narx1` nolga tushdi. Bu yerda ko‘rsatkichning afzalligi ko‘rinadi: qaysi o‘zgaruvchi o‘zgarishi dastur ishlayotganda hal qilindi, kodda esa o‘zgaruvchi nomi yozilmadi.

**Diqqat: keng tarqalgan xatolar**

| Xato                                              | Sababi                                                     | To‘g‘ri yo‘li                                      |
| ------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------- |
| `int* p = x;`                                     | O‘ng tomonda manzil emas, qiymat                           | `int* p = &x;`                                     |
| `int* p = 5;`                                     | Sonni manzil sifatida berib bo‘lmaydi                      | Manzilni `&` bilan olish                           |
| `int* p = &d;` (`d` — `double`)                   | Ko‘rsatkich va o‘zgaruvchi turlari mos emas                | `double* p = &d;`                                  |
| `cout << *x;` (`x` — oddiy `int`)                 | `*` faqat ko‘rsatkichga qo‘llanadi                         | Oddiy o‘zgaruvchini to‘g‘ridan-to‘g‘ri ishlatish   |
| `int* a, b;` deb ikkalasi ko‘rsatkich deb o‘ylash | `*` faqat `a` ga tegishli                                  | `int *a, *b;` yoki alohida qatorlarda e’lon qilish |
| `*p = &y;`                                        | Qiymat o‘rniga manzil berilyapti                           | `*p = y;` (qiymat) yoki `p = &y;` (yo‘naltirish)   |
| `p` va `*p` ni aralashtirish                      | Biri manzil, ikkinchisi qiymat                             | Nima kerakligini oldindan aniqlash                 |
| `p = &b;` va `*p = b;` ni bir xil deb o‘ylash     | Birinchisi ko‘rsatkichni, ikkinchisi qiymatni o‘zgartiradi | 2.5-bo‘limdagi jadvalni eslang                     |

Kompilyator bu xatolarning aksariyatini darrov ko‘rsatadi. Quyida har birining haqiqiy xabarlari keltirilgan.

**Xato 1. Ko‘rsatkichga manzil o‘rniga qiymat berish**

```cpp
int x = 5;
int* p = x;     // XATO
int* q = 5;     // XATO
```

```text
error: invalid conversion from 'int' to 'int*' [-fpermissive]
```

Ko‘rsatkichga faqat manzil berish mumkin. `x` yoki `5` — oddiy son. To‘g‘ri yozuv: `int* p = &x;`.

**Xato 2. Tur mos kelmasligi**

```cpp
double d = 3.5;
int* p = &d;    // XATO
```

```text
error: cannot convert 'double*' to 'int*' in initialization
```

`&d` ning turi `double*`. Uni `int*` ga berish mumkin emas: `p` orqali `d` ning 8 baytini 4 baytli butun son deb o‘qishga to‘g‘ri kelar edi, natija ma’nosiz bo‘lardi. To‘g‘ri yozuv: `double* p = &d;`.

**Xato 3. Oddiy o‘zgaruvchiga** **`*`** **qo‘llash**

```cpp
int x = 5;
cout << *x << endl;     // XATO
```

```text
error: invalid type argument of unary '*' (have 'int')
```

`*` operatori faqat ko‘rsatkichga qo‘llanadi. `x` manzil emas, oddiy son, shuning uchun u “ko‘rsatayotgan joy”ga ega emas.

**Xato 4. Bitta qatorda bir nechta ko‘rsatkich e’lon qilish**

```cpp
int x = 5;
int* a, b;      // faqat a - ko'rsatkich
b = &x;         // XATO
```

```text
error: invalid conversion from 'int*' to 'int'
```

`b` oddiy `int`, unga manzilni berib bo‘lmaydi. To‘g‘ri e’lon: `int *a, *b;`.

**Xato 5. Qiymat o‘rniga manzil yozish**

```cpp
int x = 5, y = 7;
int* p = &x;
*p = &y;        // XATO
```

```text
error: invalid conversion from 'int*' to 'int'
```

`*p` — `int` turidagi joy, unga manzil yozib bo‘lmaydi. Agar `x` ga `y` ning qiymatini yozmoqchi bo‘lsangiz: `*p = y;`. Agar `p` ni `y` ga yo‘naltirmoqchi bo‘lsangiz: `p = &y;`.

### Bob bo‘yicha xulosa

Ko‘rsatkich — qiymati boshqa o‘zgaruvchining manzili bo‘lgan o‘zgaruvchi. U ham xotirada joy egallaydi va o‘z manziliga ega (64 bitli tizimda 8 bayt, ko‘rsatilayotgan tur hajmiga bog‘liq emas). Ko‘rsatkich `tur* nom;` shaklida e’lon qilinadi, uning turi ko‘rsatilayotgan o‘zgaruvchi turiga mos bo‘lishi kerak. Bitta qatorda `int* x, y;` deb yozilganda faqat `x` ko‘rsatkich bo‘ladi.

Ko‘rsatkichga manzil `&` operatori bilan beriladi. `*` operatori manzildagi qiymatga murojaat qiladi: `p` — manzil, `*p` — qiymat. `*p` yordamida qiymatni nafaqat o‘qish, balki o‘zgartirish ham mumkin, bunda ko‘rsatkich ko‘rsatayotgan o‘zgaruvchining o‘zi o‘zgaradi. Ko‘rsatkichga yangi manzil berib, uni boshqa o‘zgaruvchiga yo‘naltirish mumkin: `p = &b;` ko‘rsatkichni, `*p = 25;` esa qiymatni o‘zgartiradi. `&` va `*` o‘zaro teskari amallardir. Keyingi bobda ko‘rsatkich hali hech qaysi manzilga ko‘rsatmaganda yuzaga keladigan xavflar va bo‘sh ko‘rsatkich bilan tanishamiz.

### Nazorat savollari

1. Ko‘rsatkich nima va u oddiy o‘zgaruvchidan nimasi bilan farq qiladi?
2. Nima uchun `int*`, `double*` va `char*` ko‘rsatkichlarining hajmi bir xil, lekin ko‘rsatkich turi baribir muhim?
3. `int* x, y;` e’lonida `x` va `y` ning turlari qanday? Ikkalasini ham ko‘rsatkich qilish uchun qanday yozish kerak?
4. `p`, `*p` va `&p` ifodalari nimani bildiradi?
5. `p = &b;` va `*p = b;` yozuvlarining farqi nimada?
6. `*&x` va `&*p` ifodalari nimaga teng va nima uchun?

### Amaliy topshiriqlar

**1-topshiriq.** `int yosh = 19;` o‘zgaruvchisi va unga ko‘rsatuvchi ko‘rsatkich e’lon qiling. Quyidagilarni chiqaring: `yosh`, `&yosh`, `p`, `*p`, `&p`. Qaysi ikkita ifoda bir xil natija berishini aniqlang va sababini yozing.

**2-topshiriq.** `short`, `float`, `bool` va `char` turlari uchun ko‘rsatkichlar e’lon qiling. Har bir tur va unga mos ko‘rsatkichning `sizeof` qiymatini chiqaring. Kutilayotgan natija (64 bitli tizimda): turlar uchun 2, 4, 1, 1; ko‘rsatkichlar uchun hammasi 8.

**3-topshiriq.** `a = 3`, `b = 4` o‘zgaruvchilari uchun ko‘rsatkichlar yarating. Faqat ko‘rsatkichlar orqali: ikkalasini ikki baravar oshiring, so‘ng ularning yig‘indisi va ko‘paytmasini chiqaring. Kutilayotgan natija: `a = 6`, `b = 8`, yig‘indi 14, ko‘paytma 48.

**4-topshiriq.** Quyidagi kod bajarilgach, ekranga nima chiqadi? Avval o‘zingiz hisoblab, keyin dasturni ishga tushirib tekshiring:

```cpp
int a = 4, b = 9;
int* p = &a;
int* q = &b;
*p = *q;
*q = 1;
p = q;
*p = *p + 5;
cout << a << " " << b << endl;
```

Javob: `9 6`.

**5-topshiriq.** Quyidagi kodda ikkita xato bor. Ularni toping, kompilyator xabarini taxmin qiling va to‘g‘rilang:

```cpp
double d = 2.5;
int* p = &d;
int n = 7;
cout << *n << endl;
```

**6-topshiriq.** `a = 7` va `b = 3` o‘zgaruvchilari berilgan. Shartli ifoda yordamida **kichik son manzilini** ko‘rsatkichga oling va shu ko‘rsatkich orqali kichik sonni 100 ga almashtiring. Kutilayotgan natija: `a = 7, b = 100`.

---

## 3-bob. Bo‘sh va aniqlanmagan ko‘rsatkichlar

### Bobning maqsadi

Ushbu bobda hech qaysi o‘zgaruvchiga ko‘rsatmayotgan ko‘rsatkichlar bilan bog‘liq muammolar, aniqlanmagan ko‘rsatkichning xavfi, bo‘sh ko‘rsatkich (`nullptr`), ko‘rsatkichni ishlatishdan oldin tekshirish va osilib qolgan ko‘rsatkich o‘rganiladi. Bob yakunida talaba ko‘rsatkichni har doim aniq qiymat bilan boshlashi, `nullptr` ni to‘g‘ri ishlatishi, murojaatdan oldin tekshirishi hamda xavfli holatlarni aniqlab, ularning oldini olishi kerak.

### 3.1. Aniqlanmagan ko‘rsatkich muammosi va uning xavfi

2-bobda ko‘rsatkichni har doim aniq o‘zgaruvchining manziliga yo‘naltirdik. Lekin amalda ko‘rsatkich hali hech narsaga ko‘rsatmaydigan paytlar bo‘ladi. Masalan:

- ko‘rsatkich e’lon qilingan, ammo unga manzil berish uchun hali ma’lumot yo‘q;
- qidiruv natijasida kerakli narsa topilmadi, ko‘rsatkichga manzil berish mumkin emas;
- ko‘rsatkich ko‘rsatgan o‘zgaruvchi endi mavjud emas.

Savol: bunday ko‘rsatkichning ichida nima turadi va unga `*` bilan murojaat qilsak, nima bo‘ladi?

Kutubxona misoliga qaytamiz. Katalog kartochkasi uch xil holatda bo‘lishi mumkin:

| Holat           | Kartochkada nima yozilgan                   | Oqibati                                                                                   |
| --------------- | ------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Normal          | Haqiqiy javon manzili                       | Kitobni topamiz                                                                           |
| Bo‘sh kartochka | Hech narsa yozilmagan, buni hamma ko‘radi   | Biz kartochka bo‘shligini bilamiz va kitob izlamaymiz                                     |
| Tasodifiy yozuv | Oldingi kartochkadan qolgan, ma’nosiz yozuv | Biz noto‘g‘ri joyga boramiz va boshqa birovning kitobini olib qo‘yamiz yoki o‘zgartiramiz |

Ko‘rsatkichlarda ham xuddi shunday: ikkinchi holatni **bo‘sh ko‘rsatkich** (`nullptr`), uchinchisini **aniqlanmagan ko‘rsatkich** deb ataymiz. Birinchisi xavfsiz, ikkinchisini tekshirish mumkin, uchinchisi esa eng xavfli. Bu bobning vazifasi — ikkinchi holatni to‘g‘ri qo‘llash va uchinchisidan saqlanish.

**Aniqlanmagan ko‘rsatkich va uning xavfi**

**Aniqlanmagan ko‘rsatkich** — e’lon qilingan, lekin unga hech qanday qiymat berilmagan ko‘rsatkich:

```cpp
int* p;    // p ning ichida nima bor?
```

C++ da oddiy lokal o‘zgaruvchilar o‘z-o‘zidan nolga tenglashtirilmaydi. Xotirada `p` uchun ajratilgan 8 baytda shu joyda avval bo‘lgan **tasodifiy ma’lumot** qolib ketadi. Bu ma’lumot ko‘rsatkich uchun manzil bo‘lib talqin qilinadi. Natijada `p` xotiraning tasodifiy joyiga ko‘rsatadi. Buni ko‘rish uchun qiymatini chiqarib ko‘ramiz:

```cpp
#include <iostream>
using namespace std;

int main() {
    int* p;
    cout << "Aniqlanmagan p = " << p << endl;
    return 0;
}
```

Kompilyator `-Wall -Wextra` bilan quyidagi ogohlantirishni beradi:

```text
warning: 'p' is used uninitialized [-Wuninitialized]
```

Natija (namunaviy; sizda boshqacha bo‘lishi mumkin):

```text
Aniqlanmagan p = 0x7ffedbffe758
```

Ko‘rinib turibdiki, `p` hech kim bergan manzil emas, tasodifiy qoldiq. Endi bu ko‘rsatkich orqali qiymat yozishga urinib ko‘ramiz:

```cpp
#include <iostream>
using namespace std;

int main() {
    int* p;                       // manzil berilmagan
    cout << "Dastur boshlandi" << endl;
    *p = 100;                     // XAVFLI: p qayerga ko'rsatadi?
    cout << "Dastur tugadi" << endl;
    return 0;
}
```

Kompilyator yana `'p' is used uninitialized` ogohlantirishini beradi. Bizning tekshiruvimizda dastur xatosiz tugadi:

```text
Dastur boshlandi
Dastur tugadi
```

Bu natija aldamchi. Dastur “ishladi”, lekin `100` soni **noma’lum joyga** yozildi. Natija aslida tasodifiy va uchta variantdan biri bo‘lishi mumkin:

| Variant                                                     | Nima bo‘ladi                                                | Xavfi                                                                           |
| ----------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Tasodifiy manzil dasturga tegishli emas                     | Operatsion tizim dasturni to‘xtatadi (“Segmentation fault”) | Xato darrov bilinadi, topish oson                                               |
| Tasodifiy manzil dasturning boshqa o‘zgaruvchisiga tegishli | Boshqa o‘zgaruvchining qiymati jimgina buziladi             | Xato keyinroq, boshqa joyda ko‘rinadi, topish juda qiyin                        |
| Tasodifiy manzil bo‘sh, ishlatilmaydigan joy                | Hech narsa bo‘lmaydi                                        | Dastur bu safar “ishlaydi”, keyingi ishga tushirishda boshqacha bo‘lishi mumkin |

C++ standartida bunday holat **aniqlanmagan xatti-harakat** (undefined behavior) deyiladi: dastur nima qilishi oldindan noma’lum. Eng xavflisi — natija har gal bir xil bo‘lmaydi, xato ba’zan yuzaga chiqadi, ba’zan yo‘q.

**Qoida:** ko‘rsatkich e’lon qilinganda unga darhol qiymat bering: o‘zgaruvchi manzilini yoki `nullptr` ni.

### 3.2. Bo‘sh ko‘rsatkich: `nullptr`

Agar ko‘rsatkichga berish uchun hali manzil bo‘lmasa, uni “hech narsaga ko‘rsatmayapti” deb aniq belgilash kerak. Buning uchun C++11 dan boshlab maxsus qiymat — `nullptr` mavjud:

```cpp
int* p = nullptr;
```

**Bo‘sh ko‘rsatkich (null pointer)** — “hech qanday joyga ko‘rsatmayapman” degan aniq belgi qo‘yilgan ko‘rsatkich. `nullptr` ning asosiy xususiyati: u hech qanday haqiqiy o‘zgaruvchining manziliga teng emas. Shuning uchun uni tekshirib bilish mumkin: ko‘rsatkich `nullptr` ga tengmi yoki yo‘qmi.

Bo‘sh kartochkani esa hamma ko‘radi. Tasodifiy yozuvni esa ajratib bo‘lmaydi. Aynan shu sababli `nullptr` aniqlanmagan holatdan afzal.

```cpp
#include <iostream>
using namespace std;

int main() {
    int* p = nullptr;
    int x = 8;
    int* q = &x;

    cout << "p (nullptr): " << p << endl;
    cout << "q (manzil):  " << (q != nullptr ? "manzil bor" : "bo'sh") << endl;
    cout << "p == nullptr: " << boolalpha << (p == nullptr) << endl;
    cout << "q == nullptr: " << (q == nullptr) << endl;
    cout << "sizeof(p) = " << sizeof(p) << endl;
    return 0;
}
```

Natija:

```text
p (nullptr): 0
q (manzil):  manzil bor
p == nullptr: true
q == nullptr: false
sizeof(p) = 8
```

Natijani tahlil qilamiz:

1. `nullptr` ni `cout` bilan chiqarganda `0` ko‘rinadi: bo‘sh ko‘rsatkichning ichidagi manzil — nol.
2. `p == nullptr` — `true`, `q == nullptr` — `false`. Ko‘rsatkichni `nullptr` ga solishtirish orqali uning ishlatishga yaroqliligini bilamiz.
3. Bo‘sh ko‘rsatkich ham oddiy ko‘rsatkich kabi 8 bayt joy egallaydi.

Nol manzilni operatsion tizim dastur uchun yopib qo‘ygan: u yerga hech qachon biror o‘zgaruvchi joylashtirilmaydi. Aynan shuning uchun “nol” manzil “hech qayerga ko‘rsatmayapman” belgisi bo‘lib xizmat qiladi.

### 3.3. `nullptr`, `NULL` va `0` orasidagi farq

Eski C++ kodlarida (va C tilida) bo‘sh ko‘rsatkich uchun `0` yoki `NULL` ishlatiladi. Zamonaviy C++ da faqat `nullptr` tavsiya etiladi. Uchala yozuv ham ko‘rsatkichni bo‘sh qila oladi:

```cpp
#include <iostream>
using namespace std;

int main() {
    int* a = nullptr;
    int* b = 0;
    int* c = NULL;
    cout << boolalpha;
    cout << "a == b: " << (a == b) << endl;
    cout << "b == c: " << (b == c) << endl;
    cout << "a == nullptr: " << (a == nullptr) << endl;
    cout << "sizeof(nullptr) = " << sizeof(nullptr) << endl;
    return 0;
}
```

Natija:

```text
a == b: true
b == c: true
a == nullptr: true
sizeof(nullptr) = 8
```

Uchala ko‘rsatkich teng, ya’ni hammasi bo‘sh. Unda farq nimada? Farq **turida**: `0` va `NULL` aslida butun son, `nullptr` esa faqat ko‘rsatkichga aylanadigan alohida tur (`std::nullptr_t`). Bu farq quyidagi holatda xato keltirib chiqaradi. Bir xil nomli ikkita funksiya bor: biri `int`, ikkinchisi `int*` qabul qiladi:

```cpp
#include <iostream>
using namespace std;

void chiqar(int) { cout << "int versiyasi chaqirildi" << endl; }
void chiqar(int*) { cout << "ko'rsatkich versiyasi chaqirildi" << endl; }

int main() {
    chiqar(0);
    chiqar(nullptr);
    return 0;
}
```

```text
int versiyasi chaqirildi
ko'rsatkich versiyasi chaqirildi
```

`chiqar(0)` butun son versiyasini chaqirdi: `0` avvalo butun son. `chiqar(nullptr)` esa ko‘rsatkich versiyasini chaqirdi. Agar `chiqar(NULL)` yozsak, kompilyator qaysi versiyani tanlashni bilmay, xato beradi:

```text
error: call of overloaded 'chiqar(NULL)' is ambiguous
```

Bundan tashqari, `nullptr` ni butun songa o‘zlashtirib bo‘lmaydi:

```cpp
int n = nullptr;     // XATO
```

```text
error: cannot convert 'std::nullptr_t' to 'int' in initialization
```

Demak, `nullptr` kodni xavfsizroq qiladi: kompilyator uni faqat ko‘rsatkich sifatida qabul qiladi.

| Yozuv     | Turi                                   | Tavsiya                              |
| --------- | -------------------------------------- | ------------------------------------ |
| `nullptr` | Alohida ko‘rsatkich turi (`nullptr_t`) | Doim shuni ishlating                 |
| `NULL`    | Makro, odatda butun son `0`            | Faqat eski kodni o‘qish uchun biling |
| `0`       | Butun son                              | Ko‘rsatkich uchun ishlatmang         |

**Eslatma.** Qo‘llanmaning qolgan qismida bo‘sh ko‘rsatkich uchun faqat `nullptr` ishlatiladi. Funksiyalarni bir xil nom bilan ortiqcha yuklash (overloading) alohida mavzu, bu yerda u faqat farqni ko‘rsatish uchun keltirildi.

### 3.4. Ko‘rsatkichni ishlatishdan oldin tekshirish va bo‘sh ko‘rsatkichga murojaat oqibati

Ko‘rsatkich `nullptr` bo‘lishi mumkin bo‘lsa, unga murojaat qilishdan **oldin** tekshirish kerak. Tekshirishning ikki xil yozilishi bor:

| Yozuv               | Ma’nosi                                                                              |
| ------------------- | ------------------------------------------------------------------------------------ |
| `if (p != nullptr)` | Aniq yozuv: “`p` bo‘sh emas”                                                         |
| `if (p)`            | Qisqa yozuv: bo‘sh bo‘lmagan ko‘rsatkich “rost”, `nullptr` esa “yolg‘on” hisoblanadi |
| `if (p == nullptr)` | “`p` bo‘sh”                                                                          |
| `if (!p)`           | Qisqa yozuv: “`p` bo‘sh”                                                             |

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 5;
    int* p = &x;
    int* q = nullptr;

    if (p != nullptr) cout << "p ni ishlatish mumkin: " << *p << endl;
    if (q != nullptr) cout << "q ni ishlatish mumkin: " << *q << endl;
    else cout << "q bo'sh, murojaat qilinmadi" << endl;

    if (p) cout << "if (p): p bo'sh emas" << endl;
    if (!q) cout << "if (!q): q bo'sh" << endl;
    return 0;
}
```

Natija:

```text
p ni ishlatish mumkin: 5
q bo'sh, murojaat qilinmadi
if (p): p bo'sh emas
if (!q): q bo'sh
```

Dastur `q` orqali murojaat qilmadi, chunki tekshiruv uni to‘xtatdi. Bu tekshiruv ko‘rsatkichni xato bilan ishlatishning oldini oladi. Boshlang‘ich o‘quvchilar uchun aniq yozuv (`p != nullptr`) tushunarliroq.

**Muhim cheklov.** Tekshiruv faqat ko‘rsatkich `nullptr` bo‘lgan holatni ushlaydi. Aniqlanmagan (tasodifiy qiymatli) yoki osilib qolgan ko‘rsatkichni tekshirish bilan aniqlab bo‘lmaydi: ular `nullptr` emas, lekin yaroqsiz. Shuning uchun ko‘rsatkichni har doim aniq qiymat bilan boshlash kerak (3.6-bo‘lim).

**Bo‘sh ko‘rsatkichga murojaat qilish oqibati**

Agar bo‘sh ko‘rsatkichga `*` bilan murojaat qilsak-chi?

```cpp
#include <iostream>
using namespace std;

int main() {
    int* p = nullptr;
    cout << "Murojaatdan oldin" << endl;
    cout << *p << endl;
    cout << "Murojaatdan keyin" << endl;
    return 0;
}
```

Bizning tekshiruvimizda dastur quyidagicha ishladi:

```text
Murojaatdan oldin
Segmentation fault
```

`*p` bajarilgan joyda dastur to‘xtadi, “Murojaatdan keyin” yozuvi chiqmadi. Sababi: `*p` nol manzilga murojaat qiladi, bu manzilni operatsion tizim dasturga ishlatishni taqiqlagan. Tizim shu zahotiyoq dasturni to‘xtatadi. Linux da bunday xato “Segmentation fault”, Windows da “access violation” deb ataladi.

Muhim jihat: bu aniqlanmagan ko‘rsatkichdan **yaxshiroq**. Aniqlanmagan ko‘rsatkich jimgina boshqa ma’lumotni buzishi mumkin, bo‘sh ko‘rsatkich esa xatoni darrov va aniq ko‘rsatadi. Biroq dastur foydalanuvchi ko‘z o‘ngida to‘xtab qolishi ham yaxshi emas. Shuning uchun murojaatdan oldin tekshirish (3.4-bo‘lim) shart.

### 3.5. Osilib qolgan ko‘rsatkich

**Osilib qolgan ko‘rsatkich (dangling pointer)** — ko‘rsatgan o‘zgaruvchisi endi mavjud bo‘lmagan, lekin hali ham o‘sha eski manzilni saqlayotgan ko‘rsatkich.

O‘zgaruvchi o‘zi e’lon qilingan blok (`{ ... }`) tugagach o‘chiriladi va uning xotirasi boshqa maqsadlarga ishlatilishi mumkin bo‘lib qoladi. Ko‘rsatkich esa bundan bexabar: u eski manzilni ushlab turaveradi. Hayotiy misol: uy buzib tashlangan, lekin sizning qog‘ozingizda manzil hamon yozilgan. Siz o‘sha manzilga borsangiz, u yerda endi boshqa narsa bo‘lishi mumkin.

```cpp
#include <iostream>
using namespace std;

int main() {
    int* p = nullptr;
    {
        int x = 5;
        p = &x;
        cout << "Blok ichida: *p = " << *p << endl;
    }
    cout << "Blokdan keyin: *p = " << *p << endl;
    return 0;
}
```

Kompilyator ogohlantirish beradi:

```text
warning: using dangling pointer 'p' to 'x' [-Wdangling-pointer=]
```

Natija (bizning tekshiruvimizda):

```text
Blok ichida: *p = 5
Blokdan keyin: *p = 5
```

Ikkinchi qatordagi `5` aldamchi. `x` allaqachon o‘chirilgan, uning xotirasi boshqa maqsadda ishlatilishi mumkin. Shu paytgacha `5` o‘sha yerda “qolib ketgan” edi. Dastur bu safar to‘g‘ri ishladi, lekin boshqa vaziyatda (boshqa kompilyator sozlamasi, boshqa kod qo‘shilgandan keyin) `*p` tasodifiy qiymat berishi yoki dasturni to‘xtatishi mumkin. Bu yana aniqlanmagan xatti-harakat.

To‘g‘ri yo‘l: o‘zgaruvchi tugaydigan joyda ko‘rsatkichni `nullptr` ga qaytarish va ishlatishdan oldin tekshirish:

```cpp
#include <iostream>
using namespace std;

int main() {
    int* p = nullptr;
    {
        int x = 5;
        p = &x;
        cout << "Blok ichida: *p = " << *p << endl;
        p = nullptr;          // x tugashidan oldin ko'rsatkichni bo'shatamiz
    }
    if (p != nullptr) {
        cout << "*p = " << *p << endl;
    } else {
        cout << "p bo'sh: ko'rsatilgan o'zgaruvchi endi mavjud emas" << endl;
    }
    return 0;
}
```

```text
Blok ichida: *p = 5
p bo'sh: ko'rsatilgan o'zgaruvchi endi mavjud emas
```

Endi dastur xatoni “ko‘radi” va xavfsiz davom etadi. Osilib qolgan ko‘rsatkichning boshqa ko‘rinishlari (funksiyadan lokal o‘zgaruvchi manzilini qaytarish) 5-bobda ko‘riladi.

### 3.6. Ko‘rsatkichlar bilan xavfsiz ishlash qoidalari

Avval ko‘rsatkichning uch holatini taqqoslab olamiz:

| Holat                                      | Ichidagi qiymat                | `nullptr` bilan tekshirib bilinadimi?     | `*p` natijasi                          |
| ------------------------------------------ | ------------------------------ | ----------------------------------------- | -------------------------------------- |
| Yaroqli                                    | Mavjud o‘zgaruvchining manzili | Ha (`nullptr` emas)                       | Qiymat to‘g‘ri o‘qiladi                |
| Bo‘sh                                      | `nullptr`                      | Ha (`== nullptr`)                         | Dastur to‘xtaydi (xato aniq ko‘rinadi) |
| Yaroqsiz (aniqlanmagan yoki osilib qolgan) | Tasodifiy yoki eskirgan manzil | **Yo‘q** (`nullptr` emas, lekin yaroqsiz) | Aniqlanmagan xatti-harakat             |

Uchinchi holat eng xavfli, chunki uni dastur ichida aniqlab bo‘lmaydi. Shuning uchun uning yuzaga kelishining o‘zini oldini olish kerak. Quyidagi qoidalar buning uchun:

| № | Qoida                                                                                                                             | Nima uchun                                                                       |
| - | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 1 | Ko‘rsatkichni e’lon qilishda darhol qiymat bering: `&x` yoki `nullptr`                                                            | Aniqlanmagan holat paydo bo‘lmaydi                                               |
| 2 | Bo‘sh bo‘lishi mumkin bo‘lgan ko‘rsatkichga murojaatdan oldin `nullptr` ga tekshiring                                             | Dastur to‘xtab qolmaydi                                                          |
| 3 | Ko‘rsatgan o‘zgaruvchi tugagach (yoki tugashidan oldin) ko‘rsatkichni `nullptr` ga qaytaring                                      | Osilib qolgan ko‘rsatkich yo‘q bo‘ladi                                           |
| 4 | Ko‘rsatkichni uzoqroq yashaydigan joyda saqlamang: blok ichidagi o‘zgaruvchi manzilini blokdan tashqaridagi ko‘rsatkichga bermang | Osilib qolish xavfi kamayadi                                                     |
| 5 | Har bir ko‘rsatkichni alohida qatorda e’lon qiling                                                                                | `int* x, y;` tuzog‘idan saqlanadi                                                |
| 6 | Kodni `-Wall -Wextra` bilan kompilyatsiya qiling va ogohlantirishlarni o‘qing                                                     | Kompilyator `uninitialized` va `dangling` holatlarini ko‘pincha ko‘rsatib beradi |

Ushbu qoidalarning to‘rtinchisini tushuntiramiz. Quyidagi kod ko‘rinishidan to‘g‘ri, lekin xavfli:

```cpp
int* p = nullptr;       // tashqarida
{
    int x = 5;          // ichkarida
    p = &x;             // XAVFLI: x blok tugagach yo'qoladi, p qoladi
}
```

Ko‘rsatkich o‘zgaruvchidan **uzoqroq** yashasa, osilib qolish xavfi tug‘iladi. Shuning uchun ko‘rsatkichni imkon qadar kerak bo‘ladigan joyning o‘zida e’lon qiling va uning “umri” ko‘rsatgan o‘zgaruvchinikidan oshmasin.

### 3.7. Amaliy misol: shartga qarab tanlanadigan ko‘rsatkich

**Masala.** Foydalanuvchi ikkita hisobdagi summani kiritadi. Dastur summasi kattaroq hisobni topishi va undan 100 so‘m komissiya ushlab qolishi kerak. Agar summalar teng bo‘lsa, “katta hisob” yo‘q, shuning uchun hech narsa o‘zgarmaydi.

Bu yerda ko‘rsatkichga manzil berilishi shartga bog‘liq: ba’zan `a` ning, ba’zan `b` ning manzili, ba’zan esa umuman manzil bo‘lmaydi. Aynan shunday joyda `nullptr` kerak bo‘ladi.

```cpp
#include <iostream>
using namespace std;

int main() {
    int a, b;
    cout << "Ikkita hisobdagi summani kiriting: ";
    cin >> a >> b;

    int* katta = nullptr;
    if (a > b) {
        katta = &a;
    } else if (b > a) {
        katta = &b;
    }

    if (katta != nullptr) {
        cout << "Katta summa: " << *katta << endl;
        *katta -= 100;
        cout << "Komissiya olingach: a = " << a << ", b = " << b << endl;
    } else {
        cout << "Summalar teng, katta hisob yo'q" << endl;
    }
    return 0;
}
```

Dasturni uch marta ishga tushiramiz (foydalanuvchi kiritgan sonlar birinchi qatorda ko‘rsatilgan):

```text
Ikkita hisobdagi summani kiriting: 500 300
Katta summa: 500
Komissiya olingach: a = 400, b = 300
```

```text
Ikkita hisobdagi summani kiriting: 200 700
Katta summa: 700
Komissiya olingach: a = 200, b = 600
```

```text
Ikkita hisobdagi summani kiriting: 400 400
Summalar teng, katta hisob yo'q
```

Bosqichma-bosqich tushuntirish:

1. `int* katta = nullptr;` — ko‘rsatkich dastlab bo‘sh. Biz hali qaysi hisob katta ekanini bilmaymiz.
2. `if / else if` — shartga qarab ko‘rsatkichga `&a` yoki `&b` beriladi. `a == b` bo‘lsa, ikkala shart ham yolg‘on, ko‘rsatkich bo‘sh qoladi.
3. `katta != nullptr` tekshiruvi uch holatni ajratadi: ko‘rsatkich yo‘naltirilgan bo‘lsa, murojaat xavfsiz; bo‘sh bo‘lsa, murojaat qilinmaydi.
4. `*katta -= 100;` — ko‘rsatkich qaysi o‘zgaruvchiga ko‘rsatgan bo‘lsa, shuning qiymati o‘zgaradi (birinchi ishga tushirishda `a`, ikkinchisida `b`).

Tekshiruv bo‘lmaganida uchinchi ishga tushirishda dastur `nullptr` ga murojaat qilib to‘xtab qolgan bo‘lar edi.

**Diqqat: keng tarqalgan xatolar**

| Xato                                                        | Sababi                                                         | To‘g‘ri yo‘li                           |
| ----------------------------------------------------------- | -------------------------------------------------------------- | --------------------------------------- |
| `int* p;` deb qoldirib, keyin `*p = 5;`                     | Ko‘rsatkich tasodifiy manzilga ko‘rsatadi                      | `int* p = &x;` yoki `int* p = nullptr;` |
| `nullptr` bo‘lishi mumkin ko‘rsatkichga tekshirmasdan `*p`  | Dastur to‘xtaydi (Segmentation fault)                          | `if (p != nullptr)`                     |
| Tekshiruv aniqlanmagan ko‘rsatkichni ushlaydi deb o‘ylash   | Tasodifiy manzil `nullptr` emas                                | Boshidan boshlang‘ich qiymat berish     |
| `if (p = nullptr)`                                          | `==` o‘rniga `=` yozilgan: ko‘rsatkich `nullptr` bo‘lib qoladi | `if (p == nullptr)`                     |
| Blokdagi o‘zgaruvchi manzilini blokdan tashqarida ishlatish | Ko‘rsatkich osilib qoladi                                      | Blok tugashidan oldin `p = nullptr;`    |
| Bo‘sh ko‘rsatkich uchun `0` yoki `NULL`                     | Butun son sifatida talqin qilinib, noaniqlik beradi            | Faqat `nullptr`                         |
| `int n = nullptr;`                                          | `nullptr` butun songa aylanmaydi                               | Faqat ko‘rsatkichga bering              |

**Xato 1. Aniqlanmagan ko‘rsatkichga yozish**

3.1-bo‘limda ko‘rdik. Dastur bu holatda jimgina “ishlashi” mumkin, shuning uchun u eng xavfli xato hisoblanadi. Yagona himoya — ko‘rsatkichni boshlang‘ich qiymatsiz qoldirmaslik va `-Wall -Wextra` ogohlantirishlariga e’tibor berish.

**Xato 2. Shartli ifoda** **`nullptr`** **qaytarsa**

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 4, y = 4;
    int* katta = (x > y) ? &x : nullptr;
    cout << *katta << endl;     // XATO: x > y yolg'on, katta == nullptr
    return 0;
}
```

Dastur kompilyatsiya bo‘ladi, lekin ishga tushganda to‘xtaydi:

```text
Segmentation fault
```

Shartga qarab `nullptr` berilgan joyda, ko‘rsatkichni ishlatishdan oldin doim tekshiring:

```cpp
if (katta != nullptr) {
    cout << *katta << endl;
}
```

**Xato 3.** **`==`** **o‘rniga** **`=`**

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 5;
    int* p = &x;
    if (p = nullptr) {          // XATO: tenglik emas, o'zlashtirish
        cout << "p bo'sh" << endl;
    } else {
        cout << "p bo'sh emas" << endl;
    }
    cout << (p == nullptr ? "p endi nullptr" : "p manzilda") << endl;
    return 0;
}
```

Kompilyator ogohlantiradi:

```text
warning: suggest parentheses around assignment used as truth value [-Wparentheses]
```

Natija:

```text
p bo'sh emas
p endi nullptr
```

`if (p = nullptr)` avval `p` ga `nullptr` ni o‘zlashtiradi, so‘ng shu qiymatni shart sifatida tekshiradi. `nullptr` “yolg‘on” bo‘lgani uchun `else` bajariladi va `p` bo‘sh bo‘lib qoladi. Tekshiruv o‘rniga ko‘rsatkichni yo‘qotib qo‘ydik. To‘g‘ri yozuv: `if (p == nullptr)`.

**Xato 4.** **`NULL`** **bilan noaniqlik va** **`nullptr`** **ni songa o‘zlashtirish**

3.3-bo‘limdagi ikkita kompilyator xabari yodingizda bo‘lsin:

```text
error: call of overloaded 'chiqar(NULL)' is ambiguous
error: cannot convert 'std::nullptr_t' to 'int' in initialization
```

Birinchisi `NULL` ni funksiyaga berishda, ikkinchisi `nullptr` ni butun songa o‘zlashtirishda chiqadi. Ikkala holatda ham yechim: ko‘rsatkich o‘rniga `nullptr` ni, butun son o‘rniga butun sonni ishlatish.

### Bob bo‘yicha xulosa

Ko‘rsatkich uch holatda bo‘lishi mumkin: yaroqli (mavjud o‘zgaruvchi manzili), bo‘sh (`nullptr`) va yaroqsiz (aniqlanmagan yoki osilib qolgan). Boshlang‘ich qiymat berilmagan lokal ko‘rsatkichda tasodifiy manzil bo‘ladi, u orqali yozish aniqlanmagan xatti-harakatga olib keladi: dastur to‘xtashi yoki jimgina boshqa ma’lumotni buzishi mumkin. Shuning uchun ko‘rsatkich e’lon qilinganda darhol `&x` yoki `nullptr` bilan boshlanishi kerak.

`nullptr` — “hech qayerga ko‘rsatmayapman” degan aniq belgi. U `0` va `NULL` dan farqli alohida tur bo‘lib, ortiqcha noaniqliklarning oldini oladi. Bo‘sh bo‘lishi mumkin ko‘rsatkichga murojaatdan oldin `p != nullptr` tekshiruvi qilinadi, chunki `nullptr` ga murojaat dasturni to‘xtatadi. Tekshiruv faqat `nullptr` ni ushlaydi, aniqlanmagan yoki osilib qolgan ko‘rsatkichni ushlamaydi. Osilib qolgan ko‘rsatkichga qarshi o‘zgaruvchi tugashidan oldin ko‘rsatkichni `nullptr` ga qaytarish kerak. Keyingi bobda `const` kalit so‘zi yordamida ko‘rsatkichdan va u ko‘rsatgan qiymatdan tasodifiy o‘zgartirishni qanday taqiqlash mumkinligini o‘rganamiz.

### Nazorat savollari

1. Aniqlanmagan ko‘rsatkich nima va nima uchun u xavfli?
2. `nullptr` nima? U aniqlanmagan ko‘rsatkichdan nimasi bilan farq qiladi?
3. `nullptr`, `NULL` va `0` orasidagi farq nimada? Nima uchun `nullptr` afzal?
4. Nima uchun bo‘sh ko‘rsatkichga `*` bilan murojaat qilish dasturni to‘xtatadi?
5. `if (p != nullptr)` tekshiruvi qaysi xatolardan himoya qiladi va qaysilaridan himoya qilmaydi?
6. Osilib qolgan ko‘rsatkich nima? Uning oldini olish uchun qanday usul qo‘llanadi?

### Amaliy topshiriqlar

**1-topshiriq.** Uchta ko‘rsatkich e’lon qiling: biri `nullptr` ga, ikkitasi turli `int` o‘zgaruvchilarga ko‘rsatsin. Har biri uchun “bo‘sh” yoki “manzil bor” deb chiqaring. Ikki ko‘rsatkich bir-biriga tengmi? Faqat `nullptr` bilan taqqoslash orqali aniqlang.

**2-topshiriq.** Foydalanuvchidan butun son `n` kiritilsin. Agar `n > 0` bo‘lsa, `p` ko‘rsatkichi `n` ga yo‘naltirilsin, aks holda `nullptr` bo‘lsin. Tekshiruv orqali “Musbat son: ...” yoki “Musbat son kiritilmadi” deb chiqaring. Kutilayotgan natija: `5` uchun “Musbat son: 5”, `-3` uchun “Musbat son kiritilmadi”.

**3-topshiriq.** Quyidagi kod bajarilgach, ekranga nima chiqadi? Avval o‘zingiz hisoblang, keyin dasturda tekshiring:

```cpp
int a = 3;
int* p = &a;
int* q = nullptr;
if (p) *p += 2;
if (q) *q += 2;
if (!q) q = p;
*q *= 2;
cout << a << endl;
```

Javob: `10`.

**4-topshiriq.** Quyidagi kodlardagi xavfli joylarni toping, nima uchun xavfli ekanini tushuntiring va to‘g‘rilang:

```cpp
int* p;
*p = 7;
```

```cpp
int* q = nullptr;
{
    int y = 9;
    q = &y;
}
cout << *q << endl;
```

**5-topshiriq.** Bir xil nomli ikkita funksiya yozing: biri `int`, ikkinchisi `int*` qabul qilsin. Ularni `0`, `nullptr` va `NULL` bilan chaqirib ko‘ring. Qaysi chaqiruvlar ishlaydi, qaysisi kompilyatsiya xatosiga olib keladi? Xato xabarini yozib oling.

**6-topshiriq.** Foydalanuvchi ikkita butun son kiritadi. Ko‘rsatkich yordamida birinchi uchragan **juft** sonni toping (avval `a`, keyin `b`). Juft son topilsa, uni ikki baravar oshiring va ikkala sonni chiqaring. Topilmasa, “Juft son yo‘q” deb chiqaring. Kutilayotgan natija: `3 8` uchun `a = 3, b = 16`; `4 6` uchun `a = 8, b = 6`; `3 5` uchun “Juft son yo‘q”.

---

## 4-bob. O‘zgarmasga ko‘rsatkich va o‘zgarmas ko‘rsatkich

### Bobning maqsadi

Ushbu bobda `const` kalit so‘zi, uning ko‘rsatkichlarga qo‘llanishi, o‘zgarmasga ko‘rsatkich (`const int*`), o‘zgarmas ko‘rsatkich (`int* const`) va o‘zgarmasga o‘zgarmas ko‘rsatkich (`const int* const`) o‘rganiladi. Bob yakunida talaba ushbu uch ko‘rinishni bir-biridan farqlashi, deklaratsiyani o‘ngdan chapga o‘qib ma’nosini aniqlashi, moslik qoidalarini qo‘llashi va har bir vaziyat uchun mos ko‘rinishni tanlay olishi kerak.

### 4.1. `const` nima uchun kerak: qiymatni tasodifan o‘zgartirish muammosi

Dasturda qiymati hech qachon o‘zgarmasligi kerak bo‘lgan ma’lumotlar bo‘ladi: soliq stavkasi, hafta kunlari soni, tizim sozlamalari. Bunday qiymatni oddiy o‘zgaruvchida saqlasak, uni kimdir tasodifan o‘zgartirib yuborishi mumkin. Buning oldini olish uchun `const` (constant — o‘zgarmas) kalit so‘zi ishlatiladi:

```cpp
const int MAX = 100;
```

`const` bilan e’lon qilingan o‘zgaruvchining qiymatini keyin o‘zgartirib bo‘lmaydi. Kompilyator buni dastur ishga tushguncha tekshiradi:

```cpp
const int MAX = 100;
cout << "MAX = " << MAX << endl;
MAX = 5;                         // XATO
```

```text
error: assignment of read-only variable 'MAX'
```

“Read-only” — “faqat o‘qish uchun”. Demak, `const` — dasturchi va kompilyator o‘rtasidagi kelishuv: “bu qiymat o‘zgarmaydi, o‘zgartirishga urinsam, to‘xtat”. Bundan ikki foyda bor:

- tasodifiy xatolar dastur ishga tushguncha, kompilyatsiya bosqichida ushlanadi;
- kodni o‘qigan odam qaysi qiymat o‘zgarmasligini darrov tushunadi.

**Qoida:** `const` o‘zgaruvchi e’lon qilinayotganda **darhol qiymat** olishi shart. Keyin qiymat berib bo‘lmaydi.

**Ko‘rsatkichda** **`const`** **nimani o‘zgarmas qiladi?**

Ko‘rsatkichda ikki narsa bor: **ko‘rsatkichning o‘zi** (ichidagi manzil) va **u ko‘rsatayotgan qiymat**. `const` shulardan birini, ikkalasini yoki hech birini o‘zgarmas qilishi mumkin. Bu bobning asosiy mavzusi shu: `const` ning qayerga yozilishiga qarab, qaysi narsa qulflanishi o‘zgaradi.

**Ko‘rsatkich orqali qiymatni tasodifan o‘zgartirish muammosi**

Ko‘rsatkich orqali qiymatni o‘qish ham, o‘zgartirish ham mumkin (2-bob). Bu qulay, lekin xavfli ham. Quyidagi dasturda talabaning ballini tekshirish kerak: agar ball 100 bo‘lsa, “a’lo” yozish kerak. Dasturchi `==` o‘rniga tasodifan `=` yozib yuboradi:

```cpp
#include <iostream>
using namespace std;

int main() {
    int ball = 85;
    int* p = &ball;

    if (*p = 100) {           // == o'rniga = yozilgan
        cout << "Ball 100 ga teng" << endl;
    }
    cout << "ball = " << ball << endl;
    return 0;
}
```

Natija:

```text
Ball 100 ga teng
ball = 100
```

Kompilyator faqat ogohlantirish beradi (`suggest parentheses around assignment used as truth value`), xato emas. Dastur ishladi, ammo natija noto‘g‘ri: 85 ball 100 ga aylanib qoldi. Bu — jimgina buzilgan ma’lumot.

Bu yerda `p` ning vazifasi faqat ballni **o‘qish** edi. Unga qiymat o‘zgartirish huquqi berilmasligi kerak edi. Aynan shunday holat uchun **o‘zgarmasga ko‘rsatkich** mavjud. Keyingi bo‘limda xuddi shu dasturda `p` ni shunday e’lon qilamiz va kompilyator xatoni darrov ko‘rsatadi.

Ikkinchi muammo: ba’zan ko‘rsatkich bir marta ma’lum o‘zgaruvchiga bog‘langach, uni boshqa o‘zgaruvchiga yo‘naltirib yubormaslik kerak. Masalan, ko‘rsatkich hisobning joyini bildiradi va u o‘zgarmasligi lozim. Buning uchun **o‘zgarmas ko‘rsatkich** ishlatiladi (4.3-bo‘lim).

### 4.2. O‘zgarmasga ko‘rsatkich (Pointer to Constant): `const int*`

**O‘zgarmasga ko‘rsatkich** — ko‘rsatayotgan qiymatni o‘zi orqali o‘zgartirishga ruxsat bermaydigan ko‘rsatkich. U `const` kalit so‘zini `*` belgisidan **oldin** yozib e’lon qilinadi:

```cpp
const int* p = &a;
```

Bu ko‘rsatkich uchun:

- qiymatni o‘qish mumkin: `*p`;
- qiymatni `*p` orqali o‘zgartirish **mumkin emas**: `*p = 5;` xato;
- ko‘rsatkichning o‘zini boshqa o‘zgaruvchiga yo‘naltirish **mumkin**: `p = &b;`.

Avval 4.1-bo‘limdagi muammoni hal qilamiz:

```cpp
int ball = 85;
const int* p = &ball;
if (*p = 100) {           // XATO
    cout << "Ball 100 ga teng" << endl;
}
```

```text
error: assignment of read-only location '* p'
```

Endi tasodifiy xato dastur ishga tushguncha ushlandi. Quyidagi misolda ko‘rsatkichning barcha imkoniyatlarini ko‘ramiz:

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 10, b = 20;
    const int* p = &a;

    cout << "*p = " << *p << endl;      // o'qish mumkin

    p = &b;                             // yo'naltirish mumkin
    cout << "p -> b: *p = " << *p << endl;

    a = 11;                             // o'zgaruvchining o'zini o'zgartirish mumkin
    b = 21;
    cout << "b = 21 dan keyin: *p = " << *p << endl;

    const int c = 50;                   // o'zgarmas o'zgaruvchiga ham ko'rsata oladi
    p = &c;
    cout << "p -> c: *p = " << *p << endl;
    return 0;
}
```

Natija:

```text
*p = 10
p -> b: *p = 20
b = 21 dan keyin: *p = 21
p -> c: *p = 50
```

Bosqichma-bosqich tushuntirish:

1. `*p` ni o‘qish xatosiz ishlaydi.
2. `p = &b;` — ko‘rsatkichning o‘zi o‘zgarmas emas, uni boshqa o‘zgaruvchiga yo‘naltirish mumkin.
3. `b = 21;` — **o‘zgaruvchining o‘zi** `const` emas, uni o‘z nomi orqali o‘zgartirish mumkin. O‘zgargan qiymat `*p` orqali ham ko‘rinadi.
4. `const int c` ning manzilini aynan `const int*` ga berish mumkin (4.6-bo‘limda sababi tushuntiriladi).

**Muhim.** `const int*` o‘zgaruvchining o‘zini o‘zgarmas qilmaydi. U faqat **shu ko‘rsatkich orqali** o‘zgartirishni taqiqlaydi. Uni “faqat o‘qish uchun darcha” deb tasavvur qiling: darchadan qaraysiz, lekin qo‘l tekkiza olmaysiz, ammo xona egasi ichkarida narsalarni o‘zgartirishi mumkin.

Qiymatni o‘zgartirishga urinish:

```cpp
int a = 10, b = 20;
const int* p = &a;
*p = 30;               // XATO
```

```text
error: assignment of read-only location '* p'
```

### 4.3. O‘zgarmas ko‘rsatkich (Constant Pointer): `int* const`

**O‘zgarmas ko‘rsatkich** — bir marta manzil olgach, boshqa manzilga yo‘naltirib bo‘lmaydigan ko‘rsatkich. U `const` kalit so‘zini `*` belgisidan **keyin** yozib e’lon qilinadi:

```cpp
int* const p = &a;
```

Bu ko‘rsatkich uchun:

- qiymatni o‘qish mumkin: `*p`;
- qiymatni `*p` orqali o‘zgartirish **mumkin**: `*p = 15;`;
- ko‘rsatkichning o‘zini boshqa o‘zgaruvchiga yo‘naltirish **mumkin emas**: `p = &b;` xato.

Bu 4.2-bo‘limdagiga teskari holat: u yerda qiymat qulflangan edi, bu yerda manzil qulflangan.

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 10;
    int* const p = &a;

    cout << "*p = " << *p << endl;
    *p = 15;                            // qiymatni o'zgartirish mumkin
    cout << "*p = 15 dan keyin: a = " << a << endl;
    return 0;
}
```

Natija:

```text
*p = 10
*p = 15 dan keyin: a = 15
```

Boshqa o‘zgaruvchiga yo‘naltirishga urinish:

```cpp
int a = 10, b = 20;
int* const p = &a;
p = &b;                // XATO
```

```text
error: assignment of read-only variable 'p'
```

Bu yerda `p` ning o‘zi `const` o‘zgaruvchi, shuning uchun 4.1-bo‘limdagi `MAX` kabi “read-only variable” xabari chiqdi. `const` o‘zgaruvchi e’londa darhol qiymat olishi shart, shu sababli o‘zgarmas ko‘rsatkichni qiymatsiz qoldirib bo‘lmaydi:

```cpp
int* const p;          // XATO
```

```text
error: uninitialized 'const p' [-fpermissive]
```

Taqqoslash uchun: `const int* p;` (4.2) qiymatsiz e’lon qilinishi mumkin, chunki ko‘rsatkichning o‘zi o‘zgarmas emas. Lekin 3-bobda ko‘rganimizdek, bunday qoldirish xavfli.

### 4.4. O‘zgarmasga o‘zgarmas ko‘rsatkich: `const int* const`

**O‘zgarmasga o‘zgarmas ko‘rsatkich** — ham manzilni, ham u ko‘rsatayotgan qiymatni o‘zgartirishga ruxsat bermaydi. U `const` ni ikki joyga yozib e’lon qilinadi:

```cpp
const int* const p = &a;
```

Bu ko‘rsatkich uchun:

- qiymatni o‘qish mumkin: `*p`;
- qiymatni `*p` orqali o‘zgartirish mumkin emas;
- ko‘rsatkichni boshqa o‘zgaruvchiga yo‘naltirish mumkin emas.

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 10;
    const int* const p = &a;

    cout << "*p = " << *p << endl;
    cout << "p == &a: " << boolalpha << (p == &a) << endl;
    return 0;
}
```

Natija:

```text
*p = 10
p == &a: true
```

Mumkin bo‘lmagan amallar:

```cpp
const int* const p = &a;
*p = 30;               // XATO
p = &b;                // XATO
```

```text
error: assignment of read-only location '*(const int*)p'
error: assignment of read-only variable 'p'
```

Bu holatda ko‘rsatkichdan faqat o‘qish uchun foydalanish mumkin, boshqa hech narsa qilib bo‘lmaydi.

### 4.5. Deklaratsiyani o‘ngdan chapga o‘qish va uch ko‘rinishni taqqoslash

Uch ko‘rinishda `const` faqat joyi bilan farq qiladi, shuning uchun ularni aralashtirish oson. Buning uchun oddiy qoida bor: **deklaratsiyani o‘zgaruvchi nomidan boshlab, o‘ngdan chapga o‘qing.** `*` belgisini “ko‘rsatkich” deb o‘qiymiz.

`const int* const p;` ni o‘qish:

```text
p  ←  const  ←  *  ←  int  ←  const
p — o'zgarmas (const) — ko'rsatkich (*) — int ga — o'zgarmas (const)
```

Ya’ni: “`p` — o‘zgarmas `int` ga o‘zgarmas ko‘rsatkich”.

| Deklaratsiya         | O‘ngdan chapga o‘qilishi                       | Nima qulflangan            |
| -------------------- | ---------------------------------------------- | -------------------------- |
| `int* p`             | `p` — `int` ga ko‘rsatkich                     | Hech narsa                 |
| `const int* p`       | `p` — o‘zgarmas `int` ga ko‘rsatkich           | Qiymat (`*p`)              |
| `int* const p`       | `p` — `int` ga o‘zgarmas ko‘rsatkich           | Ko‘rsatkichning o‘zi (`p`) |
| `const int* const p` | `p` — o‘zgarmas `int` ga o‘zgarmas ko‘rsatkich | Ikkalasi                   |

Ikkinchi qoida: **`*`** **belgisiga nisbatan** **`const`** **qayerda turganiga qarang.**

- `const` **`*`** **dan oldin** bo‘lsa, u **qiymatni** qulflaydi;
- `const` **`*`** **dan keyin** bo‘lsa, u **ko‘rsatkichni** qulflaydi.

**`const int*`** **va** **`int const*`** **bir xil**

`const` ni turdan oldin ham, keyin ham yozish mumkin. Quyidagi yozuvlar juftlikda bir xil ma’noga ega:

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 7;
    const int* a = &x;          // const int*
    int const* b = &x;          // int const*  (xuddi shu)
    int* const c = &x;          // int* const
    const int* const d = &x;    // const int* const
    int const* const e = &x;    // int const* const (xuddi shu)

    cout << *a << " " << *b << " " << *c << " " << *d << " " << *e << endl;
    cout << boolalpha;
    cout << "a == b: " << (a == b) << endl;
    cout << "d == e: " << (d == e) << endl;
    return 0;
}
```

Natija:

```text
7 7 7 7 7
a == b: true
d == e: true
```

Ikkala yozuv ham kompilyatsiya bo‘ldi, ularning turlari bir xil bo‘lgani uchun ko‘rsatkichlarni solishtirish ham mumkin. Bu qo‘llanmada `const int*` shakli ishlatiladi. Boshqa kodlarda `int const*` ni ham uchratasiz. Ularni aralashtirmaslik uchun: **`*`** **ning qaysi tomonida** **`const`** **borligiga e’tibor bering**, `int` ga nisbatan emas.

**Uch ko‘rinishni taqqoslash jadvali**

Quyidagi jadval `int a, b;` bo‘lganda to‘rt ko‘rinishning imkoniyatlarini jamlaydi (oddiy ko‘rsatkich taqqoslash uchun keltirilgan):

| Ko‘rinish            | Nomi                                          | O‘qish: `*p` | Qiymatni o‘zgartirish: `*p = 5;` | Yo‘naltirish: `p = &b;` | E’londa qiymat shartmi?      |
| -------------------- | --------------------------------------------- | ------------ | -------------------------------- | ----------------------- | ---------------------------- |
| `int* p`             | Oddiy ko‘rsatkich                             | Mumkin       | Mumkin                           | Mumkin                  | Yo‘q (lekin tavsiya etiladi) |
| `const int* p`       | O‘zgarmasga ko‘rsatkich (Pointer to Constant) | Mumkin       | **Mumkin emas**                  | Mumkin                  | Yo‘q (lekin tavsiya etiladi) |
| `int* const p`       | O‘zgarmas ko‘rsatkich (Constant Pointer)      | Mumkin       | Mumkin                           | **Mumkin emas**         | **Ha, shart**                |
| `const int* const p` | O‘zgarmasga o‘zgarmas ko‘rsatkich             | Mumkin       | **Mumkin emas**                  | **Mumkin emas**         | **Ha, shart**                |

Qisqa eslab qolish usuli:

- `const` `*` dan **oldin** — “qiymat qulflangan” (`*p` o‘zgarmaydi);
- `const` `*` dan **keyin** — “manzil qulflangan” (`p` o‘zgarmaydi);
- ikkala joyda — ikkalasi qulflangan.

Aralashtirib yuborish ehtimoli eng yuqori bo‘lgan ikki holat `const int*` va `int* const`. Ularning farqi:

| Savol                                       | `const int* p`                           | `int* const p`                         |
| ------------------------------------------- | ---------------------------------------- | -------------------------------------- |
| Boshqa o‘zgaruvchiga yo‘naltirish mumkinmi? | Ha                                       | Yo‘q                                   |
| `*p` orqali qiymatni o‘zgartirish mumkinmi? | Yo‘q                                     | Ha                                     |
| Kompilyator xabari                          | `assignment of read-only location '* p'` | `assignment of read-only variable 'p'` |

### 4.6. O‘zgarmas o‘zgaruvchi va ko‘rsatkichlar bilan moslik qoidalari

Bir ko‘rsatkichni boshqasiga o‘zlashtirganda yoki `const` o‘zgaruvchining manzilini olganda kompilyator `const` “kafolati” buzilmasligini tekshiradi. Asosiy g‘oya shunday: **o‘zgartirish huquqini qo‘shib bo‘lmaydi, olib tashlash mumkin**. Ya’ni “o‘zgartirish mumkin” dan “o‘zgartirish mumkin emas” ga o‘tish xavfsiz, aksincha — yo‘q.

Hayotiy misol: sizning qo‘lingizda kitobning o‘zi bo‘lsa, uni o‘qish ham, yozish ham mumkin. Kimgadir “faqat o‘qish uchun” nusxa bersangiz, bu xavfsiz. Lekin “faqat o‘qish uchun” nusxa olgan odamga uni “o‘zgartirish mumkin” deb qaytadan bera olmaysiz.

| Yozuv                                        | Natija   | Izoh                                                                |
| -------------------------------------------- | -------- | ------------------------------------------------------------------- |
| `int x = 5; const int* p = &x;`              | To‘g‘ri  | Oddiy o‘zgaruvchi manzilini `const int*` ga berish xavfsiz          |
| `const int c = 5; const int* p = &c;`        | To‘g‘ri  | `const` o‘zgaruvchi manzili faqat `const int*` ga mos               |
| `const int c = 5; int* p = &c;`              | **Xato** | Aks holda `c` ni `p` orqali o‘zgartirib bo‘lar edi                  |
| `const int* p = &c; int* q = p;`             | **Xato** | `const int*` dan `int*` ga o‘tkazish “qulfni ochish” bo‘ladi        |
| `int* const p = &x; int* q = p;`             | To‘g‘ri  | `int* const` ning qiymati nusxalanadi, `*q` orqali qiymat o‘zgaradi |
| `const int* const p = &x; int* r = p;`       | **Xato** | Qiymat qulflangan, `int*` ga berish qulfni ochadi                   |
| `const int* const p = &x; const int* q = p;` | To‘g‘ri  | Ikkalasida ham qiymat qulflangan                                    |

Xato yozuvlarning kompilyator xabarlari (quyida har biri alohida tekshirilgan):

```cpp
const int c = 5;
int* p = &c;            // XATO
```

```text
error: invalid conversion from 'const int*' to 'int*' [-fpermissive]
```

```cpp
const int c = 5;
const int* p = &c;
int* q = p;             // XATO
```

```text
error: invalid conversion from 'const int*' to 'int*' [-fpermissive]
```

Ko‘rsatkichning `const` “o‘zi”ni nusxalash esa muammo emas. `int* const` turidagi `p` ning qiymati (manzili) oddiy `int*` ga nusxalanganda, `p` ning o‘zi o‘zgarmay qoladi. Quyidagi misolda ko‘rsatkichlar bir joyni boshqarishini ko‘ramiz:

```cpp
int x = 5;
int* const p = &x;
int* q = p;             // to'g'ri: manzil nusxalandi
const int* r = p;       // to'g'ri: qiymatni faqat o'qish uchun
*q = 9;
cout << x << " " << *r << endl;     // 9 9
```

`q` orqali `x` o‘zgardi, `r` orqali esa bu o‘zgarish ko‘rinadi.

**Eslatma.** C++ da `const` ni majburan olib tashlash vositasi (`const_cast`) mavjud, lekin u kafolatni buzadi va ko‘p holda aniqlanmagan xatti-harakatga olib keladi. U ushbu qo‘llanmada o‘rganilmaydi va boshlang‘ich dasturlarda kerak bo‘lmaydi.

### 4.7. Qaysi ko‘rinishni qachon ishlatish kerak?

Tanlash uchun ikki savolga javob bering:

1. Ko‘rsatkich orqali **qiymatni o‘zgartirish** kerakmi?
2. Ko‘rsatkich **boshqa o‘zgaruvchiga yo‘naltirilishi** kerakmi?

| Qiymat o‘zgaradimi? | Yo‘naltiriladimi? | Mos ko‘rinish        | Vaziyat                                                           |
| ------------------- | ----------------- | -------------------- | ----------------------------------------------------------------- |
| Ha                  | Ha                | `int* p`             | Ko‘rsatkich orqali ham o‘qiladi, ham yoziladi, joyi ham almashadi |
| Yo‘q                | Ha                | `const int* p`       | Bir nechta o‘zgaruvchini ketma-ket ko‘rib chiqish, faqat o‘qish   |
| Ha                  | Yo‘q              | `int* const p`       | Ko‘rsatkich doim bir joyga bog‘langan, shu joyga yoziladi         |
| Yo‘q                | Yo‘q              | `const int* const p` | Hech narsa o‘zgarmasligi kerak: sozlama, tarif, doimiy qiymat     |

Umumiy tavsiya: kerak bo‘lmasa, o‘zgartirish huquqini bermang. Ya’ni imkon qadar **eng qattiq** ko‘rinishni tanlang: faqat o‘qish kerak bo‘lsa, `const` ishlating.

**Amaliy misol: mobil hamyon**

**Masala.** Hamyon balansi 1000 so‘m. Tarif — 300 so‘m (o‘zgarmas). Balansni to‘ldirish va xizmat uchun to‘lov **faqat hamyon ko‘rsatkichi** orqali amalga oshadi. Balansni ko‘rish uchun alohida, faqat o‘qiladigan ko‘rsatkich bor. Tarifga esa o‘qishdan tashqari hech narsa qilib bo‘lmasin.

```cpp
#include <iostream>
using namespace std;

int main() {
    int balans = 1000;
    const int tarif = 300;

    int* const hamyon = &balans;               // doim shu balansga ulangan, qiymati o'zgaradi
    const int* korish = &balans;               // balansni faqat ko'rish uchun
    const int* const narx = &tarif;            // tarif ham, manzil ham o'zgarmaydi

    cout << "Boshida balans: " << *korish << endl;

    *hamyon += 500;                            // hisobni to'ldirish
    cout << "To'ldirgandan keyin: " << *korish << endl;

    *hamyon -= *narx;                          // xizmat uchun to'lov
    cout << "To'lovdan keyin: " << *korish << endl;
    cout << "Tarif: " << *narx << endl;
    return 0;
}
```

Natija:

```text
Boshida balans: 1000
To'ldirgandan keyin: 1500
To'lovdan keyin: 1200
Tarif: 300
```

Bosqichma-bosqich tushuntirish:

1. `hamyon` — `int* const`: u doim `balans` ga bog‘langan, shuning uchun adashib boshqa o‘zgaruvchiga yo‘naltirib bo‘lmaydi, lekin `*hamyon` orqali balans o‘zgaradi.
2. `korish` — `const int*`: u orqali balansni ko‘rish mumkin, o‘zgartirib bo‘lmaydi. Balans `hamyon` orqali o‘zgargan zahoti `korish` yangi qiymatni ko‘rsatadi (4.2-bo‘limdagi “darcha” misoli).
3. `narx` — `const int* const`: `tarif` ning o‘zi `const`, uning manzilini faqat `const int*` ko‘rinishi bilan olish mumkin (4.6-bo‘lim). Qo‘shimcha ravishda ko‘rsatkichning o‘zi ham o‘zgarmas.
4. `*hamyon -= *narx;` — `narx` orqali qiymat faqat o‘qildi, balans esa `hamyon` orqali kamaydi: 1500 − 300 = 1200.

Agar dasturda tasodifan `*korish = 0;` yoki `*narx = 0;` yozilsa, kompilyator xatoni dastur ishga tushguncha ko‘rsatadi.

**Diqqat: keng tarqalgan xatolar**

| Xato                                                                   | Sababi                                                         | To‘g‘ri yo‘li                                                |
| ---------------------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------ |
| `const int* p` va `int* const p` ni aralashtirish                      | `const` ning `*` ga nisbatan o‘rni e’tiborsiz qoldirilgan      | Deklaratsiyani o‘ngdan chapga o‘qing (4.6)                   |
| `const int* p` o‘zgaruvchining o‘zini ham o‘zgarmas qiladi deb o‘ylash | `const` faqat shu ko‘rsatkich orqali o‘zgartirishni taqiqlaydi | O‘zgaruvchi o‘z nomi orqali o‘zgarishi mumkinligini unutmang |
| `int* const p;` deb qiymatsiz qoldirish                                | O‘zgarmas ko‘rsatkich e’londa qiymat olishi shart              | `int* const p = &x;`                                         |
| `const` o‘zgaruvchi manzilini oddiy `int*` ga berish                   | Qiymatni o‘zgartirish yo‘li ochilib qoladi                     | `const int*` ishlatish                                       |
| `const int*` ni `int*` ga o‘zlashtirish                                | `const` kafolati buziladi                                      | Qabul qiluvchi ham `const int*` bo‘lsin                      |
| Faqat o‘qish uchun ko‘rsatkichni oddiy `int*` qilib e’lon qilish       | Tasodifan o‘zgartirish mumkin bo‘lib qoladi                    | Faqat o‘qish kerak bo‘lsa, `const int*`                      |
| `const` ni olib tashlash uchun majburiy usullarga murojaat qilish      | Dasturda aniqlanmagan xatti-harakat paydo bo‘ladi              | Dastur tuzilishini qayta ko‘rib chiqish                      |

**Kompilyator xabarlari lug‘ati**

Bu bobda uchragan xatolarning xabarlari, ma’nosi va sababi:

| Kompilyator xabari                                  | Ma’nosi                                            | Odatiy sababi                                        |
| --------------------------------------------------- | -------------------------------------------------- | ---------------------------------------------------- |
| `assignment of read-only variable 'MAX'`            | `const` o‘zgaruvchiga qiymat berilgan              | `const` o‘zgaruvchini o‘zgartirishga urinish         |
| `assignment of read-only location '* p'`            | `*p` orqali o‘zgartirishga urinilgan               | `const int*` orqali qiymat yozish                    |
| `assignment of read-only variable 'p'`              | Ko‘rsatkichning o‘ziga qiymat berilgan             | `int* const` yoki `const int* const` ni yo‘naltirish |
| `assignment of read-only location '*(const int*)p'` | `const int* const` orqali o‘zgartirishga urinilgan | `*p` ga yozish                                       |
| `uninitialized 'const p'`                           | `const` ko‘rsatkich qiymatsiz e’lon qilingan       | `int* const p;`                                      |
| `invalid conversion from 'const int*' to 'int*'`    | `const` kafolati buzilmoqda                        | `const` manzilni oddiy ko‘rsatkichga berish          |

**Xato 1.** **`const`** **joyini adashtirish**

Talaba “ko‘rsatkich boshqa joyga o‘tmasin” deb `int* const` o‘rniga `const int*` yozadi. Dastur kompilyatsiya bo‘ladi, lekin ko‘rsatkichni yo‘naltirish mumkin bo‘lib qoladi, qiymat esa o‘zgartirilmaydi. Natijada talabaga kerak bo‘lmagan holat yuz beradi. Tekshirish: “nima qulflanishi kerak edi?” savoliga javob bering, so‘ng `const` ni shunga qarab `*` ning oldiga yoki keyiniga yozing.

**Xato 2. “O‘zgarmasga ko‘rsatkich” o‘zgaruvchini qulflaydi deb o‘ylash**

```cpp
int a = 10;
const int* p = &a;
a = 99;                 // to'g'ri: a const emas
cout << *p << endl;     // 99
```

`const int*` qiymatni faqat **ko‘rsatkich orqali** o‘zgartirishni taqiqlaydi. O‘zgaruvchining o‘zi hamon o‘zgarishi mumkin va o‘zgarish `*p` orqali ko‘rinadi (4.2-bo‘limdagi natija buni tasdiqlaydi). Agar o‘zgaruvchining o‘zi ham o‘zgarmasligi kerak bo‘lsa, uni `const int a = 10;` deb e’lon qiling.

**Xato 3.** **`const`** **kafolatini buzish**

```cpp
const int c = 5;
int* p = &c;            // XATO
```

```text
error: invalid conversion from 'const int*' to 'int*' [-fpermissive]
```

Agar bu ruxsat berilganida, `*p = 10;` orqali `const` o‘zgaruvchi o‘zgarib ketar edi. Kompilyator bunga yo‘l qo‘ymaydi.

### Bob bo‘yicha xulosa

`const` — o‘zgartirish mumkin emasligini kompilyatorga bildiruvchi kalit so‘z, u tasodifiy xatolarni dastur ishga tushguncha ushlaydi. Ko‘rsatkichda ikki narsa bor — ko‘rsatkichning o‘zi va u ko‘rsatayotgan qiymat. `const` ning joyi qaysi biri qulflanishini belgilaydi.

`const int*` (o‘zgarmasga ko‘rsatkich) orqali qiymat o‘qiladi, lekin o‘zgartirilmaydi, ko‘rsatkichni esa boshqa o‘zgaruvchiga yo‘naltirish mumkin. `int* const` (o‘zgarmas ko‘rsatkich) doim bir o‘zgaruvchiga bog‘langan, uning qiymatini o‘zgartirish mumkin, e’londa qiymat berilishi shart. `const int* const` ikkalasini ham qulflaydi. Deklaratsiyani o‘ngdan chapga o‘qish va `const` `*` ning qaysi tomonida turganiga qarash — ma’noni aniqlashning ishonchli usuli. `const` o‘zgaruvchi manzili faqat `const T*` ga berilishi mumkin: o‘zgartirish huquqini qo‘shib bo‘lmaydi, olib tashlash mumkin. Faqat o‘qish kerak bo‘lsa, doim `const` ishlating. Keyingi bobda ko‘rsatkichni funksiyaga uzatishni o‘rganamiz va bu yerda o‘rganilgan `const` ko‘rinishlari funksiya parametrlarida qo‘llanadi.

### Nazorat savollari

1. `const` kalit so‘zi nima uchun kerak? `const` o‘zgaruvchi e’londa qanday shartga ega?
2. `const int*` va `int* const` farqi nimada? Har biri uchun qaysi amallar mumkin, qaysilari mumkin emas?
3. `const int* const p` deklaratsiyasini o‘ngdan chapga o‘qib bering.
4. `const int* p = &a;` bo‘lganda `a = 5;` yozish mumkinmi? Nima uchun?
5. Nima uchun `const int c = 5; int* p = &c;` kompilyatsiya xatosi beradi?
6. Qaysi vaziyatda `const int*`, qaysi vaziyatda `int* const` ishlatish kerak?

### Amaliy topshiriqlar

**1-topshiriq.** `int x = 5, y = 8;` berilgan. To‘rt turdagi ko‘rsatkich e’lon qiling (`int*`, `const int*`, `int* const`, `const int* const`), hammasi `x` ga ko‘rsatsin. Har biri uchun ikki amalni sinab ko‘ring: `*p = 1;` va `p = &y;`. Mumkin bo‘lmagan amalni izohga olib, jadvalda qaysi amal ishlashini yozing. Kutilayotgan jadval 4.5-bo‘limdagi bilan bir xil bo‘ladi.

**2-topshiriq.** Quyidagi deklaratsiyalarni o‘ngdan chapga o‘qib, ma’nosini yozing va qaysi ikkitasi bir xil ekanini toping: `int* p`, `const int* p`, `int* const p`, `const int* const p`, `int const* p`, `int const* const p`. Javob: `const int* p` bilan `int const* p` bir xil; `const int* const p` bilan `int const* const p` bir xil.

**3-topshiriq.** Quyidagi kod bajarilgach, ekranga nima chiqadi? Avval o‘zingiz hisoblang, so‘ng dasturda tekshiring:

```cpp
int a = 1, b = 2;
const int* p = &a;
p = &b;
b = 10;
cout << *p << " " << a << endl;

int* const q = &a;
*q = 7;
cout << a << endl;
```

Javob: `10 1` va `7`.

**4-topshiriq.** Quyidagi qatorlardan qaysilari kompilyatsiya xatosi beradi? Xato beradigan qatorlar uchun sababini yozing, so‘ng kompilyatorda tekshiring:

```cpp
int x = 3, y = 4;
const int* p = &x;      // 1
*p = 5;                 // 2
p = &y;                 // 3
int* const q = &x;      // 4
q = &y;                 // 5
*q = 8;                 // 6
```

Javob: 2- va 5-qatorlar xato beradi.

**5-topshiriq.** “Kassa” dasturini yozing: `int summa = 2000;`. Summani faqat ko‘rish uchun `korish` (`const int*`), o‘zgartirish uchun `yozish` (`int* const`) ko‘rsatkichlarini e’lon qiling. Kirim 350 so‘m va chiqim 150 so‘mni faqat `yozish` orqali bajaring, har bosqichdan so‘ng balansni `korish` orqali chiqaring. Kutilayotgan natija: 2000, 2350, 2200.

**6-topshiriq.** Quyidagi yozuvlarning har biri kompilyatsiya bo‘ladimi? Avval o‘zingiz javob bering, so‘ng kompilyatorda tekshiring:

- (a) `int x = 1; const int* p = &x;`
- (b) `const int c = 2; int* p = &c;`
- (c) `const int c = 2; const int* p = &c;`
- (d) `int x = 1; int* const p = &x; int* q = p;`
- (e) `int x = 1; const int* p = &x; int* q = p;`

Javob: (a) to‘g‘ri, (b) xato, (c) to‘g‘ri, (d) to‘g‘ri, (e) xato.

---

## 5-bob. Ko‘rsatkichni funksiyaga uzatish

### Bobning maqsadi

Ushbu bobda funksiyaga o‘zgaruvchining qiymatini emas, manzilini uzatish, shu orqali asl o‘zgaruvchini funksiya ichida o‘zgartirish, funksiyadan bir nechta natija olish, `const` parametrlar va funksiya ichida `nullptr` tekshiruvi o‘rganiladi. Bob yakunida talaba ko‘rsatkich parametrli funksiyani yoza olishi, uni to‘g‘ri chaqirishi, ko‘rsatkichning o‘zi funksiyaga nusxa sifatida uzatilishini tushuntirishi, ko‘rsatkich va havola orqali uzatishni taqqoslashi hamda lokal o‘zgaruvchi manzilini qaytarish xatosining oldini olishi kerak.

### 5.1. Muammo: qiymat bo‘yicha uzatishda asl o‘zgaruvchi o‘zgarmaydi

Funksiyani oddiy usulda chaqirganda unga o‘zgaruvchining **nusxasi** beriladi. Buni **qiymat bo‘yicha uzatish** deyiladi. Quyidagi dasturga qarang:

```cpp
#include <iostream>
using namespace std;

void oshir(int x) {
    x = x + 10;
    cout << "Funksiya ichida: x = " << x << endl;
}

int main() {
    int a = 5;
    oshir(a);
    cout << "Funksiyadan keyin: a = " << a << endl;
    return 0;
}
```

Natija:

```text
Funksiya ichida: x = 15
Funksiyadan keyin: a = 5
```

Funksiya ichida `x` 15 bo‘ldi, lekin `main` dagi `a` o‘zgarmadi. Sababi: `x` — funksiyaning o‘z lokal o‘zgaruvchisi, unga `a` ning nusxasi yozilgan. Funksiya tugagach, `x` yo‘qoladi, asl `a` esa tegilmay qoladi.

Hayotiy misol: sizning hujjatingizning fotonusxasini xodimga berdingiz. U nusxaga nima yozsa ham, asl hujjat o‘zgarmaydi.

Bu xususiyat ba’zan foydali, ba’zan esa muammo. Masalan, ikkita sonning o‘rnini almashtiruvchi funksiya yozaylik:

```cpp
#include <iostream>
using namespace std;

void almashtir(int x, int y) {
    int vaqtincha = x;
    x = y;
    y = vaqtincha;
}

int main() {
    int a = 3, b = 7;
    almashtir(a, b);
    cout << "a = " << a << ", b = " << b << endl;
    return 0;
}
```

Natija:

```text
a = 3, b = 7
```

Funksiya o‘z nusxalarining o‘rnini almashtirdi, `a` va `b` o‘z joyida qoldi. Funksiya asl o‘zgaruvchilarga kira olmadi, chunki u ularning **joyini** bilmaydi. Yechim: funksiyaga qiymat emas, **manzil** berish. Manzil bilan funksiya asl o‘zgaruvchiga yetib borib, uni o‘zgartira oladi. Bu 1–2-boblarda o‘rgangan `&` va `*` operatorlarining eng muhim qo‘llanilishi.

### 5.2. Funksiya parametri sifatida ko‘rsatkich

Ko‘rsatkich parametrli funksiya quyidagicha yoziladi:

```cpp
void funksiya_nomi(tur* parametr) {
    // *parametr orqali asl o‘zgaruvchiga murojaat
}
```

Chaqirganda esa argument sifatida o‘zgaruvchining **manzili** beriladi:

```cpp
funksiya_nomi(&ozgaruvchi);
```

Quyidagi jadval ikki usulni taqqoslaydi:

|                                   | Qiymat bo‘yicha     | Ko‘rsatkich orqali   |
| --------------------------------- | ------------------- | -------------------- |
| Funksiya e’loni                   | `void oshir(int x)` | `void oshir(int* p)` |
| Chaqirish                         | `oshir(a)`          | `oshir(&a)`          |
| Funksiya nimani oladi             | `a` ning nusxasi    | `a` ning manzili     |
| Funksiya ichida qiymatga murojaat | `x`                 | `*p`                 |
| Asl `a` o‘zgaradimi?              | Yo‘q                | Ha                   |

Endi `oshir` funksiyasini ko‘rsatkich orqali yozamiz:

```cpp
#include <iostream>
using namespace std;

void oshir(int* p) {
    *p = *p + 10;
    cout << "Funksiya ichida: *p = " << *p << endl;
}

int main() {
    int a = 5;
    oshir(&a);
    cout << "Funksiyadan keyin: a = " << a << endl;
    return 0;
}
```

Natija:

```text
Funksiya ichida: *p = 15
Funksiyadan keyin: a = 15
```

Bosqichma-bosqich tushuntirish:

1. `oshir(&a)` — `a` ning manzili funksiyaga beriladi.
2. Funksiyada `p` parametriga shu manzil yoziladi, ya’ni `p` endi `a` ga ko‘rsatadi (2-bobdagi `int* p = &a;` bilan bir xil).
3. `*p = *p + 10;` — `p` ko‘rsatgan joydagi qiymat (`a` ning o‘zi) 10 ga oshdi.
4. Funksiya tugagach, `p` yo‘qoladi, lekin `a` o‘zgargan holda qoladi.

### 5.3. Manzil orqali asl qiymatni o‘zgartirish: `swap` funksiyasi va uning ishlash tamoyili

5.1-bo‘limdagi o‘rin almashtirish masalasini endi ko‘rsatkich yordamida hal qilamiz. C++ kutubxonasida tayyor `std::swap` funksiyasi bor, biz esa mashq uchun o‘zimiz yozamiz va uni `almashtir` deb ataymiz:

```cpp
#include <iostream>
using namespace std;

void almashtir(int* x, int* y) {
    int vaqtincha = *x;
    *x = *y;
    *y = vaqtincha;
}

int main() {
    int a = 3, b = 7;
    cout << "Oldin:  a = " << a << ", b = " << b << endl;
    almashtir(&a, &b);
    cout << "Keyin:  a = " << a << ", b = " << b << endl;
    return 0;
}
```

Natija:

```text
Oldin:  a = 3, b = 7
Keyin:  a = 7, b = 3
```

Funksiya ichidagi har bir qadamni kuzatamiz (`x` — `a` ga, `y` — `b` ga ko‘rsatadi):

| Qadam   | Bajarilgan amal   | `a` | `b` | `vaqtincha` |
| ------- | ----------------- | --- | --- | ----------- |
| Boshida |                   | 3   | 7   | —           |
| 1       | `vaqtincha = *x;` | 3   | 7   | 3           |
| 2       | `*x = *y;`        | 7   | 7   | 3           |
| 3       | `*y = vaqtincha;` | 7   | 3   | 3           |

`vaqtincha` o‘zgaruvchisi kerak: u bo‘lmasa, ikkinchi qadamda `a` ning eski qiymati (3) yo‘qolgan bo‘lar edi.

**Nima uchun bu usul ishlaydi?**

Muhim savol: nima uchun bu usul ishlaydi? C++ da funksiya argumentlari doim nusxa sifatida uzatiladi, ko‘rsatkich uzatilganda ham shunday. Farq faqat nusxalanayotgan narsada: bu **qiymat emas, manzil**. Manzilning nusxasi ham asl joyni ko‘rsatadi. Hayotiy misol: sizga uyning fotosuratini bersam, siz suratni o‘zgartirsangiz ham uy o‘zgarmaydi. Lekin uyning **manzilini** yozib bersam, siz o‘sha manzilga borib, uyning o‘zida ish qila olasiz.

Buni dasturda ko‘ramiz. `main` dagi o‘zgaruvchi va funksiyadagi parametrning manzillarini chiqaramiz:

```cpp
#include <iostream>
using namespace std;

void korsat(int* p) {
    cout << "Funksiyada p (qiymati):  " << p << endl;
    cout << "Funksiyada &p (manzili): " << &p << endl;
    cout << "Funksiyada *p:           " << *p << endl;
}

int main() {
    int a = 42;
    int* q = &a;
    cout << "main da &a:              " << &a << endl;
    cout << "main da q (qiymati):     " << q << endl;
    cout << "main da &q (manzili):    " << &q << endl;
    korsat(q);
    return 0;
}
```

Natija (namunaviy; manzillar boshqacha bo‘lishi mumkin):

```text
main da &a:              0x7ffcfa644c7c
main da q (qiymati):     0x7ffcfa644c7c
main da &q (manzili):    0x7ffcfa644c80
Funksiyada p (qiymati):  0x7ffcfa644c7c
Funksiyada &p (manzili): 0x7ffcfa644c58
Funksiyada *p:           42
```

Natijani tahlil qilamiz:

1. `&a`, `q` va funksiyadagi `p` — bir xil manzil. Hammasi `a` ga ko‘rsatadi.
2. `&q` va funksiyadagi `&p` — turli manzil. Demak, `p` — `q` ning **nusxasi**, alohida o‘zgaruvchi.
3. Ikkala ko‘rsatkichning ichida bir xil manzil bo‘lgani uchun `*p` orqali `a` ning o‘zi o‘zgaradi.

Xotira modeli (o‘quv modeli):

```text
 main                              korsat funksiyasi
+---------+       +---------+     +---------+
| a = 42  | <-----|  q=&a   |     |  p=&a   |
+---------+   |   +---------+     +---------+
   ^          |                       |
   |          +-----------------------+
   +------------------------------------ ikkalasi ham a ga ko'rsatadi
```

### 5.4. Funksiya orqali bir nechta natija qaytarish

`return` operatori funksiyadan faqat **bitta** qiymat qaytara oladi. Agar funksiya bir nechta natija hisoblashi kerak bo‘lsa, ko‘rsatkich parametrlari yordam beradi: funksiyaga natijalar yoziladigan o‘zgaruvchilarning manzillari beriladi. Bunday parametrlar **chiquvchi parametrlar** (output parameters) deyiladi.

```cpp
#include <iostream>
using namespace std;

void hisobla(int a, int b, int* yigindi, int* ayirma, int* kopaytma) {
    *yigindi = a + b;
    *ayirma = a - b;
    *kopaytma = a * b;
}

bool bolish(int a, int b, int* bolinma, int* qoldiq) {
    if (b == 0) {
        return false;                 // bo'lish mumkin emas
    }
    *bolinma = a / b;
    *qoldiq = a % b;
    return true;
}

int main() {
    int y, ay, k;
    hisobla(12, 5, &y, &ay, &k);
    cout << "12 va 5: yig'indi = " << y << ", ayirma = " << ay << ", ko'paytma = " << k << endl;

    int b1, q1;
    if (bolish(17, 5, &b1, &q1)) {
        cout << "17 / 5: bo'linma = " << b1 << ", qoldiq = " << q1 << endl;
    }
    if (!bolish(10, 0, &b1, &q1)) {
        cout << "10 / 0: nolga bo'lib bo'lmaydi" << endl;
    }
    return 0;
}
```

Natija:

```text
12 va 5: yig'indi = 17, ayirma = 7, ko'paytma = 60
17 / 5: bo'linma = 3, qoldiq = 2
10 / 0: nolga bo'lib bo'lmaydi
```

Bosqichma-bosqich tushuntirish:

1. `hisobla` funksiyasi uchta natijani hisoblab, ularni `y`, `ay` va `k` ga `*yigindi`, `*ayirma`, `*kopaytma` orqali yozadi. `a` va `b` esa faqat o‘qiladi, shuning uchun ular oddiy qiymat sifatida uzatilgan.
2. `bolish` funksiyasi ikki xil ma’lumot qaytaradi: **amal muvaffaqiyatli bo‘ldimi** (`bool`, `return` orqali) va **natija** (bo‘linma va qoldiq, ko‘rsatkichlar orqali).
3. Agar `b == 0` bo‘lsa, funksiya natijalarga hech narsa yozmasdan `false` qaytaradi. Chaqiruvchi `if` bilan buni tekshiradi.

Bu naqsh (`bool` natija + chiquvchi parametrlar) amalda juda keng tarqalgan.

**Qoida.** Funksiya imzosini o‘qiganda tushunarli bo‘lishi uchun: kirish ma’lumotlari — oddiy qiymat, natijalar yoziladigan parametrlar — ko‘rsatkich, nomi ham natija ekanini bildirsin (`yigindi`, `bolinma`).

### 5.5. Faqat o‘qish uchun uzatish: `const` parametr

Ba’zan funksiya ko‘rsatkich orqali qiymatni faqat **o‘qishi**, lekin o‘zgartirmasligi kerak. 4-bobda o‘rgangan `const int*` aynan shunday vaziyat uchun mos:

```cpp
#include <iostream>
using namespace std;

int yigindi(const int* a, const int* b) {
    return *a + *b;
}

int main() {
    int x = 4;
    const int y = 6;
    cout << "yigindi(&x, &y) = " << yigindi(&x, &y) << endl;
    cout << "x o'zgarmadi: " << x << endl;
    return 0;
}
```

Natija:

```text
yigindi(&x, &y) = 10
x o'zgarmadi: 4
```

`const int*` parametrining ikki foydasi bor:

1. **Kafolat.** Funksiya parametr orqali qiymatni o‘zgartira olmaydi. Urinib ko‘rsa, kompilyator to‘xtatadi:

```cpp
int yigindi(const int* a, const int* b) {
    *a = 0;                          // XATO
    return *a + *b;
}
```

```text
error: assignment of read-only location '* a'
```

1. **Qulaylik.** `const int*` parametriga ham oddiy `int`, ham `const int` manzilini berish mumkin (4.6-bo‘lim). Oddiy `int*` parametriga esa `const` o‘zgaruvchi manzilini berib bo‘lmaydi:

```cpp
void oshir(int* p) { *p += 1; }
int main() {
    const int c = 5;
    oshir(&c);                       // XATO
}
```

```text
error: invalid conversion from 'const int*' to 'int*' [-fpermissive]
```

**Qoida:** funksiya qiymatni faqat o‘qisa, ko‘rsatkich parametrini `const T*` shaklida e’lon qiling. O‘zgartirishi kerak bo‘lsagina oddiy `T*` ishlating. Bu holda funksiya imzosining o‘zi “bu parametr faqat o‘qiladi” yoki “o‘zgaradi” deb hujjatlashtiradi.

### 5.6. Funksiya ichida `nullptr` tekshiruvi

Funksiya yozayotganda uni kim va qanday chaqirishini oldindan bilmaymiz. Chaqiruvchi tasodifan `nullptr` uzatishi mumkin. Agar funksiya tekshirmasdan `*p` ga murojaat qilsa, dastur to‘xtaydi (3.4-bo‘lim). Shuning uchun ko‘rsatkich parametrini ishlatishdan oldin tekshirish — yaxshi odat. Bunday tekshiruv funksiya boshida qo‘yiladi va noto‘g‘ri holatda funksiyani darrov tugatadi:

```cpp
#include <iostream>
using namespace std;

bool oshir(int* p, int qiymat) {
    if (p == nullptr) {
        cout << "Xato: ko'rsatkich bo'sh" << endl;
        return false;
    }
    *p += qiymat;
    return true;
}

int main() {
    int a = 10;
    oshir(&a, 5);
    cout << "a = " << a << endl;

    int* bosh = nullptr;
    if (!oshir(bosh, 5)) {
        cout << "Amal bajarilmadi" << endl;
    }
    return 0;
}
```

Natija:

```text
a = 15
Xato: ko'rsatkich bo'sh
Amal bajarilmadi
```

Bosqichma-bosqich tushuntirish:

1. Birinchi chaqiruvda `p` yaroqli: tekshiruvdan o‘tib, `a` 15 ga teng bo‘ldi.
2. Ikkinchi chaqiruvda `p == nullptr`. Funksiya xabar chiqarib, `false` qaytaradi, `*p` ga murojaat qilinmaydi.
3. Funksiya `bool` qaytargani uchun chaqiruvchi amal bajarilganini yoki yo‘qligini bilib oladi.

**Eslatma.** Tekshiruv faqat `nullptr` ni ushlaydi. Aniqlanmagan yoki osilib qolgan ko‘rsatkich (3-bob) `nullptr` emas, shuning uchun tekshiruvdan o‘tib ketadi. Funksiyadan tashqarida ko‘rsatkichni to‘g‘ri boshlash — hamon chaqiruvchining javobgarligi.

### 5.7. Ko‘rsatkichning o‘zi nusxa sifatida uzatilishi

5.3-bo‘limda ko‘rdik: funksiyadagi `p` — chaqiruvchidagi ko‘rsatkichning **nusxasi**. Bundan muhim oqibat kelib chiqadi:

| Funksiya ichida | Nima o‘zgaradi?                        | Chaqiruvchiga ta’siri                                 |
| --------------- | -------------------------------------- | ----------------------------------------------------- |
| `*p = 100;`     | Ko‘rsatkich ko‘rsatgan **qiymat**      | Ko‘rinadi (asl o‘zgaruvchi o‘zgaradi)                 |
| `p = &boshqa;`  | Faqat **nusxa** boshqa joyga yo‘naladi | Ko‘rinmaydi (chaqiruvchidagi ko‘rsatkich o‘zgarmaydi) |

Buni tekshiramiz:

```cpp
#include <iostream>
using namespace std;

void yonaltir(int* p, int* yangi) {
    p = yangi;                                   // faqat nusxa o'zgaradi
    cout << "Funksiya ichida: *p = " << *p << endl;
}

int main() {
    int a = 1, b = 2;
    int* q = &a;
    yonaltir(q, &b);
    cout << "Funksiyadan keyin: *q = " << *q << endl;
    cout << "q == &a: " << boolalpha << (q == &a) << endl;
    return 0;
}
```

Natija:

```text
Funksiya ichida: *p = 2
Funksiyadan keyin: *q = 1
q == &a: true
```

Funksiya ichida `p` `b` ga yo‘naltirildi, shuning uchun `*p` 2 chiqdi. Lekin `main` dagi `q` hamon `a` ga ko‘rsatadi: `*q` hali 1.

Demak, funksiya ichida ko‘rsatkichni boshqa joyga yo‘naltirish chaqiruvchidagi ko‘rsatkichga ta’sir qilmaydi. Agar chaqiruvchining ko‘rsatkichini o‘zgartirish kerak bo‘lsa, “ko‘rsatkichga ko‘rsatkich” yoki havola kerak bo‘ladi. Ko‘rsatkichga ko‘rsatkich bu qo‘llanmada o‘rganilmaydi (keyingi kurslarda).

### 5.8. Ko‘rsatkich va havola orqali uzatishni taqqoslash

C++ da asl o‘zgaruvchini o‘zgartirishning ikkinchi usuli bor: **havola** (reference). Havola — o‘zgaruvchiga berilgan ikkinchi nom. Parametr `int&` shaklida yoziladi, chaqirishda esa `&` yozilmaydi:

```cpp
#include <iostream>
using namespace std;

void oshirKorsatkich(int* p) { *p += 1; }
void oshirHavola(int& r) { r += 1; }

int main() {
    int a = 10;
    oshirKorsatkich(&a);
    cout << "Ko'rsatkich bilan: a = " << a << endl;
    oshirHavola(a);
    cout << "Havola bilan:      a = " << a << endl;
    return 0;
}
```

Natija:

```text
Ko'rsatkich bilan: a = 11
Havola bilan:      a = 12
```

Ikkala usul ham asl `a` ni o‘zgartirdi. Farqlar:

| Xususiyat                                   | Ko‘rsatkich (`int* p`)                                                                                  | Havola (`int& r`)                                   |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Chaqirish                                   | `f(&a)`                                                                                                 | `f(a)`                                              |
| Funksiya ichida qiymatga murojaat           | `*p`                                                                                                    | `r`                                                 |
| `nullptr` bo‘lishi mumkinmi?                | Ha, tekshirish kerak                                                                                    | Yo‘q, havola doim haqiqiy o‘zgaruvchiga bog‘langan  |
| Boshqa o‘zgaruvchiga yo‘naltirish mumkinmi? | Ha (faqat nusxa uchun)                                                                                  | Yo‘q, bir marta bog‘lanadi                          |
| Chaqiruvda “bu o‘zgaradi” belgisi           | Bor: `&a`                                                                                               | Yo‘q: `a` oddiy ko‘rinadi                           |
| Qachon qulay                                | “Argument bo‘lmasligi mumkin” (`nullptr`) yoki yo‘naltirish kerak bo‘lganda; C tili bilan mosligi uchun | Argument doim bo‘lishi kerak bo‘lganda; sodda yozuv |

Qisqa tavsiya: argument doim bo‘lishi shart bo‘lsa, havola qulayroq. Argument bo‘lmasligi mumkin bo‘lsa (`nullptr` “yo‘q” degani), ko‘rsatkich ishlatiladi. Havola mavzusini kengroq o‘rganish boshqa mavzuga tegishli, bu yerda u faqat solishtirish uchun keltirildi.

### 5.9. Lokal o‘zgaruvchi manzilini qaytarish xatosi

Funksiyaning lokal o‘zgaruvchilari funksiya tugashi bilan yo‘qoladi (3.5-bo‘limdagi blok tugashiga o‘xshash). Agar funksiya lokal o‘zgaruvchining manzilini qaytarsa, qaytarilgan ko‘rsatkich **osilib qolgan** bo‘ladi:

```cpp
#include <iostream>
using namespace std;

int* yarat() {
    int x = 42;
    return &x;              // XATO: x funksiya tugagach yo'qoladi
}

int main() {
    int* p = yarat();
    cout << "Funksiyadan keyin: " << *p << endl;
    return 0;
}
```

Kompilyator ogohlantirish beradi:

```text
warning: address of local variable 'x' returned [-Wreturn-local-addr]
```

Bizning tekshiruvimizda dastur ishga tushganda to‘xtadi:

```text
Segmentation fault
```

Bu natija har doim bir xil bo‘lmasligi mumkin: boshqa kompilyator yoki sozlamada dastur tasodifiy son chiqarishi yoki jimgina ishlashi ham mumkin. Har holda bu aniqlanmagan xatti-harakat.

Nima uchun? `x` faqat `yarat()` ishlayotgan paytda mavjud. Funksiya tugagach, uning xotirasi boshqa chaqiruvlar uchun bo‘shatiladi. `p` esa shu xotiraning manzilini saqlab qolgan, lekin u joy endi `x` ga tegishli emas.

To‘g‘ri yo‘llar:

1. Qiymatni qaytaring (manzilni emas).
2. Natijani chaqiruvchining o‘zgaruvchisiga ko‘rsatkich orqali yozing (5.4-bo‘lim).

```cpp
#include <iostream>
using namespace std;

int yarat() {
    int x = 42;
    return x;               // qiymat qaytariladi
}

void yarat2(int* natija) {
    *natija = 42;           // asl o'zgaruvchiga yoziladi
}

int main() {
    int a = yarat();
    int b = 0;
    yarat2(&b);
    cout << "a = " << a << ", b = " << b << endl;
    return 0;
}
```

```text
a = 42, b = 42
```

Funksiya ichida ochilgan va funksiyadan keyin ham saqlanishi kerak bo‘lgan ma’lumot uchun dinamik xotira kerak bo‘ladi (11-mavzuda `new` va `delete`).

**Qoida:** funksiyadan lokal o‘zgaruvchining manzilini hech qachon qaytarmang.

**Diqqat: keng tarqalgan xatolar**

| Xato                                                                             | Sababi                                                                     | To‘g‘ri yo‘li                              |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------ |
| `oshir(a)` (`&` yozilmagan)                                                      | Funksiya manzil kutyapti, qiymat berilgan                                  | `oshir(&a)`                                |
| Funksiya ichida `*` yozilmagan                                                   | Qiymat emas, ko‘rsatkichning nusxasi o‘zgaradi                             | `*p = ...` yoki `(*p)++`                   |
| Ko‘rsatkichni qiymat bo‘yicha uzatiladigan parametrga berish                     | Tur mos emas                                                               | Parametrni `int*` qilish yoki `*q` uzatish |
| Funksiya ichida `nullptr` tekshirilmagan                                         | Bo‘sh ko‘rsatkich dasturni to‘xtatadi                                      | Funksiya boshida tekshirish                |
| Faqat o‘qiladigan parametr uchun oddiy `int*`                                    | `const` o‘zgaruvchi manzilini bera olmaysiz, tasodifiy o‘zgartirish mumkin | `const int*`                               |
| Lokal o‘zgaruvchi manzilini qaytarish                                            | Funksiya tugagach o‘zgaruvchi yo‘qoladi                                    | Qiymatni qaytarish yoki chiquvchi parametr |
| Funksiya ichida `p = &x;` chaqiruvchidagi ko‘rsatkichni o‘zgartiradi deb o‘ylash | Ko‘rsatkich nusxa sifatida uzatilgan                                       | `*p = ...` bilan qiymatni o‘zgartirish     |

**Xato 1. Chaqirishda** **`&`** **unutilgan**

```cpp
void oshir(int* p) { *p += 10; }

int main() {
    int a = 5;
    oshir(a);            // XATO
}
```

```text
error: invalid conversion from 'int' to 'int*' [-fpermissive]
```

Xuddi shunday xabar songa to‘g‘ridan-to‘g‘ri uzatilganda ham chiqadi (`oshir(5);`). Funksiya manzil kutadi, qiymat emas. To‘g‘ri yozuv: `oshir(&a);`. Bu holatda `5` ning manzili yo‘qligi sababli, `oshir(&5)` deb ham yozib bo‘lmaydi (1-bob, “Diqqat” qismi).

**Xato 2.** **`*`** **unutilgan:** **`p++`** **o‘rniga** **`(*p)++`**

```cpp
#include <iostream>
using namespace std;

void oshir(int* p) {
    p++;                    // XATO: (*p)++ kerak edi
}

int main() {
    int a = 5;
    oshir(&a);
    cout << "a = " << a << endl;
    return 0;
}
```

Natija:

```text
a = 5
```

Kompilyator hech qanday xabar bermadi, chunki `p++` to‘g‘ri yozuv: u ko‘rsatkichning o‘zini siljitadi (bu ko‘rsatkich arifmetikasi, 11-mavzuda o‘rganiladi). Funksiya `p` nusxasini o‘zgartirdi, `a` esa o‘zgarishsiz qoldi. Bu — eng xavfli turdagi xato: dastur ishlaydi, lekin natija noto‘g‘ri. Qiymatni o‘zgartirish uchun `(*p)++;` yoki `*p += 1;` yozish kerak.

**Xato 3. Ko‘rsatkichni qiymat parametriga uzatish**

```cpp
void oshir(int p) { p += 10; }

int main() {
    int a = 5;
    int* q = &a;
    oshir(q);            // XATO
}
```

```text
error: invalid conversion from 'int*' to 'int'
```

Funksiya oddiy `int` kutyapti, unga manzil berilgan. Agar funksiya qiymat bilan ishlashi kerak bo‘lsa, `oshir(*q);` yozing, agar asl o‘zgaruvchini o‘zgartirishi kerak bo‘lsa, parametrni `int*` qiling.

**Xato 4. Bo‘sh ko‘rsatkichni tekshirmaslik va lokal manzil qaytarish**

Bu ikki xato oldingi bo‘limlarda batafsil ko‘rildi: tekshirmasdan `*p` yozish (5.7, shuningdek 3.6) va lokal o‘zgaruvchi manzilini qaytarish (5.10). Ikkalasi ham kompilyatsiya bosqichida xato bermaydi, faqat ishga tushganda yoki umuman bilinmay buziladi. Shuning uchun `-Wall -Wextra` bilan kompilyatsiya qilib, ogohlantirishlarni (masalan, `address of local variable returned`) diqqat bilan o‘qing.

### Bob bo‘yicha xulosa

C++ da funksiya argumentlari nusxa sifatida uzatiladi, shuning uchun qiymat bo‘yicha uzatilganda funksiya asl o‘zgaruvchini o‘zgartira olmaydi. Funksiyaga o‘zgaruvchining manzilini (`&a`) ko‘rsatkich parametri (`int* p`) orqali uzatsak, funksiya `*p` yordamida asl o‘zgaruvchiga yetib boradi va uni o‘zgartira oladi. Shu usul bilan o‘rin almashtirish (`almashtir`) kabi funksiyalarni yozish va bir nechta natija qaytarish (chiquvchi parametrlar, `bool` bilan birga) mumkin.

Ko‘rsatkichning o‘zi ham funksiyaga nusxa bo‘lib uzatiladi: `*p = ...` chaqiruvchiga ta’sir qiladi, `p = ...` esa yo‘q. Faqat o‘qiladigan parametrlar `const T*` shaklida e’lon qilinadi, funksiya boshida `nullptr` tekshiruvi qo‘yiladi. Havola (`int&`) ham asl o‘zgaruvchini o‘zgartirish usuli: u `nullptr` bo‘la olmaydi, chaqiruvi sodda. Funksiya lokal o‘zgaruvchining manzilini qaytarmasligi shart, aks holda osilib qolgan ko‘rsatkich hosil bo‘ladi. Keyingi bobda bu bilimlarning barchasini birlashtirib, kichik kompleks loyiha ishlab chiqamiz.

### Nazorat savollari

1. Qiymat bo‘yicha uzatishda funksiya nima uchun asl o‘zgaruvchini o‘zgartira olmaydi?
2. Ko‘rsatkich parametrli funksiyani qanday e’lon qilamiz va qanday chaqiramiz?
3. `almashtir(int* x, int* y)` funksiyasida `vaqtincha` o‘zgaruvchisi nima uchun kerak?
4. Funksiyadagi `p` va chaqiruvchidagi ko‘rsatkich orasida qanday bog‘lanish bor? `*p = 5;` va `p = &x;` ning chaqiruvchiga ta’siri qanday farq qiladi?
5. Funksiya qanday qilib bir nechta natija qaytara oladi? `bool` qaytarish nima uchun foydali?
6. Nima uchun funksiyadan lokal o‘zgaruvchi manzilini qaytarish xavfli? Uning o‘rniga nima qilish mumkin?

### Amaliy topshiriqlar

**1-topshiriq.** `void kvadrat(int* p)` funksiyasini yozing: u `*p` ni o‘zining kvadratiga almashtirsin. `n = 7` uchun chaqirib, natijani tekshiring. Kutilayotgan natija: `49`.

**2-topshiriq.** Ikkita `double` o‘zgaruvchining qiymatini almashtiruvchi funksiya yozing. `a = 2.5`, `b = 4.5` uchun chaqiring. Kutilayotgan natija: `a = 4.5, b = 2.5`.

**3-topshiriq.** `void ortacha(const int* a, const int* b, double* natija)` funksiyasini yozing: u ikki sonning o‘rtacha qiymatini `*natija` ga yozsin. `8` va `3` uchun kutilayotgan natija: `5.5`. Funksiya ichida `*a = 0;` yozib ko‘ring va kompilyator xabarini yozib oling.

**4-topshiriq.** `bool yech(int* balans, int summa)` funksiyasini yozing. Agar `balans` bo‘sh ko‘rsatkich bo‘lsa yoki `summa` balansdan katta bo‘lsa, `false` qaytarsin va balansni o‘zgartirmasin. Aks holda balansdan `summa` ni ayirsin va `true` qaytarsin. `balans = 500` uchun ketma-ket `200`, `400` yechishni sinang. Kutilayotgan natija: `true` (balans 300), `false` (balans 300), `nullptr` uchun `false`.

**5-topshiriq.** Quyidagi kod bajarilgach, ekranga nima chiqadi? Avval o‘zingiz hisoblab, so‘ng dasturda tekshiring:

```cpp
void f(int* p, int* q) {
    int t = *p;
    *p = *q + 1;
    *q = t * 2;
    p = q;
    *p = 100;
}

int main() {
    int a = 3, b = 5;
    f(&a, &b);
    cout << a << " " << b << endl;
}
```

Javob: `6 100`.

**6-topshiriq.** Quyidagi kodda uchta xato bor. Ularni toping, har birining turini (kompilyatsiya xatosi, mantiqiy xato, xavfli xatti-harakat) ayting va to‘g‘rilang:

```cpp
int* sonYarat() {
    int n = 10;
    return &n;
}

void oshir(int* p) {
    p++;
}

int main() {
    int a = 1;
    oshir(a);
    int* q = sonYarat();
}
```

---

## 6-bob. Kompleks amaliy loyiha: “Hisob-kitob yordamchisi”

### Bobning maqsadi

Ushbu bobda oldingi boblarda o‘rganilgan barcha bilimlar bitta kichik konsol dasturida birlashtiriladi: `&` va `*` operatorlari, ko‘rsatkichni funksiyaga uzatish, chiquvchi parametrlar, bo‘sh ko‘rsatkich va uni tekshirish, `const` ko‘rsatkichlar hamda funksiyadan mavjud o‘zgaruvchiga ko‘rsatkich qaytarish. Bob yakunida talaba nisbatan katta dasturni funksiyalarga to‘g‘ri bo‘la olishi, har bir funksiyaning parametrlarini (qiymat, ko‘rsatkich, `const` ko‘rsatkich) ongli tanlashi, dasturni sinab ko‘rishi va ko‘rsatkichlar bilan bog‘liq xatolarni qasddan chaqirib, ularni aniqlay olishi kerak.

### 6.1. Loyiha masalasi va talablar

**Masala.** Kichik tadbirkor uchun konsolda ishlaydigan “Hisob-kitob yordamchisi” dasturini yarating. Dasturda ikkita hisob bor: **asosiy** va **zaxira**. Foydalanuvchi menyudan amalni tanlaydi, dastur uni bajaradi va natijani chiqaradi. Dastur noto‘g‘ri kiritishlar va xato holatlarda to‘xtab qolmasligi kerak.

**Funksional talablar**

| № | Menyu bandi        | Nima qiladi                                                           | Qoidalar                                                                     |
| - | ------------------ | --------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1 | Kirim              | Asosiy hisobga pul qo‘shadi                                           | Summa musbat bo‘lishi kerak                                                  |
| 2 | Chiqim             | Asosiy hisobdan pul yechadi                                           | Summa musbat, hisobdagi mablag‘dan va bir martalik limitdan oshmasligi kerak |
| 3 | Zaxiraga o‘tkazish | Asosiy hisobdan zaxira hisobga o‘tkazadi                              | Summa musbat va hisobdagi mablag‘dan oshmasligi kerak                        |
| 4 | Chegirma           | Narx va foiz bo‘yicha chegirma summasini va yakuniy narxni hisoblaydi | Narx musbat, foiz 0 dan 100 gacha                                            |
| 5 | Katta hisob        | Qaysi hisobda mablag‘ ko‘pligini aniqlaydi                            | Teng bo‘lsa, “teng” deb xabar beradi                                         |
| 6 | Hisobot            | Barcha hisoblar va jami kirim-chiqimni chiqaradi                      | Hisob-kitob to‘g‘riligini tekshiradi                                         |
| 0 | Chiqish            | Dasturni tugatadi                                                     |                                                                              |

**Matematik asoslar**

Chegirma summasi va yakuniy narx quyidagicha hisoblanadi (butun sonlar bilan, kasr qismi tashlab yuboriladi):

$$
\text{chegirma} = \left\lfloor \frac{\text{narx} \cdot \text{foiz}}{100} \right\rfloor, \qquad \text{yakuniy} = \text{narx} - \text{chegirma}
$$

Masalan, narx 80 000, foiz 15 bo‘lsa: $\text{chegirma} = \lfloor 80000 \cdot 15 / 100 \rfloor = 12000$, $\text{yakuniy} = 80000 - 12000 = 68000$.

Hisobotdagi tekshiruv uchun dasturning ichki invarianti: hisoblar orasidagi o‘tkazmalar jami mablag‘ni o‘zgartirmaydi, faqat kirim va chiqim o‘zgartiradi. Shuning uchun har doim quyidagi tenglik bajariladi:

$$
\text{asosiy} + \text{zaxira} = \text{jamiKirim} - \text{jamiChiqim}
$$

Narx ko‘paytmasi `int` turiga sig‘ishi kerak. `int` ning eng katta qiymati $2^{31} - 1 = 2\,147\,483\,647$ ga teng. Foiz 100 dan oshmasligi sharti bilan narx $20\,000\,000$ dan katta bo‘lmasa, ko‘paytma $20\,000\,000 \cdot 100 = 2\,000\,000\,000 < 2^{31} - 1$ bo‘ladi. Shuning uchun dasturda narx $20\,000\,000$ gacha cheklangan.

**Bobma-bob: loyihada nimalar qo‘llanadi**

| Bob | Mavzu                            | Loyihada qayerda                                                                                      |
| --- | -------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 1   | `&` operatori                    | Funksiyalarga o‘zgaruvchilarning manzilini berishda: `&asosiy`, `&zaxira`                             |
| 2   | `*` operatori                    | Funksiyalar ichida hisoblarni o‘zgartirishda: `*hisob += summa`                                       |
| 3   | `nullptr` va tekshiruv           | Har bir funksiya boshida ko‘rsatkichlarni tekshirish; `kattaHisob` teng bo‘lganda `nullptr` qaytaradi |
| 4   | `const` ko‘rsatkichlar           | `int* const joriy`, `const int* const chiqimLimiti`, `const int*` parametrlar                         |
| 5   | Ko‘rsatkichni funksiyaga uzatish | Barcha amallar funksiyalar orqali, chiquvchi parametrlar bilan                                        |

**Loyihaga kirmaydigan narsalar**

Loyihada ataylab ishlatilmaydi: massivlar va ko‘rsatkich arifmetikasi, dinamik xotira (`new`/`delete`) — 11-mavzuda o‘rganiladi; struktura (`struct`) va fayllar bilan ishlash — boshqa mavzular. Shuning uchun hisoblar oddiy `int` o‘zgaruvchilarda saqlanadi va dastur yopilganda ma’lumotlar yo‘qoladi.

### 6.2. Funksiyalarni loyihalash: kirish va chiqish parametrlari

Dasturni yozishdan oldin funksiyalarni loyihalaymiz. Har bir funksiya uchun uchta savolga javob beramiz:

1. Funksiya qaysi ma’lumotni **faqat o‘qiydi**? (oddiy qiymat yoki `const T*`)
2. Funksiya qaysi ma’lumotni **o‘zgartiradi** yoki natijani yozadi? (`T*`)
3. Funksiya nimani **qaytaradi**? (natija kodi yoki ko‘rsatkich)

Quyidagi qoidalarga amal qilamiz (5-bobdan):

| Ma’lumot turi                                       | Qanday uzatamiz                            | Misol                       |
| --------------------------------------------------- | ------------------------------------------ | --------------------------- |
| Kichik, faqat o‘qiladigan qiymat                    | Oddiy qiymat                               | `int summa`, `int foiz`     |
| O‘zgaradigan yoki natija yoziladigan o‘zgaruvchi    | Ko‘rsatkich (`T*`)                         | `int* hisob`                |
| Faqat o‘qiladigan, lekin boshqa joydagi o‘zgaruvchi | `const T*`                                 | `const int* limit`          |
| Har bir ko‘rsatkich                                 | Funksiya boshida `nullptr` ga tekshiriladi | `if (hisob == nullptr) ...` |

**Natija kodlari**

Funksiya xato sabablarini aniq bildirishi uchun ular natija kodi sifatida qaytariladi. Kodlar nomlangan o‘zgarmaslar (`const int`) bilan beriladi:

| Nomi                | Qiymati | Ma’nosi                                |
| ------------------- | ------- | -------------------------------------- |
| `MUVAFFAQIYAT`      | 0       | Amal bajarildi                         |
| `XATO_BOSH`         | 1       | Ko‘rsatkich `nullptr`                  |
| `XATO_SUMMA`        | 2       | Summa yoki foiz noto‘g‘ri              |
| `XATO_YETARLI_EMAS` | 3       | Hisobda mablag‘ yetarli emas           |
| `XATO_LIMIT`        | 4       | Bir martalik limitdan oshdi            |
| `XATO_BIR_XIL`      | 5       | O‘tkazmada manba va maqsad bitta hisob |

**Funksiyalar jadvali**

| Funksiya      | Faqat o‘qiladi                     | O‘zgaradi yoki natija yoziladi             | Qaytaradi                           |
| ------------- | ---------------------------------- | ------------------------------------------ | ----------------------------------- |
| `kirim`       | `summa`                            | `int* hisob`, `int* jamiKirim`             | Natija kodi                         |
| `chiqim`      | `summa`, `const int* limit`        | `int* hisob`, `int* jamiChiqim`            | Natija kodi                         |
| `otkazma`     | `summa`                            | `int* manba`, `int* maqsad`                | Natija kodi                         |
| `chegirma`    | `narx`, `foiz`                     | `int* chegirmaSummasi`, `int* yakuniyNarx` | Natija kodi                         |
| `kattaHisob`  |                                    | `int* a`, `int* b` (qaytariladi)           | Katta hisobga `int*` yoki `nullptr` |
| `hisobot`     | Barcha to‘rt parametr `const int*` |                                            | Hech narsa (`void`)                 |
| `oqiButun`    |                                    | `int* son`                                 | `bool` (o‘qildimi)                  |
| `xabarChiqar` | `kod`                              |                                            | Hech narsa (`void`)                 |

Jadvaldan ikki muhim jihat:

- `hisobot` faqat o‘qiydi, shuning uchun uning barcha parametrlari `const int*`: u hisoblarni tasodifan o‘zgartira olmaydi (5.5-bo‘lim).
- `kattaHisob` funksiyasi **chaqiruvchining o‘z o‘zgaruvchisiga** ko‘rsatkich qaytaradi (`a` yoki `b`). Bu 5.9-bo‘limdagi xatodan farqli: u yerda funksiyaning lokal o‘zgaruvchisi manzili qaytarilgan edi, bu yerda esa funksiya tugagandan keyin ham mavjud bo‘lgan o‘zgaruvchi manzili qaytariladi, shuning uchun xavfsiz.

### 6.3. Funksiyalarni bosqichma-bosqich yozish

Dasturni bir yo‘la emas, qismlarga bo‘lib yozamiz va har bir qismni alohida sinaymiz. Bu katta dasturlarda xatoni tez topish uchun yaxshi odat.

**1-bosqich: natija kodlari, xabar va kiritish funksiyalari**

```cpp
#include <iostream>
#include <limits>
using namespace std;

// Amal natijasi kodlari
const int MUVAFFAQIYAT = 0;
const int XATO_BOSH = 1;           // ko'rsatkich nullptr
const int XATO_SUMMA = 2;          // summa yoki foiz noto'g'ri
const int XATO_YETARLI_EMAS = 3;   // hisobda mablag' yetarli emas
const int XATO_LIMIT = 4;          // bir martalik limitdan oshdi
const int XATO_BIR_XIL = 5;        // manba va maqsad bitta hisob

void xabarChiqar(int kod) {
    switch (kod) {
        case MUVAFFAQIYAT:       cout << "Amal bajarildi." << endl; break;
        case XATO_BOSH:          cout << "Xato: ichki xato (bo'sh ko'rsatkich)." << endl; break;
        case XATO_SUMMA:         cout << "Xato: summa yoki foiz noto'g'ri." << endl; break;
        case XATO_YETARLI_EMAS:  cout << "Xato: hisobda mablag' yetarli emas." << endl; break;
        case XATO_LIMIT:         cout << "Xato: bir martalik limitdan oshib ketdi." << endl; break;
        case XATO_BIR_XIL:       cout << "Xato: manba va maqsad bir xil hisob." << endl; break;
        default:                 cout << "Noma'lum xato." << endl; break;
    }
}

// Kiritish: butun son o'qiydi; natijani *son ga yozadi
bool oqiButun(int* son) {
    if (son == nullptr) {
        return false;
    }
    if (cin >> *son) {
        return true;
    }
    if (cin.eof()) {
        return false;
    }
    cin.clear();
    cin.ignore(numeric_limits<streamsize>::max(), '\n');
    return false;
}
```

`oqiButun` funksiyasi 5.4-bo‘limdagi naqshni qo‘llaydi: natija chiquvchi parametr (`*son`) orqali yoziladi, o‘qish muvaffaqiyatli bo‘ldimi yo‘qmi — `bool` bilan bildiriladi. Agar foydalanuvchi son o‘rniga harf kiritsa, `cin` xato holatiga o‘tadi. `cin.clear()` bu holatni tozalaydi, `cin.ignore(...)` esa noto‘g‘ri kiritilgan qatorni tashlab yuboradi. Kiritish oqimi tugagan bo‘lsa (`cin.eof()`), funksiya tozalamasdan `false` qaytaradi: aks holda dastur cheksiz aylanib qolishi mumkin.

**2-bosqich: kirim va chiqim**

```cpp
int kirim(int* hisob, int* jamiKirim, int summa) {
    if (hisob == nullptr || jamiKirim == nullptr) return XATO_BOSH;
    if (summa <= 0) return XATO_SUMMA;
    *hisob += summa;
    *jamiKirim += summa;
    return MUVAFFAQIYAT;
}

int chiqim(int* hisob, int* jamiChiqim, int summa, const int* limit) {
    if (hisob == nullptr || jamiChiqim == nullptr || limit == nullptr) return XATO_BOSH;
    if (summa <= 0) return XATO_SUMMA;
    if (summa > *hisob) return XATO_YETARLI_EMAS;
    if (summa > *limit) return XATO_LIMIT;
    *hisob -= summa;
    *jamiChiqim += summa;
    return MUVAFFAQIYAT;
}
```

Tuzilish ikkala funksiyada bir xil: avval **tekshiruvlar** (hammasi “himoya shartlari” sifatida funksiya boshida, xato bo‘lsa darrov qaytadi), keyin asosiy ish. Shu tartibda o‘zgarishlar faqat hamma shartlar bajarilganda yuz beradi. Quyidagi mini-dastur bilan sinab ko‘ramiz (1-bosqich kodi va 2-bosqich funksiyalari bilan birga kompilyatsiya qilinadi):

```cpp
int main() {
    int asosiy = 0, jamiKirim = 0, jamiChiqim = 0;
    const int LIMIT = 1000000;

    xabarChiqar(kirim(&asosiy, &jamiKirim, 500000));
    cout << "asosiy = " << asosiy << endl;

    xabarChiqar(chiqim(&asosiy, &jamiChiqim, 200000, &LIMIT));
    cout << "asosiy = " << asosiy << endl;

    xabarChiqar(chiqim(&asosiy, &jamiChiqim, 900000, &LIMIT));
    cout << "asosiy = " << asosiy << endl;

    xabarChiqar(kirim(&asosiy, &jamiKirim, -10));
    cout << "asosiy = " << asosiy << endl;
    return 0;
}
```

Natija:

```text
Amal bajarildi.
asosiy = 500000
Amal bajarildi.
asosiy = 300000
Xato: hisobda mablag' yetarli emas.
asosiy = 300000
Xato: summa yoki foiz noto'g'ri.
asosiy = 300000
```

Xato holatlarda `asosiy` o‘zgarmay qoldi, ya’ni himoya shartlari ishlayapti.

**3-bosqich: o‘tkazma, chegirma, katta hisob va hisobot**

```cpp
int otkazma(int* manba, int* maqsad, int summa) {
    if (manba == nullptr || maqsad == nullptr) return XATO_BOSH;
    if (manba == maqsad) return XATO_BIR_XIL;
    if (summa <= 0) return XATO_SUMMA;
    if (summa > *manba) return XATO_YETARLI_EMAS;
    *manba -= summa;
    *maqsad += summa;
    return MUVAFFAQIYAT;
}

int chegirma(int narx, int foiz, int* chegirmaSummasi, int* yakuniyNarx) {
    if (chegirmaSummasi == nullptr || yakuniyNarx == nullptr) return XATO_BOSH;
    if (narx <= 0 || narx > 20000000 || foiz < 0 || foiz > 100) return XATO_SUMMA;
    *chegirmaSummasi = narx * foiz / 100;
    *yakuniyNarx = narx - *chegirmaSummasi;
    return MUVAFFAQIYAT;
}

// Katta hisobning o'ziga ko'rsatkich qaytaradi; teng bo'lsa nullptr
int* kattaHisob(int* a, int* b) {
    if (a == nullptr || b == nullptr) return nullptr;
    if (*a > *b) return a;
    if (*b > *a) return b;
    return nullptr;
}

void hisobot(const int* asosiy, const int* zaxira, const int* jamiKirim, const int* jamiChiqim) {
    cout << "--- Hisobot ---" << endl;
    cout << "Asosiy hisob:  " << *asosiy << " so'm" << endl;
    cout << "Zaxira hisob:  " << *zaxira << " so'm" << endl;
    cout << "Jami kirim:    " << *jamiKirim << " so'm" << endl;
    cout << "Jami chiqim:   " << *jamiChiqim << " so'm" << endl;
    bool togri = (*asosiy + *zaxira) == (*jamiKirim - *jamiChiqim);
    cout << "Tekshiruv (asosiy + zaxira = kirim - chiqim): " << (togri ? "to'g'ri" : "XATO") << endl;
}
```

Muhim jihatlar:

1. `otkazma` da `manba == maqsad` tekshiruvi ikki **ko‘rsatkichni** solishtiradi (2.5-bo‘lim): agar ikkalasi bitta o‘zgaruvchiga ko‘rsatsa, o‘tkazma ma’nosiz.
2. `kattaHisob` natijasi bo‘sh bo‘lishi mumkin (`nullptr`): teng hisoblarda “katta” yo‘q. Shuning uchun chaqiruvchi natijani **tekshirishi shart** (3.4-bo‘lim).
3. `hisobot` parametrlari `const int*`: funksiya faqat o‘qiydi.

Mini-dastur bilan sinaymiz:

```cpp
int main() {
    int asosiy = 300000, zaxira = 50000;

    xabarChiqar(otkazma(&asosiy, &zaxira, 100000));
    cout << "asosiy = " << asosiy << ", zaxira = " << zaxira << endl;
    xabarChiqar(otkazma(&asosiy, &asosiy, 1000));

    int ch = 0, yakuniy = 0;
    if (chegirma(80000, 15, &ch, &yakuniy) == MUVAFFAQIYAT) {
        cout << "chegirma = " << ch << ", yakuniy = " << yakuniy << endl;
    }
    xabarChiqar(chegirma(80000, 120, &ch, &yakuniy));

    int* katta = kattaHisob(&asosiy, &zaxira);
    cout << "katta == &asosiy: " << boolalpha << (katta == &asosiy) << ", *katta = " << *katta << endl;
    zaxira = 200000;
    katta = kattaHisob(&asosiy, &zaxira);
    cout << "teng bo'lsa nullptr: " << (katta == nullptr) << endl;
    return 0;
}
```

Natija:

```text
Amal bajarildi.
asosiy = 200000, zaxira = 150000
Xato: manba va maqsad bir xil hisob.
chegirma = 12000, yakuniy = 68000
Xato: summa yoki foiz noto'g'ri.
katta == &asosiy: true, *katta = 200000
teng bo'lsa nullptr: true
```

### 6.4. Asosiy dastur va menyu

Funksiyalar tayyor. Endi ularni `main` da birlashtiramiz. `main` ning vazifasi: o‘zgaruvchilarni e’lon qilish, menyuni chiqarish, foydalanuvchi tanlovini o‘qish va mos funksiyani chaqirish.

```cpp
void menyu() {
    cout << endl;
    cout << "[1] Kirim  [2] Chiqim  [3] Zaxiraga o'tkazish  [4] Chegirma  [5] Katta hisob  [6] Hisobot  [0] Chiqish" << endl;
}

int main() {
    int asosiy = 0, zaxira = 0;
    int jamiKirim = 0, jamiChiqim = 0;
    const int LIMIT = 1000000;                  // bir martalik chiqim limiti

    int* const joriy = &asosiy;                 // joriy hisob doim asosiy hisob
    const int* const chiqimLimiti = &LIMIT;     // limit ham, manzil ham o'zgarmas

    while (true) {
        menyu();
        cout << "Tanlang: ";
        int tanlov = -1;
        if (!oqiButun(&tanlov)) {
            if (cin.eof()) break;
            cout << "Xato: butun son kiriting." << endl;
            continue;
        }
        if (tanlov == 0) break;

        switch (tanlov) {
            // ... har bir band alohida case da (to'liq kod 6.5-bo'limda)
        }
    }

    cout << "Dastur tugadi." << endl;
    return 0;
}
```

Bu yerda ko‘rsatkichlarga oid qarorlarni alohida tushuntiramiz:

1. `int* const joriy = &asosiy;` — **o‘zgarmas ko‘rsatkich** (4.3-bo‘lim). “Joriy hisob” doim asosiy hisob bo‘lishi kerak. Dasturning biror joyida tasodifan `joriy = &zaxira;` yozilsa, kompilyator xatoni darrov ko‘rsatadi. Ammo `*joriy` orqali balans o‘zgara oladi: kirim va chiqim aynan shunday ishlaydi.
2. `const int* const chiqimLimiti = &LIMIT;` — **o‘zgarmasga o‘zgarmas ko‘rsatkich** (4.4-bo‘lim). `LIMIT` ning o‘zi `const`, shuning uchun uning manzilini faqat `const int*` ko‘rinishida olish mumkin (4.6-bo‘lim). `chiqim` funksiyasi limitni `const int*` parametri orqali o‘qiydi, o‘zgartira olmaydi.
3. `int tanlov = -1;` — ko‘rsatkich emas, lekin o‘zgaruvchi ham boshlang‘ich qiymatsiz qolmaydi (3.6-bo‘lim qoidasi). `oqiButun(&tanlov)` shu o‘zgaruvchiga yozadi.
4. `while (true)` tsikli `break` bilan chiqiladi: “0” tanlanganda yoki kiritish oqimi tugaganda. Noto‘g‘ri kiritishda `continue` menyuga qaytaradi.

`switch` ichidagi har bir band quyidagi umumiy tuzilishga ega: kerakli ma’lumotni so‘rash, `oqiButun` bilan o‘qish, funksiyani chaqirish, natijani `xabarChiqar` bilan ko‘rsatish. Masalan, “Kirim” bandi:

```cpp
case 1: {
    int summa = 0;
    cout << "Kirim summasi: ";
    if (!oqiButun(&summa)) { cout << "Xato: butun son kiriting." << endl; break; }
    xabarChiqar(kirim(joriy, &jamiKirim, summa));
    break;
}
```

Bandni figurali qavs bilan o‘rash shart: `switch` ichida `case` da yangi o‘zgaruvchi (`summa`) e’lon qilinganda har bir band o‘z o‘rnida (blokda) bo‘lishi kerak. Chaqiruv `kirim(joriy, &jamiKirim, summa)`: `joriy` — allaqachon manzil (shuning uchun `&` yo‘q), `&jamiKirim` — oddiy o‘zgaruvchining manzili, `summa` — oddiy qiymat. Chaqiruvdagi har bir argument funksiya imzosidagi parametr turiga mos kelishini tekshiring (6.2-bo‘lim jadvali).

“Katta hisob” bandida `kattaHisob` qaytargan ko‘rsatkich tekshiriladi:

```cpp
case 5: {
    int* katta = kattaHisob(&asosiy, &zaxira);
    if (katta == nullptr) {
        cout << "Hisoblar teng." << endl;
    } else {
        cout << (katta == &asosiy ? "Asosiy" : "Zaxira")
             << " hisob kattaroq: " << *katta << " so'm" << endl;
    }
    break;
}
```

Bu yerda ko‘rsatkichlar solishtirilmoqda: `katta == &asosiy` — qaytarilgan manzil `asosiy` ning manzilimi? Shu orqali qaysi hisob katta ekanini bilamiz.

### 6.5. Loyihaning to‘liq kodi

Barcha qismlarni birlashtirib, to‘liq dasturni keltiramiz. Uni `hisob.cpp` fayliga saqlab, `g++ -std=c++17 -Wall -Wextra -o hisob hisob.cpp` buyrug‘i bilan kompilyatsiya qiling. Kompilyator hech qanday ogohlantirish bermasligi kerak.

```cpp
#include <iostream>
#include <limits>
using namespace std;

// Amal natijasi kodlari
const int MUVAFFAQIYAT = 0;
const int XATO_BOSH = 1;           // ko'rsatkich nullptr
const int XATO_SUMMA = 2;          // summa yoki foiz noto'g'ri
const int XATO_YETARLI_EMAS = 3;   // hisobda mablag' yetarli emas
const int XATO_LIMIT = 4;          // bir martalik limitdan oshdi
const int XATO_BIR_XIL = 5;        // manba va maqsad bitta hisob

void xabarChiqar(int kod) {
    switch (kod) {
        case MUVAFFAQIYAT:       cout << "Amal bajarildi." << endl; break;
        case XATO_BOSH:          cout << "Xato: ichki xato (bo'sh ko'rsatkich)." << endl; break;
        case XATO_SUMMA:         cout << "Xato: summa yoki foiz noto'g'ri." << endl; break;
        case XATO_YETARLI_EMAS:  cout << "Xato: hisobda mablag' yetarli emas." << endl; break;
        case XATO_LIMIT:         cout << "Xato: bir martalik limitdan oshib ketdi." << endl; break;
        case XATO_BIR_XIL:       cout << "Xato: manba va maqsad bir xil hisob." << endl; break;
        default:                 cout << "Noma'lum xato." << endl; break;
    }
}

// Kiritish: butun son o'qiydi; natijani *son ga yozadi
bool oqiButun(int* son) {
    if (son == nullptr) {
        return false;
    }
    if (cin >> *son) {
        return true;
    }
    if (cin.eof()) {
        return false;
    }
    cin.clear();
    cin.ignore(numeric_limits<streamsize>::max(), '\n');
    return false;
}

int kirim(int* hisob, int* jamiKirim, int summa) {
    if (hisob == nullptr || jamiKirim == nullptr) return XATO_BOSH;
    if (summa <= 0) return XATO_SUMMA;
    *hisob += summa;
    *jamiKirim += summa;
    return MUVAFFAQIYAT;
}

int chiqim(int* hisob, int* jamiChiqim, int summa, const int* limit) {
    if (hisob == nullptr || jamiChiqim == nullptr || limit == nullptr) return XATO_BOSH;
    if (summa <= 0) return XATO_SUMMA;
    if (summa > *hisob) return XATO_YETARLI_EMAS;
    if (summa > *limit) return XATO_LIMIT;
    *hisob -= summa;
    *jamiChiqim += summa;
    return MUVAFFAQIYAT;
}

int otkazma(int* manba, int* maqsad, int summa) {
    if (manba == nullptr || maqsad == nullptr) return XATO_BOSH;
    if (manba == maqsad) return XATO_BIR_XIL;
    if (summa <= 0) return XATO_SUMMA;
    if (summa > *manba) return XATO_YETARLI_EMAS;
    *manba -= summa;
    *maqsad += summa;
    return MUVAFFAQIYAT;
}

int chegirma(int narx, int foiz, int* chegirmaSummasi, int* yakuniyNarx) {
    if (chegirmaSummasi == nullptr || yakuniyNarx == nullptr) return XATO_BOSH;
    if (narx <= 0 || narx > 20000000 || foiz < 0 || foiz > 100) return XATO_SUMMA;
    *chegirmaSummasi = narx * foiz / 100;
    *yakuniyNarx = narx - *chegirmaSummasi;
    return MUVAFFAQIYAT;
}

// Katta hisobning o'ziga ko'rsatkich qaytaradi; teng bo'lsa nullptr
int* kattaHisob(int* a, int* b) {
    if (a == nullptr || b == nullptr) return nullptr;
    if (*a > *b) return a;
    if (*b > *a) return b;
    return nullptr;
}

void hisobot(const int* asosiy, const int* zaxira, const int* jamiKirim, const int* jamiChiqim) {
    cout << "--- Hisobot ---" << endl;
    cout << "Asosiy hisob:  " << *asosiy << " so'm" << endl;
    cout << "Zaxira hisob:  " << *zaxira << " so'm" << endl;
    cout << "Jami kirim:    " << *jamiKirim << " so'm" << endl;
    cout << "Jami chiqim:   " << *jamiChiqim << " so'm" << endl;
    bool togri = (*asosiy + *zaxira) == (*jamiKirim - *jamiChiqim);
    cout << "Tekshiruv (asosiy + zaxira = kirim - chiqim): " << (togri ? "to'g'ri" : "XATO") << endl;
}

void menyu() {
    cout << endl;
    cout << "[1] Kirim  [2] Chiqim  [3] Zaxiraga o'tkazish  [4] Chegirma  [5] Katta hisob  [6] Hisobot  [0] Chiqish" << endl;
}

int main() {
    int asosiy = 0, zaxira = 0;
    int jamiKirim = 0, jamiChiqim = 0;
    const int LIMIT = 1000000;                  // bir martalik chiqim limiti

    int* const joriy = &asosiy;                 // joriy hisob doim asosiy hisob
    const int* const chiqimLimiti = &LIMIT;     // limit ham, manzil ham o'zgarmas

    while (true) {
        menyu();
        cout << "Tanlang: ";
        int tanlov = -1;
        if (!oqiButun(&tanlov)) {
            if (cin.eof()) break;
            cout << "Xato: butun son kiriting." << endl;
            continue;
        }
        if (tanlov == 0) break;

        switch (tanlov) {
            case 1: {
                int summa = 0;
                cout << "Kirim summasi: ";
                if (!oqiButun(&summa)) { cout << "Xato: butun son kiriting." << endl; break; }
                xabarChiqar(kirim(joriy, &jamiKirim, summa));
                break;
            }
            case 2: {
                int summa = 0;
                cout << "Chiqim summasi: ";
                if (!oqiButun(&summa)) { cout << "Xato: butun son kiriting." << endl; break; }
                xabarChiqar(chiqim(joriy, &jamiChiqim, summa, chiqimLimiti));
                break;
            }
            case 3: {
                int summa = 0;
                cout << "Zaxiraga o'tkaziladigan summa: ";
                if (!oqiButun(&summa)) { cout << "Xato: butun son kiriting." << endl; break; }
                xabarChiqar(otkazma(&asosiy, &zaxira, summa));
                break;
            }
            case 4: {
                int narx = 0, foiz = 0, chegirmaSumma = 0, yakuniy = 0;
                cout << "Narx: ";
                if (!oqiButun(&narx)) { cout << "Xato: butun son kiriting." << endl; break; }
                cout << "Chegirma foizi: ";
                if (!oqiButun(&foiz)) { cout << "Xato: butun son kiriting." << endl; break; }
                int kod = chegirma(narx, foiz, &chegirmaSumma, &yakuniy);
                if (kod == MUVAFFAQIYAT) {
                    cout << "Chegirma: " << chegirmaSumma << " so'm, yakuniy narx: " << yakuniy << " so'm" << endl;
                } else {
                    xabarChiqar(kod);
                }
                break;
            }
            case 5: {
                int* katta = kattaHisob(&asosiy, &zaxira);
                if (katta == nullptr) {
                    cout << "Hisoblar teng." << endl;
                } else {
                    cout << (katta == &asosiy ? "Asosiy" : "Zaxira")
                         << " hisob kattaroq: " << *katta << " so'm" << endl;
                }
                break;
            }
            case 6:
                hisobot(&asosiy, &zaxira, &jamiKirim, &jamiChiqim);
                break;
            default:
                cout << "Xato: bunday band yo'q." << endl;
                break;
        }
    }

    cout << "Dastur tugadi." << endl;
    return 0;
}
```

### 6.6. Dasturni sinash va natijalar

Dasturni ikki xil sinaymiz: odatiy ishlash va xato holatlar. Quyidagi ikkala sessiya haqiqiy terminal seansidan olingan (foydalanuvchi kiritgan qiymatlar “Tanlang:” va boshqa so‘rovlardan keyin ko‘rinadi).

**1-sessiya: odatiy ishlash**

Rejalashtirilgan amallar: 500 000 va 200 000 kirim; 150 000 chiqim; 100 000 ni zaxiraga o‘tkazish; 80 000 narxga 15% chegirma; katta hisobni aniqlash; hisobot.

```text
[1] Kirim  [2] Chiqim  [3] Zaxiraga o'tkazish  [4] Chegirma  [5] Katta hisob  [6] Hisobot  [0] Chiqish
Tanlang: 1
Kirim summasi: 500000
Amal bajarildi.

[1] Kirim  [2] Chiqim  [3] Zaxiraga o'tkazish  [4] Chegirma  [5] Katta hisob  [6] Hisobot  [0] Chiqish
Tanlang: 1
Kirim summasi: 200000
Amal bajarildi.

[1] Kirim  [2] Chiqim  [3] Zaxiraga o'tkazish  [4] Chegirma  [5] Katta hisob  [6] Hisobot  [0] Chiqish
Tanlang: 2
Chiqim summasi: 150000
Amal bajarildi.

[1] Kirim  [2] Chiqim  [3] Zaxiraga o'tkazish  [4] Chegirma  [5] Katta hisob  [6] Hisobot  [0] Chiqish
Tanlang: 3
Zaxiraga o'tkaziladigan summa: 100000
Amal bajarildi.

[1] Kirim  [2] Chiqim  [3] Zaxiraga o'tkazish  [4] Chegirma  [5] Katta hisob  [6] Hisobot  [0] Chiqish
Tanlang: 4
Narx: 80000
Chegirma foizi: 15
Chegirma: 12000 so'm, yakuniy narx: 68000 so'm

[1] Kirim  [2] Chiqim  [3] Zaxiraga o'tkazish  [4] Chegirma  [5] Katta hisob  [6] Hisobot  [0] Chiqish
Tanlang: 5
Asosiy hisob kattaroq: 450000 so'm

[1] Kirim  [2] Chiqim  [3] Zaxiraga o'tkazish  [4] Chegirma  [5] Katta hisob  [6] Hisobot  [0] Chiqish
Tanlang: 6
--- Hisobot ---
Asosiy hisob:  450000 so'm
Zaxira hisob:  100000 so'm
Jami kirim:    700000 so'm
Jami chiqim:   150000 so'm
Tekshiruv (asosiy + zaxira = kirim - chiqim): to'g'ri

[1] Kirim  [2] Chiqim  [3] Zaxiraga o'tkazish  [4] Chegirma  [5] Katta hisob  [6] Hisobot  [0] Chiqish
Tanlang: 0
Dastur tugadi.
```

Natijani qo‘lda tekshiramiz:

- Asosiy hisob: $500000 + 200000 - 150000 - 100000 = 450000$.
- Zaxira hisob: $100000$ (o‘tkazma).
- Jami kirim: $500000 + 200000 = 700000$; jami chiqim: $150000$ (o‘tkazma chiqim hisoblanmaydi).
- Invariant: $450000 + 100000 = 550000 = 700000 - 150000$. Tenglik bajarilgan.
- Chegirma: $\lfloor 80000 \cdot 15 / 100 \rfloor = 12000$, yakuniy narx $80000 - 12000 = 68000$.

**2-sessiya: xato holatlar**

Quyida menyu qatorlari qisqartirish uchun olib tashlangan, qolgan chiqish o‘zgarishsiz. Kiritishlar: noto‘g‘ri tanlov (`abc`, `9`), 3 000 000 kirim, limitdan oshgan chiqim, hisobdagi mablag‘dan oshgan chiqim, manfiy summa, harf kiritilgan kirim, mablag‘dan oshgan o‘tkazma, juda katta narx, noto‘g‘ri foiz, hisobot.

```text
Tanlang: abc
Xato: butun son kiriting.
Tanlang: 9
Xato: bunday band yo'q.
Tanlang: 1
Kirim summasi: 3000000
Amal bajarildi.
Tanlang: 2
Chiqim summasi: 1500000
Xato: bir martalik limitdan oshib ketdi.
Tanlang: 2
Chiqim summasi: 5000000
Xato: hisobda mablag' yetarli emas.
Tanlang: 2
Chiqim summasi: -5
Xato: summa yoki foiz noto'g'ri.
Tanlang: 1
Kirim summasi: xyz
Xato: butun son kiriting.
Tanlang: 3
Zaxiraga o'tkaziladigan summa: 4000000
Xato: hisobda mablag' yetarli emas.
Tanlang: 4
Narx: 30000000
Chegirma foizi: 10
Xato: summa yoki foiz noto'g'ri.
Tanlang: 4
Narx: 50000
Chegirma foizi: 120
Xato: summa yoki foiz noto'g'ri.
Tanlang: 6
--- Hisobot ---
Asosiy hisob:  3000000 so'm
Zaxira hisob:  0 so'm
Jami kirim:    3000000 so'm
Jami chiqim:   0 so'm
Tekshiruv (asosiy + zaxira = kirim - chiqim): to'g'ri
Tanlang: 0
Dastur tugadi.
```

Natijalar jadvali:

| Kiritilgan                              | Kutilgan                                | Haqiqiy natija                                          |
| --------------------------------------- | --------------------------------------- | ------------------------------------------------------- |
| Tanlov `abc`                            | Dastur to‘xtamaydi, xabar beradi        | “butun son kiriting”, menyuga qaytdi                    |
| Tanlov `9`                              | “Bunday band yo‘q”                      | To‘g‘ri                                                 |
| 3 000 000 kirim, so‘ng 1 500 000 chiqim | Limit (1 000 000) dan oshdi             | “bir martalik limitdan oshib ketdi”                     |
| 5 000 000 chiqim (balans 3 000 000)     | Mablag‘ yetarli emas                    | To‘g‘ri; limit tekshiruvidan oldin mablag‘ tekshiriladi |
| Chiqim `-5`                             | Summa noto‘g‘ri                         | To‘g‘ri                                                 |
| Kirimda `xyz`                           | Dastur to‘xtamaydi                      | “butun son kiriting”                                    |
| 4 000 000 o‘tkazma                      | Mablag‘ yetarli emas                    | To‘g‘ri                                                 |
| Narx 30 000 000                         | Cheklovdan oshdi                        | “summa yoki foiz noto‘g‘ri”                             |
| Foiz 120                                | Foiz noto‘g‘ri                          | To‘g‘ri                                                 |
| Barcha xato amallardan keyin hisobot    | Hisoblar o‘zgarmagan, invariant to‘g‘ri | Asosiy 3 000 000, “to‘g‘ri”                             |

Barcha xato amallardan keyin hisoblar o‘zgarmay qoldi: bu himoya shartlari o‘zgarishlardan oldin bajarilishini ko‘rsatadi.

Qo‘shimcha tekshiruv: agar kiritish oqimi tugasa (masalan, dasturga kiritish fayldan yo‘naltirilsa va fayl tugasa), dastur cheksiz aylanmaydi, balki tugaydi. Bunga `oqiButun` dagi `cin.eof()` tekshiruvi sabab bo‘ladi.

### 6.7. Xatolarni qasddan chaqirib ko‘rish va ularni topish

Ko‘rsatkichlar bilan bog‘liq xatolarni tushunishning eng yaxshi usuli — ularni qasddan yaratib, kompilyator va dastur qanday javob berishini ko‘rish. Loyihaning funksiyalariga ozgina o‘zgartirish kiritib, quyidagi tajribalarni o‘tkazdik. Har bir tajriba uchun natija haqiqiy ishga tushirishdan olingan.

| № | O‘zgartirish                                                               | Natija                                                         | Qaysi bob |
| - | -------------------------------------------------------------------------- | -------------------------------------------------------------- | --------- |
| 1 | `kirim(nullptr, &jami, 100)` chaqiruvi (tekshiruv bor)                     | Dastur to‘xtamadi: `kod = 1`, “ichki xato (bo‘sh ko‘rsatkich)” | 3, 5.7    |
| 2 | Xuddi shu chaqiruv, lekin `kirim` dan `nullptr` tekshiruvi olib tashlangan | `Segmentation fault`                                           | 3.6       |
| 3 | `kirim(asosiy, &jamiKirim, 100)` (`&` yozilmagan)                          | Kompilyatsiya xatosi                                           | 5.11      |
| 4 | `hisobot` ichida `*asosiy = 0;`                                            | Kompilyatsiya xatosi                                           | 4.3, 5.6  |
| 5 | `joriy = &zaxira;` (`joriy` — `int* const`)                                | Kompilyatsiya xatosi                                           | 4.4       |
| 6 | `*chiqimLimiti = 5;` (`const int* const`)                                  | Kompilyatsiya xatosi                                           | 4.5       |
| 7 | `kattaHisob` lokal o‘zgaruvchi manzilini qaytaradi                         | Ogohlantirish va `Segmentation fault`                          | 5.10      |
| 8 | `chegirma` dan narx chegarasi (20 000 000) tekshiruvi olib tashlangan      | Xatosiz kompilyatsiya, noto‘g‘ri natija                        | 6.1       |

**Tajribalar tafsiloti**

**1-tajriba.** Tekshiruv ishlaydi:

```text
kod = 1
Xato: ichki xato (bo'sh ko'rsatkich).
```

**2-tajriba.** Tekshiruv olib tashlansa, `*hisob += summa` bo‘sh ko‘rsatkichga murojaat qiladi va dastur to‘xtaydi:

```text
Segmentation fault
```

**3–6-tajribalar.** Kompilyatsiya xabarlari:

```text
error: invalid conversion from 'int' to 'int*' [-fpermissive]
error: assignment of read-only location '* asosiy'
error: assignment of read-only variable 'joriy'
error: assignment of read-only location '*(const int*)chiqimLimiti'
```

Bu xatolar dastur ishga tushguncha ushlandi. Aynan `const` ning foydasi shu.

**7-tajriba.** `kattaHisob` quyidagicha o‘zgartirildi:

```cpp
int* kattaHisob(int* a, int* b) {
    if (a == nullptr || b == nullptr) return nullptr;
    int eng = (*a > *b) ? *a : *b;
    return &eng;                    // XATO: lokal o'zgaruvchi manzili
}
```

```text
warning: address of local variable 'eng' returned [-Wreturn-local-addr]
Segmentation fault
```

Asl variantda esa `a` yoki `b` qaytariladi: bular `main` ning o‘zgaruvchilari, funksiya tugagach ham mavjud. Ikkala variant orasidagi farq 5.9-bo‘limdagi qoidani aniq ko‘rsatadi.

**8-tajriba.** `chegirma` dan `narx > 20000000` sharti olib tashlandi, so‘ng narx 30 000 000, foiz 100 bilan chaqirildi:

```text
kod = 0, chegirma = -12949672, yakuniy = 42949672
```

Kompilyator ham, dastur ham xabar bermadi, lekin natija noto‘g‘ri: ko‘paytma $30\,000\,000 \cdot 100 = 3\,000\,000\,000$ `int` ning chegarasi $2\,147\,483\,647$ dan oshib ketdi (butun sonning to‘lib ketishi). To‘g‘ri chegirma 30 000 000, yakuniy narx 0 bo‘lishi kerak edi. Bu xato ko‘rsatkichlarga bog‘liq emas, lekin muhim saboq beradi: kiritilayotgan qiymatlarni funksiya boshida tekshirish nafaqat `nullptr` uchun, balki qiymatlar diapazoni uchun ham kerak. C++ da butun sonlarning to‘lib ketishi (belgili `int` uchun) standart bo‘yicha aniqlanmagan xatti-harakat bo‘lgani sababli, bu natija ham har doim bir xil bo‘lishi kafolatlanmaydi.

### 6.8. Loyihani takomillashtirish yo‘nalishlari

Loyiha ataylab kichik va faqat shu mavzu doirasida yozilgan. Uni kengaytirish mumkin bo‘lgan yo‘nalishlar (bular keyingi mavzularning mazmuni):

| Yo‘nalish                                    | Hozirgi cheklov                                           | Qaysi mavzu yordam beradi                        |
| -------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------ |
| Ko‘p hisoblar                                | Faqat ikkita hisob, ularning har biri alohida o‘zgaruvchi | Massivlar va ko‘rsatkich arifmetikasi (11-mavzu) |
| Hisob ma’lumotlarini bitta tuzilmada saqlash | Hisob, kirim va chiqim alohida o‘zgaruvchilar             | Strukturalar (`struct`)                          |
| Amallar tarixi                               | Dastur yopilganda hamma narsa yo‘qoladi                   | Dinamik xotira (11-mavzu), fayllar bilan ishlash |
| Matnli nomlar                                | Hisoblar faqat “asosiy” va “zaxira”                       | Satrlar (`string`)                               |
| Katta summalar                               | `int` chegarasi 2 milliarddan biroz yuqori                | Katta butun son turlari (`long long`)            |
| Kiritish xatolari                            | Faqat butun son o‘qiladi                                  | Kengroq kiritishni tekshirish                    |

Bu yo‘nalishlar ushbu qo‘llanma doirasidan tashqarida va faqat qayerga borishni ko‘rsatish uchun keltirildi.

### 6.9. Mustaqil kompleks topshiriqlar

**1-topshiriq. “Zaxiradan asosiyga qaytarish” bandi**

Menyuga “Zaxiradan asosiyga qaytarish” bandini qo‘shing. Mavjud `otkazma` funksiyasidan foydalaning (manba — zaxira, maqsad — asosiy). Sinov: asosiy 450 000, zaxira 100 000 bo‘lganda 30 000 qaytarilsa, natija asosiy 480 000, zaxira 70 000 bo‘lishi kerak.

**2-topshiriq. Kichik hisobni aniqlash**

`kattaHisob` ga o‘xshash `kichikHisob` funksiyasini yozing: kichik hisobga ko‘rsatkich qaytarsin, teng bo‘lsa `nullptr` qaytarsin. Menyuga “Kichik hisob” bandi qo‘shing. Teng hisoblarda “Hisoblar teng” deb chiqsin.

**3-topshiriq. O‘tkazmaga komissiya qo‘shish**

`otkazma` funksiyasiga 1% komissiya qo‘shing: komissiya `summa / 100` (butun bo‘lish) ga teng, manbadan `summa + komissiya` yechiladi, maqsadga `summa` qo‘shiladi. Komissiya summasini **chiquvchi parametr** (`int* komissiya`) orqali qaytaring va menyuda ko‘rsating. Kutilayotgan natija: 100 000 o‘tkazmada komissiya 1 000, manbadan 101 000 yechiladi. Mablag‘ yetarliligi tekshiruvini `summa + komissiya` ga nisbatan o‘tkazing.

**4-topshiriq.** **`chiqim`** **funksiyasini sinash**

`chiqim` funksiyasi uchun sinov dasturi yozing. Boshlang‘ich balans 500 000, limit 1 000 000. Quyidagi chaqiruvlarni ketma-ket bajaring va har biridan keyin natija kodini va balansni chiqaring: `0` (kutilgan: `XATO_SUMMA`), `600000` (`XATO_YETARLI_EMAS`), `500000` (`MUVAFFAQIYAT`, balans 0), `1` (`XATO_YETARLI_EMAS`, balans 0).

**5-topshiriq. Xatolarni topish va tuzatish**

Quyidagi kodda uchta xato bor. Ularni toping, ularning turini (kompilyatsiya xatosi, mantiqiy xato, xavfli xatti-harakat) ayting va to‘g‘rilang:

```cpp
int* eng(int a, int b) {
    int katta = (a > b) ? a : b;
    return &katta;
}

int kirim(int* hisob, int summa) {
    if (hisob = nullptr) return 1;
    *hisob += summa;
    return 0;
}

int main() {
    int balans = 100;
    kirim(balans, 50);
}
```

**6-topshiriq. “Ball yordamchisi” mini-loyihasi**

“Ball yordamchisi” dasturini yozing. Uchta talabaning ballari uchta `int` o‘zgaruvchida saqlanadi. Funksiyalar:

- `bool ballKirit(int* ball, int qiymat)` — ball 0 dan 100 gacha bo‘lsa yozadi va `true` qaytaradi, aks holda `false` (`nullptr` tekshiruvi bilan);
- `int* engYuqori(int* a, int* b, int* c)` — eng yuqori ballga ko‘rsatkich qaytaradi (teng bo‘lsa birinchisini);
- `void ortacha(const int* a, const int* b, const int* c, double* natija)` — o‘rtachani chiquvchi parametrga yozadi.

Sinov: 70, 90, 80 ballar uchun eng yuqori ball 90, o‘rtacha 80. Noto‘g‘ri ball (masalan, 120) kiritilganda `false` qaytishi va qiymat o‘zgarmasligi kerak.

### 6.10. Yakuniy nazorat savollari

1. Loyihadagi qaysi funksiyalar parametrni qiymat bo‘yicha, qaysilari ko‘rsatkich orqali, qaysilari `const` ko‘rsatkich orqali oladi? Nima uchun?
2. `int* const joriy = &asosiy;` va `const int* const chiqimLimiti = &LIMIT;` deklaratsiyalarini o‘ngdan chapga o‘qib bering. Nima uchun aynan shu ko‘rinishlar tanlangan?
3. `kattaHisob` funksiyasi lokal o‘zgaruvchi manzilini qaytarmasa ham nima uchun xavfsiz? U qachon `nullptr` qaytaradi va chaqiruvchi buni qanday hisobga oladi?
4. Nima uchun funksiyalarda tekshiruvlar o‘zgartirishlardan **oldin** bajariladi? Agar tartib teskari bo‘lsa, qanday muammo yuzaga kelishi mumkin?
5. `chiqim` funksiyasida mablag‘ tekshiruvi limit tekshiruvidan oldin turibdi. Tartib o‘zgarsa, 5 000 000 chiqimga qanday xabar chiqadi?
6. 8-tajribada nima uchun natija noto‘g‘ri chiqdi va uni qanday oldini olish mumkin?

### Bob bo‘yicha xulosa

Kompleks loyihada ko‘rsatkichlar bilan ishlashning barcha asosiy qoidalari bir joyga keltirildi. O‘zgaradigan yoki natija yoziladigan ma’lumotlar funksiyalarga ko‘rsatkich (`int*`) bilan uzatildi, faqat o‘qiladigan ma’lumotlar `const int*` bilan (`hisobot`, `chiqim` ning `limit` parametri), kichik qiymatlar esa oddiy qiymat sifatida (`summa`, `foiz`). Har bir funksiya boshida ko‘rsatkichlar `nullptr` ga tekshirildi va noto‘g‘ri holatlarda amal bajarilmasdan natija kodi qaytarildi, shuning uchun xato kiritishlar dasturni to‘xtata olmadi va hisoblar buzilmadi.

`main` da `int* const` va `const int* const` ko‘rsatkichlari tasodifiy o‘zgartirishdan himoya qildi. `kattaHisob` funksiyasi chaqiruvchining o‘z o‘zgaruvchisiga ko‘rsatkich qaytarib, `nullptr` orqali “natija yo‘q” holatini ham bildirdi. Qasddan yaratilgan xatolar (bo‘sh ko‘rsatkich, `&` ning unutilishi, `const` ni buzish, lokal manzilni qaytarish, qiymatlar chegarasi) har birining qanday ko‘rinishini ko‘rsatdi: ba’zilari kompilyatsiya bosqichida, ba’zilari dastur ishga tushganda, ba’zilari esa umuman bilinmasdan yuzaga keladi. Shuning uchun ko‘rsatkichlarni to‘g‘ri e’lon qilish, tekshirish va `const` dan o‘rinli foydalanish — xavfsiz dasturlashning asosi. Keyingi mavzuda (11-mavzu) ko‘rsatkichlar massivlar va dinamik xotira bilan birga o‘rganiladi.
