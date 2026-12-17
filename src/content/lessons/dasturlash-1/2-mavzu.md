---
title: "Ma’lumot turlari, o‘zgaruvchilar, arifmetik operatorlar, konversiyalar"
course: "dasturlash-1"
kind: "mavzu"
number: 2
slug: "2-mavzu"
notionId: "26cbf1d8-d31f-80a4-ac07-ceb121584497"
updated: "2026-12-16T12:35:00.000Z"
---

#### Ma'ruza (80 daqiqa)

| Vaqt  | Bo'lim                | Asosiy g'oya                                                            |
| ----- | --------------------- | ----------------------------------------------------------------------- |
| 0–15  | Tur nima uchun kerak  | Xotiradagi baytlarni **qanday talqin qilish** ko'rsatmasi               |
| 15–30 | To'rtta asosiy tur    | `sizeof`, chegaralar, tanlash mezoni                                    |
| 30–45 | O'zgaruvchilar        | E'lon, initsializatsiya, `const`, initsializatsiyalanmagan qiymat xavfi |
| 45–65 | Arifmetik operatorlar | `/` va `%`, ustuvorlik, `++`/`--`                                       |
| 65–80 | Konversiyalar         | Yashirin konversiya, ma'lumot yo'qolishi, `static_cast`                 |

## Ma'lumot turi nima uchun kerak?

Kursning boshlang'ich bosqichida to'rtta asosiy tur bilan ishlaymiz:

| Tur      | Vazifasi        | Namuna                          |
| -------- | --------------- | ------------------------------- |
| `int`    | Butun sonlar    | `int talabalar = 25;`           |
| `double` | Kasrli sonlar   | `double vazn = 62.5;`           |
| `char`   | Bitta belgi     | `char baho = 'A';`              |
| `bool`   | Mantiqiy qiymat | `bool imtihonTopshirdi = true;` |

Dasturlashni endi boshlagan har bir talaba quyidagi qoidaga duch keladi: C++ da har bir o'zgaruvchi uchun uning **turi** ko'rsatilishi shart.

```cpp
int yosh = 20;
double narx = 12.5;
```

Bu talab dastlab ortiqcha formallik bo'lib tuyuladi. Nima uchun shunchaki `yosh = 20` deb yozib bo'lmaydi? Axir 20 soni butun son ekani ko'rinib turibdi — kompilyator buni o'zi aniqlay olmasmidi?

Savol o'rinli va uning javobi tilning tasodifiy shartida emas, balki **kompyuter xotirasining tuzilishida** yotadi. Ushbu bo'limda biz ma'lumot turi tushunchasini rasmiy ta'rifdan emas, aynan shu jismoniy asosdan kelib chiqib ko’rib chiqamiz.

---

### Xotira qanday tashkil etilgan

**1. Bit va bayt.** Kompyuter xotirasi — juda ko'p sonli elementar hujayralar to'plami. Har bir hujayra ikki holatdan birida bo'lishi mumkin: kuchlanish bor yoki yo'q. Shartli ravishda bu holatlar **0** va **1** raqamlari bilan belgilanadi.

Bunday bitta hujayra **bit** deb ataladi (ing. _binary digit_ — ikkilik raqam). Bit — axborotning eng kichik birligi. Bitta bit yordamida faqat ikkita turli holatni ajratish mumkin: masalan, "ha" va "yo'q".

Bittagina bit amaliy foydalanish uchun juda kam. Shu sababli bitlar guruhlarga birlashtiriladi. Sakkizta bitdan iborat guruh **bayt** deb nomlanadi.

Sakkiz bit yordamida nechta turli holatni ifodalash mumkin? Har bir bit ikki qiymat qabul qilgani uchun:

$$
2^8=256
$$

Ya'ni bitta bayt 256 ta turli kombinatsiyani saqlay oladi. Masalan, `00000000`, `00000001`, `10110101` va hokazo.

**2. Manzillash.** Xotiradagi har bir baytning o'ziga xos tartib raqami — **manzili** mavjud. Xotirani uzun ko'p qavatli javonga qiyoslash mumkin: har bir katakning raqami bor va protsessor ma'lumotni aynan shu raqam orqali topadi.

```cpp
Manzil:    1000      1001      1002      1003      1004
         ┌────────┬─────────┬─────────┬─────────┬─────────┐
Bayt:    │01000001│ 00000000│ 00010100│ 11111111│ 01100010│
         └────────┴─────────┴─────────┴─────────┴─────────┘
```

> Muhim jihat: **bayt — xotiraning eng kichik manzillanadigan birligi.** Protsessor alohida bitga bevosita murojaat qila olmaydi; u har doim kamida bitta baytni o'qiydi.

Aynan shu sababli `bool` turi, garchi unga bitta bit yetarli bo'lsa-da, amalda butun bir bayt egallaydi. Bu — xotiraning isrofi emas, apparat darajasidagi cheklovning natijasi.

**3. Asosiy muammo: bitlar o'z-o'zidan ma'nosiz.** Endi asosiy savolga kelamiz. Faraz qilaylik, 1000-manzildagi baytda quyidagi bitlar turibdi:

`01000001`

**Savol:** bu nima?

Javob berishga urinib ko'ramiz. Ushbu kombinatsiyani ikkilik sanoq sistemasidagi son sifatida o'qisak:

$$
0⋅2^7+1⋅2^6+0⋅2^5+0⋅2^4+0⋅2^3+0⋅2^2+0⋅2^1+1⋅2^0=64+1=65
$$

