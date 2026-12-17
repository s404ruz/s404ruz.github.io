---
title: "Murakkab tiplar(Struct va Enum)"
subtitle: "Ma’lumotlarni guruhlash"
course: "dasturlash-2"
kind: "mavzu"
number: 1
slug: "1-mavzu"
notionId: "2f4bf1d8-d31f-8075-ba25-e5f2e2e9cd65"
updated: "2026-12-16T12:36:00.000Z"
---

### Mundarija

1. Ma’lumotlarni guruhlash zarurati — tarqoq o‘zgaruvchilar, parallel massivlar va ularning kamchiliklari, «tushuncha kodda yo‘q» muammosi, yangi tur yaratish g‘oyasi.
2. `struct`: e’lon, obyekt va maydonlarga murojaat — tur va obyekt farqi, e’lon sintaksisi, initsializatsiya usullari, nuqta va `->` operatorlari, nusxalash.
3. `struct` xotirada — `sizeof`, maydonlarning joylashuvi, kompilyator qo‘shadigan bo‘sh baytlar (tekislash va to‘ldirish), maydonlar tartibini optimallash.
4. Strukturalar massivi va funksiyalar — massivni to‘ldirish, qidirish va saralash, qiymat, `&` va `const &` orqali uzatish, strukturani qaytarish, protsedurali yondashuv.
5. Ichma-ich strukturalar — struktura ichida struktura va massiv, e’lon tartibi, ichma-ich initsializatsiya, xotiradagi ko‘rinishi.
6. `enum` va `enum class` — sehrli sonlar muammosi, sanoq turi, qiymatlarni aniq berish, qat’iy tiplangan sanoq, asosiy tur, `switch` bilan ishlash.
7. `union` — umumiy xotirali tur, faol a’zo tushunchasi, faol bo‘lmagan a’zoni o‘qish xavfi, belgili union (`struct` + `enum class` + `union`).
8. Kompleks loyiha: «Olimpiada ishtirokchilari reestri» — barcha vositalarni birlashtiruvchi dastur, `struct` imkoniyatlarining chegaralari va keyingi mavzuga ko‘prik.

---

## 1-bob. Ma’lumotlarni guruhlash zarurati

### Bobning maqsadi

Ushbu bobda bir obyektga tegishli bir nechta qiymatni alohida o‘zgaruvchilar va parallel massivlarda saqlash qanday muammolarga olib kelishi ko‘rib chiqiladi. Muammolarning umumiy sababi aniqlanadi va uning yechimi — dasturchi tomonidan yangi tarkibiy tur yaratish g‘oyasi bilan tanishiladi.

Bob yakunida talaba parallel massivlarning kamchiliklarini misol bilan ko‘rsata olishi, «kompilyator jim turishi dastur to‘g‘riligini anglatmasligini» tushuntira olishi va nima uchun tilga yangi tur kerakligini asoslab bera olishi kerak.

### 1.1. Muammoning qo‘yilishi

Dasturlash 1 fanida biz o‘zgaruvchilar bilan alohida-alohida ishlashni o‘rgandik. Har bir o‘zgaruvchi bitta qiymatni saqlaydi: bitta son, bitta belgi, bitta mantiqiy qiymat. Massivlar esa **bir xil turdagi** ko‘plab qiymatlarni bitta nom ostida saqlash imkonini berdi.

Bu vositalar ko‘p masalalarni yechish uchun yetarli. Endi esa haqiqiy dasturlar duch keladigan vaziyatga o‘tamiz va oldingi bilimlarimiz qayerda yetishmay qolishini aniqlaymiz.

**Masala.** Universitet axborot tizimi har bir talaba haqida quyidagi ma’lumotlarni saqlashi kerak:

- ism-familiya;
- yosh;
- kurs;
- o‘rtacha baho.

Eng tabiiy yechim — har bir ma’lumot uchun alohida o‘zgaruvchi e’lon qilish.

**1-misol. Bitta talaba — to‘rtta o‘zgaruvchi**

```cpp
#include <iostream>
#include <string>

int main() {
    std::string ism = "Aziz Karimov";
    int yosh = 20;
    int kurs = 2;
    double ortacha = 4.3;

    std::cout << ism << ", " << yosh << " yosh, "
              << kurs << "-kurs, o‘rtacha baho: " << ortacha << "\n";
    return 0;
}
```

Natija:

```text
Aziz Karimov, 20 yosh, 2-kurs, o‘rtacha baho: 4.3
```

Dastur to‘g‘ri ishlaydi. Ammo bu yechim faqat **bitta** talaba uchun mos. Masalani kengaytirib guruhni qamrab olsakchi? . Haqiqiy dasturlarda bu muqarrar sodir bo‘ladi.

### 1.2. Masala kengayganda: raqamli nomlar va parallel massivlar

Uchta talabani saqlash kerak bo‘lsa, birinchi xayolga keladigan yechim — o‘zgaruvchi nomlariga tartib raqamini qo‘shish: `ism1`, `yosh1`, `ism2`, `yosh2` va hokazo. Uchta talaba uchun o‘n ikkita o‘zgaruvchi kerak bo‘ladi, yigirma besh kishilik guruh uchun — yuzta. Bunday yondashuv tezda amalda qo‘llab bo‘lmaydigan holga keladi va sikl bilan ishlashga ham imkon bermaydi.

Massivlarni bilganimiz uchun keyingi qadam tabiiy:

**2-misol. Parallel massivlar**

```cpp
#include <iostream>
#include <string>

int main() {
    std::string ism[3]     = {"Aziz Karimov", "Malika Rahimova", "Bobur Aliyev"};
    int         yosh[3]    = {20, 19, 21};
    int         kurs[3]    = {2, 1, 3};
    double      ortacha[3] = {4.3, 4.8, 4.1};

    for (int i = 0; i < 3; i++) {
        std::cout << ism[i] << ", " << yosh[i] << " yosh, "
                  << kurs[i] << "-kurs, baho: " << ortacha[i] << "\n";
    }
    return 0;
}
```

Natija:

```text
Aziz Karimov, 20 yosh, 2-kurs, baho: 4.3
Malika Rahimova, 19 yosh, 1-kurs, baho: 4.8
Bobur Aliyev, 21 yosh, 3-kurs, baho: 4.1
```

Bunday tuzilma **parallel massivlar** deb ataladi: bir necha massiv yonma-yon ishlaydi va bir xil indeks ularning barchasida bitta obyektni bildiradi. `ism[1]`, `yosh[1]`, `kurs[1]` va `ortacha[1]` — barchasi Malika Rahimovaga tegishli.

Ko‘rinishidan masala hal bo‘ldi: talabalar sonini oshirish uchun massiv o‘lchamini o‘zgartirish kifoya, ma’lumotlarni sikl bilan qayta ishlash mumkin. Ammo aslida biz jiddiy muammoni faqat yashirdik.

### 1.3. Parallel massivlarning uchta kamchiligi

#### Birinchi kamchilik: bog‘liqlik faqat dasturchining tasavvurida

`ism[1]` va `yosh[1]` bitta odamga tegishli ekanini kim biladi? **Faqat dasturchi.** Kompilyator nuqtai nazaridan bu to‘rtta mutlaqo mustaqil massiv, ular bir xil o‘lchamga ega, xolos.

Bu nazariy e’tiroz emas. Talabalarni o‘rtacha baho bo‘yicha kamayish tartibida saralash kerak bo‘ldi. Dasturchi shoshilib, faqat baholar massivini saraladi:

**3-misol. Parallel massivni noto‘g‘ri saralash**

```cpp
#include <iostream>
#include <string>

int main() {
    std::string ism[3]     = {"Aziz Karimov", "Malika Rahimova", "Bobur Aliyev"};
    double      ortacha[3] = {4.3, 4.8, 4.1};

    // faqat ortacha massivi kamayish tartibida saralanadi
    for (int i = 0; i < 3; i++) {
        for (int j = i + 1; j < 3; j++) {
            if (ortacha[j] > ortacha[i]) {
                double vaqtincha = ortacha[i];
                ortacha[i] = ortacha[j];
                ortacha[j] = vaqtincha;
            }
        }
    }

    for (int i = 0; i < 3; i++) {
        std::cout << ism[i] << " — " << ortacha[i] << "\n";
    }
    return 0;
}
```

Natija:

```text
Aziz Karimov — 4.8
Malika Rahimova — 4.3
Bobur Aliyev — 4.1
```

Ma’lumot **buzildi**. Aziz Karimovning bahosi aslida 4.3 edi, endi 4.8 bo‘lib qoldi; Malika Rahimovaga esa Azizning 4.3 bahosi o‘tib ketdi. Sababi oddiy: `ortacha` massivi elementlarining o‘rni almashdi, `ism` massivi esa o‘z holicha qoldi. Indekslar bo‘yicha moslik buzildi.

Eng muhim jihatga e’tibor bering:

| Savol                     | Javob    |
| ------------------------- | -------- |
| Kompilyator xato berdimi? | Yo‘q     |
| Ogohlantirish chiqdimi?   | Yo‘q     |
| Dastur to‘xtadimi?        | Yo‘q     |
| Natija to‘g‘rimi?         | **Yo‘q** |

**Kompilyatorning jim turishi dasturning to‘g‘riligini anglatmaydi.** Kompilyator sintaksis va turlarni tekshiradi, ma’noni esa tekshira olmaydi — massivlar orasidagi bog‘liqlik haqida unga hech kim aytmagan. Bunday xato dasturning boshqa qismida, ancha keyin namoyon bo‘ladi va uni topish juda qiyin.

#### Ikkinchi kamchilik: funksiyalarga uzatish qiyinlashadi

Talaba ma’lumotini chiqaruvchi funksiya parallel massivlar sharoitida quyidagicha ko‘rinadi:

```cpp
void chiqar(std::string ism, int yosh, int kurs, double ortacha);
// chaqirilishi:
chiqar(ism[0], yosh[0], kurs[0], ortacha[0]);
```

**Birinchidan, parametrlar soni ko‘p.** Talaba haqida yana guruh, telefon, manzil, tug‘ilgan sana saqlansa, funksiya sakkiz-to‘qqiz parametr qabul qiladi va chaqirishda ularning tartibini adashtirish juda oson. Ayniqsa `yosh` va `kurs` kabi bir xil turdagi parametrlar almashib qolsa, kompilyator buni sezmaydi.

**Ikkinchidan, o‘zgarishga chidamsizlik.** Talabaga «guruh» maydonini qo‘shish uchun yangi massiv e’lon qilinadi, `chiqar` ning parametrlari o‘zgartiriladi, u chaqirilgan **barcha** joylar tuzatiladi va talaba bilan ishlaydigan boshqa **barcha** funksiyalar ham xuddi shunday o‘zgartiriladi. Bitta maydon — o‘nlab o‘zgarish, har biri yangi xato ehtimoli.

#### Uchinchi kamchilik: funksiya bitta talabani qaytara olmaydi

Foydalanuvchidan yangi talaba ma’lumotini so‘rab, uni qaytaruvchi funksiya yozmoqchimiz:

```cpp
??? yangiTalaba() {
    std::string ism;
    int yosh, kurs;
    double ortacha;
    std::cin >> ism >> yosh >> kurs >> ortacha;
    return ???;      // nimani qaytaramiz?
}
```

**`return`** **faqat bitta qiymat qaytara oladi**, bizda esa to‘rtta qiymat bor. Ssilka orqali chiquvchi parametrlar yoki global o‘zgaruvchilar bilan bu cheklovni chetlab o‘tish mumkin, ammo bu kodni murakkablashtiradi va asosiy muammoni hal qilmaydi.

### 1.4. Muammoning haqiqiy sababi va yechim g‘oyasi

Bizning tasavvurimizda **«talaba»** — yaxlit tushuncha: «bu talabani ro‘yxatga qo‘sh», «u talabani o‘chir». Dastur kodida esa talaba **mavjud emas** — kodda faqat to‘rtta o‘zaro bog‘lanmagan o‘zgaruvchi bor.

| Bizning tasavvurimizda | Kodda                       |
| ---------------------- | --------------------------- |
| Bitta talaba           | To‘rtta alohida o‘zgaruvchi |
| Talabalar ro‘yxati     | To‘rtta alohida massiv      |
| Talabani chiqarish     | To‘rt parametrli funksiya   |
| Yangi talaba yaratish  | Ifodalab bo‘lmaydi          |

> 💡 Yaxshi dastur — masala haqidagi tasavvurimizni to‘g‘ridan-to‘g‘ri aks ettiruvchi dasturdir. Agar masalada «talaba» yaxlit tushuncha bo‘lsa, kodda ham u yaxlit bo‘lishi kerak.

Endi allaqachon bilgan narsamizga qaytamiz. `int` — bu tur. U kompilyatorga qancha xotira ajratishni (odatda 4 bayt) va bu baytlarni qanday talqin qilishni (butun son sifatida) aytadi. `double` ham tur: 8 bayt, kasr son. Bu turlar tilda **oldindan mavjud**. Ammo til yaratuvchilari bizning universitetimiz talabasini oldindan bila olmasdi.

_**Yechim**_: **kerakli tur tilda yo‘q bo‘lsa, uni dasturchining o‘zi yaratadi.** C++ bir necha mavjud turni birlashtirib, yangi **tarkibiy** (murakkab) tur e’lon qilish imkonini beradi. Buning uchun `struct` (ing. _structure_ — tuzilma) kalit so‘zi ishlatiladi:

```cpp
struct Talaba {
    std::string ism;
    int         yosh;
    int         kurs;
    double      ortacha;
};
```

Bu yozuv kompilyatorga aytadi: **bundan buyon** **`Talaba`** **degan yangi tur mavjud va u to‘rtta qismdan iborat.** Shu daqiqadan boshlab `Talaba` — `int` yoki `double` bilan bir qatordagi tur: undan o‘zgaruvchi e’lon qilish, massiv yaratish, uni funksiyaga uzatish va funksiyadan qaytarish mumkin.

**4-misol. Uchala kamchilikning hal bo‘lishi**

```cpp
#include <iostream>
#include <string>

struct Talaba {
    std::string ism;
    int         yosh;
    int         kurs;
    double      ortacha;
};

// 2-kamchilik hal bo‘ldi: to‘rtta parametr o‘rniga bitta
void chiqar(const Talaba& t) {
    std::cout << t.ism << ", " << t.yosh << " yosh, "
              << t.kurs << "-kurs, baho: " << t.ortacha << "\n";
}

// 3-kamchilik hal bo‘ldi: funksiya butun talabani qaytaradi
Talaba yarat(std::string ism, int yosh, int kurs, double ortacha) {
    Talaba t{ism, yosh, kurs, ortacha};
    return t;
}

int main() {
    Talaba guruh[3] = {
        {"Aziz Karimov",    20, 2, 4.3},
        {"Malika Rahimova", 19, 1, 4.8},
        yarat("Bobur Aliyev", 21, 3, 4.1)
    };

    // 1-kamchilik hal bo‘ldi: saralashda butun talaba birga ko‘chadi
    for (int i = 0; i < 3; i++) {
        for (int j = i + 1; j < 3; j++) {
            if (guruh[j].ortacha > guruh[i].ortacha) {
                Talaba vaqtincha = guruh[i];
                guruh[i] = guruh[j];
                guruh[j] = vaqtincha;
            }
        }
    }

    for (int i = 0; i < 3; i++) {
        chiqar(guruh[i]);
    }
    return 0;
}
```

Natija:

```text
Malika Rahimova, 19 yosh, 1-kurs, baho: 4.8
Aziz Karimov, 20 yosh, 2-kurs, baho: 4.3
Bobur Aliyev, 21 yosh, 3-kurs, baho: 4.1
```

Endi bitta massiv bor, to‘rtta emas. Har bir element — yaxlit talaba. Saralashda ma’lumot buzilishi **printsipial ravishda mumkin emas**: elementlar almashganda talabaning barcha maydonlari birga ko‘chadi. `Talaba` ga yangi maydon qo‘shilsa, `chiqar` funksiyasining imzosi o‘zgarmaydi. `return` hamon bitta qiymat qaytaradi, ammo endi bu bitta qiymat — butun talaba.

Bu misoldagi har bir yangi yozuv (`t.ism`, `{...}` bilan initsializatsiya, `const Talaba&`) keyingi boblarda batafsil tahlil qilinadi.

### Bob bo‘yicha xulosa

Bir obyektga tegishli qiymatlarni alohida o‘zgaruvchilar yoki parallel massivlarda saqlash uchta muammoga olib keladi: bog‘liqlikni kompilyator bilmaydi va saralash kabi amallarda u jimgina buziladi; funksiyalar ko‘p parametrli va o‘zgarishga chidamsiz bo‘ladi; funksiya bitta obyektni qaytara olmaydi. Barchasining sababi bitta — masaladagi yaxlit tushuncha kodda ifodalanmagan. C++ da bu `struct` yordamida yangi tarkibiy tur yaratish orqali hal qilinadi.

### Nazorat savollari

