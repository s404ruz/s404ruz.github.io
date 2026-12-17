---
title: "Obyektga yo‘naltirilgan dasturlash tushunchasi"
subtitle: "Sinf va obyekt. public, private, protected modifikatorlar"
course: "dasturlash-2"
kind: "mavzu"
number: 2
slug: "2-mavzu"
notionId: "338bf1d8-d31f-805b-8fc4-c6d075c3e891"
updated: "2026-12-16T12:36:00.000Z"
---

### Mundarija

1. Protsedurali yondashuvdan obyektga yo‘naltirilgan yondashuvga — 1-dars muammolari, ma’lumot va amallarning ajralganligi, ikki yondashuvni bitta masalada solishtirish, OYD tamoyillari xaritasi.
2. Sinf va obyekt — `class` e’loni, tur va nusxa, obyektlarning mustaqil holati, `struct` va `class` farqi, obyekt xotirada nimani saqlaydi.
3. A’zo o‘zgaruvchilar va a’zo funksiyalar — sinf ichida va tashqarisida ta’riflash, `::` operatori, sukut bo‘yicha qiymatlar, a’zo funksiya qaysi obyekt bilan ishlayotganini qayerdan biladi.
4. Murojaat darajalari: `public`, `private`, `protected` — ichki holatni yopish, invariant, kompilyator tekshiruvi, `private` nima uchun xavfsizlik chegarasi emas.
5. Sinf interfeysi va ichki tuzilishi — nimani ochish va nimani yashirish kerak, yordamchi funksiyalar, ichki tasvirni tashqi kodga ta’sirsiz almashtirish.
6. Kompleks loyiha: «Olimpiada reestri — sinflar bilan» — 1-dars loyihasini sinflarga ko‘chirish, sinflarning hali hal qilmagan muammolari va keyingi mavzuga ko‘prik.

---

## 1-bob. Protsedurali yondashuvdan obyektga yo‘naltirilgan yondashuvga

### Bobning maqsadi

Ushbu bobda 1-dars oxirida qolgan savoldan boshlaymiz: `struct` ma’lumotlarni yaxlit qildi, lekin ularning qoidalarini himoya qilmadi. Bu muammoning ildizi protsedurali yondashuvning o‘zida ekani ko‘rsatiladi. So‘ng bitta masala ikki usulda yechiladi va obyektga yo‘naltirilgan dasturlashning (OYD) asosiy g‘oyasi — ma’lumot va u ustidagi amallarni bitta tur ichida birlashtirish — bilan tanishiladi.

Bob yakunida talaba protsedurali va obyektga yo‘naltirilgan yondashuvlarning farqini kod misolida ko‘rsata olishi, «qoida kimga tegishli?» degan savolga ikki yondashuvda qanday javob berilishini tushuntira olishi va OYD ning to‘rt tamoyili qaysi mavzularda o‘rganilishini bilishi kerak.

### 1.1. 1-darsdan qolgan savol

1-darsning yakuniy loyihasida `Ishtirokchi` strukturasi va uning ustida ishlovchi o‘nlab funksiyalar yozildi. Loyiha ishladi, ammo oxirgi bo‘limda to‘rtta muammo aniqlandi:

1. Har qanday kod istalgan maydonni to‘g‘ridan-to‘g‘ri o‘zgartira oladi: 100 balli masaladan 900 ball, manfiy jarima — kompilyator jim.
2. Obyekt yaratilayotganda qiymatlar tekshirilmaydi: `Ishtirokchi bosh{};` — ismsiz ishtirokchi.
3. Ma’lumot (`Ishtirokchi`) va amallar (`jamiBall`, `chetlatish`) til darajasida bog‘lanmagan.
4. `==` va `&lt;&lt;` operatorlari strukturalar uchun ishlamaydi.

Bu darsda birinchi va uchinchi muammolar hal qilinadi. Ikkinchisi 3-darsda (konstruktorlar), to‘rtinchisi 4-darsda (operatorlarni qayta yuklash) hal qilinadi. Ammo yechimga o‘tishdan oldin muammoning sababini aniqroq ko‘rib chiqamiz. Buning uchun ishtirokchidan ham soddaroq, lekin qoidasi juda aniq bo‘lgan obyektni olamiz — bank hisobini.

### 1.2. Protsedurali yondashuv: ma’lumot bir joyda, amallar boshqa joyda

Bank hisobining qoidasi bitta: **balans hech qachon manfiy bo‘lmaydi**. Hisobga faqat musbat summa qo‘yiladi, hisobdan esa balansdan oshmaydigan summa yechiladi.

1-darsda o‘rganilgan usul bilan yozamiz: ma’lumot uchun struktura, amallar uchun alohida funksiyalar. Qoida funksiyalar ichida tekshiriladi.

**1-misol. Bank hisobi — protsedurali usul**

```cpp
#include <iostream>
#include <string>

struct Hisob {
    std::string egasi;
    long long balans;    // so‘mda
};

void pulQoyish(Hisob& h, long long summa) {
    if (summa > 0) {
        h.balans += summa;
    }
}

bool pulYechish(Hisob& h, long long summa) {
    if (summa <= 0 || summa > h.balans) {
        return false;    // qoida buzilardi — amal bajarilmaydi
    }
    h.balans -= summa;
    return true;
}

int main() {
    Hisob h{"Aziz Karimov", 0};

    pulQoyish(h, 500000);
    std::cout << "300 000 yechish: " << (pulYechish(h, 300000) ? "bajarildi" : "rad etildi") << "\n";
    std::cout << "900 000 yechish: " << (pulYechish(h, 900000) ? "bajarildi" : "rad etildi") << "\n";
    std::cout << h.egasi << ": " << h.balans << " so‘m\n";
    return 0;
}
```

Natija:

```text
300 000 yechish: bajarildi
900 000 yechish: rad etildi
Aziz Karimov: 200000 so‘m
```

Dastur to‘g‘ri ishlaydi: balansdan oshiq summani yechish rad etildi. Funksiyalar qoidani to‘g‘ri tekshiradi.

Endi savol: qoida **qayerda** yashaydi? Javob — faqat `pulQoyish` va `pulYechish` funksiyalari ichida. `Hisob` strukturasining o‘zi esa hech qanday qoidani bilmaydi. Bu degani, funksiyalarni chetlab o‘tgan har qanday kod qoidani buza oladi.

**2-misol. Qoidani chetlab o‘tish**

```cpp
#include <iostream>
#include <string>

struct Hisob {
    std::string egasi;
    long long balans;
};

bool pulYechish(Hisob& h, long long summa) {
    if (summa <= 0 || summa > h.balans) {
        return false;
    }
    h.balans -= summa;
    return true;
}

// boshqa dasturchi yozgan «tezkor» funksiya: tekshiruvni unutgan
void komissiyaOlish(Hisob& h) {
    h.balans -= 15000;
}

int main() {
    Hisob h{"Malika Rahimova", 10000};

    komissiyaOlish(h);          // 1) tekshiruvsiz funksiya
    std::cout << "Komissiyadan keyin: " << h.balans << "\n";

    h.balans = -2000000;        // 2) maydonga to‘g‘ridan-to‘g‘ri yozish
    std::cout << "To‘g‘ridan-to‘g‘ri yozishdan keyin: " << h.balans << "\n";
    return 0;
}
```

Natija:

```text
Komissiyadan keyin: -5000
To‘g‘ridan-to‘g‘ri yozishdan keyin: -2000000
```

Ikkala holatda ham kompilyator hech qanday ogohlantirish bermadi. Balans manfiy bo‘lib qoldi, ya’ni obyekt bank uchun ma’nosiz holatga tushdi.

E’tibor bering: `pulYechish` funksiyasida hech qanday xato yo‘q. Xato boshqa joyda — qoidani bilmagan yoki unutgan kodda. Katta loyihada `Hisob` bilan ishlaydigan funksiyalar yuzlab bo‘lishi va ularni turli dasturchilar yozishi mumkin. Har biri qoidani eslab qolishi va to‘g‘ri tekshirishi kerak. Bitta unutilgan tekshiruv butun tizimni buzadi.

### 1.3. Muammoning ildizi

1-darsda parallel massivlar haqida «bog‘liqlik faqat dasturchining tasavvurida» degan xulosaga kelgan edik. `struct` bu muammoni ma’lumotlar uchun hal qildi: egasi va balans endi bitta obyektda. Ammo xuddi shu muammo boshqa darajada qaytdi:

- **Ma’lumot va qoida o‘rtasidagi bog‘liqlik** faqat dasturchining tasavvurida. `Hisob` turi «balans manfiy bo‘lmaydi» degan qoidani bilmaydi.
- **Ma’lumot va amallar o‘rtasidagi bog‘liqlik** ham faqat dasturchining tasavvurida. `pulYechish` — bu shunchaki birinchi parametri `Hisob&` bo‘lgan oddiy funksiya. Kompilyator uchun u `Hisob` ning «o‘z» amali emas.

Bu holat tasodif emas, balki **protsedurali yondashuvning** tabiiy natijasi. Protsedurali dasturlashda dastur «nima qilish kerak?» degan savol atrofida quriladi: avval amallar (protseduralar, funksiyalar) aniqlanadi, ma’lumotlar esa ular o‘rtasida uzatiladigan xom material bo‘lib qoladi. Bu yondashuv C, Pascal, Fortran kabi tillarning asosi bo‘lgan va kichik dasturlar uchun juda samarali.

Muammo dastur kattalashganda paydo bo‘ladi. Bir xil ma’lumot bilan ishlovchi funksiyalar dastur bo‘ylab tarqalib ketadi, ma’lumotning qoidalari esa ularning har biriga «yoyilib» ketadi.

### 1.4. Yechim g‘oyasi: ma’lumot va amallar bitta turda

Agar qoidani har bir funksiyaga ishonib topshirmasdan, uni **turning o‘ziga** biriktirsak-chi? Boshqacha aytganda:

1. Amallarni (`pulQoyish`, `pulYechish`) turning ichiga joylashtirsak — ular shu turning «o‘z» amallari bo‘lsin.
2. Balans maydonini tashqi koddan yopsak — uni faqat turning o‘z amallari o‘zgartira olsin.

Shunda qoidani buzish uchun yo‘l qolmaydi: balansni o‘zgartirishning yagona usuli — qoidani tekshiradigan amallar. C++ da bunday tur **sinf** (`class`) deb ataladi. Quyidagi misol hozircha faqat g‘oyani ko‘rsatadi; har bir yangi sintaksis keyingi boblarda batafsil tushuntiriladi.

**3-misol. Bank hisobi — sinf bilan**

```cpp
#include <iostream>
#include <string>

class Hisob {
private:                          // faqat sinfning o‘z funksiyalari uchun
    long long balans = 0;

public:                           // hamma uchun ochiq
    std::string egasi;

    void pulQoyish(long long summa) {
        if (summa > 0) {
            balans += summa;
        }
    }

    bool pulYechish(long long summa) {
        if (summa <= 0 || summa > balans) {
            return false;
        }
        balans -= summa;
        return true;
    }

    long long joriyBalans() {
        return balans;
    }
};

int main() {
    Hisob h;
    h.egasi = "Aziz Karimov";

    h.pulQoyish(500000);
    std::cout << "300 000 yechish: " << (h.pulYechish(300000) ? "bajarildi" : "rad etildi") << "\n";
    std::cout << "900 000 yechish: " << (h.pulYechish(900000) ? "bajarildi" : "rad etildi") << "\n";
    std::cout << h.egasi << ": " << h.joriyBalans() << " so‘m\n";
    return 0;
}
```

Natija:

```text
300 000 yechish: bajarildi
900 000 yechish: rad etildi
Aziz Karimov: 200000 so‘m
```

Natija 1-misol bilan bir xil. Farq chaqiruv shaklida: `pulYechish(h, 300000)` o‘rniga `h.pulYechish(300000)`. Amal endi obyektning o‘ziga murojaat qilib chaqiriladi — «`h` hisobidan 300 000 yech».

Asosiy farq esa qoidani buzishga urinilganda ko‘rinadi:

**4-misol. Qoidani chetlab o‘tishga urinish**

```cpp
#include <string>

class Hisob {
private:
    long long balans = 0;

public:
    std::string egasi;
};

int main() {
    Hisob h;
    h.balans = -2000000;
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:13:7: error: ‘long long int Hisob::balans’ is private within this context
```

2-misoldagi xato endi **kompilyatsiya xatosiga** aylandi: dastur umuman yig‘ilmaydi. Qoidani buzuvchi kod ishga tushishidan oldin, dasturchining kompyuterida to‘xtatildi. Xatoni ish vaqtida (yoki umuman topilmay) emas, kompilyatsiya vaqtida aniqlash — dasturlashdagi eng arzon va eng ishonchli himoya.

### 1.5. Ikki yondashuvni solishtirish

| Mezon                 | Protsedurali yondashuv                   | Obyektga yo‘naltirilgan yondashuv                               |
| --------------------- | ---------------------------------------- | --------------------------------------------------------------- |
| Asosiy savol          | Dastur qanday amallarni bajarishi kerak? | Dastur qanday obyektlar bilan ishlaydi va ular nima qila oladi? |
| Asosiy qurilish bloki | Funksiya                                 | Sinf (ma’lumot + amallar)                                       |
| Ma’lumot va amallar   | Alohida: struktura va erkin funksiyalar  | Birga: sinf ichida                                              |
| Chaqiruv shakli       | `pulYechish(h, 300000)`                  | `h.pulYechish(300000)`                                          |
| Qoida qayerda         | Har bir funksiyada takrorlanadi          | Bir marta, sinf ichida                                          |
| Qoidani buzish        | Kompilyator jim                          | Kompilyatsiya xatosi                                            |

Ikkita muhim izoh.

**Birinchidan**, OYD protsedurali dasturlashni bekor qilmaydi. 3-misoldagi `pulYechish` funksiyasining ichiga qarang: shartlar, ayirish, `return` — bularning barchasi oddiy protsedurali kod. OYD kodni **qanday tashkil etish** haqidagi yondashuv: qaysi funksiya qaysi ma’lumotga tegishli va kim nimaga murojaat qila oladi.

**Ikkinchidan**, OYD hamma joyda ham kerak emas. Bir ekranlik hisoblash dasturi, matematik formula, oddiy fayl o‘zgartirgich uchun erkin funksiyalar yetarli va tushunarliroq. Sinf o‘z ichki qoidasi va holati bo‘lgan, dastur davomida yashaydigan tushunchalar uchun oqlanadi: hisob, foydalanuvchi, buyurtma, sensor, o‘yin qahramoni.

Tarixiy ma’lumot. Sinf va obyekt g‘oyasi birinchi marta 1967-yilda Norvegiyada yaratilgan Simula 67 tilida paydo bo‘lgan. Bjarne Stroustrup 1979-yilda C tiliga Simula sinflarini qo‘shish ustida ish boshlagan; loyiha avval «C with Classes» («sinfli C») deb atalgan, 1983-yilda esa C++ nomini olgan. Shuning uchun C++ da ikki yondashuv yonma-yon yashaydi: C dan meros protsedurali vositalar va Simula dan olingan sinflar.

### 1.6. OYD tamoyillari xaritasi

Obyektga yo‘naltirilgan dasturlash odatda to‘rt tamoyil orqali tavsiflanadi. Ularning barchasi «Dasturlash 2» fanida bosqichma-bosqich o‘rganiladi:

| Tamoyil         | Qisqa ma’nosi                                                                                          | Qayerda o‘rganiladi                                                     |
| --------------- | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| Inkapsulyatsiya | Ma’lumot va amallarni bitta birlikka joylash, ichki holatni yashirish                                  | 2-dars (sinf, murojaat darajalari), 3-dars (konstruktor, getter/setter) |
| Merosxo‘rlik    | Mavjud sinf asosida yangi sinf yaratish                                                                | 5-dars                                                                  |
| Polimorfizm     | Bitta interfeys orqali turli obyektlar bilan ishlash                                                   | 6-dars                                                                  |
| Abstraksiya     | Faqat muhim xususiyatlarni ko‘rsatib, tafsilotlarni yashirish; interfeys va amalga oshirishni ajratish | 2-dars (5-bob), 7-dars (abstrakt sinflar)                               |

Bu darsda asosiy e’tibor birinchi tamoyilga — inkapsulyatsiyaga va uning asosi bo‘lgan sinf tushunchasiga qaratiladi.

### Bob bo‘yicha xulosa

Protsedurali yondashuvda ma’lumot (struktura) va uning ustidagi amallar (erkin funksiyalar) alohida yashaydi. Shu sababli ma’lumotning qoidasi har bir funksiyada takrorlanadi va qoidani bilmagan kod uni kompilyatorning qarshiligisiz buza oladi. Obyektga yo‘naltirilgan yondashuv ma’lumot va amallarni bitta turda — sinfda birlashtiradi va ichki holatni tashqi koddan yopadi. Natijada qoida bir joyda yoziladi, uni buzishga urinish esa kompilyatsiya xatosiga aylanadi. OYD protsedurali kodni bekor qilmaydi: u kodni tashkil etish usuli bo‘lib, a’zo funksiyalarning ichi oddiy protsedurali koddan iborat.

### Nazorat savollari

1. Protsedurali yondashuvda ma’lumot va amallar qanday tashkil etiladi? 1-dars loyihasidan misol keltiring.
2. 2-misolda `pulYechish` funksiyasi to‘g‘ri yozilgan bo‘lsa ham, nima uchun balans manfiy bo‘lib qoldi?
3. Xatoni kompilyatsiya vaqtida aniqlash ish vaqtida aniqlashdan nima uchun afzal?
4. `pulYechish(h, 100)` va `h.pulYechish(100)` chaqiruvlari g‘oya jihatidan qanday farq qiladi?
5. OYD protsedurali dasturlashni to‘liq almashtiradimi? Javobingizni asoslang.
6. Qanday dasturlarda sinf yaratish ortiqcha bo‘ladi? Ikkita misol keltiring.

### Amaliy topshiriqlar

**1-topshiriq.** 1-misolga `pulOtkazish(Hisob& kimdan, Hisob& kimga, long long summa)` funksiyasini qo‘shing. O‘tkazma faqat `kimdan` hisobida yetarli mablag‘ bo‘lsa bajarilsin.

**2-topshiriq.** `Termometr` strukturasini yozing (harorat, `double`). Harorat −50 dan +100 gacha bo‘lishi kerak. Qiymatni tekshirib o‘rnatuvchi funksiya yozing, so‘ng `main` da qoidani funksiyasiz buzib ko‘rsating.

**3-topshiriq.** 1-dars loyihasidan (Olimpiada reestri) kamida uchta qoidani yozing va har biri uchun uni buzadigan bitta satr kod keltiring.

**4-topshiriq.** 3-misolni kompilyatsiya qiling. `main` ga `h.balans = 100;` qatorini qo‘shing va kompilyator xabarini o‘qing. Xabarda qaysi so‘zlar xatoning sababini ko‘rsatadi?

**5-topshiriq.** 3-misolda `egasi` maydoni nima uchun ochiq qoldirilgan bo‘lishi mumkin? Uni ham yopish kerakmi? Fikringizni yozing (javobga 4- va 5-boblarda qaytamiz).

**6-topshiriq.** Quyidagi tushunchalarning har biri uchun bittadan qoida yozing va ularni sinf sifatida ifodalash oqlanadimi yoki yo‘qligini aniqlang: kvadrat tenglama ildizlari, telefon kontakti, elektron navbat, ikki sonning EKUBi, svetofor.

## 2-bob. Sinf va obyekt

### Bobning maqsadi

Ushbu bobda sinfni e’lon qilish sintaksisi, sinf (tur) va obyekt (nusxa) o‘rtasidagi farq hamda bir sinfdan yaratilgan obyektlarning bir-biridan mustaqilligi o‘rganiladi. `struct` va `class` kalit so‘zlari o‘rtasidagi haqiqiy farq aniqlanadi. Bob oxirida obyekt xotirada nimani saqlashi va a’zo funksiyalar qayerda turishi haqida qisqacha tushuncha beriladi.

Bob yakunida talaba sinf e’lon qilib, undan bir nechta obyekt yarata olishi, `struct` va `class` farqini bir jumlada aytib bera olishi va obyekt xotirada nimani saqlashini tushuntira olishi kerak.

### 2.1. Sinfni e’lon qilish

Sinf `class` kalit so‘zi bilan e’lon qilinadi. Undan keyin sinf nomi va jingalak qavslar ichida sinf a’zolari keladi:

```cpp
class SinfNomi {
public:
    // a’zo o‘zgaruvchilar (maydonlar)
    // a’zo funksiyalar
};
```

Sintaksis 1-darsdagi `struct` e’loniga juda o‘xshaydi va undagi qoidalar shu yerda ham amal qiladi:

- E’lon yopuvchi `}` dan keyin **nuqtali vergul** bilan tugaydi. Sababi ham bir xil: `}` dan keyin shu turdagi obyektlar ro‘yxati kelishi mumkin.
- Sinf nomi odatda katta harf bilan boshlanadi: `Talaba`, `Hisob`, `Ishtirokchi`.
- `public:` — **murojaat darajasi**. U o‘zidan keyingi a’zolarni sinfdan tashqarida ishlatishga ruxsat beradi. Murojaat darajalari 4-bobda batafsil o‘rganiladi; hozircha barcha a’zolarni ochiq qoldiramiz.

Sinf ichida ikki turdagi a’zo bo‘ladi: **a’zo o‘zgaruvchilar** (maydonlar) — obyekt **nimani biladi**, va **a’zo funksiyalar** — obyekt **nima qila oladi**.

**1-misol. Birinchi sinf**

```cpp
#include <iostream>
#include <string>

class Talaba {
public:
    std::string ism;
    int kurs;
    double ortacha;

    void chiqarish() {
        std::cout << ism << ", " << kurs << "-kurs, o‘rtacha baho: " << ortacha << "\n";
    }
};

int main() {
    Talaba a;
    a.ism = "Aziz Karimov";
    a.kurs = 2;
    a.ortacha = 4.3;

    Talaba b;
    b.ism = "Malika Rahimova";
    b.kurs = 1;
    b.ortacha = 4.8;

    a.chiqarish();
    b.chiqarish();
    return 0;
}
```

Natija:

```text
Aziz Karimov, 2-kurs, o‘rtacha baho: 4.3
Malika Rahimova, 1-kurs, o‘rtacha baho: 4.8
```

Maydonlarga ham, a’zo funksiyaga ham murojaat nuqta (`.`) operatori orqali bo‘ladi: `a.ism`, `a.chiqarish()`. `chiqarish` ichida esa maydonlar nomi oldida hech qanday obyekt nomi yo‘q — `ism`, `kurs`, `ortacha`. Shunga qaramay `a.chiqarish()` Azizni, `b.chiqarish()` esa Malikani chiqardi. Funksiya qaysi obyekt uchun chaqirilganini qanday biladi — bu savolga 3-bobda javob beramiz.

### 2.2. Sinf va obyekt: tur va nusxa

1-darsda «struktura e’loni xotira ajratmaydi, u faqat yangi turni ta’riflaydi» degan xulosaga kelgan edik. Sinf uchun ham xuddi shunday:

- **Sinf** — tur. U obyekt qanday maydonlardan iborat bo‘lishini va qanday amallarni bajara olishini tavsiflaydi. `int` kabi, sinf ham dastur ishlayotganda xotirada «yashamaydi».
- **Obyekt** — sinfning nusxasi (instance). U xotirada aniq joy egallaydi va har bir maydonning o‘z qiymatiga ega.

Bu farqni uy chizmasi va uylar misolida tasavvur qilish mumkin: bitta chizma asosida yuzta uy qurish mumkin, har bir uyning o‘z manzili va o‘z egasi bor, bir uyning devorini bo‘yash boshqasiga ta’sir qilmaydi. Chizmaning o‘zida esa yashab bo‘lmaydi.

Obyekt yaratish o‘zgaruvchi e’lon qilish bilan bir xil: `int x;` qanday bo‘lsa, `Talaba a;` ham shunday. Obyektning holati — uning barcha maydonlaridagi qiymatlar to‘plami. Har bir obyektning holati boshqalaridan mustaqil.

**2-misol. Obyektlarning mustaqil holati**

```cpp
#include <iostream>

class Hisoblagich {
public:
    int qiymat = 0;

    void oshirish() {
        qiymat++;
    }
};

int main() {
    Hisoblagich kirish;      // eshikdan kirganlar
    Hisoblagich chiqish;     // eshikdan chiqqanlar

    kirish.oshirish();
    kirish.oshirish();
    kirish.oshirish();
    chiqish.oshirish();

    std::cout << "Kirdi: " << kirish.qiymat << "\n";
    std::cout << "Chiqdi: " << chiqish.qiymat << "\n";
    std::cout << "Binoda: " << kirish.qiymat - chiqish.qiymat << "\n";
    return 0;
}
```

Natija:

```text
Kirdi: 3
Chiqdi: 1
Binoda: 2
```

`int qiymat = 0;` — maydonning **sukut bo‘yicha qiymati**. U 1-darsda `struct` uchun ko‘rilgan va sinflarda ham xuddi shunday ishlaydi: har bir yangi obyektda `qiymat` 0 dan boshlanadi. Bu haqida 3-bobda batafsil gaplashamiz.

Bir xil turdagi obyektlarni `=` bilan nusxalash mumkin. Bunda barcha maydonlar nusxalanadi va ikki obyekt bundan keyin ham mustaqil qoladi.

**3-misol. Obyektni nusxalash**

```cpp
#include <iostream>
#include <string>

class Talaba {
public:
    std::string ism;
    int kurs = 1;

    void chiqarish() {
        std::cout << ism << " (" << kurs << "-kurs)\n";
    }
};

int main() {
    Talaba a;
    a.ism = "Bobur Aliyev";
    a.kurs = 3;

    Talaba b = a;        // barcha maydonlar nusxalanadi
    b.ism = "Bobur Aliyev (nusxa)";
    b.kurs = 4;

    a.chiqarish();       // asl obyekt o‘zgarmagan
    b.chiqarish();
    return 0;
}
```

Natija:

```text
Bobur Aliyev (3-kurs)
Bobur Aliyev (nusxa) (4-kurs)
```

### 2.3. Obyektlar massivi

Sinf — to‘laqonli tur, shuning uchun undan massiv yaratish mumkin. Har bir element alohida obyekt bo‘lib, uning a’zo funksiyasi `massiv[i].funksiya()` shaklida chaqiriladi.

**4-misol. Obyektlar massivi**

```cpp
#include <iostream>
#include <string>

class Talaba {
public:
    std::string ism;
    double ortacha = 0.0;

    void chiqarish() {
        std::cout << ism << " — " << ortacha << "\n";
    }

    bool alochimi() {
        return ortacha >= 4.5;
    }
};

int main() {
    Talaba guruh[3];
    guruh[0].ism = "Aziz Karimov";    guruh[0].ortacha = 4.3;
    guruh[1].ism = "Malika Rahimova"; guruh[1].ortacha = 4.8;
    guruh[2].ism = "Bobur Aliyev";    guruh[2].ortacha = 4.6;

    std::cout << "A’lochilar:\n";
    for (int i = 0; i < 3; i++) {
        if (guruh[i].alochimi()) {
            guruh[i].chiqarish();
        }
    }
    return 0;
}
```

Natija:

```text
A’lochilar:
Malika Rahimova — 4.8
Bobur Aliyev — 4.6
```

`alochimi()` funksiyasi «a’lochi» qoidasini (o‘rtacha 4.5 va undan yuqori) sinf ichiga joylaydi. Agar keyinchalik chegara o‘zgarsa, uni faqat bir joyda tuzatish kifoya. 1-darsda bunday tekshiruvlar `main` yoki erkin funksiyalar ichida turardi.

### 2.4. struct va class: haqiqiy farq

1-darsda `struct` ni «faqat maydonlardan iborat tur» sifatida o‘rgandik. Endi bir ajablanarli faktni aytish vaqti keldi: C++ da `struct` ham a’zo funksiyalarga va murojaat darajalariga ega bo‘lishi mumkin. C++ tilida `struct` va `class` o‘rtasidagi **yagona** farq — sukut bo‘yicha murojaat darajasi:

- `struct` da murojaat darajasi ko‘rsatilmagan a’zolar `public` (ochiq) bo‘ladi;
- `class` da esa `private` (yopiq) bo‘ladi.

**5-misol. Murojaat darajasi ko‘rsatilmagan sinf**

```cpp
#include <string>

class Talaba {
    std::string ism;     // murojaat darajasi yozilmagan — private
    int kurs;
};

int main() {
    Talaba t;
    t.kurs = 2;
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:10:7: error: ‘int Talaba::kurs’ is private within this context
```

Xuddi shu e’lonni `struct` bilan yozsak, dastur muammosiz kompilyatsiya bo‘ladi. Aksincha, `struct` ga a’zo funksiya va `private` qismni qo‘shish ham mumkin:

**6-misol. A’zo funksiyali struct**

```cpp
#include <iostream>

struct Nuqta {
    double x = 0;
    double y = 0;

    void siljitish(double dx, double dy) {
        x += dx;
        y += dy;
    }
};

int main() {
    Nuqta n;                 // murojaat darajasi yozilmagan — public
    n.x = 1;
    n.siljitish(2, 3);
    std::cout << "(" << n.x << ", " << n.y << ")\n";
    return 0;
}
```

Natija:

```text
(3, 3)
```

Til nuqtai nazaridan farq shu bilan tugaydi. Lekin dasturchilar orasida qabul qilingan **kelishuv** bor va undan chetga chiqmaslik tavsiya etiladi:

| Kalit so‘z | Qachon ishlatiladi                                                                    | Misol                                           |
| ---------- | ------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `struct`   | Maydonlar o‘rtasida qoida yo‘q, istalgan qiymatlar birikmasi to‘g‘ri; maydonlar ochiq | `Nuqta`, `Sana` (faqat saqlash uchun), `Manzil` |
| `class`    | Obyektning ichki qoidasi (invarianti) bor va uni himoya qilish kerak; maydonlar yopiq | `Hisob`, `Talaba` (baho 0–5), `Ishtirokchi`     |

Kod o‘qiyotgan dasturchi `struct` so‘zini ko‘rib «bu oddiy ma’lumotlar to‘plami», `class` so‘zini ko‘rib esa «bu yerda himoya qilinadigan qoida bor» deb tushunadi. Bu kelishuv C++ Core Guidelines (C.2, C.8) tavsiyalarida ham keltirilgan.

### 2.5. Obyekt xotirada

Sinf ichida a’zo funksiyalar paydo bo‘lgach, talabalar ko‘pincha shunday savol berishadi: «Agar har bir obyektda `chiqarish()` funksiyasi bo‘lsa, yuzta obyekt yuzta funksiya nusxasini saqlaydimi?» Javob — yo‘q.