Demak, bu **65 soni**. Ammo xuddi shu kombinatsiyani belgi kodi sifatida talqin qilsak, ASCII jadvaliga ko'ra u **`'A'`** **harfini** bildiradi.

Agar uni mantiqiy qiymat sifatida ko'rsak — noldan farqli, ya'ni **rost** (`true`).

Agar u to'rt baytli sonning bir qismi bo'lsa — umuman boshqa, ancha katta sonning bo'lagi.

Xulosa. **Xotiradagi bitlarning o'zi hech qanday ma'noga ega emas.** Bir xil bitlar kombinatsiyasi turli sharoitda butunlay turli narsalarni anglatishi mumkin

| Bitlar     | Talqin usuli    | Natija |
| ---------- | --------------- | ------ |
| `01000001` | Butun son       | 65     |
| `01000001` | Belgi kodi      | `'A'`  |
| `01000001` | Mantiqiy qiymat | rost   |

Demak, ma'lumotni saqlashning o'zi yetarli emas — uni **qanday o'qish kerakligi** ham belgilanihshi shart.

---

### Ma'lumot turining ta'rifi

**Ma'lumot turi** (ing. _data type_) — qiymatlarning mumkin bo'lgan to'plamini, ularning xotirada tasvirlanish usulini va ular ustida bajarilishi mumkin bo'lgan amallar majmuasini belgilovchi tushuncha.

Amaliy nuqtai nazardan tur kompilyatorga uchta savolga javob beradi:

1. **Qancha bayt ajratilsin?**
2. **Ajratilgan baytlar qanday talqin qilinsin?**
3. **Bu qiymat ustida qanday amallar ruxsat etilgan?**

**1. Turning birinchi vazifasi: xotira hajmini belgilash.** Turli turlar turli hajmdagi xotira talab qiladi. Buni `sizeof` operatori yordamida bevosita tekshirish mumkin:

```cpp
#include <iostream>

int main() {
    std::cout << "char:   " << sizeof(char)   << " bayt\n";
    std::cout << "bool:   " << sizeof(bool)   << " bayt\n";
    std::cout << "int:    " << sizeof(int)    << " bayt\n";
    std::cout << "double: " << sizeof(double) << " bayt\n";
    return 0;
}
```

**Natija:** 

```cpp
char:   1 bayt
bool:   1 bayt
int:    4 bayt
double: 8 bayt
```

**Hajm nimani belgilaydi?** Ajratilgan baytlar soni saqlanishi mumkin bo'lgan **qiymatlar diapazonini** aniqlaydi.

Bitta bayt (8 bit) 256 ta holatni ifodalaydi. To'rt bayt (32 bit) esa:

$$
2^{32}=4 294 967 296
$$

ta holatni ifodalaydi. Ishorali `int`turida bu diapazon musbat va manfiy qiymatlar orasida taqsimlanadi, natijada taxminan −2147483648 dan +2147483647 gacha bo'lgan sonlar saqlanadi.

Bundan muhim amaliy xulosa kelib chiqadi: **turning imkoniyati cheksiz emas.** Diapazondan chiqqan qiymat saqlanmaydi va kutilmagan natijaga olib keladi:

```cpp
int katta = 2147483647;   // int uchun eng katta qiymat
katta = katta + 1;
std::cout << katta;       // -2147483648
```

Dastur xato bermaydi, kompilyator ogohlantirmasligi ham mumkin, ammo natija butunlay noto'g'ri. Bu hodisa **to'lib ketish** (ing. _overflow_) deb ataladi.

**2. Turning ikkinchi vazifasi: talqin usulini belgilash.** Bu — eng muhim vazifa. Turlar nafaqat hajmi, balki **kodlash usuli** bilan ham farq qiladi.

```cpp
#include <iostream>

int main() {
    char belgi = 'A';

    std::cout << belgi << "\n";                     // A
    std::cout << static_cast<int>(belgi) << "\n";   // 65

    return 0;
}
```

Diqqat qiling: **xotiradagi bitlar o'zgarmadi.** Ikkala satrda ham aynan bir xil bayt o'qildi. Faqat uni talqin qilish usuli o'zgardi — birinchi holatda belgi sifatida, ikkinchisida son sifatida.

**Butun va kasrli sonlarning tubdan farqi.** Ko'pchilik boshlovchilar `int` va `double` ni "biri kasrsiz, ikkinchisi kasrli son" deb tasavvur qiladi. Bu tasavvur yetarli emas: ular xotirada **butunlay boshqacha usulda** kodlanadi. **Butun son** to'g'ridan-to'g'ri ikkilik sanoq sistemasida yoziladi:

`13  =  00000000 00000000 00000000 00001101`

**Kasrli son** esa uch qismga bo'linadi: ishora, tartib (daraja) va mantissa. Bu usul ilmiy yozuvga o'xshaydi:

$$
13.75=1.71875×2^3
$$

Xotirada shu uch komponent alohida saqlanadi. Bunday tasvirlash **suzuvchi nuqtali son** deb ataladi va IEEE 754 xalqaro standarti bilan tartibga solinadi.

Ushbu farqning ikkita muhim oqibati bor:

**Birinchi oqibat.** `int` va `double` ning bitlari mos kelmaydi. Bir turdan boshqasiga o'tish oddiy nusxalash emas, balki **qayta hisoblash** amalidir. Aynan shu sababli konversiya vaqt talab qiladi va ba'zan ma'lumot yo'qolishiga olib keladi.