1. Parallel massivlar deb nimaga aytiladi? Misol keltiring.
2. 3-misolda nima uchun kompilyator ham, dastur ham hech qanday xato bildirmadi?
3. Parallel massivlarda yangi maydon qo‘shish qaysi joylarda o‘zgarish talab qiladi?
4. Funksiyadan bir nechta qiymat qaytarishning qanday yo‘llarini bilasiz va ularning kamchiligi nimada?
5. «Tushuncha kodda ifodalanmagan» degan ibora nimani anglatadi?
6. `int` turi kompilyatorga qanday ikki ma’lumotni beradi? `Talaba` turi-chi?

### Amaliy topshiriqlar

**1-topshiriq.** Uchta kitob haqida (nomi, muallifi, yili, narxi) ma’lumotni parallel massivlarda saqlang va jadval ko‘rinishida chiqaring.

**2-topshiriq.** 1-topshiriqdagi dasturda faqat `narx` massivini o‘sish tartibida saralang. Natijani chiqaring va qaysi kitobning ma’lumoti buzilganini izohlang.

**3-topshiriq.** 2-topshiriqni parallel massivlar bilan **to‘g‘ri** saralang: almashtirishda barcha to‘rtta massivni birga almashtiring. Kod necha satrga uzaydi?

**4-topshiriq.** Kitob ma’lumotini chiqaruvchi to‘rt parametrli funksiya yozing. Chaqirishda nom va muallif o‘rnini ataylab almashtiring — kompilyator xato beradimi?

**5-topshiriq.** 3-topshiriqni `struct Kitob` yordamida qayta yozing va ikki yechimning hajmini solishtiring.

**6-topshiriq.** Hayotdan uchta tushuncha tanlang (masalan, «avtobus reysi», «bank hisobi», «mahsulot»). Har biri uchun qanday maydonlar kerakligini va ularning turini yozing.

## 2-bob. `struct`: e’lon, obyekt va maydonlarga murojaat

### Bobning maqsadi

Ushbu bobda struktura e’lonining sintaksisi, tur va obyekt o‘rtasidagi farq, obyektni yaratish va initsializatsiya qilishning turli usullari hamda maydonlarga nuqta va `->` operatorlari orqali murojaat qilish o‘rganiladi.

Bob yakunida talaba strukturani to‘g‘ri e’lon qila olishi, initsializatsiya usullarining natijasi qanday farq qilishini tushuntira olishi, unutilgan nuqtali vergul kabi tipik xatolarni kompilyator xabaridan tanib olishi va obyektlarni nusxalash qanday ishlashini bilishi kerak.

### 2.1. Tur va obyekt: tubdan farqli ikki tushuncha

`int` turi haqida o‘ylab ko‘ring. Savol: **`int`** **turining o‘zi xotirada joy egallaydimi?**

Yo‘q. `int` — bu ta’rif, qoida. Xotirani `int` turi emas, undan yaratilgan **o‘zgaruvchilar** egallaydi:

```cpp
int a;        // 4 bayt ajratildi
int b;        // yana 4 bayt
```

Xuddi shu qoida `struct` uchun ham amal qiladi. `struct Talaba { ... };` yozuvi **yangi turni ta’riflaydi**: «`Talaba` degan tur bor, u to‘rt qismdan iborat, undan obyekt yaratilsa shuncha joy kerak». Bu yozuvdan keyin xotirada hech narsa paydo bo‘lmaydi. Xotira faqat **obyekt** (turning nusxasi, ya’ni shu turdagi o‘zgaruvchi) yaratilganda ajratiladi:

```cpp
Talaba t1;    // xotira ajratildi
Talaba t2;    // yana bir marta
```

Ushbu farqni tushunmaslik tipik xatoga olib keladi — turga xuddi obyektdek murojaat qilish:

**1-misol. Turga obyekt sifatida murojaat**

```cpp
#include <string>

struct Talaba {
    std::string ism;
};

int main() {
    Talaba.ism = "Aziz";    // XATO: Talaba — tur, obyekt emas
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:8:11: error: expected unqualified-id before ‘.’ token
```

Kompilyator `Talaba` dan keyin obyekt nomini kutgan edi, nuqtani emas. To‘g‘ri yozuv: `Talaba t; t.ism = "Aziz";`

### 2.2. E’lon sintaksisi

Umumiy shakli:

```cpp
struct TurNomi {
    tur1 maydon1;
    tur2 maydon2;
    // ...
};
```

Tarkibiy qismlar:

- `struct` — kalit so‘z;
- `TurNomi` — yaratilayotgan turning nomi (identifikator qoidalariga bo‘ysunadi: harf, raqam va `_`; apostrof yoki bo‘sh joy mumkin emas);
- `{ }` ichida — maydonlar ro‘yxati;
- `;` — **majburiy** nuqtali vergul.

Struktura ichidagi o‘zgaruvchilar **maydon** (ing. _field_) yoki **a’zo** (ing. _member_) deb ataladi.

**Nomlash kelishuvi.** Tur nomi katta harf bilan, obyekt nomi kichik harf bilan boshlanadi: `Talaba talaba;`. Bu majburiy emas, ammo bir qarashda qayerda tur, qayerda obyekt ekani ko‘rinadi. Turga **birlikda** nom bering (`Talaba`, `Kitob`, `Nuqta`): tur bitta obyektni ta’riflaydi, ro‘yxatni emas.

**E’lon qayerga yoziladi.** Odatda `#include` qatorlaridan keyin, `main` dan va uni ishlatadigan funksiyalardan **oldin**. C++ da har qanday nom ishlatilishidan oldin e’lon qilingan bo‘lishi kerak: kompilyator faylni yuqoridan pastga o‘qiydi.

#### Nima uchun yopuvchi qavsdan keyin nuqtali vergul qo‘yiladi

`if`, `for` va funksiya bloklaridan keyin nuqtali vergul qo‘yilmaydi, struktura e’lonidan keyin esa qo‘yiladi. Sababi til grammatikasida: C++ da turni e’lon qilish bilan bir vaqtda undan obyekt yaratish mumkin.

```cpp
struct Nuqta {
    int x;
    int y;
} a, b;           // Nuqta turi va ikkita obyekt: a, b
```

Demak, `}` dan keyin obyektlar ro‘yxati kelishi mumkin va bu ro‘yxat tugaganini kompilyator nuqtali verguldan biladi. Obyekt yaratilmasa ham, e’lon to‘liq e’lon hisoblanadi va `;` bilan yakunlanadi. Bunday qo‘shma yozuvni amaliyotda ishlatmang — u kodni o‘qishni qiyinlashtiradi; uni faqat `;` ning sababini tushunish uchun bilish kifoya.

**2-misol. Unutilgan nuqtali vergul**

```cpp
struct Talaba {
    int yosh;
}

int main() {
    return 0;
}
```

Kompilyator xabari (g++ 13):

```text
main.cpp:3:2: error: expected ‘;’ after struct definition
```

Zamonaviy g++ xatoning joyini aniq ko‘rsatadi va qaysi belgini qo‘yish kerakligini taklif qiladi. Eski kompilyatorlar va C tilining kompilyatori esa ba’zan xatoni keyingi satrda ko‘rsatib, `two or more data types in declaration specifiers` kabi chalkash xabar beradi: ular `int main` ni obyektlar ro‘yxatining davomi deb o‘qiydi. **Amaliy qoida:** struktura e’lonidan keyin tushunarsiz xato chiqsa, avvalo nuqtali vergulni tekshiring.

### 2.3. Obyekt yaratish va initsializatsiya

C++ da strukturadan obyekt yaratishning bir necha usuli bor va ularning **natijasi bir xil emas**.

#### Initsializatsiyasiz e’lon

`Talaba t;` yozuvi xotira ajratadi, ammo maydonlarni to‘ldirmaydi. Natija maydon turiga bog‘liq:

| Maydon turi                     | Holati                                        |
| ------------------------------- | --------------------------------------------- |
| `int`, `double`, `char`, `bool` | **Noaniq** — shu xotirada oldin qolgan bitlar |
| `std::string`                   | Bo‘sh satr (o‘zini o‘zi tayyorlaydi)          |

**3-misol. Initsializatsiyalanmagan maydonlar**

```cpp
#include <iostream>
#include <string>

struct Talaba {
    std::string ism;
    int yosh;
    double ortacha;
};

int main() {
    Talaba t;
    std::cout << "Ism: [" << t.ism << "]\n";
    std::cout << "Yosh: " << t.yosh << "\n";
    std::cout << "Baho: " << t.ortacha << "\n";
    return 0;
}
```

Natija (bitta ishga tushirishda olingan; boshqa kompyuterda, boshqa optimallash darajasida yoki keyingi safar boshqacha bo‘lishi mumkin):

```text
Ism: []
Yosh: 1651076199
Baho: 2.11653e+214
```

Ism bo‘sh chiqdi — bu kutilgan holat. Yosh va baho esa ma’nosiz qiymatlar oldi. Apparat darajasida sabab oddiy: lokal o‘zgaruvchilar **stek**da joylashadi, stek esa oldin chaqirilgan funksiyalar tomonidan ishlatilgan xotira. Kompilyator vaqt tejash uchun bu baytlarni tozalamaydi, shuning uchun `t.yosh` o‘rnida oldingi ishdan qolgan bitlar turadi. C++ standarti bo‘yicha bunday qiymatni o‘qish **aniqlanmagan xatti-harakat** (ing. _undefined behavior_, UB): dastur har qanday natija berishi mumkin.

#### Ro‘yxat bilan initsializatsiya

Eng ishonchli usul — jingalak qavslar ichida qiymatlar ro‘yxatini berish:

```cpp
Talaba t{"Aziz Karimov", 20, 4.3};
Talaba u = {"Malika Rahimova", 19, 4.8};   // natija bir xil
```

**Muhim qoida:** qiymatlar tartibi e’londagi maydonlar tartibiga mos kelishi shart. Kompilyator nomlarga emas, o‘ringa qaraydi. Agar ikki maydon bir xil turda bo‘lsa, ularni almashtirib yozish xato bermaydi:

**4-misol. Initsializatsiya tartibidagi mantiqiy xato**

```cpp
#include <iostream>
#include <string>

struct Talaba {
    std::string ism;
    int         yosh;
    int         kurs;
    double      ortacha;
};

int main() {
    Talaba t{"Aziz", 2, 20, 4.3};   // niyat: 20 yosh, 2-kurs
    std::cout << t.ism << ": " << t.yosh << " yosh, " << t.kurs << "-kurs\n";
    return 0;
}
```

Natija:

```text
Aziz: 2 yosh, 20-kurs
```

Dastur kompilyatsiya qilindi va ishladi, natijada esa ikki yoshli yigirmanchi kurs talabasi hosil bo‘ldi.

#### Qisman va bo‘sh ro‘yxat

Barcha maydonlarni ko‘rsatish shart emas. Ko‘rsatilmagan maydonlar **nol qiymat** oladi: sonlar `0`, satr — bo‘sh satr. Butunlay bo‘sh ro‘yxat `{}` esa barcha maydonlarni nolga tenglaydi.

**5-misol. Qisman va bo‘sh initsializatsiya**

```cpp
#include <iostream>
#include <string>

struct Talaba {
    std::string ism;
    int yosh;
    double ortacha;
};

int main() {
    Talaba a{"Aziz Karimov"};   // yosh va ortacha — 0
    Talaba b{};                 // barcha maydonlar — nol

    std::cout << "a: [" << a.ism << "] " << a.yosh << " " << a.ortacha << "\n";
    std::cout << "b: [" << b.ism << "] " << b.yosh << " " << b.ortacha << "\n";
    return 0;
}
```

Natija:

```text
a: [Aziz Karimov] 0 0
b: [] 0 0
```

Qisman initsializatsiya to‘g‘ri va standart tomonidan kafolatlangan. Shunga qaramay, `-Wextra` bayrog‘i bilan kompilyatsiya qilinganda g++ ogohlantiradi:

```text
main.cpp:11:28: warning: missing initializer for member ‘Talaba::yosh’ [-Wmissing-field-initializers]
main.cpp:11:28: warning: missing initializer for member ‘Talaba::ortacha’ [-Wmissing-field-initializers]
```

Kompilyator dasturchiga «maydonni unutmadingizmi?» deb so‘rayapti. Agar qolgan maydonlarning nol bo‘lishi ataylab qilingan bo‘lsa, ogohlantirishni e’tiborsiz qoldirish mumkin; aks holda u unutilgan maydon kabi xatolarni oldindan ushlashga yordam beradi.

**Amaliy tavsiya:** obyekt yaratilayotganda qiymatlar hali ma’lum bo‘lmasa, `Talaba t;` emas, `Talaba t{};` yozing. Ikki qavs noaniq qiymatlar bilan bog‘liq butun bir xatolar sinfini yo‘q qiladi.

#### Maydonlarning sukut bo‘yicha qiymatlari

C++11 dan boshlab maydonga e’londa boshlang‘ich qiymat berish mumkin:

**6-misol. Sukut bo‘yicha qiymatlar**

```cpp
#include <iostream>
#include <string>

struct Ishtirokchi {
    std::string ism;
    int masalalarSoni = 0;
    int tilKodi = 1;         // 1 — C++
};

int main() {
    Ishtirokchi a;                  // ism bo‘sh, 0, 1
    Ishtirokchi b{"Nodira", 8};     // tilKodi sukut bo‘yicha — 1

    std::cout << "[" << a.ism << "] " << a.masalalarSoni << " " << a.tilKodi << "\n";
    std::cout << "[" << b.ism << "] " << b.masalalarSoni << " " << b.tilKodi << "\n";
    return 0;
}
```

Natija:

```text
[] 0 1
[Nodira] 8 1
```

Bu yerda keng tarqalgan tushunmovchilikka e’tibor bering. `std::string ism = "Aziz";` deb yozgan boshlovchi ko‘pincha «Azizni yaratdim» deb o‘ylaydi. Aslida u qoida belgilagan: «qiymat berilmasa, **har bir** yaratiladigan obyektning ismi Aziz bo‘ladi». Sukut bo‘yicha qiymat — xato emas, balki foydali vosita: u `Ishtirokchi a;` kabi yozuvda ham noaniq qiymat qolmasligini kafolatlaydi. Faqat qiymat haqiqatan ham «odatiy» bo‘lsagina (hisoblagich — 0, til — C++) ishlatilishi kerak.

### 2.4. Maydonlarga murojaat va nusxalash

Obyekt maydonlariga **nuqta operatori** orqali murojaat qilinadi: `obyekt.maydon`. `t.yosh` — oddiy `int` o‘zgaruvchi bilan bir xil huquqqa ega: uni oshirish, hisoblashda ishlatish, solishtirish va `std::cin` bilan kiritish mumkin.

**7-misol. Maydonlar bilan ishlash, obyektlarning mustaqilligi va nusxalash**

```cpp
#include <iostream>
#include <string>

struct Talaba {
    std::string ism;
    int yosh;
    double ortacha;
};

int main() {
    Talaba a{"Aziz", 20, 4.3};
    Talaba b{"Malika", 19, 4.8};

    a.yosh++;                       // oshirish
    a.ortacha = a.ortacha + 0.2;    // hisoblash
    std::cout << "a: " << a.ism << " " << a.yosh << " " << a.ortacha << "\n";
    std::cout << "b: " << b.ism << " " << b.yosh << " " << b.ortacha << "\n";

    Talaba c = a;                   // to‘liq nusxa
    c.ism = "Bobur";
    std::cout << "a.ism = " << a.ism << ", c.ism = " << c.ism << "\n";
    return 0;
}
```

Natija:

```text
a: Aziz 21 4.5
b: Malika 19 4.8
a.ism = Aziz, c.ism = Bobur
```

Har bir obyekt o‘z xotirasiga ega: `a` ni o‘zgartirish `b` ga ta’sir qilmaydi. `Talaba c = a;` yozuvi **barcha maydonlarni** ko‘chiradi; `c` — `a` ning mustaqil nusxasi, unga ishora emas.

Nusxalash (`=`) ishlaydi, ammo **solishtirish (****`==`****) ishlamaydi**:

**8-misol. Strukturalarni solishtirishga urinish**

```cpp
#include <string>

struct Talaba {
    std::string ism;
    int yosh;
};

int main() {
    Talaba a{"Aziz", 20};
    Talaba b{"Aziz", 20};
    if (a == b) {
        return 1;
    }
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:11:11: error: no match for ‘operator==’ (operand types are ‘Talaba’ and ‘Talaba’)
```

Kompilyator ikki talabani qanday solishtirishni bilmaydi: barcha maydonlar bo‘yichami, faqat ism bo‘yichami? Bu qaror dasturchiga tegishli. Hozircha solishtirishni oddiy funksiya bilan yozamiz (4-bob); standart operatorlarga o‘z turimiz uchun ma’no berish keyingi mavzularda (operatorlarni qayta yuklash) o‘rganiladi.

### 2.5. Ko‘rsatkich orqali murojaat: `->` operatori