Obyekt xotirada faqat o‘z **maydonlarini** saqlaydi. 1-darsdagi strukturada qanday bo‘lgan bo‘lsa, sinf obyekti ham xuddi shunday: maydonlar ketma-ket joylashadi, ular orasida tekislash uchun to‘ldirish baytlari bo‘lishi mumkin. Shuning uchun ikkita a’zo funksiyasi bor `Talaba` sinfining obyekti xuddi shu maydonli `struct` obyekti bilan bir xil hajmda bo‘ladi: funksiyalar uchun obyektda bir bayt ham ajratilmaydi.

Funksiya esa ma’lumot emas, balki protsessor bajaradigan buyruqlar ketma-ketligi. Dastur kompilyatsiya qilinganda `chiqarish` funksiyasining kodi bajariladigan faylning kod bo‘limiga **bir marta** yoziladi. Barcha `Talaba` obyektlari shu bitta kodni ishlatadi. Uyning chizmasi va uylar o‘xshatishiga qaytsak: har bir uyning o‘z mebeli (maydonlari) bor, lekin uyni qanday tozalash bo‘yicha yo‘riqnoma (funksiya) hamma uchun bitta kitobda yozilgan.

| Nima               | Qayerda                                                 | Nechta nusxa                         |
| ------------------ | ------------------------------------------------------- | ------------------------------------ |
| Sinf e’loni        | Faqat kompilyatorda (ish vaqtida mavjud emas)           | —                                    |
| A’zo funksiya kodi | Bajariladigan faylning kod bo‘limi                      | Bitta, barcha obyektlar uchun umumiy |
| Maydonlar          | Obyekt ichida (stek, global xotira yoki dinamik xotira) | Har bir obyektda o‘z nusxasi         |

Bir qiziq chekka holat bor: maydonlari umuman bo‘lmagan sinf obyekti ham 1 bayt joy egallaydi. Sababi — C++ da har bir obyekt o‘z manziliga ega bo‘lishi kerak. Agar bo‘sh obyekt 0 bayt bo‘lganida, bunday obyektlar massivining barcha elementlari bir xil manzilda turib qolardi va ularni bir-biridan farqlab bo‘lmasdi.

### Bob bo‘yicha xulosa

Sinf `class` kalit so‘zi bilan e’lon qilinadi, nuqtali vergul bilan tugaydi va a’zo o‘zgaruvchilar hamda a’zo funksiyalarni o‘z ichiga oladi. Sinf — tur, obyekt — uning xotirada joy egallovchi nusxasi; har bir obyektning holati mustaqil, `=` esa barcha maydonlarni nusxalaydi. C++ da `struct` va `class` faqat sukut bo‘yicha murojaat darajasi bilan farq qiladi (`public` va `private`); kelishuvga ko‘ra qoidasi bo‘lgan turlar uchun `class` ishlatiladi. A’zo funksiyalar obyekt ichida saqlanmaydi: ularning kodi bitta va barcha obyektlar uchun umumiy, obyekt esa faqat o‘z maydonlarini saqlaydi.

### Nazorat savollari

1. Sinf va obyekt o‘rtasidagi farqni `int` turi va `int x;` o‘zgaruvchisi bilan qiyoslab tushuntiring.
2. Obyektning «holati» deganda nima tushuniladi? 2-misoldagi ikki obyektning holatini yozing.
3. `Talaba b = a;` dan keyin `b` ni o‘zgartirish `a` ga ta’sir qiladimi? Nima uchun?
4. C++ da `struct` va `class` o‘rtasidagi yagona til farqi nima? Qaysi biri qachon ishlatilishi tavsiya etiladi?
5. Yuzta obyekt yaratilsa, a’zo funksiya kodi nechta bo‘ladi? Obyekt ichida nima saqlanadi?
6. `Hisoblagich` obyektini funksiyaga qiymat bo‘yicha uzatib, funksiya ichida `oshirish()` chaqirilsa, asl obyekt o‘zgaradimi? Nima uchun?

### Amaliy topshiriqlar

**1-topshiriq.** `Kitob` sinfini yarating: nomi, muallifi, sahifalar soni va kitob haqida bir qatorda ma’lumot chiqaruvchi `chiqarish()` funksiyasi. Ikkita obyekt yaratib, ularni chiqaring.

**2-topshiriq.** `Kitob` ga `bool qalinmi()` funksiyasini qo‘shing (300 sahifadan ko‘p bo‘lsa `true`). 5 ta kitobdan iborat massiv yarating va faqat qalin kitoblarni chiqaring.

**3-topshiriq.** `class Nuqta { double x; double y; };` e’lonini yozing va `main` da `x` ga qiymat bering. Kompilyator xabarini o‘qing. So‘ng `class` ni `struct` ga almashtirib, natijani solishtiring.

**4-topshiriq.** `Mahsulot` sinfini yozing: nomi, narxi, soni va ombordagi umumiy qiymatni qaytaruvchi `umumiyQiymat()` funksiyasi. Uchta mahsulotdan iborat massiv yarating va eng qimmat turgan mahsulotni toping.

**5-topshiriq.** `Hisoblagich` sinfiga (2-misol) `kamaytirish()` va `nollash()` funksiyalarini qo‘shing. Uchta hisoblagich yaratib, ularning mustaqil ishlashini ko‘rsating.

**6-topshiriq.** 3-misoldagi `Talaba` obyektini `Talaba b = a;` o‘rniga ikki xil usulda nusxalang: avval har bir maydonni alohida o‘zlashtirib, keyin `=` bilan. Sinfga yangi maydon qo‘shilganda qaysi usulda xato qilish xavfi kattaroq?

## 3-bob. A’zo o‘zgaruvchilar va a’zo funksiyalar

### Bobning maqsadi

Ushbu bobda sinfning ikki turdagi a’zosi batafsil o‘rganiladi. A’zo o‘zgaruvchilarga sukut bo‘yicha qiymat berish, a’zo funksiyalarni sinf ichida va sinfdan tashqarida ta’riflash, `::` operatorining ma’nosi ko‘rib chiqiladi. A’zo funksiya qaysi obyekt bilan ishlayotganini qayerdan bilishi tushuntiriladi. Bob oxirida obyektlarni funksiyalarga uzatish va bir obyektning a’zo funksiyasi orqali boshqa obyekt bilan ishlash o‘rganiladi.

Bob yakunida talaba a’zo funksiyani sinf ichida ham, tashqarisida ham to‘g‘ri yoza olishi, bitta a’zo funksiya kodi turli obyektlar bilan qanday ishlashini tushuntira olishi kerak.

### 3.1. Atamalar

Bir xil narsalar turli kitoblarda turlicha nomlanadi. Ushbu qo‘llanmada quyidagi atamalar ishlatiladi:

| Ushbu qo‘llanmada        | Boshqa nomlari                  | Inglizcha                          |
| ------------------------ | ------------------------------- | ---------------------------------- |
| A’zo o‘zgaruvchi, maydon | atribut, xususiyat              | data member, field                 |
| A’zo funksiya            | metod                           | member function, method            |
| Sinf a’zolari            | sinf komponentlari              | class members                      |
| Erkin funksiya           | oddiy funksiya, global funksiya | free function, non-member function |

«Metod» so‘zi ko‘proq Java va C# tillarida ishlatiladi; C++ standartida rasmiy atama — «a’zo funksiya». Ikkalasini ham bir xil ma’noda tushunish mumkin.

### 3.2. A’zo o‘zgaruvchilar va sukut bo‘yicha qiymat

A’zo o‘zgaruvchilar sinf ichida oddiy o‘zgaruvchilar kabi e’lon qilinadi. 1-darsdan bilamizki, sonli maydonlari initsializatsiya qilinmagan lokal obyektda «tasodifiy» qiymatlar turadi. Sinflar uchun ham xuddi shunday. Shuning uchun har bir maydonga **sukut bo‘yicha qiymat** berish yaxshi odat hisoblanadi. Buning ikki teng kuchli yozuvi bor: `=` va jingalak qavslar.

**1-misol. Maydonlarning sukut bo‘yicha qiymatlari**

```cpp
#include <iostream>
#include <string>

class Sensor {
public:
    std::string nomi = "noma’lum";
    double qiymat{0.0};          // = 0.0 bilan bir xil
    int olchovlar = 0;
    bool faol{true};

    void chiqarish() {
        std::cout << nomi << ": " << qiymat << " (" << olchovlar
                  << " ta o‘lchov, " << (faol ? "faol" : "o‘chiq") << ")\n";
    }
};

int main() {
    Sensor s1;                   // barcha maydonlar sukut bo‘yicha qiymatda
    s1.chiqarish();

    Sensor s2;
    s2.nomi = "Harorat-1";
    s2.qiymat = 23.5;
    s2.olchovlar = 12;
    s2.chiqarish();
    return 0;
}
```

Natija:

```text
noma’lum: 0 (0 ta o‘lchov, faol)
Harorat-1: 23.5 (12 ta o‘lchov, faol)
```

Muhim farq: 1-darsda `struct` obyektini ro‘yxat bilan bir qatorda initsializatsiya qilish mumkin edi — `Talaba t{"Aziz", 20};`. Sinfning birorta maydoni yopiq bo‘lsa, bu usul ishlamaydi:

**2-misol. Yopiq maydonli sinfni ro‘yxat bilan initsializatsiya qilish**

```cpp
#include <string>

class Hisob {
private:
    long long balans = 0;

public:
    std::string egasi;
};

int main() {
    Hisob h{"Aziz Karimov", 500000};
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:12:35: error: no matching function for call to ‘Hisob::Hisob(<brace-enclosed initializer list>)’
```

Xabarda «`Hisob::Hisob(...)` nomli mos funksiya topilmadi» deyilmoqda. Bu nomli funksiya — **konstruktor**, ya’ni obyektni yaratish paytida uning maydonlarini to‘g‘ri qiymatlar bilan to‘ldiruvchi maxsus a’zo funksiya. Konstruktorlar 3-darsda o‘rganiladi. Hozircha obyektni sukut bo‘yicha qiymatlar bilan yaratib, so‘ng a’zo funksiyalar orqali to‘ldiramiz.

### 3.3. A’zo funksiyani sinf ichida ta’riflash

A’zo funksiya oddiy funksiya kabi yoziladi, faqat sinf ichida joylashadi. Uning ikkita muhim xususiyati bor:

1. U o‘z obyektining maydonlarini **nuqtasiz**, to‘g‘ridan-to‘g‘ri nomi bilan ishlatadi.
2. U shu sinfning boshqa a’zo funksiyalarini ham to‘g‘ridan-to‘g‘ri chaqira oladi.

**3-misol. Bir-birini chaqiruvchi a’zo funksiyalar**

```cpp
#include <iostream>

class Tortburchak {
public:
    double eni = 0;
    double boyi = 0;

    double yuza() {
        return eni * boyi;
    }

    double perimetr() {
        return 2 * (eni + boyi);
    }

    bool kvadratmi() {
        return eni == boyi;
    }

    void kattalashtirish(double koeff) {
        eni *= koeff;
        boyi *= koeff;
    }

    void hisobot() {
        std::cout << eni << " x " << boyi
                  << ": yuza = " << yuza()           // boshqa a’zo funksiya
                  << ", perimetr = " << perimetr()
                  << (kvadratmi() ? ", kvadrat" : "") << "\n";
    }
};

int main() {
    Tortburchak t;
    t.eni = 3;
    t.boyi = 4;
    t.hisobot();

    t.kattalashtirish(2);
    t.hisobot();

    Tortburchak k;
    k.eni = 5;
    k.boyi = 5;
    k.hisobot();
    return 0;
}
```

Natija:

```text
3 x 4: yuza = 12, perimetr = 14
6 x 8: yuza = 48, perimetr = 28
5 x 5: yuza = 25, perimetr = 20, kvadrat
```

`hisobot()` ichidagi `yuza()` chaqiruvi oldida obyekt nomi yo‘q. Bu «hisobot qaysi obyekt uchun chaqirilgan bo‘lsa, aynan o‘sha obyektning yuzasi» degan ma’noni beradi: `t.hisobot()` ichida bu `t` ning yuzasi, `k.hisobot()` ichida esa `k` niki.

### 3.4. A’zo funksiyani sinfdan tashqarida ta’riflash

Sinf kattalashgani sari uning e’loni o‘qish qiyin bo‘lib qoladi: maydonlar va funksiya nomlari orasida o‘nlab satr funksiya tanasi turadi. Shuning uchun a’zo funksiyani ikki qismga ajratish mumkin:

- sinf ichida faqat **e’lon** (funksiya sarlavhasi va nuqtali vergul);
- sinfdan tashqarida **ta’rif** (funksiya tanasi), nomi oldida `SinfNomi::` bilan.

`::` — **ko‘rinish sohasini aniqlash operatori** (scope resolution operator). Uni allaqachon bilasiz: `std::cout` yozuvi «`std` nomlar fazosidagi `cout`» degani. Xuddi shunday, `Tortburchak::yuza` — «`Tortburchak` sinfiga tegishli `yuza`».

**4-misol. E’lon sinf ichida, ta’rif tashqarida**

```cpp
#include <iostream>

class Tortburchak {
public:
    double eni = 0;
    double boyi = 0;

    double yuza();                       // faqat e’lon
    double perimetr();
    void kattalashtirish(double koeff);
};

double Tortburchak::yuza() {             // ta’rif
    return eni * boyi;                   // maydonlar yana nuqtasiz
}

double Tortburchak::perimetr() {
    return 2 * (eni + boyi);
}

void Tortburchak::kattalashtirish(double koeff) {
    eni *= koeff;
    boyi *= koeff;
}

int main() {
    Tortburchak t;
    t.eni = 2.5;
    t.boyi = 4;
    t.kattalashtirish(2);
    std::cout << "Yuza: " << t.yuza() << ", perimetr: " << t.perimetr() << "\n";
    return 0;
}
```

Natija:

```text
Yuza: 40, perimetr: 26
```

Endi sinf e’loni qisqa va o‘qilishi oson: bir qarashda obyekt nimani bilishi (ikki maydon) va nima qila olishi (uch amal) ko‘rinadi. Bu e’lon sinfning «mundarijasi» vazifasini bajaradi. 8-darsda bu g‘oya oxirigacha olib boriladi: sinf e’loni sarlavha fayliga (`.h`), ta’riflar esa alohida `.cpp` fayliga ko‘chiriladi.

Eng ko‘p uchraydigan xato — ta’rifda `Tortburchak::` ni unutish:

**5-misol. Sinf nomi unutilgan ta’rif**

```cpp
class Tortburchak {
public:
    double eni = 0;
    double boyi = 0;
    double yuza();
};

double yuza() {          // Tortburchak:: yozilmagan
    return eni * boyi;
}

int main() {
    Tortburchak t;
    return static_cast<int>(t.yuza());
}
```

Kompilyator xabari:

```text
main.cpp:9:12: error: ‘eni’ was not declared in this scope
main.cpp:9:18: error: ‘boyi’ was not declared in this scope
```

Kompilyator nuqtai nazaridan `double yuza()` — hech qanday sinfga tegishli bo‘lmagan, yangi erkin funksiya. Uning ichida `eni` va `boyi` degan nomlar mavjud emas, shuning uchun «e’lon qilinmagan» xatosi chiqadi. Xabarni o‘qishda shu mantiqni eslab qolish foydali: **a’zo funksiya ta’rifida maydon «e’lon qilinmagan» bo‘lsa, birinchi navbatda** **`SinfNomi::`** **ni tekshiring**.

