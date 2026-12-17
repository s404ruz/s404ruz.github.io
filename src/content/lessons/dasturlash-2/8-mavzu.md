---
title: "Nomlar fazosi (Namespace)"
subtitle: "Loyiha arxitekturasi (.h va .cpp). Kodni modullarga ajratish"
course: "dasturlash-2"
kind: "mavzu"
number: 8
slug: "8-mavzu"
notionId: "34fbf1d8-d31f-8145-be6b-cfc3ee1177b2"
updated: "2026-12-16T12:37:00.000Z"
---

C++ dasturlash tilida loyiha kattalashgan sayin, barcha kodni bitta faylga yozish usuli o'z samaradorligini yo'qota boshlaydi. Kodni mantiqiy bo'laklarga — **modullarga** ajratish zamonaviy dasturlashning eng muhim tamoyillaridan biridir. Bu jarayon C++ da asosan **sarlavha fayllari (.h)** va **manba fayllari (.cpp)** orqali amalga oshiriladi. Shuningdek, turli modullar bir-biri bilan to'qnashmasligi uchun **nomlar fazosi (namespace)** mexanizmi qo'llaniladi. Ushbu qo'llanmada biz kodni modullarga ajratish, loyiha arxitekturasi va nomlar fazosi tushunchalarini batafsil ko'rib chiqamiz.

---

## 1-bob. Nima uchun kodni bo'lish kerak?

### 1.1. Muammo: hamma narsa bitta faylda

Tasavvur qiling, sizda katta bir kutubxona bor. Agar hamma kitoblar bitta katta zalda aralash yotgan bo'lsa, kerakli kitobni topish azobga aylanadi. Dasturlashda ham xuddi shunday: agar barcha kodlarni — funksiyalar, o'zgaruvchilar, sinflar — faqat bitta `main.cpp` faylga yozsak, loyiha kattalashgan sayin uni boshqarish, xatosini topish va yangilash deyarli imkonsiz bo'lib qoladi.

Bitta faylda barcha kodni saqlashning kamchiliklari:

- **O'qish qiyinligi:** Minglab qatorlik faylda kerakli funksiyani topish vaqt talab qiladi.
- **Jamoaviy ishlash muammosi:** Bir nechta dasturchi bitta faylda bir vaqtda ishlasa, doimo to'qnashuvlar (merge conflict) yuzaga keladi.
- **Qayta foydalanish imkonsizligi:** Bir loyiha uchun yozilgan foydali funksiyalarni boshqa loyihada ishlatish qiyinlashadi.
- **Kompilyatsiya sekinligi:** Bitta belgini o'zgartirsangiz ham, butun fayl qaytadan kompilyatsiya qilinadi.

### 1.2. Modullarga ajratish nima?

**Modullarga ajratish (Modularization)** — bu dasturni mantiqiy bo'laklarga (fayllarga) bo'lib chiqishdir. Har bir modul o'ziga tegishli vazifani bajaradi va boshqa modullar bilan aniq belgilangan interfeys orqali aloqa qiladi.

Bu yondashuvning afzalliklari:

- **Tartib va tuzilma:** Har bir fayl aniq bir vazifaga javob beradi.
- **Oson xato topish:** Xato qaysi modulda ekanligini tezda aniqlash mumkin.
- **Jamoaviy ishlash:** Har bir dasturchi o'z modulida mustaqil ishlaydi.
- **Qayta foydalanish:** Yozilgan modulni boshqa loyihalarda to'g'ridan-to'g'ri ishlatish mumkin.
- **Tez kompilyatsiya:** Faqat o'zgartirilgan fayl qayta kompilyatsiya qilinadi.

### 1.3. C++ da modullashtirish tizimi

C++ tilida modullashtirish asosan ikki turdagi fayllar orqali amalga oshiriladi:

| **Fayl turi**           | **Kengaytmasi**  | **O'xshatma**     | **Vazifasi**                                   |
| ----------------------- | ---------------- | ----------------- | ---------------------------------------------- |
| Sarlavha fayli (Header) | `.h` yoki `.hpp` | Kitob mundarijasi | **Deklaratsiya** — nima borligini e'lon qilish |
| Manba fayli (Source)    | `.cpp`           | Kitob matni       | **Realizatsiya** — qanday ishlashini yozish    |