Dasturlash 1 fanidan ko‘rsatkich (pointer) — boshqa obyektning xotiradagi manzilini saqlovchi o‘zgaruvchi ekani ma’lum. Struktura obyektiga ham ko‘rsatkich olish mumkin. Bunda maydonga murojaat uchun ikki yozuv bor: `(*p).yosh` va uning qisqa, odatiy shakli `p->yosh`.

**9-misol. Ko‘rsatkich orqali maydonga murojaat**

```cpp
#include <iostream>
#include <string>

struct Talaba {
    std::string ism;
    int yosh;
};

int main() {
    Talaba t{"Aziz", 20};
    Talaba* p = &t;          // t ning manzili

    (*p).yosh = 21;          // uzun shakl
    p->ism = "Aziz Karimov"; // qisqa shakl — xuddi shu ma’no

    std::cout << t.ism << ", " << t.yosh << "\n";
    return 0;
}
```

Natija:

```text
Aziz Karimov, 21
```

Qavslar `(*p).yosh` da majburiy: nuqta operatori `*` dan ustun turadi, shuning uchun `*p.yosh` yozuvi «`p.yosh` ni ko‘rsatkich deb ochish» ma’nosini beradi va xato bo‘ladi. `->` operatori aynan shu noqulaylikni yo‘qotish uchun kiritilgan.

### Bob bo‘yicha xulosa

`struct` e’loni yangi turni ta’riflaydi, xotira esa faqat obyekt yaratilganda ajratiladi. E’lon nuqtali vergul bilan tugaydi, chunki `}` dan keyin obyektlar ro‘yxati kelishi mumkin. Initsializatsiyasiz yaratilgan obyektning sonli maydonlari noaniq bo‘ladi; ro‘yxat bilan initsializatsiyada qiymatlar maydonlar tartibida beriladi, ko‘rsatilmagan maydonlar nolga tenglanadi, `{}` esa barchasini nollaydi. Maydonlarga obyekt orqali `.`, ko‘rsatkich orqali `->` bilan murojaat qilinadi. Obyektni `=` bilan nusxalash mumkin, `==` bilan solishtirish esa mumkin emas.

### Nazorat savollari

1. Struktura e’loni xotirada joy egallaydimi? Javobingizni `int` bilan qiyoslab tushuntiring.
2. Nima uchun `struct` e’lonidan keyin nuqtali vergul majburiy?
3. `Talaba t;`, `Talaba t{};` va `Talaba t{"Aziz"};` yozuvlarining natijasi qanday farq qiladi?
4. Initsializatsiyalanmagan `int` maydonda nima uchun «tasodifiy» qiymat turadi?
5. Maydonning sukut bo‘yicha qiymati qachon foydali va qachon chalg‘ituvchi?
6. `p->yosh` va `(*p).yosh` yozuvlari o‘rtasida qanday bog‘liqlik bor? Nima uchun `*p.yosh` noto‘g‘ri?

### Amaliy topshiriqlar

**1-topshiriq.** `Kitob` strukturasini (nomi, muallifi, yili, sahifalar soni) e’lon qiling. Ro‘yxat bilan initsializatsiya qilingan ikkita obyekt yarating va ularni chiqaring.

**2-topshiriq.** `Kitob k;` deb initsializatsiyasiz obyekt yarating va maydonlarini chiqaring. Dasturni bir necha marta ishga tushirib natijalarni solishtiring. So‘ng maydonlarga sukut bo‘yicha qiymat bering va farqni izohlang.

**3-topshiriq.** `Kitob` ga `int nusxalar = 1;` sukut bo‘yicha qiymatli maydon qo‘shing. Uni ko‘rsatmasdan va ko‘rsatib initsializatsiya qilingan obyektlarni chiqaring.

**4-topshiriq.** Foydalanuvchidan nuqtaning `x` va `y` koordinatalarini `std::cin` bilan to‘g‘ridan-to‘g‘ri `Nuqta` obyekti maydonlariga kiriting va nuqtaning koordinata boshigacha bo‘lgan masofasini hisoblang.

**5-topshiriq.** `Kitob` obyektini nusxalang, nusxaning nomini o‘zgartiring va asl obyekt o‘zgarmaganini chiqarib ko‘rsating.

**6-topshiriq.** `Kitob*` ko‘rsatkich orqali kitob yilini 1 ga oshiring. Avval `(*p).` shaklida, so‘ng `->` bilan yozing. Ataylab `*p.yil` deb yozib, kompilyator xabarini o‘qing va izohlang.

## 3-bob. `struct` xotirada: `sizeof` va bo‘sh baytlar

### Bobning maqsadi

Struktura obyekti xotirada qancha joy egallaydi? Maydonlar hajmini qo‘shib chiqsak bo‘ldimi? Ko‘pincha yo‘q, va bu bobda sababini ko‘ramiz. Hajmni `sizeof` operatori bilan o‘lchaymiz, kompilyator maydonlar orasiga nima uchun bo‘sh baytlar qo‘yishini tushunamiz va maydonlar tartibini o‘zgartirib xotirani tejashni o‘rganamiz.

Bob yakunida oddiy struktura hajmini oldindan taxmin qila olishingiz, natijani `sizeof` bilan tekshira olishingiz va maydonlarni qaysi tartibda yozish foydaliroq ekanini tushuntira olishingiz kerak.

### 3.1. Struktura qancha joy egallaydi?

Uchta `int` maydonli `Nuqta` strukturasi bor. `int` 4 bayt bo‘lsa, struktura 12 bayt bo‘lishi kerak. Tekshiramiz.

**1-misol. Struktura hajmi**

```cpp
#include <iostream>

struct Nuqta {
    int x;
    int y;
    int z;
};

int main() {
    std::cout << "sizeof(int)   = " << sizeof(int) << "\n";
    std::cout << "sizeof(Nuqta) = " << sizeof(Nuqta) << "\n";
    return 0;
}
```

Natija:

```text
sizeof(int)   = 4
sizeof(Nuqta) = 12
```

Kutilgandek. C++ standarti maydonlar xotirada **e’lon qilingan tartibda**, ketma-ket joylashishini kafolatlaydi. Birinchi maydon obyektning eng boshida turadi:

```text
bayt:   0  1  2  3   4  5  6  7   8  9 10 11
       [    x     ] [    y     ] [    z     ]
```

Bu yerda maydonlar orasida bo‘shliq yo‘q. Lekin har doim ham shunday bo‘lavermaydi.

### 3.2. 13 bayt kutdik, 24 chiqdi

Maydonlari har xil turdagi strukturani olaylik:

**2-misol. Hajmlar yig‘indisi va** **`sizeof`**

```cpp
#include <iostream>

struct TestNatijasi {
    char   baho;
    double ball;
    int    urinishlar;
};

int main() {
    std::cout << "char:   " << sizeof(char) << " bayt\n";
    std::cout << "double: " << sizeof(double) << " bayt\n";
    std::cout << "int:    " << sizeof(int) << " bayt\n";
    std::cout << "sizeof(TestNatijasi) = " << sizeof(TestNatijasi) << "\n";
    return 0;
}
```

Natija (x86-64, g++ 13):

```text
char:   1 bayt
double: 8 bayt
int:    4 bayt
sizeof(TestNatijasi) = 24
```

1 + 8 + 4 = 13 bayt bo‘lishi kerak edi, struktura esa 24 bayt egalladi. Qolgan 11 bayt qayerdan keldi?

### 3.3. Bo‘sh baytlar nima uchun kerak

Protsessor xotiradan ma’lumotni bittalab bayt bilan emas, bir necha baytli bo‘laklar bilan o‘qiydi. 8 baytli `double` uchun eng qulay joy — manzili 8 ga bo‘linadigan joy: shunda son bitta bo‘lak ichida to‘liq turadi va bir urinishda o‘qiladi. Agar u ikki bo‘lak chegarasini kesib o‘tsa, protsessor ikki marta o‘qib, qismlarni ulashiga to‘g‘ri keladi, ba’zi protsessorlar esa buni umuman qila olmaydi.

Shuning uchun kompilyator har bir maydonni o‘ziga qulay joyga qo‘yadi: `int` ni 4 ga, `double` ni 8 ga bo‘linadigan joyga. Bu **tekislash** (ing. _alignment_) deyiladi. Maydonlar orasida bo‘sh qolgan baytlar esa **to‘ldirish** (ing. _padding_) deyiladi.

Avtoturargohni tasavvur qiling: katta yuk mashinasi faqat katta joyga turadi. Oldinda kichik mashina turgan bo‘lsa va uning yonida bir oz bo‘sh joy qolsa ham, yuk mashinasi u yerga sig‘maydi va keyingi katta joyga o‘tadi. Kichik mashina yonidagi joy bo‘sh qoladi.

`TestNatijasi` xotirada shunday joylashadi:

```text
bayt:   0     1 ... 7     8 ... 15       16 ... 19      20 ... 23
      [baho] [ bo‘sh  ]  [   ball   ]  [ urinishlar ]  [  bo‘sh   ]
```

`baho` 1 bayt oldi. `ball` 8 ga bo‘linadigan joydan boshlanishi uchun undan keyin 7 bayt bo‘sh qoldi. `urinishlar` 16-baytdan boshlandi, u 4 ga bo‘linadi, bu yetarli. Oxirida yana 4 bayt qo‘shildi: struktura massivda turganda keyingi elementning `ball` maydoni ham qulay joyga tushishi uchun struktura hajmi eng katta maydon hajmiga (8 ga) karrali qilinadi. Jami 1 + 7 + 8 + 4 + 4 = **24 bayt**, shundan 11 bayt bo‘sh.

Talabalar ko‘pincha «kompilyator xotirani isrof qilyapti» deb o‘ylaydi. Aslida u tezlik uchun ozgina joyni qurbon qilyapti. Aniq qoidalar kompyuterga va kompilyatorga bog‘liq, shuning uchun raqamlarni yodlamang, `sizeof` bilan tekshiring.

### 3.4. Maydonlar tartibini almashtirsak

Bo‘sh baytlar soni maydonlar tartibiga bog‘liq. Amaliy qoida: **katta maydonlarni oldinga, kichiklarini oxiriga yozing.**

**3-misol. Bir xil maydonlar — turli tartib**

```cpp
#include <iostream>

struct TestNatijasi {
    char   baho;
    double ball;
    int    urinishlar;
};

struct OptimalNatija {
    double ball;
    int    urinishlar;
    char   baho;
};

int main() {
    std::cout << "TestNatijasi:  " << sizeof(TestNatijasi) << " bayt\n";
    std::cout << "OptimalNatija: " << sizeof(OptimalNatija) << " bayt\n";

    const long long N = 1000000;
    std::cout << "Million yozuv: " << N * sizeof(TestNatijasi) << " va "
              << N * sizeof(OptimalNatija) << " bayt\n";
    return 0;
}
```

Natija:

```text
TestNatijasi:  24 bayt
OptimalNatija: 16 bayt
Million yozuv: 24000000 va 16000000 bayt
```

`OptimalNatija` da `ball` 0–7, `urinishlar` 8–11, `baho` 12-baytda turadi, oxirida 3 bayt bo‘sh qoladi, jami 16 bayt. Bitta yozuvda 8 bayt, million yozuvda 8 000 000 bayt (≈ 7,6 MiB) tejaldi, va bunga faqat satrlar o‘rnini almashtirish orqali erishildi.

**Eslatma.** Optimallashni kodning o‘qilishi hisobiga qilmang. Yuzlab obyektli dasturda 8 bayt ahamiyatsiz; millionlab yozuvlar, tarmoq paketlari yoki kichik qurilmalar xotirasida esa bu muhim.

### 3.5. `std::string` maydonli struktura hajmi

1-bobdagi `Talaba` strukturasida `std::string` maydoni bor. Uning hajmi qancha?

**4-misol. Satr maydonining hajmi**

```cpp
#include <iostream>
#include <string>

struct Talaba {
    std::string ism;
    int         yosh;
    int         kurs;
    double      ortacha;
};

int main() {
    Talaba t{"Abdurahmonov Abdulazizxon Abdurashidovich", 20, 2, 4.3};
    std::cout << "sizeof(std::string) = " << sizeof(std::string) << "\n";
    std::cout << "sizeof(Talaba)      = " << sizeof(Talaba) << "\n";
    std::cout << "ism uzunligi        = " << t.ism.size() << " belgi\n";
    std::cout << "sizeof(t)           = " << sizeof(t) << "\n";
    return 0;
}
```

Natija (g++ 13, libstdc++, x86-64):

```text
sizeof(std::string) = 32
sizeof(Talaba)      = 48
ism uzunligi        = 41 belgi
sizeof(t)           = 48
```

Ism 41 belgidan iborat bo‘lsa ham, `sizeof(t)` 48 bo‘lib qoldi. Sababi: `sizeof` kompilyatsiya vaqtida hisoblanadi va faqat struktura ichidagi qat’iy qismni o‘lchaydi. `std::string` obyekti o‘zida matnning o‘zini emas, uning manzili, uzunligi va sig‘imini saqlaydi (libstdc++ da jami 32 bayt). Qisqa matnlar shu 32 bayt ichiga joylanadi, uzunlari esa xotiraning boshqa joyida (dinamik xotirada) saqlanadi. Demak, `Talaba` obyekti = 32 (satr boshqaruvchisi) + 4 + 4 + 8 = 48 bayt, matn esa — undan tashqarida.

Bu turli kompilyatorlarda farq qiladi (masalan, MSVC da `sizeof(std::string)` 32 yoki 40), shuning uchun bu raqamlarni yodlash emas, tushunish kerak.

### Bob bo‘yicha xulosa

Struktura maydonlari xotirada e’lon tartibida joylashadi. Protsessor sonlarni o‘ziga qulay joydan tezroq o‘qigani uchun kompilyator har bir maydonni shunday joyga qo‘yadi (tekislash) va maydonlar orasiga hamda struktura oxiriga bo‘sh baytlar qo‘shadi (to‘ldirish). Natijada `sizeof` maydonlar hajmlari yig‘indisidan katta bo‘lishi mumkin. Katta maydonlarni oldinga, kichiklarini oxiriga yozish bo‘sh baytlarni kamaytiradi. `std::string` maydoni matnni emas, uni boshqaruvchi qat’iy hajmli qismni saqlaydi.

### Nazorat savollari

1. Nima uchun `sizeof(TestNatijasi)` 13 emas, 24 ga teng?
2. Tekislash va to‘ldirish nima? Ular bir-biri bilan qanday bog‘liq?
3. Nima uchun protsessorga `double` ni 8 ga bo‘linadigan joydan o‘qish qulayroq?
4. Struktura oxiriga ham bo‘sh baytlar nima uchun qo‘shiladi? Massiv misolida tushuntiring.
5. Maydonlar tartibini qanday tanlash bo‘sh baytlarni kamaytiradi?
6. Nima uchun ism uzunligidan qat’i nazar `sizeof(Talaba)` o‘zgarmaydi?

### Amaliy topshiriqlar

**1-topshiriq.** `struct A { char c; int i; char d; };` va `struct B { char c; char d; int i; };` uchun hajmlarni avval qog‘ozda hisoblang, so‘ng `sizeof` bilan tekshiring.

**2-topshiriq.** 1-topshiriqdagi `A` va `B` uchun 3.3-bo‘limdagi kabi chizma chizing: qaysi baytda qaysi maydon turadi va qayerda bo‘sh baytlar qoladi.

**3-topshiriq.** `bool`, `double`, `short`, `char`, `int` maydonli struktura yarating. Mumkin bo‘lgan eng kichik hajmga erishadigan tartibni toping va natijani `sizeof` bilan isbotlang.

**4-topshiriq.** `OptimalNatija` turidagi 4 elementli massiv yarating. `sizeof` bilan massiv hajmi aniq 4 × `sizeof(OptimalNatija)` ekanini, ya’ni elementlar orasida qo‘shimcha bo‘shliq yo‘qligini ko‘rsating.

**5-topshiriq.** `sizeof(std::string)` ni o‘z kompyuteringizda tekshiring. 0, 10, 15, 16 va 100 belgili satrlar uchun `s.capacity()` qiymatini chiqaring va qaysi uzunlikdan boshlab matn alohida xotiraga ko‘chishini taxmin qiling.

**6-topshiriq.** Tarmoq sensoridan keladigan yozuv uchun struktura loyihalang: sensor raqami (`short`), harorat (`float`), vaqt belgisi (`long long`), holat (`char`). Million yozuv uchun yomon va yaxshi tartibdagi xotira sarfini hisoblang.

## 4-bob. Strukturalar massivi va funksiyalar

### Bobning maqsadi

Ushbu bobda strukturalar massivini yaratish, to‘ldirish va qayta ishlash (qidirish, saralash, statistikani hisoblash), strukturani funksiyaga qiymat, ssilka va konstant ssilka orqali uzatish hamda funksiyadan qaytarish o‘rganiladi. Har bir uzatish usulining xotira va tezlik nuqtai nazaridan narxi tahlil qilinadi.

Bob yakunida talaba strukturalar massivi ustida ishlaydigan funksiyalar to‘plamini yoza olishi, har bir funksiya uchun to‘g‘ri uzatish usulini asoslab tanlay olishi va «protsedurali yondashuv» tushunchasini izohlay olishi kerak.