Qaysi usulni tanlash kerak? Bir-ikki satrli qisqa funksiyalar (`yuza()` kabi) odatda sinf ichida yoziladi. Uzunroq funksiyalar tashqarida yoziladi. Sinf ichida ta’riflangan funksiya avtomatik ravishda `inline` hisoblanadi: kompilyator uning tanasini chaqiruv joyiga to‘g‘ridan-to‘g‘ri qo‘yishi mumkin, bu esa qisqa funksiyalarda chaqiruv xarajatini yo‘qotadi.

### 3.5. A’zo funksiya qaysi obyekt bilan ishlayotganini qayerdan biladi?

2-bobda a’zo funksiya kodi barcha obyektlar uchun **bitta** ekanini aytdik. Unda savol tug‘iladi: `t.yuza()` va `k.yuza()` bir xil kodni bajarsa, bu kod `eni` ni qaysi obyektdan o‘qishni qayerdan biladi?

Javob oddiy: kompilyator har bir chaqiruvda funksiyaga obyektning **manzilini** yashirincha uzatib beradi. `t.yuza()` yozganingizda kompilyator uni taxminan «`yuza` funksiyasini chaqir va unga `t` qayerda turganini ayt» deb tushunadi. Funksiya ichidagi `eni` esa «menga berilgan manzildagi obyektning `eni` maydoni» degan ma’noni oladi. `k.yuza()` chaqirilganda funksiyaga `k` ning manzili beriladi va xuddi shu kod endi `k` ning maydonlarini o‘qiydi.

Boshqacha aytganda, a’zo funksiya — bu 1-bobdagi `void pulQoyish(Hisob& h, long long summa)` kabi oddiy funksiya, faqat birinchi parametrni kompilyator o‘zi qo‘shib, o‘zi to‘ldiradi. Biz uni yozmaymiz va ko‘rmaymiz, lekin u bor. Bu yashirin manzil C++ da maxsus nomga ega — `this`. U 3-darsda batafsil o‘rganiladi.

Bundan muhim amaliy xulosa chiqadi: sinf dasturni sekinlashtirmaydi. `h.pulQoyish(500)` chaqiruvi protsessor uchun `pulQoyish(h, 500)` erkin funksiyasini chaqirish bilan bir xil ish. Sinflar kodni tartibli qiladi, lekin buning uchun tezlikdan voz kechish shart emas.

### 3.6. Obyektlar va funksiyalar

Obyektni erkin funksiyaga uzatish 1-darsdagi strukturalar bilan bir xil ishlaydi: qiymat bo‘yicha uzatilsa — nusxa, `&` orqali uzatilsa — asl obyektning o‘zi.

A’zo funksiya esa o‘z obyektidan tashqari **shu sinfning boshqa obyektini** ham parametr sifatida olishi mumkin. Bunday holat ko‘p uchraydi: bir hisobdan boshqasiga pul o‘tkazish, ikki nuqta orasidagi masofa, ikki talabaning baholarini solishtirish.

**6-misol. Boshqa obyekt bilan ishlovchi a’zo funksiya**

```cpp
#include <iostream>
#include <string>

class Hisob {
public:
    std::string egasi;
    long long balans = 0;

    bool otkazish(Hisob& qabulQiluvchi, long long summa) {
        if (summa <= 0 || summa > balans) {
            return false;
        }
        balans -= summa;                  // o‘z obyektining maydoni
        qabulQiluvchi.balans += summa;    // boshqa obyektning maydoni — nuqta bilan
        return true;
    }

    void chiqarish() {
        std::cout << egasi << ": " << balans << " so‘m\n";
    }
};

void hammasiniChiqarish(Hisob& a, Hisob& b) {   // erkin funksiya, & orqali
    a.chiqarish();
    b.chiqarish();
    std::cout << "---\n";
}

void nusxadaOzgartirish(Hisob h) {              // qiymat bo‘yicha — nusxa
    h.balans = 0;
}

int main() {
    Hisob aziz;
    aziz.egasi = "Aziz";
    aziz.balans = 800000;

    Hisob malika;
    malika.egasi = "Malika";

    aziz.otkazish(malika, 300000);
    hammasiniChiqarish(aziz, malika);

    std::cout << "900 000 o‘tkazish: "
              << (malika.otkazish(aziz, 900000) ? "bajarildi" : "rad etildi") << "\n";

    nusxadaOzgartirish(aziz);          // aziz o‘zgarmaydi
    hammasiniChiqarish(aziz, malika);
    return 0;
}
```

Natija:

```text
Aziz: 500000 so‘m
Malika: 300000 so‘m
---
900 000 o‘tkazish: rad etildi
Aziz: 500000 so‘m
Malika: 300000 so‘m
---
```

`otkazish` ichida ikki xil yozuv bor: `balans` — o‘z obyektining (chaqiruvdagi `aziz` ning) maydoni, `qabulQiluvchi.balans` — parametr sifatida kelgan obyektning maydoni. 3.5-bo‘lim tilida aytsak: birinchisi kompilyator yashirincha uzatgan manzil orqali, ikkinchisi biz o‘zimiz yozgan `&` parametr orqali o‘qiladi.

1-darsda katta strukturalarni o‘zgartirmasdan uzatish uchun `const&` ishlatilgan edi. Sinf obyektini `const&` orqali uzatish ham mumkin, lekin bunday obyekt uchun faqat «holatni o‘zgartirmaslikka va’da bergan» a’zo funksiyalarni chaqirish mumkin. Bunday va’da beruvchi `const` a’zo funksiyalar 4-darsda o‘rganiladi; ungacha sinf obyektlarini `&` orqali uzatamiz.

### Bob bo‘yicha xulosa

A’zo o‘zgaruvchilarga `=` yoki `{}` orqali sukut bo‘yicha qiymat berish obyektni noaniq holatdan saqlaydi. Yopiq maydonli sinf obyektini ro‘yxat bilan initsializatsiya qilib bo‘lmaydi — buning uchun konstruktor kerak (3-dars). A’zo funksiya o‘z obyektining maydonlari va boshqa a’zo funksiyalarini nuqtasiz ishlatadi. U sinf ichida yoki sinfdan tashqarida `SinfNomi::funksiya` shaklida ta’riflanishi mumkin; tashqarida `SinfNomi::` unutilsa, funksiya erkin funksiyaga aylanib qoladi. A’zo funksiyaga kompilyator obyekt manzilini yashirincha uzatadi, shuning uchun bitta kod istalgan obyekt bilan ishlaydi va sinflar dasturni sekinlashtirmaydi. A’zo funksiya shu sinfning boshqa obyektlari bilan ham ishlashi mumkin.

### Nazorat savollari

1. Maydonga sukut bo‘yicha qiymat berishning qanday ikki yozuvi bor? Nima uchun bu yaxshi odat?
2. Nima uchun `Hisob h{"Aziz", 500};` yozuvi yopiq maydonli sinf uchun kompilyatsiya bo‘lmaydi? Kompilyator xabarida qaysi funksiya tilga olingan?
3. `::` operatori nima vazifani bajaradi? `std::cout` va `Tortburchak::yuza` yozuvlaridagi umumiylikni tushuntiring.
4. A’zo funksiya ta’rifida `SinfNomi::` unutilsa, kompilyator nima uchun maydon «e’lon qilinmagan» deydi?
5. `t.yuza()` va `k.yuza()` bitta kodni bajaradi. Bu kod qaysi obyektning maydonlarini o‘qishni qayerdan biladi?
6. `otkazish` funksiyasida `balans` va `qabulQiluvchi.balans` yozuvlari qaysi obyektlarga tegishli?

### Amaliy topshiriqlar

**1-topshiriq.** `Doira` sinfini yozing: radius maydoni (sukut bo‘yicha 1), `yuza()`, `uzunlik()` va `kattalashtirish(double k)` a’zo funksiyalari. Funksiyalarni sinfdan tashqarida ta’riflang.

**2-topshiriq.** `Tortburchak` sinfiga (4-misol) `bool sigadimi(Tortburchak& boshqa)` a’zo funksiyasini qo‘shing: joriy to‘rtburchak boshqasining ichiga (aylantirmasdan yoki 90° aylantirib) sig‘sa `true` qaytarsin.

**3-topshiriq.** 5-misoldagi xatoni takrorlang, so‘ng uni tuzating. Keyin `double Tortburchak::yuza()` ta’rifini ikki marta yozib ko‘ring va kompilyator xabarini izohlang.

**4-topshiriq.** 1-bobdagi protsedurali `Hisob` (struktura va `pulQoyish(Hisob& h, long long summa)` kabi erkin funksiyalar) ni sinfga aylantiring. Har bir erkin funksiyaning qaysi parametri a’zo funksiyada «yo‘qolib» qolganini va nima uchun yo‘qolganini izohda yozing.

**5-topshiriq.** `Vaqt` sinfini yozing: soat va daqiqa maydonlari, `daqiqaQoshish(int d)` (60 dan oshsa soatga o‘tkazsin, 24 dan oshsa 0 dan boshlasin) va `chiqarish()` (`09:05` shaklida).

**6-topshiriq.** `Nuqta` sinfiga `double masofa(Nuqta& boshqa)` a’zo funksiyasini qo‘shing. Uchta nuqtadan iborat uchburchakning perimetrini shu funksiya yordamida hisoblang.

## 4-bob. Murojaat darajalari: public, private, protected

### Bobning maqsadi

Ushbu bobda sinf a’zolariga kim murojaat qila olishini belgilovchi uchta kalit so‘z — `public`, `private` va `protected` o‘rganiladi. Ichki holatni yopish orqali obyektning **invariantini** (doimo to‘g‘ri bo‘lishi kerak bo‘lgan qoidasini) himoya qilish ko‘rsatiladi. Murojaat nazorati qaysi darajada — obyekt yoki sinf darajasida ishlashi aniqlanadi. Bob oxirida murojaat darajalari dastur ishlayotganda nima qilishi va `private` nima uchun xavfsizlik chegarasi emasligi tushuntiriladi.

Bob yakunida talaba sinf a’zolarini to‘g‘ri murojaat darajalariga ajrata olishi, «invariant» atamasini misol bilan tushuntira olishi, kompilyatorning «is private within this context» xabarini o‘qiy olishi va `private` nimadan himoya qiladi-yu, nimadan himoya qilmasligini ayta olishi kerak.

### 4.1. public va private

Murojaat darajasi kalit so‘zdan va ikki nuqtadan iborat **bo‘lim belgisi** sifatida yoziladi. U o‘zidan keyingi barcha a’zolarga keyingi belgigacha (yoki sinf oxirigacha) amal qiladi:

- `public:` — a’zo hamma joyda ochiq: sinf ichida ham, tashqi kodda ham (`main`, erkin funksiyalar, boshqa sinflar).
- `private:` — a’zoga faqat shu sinfning o‘z a’zo funksiyalari murojaat qila oladi.

Ochiq a’zolar to‘plami sinfning **interfeysi** deb ataladi — tashqi dunyo obyekt bilan faqat ular orqali muloqot qiladi. Yopiq a’zolar esa sinfning **ichki tuzilishi** (amalga oshirilishi). Bitta sinfda bo‘lim belgilari istalgan tartibda va istalgan marta kelishi mumkin, lekin odatda ikkita bo‘lim yetarli.

Yopiq bo‘lishi mumkin faqat maydon emas. A’zo funksiya ham yopiq bo‘lishi mumkin: u sinf ichidagi boshqa funksiyalar uchun yordamchi vazifasini bajaradi, tashqaridan esa chaqirib bo‘lmaydi.

**1-misol. Yopiq maydon va yopiq yordamchi funksiya**

```cpp
#include <iostream>
#include <string>

class Hisob {
public:
    std::string egasi;

    void pulQoyish(long long summa) {
        if (summa > 0) {
            balans += summa;
            amalniQaydEtish();
        }
    }

    bool pulYechish(long long summa) {
        if (summa <= 0 || summa > balans) {
            return false;
        }
        balans -= summa;
        amalniQaydEtish();
        return true;
    }

    long long joriyBalans() { return balans; }
    int amallarSoni()       { return amallar; }

private:
    long long balans = 0;
    int amallar = 0;

    void amalniQaydEtish() {       // yordamchi: faqat sinf ichidan chaqiriladi
        amallar++;
    }
};

int main() {
    Hisob h;
    h.egasi = "Malika Rahimova";
    h.pulQoyish(400000);
    h.pulYechish(150000);
    h.pulYechish(999999);          // rad etiladi — qayd etilmaydi

    std::cout << h.egasi << ": " << h.joriyBalans() << " so‘m, "
              << h.amallarSoni() << " ta amal\n";
    return 0;
}
```

Natija:

```text
Malika Rahimova: 250000 so‘m, 2 ta amal
```

Bu misolda ochiq bo‘lim yuqorida, yopiq bo‘lim pastda yozilgan. Bu keng tarqalgan uslub: sinf e’lonini o‘qiyotgan foydalanuvchi uchun eng muhimi — u nima qila olishi, ichki tafsilotlar esa ikkinchi darajali.

`joriyBalans()` va `amallarSoni()` — yopiq maydonning qiymatini faqat **o‘qish** uchun ochiq funksiyalar. Balansni ko‘rish mumkin, lekin uni o‘zgartirish faqat `pulQoyish` va `pulYechish` orqali, ya’ni qoidaga bo‘ysungan holda mumkin. Bunday o‘qish va yozish funksiyalari dasturlashda **getter** va **setter** deb ataladi va 3-darsda alohida o‘rganiladi.

Yopiq funksiyani tashqaridan chaqirishga urinib ko‘ramiz:

**2-misol. Yopiq a’zo funksiyani tashqaridan chaqirish**

```cpp
class Hisob {
public:
    void pulQoyish(long long summa) {
        if (summa > 0) {
            balans += summa;
            amalniQaydEtish();
        }
    }

private:
    long long balans = 0;
    int amallar = 0;

    void amalniQaydEtish() { amallar++; }
};

int main() {
    Hisob h;
    h.amalniQaydEtish();   // «amal bo‘lmagan amal» ni qayd etishga urinish
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:19:22: error: ‘void Hisob::amalniQaydEtish()’ is private within this context
```

Xabarni so‘zma-so‘z o‘qiymiz: «`void Hisob::amalniQaydEtish()` bu kontekstda **yopiq**». «Kontekst» — murojaat qilinayotgan joy, ya’ni `main` funksiyasi. Xuddi shu chaqiruv `pulQoyish` ichida — sinfning o‘z kontekstida — muammosiz ishladi. G++ xabarning davomida `note: declared private here` deb a’zo qaysi satrda yopiq deb e’lon qilinganini ham ko‘rsatadi.

### 4.2. Invariant: sinf kafolatlaydigan qoida

**Invariant** — obyekt mavjud bo‘lgan har bir paytda (har bir ochiq a’zo funksiya chaqiruvidan oldin va keyin) to‘g‘ri bo‘lishi kerak bo‘lgan shart. Bank hisobi uchun invariant: `balans >= 0`. Yuqoridagi `Hisob` uchun yana bittasi bor: `amallar` — muvaffaqiyatli bajarilgan amallar soniga teng.

Maydonlar yopiq bo‘lganda invariantni tekshirish juda soddalashadi. Uni buzishi mumkin bo‘lgan kod **faqat** sinfning a’zo funksiyalari. Shuning uchun:

> Agar har bir ochiq a’zo funksiya invariantni saqlasa, dastur qanchalik katta bo‘lmasin, hech bir tashqi kod uni buza olmaydi.