**Deklaratsiya (Declaration)** — bu kompilyatorga “shunday funksiya/sinf bor” deb xabar berish. Funksiyaning nomi, parametrlari va qaytarish turi ko'rsatiladi, lekin uning ichki mantiqi yozilmaydi.

**Realizatsiya (Definition/Implementation)** — bu deklaratsiya qilingan funksiya yoki sinfning ichki mantiqini, ya'ni “qanday ishlashini” to'liq yozish.

---

## 2-bob. Sarlavha va manba fayllari

### 2.1. Sarlavha fayli (.h) — “Nima bor?”

Sarlavha fayli — bu modulning **tashqi ko'rinishi (interfeysi)** dir. U boshqa fayllarga “menda shunday funksiyalar va sinflar bor, ulardan foydalanishingiz mumkin” deb xabar beradi.

Sarlavha faylida quyidagilar yoziladi:

- Funksiya prototiplari (deklaratsiyalari).
- Sinf deklaratsiyalari (maydonlar va metod prototiplari).
- Konstantalar va makroslar.
- Tip aliaslar (`typedef`, `using`).

Sarlavha faylida **yozilmaydigan** narsalar:

- Funksiya tanasi (realizatsiyasi).
- O'zgaruvchi yaratish (`int x = 5;` kabi).

### 2.2. Manba fayli (.cpp) — “Qanday ishlaydi?”

Manba fayli — bu sarlavha faylida va'da berilgan funksiya va metodlarning **ichki mantiqini** o'z ichiga oladi. Bu faylda deklaratsiya qilingan narsalarning amalda qanday ishlashi yoziladi.

Manba faylida quyidagilar yoziladi:

- O'zining sarlavha faylini ulash (`#include "fayl.h"`).
- Kerakli standart kutubxonalarni ulash.
- Funksiya va metod tanalarini (realizatsiyasini) yozish.

### 2.3. Birinchi amaliy misol: Matematik amallar moduli

Keling, oddiy kalkulyator funksiyalarini alohida modullarga ajratamiz. Loyihamiz 3 ta fayldan iborat bo'ladi.

**1-qadam:** **`math_utils.h`** **— funksiyalar deklaratsiyasi:**

```cpp
#pragma once  // Bu fayl faqat bir marta o'qilishini ta'minlaydi

// Faqat funksiyalarning "shaklini" yozamiz — tanasi yo'q
int qoshish(int a, int b);
int ayirish(int a, int b);
int kopaytirish(int a, int b);
double bolish(int a, int b);
```

**2-qadam:** **`math_utils.cpp`** **— funksiyalar realizatsiyasi:**

```cpp
#include "math_utils.h"  // O'zining sarlavha faylini ulash shart!
#include <stdexcept>      // Xatoliklar uchun

// Funksiyalarning qanday ishlashini yozamiz
int qoshish(int a, int b) {
    return a + b;
}

int ayirish(int a, int b) {
    return a - b;
}

int kopaytirish(int a, int b) {
    return a * b;
}

double bolish(int a, int b) {
    if (b == 0) {
        throw std::invalid_argument("Nolga bo'lib bo'lmaydi!");
    }
    return static_cast<double>(a) / b;
}
```

**3-qadam:** **`main.cpp`** **— asosiy dastur:**

```cpp
#include <iostream>
#include "math_utils.h"  // O'zimiz yaratgan modulni ulaymiz

int main() {
    int x = 10, y = 5;

    std::cout << "Yig'indi: " << qoshish(x, y) << std::endl;      // 15
    std::cout << "Ayirma: " << ayirish(x, y) << std::endl;        // 5
    std::cout << "Ko'paytma: " << kopaytirish(x, y) << std::endl; // 50
    std::cout << "Bo'linma: " << bolish(x, y) << std::endl;       // 2.0

    return 0;
}
```

### 2.4. `#include` direktivi — `< >` va `" "` farqi

C++ da ikki xil `#include` sintaksisi bor va ular o'rtasida muhim farq mavjud:

```cpp
#include <iostream>       // Standart kutubxona — tizim papkalaridan qidiradi
#include "math_utils.h"   // O'zimiz yaratgan fayl — joriy papkadan qidiradi
```

- **Burchakli qavslar** **`< >`** — kompilyatorning standart kutubxona papkalaridan qidiradi. Standart va uchinchi tomon kutubxonalari uchun ishlatiladi.
- **Qo'shtirnoqlar** **`" "`** — avval joriy papkadan, keyin standart papkalardan qidiradi. O'zimiz yaratgan fayllar uchun ishlatiladi.

### 2.5. Kompilyatsiya jarayoni: `.h` va `.cpp` qanday bog'lanadi?

C++ dasturi kompilyatsiya qilinayotganda quyidagi bosqichlar bajariladi:

1. **Preprocessor (oldindan ishlov berish):** `#include` direktivlari bajariladi — sarlavha fayllarining mazmuni manba fayliga ko'chiriladi.
2. **Kompilyatsiya:** Har bir `.cpp` fayl alohida kompilyatsiya qilinib, **obyekt fayliga** (`.o` yoki `.obj`) aylantiriladi. `main.cpp` kompilyatsiya paytida faqat `math_utils.h` dagi deklaratsiyalarni ko'radi — funksiyalarning borligini biladi, lekin tanasini bilmaydi.
3. **Linking (bog'lash):** Linker barcha obyekt fayllarni birlashtiradi. U `main.cpp` da chaqirilgan `qoshish()` funksiyasining amalda qanday ishlashini `math_utils.o` faylidan topadi va ulaydi.

---

## 3-bob. Header Guard — sarlavha himoyasi

### 3.1. Muammo: takroriy ulash

Dasturlashda bitta sarlavha fayli boshqa bir necha fayllar ichida chaqirilishi mumkin. Agar biz hech qanday himoya ishlatmasak, kompilyator bir xil kodni qayta-qayta o'qiydi va “bu funksiya/sinf allaqachon aniqlangan” deb xato beradi.

Masalan, agar `A.h` fayli `B.h` ni ulasa, `main.cpp` esa ikkisini ham ulasa, `B.h` dagi kod ikki marta kiritiladi:

```cpp
// main.cpp
#include "A.h"   // A.h ichida #include "B.h" bor
#include "B.h"   // B.h yana bir marta kiritildi — XATO!
```

### 3.2. Klassik usul: `#ifndef`, `#define`, `#endif`

Bu usul **Header Guard** deb ataladi va uzoq yillar davomida standart himoya usuli bo'lib kelgan:

```cpp
// math_utils.h
#ifndef MATH_UTILS_H    // Agar MATH_UTILS_H aniqlanMAGAN bo'lsa...
#define MATH_UTILS_H    // ...uni aniqla va quyidagi kodni o'qi

int qoshish(int a, int b);
int ayirish(int a, int b);

#endif                  // Shart tugadi
```

Bu mexanizm quyidagicha ishlaydi: fayl birinchi marta ulanganda `MATH_UTILS_H` nomi aniqlanmagan bo'ladi, shuning uchun `#ifndef` sharti bajariladi va kod o'qiladi. Ikkinchi marta ulanganda `MATH_UTILS_H` allaqachon aniqlangan, shuning uchun `#ifndef` sharti bajarilmaydi va kod o'tkazib yuboriladi.

### 3.3. Zamonaviy usul: `#pragma once`

`#pragma once` — bu Header Guard ning zamonaviy, sodda va eng ko'p qo'llaniladigan ko'rinishidir. U kompilyatorga “ushbu faylni butun loyiha davomida faqat bir marta o'qi” deb buyruq beradi:

```cpp
// math_utils.h
#pragma once  // Shu birgina qator yetarli!

int qoshish(int a, int b);
int ayirish(int a, int b);
```

**`#pragma once`** **ning afzalliklari:**

- Yozish **juda oddiy** — faqat bitta qator.
- Nom to'qnashuvlari xavfi yo'q (klassik usulda `#ifndef` nomlari tasodifan bir xil bo'lib qolishi mumkin).
- Ko'pchilik zamonaviy kompilyatorlar tomonidan qo'llab-quvvatlanadi (GCC, Clang, MSVC).

> 💡 Tavsiya: Bugungi kunda `#pragma once` standart amaliyotga aylangan. Barcha yangi loyihalarda uni ishlatish tavsiya etiladi.

### 3.4. Ikki usulni taqqoslash

| **Xususiyat**      | **`#ifndef / #define / #endif`** | **`#pragma once`**                                             |
| ------------------ | -------------------------------- | -------------------------------------------------------------- |
| Yozish             | 3 ta qator kerak                 | Faqat 1 ta qator                                               |
| Nom to'qnashuvlari | Xavfi bor                        | Xavfi yo'q                                                     |
| Standart           | ✅ ISO C++ standarti              | ⚠️ Rasmiy standart emas, lekin barcha kompilyatorlar qo'llaydi |
| Tavsiya            | Eski loyihalar uchun             | Yangi loyihalar uchun                                          |

---

## 4-bob. Sinflarni modullarga ajratish

### 4.1. Sinf deklaratsiyasi — sarlavha faylida (.h)

Sarlavha fayli sinfning **tashqi ko'rinishi (interfeysi)** hisoblanadi. Unda sinfning qanday ma'lumotlari (maydonlari) va qanday qobiliyatlari (metodlari) borligi ko'rsatiladi, lekin metodlar qanday ishlashi yozilmaydi.

Tartib qoidasi:

1. **Header Guard:** `#pragma once` — doim eng tepada.
2. **Kutubxonalar:** Faqat sinf maydonlari uchun zarur bo'lgan kutubxonalar.
3. **Sinf deklaratsiyasi:** `class SinfNomi { ... };`
4. **Maydonlar:** Odatda `private` qismda.
5. **Metod prototiplari:** Faqat ularning nomi, qaytarish turi va parametrlari. Tanasi yozilmaydi.

**Misol (****`Talaba.h`****):**

```cpp
#pragma once
#include <string>

class Talaba {
private:
    // 1. Maydonlar (Attributes)
    std::string ism;
    double gpa;

public:
    // 2. Konstruktor prototipi
    Talaba(std::string ism_k, double gpa_k);

    // 3. Metodlar prototiplari (Tanasi yo'q!)
    void malumotniChiqar();
    bool stipendiyaOladimi();
    std::string ismniOl() const;
    double gpaniOl() const;
};
```

### 4.2. Sinf realizatsiyasi — manba faylida (.cpp)

Bu yerda `.h` faylida deklaratsiya qilingan metodlarning ichki mantiqi yoziladi. Har bir metod oldidan `SinfNomi::` operatorini qo'shish shart — bu kompilyatorga “bu metod aynan shu sinfga tegishli” deb aytish uchun kerak.

**Misol (****`Talaba.cpp`****):**

```cpp
#include "Talaba.h"   // O'zining sarlavha faylini ulash shart!
#include <iostream>

// Konstruktorni amalga oshirish
Talaba::Talaba(std::string ism_k, double gpa_k) {
    ism = ism_k;
    gpa = gpa_k;
}

// Metodlarni amalga oshirish
void Talaba::malumotniChiqar() {
    std::cout << "Talaba: " << ism << ", GPA: " << gpa << std::endl;
}

bool Talaba::stipendiyaOladimi() {
    return gpa >= 4.0;
}

std::string Talaba::ismniOl() const {
    return ism;
}

double Talaba::gpaniOl() const {
    return gpa;
}
```

**Nima uchun** **`SinfNomi::`** **kerak?** Chunki `.cpp` fayli ichida bir nechta sinflarning metodlari bo'lishi mumkin. Agar `::` operatorisiz yozilsa, kompilyator buni oddiy funksiya deb tushunadi, sinf metodi deb emas.

### 4.3. Sinfdan foydalanish — `main.cpp`

```cpp
#include <iostream>
#include "Talaba.h"  // Talaba sinfi interfeysini ulaymiz

int main() {
    Talaba t1("Ali Valiyev", 3.8);
    Talaba t2("Sami Rahimov", 4.2);

    t1.malumotniChiqar();  // Talaba: Ali Valiyev, GPA: 3.8
    t2.malumotniChiqar();  // Talaba: Sami Rahimov, GPA: 4.2

    if (t2.stipendiyaOladimi()) {
        std::cout << t2.ismniOl() << " stipendiya oladi!" << std::endl;
    }

    return 0;
}
```

### 4.4. Loyiha fayllari tuzilishi

Yaxshi tashkil etilgan loyiha quyidagicha ko'rinishga ega bo'ladi:

```javascript
Loyiha/
├── include/          # Sarlavha fayllari
│   ├── Talaba.h
│   ├── Kurs.h
│   └── math_utils.h
├── src/              # Manba fayllari
│   ├── main.cpp
│   ├── Talaba.cpp
│   ├── Kurs.cpp
│   └── math_utils.cpp
└── README.md
```

Katta loyihalarda sarlavha fayllarini `include/` papkasiga, manba fayllarini `src/` papkasiga ajratish keng tarqalgan amaliyotdir.

---

## 5-bob. Nomlar fazosi (Namespace)

### 5.1. Muammo: nomlar to'qnashuvi

Tasavvur qiling, bitta guruhda ikkita “Ali” ismli talaba bor. Agar o'qituvchi “Ali, doskaga chiq!” desa, ikkalasi ham hayron bo'ladi. Ularni ajratish uchun familiyadan foydalaniladi: “Valiyev Ali” yoki “G'aniyev Ali”.

Dasturlashda ham loyiha kattalashganda turli kutubxonalar va modullarda bir xil nomli funksiyalar yoki sinflar uchrab qolishi mumkin. Masalan, ikkita alohida modulda `hisoblash()` funksiyasi bo'lishi mumkin. **Namespace (Nomlar fazosi)** — bu funksiyalar, sinflar va o'zgaruvchilarni nomlangan guruhlar bo'yicha ajratish mexanizmidir.

### 5.2. Namespace yaratish sintaksisi

```cpp
namespace NomlarFazosi {
    // Bu yerda e'lon qilingan hamma narsa shu namespace ga tegishli
    int funksiya();
    class MeningSinfim { };
    int ozgaruvchi = 42;
}
```

Namespace ichidagi elementlarga murojaat qilish uchun **Scope Resolution Operator (****`::`****)** ishlatiladi:

```cpp
NomlarFazosi::funksiya();
NomlarFazosi::ozgaruvchi;
```

C++ da `std::cout` ni ishlatganimizda, aslida biz `std` (standard) nomlar fazosidagi `cout` ob'yektiga murojaat qilamiz.

### 5.3. Amaliy misol: bir xil nomli funksiyalar

Ikkita modulimiz bo'ladi: biri kvadratning yuzini, ikkinchisi doiraning yuzini hisoblaydi. Ikkalasi ham `hisoblash()` deb nomlanadi.

**1-qadam:** **`geometriya.h`**

```cpp
#pragma once

namespace Kvadrat {
    double hisoblash(double tomon);
}

namespace Doira {
    double hisoblash(double radius);
}
```

**2-qadam:** **`geometriya.cpp`**

```cpp
#include "geometriya.h"
#include <cmath>  // M_PI va pow uchun

namespace Kvadrat {
    double hisoblash(double tomon) {
        return tomon * tomon;
    }
}

namespace Doira {
    double hisoblash(double radius) {
        return M_PI * radius * radius;
    }
}
```

**3-qadam:** **`main.cpp`**

```cpp
#include <iostream>
#include "geometriya.h"

int main() {
    double r = 5.0;
    double a = 4.0;

    // Namespace orqali aniq qaysi funksiya kerakligini ko'rsatamiz
    std::cout << "Kvadrat yuzi: " << Kvadrat::hisoblash(a) << std::endl;
    std::cout << "Doira yuzi: " << Doira::hisoblash(r) << std::endl;

    return 0;
}
```

**Natija:**

```javascript
Kvadrat yuzi: 16
Doira yuzi: 78.5398
```

`Kvadrat::hisoblash` va `Doira::hisoblash` — nomlar bir xil, lekin ular butunlay boshqa funksiyalar. Namespace ularni bir-biridan aniq ajratib turadi.

### 5.4. `using` direktivasi

Har safar `std::cout`, `std::endl` deb yozish noqulay bo'lishi mumkin. `using` direktivasi yordamida namespace ni “ochish” mumkin:

```cpp
// 1-usul: Butun namespace ni ochish (kichik dasturlar uchun)
using namespace std;
cout << "Salom" << endl;  // std:: kerak emas

// 2-usul: Faqat kerakli elementni ochish (tavsiya etiladi)
using std::cout;
using std::endl;
cout << "Salom" << endl;

// 3-usul: Har safar to'liq yozish (eng xavfsiz)
std::cout << "Salom" << std::endl;
```

> ⚠️ Muhim: `using namespace std;` ni sarlavha fayllarida (.h) ishlatish TAQIQLANADI! Chunki bu header ni ulagan barcha fayllarda nom to'qnashuvlarini keltirib chiqarishi mumkin. Sarlavha fayllarida har doim to'liq nom (`std::string`, `std::cout`) yozing. Manba fayllarida (.cpp) esa ehtiyotkorlik bilan ishlatish mumkin.

### 5.5. Ichma-ich namespace lar

Namespace lar bir-birining ichiga joylashtirilishi mumkin. Bu katta loyihalarda modullarni ierarxik tarzda tashkil qilishda foydali:

```cpp
namespace Loyiha {
    namespace Foydalanuvchi {
        class Admin {
            // ...
        };

        class Mehmon {
            // ...
        };
    }

    namespace MalumotlarBazasi {
        void ulanish();
        void yopish();
    }
}

// Foydalanish
Loyiha::Foydalanuvchi::Admin admin;
Loyiha::MalumotlarBazasi::ulanish();
```

C++17 da ichma-ich namespace larni qisqa yozish mumkin:

```cpp
// C++17 sintaksisi
namespace Loyiha::Foydalanuvchi {
    class Admin { /* ... */ };
}
```

Namespace — bu loyihani tartibga soluvchi “papka” tizimiga o'xshaydi. Fayl tizimida qanday qilib bir xil nomli rasmni turli papkalarda saqlash mumkin bo'lsa, kodda ham shunday.

### 5.6. Nomsiz namespace — fayl darajasidagi izolyatsiya

Agar namespace ga nom berilmasa, undagi elementlar faqat **shu fayl ichida** ko'rinadi. Bu C dagi `static` kalit so'zining zamonaviy alternatividir:

```cpp
// yordamchi.cpp
namespace {
    // Bu funksiya faqat shu fayl ichida ishlatilishi mumkin
    int ichkiFunksiya() {
        return 42;
    }
}

void tashqiFunksiya() {
    int natija = ichkiFunksiya();  // Ishlaydi
}

// boshqa_fayl.cpp
// ichkiFunksiya();  // XATO! Bu yerda ko'rinmaydi
```

Bu usul loyiha ichidagi yordamchi funksiyalarni boshqa modullardan yashirish uchun ishlatiladi.

---

## 6-bob. Amaliy loyiha — talabalar boshqaruv tizimi

Keling, barcha o'rgangan bilimlarimizni bitta loyihada qo'llaymiz. Loyihamiz uchta moduldan iborat bo'ladi: `Talaba`, `Kurs` va asosiy dastur. Barcha sinflar `Universitet` namespace ichida joylashadi.

**`Talaba.h`** — Talaba sinfi interfeysi:

```cpp
#pragma once
#include <string>
#include <iostream>

namespace Universitet {

class Talaba {
private:
    std::string ism;
    int id;
    double gpa;

public:
    Talaba(const std::string &ism, int id, double gpa);

    std::string ismniOl() const;
    int idniOl() const;
    double gpaniOl() const;
    void gpaniYangila(double yangiGpa);
    void malumotChiqar() const;
    bool alochiMi() const;
};

}  // namespace Universitet
```

**`Talaba.cpp`** — Talaba sinfi realizatsiyasi:

```cpp
#include "Talaba.h"

namespace Universitet {

Talaba::Talaba(const std::string &ism, int id, double gpa)
    : ism(ism), id(id), gpa(gpa) {}

std::string Talaba::ismniOl() const { return ism; }
int Talaba::idniOl() const { return id; }
double Talaba::gpaniOl() const { return gpa; }

void Talaba::gpaniYangila(double yangiGpa) {
    if (yangiGpa >= 0.0 && yangiGpa <= 4.0) {
        gpa = yangiGpa;
    }
}

void Talaba::malumotChiqar() const {
    std::cout << "ID: " << id << " | " << ism
              << " | GPA: " << gpa
              << (alochiMi() ? " (A'lochi)" : "") << std::endl;
}

bool Talaba::alochiMi() const {
    return gpa >= 3.5;
}

}  // namespace Universitet
```

**`Kurs.h`** — Kurs sinfi interfeysi:

```cpp
#pragma once
#include <string>
#include <vector>
#include "Talaba.h"

namespace Universitet {

class Kurs {
private:
    std::string nomi;
    int kredit;
    std::vector<Talaba*> talabalar;

public:
    Kurs(const std::string &nomi, int kredit);

    void talabaQoshish(Talaba *t);
    void royxatChiqar() const;
    int talabalarSoni() const;
};

}  // namespace Universitet
```

**`Kurs.cpp`** — Kurs sinfi realizatsiyasi:

```cpp
#include "Kurs.h"

namespace Universitet {

Kurs::Kurs(const std::string &nomi, int kredit)
    : nomi(nomi), kredit(kredit) {}

void Kurs::talabaQoshish(Talaba *t) {
    talabalar.push_back(t);
    std::cout << t->ismniOl() << " '" << nomi << "' kursiga qo'shildi" << std::endl;
}

void Kurs::royxatChiqar() const {
    std::cout << "\n=== " << nomi << " (" << kredit << " kredit) ===" << std::endl;
    std::cout << "Talabalar soni: " << talabalar.size() << std::endl;
    for (const auto *t : talabalar) {
        t->malumotChiqar();
    }
}

int Kurs::talabalarSoni() const { return talabalar.size(); }

}  // namespace Universitet
```

**`main.cpp`** — asosiy dastur:

```cpp
#include <iostream>
#include "Talaba.h"
#include "Kurs.h"

using Universitet::Talaba;
using Universitet::Kurs;

int main() {
    // Talabalar yaratish
    Talaba t1("Ali Valiyev", 101, 3.8);
    Talaba t2("Vali Karimov", 102, 3.5);
    Talaba t3("Sami Rahimov", 103, 4.0);
    Talaba t4("Nodira Aliyeva", 104, 3.9);

    // Kurslar yaratish
    Kurs dasturlash("C++ Dasturlash", 5);
    Kurs matematika("Oliy Matematika", 4);

    // Talabalarni kurslarga qo'shish
    std::cout << "=== TALABALAR QO'SHISH ===" << std::endl;
    dasturlash.talabaQoshish(&t1);
    dasturlash.talabaQoshish(&t2);
    dasturlash.talabaQoshish(&t3);
    matematika.talabaQoshish(&t1);
    matematika.talabaQoshish(&t4);

    // Kurs ro'yxatlarini chiqarish
    dasturlash.royxatChiqar();
    matematika.royxatChiqar();

    // GPA yangilash
    std::cout << "\n=== GPA YANGILASH ===" << std::endl;
    t2.gpaniYangila(3.7);
    std::cout << t2.ismniOl() << " ning yangi GPA si: " << t2.gpaniOl() << std::endl;

    return 0;
}
```

**Natija:**

```javascript
=== TALABALAR QO'SHISH ===
Ali Valiyev 'C++ Dasturlash' kursiga qo'shildi
Vali Karimov 'C++ Dasturlash' kursiga qo'shildi
Sami Rahimov 'C++ Dasturlash' kursiga qo'shildi
Ali Valiyev 'Oliy Matematika' kursiga qo'shildi
Nodira Aliyeva 'Oliy Matematika' kursiga qo'shildi

=== C++ Dasturlash (5 kredit) ===
Talabalar soni: 3
ID: 101 | Ali Valiyev | GPA: 3.8 (A'lochi)
ID: 102 | Vali Karimov | GPA: 3.5 (A'lochi)
ID: 103 | Sami Rahimov | GPA: 4 (A'lochi)

=== Oliy Matematika (4 kredit) ===
Talabalar soni: 2
ID: 101 | Ali Valiyev | GPA: 3.8 (A'lochi)
ID: 104 | Nodira Aliyeva | GPA: 3.9 (A'lochi)

=== GPA YANGILASH ===
Vali Karimov ning yangi GPA si: 3.7
```

---

## 7-bob. Xulosa va tavsiyalar

### 7.1. Asosiy tushunchalar xulosa jadvali

| **Tushuncha**           | **Tavsifi**                                                             |
| ----------------------- | ----------------------------------------------------------------------- |
| **Sarlavha fayli (.h)** | Deklaratsiya — "nima bor?" (interfeys)                                  |
| **Manba fayli (.cpp)**  | Realizatsiya — "qanday ishlaydi?" (ichki mantiq)                        |
| **`#pragma once`**      | Sarlavha faylini takroriy ulanishdan himoya qilish                      |
| **`#include <...>`**    | Standart kutubxonalarni ulash                                           |
| **`#include "..."`**    | O'z fayllarimizni ulash                                                 |
| **`SinfNomi::`**        | .cpp da metodning qaysi sinfga tegishliligini bildirish                 |
| **Namespace**           | Nomlarni guruhlash, to'qnashuvlarni oldini olish                        |
| **`::`**                | Scope Resolution Operator — sohani aniqlash                             |
| **`using`**             | Namespace ni ochish / qisqartirish                                      |
| **Linker**              | Obyekt fayllarni birlashtirish, deklaratsiya va realizatsiyani bog'lash |

### 7.2. Eng ko'p yo'l qo'yiladigan xatolar

1. **Sinf deklaratsiyasidan keyin nuqtali vergulni unutish** — `.h` faylida `class Talaba { ... }` dan keyin `};` qo'yishni ko'pincha unutishadi. Bu tushunarsiz kompilyatsiya xatolariga olib keladi.
2. **`::`** **operatorini tashlab ketish** — `.cpp` faylida `void malumotniChiqar()` deb yozsangiz, bu oddiy funksiya bo'lib qoladi, sinf metodi emas. To'g'risi: `void Talaba::malumotniChiqar()`.
3. **Maydonlarni** **`.cpp`** **da qayta e'lon qilish** — ba'zi boshlovchilar metod ichida `std::string ism;` deb qayta yozishadi. Maydonlar allaqachon `.h` da e'lon qilingan — `.cpp` da ulardan shunchaki foydalanish kerak.
4. **`#pragma once`** **ni unutish** — sarlavha fayli himoyasiz qolsa, takroriy ulash xatolariga olib keladi.
5. **`.h`** **faylda** **`using namespace std;`** **yozish** — bu header ni ulagan barcha fayllarda nom to'qnashuvlarini keltirib chiqaradi. Sarlavha fayllarida doim `std::string`, `std::cout` deb to'liq yozing.
6. **O'zining header faylini** **`.cpp`** **da ulamaslik** — `Talaba.cpp` da `#include "Talaba.h"` yozmaslik xatolarga olib keladi.

### 7.3. Mustaqil mashqlar

**1-mashq (oson):** `string_utils.h` va `string_utils.cpp` moduli yarating. Unda `kattaHarfga()`, `kichikHarfga()`, `teskariQilish()` funksiyalari bo'lsin. `main.cpp` dan ularni chaqirib sinab ko'ring.

**2-mashq (o'rta):** `Kitob` sinfini modullarga ajrating (`Kitob.h`, `Kitob.cpp`). Maydonlar: nomi, muallif, yili, narxi. Metodlar: malumotChiqar, narxniYangila, eskiMi (50 yildan eski bo'lsa true). Barchasini `Kutubxona` namespace ichiga joylashtiring.

**3-mashq (murakkab):** 6-bobdagi loyihaga `Oqituvchi` sinfini qo'shing (`Oqituvchi.h`, `Oqituvchi.cpp`). Har bir kursga o'qituvchi biriktirilsin. Barchasini `Universitet` namespace ichida tashkil qiling.

**4-mashq (qo'shimcha):** Loyiha tuzilmasini professional ko'rinishga keltiring: sarlavha fayllarini `include/` papkasiga, manba fayllarini `src/` papkasiga ajrating. `CMakeLists.txt` fayli yordamida loyihani quring.