### 4.1. Strukturalar massivi

Strukturalar massivi oddiy massivdek e’lon qilinadi: `Talaba guruh[25];`. Har bir element — to‘laqonli `Talaba` obyekti, unga `guruh[i]` orqali, maydoniga esa `guruh[i].ism` orqali murojaat qilinadi.

Xotirada strukturalar massivi — `sizeof(Talaba)` o‘lchamli bloklarning uzluksiz ketma-ketligi: `guruh[0]` ning barcha maydonlari, darhol keyin `guruh[1]` ning barcha maydonlari va hokazo. Bu tartib ing. _array of structures_ (AoS) deb ataladi. Unda bitta obyektning maydonlari doim yonma-yon, shuning uchun bitta talaba bilan ishlaganda protsessor kerakli ma’lumotni xotiradan bir yo‘la o‘qib oladi.

**1-misol. Massivni initsializatsiya qilish va ko‘rib chiqish**

```cpp
#include <iostream>
#include <string>

struct Ishtirokchi {
    std::string ism;
    int masalalar;
    int jarima;      // daqiqalarda
};

int main() {
    const int N = 4;
    Ishtirokchi royxat[N] = {
        {"Azizbek", 5, 120},
        {"Nodira",  8, 95},
        {"Sardor",  8, 140},
        {"Kamola",  3, 40}
    };

    for (int i = 0; i < N; i++) {
        std::cout << i + 1 << ". " << royxat[i].ism << ": "
                  << royxat[i].masalalar << " masala, "
                  << royxat[i].jarima << " daqiqa jarima\n";
    }

    std::cout << "Massiv hajmi: " << sizeof(royxat) << " bayt = "
              << N << " x " << sizeof(Ishtirokchi) << "\n";
    return 0;
}
```

Natija:

```text
1. Azizbek: 5 masala, 120 daqiqa jarima
2. Nodira: 8 masala, 95 daqiqa jarima
3. Sardor: 8 masala, 140 daqiqa jarima
4. Kamola: 3 masala, 40 daqiqa jarima
Massiv hajmi: 160 bayt = 4 x 40
```

E’tibor bering: o‘zgaruvchi nomi `royxat` deb apostrofsiz yozildi. `ro‘yxat` yoki `ro'yxat` kabi nomlar kompilyatsiya xatosiga olib keladi — identifikatorda faqat lotin harflari, raqamlar va `_` bo‘lishi mumkin. O‘zbekcha so‘zlarni identifikatorda tutuq belgisiz yozamiz.

### 4.2. Strukturani funksiyaga uzatish usullari

Dasturlash 1 dan ma’lumki, parametrni uch usulda uzatish mumkin. Strukturalar uchun ularning farqi ayniqsa sezilarli, chunki struktura katta bo‘lishi mumkin.

| Usul                   | Yozuv                     | Nima uzatiladi                        | Asl obyektni o‘zgartira oladimi |
| ---------------------- | ------------------------- | ------------------------------------- | ------------------------------- |
| Qiymat bo‘yicha        | `void f(Talaba t)`        | Butun obyektning nusxasi              | Yo‘q (nusxani o‘zgartiradi)     |
| Ssilka orqali          | `void f(Talaba& t)`       | Asl obyektga ssilka (amalda — manzil) | Ha                              |
| Konstant ssilka orqali | `void f(const Talaba& t)` | Asl obyektga ssilka                   | Yo‘q, kompilyator taqiqlaydi    |

**2-misol. Uch usulning xatti-harakati**

```cpp
#include <iostream>
#include <string>

struct Ishtirokchi {
    std::string ism;
    int masalalar;
};

void qiymatBilan(Ishtirokchi t) {
    t.masalalar += 10;                  // nusxa o‘zgaradi
}

void ssilkaBilan(Ishtirokchi& t) {
    t.masalalar += 10;                  // asl obyekt o‘zgaradi
}

void chiqar(const Ishtirokchi& t) {
    std::cout << t.ism << ": " << t.masalalar << "\n";
}

int main() {
    Ishtirokchi a{"Nodira", 8};

    qiymatBilan(a);
    chiqar(a);

    ssilkaBilan(a);
    chiqar(a);
    return 0;
}
```

Natija:

```text
Nodira: 8
Nodira: 18
```

`qiymatBilan` o‘z nusxasini o‘zgartirdi va funksiya tugashi bilan bu nusxa yo‘qoldi. `ssilkaBilan` esa asl obyekt bilan ishladi.

#### Qaysi usul arzonroq?

Qiymat bo‘yicha uzatishda funksiya chaqirilganda butun struktura nusxalanadi. `Ishtirokchi` da `std::string` bor, demak nusxalashda satr matni ham yangi joyga ko‘chirilishi mumkin: kompyuter yangi xotira ajratadi va matnni harfma-harf ko‘chiradi. Ssilka orqali uzatishda esa funksiyaga faqat obyektning manzili beriladi. Manzil bitta kichik son, shuning uchun struktura qanchalik katta bo‘lmasin, uni uzatish bir xil arzon.

Agar funksiya obyektni o‘zgartirmasligi kerak bo‘lsa, `const` qo‘yiladi. Unda tasodifiy o‘zgartirish kompilyatsiya xatosiga aylanadi:

**3-misol.** **`const`** **himoyasi**

```cpp
#include <string>

struct Ishtirokchi {
    std::string ism;
    int masalalar;
};

void chiqar(const Ishtirokchi& t) {
    t.masalalar = 0;     // tasodifiy o‘zgartirish
}

int main() {
    Ishtirokchi a{"Nodira", 8};
    chiqar(a);
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:9:17: error: assignment of member ‘Ishtirokchi::masalalar’ in read-only object
```

#### Qaysi usulni tanlash kerak

Amaliy qoida «doim ssilka» emas, balki quyidagicha:

- funksiya obyektni **o‘zgartirishi kerak** — `T&`;
- funksiya faqat o‘qiydi va struktura **katta** yoki `std::string` kabi maydonlarga ega — `const T&`;
- funksiya faqat o‘qiydi va struktura **kichik** (bir necha `int`/`double`, taxminan 16 baytgacha, masalan `Nuqta`) — qiymat bo‘yicha uzatish ham normal va ko‘pincha teng darajada tez: bunday strukturani nusxalash manzil uzatishdan deyarli qimmat emas;
- funksiya ichida baribir nusxa kerak (uni o‘zgartirib, natija sifatida ishlatish uchun) — qiymat bo‘yicha.

### 4.3. Strukturani funksiyadan qaytarish

Funksiya struktura qaytarishi mumkin va bu bir necha qiymatni qaytarishning eng toza usuli. Qaytarish odatda arzon: zamonaviy kompilyatorlar natijani to‘g‘ridan-to‘g‘ri chaqiruvchi tomondagi o‘zgaruvchi joyida quradi va ortiqcha nusxa olinmaydi (bu optimallash ing. _return value optimization_, RVO deb ataladi).

**4-misol. Strukturani qaytaruvchi funksiya**

```cpp
#include <iostream>
#include <string>

struct Ishtirokchi {
    std::string ism;
    int masalalar;
    int jarima;
};

Ishtirokchi kiritish() {
    Ishtirokchi t{};
    std::cout << "Ism, masalalar, jarima: ";
    std::cin >> t.ism >> t.masalalar >> t.jarima;
    return t;
}

int main() {
    Ishtirokchi yangi = kiritish();
    std::cout << "Qabul qilindi: " << yangi.ism << ", "
              << yangi.masalalar << " masala, " << yangi.jarima << " daqiqa\n";
    return 0;
}
```

Natija (foydalanuvchi `Javohir 6 110` kiritgan):

```text
Ism, masalalar, jarima: Javohir 6 110
Qabul qilindi: Javohir, 6 masala, 110 daqiqa
```

### 4.4. Strukturalar massivini funksiyaga uzatish

Massiv funksiyaga oddiy massivlardagi kabi uzatiladi: parametr `Ishtirokchi a[]` (yoki `const Ishtirokchi a[]`) va alohida o‘lcham `int n`. Dasturlash 1 dan ma’lumki, massiv funksiyaga nusxalanmaydi — birinchi elementning manzili uzatiladi. Shuning uchun funksiya massiv elementlarini o‘zgartira oladi; faqat o‘qiydigan funksiyalarda `const` qo‘yamiz.

Quyidagi misolda massiv ustida ishlaydigan funksiyalar to‘plami yozilgan: chiqarish, qidirish, ikki ishtirokchini solishtirish, o‘rtacha qiymat va saralash. Olimpiada qoidasi: ko‘proq masala yechgan yuqori turadi, masalalar teng bo‘lsa — jarimasi kam bo‘lgan.

**5-misol. Strukturalar massivi ustida funksiyalar**

```cpp
#include <iostream>
#include <string>

struct Ishtirokchi {
    std::string ism;
    int masalalar;
    int jarima;
};

void jadval(const Ishtirokchi a[], int n) {
    for (int i = 0; i < n; i++) {
        std::cout << i + 1 << ". " << a[i].ism << " — "
                  << a[i].masalalar << " / " << a[i].jarima << "\n";
    }
}

// topilsa indeksni, topilmasa -1 ni qaytaradi
int qidirish(const Ishtirokchi a[], int n, const std::string& ism) {
    for (int i = 0; i < n; i++) {
        if (a[i].ism == ism) {
            return i;
        }
    }
    return -1;
}

// a natijasi b nikidan yaxshimi?
bool yaxshiroq(const Ishtirokchi& a, const Ishtirokchi& b) {
    if (a.masalalar != b.masalalar) {
        return a.masalalar > b.masalalar;
    }
    return a.jarima < b.jarima;
}

double ortachaMasala(const Ishtirokchi a[], int n) {
    int jami = 0;
    for (int i = 0; i < n; i++) {
        jami += a[i].masalalar;
    }
    return static_cast<double>(jami) / n;
}

void saralash(Ishtirokchi a[], int n) {         // const yo‘q: massiv o‘zgaradi
    for (int i = 0; i < n - 1; i++) {
        int eng = i;
        for (int j = i + 1; j < n; j++) {
            if (yaxshiroq(a[j], a[eng])) {
                eng = j;
            }
        }
        if (eng != i) {
            Ishtirokchi vaqtincha = a[i];
            a[i] = a[eng];
            a[eng] = vaqtincha;
        }
    }
}

int main() {
    const int N = 5;
    Ishtirokchi royxat[N] = {
        {"Azizbek", 5, 120},
        {"Nodira",  8, 95},
        {"Sardor",  8, 140},
        {"Kamola",  3, 40},
        {"Javohir", 6, 110}
    };

    std::cout << "O‘rtacha: " << ortachaMasala(royxat, N) << " masala\n";

    int k = qidirish(royxat, N, "Kamola");
    std::cout << "Kamola indeksi: " << k << "\n";
    std::cout << "Ali indeksi: " << qidirish(royxat, N, "Ali") << "\n\n";

    saralash(royxat, N);
    std::cout << "Reyting:\n";
    jadval(royxat, N);
    return 0;
}
```

Natija:

```text
O‘rtacha: 6 masala
Kamola indeksi: 3
Ali indeksi: -1

Reyting:
1. Nodira — 8 / 95
2. Sardor — 8 / 140
3. Javohir — 6 / 110
4. Azizbek — 5 / 120
5. Kamola — 3 / 40
```

Bir necha muhim jihat:

- `yaxshiroq` funksiyasi ikki obyektni solishtirish qoidasini **bir joyda** belgilaydi. 2-bobda `==` ishlamasligini ko‘rgan edik; hozircha bunday qoidalarni oddiy funksiya sifatida yozamiz.
- Saralashda indekslar emas, **butun obyektlar** nusxalanib o‘rin almashadi. `std::string` maydoni bo‘lgani uchun har bir almashtirish uchta to‘liq nusxani anglatadi. Shu sababli tanlash usuli bilan saralash (har o‘tishda ko‘pi bilan bitta almashtirish) bu yerda pufakcha usulidan afzalroq.
- `static_cast&lt;double&gt;(jami) / n` — butun sonlar bo‘linishida kasr qism yo‘qolmasligi uchun.

### 4.5. Protsedurali yondashuv

Yuqoridagi dasturning tuzilishiga e’tibor bering: **ma’lumot** (`struct Ishtirokchi`) bir joyda, uning ustidagi **amallar** (`jadval`, `qidirish`, `saralash`…) esa alohida erkin funksiyalar sifatida yozilgan. Dasturni ma’lumotlar va ularni qayta ishlovchi protseduralar (funksiyalar) to‘plami sifatida tashkil etish **protsedurali yondashuv** deb ataladi.

Bu yondashuv sodda va ko‘p masalalar uchun yetarli. Ammo unda til darajasida «`saralash` funksiyasi aynan `Ishtirokchi` ga tegishli» degan bog‘liqlik yo‘q, va har qanday kod `royxat[i].masalalar = -5;` deb yozishdan to‘xtatilmaydi. Bu masalaga 8-bob oxirida qaytamiz: aynan shu kamchiliklar keyingi mavzudagi obyektga yo‘naltirilgan yondashuvning paydo bo‘lishiga sabab bo‘lgan.

### Bob bo‘yicha xulosa

Strukturalar massivi xotirada `sizeof(T)` o‘lchamli obyektlarning uzluksiz ketma-ketligi bo‘lib, har bir element bilan maydonlari birga ishlanadi. Strukturani funksiyaga qiymat bo‘yicha uzatish uning nusxasini yaratadi, ssilka orqali uzatish esa faqat manzilni beradi. O‘zgartiruvchi funksiyalar `T&`, katta strukturani o‘quvchi funksiyalar `const T&` oladi; kichik strukturalarni qiymat bo‘yicha uzatish ham to‘g‘ri. Funksiya strukturani qaytarishi mumkin va RVO tufayli bu odatda arzon. Massiv funksiyaga manzil sifatida uzatiladi, shuning uchun o‘quvchi funksiyalar `const` bilan himoyalanadi.

### Nazorat savollari

1. Strukturalar massivi xotirada qanday joylashadi? `sizeof(royxat)` qanday hisoblanadi?
2. Qiymat, ssilka va konstant ssilka orqali uzatish o‘rtasidagi farq nimada?
3. Nima uchun `std::string` maydonli strukturani qiymat bo‘yicha uzatish qimmat?
4. Qaysi holatda strukturani qiymat bo‘yicha uzatish maqbul?
5. Massivni funksiyaga uzatganda nima uchun u nusxalanmaydi va bu `const` ga qanday aloqador?
6. Protsedurali yondashuv nima va uning ushbu bobda ko‘rilgan ikki kamchiligini ayting.

### Amaliy topshiriqlar

**1-topshiriq.** `Mahsulot` strukturasi (nomi, narxi, soni) uchun 5 elementli massiv yarating va ombordagi umumiy qiymatni (narx × son yig‘indisi) hisoblovchi funksiya yozing.

**2-topshiriq.** Narxi berilgan chegaradan yuqori bo‘lgan mahsulotlarni chiqaruvchi `void qimmatlar(const Mahsulot a[], int n, double chegara)` funksiyasini yozing.

**3-topshiriq.** Barcha mahsulotlar narxini berilgan foizga oshiruvchi funksiya yozing. Parametr turini qanday tanlaganingizni izohlang.

**4-topshiriq.** Mahsulotlarni avval narx bo‘yicha kamayish, narxlar teng bo‘lsa nom bo‘yicha alifbo tartibida saralang. Solishtirish qoidasini alohida `bool` funksiyaga ajrating.

**5-topshiriq.** Foydalanuvchidan `n` ta mahsulotni o‘qib, massivni to‘ldiruvchi funksiya yozing (bitta mahsulotni o‘qish uchun strukturani qaytaruvchi alohida funksiyadan foydalaning).

**6-topshiriq.** 2-misoldagi `qiymatBilan` va `ssilkaBilan` funksiyalariga obyekt manzilini (`&t`) chiqaruvchi qator qo‘shing va `main` dagi `&a` bilan solishtiring. Natijani nusxa va ssilka tushunchalari orqali izohlang.

## 5-bob. Ichma-ich strukturalar

### Bobning maqsadi

Ushbu bobda bir strukturani boshqa strukturaning maydoni sifatida ishlatish, struktura ichida massiv saqlash, bunday obyektlarni initsializatsiya qilish va ularga murojaat qilish o‘rganiladi. Ichma-ich obyektning xotiradagi ko‘rinishi va e’lonlar tartibiga oid qoidalar ko‘rib chiqiladi.

Bob yakunida talaba murakkab tushunchani mantiqiy qismlarga ajratib, ularni alohida strukturalar sifatida loyihalay olishi, ichma-ich initsializatsiya yozuvini to‘g‘ri qo‘llay olishi va kichik strukturalar ustida qayta ishlatiladigan funksiyalar yoza olishi kerak.

### 5.1. Struktura ichida struktura