1-bobdagi protsedurali usulda esa invariantni tekshirish uchun `balans` ishlatiladigan **butun dasturni** ko‘rib chiqish kerak edi.

Invariant bir nechta maydon o‘rtasidagi bog‘liqlik ham bo‘lishi mumkin. Quyidagi misolda talaba baholari massivda saqlanadi va «massivda aynan `soni` ta baho bor, har biri 2 dan 5 gacha» degan invariant himoyalanadi.

**3-misol. Bir nechta maydonni bog‘lovchi invariant**

```cpp
#include <iostream>
#include <string>

const int MAKS = 10;            // bitta talaba uchun eng ko‘p baho soni

class Talaba {
public:
    std::string ism;

    bool bahoQoshish(int baho) {
        if (baho < 2 || baho > 5 || soni == MAKS) {
            return false;
        }
        baholar[soni] = baho;
        soni++;
        return true;
    }

    int baholarSoni() { return soni; }

    double ortacha() {
        if (soni == 0) {
            return 0.0;
        }
        int jami = 0;
        for (int i = 0; i < soni; i++) {
            jami += baholar[i];
        }
        return static_cast<double>(jami) / soni;
    }

private:
    int baholar[MAKS] = {};
    int soni = 0;               // invariant: 0 <= soni <= MAKS
};

int main() {
    Talaba t;
    t.ism = "Bobur Aliyev";

    int kiritilgan[6] = {5, 4, 7, 3, 0, 5};
    for (int i = 0; i < 6; i++) {
        int b = kiritilgan[i];
        std::cout << b << " -> " << (t.bahoQoshish(b) ? "qabul" : "rad") << "\n";
    }
    std::cout << t.ism << ": " << t.baholarSoni() << " ta baho, o‘rtacha "
              << t.ortacha() << "\n";
    return 0;
}
```

Natija:

```text
5 -> qabul
4 -> qabul
7 -> rad
3 -> qabul
0 -> rad
5 -> qabul
Bobur Aliyev: 4 ta baho, o‘rtacha 4.25
```

Tashqi kod endi `soni = 50` deb yozib, massiv chegarasidan tashqariga chiqishga olib kela olmaydi; `baholar[2] = 7` deb noto‘g‘ri baho ham yoza olmaydi. `ortacha()` funksiyasi esa invariantga tayanadi: u `soni` massiv o‘lchamidan oshmasligi va barcha baholar to‘g‘ri ekaniga ishonib, qo‘shimcha tekshiruvsiz yozilgan.

`MAKS` o‘zgarmasi 1-darsdagi `MASALALAR` kabi sinfdan tashqarida e’lon qilingan. O‘zgarmasni sinfning o‘ziga biriktirish ham mumkin — buning uchun `static` a’zolar kerak, ular 4-darsda o‘rganiladi.

### 4.3. Murojaat nazorati sinf darajasida ishlaydi

3-bobdagi `otkazish` funksiyasini eslang: u `qabulQiluvchi.balans` ga murojaat qilardi. Agar `balans` yopiq bo‘lsa, bu ishlaydimi? Axir `qabulQiluvchi` — boshqa obyekt.

**4-misol. Boshqa obyektning yopiq maydoni**

```cpp
#include <iostream>
#include <string>

class Hisob {
public:
    std::string egasi;

    void pulQoyish(long long summa) {
        if (summa > 0) {
            balans += summa;
        }
    }

    bool otkazish(Hisob& qabulQiluvchi, long long summa) {
        if (summa <= 0 || summa > balans) {
            return false;
        }
        balans -= summa;
        qabulQiluvchi.balans += summa;   // boshqa obyektning private maydoni
        return true;
    }

    long long joriyBalans() { return balans; }

private:
    long long balans = 0;
};

int main() {
    Hisob a;
    a.egasi = "Aziz";
    a.pulQoyish(700000);

    Hisob b;
    b.egasi = "Malika";

    a.otkazish(b, 250000);
    std::cout << a.egasi << ": " << a.joriyBalans() << "\n";
    std::cout << b.egasi << ": " << b.joriyBalans() << "\n";
    return 0;
}
```

Natija:

```text
Aziz: 450000
Malika: 250000
```

Ishlaydi. Sababi: C++ da murojaat nazorati **sinf darajasida** ishlaydi, obyekt darajasida emas. Kompilyator «bu kod qaysi obyektga tegyapti?» deb emas, «bu kod qaysi sinf ichida yozilgan?» deb so‘raydi. `otkazish` — `Hisob` sinfining a’zosi, demak u istalgan `Hisob` obyektining yopiq a’zolarini ko‘ra oladi.

Bu mantiqiy: qoidalarni sinf yozgan dasturchi belgilaydi va u o‘z sinfining barcha obyektlari invariantini bir xil tushunadi. Bir hisobdan boshqasiga o‘tkazishda ikkala hisobning invariantini saqlash — aynan shu sinfning vazifasi.

### 4.4. protected

Uchinchi murojaat darajasi `protected` (himoyalangan). Tashqi kod uchun u `private` bilan bir xil: bunday a’zoga `main` dan yoki erkin funksiyadan murojaat qilib bo‘lmaydi.

**5-misol. protected a’zo tashqi kod uchun yopiq**

```cpp
#include <string>

class Xodim {
protected:
    std::string lavozim = "stajyor";
    long long maosh = 3000000;
};

int main() {
    Xodim x;
    x.maosh = 99000000;
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:11:7: error: ‘long long int Xodim::maosh’ is protected within this context
```

`private` dan farqi faqat bitta: `protected` a’zo shu sinf asosida yaratilgan **hosila sinflarga** ochiq. Masalan, `Xodim` asosida `Dasturchi` va `Menejer` sinflari yaratilsa, ular `maosh` ga murojaat qila oladi, `main` esa yo‘q. Bir sinfni boshqasi asosida yaratish — **merosxo‘rlik** — 5-darsda o‘rganiladi; o‘sha yerda `protected` ning ma’nosi to‘liq ochiladi. Shuning uchun bu darsda `protected` ishlatilmaydi.

Uchala murojaat darajasini umumlashtiramiz:

| Murojaat darajasi | Sinfning o‘z a’zo funksiyalari | Hosila sinflar (5-dars) | Tashqi kod |
| ----------------- | ------------------------------ | ----------------------- | ---------- |
| `public`          | ✅                              | ✅                       | ✅          |
| `protected`       | ✅                              | ✅                       | ❌          |
| `private`         | ✅                              | ❌                       | ❌          |

Sukut bo‘yicha: `class` da — `private`, `struct` da — `public` (2-bob).

### 4.5. private dastur ishlayotganda ham himoya qiladimi?

Talabalar ko‘pincha `private` ni qulf deb tasavvur qilishadi: go‘yo dastur ishlayotganda ham kimdir yopiq maydonni qo‘riqlab turadi. Aslida unday emas. Murojaat darajalarini **faqat kompilyator** va **faqat kompilyatsiya vaqtida** tekshiradi. Kompilyator kodni o‘qib chiqadi, qoidaga zid murojaatni topsa xato beradi, topmasa dasturni yig‘adi. Tayyor dasturda `private` va `public` so‘zlaridan hech qanday iz qolmaydi: yopiq maydon ham, ochiq maydon ham xotirada oddiy baytlar bo‘lib turadi va protsessor ularni farqlamaydi. Bir xil sinfning `public` va `private` variantlari bir xil mashina kodiga aylanadi.

Bundan ikki xulosa chiqadi.

Birinchisi yaxshi xabar: murojaat darajalari dasturni sekinlashtirmaydi, chunki ish vaqtida hech qanday tekshiruv bajarilmaydi.

Ikkinchisi muhimroq: `private` — **xatolardan** himoya, **hujumlardan** emas. U dasturchini tasodifan qoidani buzishdan saqlaydi. Lekin dastur xotirasini to‘g‘ridan-to‘g‘ri o‘qiy oladigan vosita (debugger, xotira nusxasi, dasturdagi zaiflikdan foydalangan hujumchi) yopiq maydonni ham, ochiq maydonni ham bir xil ko‘radi. Herb Sutter buni shunday ifodalagan: «Murojaat darajalari Merfi qonunidan himoya qiladi, Makiavellidan emas».

Kiberxavfsizlik yo‘nalishi talabalari uchun bu ayniqsa muhim. Parol yoki PIN-kodni `private` maydonga qo‘yish uni maxfiy qilmaydi. Maxfiy ma’lumotlar uchun boshqa choralar kerak: ularni xotirada kerakli vaqtdan ortiq saqlamaslik, ishlatib bo‘lgach o‘chirib tashlash, parolning o‘zini emas, uning xesh qiymatini saqlash. Bu choralar xavfsiz dasturlash fanlarida batafsil o‘rganiladi.

### Bob bo‘yicha xulosa

`public` a’zolar sinfning interfeysini, `private` a’zolar esa uning ichki tuzilishini tashkil etadi. Maydonlar va yordamchi funksiyalarni yopib, holatni faqat tekshiruvli ochiq funksiyalar orqali o‘zgartirish obyektning invariantini himoya qiladi: invariantni faqat sinfning a’zo funksiyalari buzishi mumkin, demak uni tekshirish uchun butun dasturni emas, faqat sinfni ko‘rib chiqish kifoya. Murojaat nazorati sinf darajasida ishlaydi — a’zo funksiya o‘z sinfining istalgan obyektining yopiq a’zolarini ko‘ra oladi. `protected` tashqi kod uchun `private` kabi, lekin hosila sinflarga ochiq; uning ma’nosi merosxo‘rlik mavzusida to‘liq ochiladi. Murojaat darajalari faqat kompilyatsiya vaqtida tekshiriladi va tayyor dasturda iz qoldirmaydi, shuning uchun `private` xavfsizlik chegarasi emas.

### Nazorat savollari

1. Sinfning interfeysi va ichki tuzilishi deganda nima tushuniladi? Ular qaysi murojaat darajalariga mos keladi?
2. Invariant nima? 3-misoldagi `Talaba` sinfining invariantlarini sanab bering.
3. Maydonlar yopiq bo‘lganda invariantni tekshirish nima uchun osonlashadi?
4. 4-misolda `otkazish` funksiyasi boshqa obyektning yopiq maydoniga qanday murojaat qila oldi?
5. `protected` va `private` o‘rtasidagi farq nimada? Tashqi kod uchun ular farq qiladimi?
6. `private` murojaat darajasini kim va qachon tekshiradi? Nima uchun u parollarni himoya qilmaydi?

### Amaliy topshiriqlar

**1-topshiriq.** `Termometr` sinfini yozing: yopiq `harorat` maydoni, `bool ornatish(double h)` (−50 dan +100 gacha bo‘lsa qabul qiladi), `double qiymat()`, shuningdek, eng yuqori va eng past o‘rnatilgan haroratni saqlovchi yopiq maydonlar va ularni o‘qish funksiyalari. Sinf invariantini izoh sifatida yozing.

**2-topshiriq.** `Foydalanuvchi` sinfini yozing: yopiq `email` maydoni va `bool emailOrnatish(const std::string& e)` funksiyasi. Email faqat bitta `@` belgisi bo‘lsa va u birinchi yoki oxirgi belgi bo‘lmasa qabul qilinsin.

**3-topshiriq.** 1-misoldagi `Hisob` ga `long long kunlikLimit` yopiq maydonini qo‘shing (sukut bo‘yicha 1 000 000). `pulYechish` bir kunda limitdan ortiq yechishga ruxsat bermasin; yangi kunni boshlovchi `yangiKun()` funksiyasini yozing.

**4-topshiriq.** `Stek` sinfini yozing: 100 ta `int` uchun yopiq massiv va yopiq `soni` maydoni, ochiq `bool qoshish(int)`, `bool olish(int& natija)`, `bool boshmi()` funksiyalari. Invariantni buzishga urinuvchi tashqi kod yozib, kompilyator xabarlarini keltiring.

**5-topshiriq.** 1-misoldagi `Hisob` sinfida `private:` bo‘limini olib tashlab, barcha a’zolarni ochiq qiling. `main` da invariantni buzuvchi uchta satr yozing. So‘ng `private:` ni qaytaring va kompilyator har bir satr uchun qanday xabar berishini yozib oling.

**6-topshiriq.** `Karta` sinfini yozing: yopiq `pin` va `urinishlar` maydonlari, ochiq `bool pinTogrimi(int kiritilgan)` funksiyasi. Har bir noto‘g‘ri urinishda `urinishlar` oshsin, uch noto‘g‘ri urinishdan keyin funksiya har doim `false` qaytarsin. Bu sinf qanday xatolardan himoya qiladi-yu, qanday hujumlardan himoya qilmaydi? 4.5-bo‘lim asosida fikringizni yozing.

## 5-bob. Sinf interfeysi va ichki tuzilishi

### Bobning maqsadi

Oldingi boblarda sinf yozish vositalari o‘rganildi. Ushbu bobda ularni **qanday ishlatish** — sinfni loyihalash masalasi ko‘rib chiqiladi: qaysi a’zolar ochiq, qaysilari yopiq bo‘lishi kerak, ochiq funksiyalar qanday tanlanadi va yopiq maydonni ochiq maydondan farqsiz qilib qo‘yadigan xato qanday ko‘rinadi. Yordamchi yopiq funksiyalar va ichki tasvirni tashqi kodga ta’sir qilmasdan almashtirish imkoniyati misollarda ko‘rsatiladi.

Bob yakunida talaba sinf interfeysini masala sohasidagi amallar asosida tanlay olishi, invariantni buzadigan interfeysni aniqlay olishi va ichki tasvirni yashirish nima uchun foydali ekanini misol bilan tushuntira olishi kerak.

### 5.1. Interfeys — sinfning shartnomasi

Avtomobil haydovchisi rul, pedallar va uzatmalar qutisi bilan ishlaydi. Dvigatel ichida nima bo‘layotgani — yonilg‘i qanday purkalishi, klapanlar qachon ochilishi — uni qiziqtirmaydi. Bundan ikkita foyda bor: haydovchi dvigatelni buzib qo‘ya olmaydi, ishlab chiqaruvchi esa keyingi modelda dvigatelni butunlay almashtirishi mumkin va haydovchi qayta o‘rganishga majbur bo‘lmaydi.

Sinf ham xuddi shunday ishlaydi. Uning ochiq a’zolari — **interfeys** — sinf va uni ishlatuvchi kod o‘rtasidagi **shartnoma**: «sen shu funksiyalarni chaqirasan, men esa invariantni saqlayman va va’da qilingan natijani beraman». Yopiq a’zolar — **amalga oshirish** — shartnoma qanday bajarilishi, va bu faqat sinfning ishi.

Ikki xil dasturchi bor deb tasavvur qiling: sinfni **yozuvchi** va sinfni **ishlatuvchi**. Ko‘pincha bu bitta odam, lekin turli vaqtda. Ishlatuvchi faqat interfeysni ko‘radi va unga tayanadi. Yozuvchi esa interfeysni o‘zgartirmasdan ichki tuzilishni istalgancha o‘zgartirishi mumkin.

Bu g‘oya 1-bobdagi to‘rtinchi tamoyil — **abstraksiya** bilan bevosita bog‘liq: foydalanuvchiga faqat muhim xususiyatlar ko‘rsatiladi, tafsilotlar esa yashiriladi.

### 5.2. Interfeysni qanday tanlash kerak

Interfeysni tanlashda yangi boshlovchilar ko‘pincha quyidagi yo‘ldan boradi: barcha maydonlarni `private` qilish va har biri uchun «qiymatni o‘rnatish» funksiyasini ochish. Bu tashqaridan to‘g‘ri ko‘rinadi, lekin aslida hech narsani himoya qilmaydi.