**Ikkinchi oqibat.** Kasrli sonlar aniq emas. Ikkilik sanoqda `0.1` sonini aniq ifodalab bo'lmaydi — xuddi o'nlik sanoqda 1/3 ni aniq yozib bo'lmaganidek (0.333...). Shu sababli:

```cpp
std::cout << (0.1 + 0.2 == 0.3);    // 0, ya'ni yolg'on
```

**3. Turning uchinchi vazifasi: ruxsat etilgan amallarni belgilash.** Tur qiymat ustida qanday amallar mantiqiy ekanini belgilaydi.

```cpp
int a = 7, b = 2;
std::cout << a % b;        // 1  — to'g'ri

double x = 7.5, y = 2.0;
std::cout << x % y;        // KOMPILYATSIYA XATOSI
```

Qoldiqni topish amali (`%`) faqat butun sonlar uchun ma'noga ega, chunki u butun bo'linish tushunchasiga asoslanadi. Kasrli sonlar uchun bunday amal ta'riflanmagan, shu bois kompilyator uni rad etadi. Xuddi shu sabab bilan quyidagi ifoda ham xato beradi:

```cpp
std::string ism = "Aziz";
std::cout << ism - 5;      // KOMPILYATSIYA XATOSI
```

Satrdan sonni ayirish amali ma'nosiz. Bu yerda muhim uslubiy nuqta bor: **kompilyator bunday xatolarni dastur ishga tushirilishidan oldin topadi.** Xato dasturchining stolida, bir necha soniya ichida aniqlanadi — foydalanuvchining kompyuterida emas.

---

### Statik va dinamik turlash

C++ **statik turlangan** tildir. Bu shuni anglatadiki, har bir o'zgaruvchining turi **kompilyatsiya vaqtida**, ya'ni dastur ishga tushirilishidan oldin ma'lum bo'ladi va keyinchalik o'zgarmaydi.

```cpp
int son = 5;
son = "salom";      // XATO: int turiga satr o'zlashtirib bo'lmaydi
```

Ba'zi boshqa tillarda (Python, JavaScript) turlar **dinamik** aniqlanadi — o'zgaruvchi ish jarayonida turini o'zgartirishi mumkin. Python misolida:

```cpp
son = 5
son = "salom"       # ruxsat etiladi
```

> 📌 Statik turlashning asosiy afzalligi — **xatoning erta aniqlanishi**. Dinamik tilda turga oid xato dasturning kamdan-kam bajariladigan tarmog'ida yashirinib qolishi va faqat foydalanuvchida namoyon bo'lishi mumkin. C++ da bunday xato kompilyatsiya bosqichidayoq to'sib qo'yiladi.  
> Ikkinchi afzallik — **samaradorlik**. Tur oldindan ma'lum bo'lgani uchun kompilyator protsessor uchun eng qisqa buyruqlar ketma-ketligini hosil qila oladi. Dinamik tilda esa tur har safar ish jarayonida tekshirilishi kerak, bu esa qo'shimcha vaqt talab qiladi.  
>   
> Aynan shu ikki sabab C++ ning tizim dasturlash, o'yin dvigatellari va real vaqt tizimlarida keng qo'llanilishini izohlaydi.

---

## Ma’lumot turlari (Data Types)

1. **`int`** **— butun sonlar turi.** 

`int` (ing. _integer_ — butun son) kasr qismisiz sonlarni saqlash uchun mo'ljallangan: musbat, manfiy va nol. Odatdagi platformalarda `int` to'rt bayt, ya'ni 32 bit egallaydi. Bu $2^{32}=4 294 967 296$
 ta turli kombinatsiyani beradi.

Ushbu kombinatsiyalar musbat va manfiy qiymatlar orasida taxminan teng taqsimlanadi:

$$
−2 147 483 648    …    +2 147 483 647
$$

Manfiy tomonda bitta qiymat ko'proq bo'lishiga e'tibor bering — bu nol qiymatining musbatlar hisobiga kiritilishi natijasidir.

Chegaralarni yodlash shart emas. `<limits>` sarlavha fayli ularni aniqlash imkonini beradi:

```cpp
#include <iostream>
#include <limits>

int main() {
    std::cout << "Eng kichik int: " << std::numeric_limits<int>::min() << "\n";
    std::cout << "Eng katta int:  " << std::numeric_limits<int>::max() << "\n";
    return 0;
}
```

Natija:

```cpp
Eng kichik int: -2147483648
Eng katta int:  2147483647
```

**Diapazondan chiqish.** 

```cpp
int katta = std::numeric_limits<int>::max();
std::cout << katta << "\n";      // 2147483647
katta = katta + 1;
std::cout << katta << "\n";      // -2147483648
```

Qiymat diapazonning eng yuqori chetidan chiqib, eng quyi chetiga "aylanib" o'tadi. Dastur to'xtamaydi va xato xabari chiqmaydi.

**2. Kasrli sonlar turi**