Olimpiada ishtirokchisining manzilini saqlash kerak bo‘lsin: viloyat, tuman (shahar). Buni bitta `std::string` ga yozish mumkin, ammo unda «Farg‘ona viloyatidan kelganlarni sanash» kabi so‘rovlar matnni tahlil qilishni talab qiladi. To‘g‘ri yechim — manzilni o‘z maydonlariga ega alohida tushuncha sifatida ajratish. `struct` maydonining turi istalgan to‘liq e’lon qilingan tur, jumladan boshqa struktura bo‘lishi mumkin.

**1-misol. Ichma-ich struktura va zanjirli murojaat**

```cpp
#include <iostream>
#include <string>

struct Manzil {
    std::string viloyat;
    std::string shahar;
};

struct Ishtirokchi {
    std::string ism;
    Manzil      manzil;       // struktura ichida struktura
    int         masalalar;
};

int main() {
    Ishtirokchi t{};
    t.ism = "Sardor";
    t.manzil.viloyat = "Farg‘ona";    // nuqta ikki marta
    t.manzil.shahar  = "Marg‘ilon";
    t.masalalar = 4;

    std::cout << t.ism << " — " << t.manzil.viloyat << ", "
              << t.manzil.shahar << ", " << t.masalalar << " masala\n";
    return 0;
}
```

Natija:

```text
Sardor — Farg‘ona, Marg‘ilon, 4 masala
```

`t.manzil.viloyat` yozuvi chapdan o‘ngga o‘qiladi: `t` obyektining `manzil` maydoni, uning `viloyat` maydoni. Har bir nuqta bir pog‘ona ichkariga olib kiradi.

### 5.2. E’lonlar tartibi

Ichki struktura tashqi strukturadan **oldin** to‘liq e’lon qilingan bo‘lishi shart. Kompilyator `Ishtirokchi` ni o‘qiyotganda uning hajmini hisoblashi kerak, buning uchun esa `Manzil` ning barcha maydonlarini bilishi lozim. Tartib buzilsa:

**2-misol. Ichki struktura keyin e’lon qilingan**

```cpp
#include <string>

struct Ishtirokchi {
    std::string ism;
    Manzil manzil;          // Manzil hali noma’lum
};

struct Manzil {
    std::string viloyat;
};

int main() {
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:5:5: error: ‘Manzil’ does not name a type
```

Xuddi shu sababdan struktura o‘zini o‘zi maydon sifatida saqlay olmaydi: `struct A { A ichki; };` cheksiz hajmli tur bo‘lardi. (O‘ziga ko‘rsatkich saqlash esa mumkin, chunki ko‘rsatkich hajmi ma’lum — bu bog‘langan ro‘yxatlar kabi tuzilmalarning asosi bo‘lib, keyingi mavzularda uchraydi.)

### 5.3. Ichma-ich initsializatsiya va struktura ichida massiv

Ichma-ich obyektni bitta ifoda bilan initsializatsiya qilishda ichki struktura uchun o‘z jingalak qavslari ochiladi. Struktura maydoni massiv ham bo‘lishi mumkin — unda massiv elementlari ham ichki qavslarda beriladi.

**3-misol. Sana, manzil va baholar massivi**

```cpp
#include <iostream>
#include <string>

struct Sana {
    int kun;
    int oy;
    int yil;
};

struct Manzil {
    std::string viloyat;
    std::string shahar;
};

struct Ishtirokchi {
    std::string ism;
    Sana        tugilgan;
    Manzil      manzil;
    int         ballar[5];       // 5 ta masala bo‘yicha ballar
};

void sanaChiqar(const Sana& s) {
    if (s.kun < 10) std::cout << '0';
    std::cout << s.kun << '.';
    if (s.oy < 10) std::cout << '0';
    std::cout << s.oy << '.' << s.yil;
}

int jamiBall(const Ishtirokchi& t) {
    int jami = 0;
    for (int i = 0; i < 5; i++) {
        jami += t.ballar[i];
    }
    return jami;
}

int main() {
    Ishtirokchi t{
        "Malika Rahimova",
        {7, 3, 2007},                   // Sana
        {"Toshkent", "Chilonzor"},      // Manzil
        {100, 100, 70, 0, 40}           // ballar
    };

    std::cout << t.ism << ", tug‘ilgan: ";
    sanaChiqar(t.tugilgan);
    std::cout << ", " << t.manzil.viloyat << "\n";
    std::cout << "3-masala bali: " << t.ballar[2] << "\n";
    std::cout << "Jami ball: " << jamiBall(t) << "\n";
    return 0;
}
```

Natija:

```text
Malika Rahimova, tug‘ilgan: 07.03.2007, Toshkent
3-masala bali: 70
Jami ball: 310
```

Kichik strukturalarni ajratishning yana bir foydasi: `sanaChiqar` funksiyasi faqat `Sana` ni biladi va dasturdagi **har qanday** sana uchun qayta ishlatiladi — tug‘ilgan kun, ro‘yxatdan o‘tgan kun, musobaqa kuni uchun ham. Agar sana uch alohida `int` bo‘lganda, bunday funksiya har safar uchta parametr talab qilardi (1-bobdagi muammo).

Massiv maydonli strukturaning e’tiborga molik xususiyati: oddiy massivni `=` bilan nusxalab bo‘lmaydi, ammo massiv **struktura ichida** bo‘lsa, struktura nusxalanganda massiv ham to‘liq nusxalanadi.

### 5.4. Ichma-ich obyekt xotirada

Ichki struktura tashqi strukturaning ichiga **to‘liq joylashadi** — u alohida joyda saqlanib, unga havola qilinmaydi. 3-bobdagi bo‘sh baytlar qoidasi bu yerda ham ishlaydi: ichki struktura butun bir blok sifatida o‘ziga qulay joyga qo‘yiladi.

**4-misol. Ichma-ich strukturaning hajmi**

```cpp
#include <iostream>

struct Sana {
    int kun;
    int oy;
    int yil;
};

struct Natija {
    char   daraja;      // 'A', 'B', ...
    Sana   sana;
    double ball;
};

int main() {
    std::cout << "sizeof(Sana)   = " << sizeof(Sana) << "\n";
    std::cout << "sizeof(Natija) = " << sizeof(Natija) << "\n";
    return 0;
}
```

Natija:

```text
sizeof(Sana)   = 12
sizeof(Natija) = 24
```

`Sana` — 12 bayt. `Natija` ichiga u butunligicha joylashadi: avval `daraja` (1 bayt), keyin 3 bayt bo‘sh joy (`Sana` ichida `int` lar bor, ularga 4 ga bo‘linadigan joy qulay), keyin `sana` (12 bayt), so‘ng `ball` (8 bayt). Jami: 1 + 3 + 12 + 8 = 24 bayt.

### 5.5. Qachon ichma-ich struktura kerak

Ichki strukturaga ajratish quyidagi hollarda o‘zini oqlaydi:

- maydonlar guruhi o‘zi alohida tushuncha bo‘lsa (sana, manzil, koordinata, vaqt oralig‘i);
- shu guruh bir nechta joyda kerak bo‘lsa (`Sana tugilgan, royxatdan;`);
- guruh ustida alohida funksiyalar yoziladigan bo‘lsa (`sanaChiqar`, `yoshHisobla`).

Haddan tashqari maydalash ham zararli: `struct Ism { std::string qiymat; };` kabi bitta maydonli, hech qanday qo‘shimcha ma’no bermaydigan struktura faqat yozuvni uzaytiradi.

### Bob bo‘yicha xulosa

Struktura maydoni boshqa struktura yoki massiv bo‘lishi mumkin; maydonlarga zanjirli nuqta (`t.manzil.viloyat`) va indeks (`t.ballar[2]`) orqali murojaat qilinadi. Ichki struktura tashqisidan oldin e’lon qilinishi shart, chunki kompilyator tashqi strukturaning hajmini bilishi kerak. Initsializatsiyada har bir ichki struktura va massiv uchun o‘z qavslari ochiladi. Ichki obyekt tashqi obyekt ichida to‘liq joylashadi va tekislash qoidalariga bo‘ysunadi. Mustaqil tushunchalarni kichik strukturalarga ajratish ular ustidagi funksiyalarni qayta ishlatish imkonini beradi.

### Nazorat savollari

1. `t.manzil.viloyat` yozuvi qanday o‘qiladi?
2. Nima uchun ichki struktura tashqi strukturadan oldin e’lon qilinishi kerak?
3. Nima uchun struktura o‘z turidagi maydonni saqlay olmaydi, lekin o‘ziga ko‘rsatkich saqlay oladi?
4. Ichma-ich obyektni bitta ifoda bilan qanday initsializatsiya qilinadi?
5. 4-misolda `sana` maydoni nima uchun 1-siljishdan emas, 4-siljishdan boshlandi?
6. Ikki struktura obyektini `=` bilan nusxalaganda ulardagi massiv maydon bilan nima sodir bo‘ladi?

### Amaliy topshiriqlar

**1-topshiriq.** `Nuqta` (`x`, `y`) va `Tortburchak` (chap-yuqori va o‘ng-quyi burchak nuqtalari) strukturalarini yarating. To‘rtburchak yuzini hisoblovchi funksiya yozing.

**2-topshiriq.** `Sana` strukturasi uchun ikki sanani solishtiruvchi `bool oldinmi(const Sana& a, const Sana& b)` funksiyasini yozing.

**3-topshiriq.** `Talaba` strukturasiga `Sana tugilgan` va `double baholar[4]` maydonlarini qo‘shing. 3 talabadan iborat massivni ichma-ich initsializatsiya bilan to‘ldiring va har birining o‘rtacha bahosini chiqaring.

**4-topshiriq.** 3-topshiriqdagi talabalarni yoshi bo‘yicha (katta yoshdagi birinchi) saralang. 2-topshiriqdagi funksiyadan foydalaning.

**5-topshiriq.** `struct Kesma { Nuqta a, b; char nom; };` uchun hajmni oldin qog‘ozda hisoblang (bo‘sh baytlarni ham unutmang), so‘ng `sizeof` bilan tekshiring.

**6-topshiriq.** Massiv maydonli strukturani nusxalang, nusxadagi massiv elementini o‘zgartiring va asl obyekt o‘zgarmaganini ko‘rsating. Xuddi shuni struktura tashqarisidagi oddiy massiv bilan `=` orqali qilishga urinib ko‘ring va kompilyator xabarini izohlang.

## 6-bob. `enum` va `enum class`: cheklangan qiymatlar to‘plami

### Bobning maqsadi

Ushbu bobda faqat oldindan belgilangan qiymatlardan birini qabul qiladigan ma’lumotlarni ifodalash muammosi — «sehrli sonlar» — va uning yechimi bo‘lgan sanoq turlari o‘rganiladi. Oddiy `enum` va zamonaviy `enum class` o‘rtasidagi farq, qiymatlarni aniq berish, asosiy tur, `switch` bilan ishlash va sanoq turini struktura maydoni sifatida qo‘llash ko‘rib chiqiladi.

Bob yakunida talaba sehrli sonlar o‘rniga sanoq turidan foydalana olishi, `enum class` ni nima uchun afzal ko‘rish kerakligini asoslay olishi, uning qiymatini songa va matnga aylantira olishi kerak.

### 6.1. Sehrli sonlar muammosi

Olimpiada platformasida har bir ishtirokchining holatini saqlash kerak:

1. Ro‘yxatdan o‘tgan (musobaqa hali boshlanmagan);
2. Qatnashmoqda;
3. Tugatdi;
4. Chetlatildi (qoida buzgani uchun).

Tajribasiz dasturchi buni butun son bilan ifodalaydi: `int holat = 2;` va izohga «2 — qatnashmoqda» deb yozadi. Bu yondashuvning ikki xavfi bor:

- **Tushunarsizlik.** Bir oydan keyin kodda `if (holat == 3)` ni ko‘rgan dasturchi 3 nimani anglatishini izoh yoki hujjatdan qidirishga majbur. Kod ichida ma’nosi tushuntirilmagan bunday sonlar **sehrli sonlar** (ing. _magic numbers_) deb ataladi.
- **Himoyasizlik.** `holat = 99;` deb yozishdan hech narsa to‘xtatmaydi, garchi bunday holat mavjud bo‘lmasa ham. Bundan tashqari `holat = jarima;` kabi butunlay boshqa ma’noli son ham bemalol o‘zlashtiriladi.

### 6.2. Oddiy `enum`

`enum` (ing. _enumeration_ — sanab o‘tish) — qiymatlari nomlangan butun son konstantalari to‘plamidan iborat tur. Nomlangan qiymatlar **sanoqchilar** (ing. _enumerators_) deb ataladi. Sukut bo‘yicha birinchisi 0, har biri oldingisidan bittaga katta qiymat oladi.

**1-misol. Oddiy enum**

```cpp
#include <iostream>

enum Holat {
    ROYXATDAN_OTGAN,    // 0
    QATNASHMOQDA,       // 1
    TUGATDI,            // 2
    CHETLATILDI         // 3
};

int main() {
    Holat h = QATNASHMOQDA;

    if (h == QATNASHMOQDA) {
        std::cout << "Ishtirokchi musobaqada\n";
    }
    std::cout << "h ning son qiymati: " << h << "\n";
    std::cout << "sizeof(Holat) = " << sizeof(Holat) << "\n";
    return 0;
}
```

Natija:

```text
Ishtirokchi musobaqada
h ning son qiymati: 1
sizeof(Holat) = 4
```

Kod endi o‘zini o‘zi tushuntiradi: `h == QATNASHMOQDA`. Mashina darajasida esa hech narsa o‘zgarmadi: `h` — 4 baytli butun son, sanoqchilar — kompilyatsiya vaqtidagi konstantalar, ular uchun xotira ajratilmaydi. Sanoq turi dastur samaradorligini kamaytirmasdan ma’no qo‘shadi.

Oddiy `enum` son o‘zlashtirishdan qisman himoya qiladi: `Holat h = 99;` kompilyatsiya xatosi (`invalid conversion from ‘int’ to ‘Holat’`). Ammo uning eski C tilidan qolgan ikki jiddiy kamchiligi bor.

#### Birinchi kamchilik: nomlar tashqi sohaga «oqib chiqadi»

Oddiy `enum` sanoqchilari tur ichida emas, uni o‘rab turgan sohada (bu yerda — butun fayl miqyosida) e’lon qilinadi. Natijada ikki turli sanoq turida bir xil nom ishlatib bo‘lmaydi:

**2-misol. Nomlar to‘qnashuvi**

```cpp
enum Ulanish  { KUTILMOQDA, ULANDI, UZILDI };
enum Musobaqa { KUTILMOQDA, BOSHLANDI, YAKUNLANDI };

int main() {
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:2:17: error: ‘KUTILMOQDA’ conflicts with a previous declaration
```

#### Ikkinchi kamchilik: yashirin songa aylanish

Oddiy `enum` qiymati kerak bo‘lganda **avtomatik** `int` ga aylanadi. Shuning uchun ma’nosiz ifodalar ham xatosiz kompilyatsiya qilinadi:

**3-misol. Ma’nosiz, lekin kompilyatsiya bo‘ladigan kod**

```cpp
#include <iostream>

enum Holat { ROYXATDAN_OTGAN, QATNASHMOQDA, TUGATDI, CHETLATILDI };
enum Rang  { QIZIL, SARIQ, YASHIL };

int main() {
    Holat h = TUGATDI;
    int x = QATNASHMOQDA + TUGATDI;       // holatlarni qo‘shish?
    bool g = (h == YASHIL);                // holatni rang bilan solishtirish?

    std::cout << x << " " << g << "\n";
    return 0;
}
```

Natija:

```text
3 1
```

Dastur kompilyatsiya qilindi va ishladi. g++ faqat turli sanoq turlarini solishtirishga ogohlantirish berdi:

```text
main.cpp:9:17: warning: comparison between ‘enum Holat’ and ‘enum Rang’ [-Wenum-compare]
```

Holatlarni qo‘shish (`QATNASHMOQDA + TUGATDI = 3`) esa hech qanday ogohlantirishsiz o‘tdi. Ogohlantirish — xato emas: u e’tibordan chetda qolishi mumkin, dastur esa baribir yig‘iladi.

### 6.3. `enum class` — qat’iy tiplangan sanoq

C++11 standartida ikkala kamchilikni yo‘qotuvchi `enum class` kiritilgan. Bu yerda `class` so‘zi «sanoq turi» ma’nosida ishlatiladi; u keyingi mavzularda o‘rganiladigan sinflar bilan aralashtirilmasligi kerak.

- Sanoqchilar tur ichida yashaydi va ularga tur nomi orqali murojaat qilinadi: `Musobaqa::BOSHLANDI`.
- Qiymat songa ham, boshqa sanoq turiga ham **avtomatik aylanmaydi**.

**4-misol. enum class bilan ishlash**