**1-misol. Hech narsani himoya qilmaydigan interfeys**

```cpp
#include <iostream>

class Hisob {
public:
    void balansniOrnatish(long long b) {   // istalgan qiymatni qabul qiladi
        balans = b;
    }

    long long joriyBalans() { return balans; }

private:
    long long balans = 0;
};

int main() {
    Hisob h;
    h.balansniOrnatish(100000);

    // «pul yechish» endi tashqi kodning vazifasi
    h.balansniOrnatish(h.joriyBalans() - 250000);

    std::cout << "Balans: " << h.joriyBalans() << "\n";
    return 0;
}
```

Natija:

```text
Balans: -150000
```

Maydon formal ravishda yopiq, lekin `balansniOrnatish` istalgan qiymatni tekshiruvsiz qabul qiladi. Natijada bu sinf 1-bobdagi ochiq maydonli strukturadan hech narsasi bilan farq qilmaydi: qoida yana tashqi kodga topshirilgan va yana buzilgan. Faqat kod uzunroq bo‘ldi.

Xulosa: **interfeys maydonlardan emas, masala sohasidagi amallardan kelib chiqishi kerak**. Bank hisobi bilan haqiqiy hayotda nima qilinadi? Pul qo‘yiladi, pul yechiladi, o‘tkaziladi, balans ko‘riladi. «Balansni o‘rnatish» degan amal bankda yo‘q. Demak, interfeysda ham bo‘lmasligi kerak.

Interfeys tanlashning asosiy qoidalari:

1. **Maydonlar — yopiq.** Istisno — maydonlar o‘rtasida hech qanday qoida bo‘lmagan oddiy ma’lumot turlari; ular uchun `struct` ishlatiladi (2-bob).
2. **Ochiq funksiyalar — soha amallari.** Nomi fe’l bilan: `pulYechish`, `bahoQoshish`, `keyingiKun`. Har bir ochiq funksiya invariantni saqlashi kerak.
3. **Interfeys — minimal.** Har bir ochiq funksiya — sinf yozuvchisining abadiy majburiyati: uni ishlatuvchi kod paydo bo‘lgach, uni o‘chirish yoki o‘zgartirish qiyin. Kerak bo‘lmagan narsa ochilmaydi.
4. **O‘qish funksiyalari — kerak bo‘lsa.** Holatni ko‘rsatish (`joriyBalans()`) odatda xavfsiz, lekin har bir maydon uchun avtomatik ravishda yozilmaydi.

### 5.3. Yordamchi yopiq funksiyalar

Sinfning ochiq funksiyalari ko‘pincha bir xil ichki hisob-kitoblarga muhtoj bo‘ladi. Ularni takrorlamaslik uchun yordamchi funksiyalar yoziladi va yopiq qismga joylanadi: ular tashqi foydalanuvchi uchun ma’nosiz yoki xavfli bo‘lishi mumkin.

Quyidagi misolda `Sana` sinfi har doim **haqiqiy sanani** saqlaydi (invariant). 1-darsdagi `struct Sana` dan farqli o‘laroq, unga 31-fevral yoki 13-oyni yozib bo‘lmaydi.

**2-misol. Invariantli Sana sinfi**

```cpp
#include <iostream>
#include <iomanip>

class Sana {
public:
    bool ornatish(int k, int o, int y) {
        if (y < 1 || o < 1 || o > 12 || k < 1 || k > oyKunlari(o, y)) {
            return false;                  // holat o‘zgarmaydi
        }
        kun = k;
        oy = o;
        yil = y;
        return true;
    }

    void keyingiKun() {
        kun++;
        if (kun > oyKunlari(oy, yil)) {
            kun = 1;
            oy++;
            if (oy > 12) {
                oy = 1;
                yil++;
            }
        }
    }

    void chiqarish() {
        std::cout << std::setfill('0') << std::setw(2) << kun << "."
                  << std::setw(2) << oy << "." << yil << "\n";
    }

private:
    int kun = 1;
    int oy = 1;
    int yil = 2000;                        // invariant: har doim haqiqiy sana

    bool kabisami(int y) {
        return (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;
    }

    int oyKunlari(int o, int y) {
        const int kunlar[12] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
        if (o == 2 && kabisami(y)) {
            return 29;
        }
        return kunlar[o - 1];
    }
};

int main() {
    Sana s;
    std::cout << "31.02.2026 ni o‘rnatish: " << (s.ornatish(31, 2, 2026) ? "ha" : "yo‘q") << "\n";
    std::cout << "28.02.2028 ni o‘rnatish: " << (s.ornatish(28, 2, 2028) ? "ha" : "yo‘q") << "\n";

    s.keyingiKun();
    s.chiqarish();                         // 2028 — kabisa yili
    s.keyingiKun();
    s.chiqarish();

    s.ornatish(31, 12, 2026);
    s.keyingiKun();
    s.chiqarish();
    return 0;
}
```

Natija:

```text
31.02.2026 ni o‘rnatish: yo‘q
28.02.2028 ni o‘rnatish: ha
29.02.2028
01.03.2028
01.01.2027
```

`kabisami` va `oyKunlari` yopiq qilingan, chunki ular sinfning «sana» tushunchasiga emas, uni qanday hisoblashga tegishli. Ikkala ochiq funksiya — `ornatish` va `keyingiKun` — ularga tayanadi va har biri invariantni saqlaydi: `ornatish` noto‘g‘ri sanani rad etadi, `keyingiKun` esa oy va yil chegaralarini to‘g‘ri o‘tadi.

E’tibor bering: `Sana s;` yozilgan zahoti obyekt 01.01.2000 holatida, ya’ni allaqachon haqiqiy sana. Buni sukut bo‘yicha qiymatlar ta’minladi. Agar ular bo‘lmaganida, `ornatish` chaqirilgunga qadar obyekt noaniq holatda turardi. Obyektni yaratilish paytidayoq kerakli sana bilan to‘ldirish (masalan, `Sana s(28, 2, 2028);`) konstruktor yordamida mumkin bo‘ladi — 3-dars.

### 5.4. Ichki tasvirni almashtirish

Ichki tuzilishni yashirishning eng katta foydasi shundaki, uni keyinchalik **tashqi kodni o‘zgartirmasdan** almashtirish mumkin. Buni bitta interfeysli, lekin ichki tuzilishi butunlay boshqacha bo‘lgan ikki sinfda ko‘ramiz.

Kun davomidagi vaqtni (soat va daqiqa) saqlovchi `Vaqt` sinfi kerak. Birinchi, eng tabiiy variant — ikkita maydon.

**3-misol. Vaqt — 1-variant: soat va daqiqa**

```cpp
#include <iostream>
#include <iomanip>

class Vaqt {
public:
    bool ornatish(int s, int d) {
        if (s < 0 || s > 23 || d < 0 || d > 59) {
            return false;
        }
        soat = s;
        daqiqa = d;
        return true;
    }

    void qoshish(int daqiqalar) {
        int jami = (soat * 60 + daqiqa + daqiqalar) % 1440;
        if (jami < 0) {
            jami += 1440;
        }
        soat = jami / 60;
        daqiqa = jami % 60;
    }

    int farq(Vaqt& boshqa) {              // daqiqalarda
        return (soat * 60 + daqiqa) - (boshqa.soat * 60 + boshqa.daqiqa);
    }

    void chiqarish() {
        std::cout << std::setfill('0') << std::setw(2) << soat << ":"
                  << std::setw(2) << daqiqa << "\n";
    }

private:
    int soat = 0;
    int daqiqa = 0;
};

int main() {
    Vaqt boshlanish;
    boshlanish.ornatish(8, 30);

    Vaqt tugash = boshlanish;
    tugash.qoshish(80);                    // juftlik 80 daqiqa
    tugash.chiqarish();

    Vaqt tun;
    tun.ornatish(23, 50);
    tun.qoshish(25);
    tun.chiqarish();

    std::cout << "Juftlik davomiyligi: " << tugash.farq(boshlanish) << " daqiqa\n";
    std::cout << "sizeof(Vaqt) = " << sizeof(Vaqt) << "\n";
    return 0;
}
```

Natija:

```text
09:50
00:15
Juftlik davomiyligi: 80 daqiqa
sizeof(Vaqt) = 8
```

Ishlaydi, lekin `qoshish` va `farq` har safar soat va daqiqani daqiqaga aylantirib, keyin qaytadan ajratmoqda. Agar sinfda bunday amallar ko‘p bo‘lsa (vaqtlarni solishtirish, saralash, oraliqlarni hisoblash), vaqtni ichkarida **yarim tundan beri o‘tgan daqiqalar** soni sifatida saqlash qulayroq va tezroq. Ichki tasvirni almashtiramiz, interfeys va `main` esa harfma-harf o‘zgarishsiz qoladi.

**4-misol. Vaqt — 2-variant: yarim tundan beri daqiqalar**

```cpp
#include <iostream>
#include <iomanip>

class Vaqt {
public:
    bool ornatish(int s, int d) {
        if (s < 0 || s > 23 || d < 0 || d > 59) {
            return false;
        }
        daqiqalar = static_cast<short>(s * 60 + d);
        return true;
    }

    void qoshish(int qancha) {
        int jami = (daqiqalar + qancha) % 1440;
        if (jami < 0) {
            jami += 1440;
        }
        daqiqalar = static_cast<short>(jami);
    }

    int farq(Vaqt& boshqa) {
        return daqiqalar - boshqa.daqiqalar;
    }

    void chiqarish() {
        std::cout << std::setfill('0') << std::setw(2) << daqiqalar / 60 << ":"
                  << std::setw(2) << daqiqalar % 60 << "\n";
    }

private:
    short daqiqalar = 0;          // 0..1439 — 2 bayt yetarli
};

int main() {
    Vaqt boshlanish;
    boshlanish.ornatish(8, 30);

    Vaqt tugash = boshlanish;
    tugash.qoshish(80);
    tugash.chiqarish();

    Vaqt tun;
    tun.ornatish(23, 50);
    tun.qoshish(25);
    tun.chiqarish();

    std::cout << "Juftlik davomiyligi: " << tugash.farq(boshlanish) << " daqiqa\n";
    std::cout << "sizeof(Vaqt) = " << sizeof(Vaqt) << "\n";
    return 0;
}
```

Natija:

```text
09:50
00:15
Juftlik davomiyligi: 80 daqiqa
sizeof(Vaqt) = 2
```

`main` funksiyasi ikkala misolda bir xil va oxirgi satrdan boshqa barcha natijalar ham bir xil. O‘zgargan narsa — faqat sinf ichidagi tasvir: ikkita 4 baytli `int` o‘rniga bitta 2 baytli `short`, obyekt hajmi 8 baytdan 2 baytgacha kamaydi. Million vaqt yozuvini saqlaydigan jadval uchun bu 8 MB o‘rniga 2 MB degani — protsessor keshiga to‘rt barobar ko‘p yozuv sig‘adi.

Agar `soat` va `daqiqa` maydonlari ochiq bo‘lganida, bunday almashtirish imkonsiz bo‘lardi: dasturning `t.soat` yozilgan har bir joyini topib, qayta yozish kerak bo‘lardi. Yopiq maydonlar sinf yozuvchisiga **o‘zgartirish erkinligini** beradi.

Bitta muhim tafsilot: tashqi kod **matn** jihatidan o‘zgarmasa ham, obyekt hajmi o‘zgargani sababli uni **qayta kompilyatsiya** qilish kerak. Katta loyihalarda bu masala sinf e’loni va ta’riflarini alohida fayllarga ajratish orqali boshqariladi (8-dars).

Shu g‘oyaning amaliy misoli — pul. Ko‘p dasturlarda pul miqdori `double` da «so‘m.tiyin» ko‘rinishida saqlanadi va bu xatolarga olib keladi: `0.1 + 0.2` ikkilik sanoq tizimida aniq `0.3` ga teng emas. Shuning uchun moliyaviy tizimlarda summalar ichkarida eng kichik birlikda (tiyinda) butun son sifatida saqlanadi. Agar `Hisob` sinfi interfeysi to‘g‘ri tanlangan bo‘lsa, bunday o‘tishni ham tashqi kodga sezdirmasdan bajarish mumkin.

### 5.5. Sinf yozish tartibi

Yangi sinfni loyihalashda quyidagi tartib tavsiya etiladi:

1. **Tushunchani aniqlang.** Sinf nimani ifodalaydi? Uni bir jumlada ta’riflang: «`Sana` — Grigorian kalendaridagi haqiqiy sana».
2. **Invariantni yozing.** Obyekt qanday holatlarda «to‘g‘ri» hisoblanadi? Izoh sifatida sinf ichiga yozib qo‘ying.
3. **Interfeysni tanlang.** Bu tushuncha bilan qanday amallar bajariladi? Har bir amal uchun: u invariantni qanday saqlaydi, muvaffaqiyatsiz bo‘lsa nima qaytaradi?
4. **Ichki tasvirni tanlang.** Amallarni eng sodda va samarali bajarish uchun ma’lumot qanday saqlanishi kerak? Bu qaror keyinchalik o‘zgartirilishi mumkin.
5. **Yordamchi funksiyalarni ajrating.** Takrorlanadigan ichki hisob-kitoblar — yopiq funksiyalarga.

Nomlash bo‘yicha kelishuvlar (ushbu qo‘llanmada): sinf nomlari katta harf bilan boshlanadi (`Hisob`), a’zo funksiyalar va maydonlar kichik harf bilan, so‘zlar tutashtirilib (`pulYechish`, `joriyBalans`); amal bajaruvchi funksiyalar — fe’l, holatni so‘rovchi funksiyalar — ot yoki savol shaklida (`ortacha()`, `alochimi()`).

### Bob bo‘yicha xulosa

Sinf interfeysi — uning foydalanuvchi bilan shartnomasi: ochiq funksiyalar orqali amal bajariladi, sinf esa invariantni saqlashga kafolat beradi. Interfeys maydonlardan emas, masala sohasidagi amallardan kelib chiqishi kerak; har bir maydon uchun tekshiruvsiz «o‘rnatish» funksiyasi yopiq maydonni ochiq maydondan farqsiz qiladi. Takrorlanadigan ichki hisob-kitoblar yopiq yordamchi funksiyalarga ajratiladi. Ichki tasvirni yashirish uni keyinchalik tashqi kodni qayta yozmasdan almashtirish imkonini beradi: `Vaqt` sinfi ikki maydondan bitta `short` ga o‘tkazilganda `main` o‘zgarmadi, obyekt esa to‘rt barobar kichraydi.

### Nazorat savollari

1. Sinf interfeysi nima uchun «shartnoma» deb ataladi? Shartnomaning ikki tomoni kim va ular nimaga majbur?
2. 1-misoldagi sinf maydoni yopiq bo‘lsa ham, nima uchun u hech narsani himoya qilmaydi?
3. «Interfeys soha amallaridan kelib chiqishi kerak» degan qoidani `Talaba` sinfi misolida tushuntiring.
4. 2-misolda `kabisami` va `oyKunlari` nima uchun yopiq qilingan? Ularni ochish qanday zarar keltirishi mumkin?
5. 3- va 4-misollarda interfeys bir xil bo‘lsa ham, tashqi kodni nima uchun qayta kompilyatsiya qilish kerak?
6. Pul miqdorini `double` da saqlash qanday muammoga olib keladi va bu muammo sinf ichida qanday hal qilinadi?

### Amaliy topshiriqlar