Haqiqiy sonlar — bu kasr qismiga ega bo'lgan sonlardir (masalan, `3.14`, `-0.001`, `99.99`). C++ da bu sonlar uchun asosan uchta ma'lumot turi mavjud: `float`, `double` va `long double`. Ular bir-biridan asosan **aniqligi (precision)** va xotiradan egallaydigan hajmi bilan farqlanadi.

    **1.** **`float`** **(Oddiy aniqlikdagi son)**

    **Tavsif:** "Single-precision" ya'ni oddiy aniqlikdagi suzuvchi nuqtali son.

    **Hajmi:** Xotiradan odatda **4 bayt** joy egallaydi.

    **Aniqlik:** Verguldan keyin taxminan 6-7 ta raqamgacha aniqlikni ta'minlaydi.

    **2.** **`double`** **(Ikki karra aniqlikdagi son)**

    **Tavsif:** "Double-precision" ya'ni ikki karra (yoki yuqori) aniqlikdagi son.

    **Hajmi:** Xotiradan odatda **8 bayt** joy egallaydi.

    **Aniqlik:** Verguldan keyin taxminan 15-16 ta raqamgacha aniqlikni ta'minlaydi.

    **3.** **`long double`** **(Kengaytirilgan aniqlikdagi son)**

    **Tavsif:** "Extended-precision" ya'ni kengaytirilgan aniqlikdagi son.

    **Hajmi:** Xotiradan `double` dan ko'p yoki unga teng joy egallaydi (odatda 10, 12 yoki 16 bayt).

    **Aniqlik:** Juda yuqori aniqlikni ta'minlaydi.

**3.** **`char`** **— belgili turi**
C++ tilida **belgili tiplar** bitta belgi — harf, raqam, tinish belgisi yoki maxsus belgini saqlash uchun ishlatiladi. Eng asosiy va keng tarqalgan belgili tur bu **`char`** hisoblanadi.

Aslida, `char` bu kichik bir butun son turi bo'lib, kompyuter har bir belgini unga mos keladigan sonli kod bilan xotirada saqlaydi.

**Sintaksis:** Belgilar har doim **bitta tirnoq (****`' '`****)** ichiga olinadi. Bu juda muhim! Ikki tirnoq (`" "`) satrlar (`std::string`) uchun ishlatiladi.

- `'A'` - to'g'ri (`char`)
- `"A"` - noto'g'ri (`char` uchun, bu satr hisoblanadi)

Xotiradan odatda **1 bayt** joy egallaydi. Kompyuterlar 'A', 'b', yoki '%' kabi belgilarni to'g'ridan-to'g'ri tushunmaydi. Ular faqat sonlar bilan ishlaydi. Xo'sh, unda belgilar qanday saqlanadi?

Bu muammo **ASCII (American Standard Code for Information Interchange)** deb nomlangan kodlash jadvali yordamida hal qilinadi. Bu shunday bir "lug'at"ki, unda har bir belgi o'zining unikal sonli kodiga ega.

Masalan:

- `'A'` belgisi `65` soniga mos keladi.
- `'B'` belgisi `66` soniga mos keladi.
- `'a'` belgisi `97` soniga mos keladi.
- `'0'` raqam-belgisi `48` soniga mos keladi.
- `' '` (bo'sh joy) belgisi `32` soniga mos keladi.

Siz `char belgi = 'A';` deb yozganingizda, kompyuter xotirada `'A'` belgisini emas, balki **`65`** **sonini** saqlaydi. `std::cout` orqali uni ekranga chiqarganingizda esa, tizim `65` sonini ko'rib, ASCII jadvalidan unga mos belgi — 'A' ni topib, ekranga chiqaradi.

**4.** **`bool`** **— mantiqiy tur.**

`bool` turi faqat ikkita qiymat qabul qiladi: `true` (rost) va `false` (yolg'on)

```cpp
bool imtihonTopshirdi = true;
bool xatoBormi = false;
```

Tur nomi ingliz matematigi Jorj Bul (George Boole) sharafiga berilgan. Odatiy holda mantiqiy qiymat son ko'rinishida chiqariladi:

```cpp
bool holat = true;
std::cout << holat << "\n";                      // 1
std::cout << std::boolalpha << holat << "\n";    // true
```

`std::boolalpha` manipulyatori (`<iomanip>` yoki `<iostream>` orqali) qiymatni so'z shaklida chiqarish imkonini beradi.

C++ da har qanday sonni mantiqiy qiymat sifatida talqin qilish mumkin:

- **nol** → `false`;
- **noldan farqli har qanday qiymat** → `true`.

```cpp
bool a = 0;       // false
bool b = 1;       // true
bool c = -5;      // true  (noldan farqli)
bool d = 0.0;     // false
```

**Sonlarni o‘qishni osonlashtirish.** C++14’dan boshlab sonlarni **apostrof (')** yordamida ajratib yozish mumkin:

```cpp
int num{ 1'234'567'890 };
std::cout << num;   // natija: 1234567890
```

Butun sonli tiplarning aniq hajmi (baytlardagi) va diapazoni kompyuter arxitekturasiga (32-bit yoki 64-bit) bog‘liq. Masalan:

- 32-bit tizimda int va long odatda 4 bayt.
- 64-bit tizimda long ba’zan 8 bayt bo‘lishi mumkin.

| Tur nomi             | Hajmi (odatda)  | Qiymatlar oralig‘i                                                   |
| -------------------- | --------------- | -------------------------------------------------------------------- |
| `signed char`        | 1 bayt (8 bit)  | -128 … 127                                                           |
| `unsigned char`      | 1 bayt (8 bit)  | 0 … 255                                                              |
| `char`               | 1 bayt (8 bit)  | -128 … 127 yoki 0 … 255 (kompilyatorga bog‘liq)                      |
| `short`              | 2 bayt (16 bit) | -32768 … 32767                                                       |
| `unsigned short`     | 2 bayt (16 bit) | 0 … 65535                                                            |
| `int`                | 2 yoki 4 bayt   | -32768 … 32767 (2 bayt) yoki -2 147 483 648 … 2 147 483 647 (4 bayt) |
| `unsigned int`       | 2 yoki 4 bayt   | 0 … 65535 (2 bayt) yoki 0 … 4 294 967 295 (4 bayt)                   |
| `long`               | 4 yoki 8 bayt   | katta diapazon (arxitekturaga bog‘liq)                               |
| `unsigned long`      | 4 yoki 8 bayt   | 0 … juda katta qiymatlar                                             |
| `long long`          | 8 bayt (64 bit) | -9 kvintillion … +9 kvintillion                                      |
| `unsigned long long` | 8 bayt (64 bit) | 0 … 18 kvintillion+                                                  |

**Hajmini aniqlash uchun sizeof operatoridan foydalanamiz:**

```cpp
#include <iostream>
using namespace std;
int main() {
cout << "int hajmi: " << sizeof(int) << " bayt" << endl;
cout << "short hajmi: " << sizeof(short) << " bayt" << endl;
cout << "long hajmi: " << sizeof(long) << " bayt" << endl;
cout << "long long hajmi: " << sizeof(long long) << " bayt" << endl;
return 0;
}
```

**Diapazonni tekshirish**
C++11 dan boshlab `<limits>` kutubxonasidan foydalanish mumkin:

```cpp
#include <iostream>
#include <limits>
using namespace std;
int main() {
cout << "int min: " << numeric_limits<int>::min() << endl;
cout << "int max: " << numeric_limits<int>::max() << endl;
cout << "unsigned int max: " << numeric_limits<unsigned int>::max() << endl;
return 0;
}
```

**Diapazonni oshirib yuborish (overflow)**
Agar son tiplarning chegarasidan oshsa, noto‘g‘ri natija chiqishi mumkin. Masalan:

```cpp
#include <iostream>
using namespace std;

int main() {
    unsigned char kichik = 255;
    kichik++;  // 0 ga aylanadi (overflow)
    cout << (int)kichik << endl;  // 0 ni chiqaradi
    
    signed char manfiy = -128;
    manfiy--;  // 127 ga aylanadi
    cout << (int)manfiy << endl;  // 127 ni chiqaradi
    
    return 0;
}
```

#### **`auto`** **spetsifikatori**

Ba’zan ifodaning **aniq turini oldindan belgilash qiyin** bo‘lishi mumkin. Bunday vaziyatlarda turini qo‘l bilan yozish o‘rniga, **kompilyatorning o‘zi turini aniqlashiga ruxsat berishimiz** mumkin.

Buning uchun **`auto`** **spetsifikatori** ishlatiladi.

Qoidasi shuki: agar o‘zgaruvchi `auto` bilan e’lon qilinsa, u **albatta boshlang‘ich qiymat (initial value)** bilan **inisializatsiya** qilinishi shart. Chunki tur aynan shu qiymatga qarab aniqlanadi.

```cpp
auto number = 5;         // number turi -> int
auto sum {1234.56};      // sum turi -> double
auto distance {267UL};   // distance turi -> unsigned long
```

Bu yerda:

- `5` – butun son → `int`
- `1234.56` – o‘nlik kasr son → `double`
- `267UL` – suffix `UL` → `unsigned long`

Demak, **qiymat turini kompilyator o‘zi chiqarib beradi.**

> Muhim eslatma `auto` bilan **turini yozmasdan e’lon qilingan, ammo qiymati berilmagan o‘zgaruvchi** xatolik beradi.

#### **Konstantalar (const)**

Ba’zan dasturda **o‘zgarmas qiymatlar** kerak bo‘ladi. Masalan, **matematik π soni (3.14)** hech qachon o‘zgarmaydi. Bunday hollarda **konstanta** ishlatiladi.

👉 Konstantaning qiymati **faqat bir marta** belgilanadi va keyinchalik o‘zgartirilmaydi.

C++ tilida konstanta **`const`** kalit so‘zi yordamida e’lon qilinadi:

```cpp
const int n {22};
// yoki
const int n = 22;
```

Agar konstanta qiymatini o‘zgartirmoqchi bo‘lsak, **kompilyator xatolik beradi.** 
Konstanta **doimiy qiymatga ega bo‘lishi kerak**. Agar uni initsializatsiya qilmasak, dastur ham kompilyatsiyadan o‘tmaydi.

## Arifmetik amallar

Arifmetik amallar **sonlar ustida bajariladi**. Amallarda ishtirok etadigan qiymatlar **operandlar** deyiladi. C++ dasturlash tilida arifmetik amallar **ikki xil** bo'ladi:

- **Binar amallar** - ikki operand ustida bajariladi
- **Unar amallar** - bitta operand ustida bajariladi

### Binary arifmetik amallar

#### **`+`** **(Qo'shish amali)**

Qo'shish amali ikki sonning **yig'indisini** qaytaradi:

```cpp
int a {10};
int b {7};
int c = a + b;  // 17
int d = 4 + b;  // 11
```

#### **`-`** **(Ayirish amali)**

Ayirish amali ikki sonning **ayirmasini** qaytaradi:

```cpp
int a {10};
int b {7};
int c {a - b};  // 3
int d {4 - b};  // -3
```

#### `*` (Ko'paytirish amali)

Ko'paytirish amali ikki sonning **ko'paytmasini** qaytaradi:

```cpp
int a {10};
int b {7};
int c {a * b};  // 70
int d {4 * b};  // 28
```

#### **`/`** **(Bo'lish amali)**

Bo'lish amali ikki sonning **bo'linmasini** qaytaradi:

```cpp
int a {26};
int b {5};
int c {a / b};      // c = 5
int d {4 / b};     // d = 0
```

> **Muhim eslatma:** Bo'lish amalida **ehtiyot bo'lish kerak**! Agar amalda **ikkala operand ham butun son** bo'lsa, kasr qismi (mavjud bo'lganda) **tashlab yuboriladi**. Bu holat natija `float` yoki `double` o'zgaruvchiga tayinlanganda ham sodir bo'ladi

```cpp
#include <iostream>
int main()
{
int a {26};
int b {5};
float c {a / b};      // c = 5 (5.2 emas!)
double d {4 / b};     // d = 0 (0.8 emas!)
std::cout << "c = " << c << std::endl;
std::cout << "d = " << d << std::endl;
}
```

> **Yechim:** Natijani **suzuvchi nuqtali son** ko'rinishida olish uchun, operandlardan **kamida bittasi** suzuvchi nuqtali son bo'lishi kerak:

```cpp
#include <iostream>
int main()
{
float a {26};        // float tipi
int b {5};
float c {a / b};        // c = 5.2
double d {4.0 / b};     // 4.0 - suzuvchi nuqtali son
std::cout << "c = " << c << std::endl;
std::cout << "d = " << d << std::endl;
}
```

#### **`%`** **(Qoldiqni topish amali)**

Bu amal **butun sonli bo'lishdan qoldiqni** qaytaradi:

```cpp
int a {26};
int b {5};
int c {a % b};      // c = 26 % 5 = 26 - 5 * 5 = 1
int d {4 % b};      // d = 4 % 5 = 4
```

**Qo'shimcha ma'lumot:**

- `%` amali faqat **butun sonlar** bilan ishlaydi
- Bu amal matematik jihatdan: `a % b = a - (a/b) * b` formulasi bilan hisoblanadi
- Dasturlashda **juft/toq sonlarni aniqlash**, **tsiklik operatsiyalar** va boshqa ko'plab vazifalarni hal qilishda juda foydali

> **Akademik eslatma:** C++ tilida arifmetik amallarning **ustuvorligi (precedence)** mavjud. Masalan, `*`, `/`, `%` amallari `+` va `-` amallaridan **yuqori ustuvorlikka** ega. Murakkab ifodalarda **qavs** ishlatish tavsiya etiladi.

### Inkrement va Dekrement amallari

C++ dasturlash tilida **bitta son ustida bajariladigan** ikkita unar arifmetik amal mavjud:

- **`++`** **(inkrement)** - qiymatni birga oshirish
- **`--`** **(dekrement)** - qiymatni birga kamaytirish

Har bir amal **ikki xil ko'rinishga** ega: **prefiks** va **postfiks**.

#### Inkrement amali (`++`): **Prefiks inkrement (****`++x`****)**

O'zgaruvchi qiymatini **birga oshiradi** va **olingan natija** ifoda qiymati sifatida ishlatiladi.

```cpp
#include <iostream>
 
int main()
{
    int a {8};
    int b {++a};    // Avval a ni oshir, keyin b ga tayinla
    std::cout << "a = " << a << std::endl;  // a = 9
    std::cout << "b = " << b << std::endl;  // b = 9
}
```

**Izoh:** Bu yerda `++a` **avval** `a` ning qiymatini 9 ga oshiradi, **keyin** bu qiymat `b` ga tayinlanadi.

#### **Postfiks inkrement (****`x++`****)**

O'zgaruvchi qiymatini **birga oshiradi**, lekin ifoda qiymati sifatida **oshirishdan oldingi qiymat** ishlatiladi.

cpp

```cpp
#include <iostream>
 
int main()
{
    int a {8};
    int b {a++};    // Avval b ga tayinla, keyin a ni oshir
    std::cout << "a = " << a << std::endl;  // a = 9
    std::cout << "b = " << b << std::endl;  // b = 8
}
```

**Izoh:** Bu yerda `a++` **avval** eski qiymat (8) ni `b` ga tayinlaydi, **keyin** `a` ning qiymatini 9 ga oshiradi.

#### Dekrement amali (`-`): p**refiks dekrement (****`-x`****)**

O'zgaruvchi qiymatini **birga kamaytiradi** va **olingan natija** ifoda qiymati sifatida ishlatiladi.

cpp

```cpp
#include <iostream>
 
int main()
{
    int a {8};
    int b {--a};    // Avval a ni kamaytir, keyin b ga tayinla
    std::cout << "a = " << a << std::endl;  // a = 7
    std::cout << "b = " << b << std::endl;  // b = 7
}
```

#### **Postfiks dekrement (****`x--`****)**

O'zgaruvchi qiymatini **birga kamaytiradi**, lekin ifoda qiymati sifatida **kamaytirishdan oldingi qiymat** ishlatiladi.

```cpp
#include <iostream>
 
int main()
{
    int a {8};
    int b {a--};    // Avval b ga tayinla, keyin a ni kamaytir
    std::cout << "a = " << a << std::endl;  // a = 7
    std::cout << "b = " << b << std::endl;  // b = 8
}
```

**Amaliy maslahat:**

- **For tsikli** da ko'pincha postfiks (`i++`) ishlatiladi
- **Ifoda ichida qiymat kerak** bo'lsa, prefiks (`++i`) samaraliroq
- **Murakkab ifodalarda** ehtiyot bo'ling - natija kutilganidan farq qilishi mumkin

**Misol:**

```cpp
int x = 5;
int y = x++ + ++x;  // y = 5 + 7 = 12, x = 7 // Bu turdagi ifodalarda ehtiyot bo'ling!
```

> **Akademik eslatma:** Inkrement va dekrement amallari C++ tilining **eng samarali** amallaridandir, chunki ular to'g'ridan-to'g'ri **protsessor darajasida** amalga oshiriladi.

### Tip o'zgartirishlari (Type Conversion)

C++ tilida **ikkita asosiy tip o'zgartirish usuli** mavjud:

**1. Implicit (Avtomatik) konversiya**

Kompilyator **avtomatik ravishda** amalga oshiradigan tip o'zgartirishlari:

```cpp
#include <iostream>

int main()
{
    int a = 10;
    double b = a;        // int → double (xavfsiz)
    
    float c = 3.14159;
    int d = c;           // float → int (ma'lumot yo'qotilishi!)
    
    std::cout << "a = " << a << std::endl;  // 10
    std::cout << "b = " << b << std::endl;  // 10.0
    std::cout << "c = " << c << std::endl;  // 3.14159
    std::cout << "d = " << d << std::endl;  // 3 (kasr qism yo'qoldi)
    
    return 0;
}
```

Ma'lumotlarning yo'qolishiga olib kelmaydigan transformatsiyalar xavfsiz hisoblanadi. **Konversiya ierarxiyasi** (kengayuvchi tartibda):

> char → short → int → long → float → double → long double

```cpp
char ch = 'A';
int num = ch;          // char → int (ASCII qiymati: 65)

bool flag = 42;        // int → bool (0 emas = true)
bool empty = 0;        // int → bool (0 = false)

double result = 5 / 2; // int/int → double (2.0, 2.5 emas!)
double correct = 5.0 / 2; // double/int → double (2.5)
```

**2. Explicit (aniq) konversiya**

    Dasturchi **aniq belgilab** amalga oshiradigan tip o'zgartirishlari:

    **C-uslub (C-style cast):**

    ```c++
    double pi = 3.14159;
    int whole = (int)pi;    // 3
    ```

    **Cast operatorlari:**

    **static_cast** - Xavfsiz konversiyalar uchun:

    ```c++
    #include <iostream>
    
    int main()
    {
        double d = 3.14159;
        int i = static_cast<int>(d);           // 3
        
        int a = 10, b = 3;
        double result = static_cast<double>(a) / b;  // 3.33333
        
        std::cout << "i = " << i << std::endl;
        std::cout << "result = " << result << std::endl;
        
        return 0;
    }
    ```

## O’zgaruvchilar

Dastur - bu ma'lumotlar bilan ishlash demakdir, **o'zgaruvchilar** esa aynan shu ma'lumotlarni saqlash va boshqarish uchun bizning asosiy vositamiz hisoblanadi.

O'zgaruvchi - bu kompyuter xotirasidan ajratilgan, nom berilgan "quti"dir.

Har bir "quti"ning uchta asosiy xususiyati bor:

1. **Nomi:** Qutini boshqalaridan ajratib turish uchun (masalan, `yosh`, `ism`, `maosh`).
2. **Turi:** Quti ichiga qanday turdagi ma'lumot solish mumkinligini belgilaydi (masalan, faqat butun son, faqat matn va h.k.).
3. **Qiymati:** Ayni paytda quti ichida nima borligi.

Dasturda biror o'zgaruvchidan foydalanishdan oldin, uni **e'lon qilish** (declaration) kerak. Bu kompilyatorga "Menga mana bunday turdagi va mana bunday nomli quti kerak" deb aytish demakdir.
o’zgaruvchini e’lon qilish s**intaksisi** quyidagicha**:** 

`ma'lumot_turi o'zgaruvchi_nomi;`

#### **Initsializatsiya**

O'zgaruvchini e'lon qilgandan so'ng, unga qiymat berish (assignment) mumkin. O'zgaruvchiga ilk bor qiymat berish **initsializatsiya** (initialization) deyiladi.

C++ tilida initsializatsiyaning uch xil ko'rinishi mavjud:

1. **Qiymat berish notatsiyasi** (assignment notation)
2. **Funksional notatsiya** (functional notation)
3. **Figurali qavslar bilan initsializatsiya** (braced initialization)

**1. Qiymat berish notatsiyasi (****`=`****)**

Bu usulning mohiyati — qiymat berish operatori (`=`, ya'ni "teng" belgisi) yordamida o'zgaruvchiga biror qiymatni uzatishdir:

**Amaliy misol:**

```cpp
#include <iostream>

int main() {

int yosh; //e'lon qilish (Declaration)

yosh = 25; // Initsializatsiya (Initialization)

std::cout << "Mening yoshim: " << yosh << std::endl;

yosh = 26;  // yangi qiymat berish (Assignment)

std::cout << "Keyingi yil mening yoshim: " << yosh << std::endl;

int maosh = 500; // e'lon qilish va initsializatsiyani bir qatorda qilish ham mumkin

std::cout << "Mening maoshim: " << maosh << " dollar." << std::endl;

return 0;
}
```

Bu yerda `yosh` o'zgaruvchisiga `25` soni qiymat sifatida berilmoqda. `20`, `123.456` (kasr son), `'A'` yoki `"hello"` kabi har qanday turdagi doimiy qiymatlar **literallar** deb ataladi. Ya'ni, yuqoridagi misolda o'zgaruvchiga butun sonli `25` literali berilmoqda

Bu initsializatsiyaning eng "klassik" va intuitiv tushunarli usuli. Ko'rinishi matematik tenglamaga o'xshagani uchun boshlovchilar uni tez o'zlashtirib oladi. 

> Unutmang, dasturlashda `=` belgisi "teng" degani emas, balki "o'ng tomondagi qiymatni chap tomondagi o'zgaruvchiga yukla" degan buyruqdir!

**2. Figurali qavslar bilan initsializatsiya (****`{ }`****)**
**Braced initialization** usulida o'zgaruvchi nomidan so'ng figurli qavslar `{}` ichida uning qiymati ko'rsatiladi:

```cpp
#include <iostream>

int main() {

 int age {38};  // braced initialization

return 0;
}
```

Bu holda `age` o'zgaruvchisi `38` qiymatiga ega bo'ladi.
Bu usul C++11 standartidan boshlab qo'shilgan va **eng zamonaviy va xavfsiz** usul hisoblanadi. Shuning uchun uni "universal initsializatsiya" deb ham atashadi.

**3. Funksional notatsiya (****`( )`****)**

Funksional notatsiyada o'zgaruvchi nomidan keyin oddiy qavslar `()` ichida uning qiymati ko'rsatiladi:

```cpp
#include <iostream>

int main() {

 int age (38);  // functional initialization

return 0;
}
```

**Initsializatsiya turlarini taqqoslash: "Toraytiruvchi o'zgartirish" muammosi**
Ko'p hollarda yuqoridagi uchta usul ham bir xil natija beradi. Biroq, figurli qavslar bilan initsializatsiya qilish **toraytiruvchi o'zgartirish (narrowing conversion)** holatlarida ancha xavfsizroqdir.

"Toraytiruvchi o'zgartirish" — bu kengroq diapazondagi ma'lumot turini torroq diapazonga o'zgartirishga urinishdir. Bu **ma'lumot yo'qolishiga** olib kelishi mumkin.

Keling, bir misol ko'ramiz. `int` turidagi o'zgaruvchiga kasr son beramiz:

```cpp
#include <iostream>

int main()
{
int age1 (23.5); // Funksional notatsiya
int age2 = 24.5; // Qiymat berish notatsiyasi
std::cout << "Age1 = " << age1 << "\\n";
std::cout << "Age2 = " << age2 << "\\n";
}
```

Ko'pchilik kompilyatorlar bu kodni xatosiz ishga tushiradi va biz quyidagi natijani olamiz:

```bash
Age1 = 23
Age2 = 24
```

Ko'rib turganingizdek, kasr qismi shunchaki "kesib tashlandi". Bu ma'lumot yo'qolishi degani va ba'zan dasturda kutilmagan xatoliklarga olib kelishi mumkin.

Endi shu ishni figurli qavslar yordamida bajarishga urinib ko'ramiz:

```cpp
#include <iostream>
int main()
{
int age {22.5}; // Figurali qavslar bilan
std::cout << "Age = " << age << "\n";
}
```

Endi esa zamonaviy kompilyatorlar (masalan, g++) bu kodni kompilyatsiya qilishdan bosh tortadi va shunday xatolik beradi:

```bash
error: narrowing conversion of '2.25e+1' from 'double' to 'int’
```

> yangi C++ standartlarida `{}` (figurali qavslar) bilan initsializatsiya qilish eng xavfsiz va tavsiya etilgan usul hisoblanadi.  
> 

#### **O'zgaruvchilarni nomlash qoidalari**

O'zgaruvchilarga nom berishda bir nechta qat'iy qoidalar va yozilmagan tavsiyalar mavjud.

**Qat'iy qoidalar:**

1. O’zgaruvchi nomi faqat lotin harflari (`a-z`, `A-Z`), raqamlar (`0-9`) va pastki chiziq (`_`) belgisidan iborat bo'lishi mumkin.
2. O’zgaruvchi nomi raqam bilan boshlana olmaydi. (`1-raqam` - xato, `raqam1` - to'g'ri).
3. O’zgaruvchi nomi C++ kalit so'zi bilan bir xil bo'la olmaydi (`int`, `if`, `return` kabi so'zlarni nom sifatida ishlatib bo'lmaydi).
4. Katta va kichik harflar farqlanadi (`maosh` va `Maosh` ikkita alohida o'zgaruvchi, registrga sezuvchan).

**O'zgaruvchilarni nomlashda tavsiyalar:**

- **Ma'noli nomlar ishlating:** O'zgaruvchi nima saqlashini uning nomi aytib tursin. `y` o'rniga `yosh`, `n` o'rniga `narx` deb yozing.
- **Bir xil uslubda yozing:** Eng ommabop uslublar:
    - **camelCase:** Birinchi so'z kichik, keyingi har bir so'zning birinchi harfi katta yoziladi (`meningYoshim`, `bankHisobRaqami`).
    - **snake_case:** Barcha so'zlar kichik harfda yoziladi va bir-biridan pastki chiziq bilan ajratiladi (`mening_yoshim`, `bank_hisob_raqami`).