```cpp
#include <iostream>

enum class Ulanish  { KUTILMOQDA, ULANDI, UZILDI };
enum class Musobaqa { KUTILMOQDA, BOSHLANDI, YAKUNLANDI };   // to‘qnashuv yo‘q

int main() {
    Musobaqa m = Musobaqa::BOSHLANDI;
    Ulanish  u = Ulanish::KUTILMOQDA;

    if (m == Musobaqa::BOSHLANDI) {
        std::cout << "Musobaqa boshlandi\n";
    }
    if (u == Ulanish::KUTILMOQDA) {
        std::cout << "Ulanish kutilmoqda\n";
    }

    // son kerak bo‘lsa — faqat aniq aylantirish bilan
    std::cout << "m ning son qiymati: " << static_cast<int>(m) << "\n";
    return 0;
}
```

Natija:

```text
Musobaqa boshlandi
Ulanish kutilmoqda
m ning son qiymati: 1
```

`enum class` bilan 3-misoldagi xatolar endi kompilyatsiya bosqichida ushlanadi:

**5-misol. Qat’iy tiplash xatolarni ushlaydi**

```cpp
enum class Holat { ROYXATDAN_OTGAN, QATNASHMOQDA, TUGATDI, CHETLATILDI };

int main() {
    Holat h = Holat::TUGATDI;
    int x = h;              // avtomatik songa aylanmaydi
    return x;
}
```

Kompilyator xabari:

```text
main.cpp:5:13: error: cannot convert ‘Holat’ to ‘int’ in initialization
```

Bir nozik jihat: `enum class` qiymatini `std::cout << m` bilan to‘g‘ridan-to‘g‘ri chiqarib bo‘lmaydi (kompilyator `no match for ‘operator<<’` xatosini beradi) — buning uchun `static_cast&lt;int&gt;` yoki 6.5-banddagi kabi matnga aylantiruvchi funksiya kerak.

**Amaliy qoida:** yangi kodda doim `enum class` dan foydalaning. Oddiy `enum` ni eski kodda va C kutubxonalarida uchratasiz.

### 6.4. Qiymatlarni aniq berish va asosiy tur

Sanoqchilarga qiymatni aniq berish mumkin. Bu qiymatlar tashqi tizim bilan mos kelishi kerak bo‘lganda (protokol kodlari, fayl formati, HTTP holat kodlari) foydali:

```cpp
enum class HttpKod { OK = 200, TOPILMADI = 404, SERVER_XATOSI = 500 };
```

Sanoq turi qiymatlari qaysi butun son turida saqlanishini **asosiy tur** (ing. _underlying type_) belgilaydi. Sukut bo‘yicha bu `int`, ammo uni ikki nuqtadan keyin ko‘rsatish mumkin. Bu xotirani tejaydi — ayniqsa sanoq turi millionlab yozuvlar ichida maydon bo‘lganda.

**6-misol. Aniq qiymatlar va asosiy tur**

```cpp
#include <iostream>

enum class HttpKod { OK = 200, TOPILMADI = 404, SERVER_XATOSI = 500 };

enum class Holat : unsigned char {      // 1 baytli asosiy tur
    ROYXATDAN_OTGAN = 1,
    QATNASHMOQDA,                       // 2
    TUGATDI,                            // 3
    CHETLATILDI = 10
};

int main() {
    HttpKod k = HttpKod::TOPILMADI;
    std::cout << "Kod: " << static_cast<int>(k) << "\n";

    std::cout << "TUGATDI = " << static_cast<int>(Holat::TUGATDI)
              << ", CHETLATILDI = " << static_cast<int>(Holat::CHETLATILDI) << "\n";
    std::cout << "sizeof(HttpKod) = " << sizeof(HttpKod)
              << ", sizeof(Holat) = " << sizeof(Holat) << "\n";
    return 0;
}
```

Natija:

```text
Kod: 404
TUGATDI = 3, CHETLATILDI = 10
sizeof(HttpKod) = 4, sizeof(Holat) = 1
```

Aniq qiymat berilmagan sanoqchi oldingisidan bittaga katta bo‘ladi. `static_cast&lt;int&gt;` `unsigned char` asosiy turli qiymatni chiqarishda ayniqsa muhim: aks holda `std::cout` uni **belgi** sifatida chiqarishga urinardi.

### 6.5. `switch` bilan ishlash va matnga aylantirish

Sanoq turi `switch` operatori bilan tabiiy uyg‘unlashadi: har bir sanoqchi — alohida `case`. Bunda g++ ning `-Wall` bayrog‘i foydali yordam beradi: agar `switch` da biror sanoqchi qoldirib ketilgan bo‘lsa, kompilyator ogohlantiradi (`enumeration value ‘…’ not handled in switch`). Yangi holat qo‘shilganda unga ishlov berilmagan barcha joylarni kompilyator o‘zi ko‘rsatadi.

**7-misol. Holatni matnga aylantirish va holatlar o‘tishi**

```cpp
#include <iostream>
#include <string>

enum class Holat { ROYXATDAN_OTGAN, QATNASHMOQDA, TUGATDI, CHETLATILDI };

std::string matn(Holat h) {
    switch (h) {
        case Holat::ROYXATDAN_OTGAN: return "ro‘yxatdan o‘tgan";
        case Holat::QATNASHMOQDA:    return "qatnashmoqda";
        case Holat::TUGATDI:         return "tugatdi";
        case Holat::CHETLATILDI:     return "chetlatildi";
    }
    return "noma’lum";
}

// musobaqa qoidasi: holat faqat oldinga o‘tadi, chetlatilgan qaytmaydi
Holat keyingi(Holat h) {
    switch (h) {
        case Holat::ROYXATDAN_OTGAN: return Holat::QATNASHMOQDA;
        case Holat::QATNASHMOQDA:    return Holat::TUGATDI;
        case Holat::TUGATDI:         return Holat::TUGATDI;
        case Holat::CHETLATILDI:     return Holat::CHETLATILDI;
    }
    return h;
}

int main() {
    Holat h = Holat::ROYXATDAN_OTGAN;
    for (int i = 0; i < 4; i++) {
        std::cout << i << ": " << matn(h) << "\n";
        h = keyingi(h);
    }
    return 0;
}
```

Natija:

```text
0: ro‘yxatdan o‘tgan
1: qatnashmoqda
2: tugatdi
3: tugatdi
```

`switch` dan keyingi `return "noma’lum";` qatori ortiqcha ko‘rinadi, ammo u kerak: `static_cast&lt;Holat&gt;(7)` kabi aniq aylantirish orqali sanoq turida ro‘yxatda yo‘q qiymat ham paydo bo‘lishi mumkin, funksiya esa har qanday holatda qiymat qaytarishi shart.

### 6.6. Sanoq turi struktura maydoni sifatida

Sanoq turlari strukturalar bilan birga ishlatilganda kuchini to‘liq ko‘rsatadi: obyektning holati endi son emas, ma’noli tur.

**8-misol. Holat maydonli ishtirokchi**

```cpp
#include <iostream>
#include <string>

enum class Holat : unsigned char { ROYXATDAN_OTGAN, QATNASHMOQDA, TUGATDI, CHETLATILDI };

struct Ishtirokchi {
    std::string ism;
    int         masalalar;
    Holat       holat;
};

int sanash(const Ishtirokchi a[], int n, Holat h) {
    int soni = 0;
    for (int i = 0; i < n; i++) {
        if (a[i].holat == h) {
            soni++;
        }
    }
    return soni;
}

int main() {
    Ishtirokchi royxat[4] = {
        {"Azizbek", 5, Holat::TUGATDI},
        {"Nodira",  8, Holat::QATNASHMOQDA},
        {"Sardor",  2, Holat::CHETLATILDI},
        {"Kamola",  3, Holat::QATNASHMOQDA}
    };

    std::cout << "Qatnashmoqda: " << sanash(royxat, 4, Holat::QATNASHMOQDA) << "\n";
    std::cout << "Chetlatilgan: " << sanash(royxat, 4, Holat::CHETLATILDI) << "\n";
    std::cout << "sizeof(Ishtirokchi) = " << sizeof(Ishtirokchi) << "\n";
    return 0;
}
```

Natija:

```text
Qatnashmoqda: 2
Chetlatilgan: 1
sizeof(Ishtirokchi) = 40
```

Hajm: 32 (satr) + 4 (`masalalar`) + 1 (`holat`) + 3 (to‘ldirish) = 40 bayt. E’tibor bering: asosiy tur `int` bo‘lganda ham hajm 40 bo‘lardi (32 + 4 + 4) — to‘ldirish bu yerda 1 baytlik tejamni «yutib yuboradi». Kichik asosiy tur foydasi strukturada bir nechta kichik maydon yonma-yon turganda yoki struktura juda kichik bo‘lganda seziladi; buni 3-bobdagi qoidalar bilan har safar tekshirish kerak.

### Bob bo‘yicha xulosa

Faqat oldindan belgilangan qiymatlardan birini qabul qiladigan ma’lumotni butun son bilan ifodalash sehrli sonlarga va himoyasiz kodga olib keladi. Sanoq turi qiymatlarga nom beradi, mashina darajasida esa oddiy butun son bo‘lib qoladi. Oddiy `enum` sanoqchilari tashqi sohaga chiqadi va avtomatik `int` ga aylanadi; `enum class` ikkala kamchilikni yo‘qotadi va yangi kodda afzal ko‘riladi. Sanoqchilarga aniq qiymat va sanoq turiga asosiy tur berish mumkin. `switch` va `-Wall` birgalikda barcha holatlarga ishlov berilganini nazorat qiladi.

### Nazorat savollari

1. «Sehrli son» nima va u qanday ikki muammoni keltirib chiqaradi?
2. Sanoq turidagi o‘zgaruvchi xotirada qanday saqlanadi? Sanoqchilar uchun xotira ajratiladimi?
3. Oddiy `enum` ning ikki kamchiligini misol bilan tushuntiring.
4. `enum class` qiymatini ekranga qanday chiqarish mumkin va nima uchun `std::cout << h` ishlamaydi?
5. Asosiy tur nima va uni qachon ko‘rsatish foydali?
6. Sanoq turi bilan `switch` ishlatilganda `-Wall` qanday yordam beradi?

### Amaliy topshiriqlar

**1-topshiriq.** Hafta kunlari uchun `enum class Kun` yarating. Kunning dam olish kuni ekanini aniqlovchi `bool damOlish(Kun k)` funksiyasini yozing.

**2-topshiriq.** Svetofor ranglari uchun `enum class` va keyingi rangni qaytaruvchi funksiya yozing (qizil → yashil → sariq → qizil). 10 qadamni chiqaring.

**3-topshiriq.** 7-misoldagi `matn` funksiyasidan bitta `case` ni o‘chiring va `-Wall` bilan kompilyatsiya qiling. Ogohlantirishni o‘qing va izohlang.

**4-topshiriq.** `enum class Daraja : unsigned char { A = 'A', B = 'B', C = 'C' };` e’lon qiling. Qiymatni `static_cast&lt;char&gt;` va `static_cast&lt;int&gt;` bilan chiqarib, farqni tushuntiring.

**5-topshiriq.** `Buyurtma` strukturasini (raqam, summa, `enum class BuyurtmaHolati { YANGI, TOLANGAN, YETKAZILDI, BEKOR }`) yarating. 6 ta buyurtmadan iborat massivda har bir holat bo‘yicha buyurtmalar sonini va to‘langan buyurtmalar summasini hisoblang.

**6-topshiriq.** Foydalanuvchi kiritgan son (0–3) ni `Holat` ga aylantiruvchi funksiya yozing. Noto‘g‘ri sonni qanday aniqlaysiz va nima uchun buni `static_cast` dan **oldin** tekshirish kerak?

## 7-bob. `union`: umumiy xotirali tur

### Bobning maqsadi

Ushbu bobda barcha a’zolari bitta xotira sohasini bo‘lishadigan `union` (birlashma) turi o‘rganiladi. `struct` va `union` ning xotiradagi farqi, «faol a’zo» tushunchasi, faol bo‘lmagan a’zoni o‘qish nima uchun xavfli ekanligi va xotirada aslida nima saqlanishi ko‘rib chiqiladi. Yakunda `union` dan xavfsiz foydalanishning asosiy usuli — `struct`, `enum class` va `union` ni birlashtiruvchi belgili union quriladi.

Bob yakunida talaba `union` hajmini aniqlay olishi, qaysi a’zo faolligini doim bilish zarurligini tushuntira olishi va belgili union yordamida bir necha turdagi qiymatlardan birini xavfsiz saqlaydigan dastur yoza olishi kerak.

### 7.1. Muammo: bir vaqtda faqat bitta qiymat kerak

Xotirasi cheklangan qurilma (masalan, kichik IoT datchigi) uchun dastur yozyapmiz. Datchikdan keladigan har bir o‘lchov uch xil ko‘rinishda bo‘lishi mumkin: butun son (impulslar soni), haqiqiy son (harorat) yoki bitta belgi (holat kodi). Hech qachon uchalasi birga kelmaydi.

`struct` bilan ifodalasak, har bir o‘lchov uchala maydon uchun joy egallaydi, garchi faqat bittasi ishlatilsa ham. **`union`** aynan shu holat uchun mo‘ljallangan: uning **barcha a’zolari bitta manzildan boshlanadi** va bitta xotira sohasini bo‘lishadi.

**1-misol. struct va union hajmi**

```cpp
#include <iostream>

struct OlchovS {
    int    butun;
    double kasr;
    char   belgi;
};

union OlchovU {
    int    butun;
    double kasr;
    char   belgi;
};

int main() {
    std::cout << "struct: " << sizeof(OlchovS) << " bayt\n";
    std::cout << "union:  " << sizeof(OlchovU) << " bayt\n";
    return 0;
}
```

Natija:

```text
struct: 24 bayt
union:  8 bayt
```

`struct` da maydonlar ketma-ket (3-bobdagi bo‘sh baytlar bilan) joylashib, 24 bayt egalladi. `union` da esa uchala a’zo bitta joydan boshlanadi va bir xil baytlarni turlicha «ko‘radi». Union hajmi uning **eng katta a’zosi** hajmiga teng (bu yerda `double` — 8 bayt).

### 7.2. Faol a’zo

Union bitta xotira sohasi bo‘lgani uchun unda bir vaqtda **faqat bitta a’zo** ma’noli qiymatga ega bo‘ladi. Oxirgi marta qiymat yozilgan a’zo **faol a’zo** deb ataladi. Boshqa a’zoga yozish oldingi qiymatning bitlarini ustidan yozib yuboradi.

C++ standarti bo‘yicha faol bo‘lmagan a’zoni o‘qish **aniqlanmagan xatti-harakat** (UB): dastur har qanday natija berishi mumkin. Shuning uchun quyidagi misolda biz faqat faol a’zoni o‘qiymiz.

**2-misol. Ustidan yozish**

```cpp
#include <iostream>

union Olchov {
    int   butun;
    float kasr;
};

int main() {
    Olchov o;

    o.butun = 404;                  // faol a’zo — butun
    std::cout << "butun = " << o.butun << "\n";

    o.kasr = 3.14f;                 // endi faol a’zo — kasr, 404 yo‘qoldi
    std::cout << "kasr = " << o.kasr << "\n";

    std::cout << "sizeof(Olchov) = " << sizeof(Olchov) << " bayt\n";
    return 0;
}
```

Natija:

```text
butun = 404
kasr = 3.14
sizeof(Olchov) = 4 bayt
```

Union atigi 4 bayt. `o.kasr = 3.14f;` satri xuddi o‘sha 4 baytga yozildi va 404 dan hech narsa qolmadi: uni saqlash uchun alohida joy yo‘q.

Agar shu payt `o.butun` ni o‘qisak nima chiqardi? 3 ham, 404 ham emas. Butun son va kasr son xotirada butunlay boshqacha kodlanadi: kasr son uchun baytlarda ishora, tartib va raqamlar alohida-alohida saqlanadi. Shuning uchun 3.14 ning baytlarini butun son deb o‘qisak, bir milliarddan katta ma’nosiz son chiqadi (bizning kompyuterimizda 1078523331). Bu «axlat» emas, xuddi shu baytlarning boshqacha talqini, lekin dastur uchun u baribir xato qiymat.

**Asosiy qoida:** union bilan ishlaganda qaysi a’zo faol ekanini dastur **doim bilishi** kerak. Union buni o‘zi eslab qolmaydi.

### 7.3. union a’zolariga qo‘yiladigan cheklov

Union a’zosi `std::string` kabi o‘z xotirasini boshqaradigan tur bo‘lsa, muammo paydo bo‘ladi. Satr obyekti yaratilishida maxsus tayyorlanishi va yo‘q qilinishida o‘zi egallagan xotirani bo‘shatishi kerak. Union esa qaysi a’zo faol ekanini bilmaydi, demak qaysi a’zoni tayyorlash va qaysini yo‘q qilishni ham bila olmaydi.

**3-misol. Satr a’zoli union**

```cpp
#include <string>

union Qiymat {
    int         son;
    std::string matn;
};

int main() {
    Qiymat q;
    q.son = 5;
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:9:12: error: use of deleted function ‘Qiymat::Qiymat()’
main.cpp:5:17: error: union member ‘Qiymat::matn’ with non-trivial ‘std::__cxx11::basic_string<_CharT, _Traits, _Alloc>::basic_string() [with _CharT = char; _Traits = std::char_traits<char>; _Alloc = std::allocator<char>]’
```