**1-topshiriq.** 1-misoldagi `Hisob` ni qayta loyihalang: `balansniOrnatish` o‘rniga soha amallaridan iborat interfeys yarating va har bir funksiya invariantni qanday saqlashini izohda yozing.

**2-topshiriq.** `Sana` sinfiga (2-misol) `oldingiKun()` va `int yilKuni()` (yil boshidan nechanchi kun) funksiyalarini qo‘shing. Yangi yordamchi funksiya kerak bo‘lsa, uni yopiq qiling.

**3-topshiriq.** `Kasr` sinfini yozing: surat va maxraj yopiq maydonlari, `bool ornatish(int s, int m)` (maxraj 0 bo‘lsa rad etadi), `qoshish(Kasr& b)`, `kopaytirish(Kasr& b)`, `chiqarish()`. Invariant: kasr har doim qisqartirilgan va maxraj musbat. Qisqartirish uchun yopiq EKUB funksiyasidan foydalaning.

**4-topshiriq.** `Vaqt` sinfiga (3-misol) `bool oldinmi(Vaqt& boshqa)` funksiyasini qo‘shing. So‘ng xuddi shu funksiyani 4-misolga qo‘shing va qaysi variantda u soddaroq yozilganini solishtiring.

**5-topshiriq.** `Hisob` sinfini balansni so‘mda (`double`) saqlovchi variantda yozing va 0.10 so‘mni 10 marta qo‘yib, balansni 1.00 bilan solishtiring. So‘ng ichki tasvirni tiyinda saqlanadigan `long long` ga almashtiring, interfeysni (so‘mda qabul qilish va chiqarish) o‘zgartirmasdan.

**6-topshiriq.** 5.5-bo‘limdagi tartib bo‘yicha `Svetofor` sinfini loyihalang: tushuncha ta’rifi, invariant, interfeys (masalan, `keyingiHolat()`, `otishMumkinmi()`), ichki tasvir (`enum class` dan foydalaning) va yordamchi funksiyalar. So‘ng sinfni yozing va sinab ko‘ring.

## 6-bob. Kompleks loyiha: «Olimpiada reestri — sinflar bilan»

### Bobning maqsadi

Ushbu bobda 1-darsning yakuniy loyihasi — dasturlash olimpiadasi ishtirokchilari reestri — sinflar yordamida qayta quriladi. Loyiha darsda o‘rganilgan barcha vositalarni birlashtiradi: sinf va obyekt, yopiq maydonlar va invariantlar, soha amallaridan iborat interfeys, yopiq yordamchi funksiyalar, boshqa obyekt bilan ishlovchi a’zo funksiyalar, obyektlar massivini saqlovchi sinf. Bob oxirida natija 1-dars loyihasi bilan solishtiriladi va sinflar hali hal qilmagan muammolar aniqlanadi.

Bob yakunida talaba masala tushunchalarini sinflarga ajratib, har biri uchun invariant va interfeys tanlay olishi, bir sinf boshqa sinf obyektlarini qanday saqlashi va boshqarishini tushuntira olishi kerak.

### 6.1. Loyiha vazifasi

Olimpiada tashkilotchilari uchun dastur kerak. U quyidagilarni bajarishi lozim:

- ishtirokchilarni noyob raqam (id) va ism bilan ro‘yxatga olish;
- musobaqani boshlash va tugatish;
- musobaqa davomida har bir masala bo‘yicha ball (0–100) va jarima daqiqalarini qayd etish;
- qoidabuzarni chetlatish;
- yakuniy reytingni chiqarish: avval ball bo‘yicha (ko‘pi yuqorida), teng bo‘lsa — jarima bo‘yicha (kami yuqorida), chetlatilganlar — eng oxirida.

1-darsda xuddi shu masala `struct Ishtirokchi` va erkin funksiyalar bilan yechilgan edi. O‘sha loyiha oxirida ataylab yozilgan kodda 900 balli masala, manfiy jarima va orqaga qaytgan holat kompilyator qarshiligisiz paydo bo‘ldi. Endi maqsad — bunday holatlarni **sinfning o‘zi** rad etishi.

Loyihani soddaroq tutish uchun 1-dars versiyasidagi tug‘ilgan sana, manzil, dasturlash tili va mukofot maydonlari tushirib qoldirildi. Ularni qo‘shish mustaqil topshiriqlarda beriladi.

### 6.2. Loyihalash: tushunchalar, invariantlar, interfeys

5-bobdagi tartib bo‘yicha ishlaymiz. Masalada ikki tushuncha bor:

| Tushuncha                                        | Invariantlar                                                                                                                         | Interfeys (ochiq amallar)                                                                                                                                | Ichki tuzilish (yopiq)                        |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `Ishtirokchi` — olimpiadaning bitta qatnashchisi | id musbat va ism bo‘sh emas (ro‘yxatga olingandan keyin), id o‘zgarmaydi; har bir ball 0–100; jarima ≥ 0; holat faqat oldinga o‘tadi | `royxatgaOlish`, `boshlash`, `tugatish`, `chetlatish`, `ballQoyish`, `jarimaQoshish`, `jamiBall`, `yaxshiroqmi`, `qatorChiqarish` va o‘qish funksiyalari | maydonlar, `holatniOzgartirish`, `holatMatni` |
| `Reestr` — barcha ishtirokchilar ro‘yxati        | ishtirokchilar soni 0 dan `MAKS_ISHTIROKCHI` gacha; barcha id lar har xil                                                            | `qoshish`, `topish`, `barchasiniBoshlash`, `barchasiniTugatish`, `reytingChiqarish`, `ishtirokchilarSoni`                                                | massiv, son, `saralash`                       |

Bir nechta loyihaviy qarorni oldindan izohlaymiz:

- **Ball faqat oshishi mumkin.** Olimpiadada har bir masala bir necha marta topshiriladi va eng yaxshi natija hisobga olinadi. Shuning uchun `ballQoyish` past ballni qabul qiladi (amal to‘g‘ri), lekin saqlangan qiymatni kamaytirmaydi.
- **Holat o‘tishlari bitta yordamchi funksiyada.** `boshlash` va `tugatish` bir xil mantiqqa ega: «agar hozirgi holat X bo‘lsa, Y ga o‘t». Bu mantiq yopiq `holatniOzgartirish` ga ajratildi.
- **Ishtirokchilarni** **`Reestr`** **ro‘yxatga oladi.** `qoshish` funksiyasi id band emasligini tekshiradi va ishtirokchini ro‘yxatga oladi. Shu tarzda «barcha id lar har xil» degan invariant bir joyda ta’minlanadi.
- **`topish`** **ko‘rsatkich qaytaradi.** U reestr ichidagi obyektning manzilini beradi (topilmasa — `nullptr`). Tashqi kod ishtirokchini o‘zgartira oladi, lekin **faqat uning interfeysi orqali** — ya’ni ishtirokchi invariantini buza olmaydi. Id ni o‘zgartiruvchi funksiya yo‘qligi sababli reestr invarianti ham buzilmaydi.

### 6.3. To‘liq dastur

**1-misol. Olimpiada reestri**

```cpp
#include <iostream>
#include <iomanip>
#include <string>

// ===================== Umumiy turlar va o‘zgarmaslar =====================

enum class Holat { ROYXATDAN_OTGAN, QATNASHMOQDA, TUGATDI, CHETLATILDI };

const int MASALALAR = 5;
const int MAKS_ISHTIROKCHI = 50;

// =========================== Ishtirokchi ===========================
// Invariantlar:
//  1) id > 0 va ism bo‘sh emas — faqat ro‘yxatga olingandan keyin; id keyin o‘zgarmaydi;
//  2) har bir ball 0..100; ball faqat QATNASHMOQDA holatida qo‘yiladi;
//  3) jarima >= 0;
//  4) holat faqat oldinga o‘tadi: ROYXATDAN_OTGAN -> QATNASHMOQDA -> TUGATDI,
//     CHETLATILDI ga istalgan holatdan o‘tish mumkin, undan chiqib bo‘lmaydi.

class Ishtirokchi {
public:
    bool royxatgaOlish(int yangiId, const std::string& yangiIsm) {
        if (royxatda || yangiId <= 0 || yangiIsm.empty()) {
            return false;
        }
        id = yangiId;
        ism = yangiIsm;
        royxatda = true;
        return true;
    }

    bool boshlash() {
        return holatniOzgartirish(Holat::ROYXATDAN_OTGAN, Holat::QATNASHMOQDA);
    }

    bool tugatish() {
        return holatniOzgartirish(Holat::QATNASHMOQDA, Holat::TUGATDI);
    }

    bool chetlatish() {
        if (!royxatda || holat == Holat::CHETLATILDI) {
            return false;
        }
        holat = Holat::CHETLATILDI;
        return true;
    }

    bool ballQoyish(int masala, int ball) {
        if (holat != Holat::QATNASHMOQDA || masala < 1 || masala > MASALALAR
            || ball < 0 || ball > 100) {
            return false;
        }
        if (ball > ballar[masala - 1]) {       // eng yaxshi urinish saqlanadi
            ballar[masala - 1] = ball;
        }
        return true;
    }

    bool jarimaQoshish(int daqiqa) {
        if (holat != Holat::QATNASHMOQDA || daqiqa <= 0) {
            return false;
        }
        jarima += daqiqa;
        return true;
    }

    int raqami()      { return id; }
    std::string ismi() { return ism; }
    Holat holati()    { return holat; }

    int jamiBall() {
        int jami = 0;
        for (int i = 0; i < MASALALAR; i++) {
            jami += ballar[i];
        }
        return jami;
    }

    // reytingdagi tartib: chetlatilganlar oxirida, keyin ball (ko‘p), keyin jarima (kam)
    bool yaxshiroqmi(Ishtirokchi& b) {
        bool menChetda = holat == Holat::CHETLATILDI;
        bool uChetda = b.holat == Holat::CHETLATILDI;
        if (menChetda != uChetda) {
            return uChetda;
        }
        if (jamiBall() != b.jamiBall()) {
            return jamiBall() > b.jamiBall();
        }
        return jarima < b.jarima;
    }

    void qatorChiqarish() {
        std::cout << std::setw(4) << id << "  " << std::left << std::setw(18) << ism << std::right;
        for (int i = 0; i < MASALALAR; i++) {
            std::cout << std::setw(5) << ballar[i];
        }
        std::cout << std::setw(7) << jamiBall() << std::setw(8) << jarima
                  << "  " << holatMatni() << "\n";
    }

private:
    int id = 0;
    std::string ism;
    bool royxatda = false;
    Holat holat = Holat::ROYXATDAN_OTGAN;
    int ballar[MASALALAR] = {};
    int jarima = 0;                            // daqiqalarda

    bool holatniOzgartirish(Holat qaysidan, Holat qaysiga) {
        if (!royxatda || holat != qaysidan) {
            return false;
        }
        holat = qaysiga;
        return true;
    }

    std::string holatMatni() {
        switch (holat) {
            case Holat::ROYXATDAN_OTGAN: return "ro‘yxatda";
            case Holat::QATNASHMOQDA:    return "qatnashmoqda";
            case Holat::TUGATDI:         return "tugatdi";
            case Holat::CHETLATILDI:     return "chetlatildi";
        }
        return "?";
    }
};

// ============================== Reestr ==============================
// Invariantlar:
//  1) 0 <= soni <= MAKS_ISHTIROKCHI; royxat[0..soni-1] — ro‘yxatga olingan ishtirokchilar;
//  2) barcha id lar har xil.

class Reestr {
public:
    bool qoshish(int id, const std::string& ism) {
        if (soni == MAKS_ISHTIROKCHI || topish(id) != nullptr) {
            return false;
        }
        Ishtirokchi yangi;
        if (!yangi.royxatgaOlish(id, ism)) {
            return false;
        }
        royxat[soni] = yangi;
        soni++;
        return true;
    }

    Ishtirokchi* topish(int id) {
        for (int i = 0; i < soni; i++) {
            if (royxat[i].raqami() == id) {
                return &royxat[i];
            }
        }
        return nullptr;
    }

    void barchasiniBoshlash() {
        for (int i = 0; i < soni; i++) {
            royxat[i].boshlash();
        }
    }

    void barchasiniTugatish() {
        for (int i = 0; i < soni; i++) {
            royxat[i].tugatish();
        }
    }

    void reytingChiqarish() {
        saralash();
        std::cout << "  #    id  Ism              ";
        for (int i = 1; i <= MASALALAR; i++) {
            std::cout << "   M" << i;
        }
        std::cout << "   Jami  Jarima  Holat\n";
        for (int i = 0; i < soni; i++) {
            std::cout << std::setw(3) << i + 1 << " ";
            royxat[i].qatorChiqarish();
        }
    }

    int ishtirokchilarSoni() { return soni; }

private:
    Ishtirokchi royxat[MAKS_ISHTIROKCHI];
    int soni = 0;

    void saralash() {                          // o‘rinlarni almashtirish bilan saralash
        for (int i = 0; i < soni; i++) {
            for (int j = i + 1; j < soni; j++) {
                if (royxat[j].yaxshiroqmi(royxat[i])) {
                    Ishtirokchi vaqtincha = royxat[i];
                    royxat[i] = royxat[j];
                    royxat[j] = vaqtincha;
                }
            }
        }
    }
};

// =============================== Sinov ===============================

void natija(const std::string& amal, bool bajarildi) {
    std::cout << (bajarildi ? "[ bajarildi  ] " : "[ RAD ETILDI ] ") << amal << "\n";
}

int main() {
    Reestr r;
    natija("101 Kamola Rahimova qo‘shish", r.qoshish(101, "Kamola Rahimova"));
    natija("102 Sardor Toshmatov qo‘shish", r.qoshish(102, "Sardor Toshmatov"));
    natija("103 Dilnoza Yusupova qo‘shish", r.qoshish(103, "Dilnoza Yusupova"));
    natija("104 Jasur Karimov qo‘shish", r.qoshish(104, "Jasur Karimov"));
    natija("101 Ali Valiyev qo‘shish (id band)", r.qoshish(101, "Ali Valiyev"));
    natija("0 ismsiz ishtirokchi qo‘shish", r.qoshish(0, ""));

    Ishtirokchi* k = r.topish(101);
    natija("Musobaqa boshlanmasdan ball qo‘yish", k->ballQoyish(1, 100));

    r.barchasiniBoshlash();
    std::cout << "--- musobaqa boshlandi ---\n";

    k->ballQoyish(1, 100);
    k->ballQoyish(2, 100);
    k->ballQoyish(3, 60);
    natija("Kamola: 3-masalaga 900 ball", k->ballQoyish(3, 900));
    k->jarimaQoshish(40);

    Ishtirokchi* s = r.topish(102);
    s->ballQoyish(1, 100);
    s->ballQoyish(2, 100);
    s->ballQoyish(3, 60);
    s->jarimaQoshish(25);
    natija("Sardor: -300 daqiqa jarima", s->jarimaQoshish(-300));

    Ishtirokchi* d = r.topish(103);
    d->ballQoyish(1, 100);
    d->ballQoyish(4, 100);
    d->ballQoyish(5, 100);
    d->jarimaQoshish(10);

    Ishtirokchi* j = r.topish(104);
    j->ballQoyish(1, 100);
    j->ballQoyish(2, 100);
    j->ballQoyish(3, 100);
    j->ballQoyish(4, 100);
    natija("Jasurni chetlatish", j->chetlatish());
    natija("Jasurni qayta chetlatish", j->chetlatish());

    r.barchasiniTugatish();
    std::cout << "--- musobaqa tugadi ---\n";
    natija("Kamola: tugagandan keyin ball qo‘yish", k->ballQoyish(4, 100));
    natija("Kamolani qayta boshlash", k->boshlash());

    std::cout << "\nYakuniy reyting (" << r.ishtirokchilarSoni() << " ishtirokchi):\n";
    r.reytingChiqarish();
    return 0;
}
```