Kompilyator bunday union obyektini oddiy usulda yaratishni taqiqladi. Bunday a’zolarni qo‘lda boshqarish usullari mavjud, ammo ular keyingi mavzularda o‘rganiladigan vositalarni (konstruktor va destruktor) talab qiladi. Hozircha qoida: **union a’zolari oddiy turlar bo‘lsin** — butun va haqiqiy sonlar, belgilar, `char` massivlari, sanoq turlari, faqat shunday turlardan iborat strukturalar.

### 7.4. Belgili union: `struct` + `enum class` + `union`

7.2-banddagi qoidani («qaysi a’zo faolligini doim bil») dasturchining xotirasiga emas, ma’lumotning o‘ziga yuklash mumkin. Buning uchun union yoniga faol a’zoni ko‘rsatuvchi **belgi** (ing. _tag_) qo‘yiladi va ikkalasi bitta strukturaga joylanadi. Belgi uchun eng mos tur — oldingi bobdagi `enum class`. Bunday tuzilma **belgili union** (ing. _tagged union_) deb ataladi.

**4-misol. Datchik o‘lchovi uchun belgili union**

```cpp
#include <iostream>

enum class OlchovTuri : unsigned char { IMPULS, HARORAT, HOLAT };

union OlchovQiymati {
    int   impuls;
    float harorat;
    char  holat;
};

struct Olchov {
    OlchovTuri    tur;       // qaysi a’zo faolligini bildiradi
    OlchovQiymati qiymat;
};

// faqat shu funksiyalar orqali yaratamiz: belgi va qiymat doim mos
Olchov impulsOlchov(int n) {
    Olchov o{};
    o.tur = OlchovTuri::IMPULS;
    o.qiymat.impuls = n;
    return o;
}

Olchov haroratOlchov(float t) {
    Olchov o{};
    o.tur = OlchovTuri::HARORAT;
    o.qiymat.harorat = t;
    return o;
}

Olchov holatOlchov(char c) {
    Olchov o{};
    o.tur = OlchovTuri::HOLAT;
    o.qiymat.holat = c;
    return o;
}

void chiqar(const Olchov& o) {
    switch (o.tur) {
        case OlchovTuri::IMPULS:
            std::cout << "impuls:  " << o.qiymat.impuls << "\n";
            break;
        case OlchovTuri::HARORAT:
            std::cout << "harorat: " << o.qiymat.harorat << " C\n";
            break;
        case OlchovTuri::HOLAT:
            std::cout << "holat:   " << o.qiymat.holat << "\n";
            break;
    }
}

int main() {
    Olchov jurnal[4] = {
        impulsOlchov(1520),
        haroratOlchov(23.5f),
        holatOlchov('E'),
        haroratOlchov(-4.25f)
    };

    for (int i = 0; i < 4; i++) {
        chiqar(jurnal[i]);
    }
    std::cout << "sizeof(Olchov) = " << sizeof(Olchov) << "\n";
    return 0;
}
```

Natija:

```text
impuls:  1520
harorat: 23.5 C
holat:   E
harorat: -4.25 C
sizeof(Olchov) = 8
```

Bu yerda `chiqar` funksiyasi hech qachon faol bo‘lmagan a’zoni o‘qimaydi: u avval belgini tekshiradi, so‘ng faqat mos a’zoga murojaat qiladi. Obyektlar esa faqat yordamchi funksiyalar orqali yaratiladi, shuning uchun belgi va qiymat doim mos keladi.

Hajmi: belgi 1 bayt, 3 bayt to‘ldirish (union ichida `int` va `float` bor, tekislash talabi 4), union 4 bayt — jami 8 bayt. Union o‘rniga uchala qiymat uchun alohida maydonli oddiy struktura (`tur`, `impuls`, `harorat`, `holat`) esa 1 + 3 + 4 + 4 + 1 + 3 = 16 bayt egallardi; millionlab o‘lchovlar jurnalida bu xotirani ikki baravar tejaydi.

Belgili unionning bir zaifligi ochiq qolganiga e’tibor bering: hech narsa `o.tur = OlchovTuri::HOLAT;` deb faqat belgini o‘zgartirib, qiymatni eskisicha qoldirishdan to‘xtatmaydi. Belgi va qiymatning mosligini til darajasida kafolatlash keyingi mavzularda (ichki holatni yashirish) mumkin bo‘ladi. Standart kutubxonada bu g‘oyani to‘liq xavfsiz amalga oshiruvchi `std::variant` turi ham bor; u shablonlarga asoslangani uchun keyingi mavzularda o‘rganiladi.

### 7.5. union qayerda ishlatiladi

- **Xotira cheklangan tizimlar**: mikrokontrollerlar, datchiklar — har bir bayt hisobda.
- **Tarmoq protokollari va fayl formatlari**: paket sarlavhasidagi tur maydoniga qarab, qolgan baytlar turli tuzilmalar sifatida talqin qilinadi.
- **Interpretatorlar va hisoblash tizimlari**: o‘zgaruvchi son, matn manzili yoki mantiqiy qiymat bo‘lishi mumkin bo‘lgan tillarning qiymat turini ifodalash.
- **Apparat registrlari** bilan ishlashda bitta registrni ham butun son, ham alohida maydonlar sifatida ko‘rish (bu yerda kompilyatorning qo‘shimcha kafolatlariga tayaniladi va platformaga bog‘liq bo‘ladi).

Oddiy amaliy dasturlarda esa `union` ga kamdan-kam ehtiyoj bo‘ladi: tejaladigan bir necha bayt odatda xavf va murakkablikka arzimaydi.

### Bob bo‘yicha xulosa

`union` ning barcha a’zolari bitta manzildan boshlanadi va bitta xotira sohasini bo‘lishadi; uning hajmi eng katta a’zo hajmiga teng. Bir vaqtda faqat oxirgi yozilgan — faol a’zo ma’noga ega, boshqa a’zoni o‘qish aniqlanmagan xatti-harakat. Union a’zolari oddiy turlar bo‘lishi kerak. Xavfsiz foydalanishning asosiy usuli — faol a’zoni ko‘rsatuvchi `enum class` belgisi va union ni bitta strukturaga birlashtirgan belgili union; unga faqat belgi tekshirilgandan keyin murojaat qilinadi.

### Nazorat savollari

1. `struct` va `union` xotirada qanday farqlanadi? Hajmlari qanday aniqlanadi?
2. Faol a’zo nima? Boshqa a’zoga yozilganda nima sodir bo‘ladi?
3. Nima uchun faol bo‘lmagan a’zoni o‘qish xavfli?
4. 2-misolda `kasr` yozilgandan keyin `butun` o‘qilsa, nima uchun 404 ham, 3 ham emas, ma’nosiz son chiqadi?
5. Nima uchun `std::string` ni oddiy union a’zosi qilib bo‘lmaydi?
6. Belgili union qanday tuzilgan va u qaysi muammoni hal qiladi? Uning qaysi zaifligi ochiq qoladi?

### Amaliy topshiriqlar

**1-topshiriq.** `short`, `double` va `char[10]` a’zoli union yarating. Hajmini avval hisoblang, so‘ng `sizeof` bilan tekshiring.

**2-topshiriq.** 2-misoldagi union ga `char belgi` a’zosini qo‘shing. Union hajmi o‘zgardimi? Har bir a’zoga navbat bilan qiymat yozib, har safar faqat faol a’zoni chiqaring.

**3-topshiriq.** Union ga `int` qiymat yozib, so‘ng `double` a’zosini o‘qiydigan dastur yozing va `-Wall -Wextra` bilan kompilyatsiya qiling. Kompilyator ogohlantirdimi? Bu xatoni kim va qachon sezishi kerakligini izohlang.

**4-topshiriq.** 4-misolga yangi o‘lchov turi — `NAMLIK` (foizda, `unsigned char`) qo‘shing. `switch` dagi `case` ni yozishni ataylab unutib, `-Wall` ogohlantirishini kuzating, so‘ng tuzating.

**5-topshiriq.** Kalkulyator uchun belgili union yarating: qiymat butun son (`long long`) yoki haqiqiy son (`double`) bo‘lsin. Ikki qiymatni qo‘shuvchi funksiya yozing: ikkalasi butun bo‘lsa natija butun, aks holda haqiqiy bo‘lsin.

**6-topshiriq.** 4-misoldagi jurnal uchun har bir turdagi o‘lchovlar sonini va barcha harorat o‘lchovlarining o‘rtachasini hisoblovchi funksiyalar yozing. Funksiyalar union a’zosiga faqat belgini tekshirgandan keyin murojaat qilishiga ishonch hosil qiling.

## 8-bob. Kompleks loyiha: «Olimpiada ishtirokchilari reestri»

### Bobning maqsadi

Ushbu bobda oldingi boblarda o‘rganilgan barcha vositalar — `struct`, ichma-ich strukturalar, strukturalar massivi, funksiyalarga uzatish usullari, `enum class` va belgili `union` — bitta yaxlit dasturda birlashtiriladi. Loyiha talablardan ma’lumotlar modeligacha, modeldan funksiyalargacha bosqichma-bosqich quriladi. Bob oxirida `struct` asosidagi protsedurali yondashuvning chegaralari tahlil qilinadi va keyingi mavzuga ko‘prik quriladi.

Bob yakunida talaba masala matnidan ma’lumotlar modelini ajrata olishi, har bir tushuncha uchun mos tur (struktura, sanoq turi, belgili union) tanlay olishi, ular ustida ishlaydigan funksiyalar to‘plamini yoza olishi va `struct` qaysi muammolarni hal qila olmasligini asoslab bera olishi kerak.

### 8.1. Loyiha talablari

Viloyat dasturlash olimpiadasi uchun ishtirokchilar reestri yaratiladi. Dastur:

1. Har bir ishtirokchi haqida identifikator, ism, tug‘ilgan sana, manzil (viloyat, shahar), dasturlash tili, holat, 5 ta masala bo‘yicha ballar va jarima vaqtini saqlaydi.
2. Ishtirokchilar jadvalini chiqaradi.
3. Identifikator bo‘yicha ishtirokchini topadi.
4. Qoida buzgan ishtirokchini chetlatadi.
5. Reytingni tuzadi: ko‘proq ball to‘plagan yuqorida, ballar teng bo‘lsa — jarimasi kam bo‘lgan; chetlatilganlar reytingda qatnashmaydi.
6. Mukofotlarni taqsimlaydi: 1–3-o‘rinlarga diplom (darajasi bilan), qolgan ishtirokchilardan 150 va undan ko‘p ball olganlarga sertifikat (toifasi bilan: 250 dan ko‘p — «A», aks holda «B»), qolganlarga — mukofot yo‘q.
7. Viloyat bo‘yicha statistikani chiqaradi.

### 8.2. Ma’lumotlar modeli

Talablardan tushunchalarni ajratamiz va har biriga tur tanlaymiz:

| Tushuncha       | Tur                                | Asos                                                                                                                 |
| --------------- | ---------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Sana            | `struct Sana`                      | Uch qiymatdan iborat mustaqil tushuncha, alohida funksiyalarda qayta ishlatiladi (5-bob)                             |
| Manzil          | `struct Manzil`                    | Viloyat bo‘yicha so‘rovlar uchun alohida maydonlar kerak (5-bob)                                                     |
| Dasturlash tili | `enum class Til`                   | Cheklangan qiymatlar to‘plami (6-bob)                                                                                |
| Holat           | `enum class Holat : unsigned char` | Cheklangan to‘plam, holatlar o‘tishi qoidalari bor (6-bob)                                                           |
| Mukofot         | Belgili union: `struct Mukofot`    | Mukofot yo diplom darajasi (son), yo sertifikat toifasi (belgi), yoki umuman yo‘q — bir vaqtda faqat bittasi (7-bob) |
| Ishtirokchi     | `struct Ishtirokchi`               | Yuqoridagilarning barchasini birlashtiradi; ballar — struktura ichidagi massiv                                       |
| Reestr          | `Ishtirokchi royxat[N]`            | Strukturalar massivi (4-bob)                                                                                         |

### 8.3. Dastur kodi

Dastur bitta faylda, mantiqiy qismlarga bo‘lingan holda yozilgan: avval turlar, so‘ng yordamchi funksiyalar, keyin reestr ustidagi amallar va oxirida `main`. Jadval ustunlarini tekislash uchun `&lt;iomanip&gt;` dagi `std::setw` ishlatilgan. U belgilarni emas, baytlarni sanaydi, shuning uchun `o‘`, `g‘` kabi ko‘p baytli UTF-8 belgilar bo‘lishi mumkin bo‘lgan ustunlar (holat, viloyat) qator oxiriga qo‘yilgan.

**1-misol. Olimpiada ishtirokchilari reestri**

```cpp
#include <iostream>
#include <iomanip>
#include <string>

// ===================== Turlar =====================

enum class Til { CPP, PYTHON, JAVA };

enum class Holat : unsigned char { ROYXATDAN_OTGAN, QATNASHMOQDA, TUGATDI, CHETLATILDI };

enum class MukofotTuri : unsigned char { YOQ, DIPLOM, SERTIFIKAT };

struct Sana {
    int kun;
    int oy;
    int yil;
};

struct Manzil {
    std::string viloyat;
    std::string shahar;
};

struct Mukofot {                 // belgili union
    MukofotTuri tur;
    union {
        int  daraja;             // DIPLOM: 1, 2, 3
        char toifa;              // SERTIFIKAT: 'A', 'B'
    } qiymat;
};

const int MASALALAR = 5;

struct Ishtirokchi {
    int         id;
    std::string ism;
    Sana        tugilgan;
    Manzil      manzil;
    Til         til;
    Holat       holat;
    int         ballar[MASALALAR];
    int         jarima;          // daqiqalarda
    Mukofot     mukofot;
};

// ============ Turlarni matnga aylantirish ============

std::string tilMatn(Til t) {
    switch (t) {
        case Til::CPP:    return "C++";
        case Til::PYTHON: return "Python";
        case Til::JAVA:   return "Java";
    }
    return "?";
}

std::string holatMatn(Holat h) {
    switch (h) {
        case Holat::ROYXATDAN_OTGAN: return "ro‘yxatdan o‘tgan";
        case Holat::QATNASHMOQDA:    return "qatnashmoqda";
        case Holat::TUGATDI:         return "tugatdi";
        case Holat::CHETLATILDI:     return "chetlatildi";
    }
    return "?";
}

std::string mukofotMatn(const Mukofot& m) {
    switch (m.tur) {
        case MukofotTuri::YOQ:
            return "-";
        case MukofotTuri::DIPLOM:
            return std::to_string(m.qiymat.daraja) + "-darajali diplom";
        case MukofotTuri::SERTIFIKAT:
            return std::string("sertifikat (") + m.qiymat.toifa + ")";
    }
    return "?";
}

Mukofot mukofotYoq() {
    Mukofot m{};
    m.tur = MukofotTuri::YOQ;
    return m;
}

Mukofot diplom(int daraja) {
    Mukofot m{};
    m.tur = MukofotTuri::DIPLOM;
    m.qiymat.daraja = daraja;
    return m;
}

Mukofot sertifikat(char toifa) {
    Mukofot m{};
    m.tur = MukofotTuri::SERTIFIKAT;
    m.qiymat.toifa = toifa;
    return m;
}

// ============ Bitta ishtirokchi ustidagi amallar ============

int jamiBall(const Ishtirokchi& t) {
    int jami = 0;
    for (int i = 0; i < MASALALAR; i++) {
        jami += t.ballar[i];
    }
    return jami;
}

int yechilganlar(const Ishtirokchi& t) {
    int soni = 0;
    for (int i = 0; i < MASALALAR; i++) {
        if (t.ballar[i] == 100) {
            soni++;
        }
    }
    return soni;
}

// chetlatilganlar har doim oxirida turadi
bool yaxshiroq(const Ishtirokchi& a, const Ishtirokchi& b) {
    bool aChet = (a.holat == Holat::CHETLATILDI);
    bool bChet = (b.holat == Holat::CHETLATILDI);
    if (aChet != bChet) {
        return bChet;
    }
    if (jamiBall(a) != jamiBall(b)) {
        return jamiBall(a) > jamiBall(b);
    }
    return a.jarima < b.jarima;
}

void chetlatish(Ishtirokchi& t) {
    t.holat = Holat::CHETLATILDI;
    t.mukofot = mukofotYoq();
}

// ============ Reestr ustidagi amallar ============

void jadval(const Ishtirokchi a[], int n) {
    std::cout << std::left << std::setw(4) << "ID" << std::setw(18) << "Ism"
              << std::setw(8) << "Til" << std::setw(6) << "Ball"
              << std::setw(8) << "Jarima" << "Holat / viloyat\n";
    for (int i = 0; i < n; i++) {
        std::cout << std::left << std::setw(4) << a[i].id << std::setw(18) << a[i].ism
                  << std::setw(8) << tilMatn(a[i].til) << std::setw(6) << jamiBall(a[i])
                  << std::setw(8) << a[i].jarima
                  << holatMatn(a[i].holat) << " / " << a[i].manzil.viloyat << "\n";
    }
}

Ishtirokchi* topish(Ishtirokchi a[], int n, int id) {
    for (int i = 0; i < n; i++) {
        if (a[i].id == id) {
            return &a[i];
        }
    }
    return nullptr;
}

void saralash(Ishtirokchi a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int eng = i;
        for (int j = i + 1; j < n; j++) {
            if (yaxshiroq(a[j], a[eng])) {
                eng = j;
            }
        }
        if (eng != i) {
            Ishtirokchi vaqtincha = a[i];
            a[i] = a[eng];
            a[eng] = vaqtincha;
        }
    }
}

// massiv saralangan deb hisoblanadi
void mukofotlash(Ishtirokchi a[], int n) {
    int orin = 0;
    for (int i = 0; i < n; i++) {
        if (a[i].holat == Holat::CHETLATILDI) {
            a[i].mukofot = mukofotYoq();
            continue;
        }
        orin++;
        int ball = jamiBall(a[i]);
        if (orin <= 3) {
            a[i].mukofot = diplom(orin);
        } else if (ball >= 150) {
            a[i].mukofot = sertifikat(ball > 250 ? 'A' : 'B');
        } else {
            a[i].mukofot = mukofotYoq();
        }
    }
}

void reyting(const Ishtirokchi a[], int n) {
    int orin = 0;
    for (int i = 0; i < n; i++) {
        if (a[i].holat == Holat::CHETLATILDI) {
            continue;
        }
        orin++;
        std::cout << orin << ". " << std::left << std::setw(18) << a[i].ism
                  << std::setw(5) << jamiBall(a[i]) << "(" << yechilganlar(a[i])
                  << " ta to‘liq, " << a[i].jarima << " daq.)  "
                  << mukofotMatn(a[i].mukofot) << "\n";
    }
}

int viloyatdan(const Ishtirokchi a[], int n, const std::string& viloyat) {
    int soni = 0;
    for (int i = 0; i < n; i++) {
        if (a[i].manzil.viloyat == viloyat) {
            soni++;
        }
    }
    return soni;
}

// ===================== Dastur =====================

int main() {
    const int N = 7;
    Ishtirokchi royxat[N] = {
        {101, "Azizbek Tursunov", {12, 4, 2007}, {"Toshkent", "Chilonzor"},
         Til::CPP, Holat::TUGATDI, {100, 100, 60, 0, 0}, 140, mukofotYoq()},
        {102, "Nodira Karimova", {3, 9, 2008}, {"Farg‘ona", "Marg‘ilon"},
         Til::CPP, Holat::TUGATDI, {100, 100, 100, 40, 0}, 95, mukofotYoq()},
        {103, "Sardor Aliyev", {21, 1, 2007}, {"Samarqand", "Urgut"},
         Til::PYTHON, Holat::TUGATDI, {100, 100, 100, 40, 0}, 130, mukofotYoq()},
        {104, "Kamola Rahimova", {30, 6, 2008}, {"Toshkent", "Yunusobod"},
         Til::JAVA, Holat::TUGATDI, {100, 50, 0, 0, 0}, 40, mukofotYoq()},
        {105, "Javohir Usmonov", {8, 11, 2007}, {"Farg‘ona", "Qo‘qon"},
         Til::CPP, Holat::TUGATDI, {100, 100, 100, 100, 20}, 210, mukofotYoq()},
        {106, "Dilnoza Ergasheva", {15, 2, 2009}, {"Buxoro", "Buxoro"},
         Til::PYTHON, Holat::TUGATDI, {100, 70, 30, 0, 0}, 75, mukofotYoq()},
        {107, "Bekzod Hamidov", {1, 5, 2007}, {"Samarqand", "Samarqand"},
         Til::CPP, Holat::TUGATDI, {100, 100, 100, 100, 100}, 60, mukofotYoq()}
    };

    std::cout << "=== Ishtirokchilar ===\n";
    jadval(royxat, N);

    std::cout << "\n=== Qidiruv ===\n";
    Ishtirokchi* t = topish(royxat, N, 107);
    if (t != nullptr) {
        std::cout << "107: " << t->ism << ", " << t->manzil.viloyat << "\n";
        std::cout << "Hakamlar qarori: tashqi yordamdan foydalangan, chetlatiladi.\n";
        chetlatish(*t);
    }
    std::cout << "999: " << (topish(royxat, N, 999) == nullptr ? "topilmadi" : "topildi") << "\n";

    saralash(royxat, N);
    mukofotlash(royxat, N);

    std::cout << "\n=== Reyting ===\n";
    reyting(royxat, N);

    std::cout << "\n=== Viloyatlar ===\n";
    std::string viloyatlar[] = {"Toshkent", "Farg‘ona", "Samarqand", "Buxoro"};
    for (int i = 0; i < 4; i++) {
        std::cout << viloyatlar[i] << ": " << viloyatdan(royxat, N, viloyatlar[i]) << " nafar\n";
    }

    std::cout << "\nsizeof(Ishtirokchi) = " << sizeof(Ishtirokchi)
              << ", sizeof(Mukofot) = " << sizeof(Mukofot) << "\n";
    return 0;
}
```

Natija:

```text
=== Ishtirokchilar ===
ID  Ism               Til     Ball  Jarima  Holat / viloyat
101 Azizbek Tursunov  C++     260   140     tugatdi / Toshkent
102 Nodira Karimova   C++     340   95      tugatdi / Farg‘ona
103 Sardor Aliyev     Python  340   130     tugatdi / Samarqand
104 Kamola Rahimova   Java    150   40      tugatdi / Toshkent
105 Javohir Usmonov   C++     420   210     tugatdi / Farg‘ona
106 Dilnoza Ergasheva Python  200   75      tugatdi / Buxoro
107 Bekzod Hamidov    C++     500   60      tugatdi / Samarqand

=== Qidiruv ===
107: Bekzod Hamidov, Samarqand
Hakamlar qarori: tashqi yordamdan foydalangan, chetlatiladi.
999: topilmadi

=== Reyting ===
1. Javohir Usmonov   420  (4 ta to‘liq, 210 daq.)  1-darajali diplom
2. Nodira Karimova   340  (3 ta to‘liq, 95 daq.)  2-darajali diplom
3. Sardor Aliyev     340  (3 ta to‘liq, 130 daq.)  3-darajali diplom
4. Azizbek Tursunov  260  (2 ta to‘liq, 140 daq.)  sertifikat (A)
5. Dilnoza Ergasheva 200  (1 ta to‘liq, 75 daq.)  sertifikat (B)
6. Kamola Rahimova   150  (1 ta to‘liq, 40 daq.)  sertifikat (B)

=== Viloyatlar ===
Toshkent: 2 nafar
Farg‘ona: 2 nafar
Samarqand: 2 nafar
Buxoro: 1 nafar

sizeof(Ishtirokchi) = 160, sizeof(Mukofot) = 8
```

### 8.4. Yechim tahlili

- **Bir joyda belgilangan qoidalar.** Reyting qoidasi faqat `yaxshiroq` funksiyasida yozilgan. Uni o‘zgartirish (masalan, jarima vaqtini emas, yechilgan masalalar sonini ikkinchi mezon qilish) faqat shu funksiyani tahrirlashni talab qiladi.
- **To‘g‘ri uzatish usullari.** O‘quvchi funksiyalar `const Ishtirokchi&` va `const Ishtirokchi a[]` oladi; `chetlatish`, `saralash`, `mukofotlash` esa `const` siz — ular ma’lumotni o‘zgartiradi va bu imzosidan ko‘rinib turibdi.
- **Ko‘rsatkich qaytaruvchi qidiruv.** `topish` topilgan elementning manzilini qaytaradi, shuning uchun `chetlatish(*t)` massivdagi asl obyektni o‘zgartiradi. Topilmaganda `nullptr` qaytadi va uni tekshirish chaqiruvchining vazifasi.
- **Belgili union.** `Mukofot` faqat `mukofotYoq`, `diplom`, `sertifikat` funksiyalari orqali yaratiladi va faqat `mukofotMatn` da, belgi tekshirilgandan keyin o‘qiladi. Bu yerda union nomsiz turda e’lon qilingan: `union { ... } qiymat;` — alohida tur nomi kerak bo‘lmaganda shunday yozish mumkin.
- **Xotira.** `Ishtirokchi` 160 bayt egalladi: undagi uchta `std::string` ning boshqaruvchi qismi 96 bayt, 11 bayt esa to‘ldirish (`id` dan keyin 4, `Sana` dan keyin 4, `holat` dan keyin 3). Ism va manzil matnlari 3-bobda ko‘rilganidek bu hajmga kirmaydi.

### 8.5. `struct` imkoniyatlarining chegaralari va keyingi qadam

Dastur ishlaydi va to‘g‘ri natija beradi. Ammo u **faqat barcha funksiyalar qoidalarga rioya qilgandagina** to‘g‘ri ishlaydi. Reestrga yangi dasturchi qo‘shildi va quyidagi kodni yozdi deylik — har bir qator kompilyatsiya qilinadi:

**2-misol. Kompilyatsiya qilinadigan, lekin ma’lumotni buzuvchi kod**

```cpp
#include <iostream>
#include <string>

enum class Holat : unsigned char { ROYXATDAN_OTGAN, QATNASHMOQDA, TUGATDI, CHETLATILDI };
enum class MukofotTuri : unsigned char { YOQ, DIPLOM, SERTIFIKAT };

struct Mukofot {
    MukofotTuri tur;
    union {
        int  daraja;
        char toifa;
    } qiymat;
};

struct Ishtirokchi {
    std::string ism;
    Holat       holat;
    int         ballar[5];
    int         jarima;
    Mukofot     mukofot;
};

int jamiBall(const Ishtirokchi& t) {
    int jami = 0;
    for (int i = 0; i < 5; i++) {
        jami += t.ballar[i];
    }
    return jami;
}

int main() {
    Ishtirokchi t{"Kamola Rahimova", Holat::TUGATDI, {100, 50, 0, 0, 0}, 40, {}};

    t.ballar[2] = 900;                       // 1) masala bali 100 dan oshdi
    t.jarima = -300;                         // 2) manfiy jarima
    t.holat = Holat::ROYXATDAN_OTGAN;        // 3) holat orqaga qaytdi

    t.mukofot.tur = MukofotTuri::SERTIFIKAT; // 4) belgi o‘zgardi,
    t.mukofot.qiymat.daraja = 1;             //    lekin boshqa a’zo yozildi

    Ishtirokchi bosh{};                      // 5) ismsiz, ballsiz ishtirokchi

    std::cout << t.ism << ": " << jamiBall(t) << " ball, jarima " << t.jarima << "\n";
    std::cout << "Bosh ishtirokchi: [" << bosh.ism << "], " << jamiBall(bosh) << " ball\n";
    return 0;
}
```

Natija:

```text
Kamola Rahimova: 1050 ball, jarima -300
Bosh ishtirokchi: [], 0 ball
```

Kompilyator jim, dastur ishladi, natija esa ma’nosiz: 100 balli masaladan 900 ball, manfiy jarima, musobaqani tugatgan ishtirokchi yana «ro‘yxatdan o‘tgan» holatiga qaytgan, sertifikat belgisi qo‘yilib, diplom darajasi yozilgan. Bu holat 1-bobdagi parallel massivlar muammosini eslatadi. U yerda ham kompilyator jim edi, chunki qoida faqat dasturchining boshida yashardi.

Muammolarni umumlashtiramiz:

| № | Muammo                                  | Hozirgi holat                                                                                                                           | Qaysi mavzuda hal bo‘ladi                         |
| - | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| 1 | Ichki qoidalar (invariantlar) himoyasiz | Har qanday kod istalgan maydonni to‘g‘ridan-to‘g‘ri o‘zgartira oladi; tekshiruv har bir funksiyada takrorlanishi kerak                  | Sinf va `private` a’zolar — keyingi mavzu         |
| 2 | Obyekt yaratilishida tekshiruv yo‘q     | `Ishtirokchi bosh{};` — ismsiz, ballsiz obyekt                                                                                          | Konstruktorlar                                    |
| 3 | Ma’lumot va amallar bog‘lanmagan        | `jamiBall`, `chetlatish` — `Ishtirokchi` dan tashqaridagi erkin funksiyalar; ularni topish va qo‘llash dasturchining xotirasiga bog‘liq | Sinf — ma’lumot va u ustidagi amallarning birligi |
| 4 | Standart operatorlar ishlamaydi         | `==` va `&lt;&lt;` o‘rniga `yaxshiroq`, `jadval` kabi funksiyalar                                                                       | Operatorlarni qayta yuklash                       |

1-bobda biz «talaba tushunchasi kodda mavjud emas» degan muammodan boshlagan edik. `struct` uni hal qildi: endi tushunchaning **ma’lumotlari** kodda yaxlit ifodalangan. Ammo haqiqiy tushuncha faqat ma’lumotlardan iborat emas. Ishtirokchining o‘z **xatti-harakati** bor (chetlatilishi, ball olishi) va o‘z **qoidalari** bor (ball 0 dan 100 gacha, holat faqat oldinga o‘tadi). Hozirgi kodda bular struktura tashqarisida yashaydi va hech narsa ularga rioya qilishni majburlamaydi.

Keyingi savol tabiiy ravishda kelib chiqadi:

> ❓ Ma’lumotlarni ular ustidagi amallar bilan til darajasida bog‘lab, ichki qoidalarni buzishni kompilyatsiya xatosiga aylantirish mumkinmi?

Bu savolga javob — **obyektga yo‘naltirilgan dasturlash** va uning asosiy tushunchasi **sinf** — keyingi mavzuda o‘rganiladi.

### 8.6. Mustaqil kompleks topshiriqlar

**1-topshiriq.** Reestrga foydalanuvchi bilan muloqot qiluvchi menyu qo‘shing: 1 — jadval, 2 — qidirish, 3 — chetlatish, 4 — reyting, 0 — chiqish. Menyu bandlarini `enum class` bilan ifodalang.

**2-topshiriq.** Yangi ishtirokchini klaviaturadan kiritish funksiyasini yozing. Kiritilgan har bir ball 0–100 oralig‘ida, sana to‘g‘ri ekanini tekshiring; noto‘g‘ri bo‘lsa qayta so‘rang.

**3-topshiriq.** Har bir dasturlash tili bo‘yicha ishtirokchilar sonini va o‘rtacha ballni hisoblang.

**4-topshiriq.** Har bir masala bo‘yicha nechta ishtirokchi to‘liq (100 ball) yechganini chiqaring va eng qiyin masalani aniqlang.

**5-topshiriq.** Ishtirokchining olimpiada kunidagi (masalan, 2026-yil 15-mart) to‘liq yoshini hisoblovchi `int yosh(const Sana& tugilgan, const Sana& bugun)` funksiyasini yozing va 17 yoshdan kattalarni alohida ro‘yxatga chiqaring.

**6-topshiriq.** `Mukofot` ga yangi tur — pul mukofoti (so‘mda, `long long`) qo‘shing. 1-o‘ringa diplom bilan birga pul mukofoti berilishi kerak bo‘lsa, belgili union bu talabni qondira oladimi? Modelni qanday o‘zgartirasiz?

### 8.7. Yakuniy nazorat savollari

1. Parallel massivlar o‘rniga strukturalar massivini ishlatishning uchta asosiy afzalligini ayting.
2. `sizeof` struktura maydonlari hajmlari yig‘indisidan nima uchun katta bo‘lishi mumkin va buni qanday kamaytirish mumkin?
3. Strukturani funksiyaga uzatishning uch usulidan har birini qachon tanlash kerak?
4. Loyihadagi qaysi tushunchalar alohida struktura, qaysilari sanoq turi va qaysisi belgili union sifatida ifodalangan va nima uchun?
5. `enum class` oddiy `enum` dan qaysi xatolardan himoya qiladi?
6. 2-misolda ko‘rsatilgan muammolarni `struct` va erkin funksiyalar bilan to‘liq hal qilib bo‘lmasligining sababi nimada?

### Bob bo‘yicha xulosa

Loyiha masala tushunchalarini turlarga aylantirishdan boshlandi: mustaqil tushunchalar strukturaga, cheklangan qiymatlar to‘plami sanoq turiga, «bir nechtasidan bittasi» shaklidagi ma’lumot belgili unionga aylandi. Reestr strukturalar massivi sifatida saqlanib, uning ustidagi amallar to‘g‘ri tanlangan uzatish usullariga ega funksiyalar orqali bajarildi. Yakuniy tahlil protsedurali yondashuvning chegarasini ko‘rsatdi: `struct` ma’lumotlarni yaxlit qiladi, lekin ularning qoidalarini himoya qilmaydi va ularni amallar bilan bog‘lamaydi. Bu muammo keyingi mavzuda — sinflar va obyektga yo‘naltirilgan dasturlashda hal qilinadi.