Natija:

```text
[ bajarildi  ] 101 Kamola Rahimova qo‘shish
[ bajarildi  ] 102 Sardor Toshmatov qo‘shish
[ bajarildi  ] 103 Dilnoza Yusupova qo‘shish
[ bajarildi  ] 104 Jasur Karimov qo‘shish
[ RAD ETILDI ] 101 Ali Valiyev qo‘shish (id band)
[ RAD ETILDI ] 0 ismsiz ishtirokchi qo‘shish
[ RAD ETILDI ] Musobaqa boshlanmasdan ball qo‘yish
--- musobaqa boshlandi ---
[ RAD ETILDI ] Kamola: 3-masalaga 900 ball
[ RAD ETILDI ] Sardor: -300 daqiqa jarima
[ bajarildi  ] Jasurni chetlatish
[ RAD ETILDI ] Jasurni qayta chetlatish
--- musobaqa tugadi ---
[ RAD ETILDI ] Kamola: tugagandan keyin ball qo‘yish
[ RAD ETILDI ] Kamolani qayta boshlash

Yakuniy reyting (4 ishtirokchi):
  #    id  Ism                 M1   M2   M3   M4   M5   Jami  Jarima  Holat
  1  103  Dilnoza Yusupova    100    0    0  100  100    300      10  tugatdi
  2  102  Sardor Toshmatov    100  100   60    0    0    260      25  tugatdi
  3  101  Kamola Rahimova     100  100   60    0    0    260      40  tugatdi
  4  104  Jasur Karimov       100  100  100  100    0    400       0  chetlatildi
```

### 6.4. Natijani tahlil qilish

Dastur boshida va musobaqa davomida qoidani buzishga qaratilgan sakkizta urinish qilindi va ularning barchasi rad etildi:

| Urinish                               | Kim rad etdi                 | Qaysi invariant himoyalandi        |
| ------------------------------------- | ---------------------------- | ---------------------------------- |
| Band id bilan qo‘shish                | `Reestr::qoshish` → `topish` | id lar noyobligi                   |
| id = 0, bo‘sh ism                     | `Ishtirokchi::royxatgaOlish` | id musbat, ism bo‘sh emas          |
| Boshlanmasdan ball qo‘yish            | `ballQoyish`                 | ball faqat `QATNASHMOQDA` holatida |
| 900 ball                              | `ballQoyish`                 | ball 0–100                         |
| −300 daqiqa jarima                    | `jarimaQoshish`              | jarima ≥ 0                         |
| Qayta chetlatish                      | `chetlatish`                 | `CHETLATILDI` dan chiqib bo‘lmaydi |
| Tugagandan keyin ball                 | `ballQoyish`                 | ball faqat `QATNASHMOQDA` holatida |
| Tugatgan ishtirokchini qayta boshlash | `holatniOzgartirish`         | holat faqat oldinga                |

1-darsdan asosiy farq: bu tekshiruvlarning birortasi `main` da yozilmagan. `main` faqat amallarni so‘raydi, sinflar esa ularni bajaradimi yoki yo‘qmi — o‘zi hal qiladi. Agar `main` da `k->ballar[2] = 900;` yoki `k->jarima = -300;` deb yozilsa, dastur umuman kompilyatsiya bo‘lmaydi.

Reytingga ham e’tibor bering. Sardor ham, Kamola ham 260 ball to‘pladi, lekin Sardorning jarimasi kamroq, shuning uchun u yuqorida. Jasur eng ko‘p — 400 ball to‘plagan, ammo chetlatilgani uchun oxirgi o‘rinda. Bu tartib qoidasi to‘liq `Ishtirokchi::yaxshiroqmi` ichida joylashgan va boshqa ishtirokchining yopiq `jarima` va `holat` maydonlariga to‘g‘ridan-to‘g‘ri murojaat qiladi — murojaat nazorati sinf darajasida ishlagani uchun (4-bob).

`Reestr::saralash` esa butun obyektlarni `=` bilan almashtiradi. 2-bobda ko‘rganimizdek, bunda barcha maydonlar, shu jumladan yopiqlari ham nusxalanadi. Nusxalash ishtirokchi invariantini buzmaydi: to‘g‘ri obyektning aniq nusxasi ham to‘g‘ri obyekt.

### 6.5. 1-dars loyihasi bilan solishtirish

1-dars yakunida to‘rt muammo sanab o‘tilgan edi. Ulardan qaysilari hal bo‘ldi?

| № | Muammo                           | 1-darsda                                          | Hozir                                                                                                             |
| - | -------------------------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 1 | Ichki qoidalar himoyasiz         | Har qanday kod istalgan maydonni o‘zgartira oladi | ✅ Hal bo‘ldi: maydonlar yopiq, o‘zgartirish faqat tekshiruvli amallar orqali                                      |
| 2 | Yaratilishda tekshiruv yo‘q      | `Ishtirokchi bosh{};` — ismsiz ishtirokchi        | ⚠️ Qisman: `Reestr` orqali yaratilganda tekshiriladi, lekin to‘g‘ridan-to‘g‘ri yaratilgan obyekt hali ham «bo‘sh» |
| 3 | Ma’lumot va amallar bog‘lanmagan | Erkin funksiyalar                                 | ✅ Hal bo‘ldi: amallar sinf a’zolari                                                                               |
| 4 | Standart operatorlar ishlamaydi  | `==`, `&lt;&lt;` yo‘q                             | ❌ Hal bo‘lmadi                                                                                                    |

### 6.6. Sinflar chegaralari va keyingi qadam

Ikkinchi muammoni yaqinroqdan ko‘ramiz. `Ishtirokchi` obyektini `Reestr` ni chetlab, to‘g‘ridan-to‘g‘ri yaratish mumkin:

**2-misol. Ro‘yxatga olinmagan ishtirokchi**

```cpp
#include <iostream>
#include <string>

class Ishtirokchi {
public:
    bool royxatgaOlish(int yangiId, const std::string& yangiIsm) {
        if (royxatda || yangiId <= 0 || yangiIsm.empty()) {
            return false;
        }
        id = yangiId;
        ism = yangiIsm;
        royxatda = true;
        return true;
    }

    int raqami()       { return id; }
    std::string ismi() { return ism; }
    bool royxatdami()  { return royxatda; }

private:
    int id = 0;
    std::string ism;
    bool royxatda = false;
};

int main() {
    Ishtirokchi x;                         // royxatgaOlish chaqirilmadi
    std::cout << "id = " << x.raqami() << ", ism = [" << x.ismi() << "], "
              << "ro‘yxatda: " << x.royxatdami() << "\n";
    return 0;
}
```

Natija:

```text
id = 0, ism = [], ro‘yxatda: 0
```

Obyekt mavjud, lekin hali «haqiqiy» ishtirokchi emas: id yo‘q, ism yo‘q. Buning oqibatlari 1-misolda allaqachon ko‘rinib turibdi: `royxatda` degan qo‘shimcha maydon kiritishga va `royxatgaOlish`, `holatniOzgartirish`, `chetlatish` funksiyalarida uni tekshirishga majbur bo‘ldik. Bu maydon masala sohasiga tegishli emas — u faqat obyekt «yarim tayyor» holatda yaratilishi mumkinligi sababli kerak. Har bir yangi funksiya yozganda bu tekshiruvni eslab qolish kerak — 1-bobdagi «qoidani har bir funksiyada takrorlash» muammosining kichik qaytishi.

Ideal holatda id va ismsiz ishtirokchi **umuman yaratilmasligi** kerak: `Ishtirokchi x;` kompilyatsiya xatosi bo‘lishi, to‘g‘ri yaratish esa `Ishtirokchi x(101, "Kamola Rahimova");` kabi bitta qadamda bo‘lishi kerak. Buning uchun yaratilish paytida avtomatik chaqiriladigan va qiymatlarni tekshiradigan maxsus a’zo funksiya — **konstruktor** kerak.

To‘rtinchi muammo ham o‘z joyida:

**3-misol. Sinf obyektlari uchun standart operatorlar**

```cpp
#include <iostream>
#include <string>

class Ishtirokchi {
public:
    bool royxatgaOlish(int yangiId, const std::string& yangiIsm) {
        if (royxatda || yangiId <= 0 || yangiIsm.empty()) {
            return false;
        }
        id = yangiId;
        ism = yangiIsm;
        royxatda = true;
        return true;
    }

private:
    int id = 0;
    std::string ism;
    bool royxatda = false;
};

int main() {
    Ishtirokchi a;
    Ishtirokchi b;
    a.royxatgaOlish(101, "Kamola Rahimova");
    b.royxatgaOlish(102, "Sardor Toshmatov");

    if (a == b) {
        std::cout << "teng\n";
    }
    std::cout << a << "\n";
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:28:11: error: no match for ‘operator==’ (operand types are ‘Ishtirokchi’ and ‘Ishtirokchi’)
main.cpp:31:15: error: no match for ‘operator<<’ (operand types are ‘std::ostream’ {aka ‘std::basic_ostream<char>’} and ‘Ishtirokchi’)
```

Kompilyator ikki `Ishtirokchi` ni qanday solishtirishni ham, ularni qanday chiqarishni ham bilmaydi. Shu sababli 1-misolda `yaxshiroqmi` va `qatorChiqarish` kabi oddiy funksiyalar yozishga to‘g‘ri keldi. Standart operatorlarga o‘z sinfi uchun ma’no berish — **operatorlarni qayta yuklash** — imkoniyati mavjud.

Bitta yashirin muammo ham bor. `jamiBall()`, `raqami()`, `ismi()` kabi funksiyalar obyekt holatini o‘zgartirmaydi, lekin kompilyator buni bilmaydi. Shuning uchun ishtirokchini 1-darsdagidek `const Ishtirokchi&` orqali uzatib bo‘lmadi va `yaxshiroqmi(Ishtirokchi& b)` parametri o‘zgartirishga ochiq qoldi. «Bu funksiya obyektni o‘zgartirmaydi» degan va’dani kompilyatorga bildirish `const` a’zo funksiyalar orqali amalga oshiriladi.

Qolgan muammolar va ularning yechimlari:

| Muammo                                                                        | Qaysi mavzuda hal bo‘ladi           |
| ----------------------------------------------------------------------------- | ----------------------------------- |
| Obyekt «yarim tayyor» holatda yaratilishi mumkin; yaratilishda tekshiruv yo‘q | 3-dars: konstruktor                 |
| Obyekt umri tugaganda resurslarni bo‘shatish (fayl, dinamik xotira)           | 3-dars: destruktor va RAII          |
| O‘qish va yozish funksiyalarini tizimli loyihalash                            | 3-dars: getter va setter            |
| O‘zgartirmaydigan funksiyalarni belgilash, `const&` orqali uzatish            | 4-dars: `const` a’zo funksiyalar    |
| Sinfga tegishli umumiy qiymatlar (`MAKS_ISHTIROKCHI` kabi)                    | 4-dars: `static` a’zolar            |
| `==`, `&lt;`, `&lt;&lt;` operatorlari                                         | 4-dars: operatorlarni qayta yuklash |

### 6.7. Mustaqil kompleks topshiriqlar

**1-topshiriq.** Reestrga foydalanuvchi bilan muloqot qiluvchi menyu qo‘shing: 1 — ishtirokchi qo‘shish, 2 — ball qo‘yish, 3 — jarima, 4 — chetlatish, 5 — reyting, 0 — chiqish. Barcha kiritilgan qiymatlar sinflar tomonidan tekshirilishi kerak; `main` da qo‘shimcha tekshiruv yozmang.

**2-topshiriq.** `Ishtirokchi` ga 5-bobdagi `Sana` sinfidan foydalanib tug‘ilgan sana maydonini qo‘shing. Ishtirokchi yoshi olimpiada kunida 14 dan 18 gacha bo‘lishi invariant bo‘lsin.

**3-topshiriq.** 1-dars loyihasidagi dasturlash tili (`enum class Til`) va mukofot ma’lumotlarini qo‘shing. Mukofotlarni faqat musobaqa tugagandan keyin `Reestr::mukofotlash()` funksiyasi taqsimlasin: 1-o‘rin — 1-darajali diplom, 2–3-o‘rinlar — 2-darajali, chetlatilganlarga — hech narsa.

**4-topshiriq.** `Reestr::ochirish(int id)` funksiyasini yozing. Reestr invariantini (massivning birinchi `soni` ta elementi — haqiqiy ishtirokchilar) qanday saqlashni o‘ylab ko‘ring.

**5-topshiriq.** 6.2-bo‘limda `topish` ko‘rsatkich qaytaradi. Agar u `Ishtirokchi` ni qiymat bo‘yicha (nusxa) qaytarganida, `main` dagi `ballQoyish` chaqiruvlari bilan nima bo‘lardi? Buni dastur bilan tekshiring va natijani tushuntiring.

**6-topshiriq.** Har bir masala bo‘yicha to‘liq (100 ball) yechganlar sonini va eng qiyin masalani chiqaruvchi `Reestr::masalaStatistikasi()` funksiyasini yozing. Buning uchun `Ishtirokchi` interfeysiga qanday funksiya qo‘shish kerak bo‘ladi? Barcha ballarni bir massiv qilib tashqariga berish yaxshi yechimmi?

### 6.8. Yakuniy nazorat savollari

1. Protsedurali va obyektga yo‘naltirilgan yondashuvlarda «olimpiada qoidalari» kodning qayerida joylashadi? Ikki loyihani solishtirib javob bering.
2. `Ishtirokchi` va `Reestr` sinflarining invariantlarini sanab bering. Ularning har birini qaysi funksiyalar ta’minlaydi?
3. `Reestr::topish` ichki obyektning manzilini qaytaradi. Bu nima uchun reestr va ishtirokchi invariantlarini buzmaydi?
4. `yaxshiroqmi` funksiyasi boshqa ishtirokchining yopiq maydonlariga qanday murojaat qila oladi?
5. `royxatda` maydoni nima uchun kerak bo‘ldi va qaysi C++ vositasi uni ortiqcha qiladi?
6. `private` maydonlar loyihadagi ma’lumotlarni xotirani o‘qiy oladigan hujumchidan himoya qiladimi? Javobingizni 4-bob asosida tushuntiring.

### Bob bo‘yicha xulosa

Loyiha masala tushunchalarini ikki sinfga ajratishdan boshlandi: bitta qatnashchi — `Ishtirokchi`, ularning to‘plami — `Reestr`. Har bir sinf uchun avval invariantlar, so‘ng ularni saqlovchi soha amallari tanlandi; maydonlar va yordamchi funksiyalar yopildi. Natijada qoidani buzishga qaratilgan barcha urinishlar sinflarning o‘zi tomonidan rad etildi, maydonlarga to‘g‘ridan-to‘g‘ri yozish esa kompilyatsiya xatosiga aylandi. 1-dars muammolaridan ikkitasi — himoyasiz qoidalar va ma’lumot bilan amallarning ajralganligi — hal bo‘ldi. Yaratilish paytidagi tekshiruv, holatni o‘zgartirmaydigan funksiyalarni belgilash va standart operatorlar hali yo‘q; ular keyingi mavzularda — konstruktorlar, `const` a’zo funksiyalar va operatorlarni qayta yuklash orqali hal qilinadi.
