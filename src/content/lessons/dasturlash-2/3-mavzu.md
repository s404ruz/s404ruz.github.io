---
title: "Konstruktor, destruktor, RAII"
subtitle: "Inkapsulyatsiya tamoyili. Getter va setter funksiyalari. this ko‘rsatkichi"
course: "dasturlash-2"
kind: "mavzu"
number: 3
slug: "3-mavzu"
notionId: "304bf1d8-d31f-80a7-ad36-f3757896a648"
updated: "2026-12-16T12:36:00.000Z"
---

### Mundarija

1. Konstruktor. Ismi yo‘q ishtirokchi muammosi, konstruktor qoidalari, ta’rifni sinfdan tashqariga chiqarish, obyekt yaratish yozuvlari, xotirani kim ajratishi.
2. Konstruktor turlari. Argumentsiz konstruktor, bir nechta konstruktor, standart argumentlar, delegatsiya, `explicit`, nusxa konstruktori, obyektlar massivi.
3. Initsializatsiya ro‘yxati va noto‘g‘ri argumentlar. Initsializatsiya va o‘zlashtirish farqi, ro‘yxatsiz ishlamaydigan holatlar, e’lon tartibi, `throw` bilan rad etish.
4. Destruktor va obyekt umri. `~Sinf()`, obyektlar qaysi tartibda ketadi, unutilgan `delete`, ichki obyektlar, nomsiz obyektlar.
5. RAII. Resursni sinfga topshirish, `Bufer`, double free va uning xavfi, chuqur nusxa, uchlik qoidasi, `std::string` nega bunday muammo bermaydi.
6. `this` ko‘rsatkichi. Funksiya qaysi obyekt bilan ishlayotganini qanday biladi, `ism = ism;` xatosi, zanjirli chaqiruv, o‘z hisobiga o‘tkazma.
7. Getter va setter. Inkapsulyatsiya to‘liq ko‘rinishda, umumiy tekshiruv, «har maydonga setter» xatosi, ichki tasvirni yashirish, havola qaytaruvchi getter.
8. Kompleks loyiha: olimpiada reestrini qayta qurish. Konstruktorli `Ishtirokchi`, xotirasini o‘zi boshqaradigan `Reestr`, chuqur nusxa, keyingi mavzuga ko‘prik.

---

## 1-bob. Konstruktor

### Bobning maqsadi

2-darsda yopiq maydonlar va tekshiruvli funksiyalar obyektni umri davomida himoya qilishini ko‘rdik. Lekin obyekt endigina paydo bo‘lgan lahzada uni kim tekshiradi? Hozircha hech kim. Bu bobda shu bo‘shliq qanchalik xavfli ekanini ko‘ramiz va uni yopadigan vosita, konstruktor bilan tanishamiz. Konstruktorni e’lon qilish va ta’riflash qoidalari, obyekt yaratishning turli yozuvlari, so‘ngra obyekt uchun xotira qayerdan kelishi ko‘rib chiqiladi.

Bobni o‘qib bo‘lgach, parametrli konstruktorni sinf ichida ham, tashqarisida ham yoza olasiz. Yana bir narsani tushuntira olishingiz kerak: konstruktor obyekt uchun xotira ajratmaydi, u tayyor joyni to‘ldiradi.

### 1.1. Ismi yo‘q ishtirokchi

2-dars loyihasida ishtirokchini qo‘shish uchun ikki qator yozardik. Agar ikkinchi qatorni yozishni unutsak nima bo‘ladi? Dastur kompilyatsiya qilinadi, ishlaydi ham. Xo‘sh, reestrda turgan bu obyekt kim?

```cpp
Ishtirokchi yangi;                       // 1-bosqich: obyekt bor, lekin u hech kim emas
yangi.royxatgaOlish(101, "Kamola");      // 2-bosqich: endi u haqiqiy ishtirokchi
```

Ikki qator orasida obyekt «yarim tayyor»: id si ham, ismi ham yo‘q, lekin u bilan bemalol ishlash mumkin. Shu sababli 2-darsda sinfga `royxatda` maydonini qo‘shib, har bir funksiyada «ro‘yxatga olinganmi?» deb tekshirishga majbur bo‘lgandik. Kompilyator esa ikkinchi qator unutilganini sezmaydi.

Maydonlarga sukut bo‘yicha qiymat berilmagan bo‘lsa, ahvol yanada yomon. Quyidagi sinfda sonli maydonlarga boshlang‘ich qiymat berilmagan:

**1-misol. Boshlang‘ich qiymatsiz obyekt**

```cpp
#include <iostream>

class Sana {
public:
    void chiqarish() {
        std::cout << kun << "." << oy << "." << yil << "\n";
    }

private:
    int kun;
    int oy;
    int yil;
};

int main() {
    Sana s;          // maydonlar hech qanday qiymat olmadi
    s.chiqarish();
    return 0;
}
```

Natija:

```text
32616.0.0
```

Sizning kompyuteringizda boshqa sonlar chiqishi mumkin. Lokal obyekt stek deb ataladigan xotira sohasida joylashadi. Bu soha funksiyalar chaqirilganda qayta-qayta ishlatiladi va uni hech kim tozalamaydi, shuning uchun maydonlarda oldin shu joyni egallagan funksiyalardan qolgan qiymatlar turibdi. Bunday qiymatni o‘qish C++ standartida aniqlanmagan xatti-harakat (undefined behavior) deyiladi va natija haqida hech narsa kafolatlanmaydi.

Laboratoriyada ba’zan shunday bo‘ladi: talabaning kompyuterida tasodifan `0.0.0` chiqadi va u «ishlayapti-ku» deydi. Optimallashtirish yoqilsa yoki dastur boshqa kompyuterda ishga tushirilsa, o‘sha joyda boshqa son paydo bo‘ladi. Aniqlanmagan xatti-harakatni «ishladi» degan natija bilan tekshirib bo‘lmaydi.

2-darsda bu muammo sukut bo‘yicha qiymatlar bilan qisman hal qilingan edi (`int kun = 1;`). Lekin «1.1.2000» ham bu odamning tug‘ilgan kuni emas, shunchaki zararsiz qiymat. Aslida bizga boshqa narsa kerak: sanasiz sana obyekti umuman yaratilmasin, yaratilgani esa birinchi lahzadan to‘g‘ri bo‘lsin.

### 1.2. Obyekt bilan birga ishga tushadigan funksiya

Maydonlarni to‘ldirish ishini obyekt yaratilgan lahzaning o‘ziga bog‘lab qo‘yish mumkinmi, shunda uni unutishning iloji bo‘lmasa? C++ da aynan shunday funksiya bor.

**Konstruktor** — obyekt yaratilayotgan paytda avtomatik ravishda chaqiriladigan maxsus a’zo funksiya. Uning vazifasi — yangi obyektni ishlatishga tayyor holatga keltirish, ya’ni maydonlarni to‘g‘ri qiymatlar bilan to‘ldirish va sinf invariantini o‘rnatish.

Uni oddiy a’zo funksiyadan uchta qoida ajratadi. Nomi sinf nomi bilan bir xil: `Sana` sinfining konstruktori ham `Sana` deb ataladi. Qaytarish turi yo‘q, `void` ham yozilmaydi. Va uni dasturchi o‘zi chaqirmaydi: obyekt e’lon qilinishi bilan chaqiruvni kompilyator qo‘yadi.

Birinchi marta konstruktor yozayotgan talabalar ko‘pincha uning oldiga `void` qo‘shib qo‘yadi. Kompilyator bunga «return type specification for constructor invalid» deb javob beradi; bu xabarni ko‘rsangiz, sababi shu.

**2-misol. Parametrli konstruktor**

```cpp
#include <iostream>

class Sana {
public:
    Sana(int k, int o, int y) {
        kun = k;
        oy = o;
        yil = y;
        std::cout << "Konstruktor ishladi: " << kun << "." << oy << "." << yil << "\n";
    }

    void chiqarish() {
        std::cout << kun << "." << oy << "." << yil << "\n";
    }

private:
    int kun;
    int oy;
    int yil;
};

int main() {
    std::cout << "main boshlandi\n";
    Sana tugilgan(28, 2, 2006);
    Sana bayram(21, 3, 2027);
    std::cout << "obyektlar tayyor\n";
    tugilgan.chiqarish();
    bayram.chiqarish();
    return 0;
}
```

Natija:

```text
main boshlandi
Konstruktor ishladi: 28.2.2006
Konstruktor ishladi: 21.3.2027
obyektlar tayyor
28.2.2006
21.3.2027
```

E’tibor bering: `Sana tugilgan(28, 2, 2006);` satrida hech qanday funksiya nomi yozilmagan, lekin konstruktor chaqirildi va xabar chiqardi. Argumentlar obyekt nomidan keyingi qavslarda beriladi va konstruktor parametrlariga uzatiladi. Endi `chiqarish()` chaqirilgan paytda maydonlar albatta to‘ldirilgan — buni sinfning o‘zi kafolatlaydi.

Konstruktor `public` bo‘limda e’lon qilinadi, aks holda sinfdan tashqarida obyekt yaratib bo‘lmaydi: obyekt yaratish ham murojaat darajasi tekshiriladigan chaqiruvdir.

### 1.3. Endi `Sana s;` yozib bo‘lmaydi

Konstruktor yozildi. Lekin kimdir eski odat bilan `Sana s;` yozsa-chi? Kompilyator bu obyektni qanday sana bilan to‘ldiradi?

**3-misol. Konstruktori bor sinfning argumentsiz obyekti**

```cpp
class Sana {
public:
    Sana(int k, int o, int y) {
        kun = k;
        oy = o;
        yil = y;
    }

private:
    int kun;
    int oy;
    int yil;
};

int main() {
    Sana s;          // qaysi sana?
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:16:10: error: no matching function for call to ‘Sana::Sana()’
```

Xabar «`Sana::Sana()` chaqiruviga mos funksiya topilmadi» deydi. Kompilyator `Sana s;` yozuvini argumentsiz konstruktor chaqiruvi sifatida tushundi, sinfda esa faqat uch parametrli konstruktor bor. 1-misoldagi jim xato (tasodifiy qiymatlar) endi kompilyatsiya xatosiga aylandi. Bu xuddi 2-darsdagi `private` bilan bir xil g‘oya: qoidaga zid kod umuman kompilyatsiya qilinmaydi.

2-darsda `Hisob h{"Aziz Karimov", 500000};` yozuvida ham xuddi shu shakldagi xabar chiqqan edi: «`Hisob::Hisob(...)` topilmadi». O‘shanda kompilyator aynan konstruktorni qidirgan edi.

### 1.4. Ta’rifni sinfdan tashqariga chiqarish

Sinf kattalashgan sari uning e’lonini o‘qish qiyinlashadi: kimdir faqat qanday funksiyalar borligini bilmoqchi, lekin uzun tanalar orasida adashadi. Konstruktor tanasini ham boshqa a’zo funksiyalar kabi tashqariga chiqarsa bo‘ladimi?

Bo‘ladi. Konstruktor ham a’zo funksiya, shuning uchun uni 2-darsdagi kabi sinfdan tashqarida `SinfNomi::` orqali ta’riflash mumkin. Bu holatda yozuv biroz g‘alati ko‘rinadi — nom ikki marta takrorlanadi: `Sana::Sana`. Birinchi `Sana` — sinf nomi, ikkinchisi — konstruktor nomi. Qaytarish turi bu yerda ham yozilmaydi.

**4-misol. Sinfdan tashqarida ta’riflangan konstruktor**

```cpp
#include <iostream>
#include <string>

class Talaba {
public:
    Talaba(const std::string& ism, int kurs, double reyting);   // faqat e’lon
    void chiqarish();

private:
    std::string ism_;
    int kurs_;
    double reyting_;
};

Talaba::Talaba(const std::string& ism, int kurs, double reyting) {
    ism_ = ism;
    kurs_ = kurs;
    reyting_ = reyting;
}

void Talaba::chiqarish() {
    std::cout << ism_ << ", " << kurs_ << "-kurs, reyting " << reyting_ << "\n";
}

int main() {
    Talaba a("Aziza Qodirova", 2, 4.7);
    Talaba b("Bekzod Ergashev", 1, 3.9);
    a.chiqarish();
    b.chiqarish();
    return 0;
}
```

Natija:

```text
Aziza Qodirova, 2-kurs, reyting 4.7
Bekzod Ergashev, 1-kurs, reyting 3.9
```

Bu misolda maydon nomlari pastki chiziq bilan tugaydi (`ism_`). Bu — parametr va maydon nomlari to‘qnashmasligi uchun keng tarqalgan odatlardan biri. Agar parametr ham, maydon ham `ism` deb nomlansa nima bo‘lishi 6-bobda ko‘riladi.

Katta loyihalarda sinf e’loni sarlavha (`.h`) fayliga, a’zo funksiyalar va konstruktor ta’riflari esa `.cpp` fayliga yoziladi. Bu tartib 8-darsda o‘rganiladi.

### 1.5. Qavs, jingalak qavs yoki tenglik belgisi?

Internetdagi kodlarda bitta sinf obyekti goh `Nuqta a(1, 2)`, goh `Nuqta b{1, 2}`, goh `Nuqta c = Nuqta(1, 2)` deb yaratiladi. Ular bir-biridan farq qiladimi? Tekshirib ko‘ramiz:

**5-misol. Bir konstruktor — to‘rt xil yozuv**

```cpp
#include <iostream>

class Nuqta {
public:
    Nuqta(int a, int b) {
        x = a;
        y = b;
        std::cout << "Nuqta(" << x << ", " << y << ") yaratildi\n";
    }

    int yigindi() {
        return x + y;
    }

private:
    int x;
    int y;
};

Nuqta markaz() {
    return Nuqta(0, 0);          // nomsiz obyekt yaratib qaytarish
}

int main() {
    Nuqta a(1, 2);               // qavslar bilan
    Nuqta b{3, 4};               // jingalak qavslar bilan
    Nuqta c = Nuqta(5, 6);       // nomsiz obyekt bilan initsializatsiya
    Nuqta d = {7, 8};            // ro‘yxat bilan initsializatsiya
    Nuqta m = markaz();
    std::cout << "Yig‘indilar: " << a.yigindi() << " " << b.yigindi() << " " << c.yigindi()
              << " " << d.yigindi() << " " << m.yigindi() << "\n";
    return 0;
}
```

Natija:

```text
Nuqta(1, 2) yaratildi
Nuqta(3, 4) yaratildi
Nuqta(5, 6) yaratildi
Nuqta(7, 8) yaratildi
Nuqta(0, 0) yaratildi
Yig‘indilar: 3 7 11 15 0
```

`Nuqta c = Nuqta(5, 6);` ko‘rinishidan go‘yo avval nomsiz obyekt yaratilib, keyin `c` ga nusxalanadigandek tuyuladi. Lekin natijada `c` uchun faqat bitta «yaratildi» xabari bor. C++17 standartidan boshlab bunday holatda oraliq obyekt yaratilmaydi: `Nuqta(5, 6)` to‘g‘ridan-to‘g‘ri `c` ning xotirasida quriladi. Xuddi shu qoida `return Nuqta(0, 0);` uchun ham ishlaydi — obyekt chaqiruvchi funksiyadagi `m` ning joyida quriladi.

Jingalak qavsli yozuvning bitta afzalligi bor: u toraytiruvchi o‘girishlarga yo‘l qo‘ymaydi. `Nuqta p(2.7, 1);` jimgina `x = 2` qiladi, `Nuqta p{2.7, 1};` esa kompilyatsiya xatosi beradi («narrowing conversion»). Shuning uchun ko‘plab zamonaviy qo‘llanmalar jingalak qavslarni tavsiya qiladi.

Endi ko‘p talabalar tushadigan bir tuzoq. Argumentsiz obyekt kerak bo‘lsa, qo‘l o‘z-o‘zidan bo‘sh qavs yozadi:

**6-misol. Bo‘sh qavslar tuzog‘i**

```cpp
#include <iostream>

class Taymer {
public:
    Taymer() {
        std::cout << "Taymer yaratildi\n";
    }
    void boshlash() {
        std::cout << "boshlandi\n";
    }
};

int main() {
    Taymer t();      // obyekt emas!
    t.boshlash();
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:15:7: error: request for member ‘boshlash’ in ‘t’, which is of non-class type ‘Taymer()’
```

C++ grammatikasi `Taymer t();` ni obyekt emas, «argument olmaydigan va `Taymer` qaytaradigan `t` nomli funksiyaning e’loni» deb o‘qiydi. Shuning uchun xabarda `t` ning turi `Taymer()` (funksiya) deb ko‘rsatilgan. Argumentsiz obyekt `Taymer t;` yoki `Taymer t{};` ko‘rinishida yaratiladi. g++ bu holatda alohida ogohlantirish ham beradi: «empty parentheses were disambiguated as a function declaration».

### 1.6. Konstruktor xotira ajratadimi?

«Konstruktor obyektni yaratadi» degan gapni ko‘p eshitasiz. Shundan ko‘pincha «demak, obyekt uchun xotirani ham konstruktor ajratadi» degan xulosa chiqariladi. Bu noto‘g‘ri, va bu farqni bilish keyingi boblarda, ayniqsa `new` va `delete` bilan ishlaganda kerak bo‘ladi.

Obyektning paydo bo‘lishi ikki qadamdan iborat. Avval obyekt uchun joy ajratiladi. Lokal obyekt uchun bu ishni kompilyator o‘zi qiladi, dinamik obyekt uchun esa `new`. Keyin shu tayyor joyda konstruktor chaqiriladi va maydonlarni to‘ldiradi. Uyga o‘xshatsak, xonani quruvchilar quradi, konstruktor esa unga kirib mebel qo‘yadi. Mebel qo‘yuvchi xona qurmaydi.

Xotirada bu qanday ko‘rinadi? Lokal obyektlar stekda turadi. Stek — har bir funksiya chaqirilganda uning lokal o‘zgaruvchilari uchun joy ajratiladigan xotira sohasi. Funksiya boshlanganda protsessor bitta amal bilan barcha lokal o‘zgaruvchilar uchun joy ajratadi, funksiya tugaganda bu joy yana bitta amal bilan bo‘shaydi. Shuning uchun lokal obyekt yaratish juda tez. Dinamik obyektlar esa uyumda (heap) turadi: `new` shu katta sohadan kerakli o‘lchamdagi bo‘sh blokni qidirib topadi va uning manzilini qaytaradi. Ikkala holatda ham konstruktor ishga tushganda joy allaqachon tayyor: konstruktor shu joyning manzilini oladi va maydonlarni o‘sha manzil bo‘yicha yozadi.

**7-misol. Lokal va dinamik obyekt**

```cpp
#include <iostream>

class Nuqta {
public:
    Nuqta(int a, int b) {
        x = a;
        y = b;
        std::cout << "  konstruktor: (" << x << ", " << y << ")\n";
    }

    void chiqarish() {
        std::cout << "  nuqta (" << x << ", " << y << ")\n";
    }

private:
    int x, y;
};

int main() {
    std::cout << "1. Lokal obyekt\n";
    Nuqta p(3, 4);
    p.chiqarish();

    std::cout << "2. Ko‘rsatkich e’lon qilindi\n";
    Nuqta* q;

    std::cout << "3. new bilan dinamik obyekt\n";
    q = new Nuqta(5, 6);
    q->chiqarish();
    delete q;
    return 0;
}
```

Natija:

```text
1. Lokal obyekt
  konstruktor: (3, 4)
  nuqta (3, 4)
2. Ko‘rsatkich e’lon qilindi
3. new bilan dinamik obyekt
  konstruktor: (5, 6)
  nuqta (5, 6)
```

Ikkinchi qadamga e’tibor bering: `Nuqta* q;` satrida konstruktor ishlamadi. Ko‘rsatkich obyekt emas, unda faqat manzil saqlanadi, hali hech qanday `Nuqta` yo‘q. Obyekt faqat `new Nuqta(5, 6)` da paydo bo‘ldi.

Demak, `new Nuqta(5, 6)` ifodasi ikki ishni bajaradi: obyekt uchun xotira oladi va shu xotirada konstruktorni chaqiradi. Dasturlash 1 da `new` ni «xotira ajratadi» deb o‘rgangan edik. Endi to‘liqroq aytish mumkin: `new` xotira ajratadi va o‘sha xotirada obyektni quradi. `delete` esa teskarisini qiladi: avval obyektni «buzadi», keyin xotirani qaytaradi. Obyektni buzish ishi 4-bobda o‘rganiladi.

Ba’zi talabalar «konstruktor dasturni sekinlashtiradimi?» deb so‘raydi. Yo‘q. Konstruktor oddiy funksiya chaqiruvi, uni yozmasak ham maydonlarni baribir qayerdadir to‘ldirishga to‘g‘ri kelardi.

### Bob bo‘yicha xulosa

Konstruktor — obyekt yaratilganda avtomatik chaqiriladigan, sinf nomi bilan atalgan va qaytarish turi bo‘lmagan a’zo funksiya. U obyektni birinchi lahzadan boshlab to‘g‘ri holatga keltiradi. Sinfda parametrli konstruktor bo‘lsa, argumentsiz obyekt yaratish kompilyatsiya xatosiga aylanadi va «yarim tayyor» obyekt muammosi yo‘qoladi. Konstruktor sinf ichida yoki tashqarisida `Sinf::Sinf(...)` shaklida ta’riflanadi. Obyekt `()`, `{}` va `=` yozuvlari bilan yaratiladi; `T t();` esa obyekt emas, funksiya e’loni. Obyekt uchun joy konstruktordan oldin ajratiladi (lokal obyekt uchun stekda, dinamik obyekt uchun `new` orqali uyumda), konstruktor esa shu tayyor joyni to‘ldiradi.

### Nazorat savollari

1. 1-misoldagi dastur nima uchun har safar boshqa natija berishi mumkin? Bu xatoni kompilyator nega to‘xtatmaydi?
2. Konstruktorni oddiy a’zo funksiyadan ajratib turadigan uchta qoidani ayting.
3. Sinfga parametrli konstruktor qo‘shilgandan keyin `Sana s;` nima uchun kompilyatsiya qilinmaydi? Bu yaxshimi yoki yomonmi?
4. `Sana::Sana(int k, int o, int y)` yozuvidagi ikki `Sana` so‘zi nimani bildiradi?
5. `Taymer t();` va `Taymer t{};` yozuvlari orasidagi farq nima?
6. «Konstruktor obyekt uchun xotira ajratadi» degan gap to‘g‘rimi? `new Nuqta(5, 6)` ifodasi qanday ikki ishni bajaradi?

### Amaliy topshiriqlar

1. `Kitob` sinfini yozing: yopiq maydonlar — nomi, muallifi, sahifalar soni. Uch parametrli konstruktor va `chiqarish()` funksiyasini qo‘shing. `main` da uchta kitob yarating.
2. 1-topshiriqdagi konstruktorni sinfdan tashqarida ta’riflang. So‘ng ta’rifda `Kitob::` ni ataylab olib tashlang va kompilyator xabarini o‘qing. Nima uchun xabar konstruktor haqida emas?
3. `Vaqt` sinfini yozing (soat, daqiqa). Konstruktorga 1.5-bo‘limdagi to‘rt xil yozuv bilan argument bering. So‘ng `Vaqt v{9.5, 30};` va `Vaqt v(9.5, 30);` yozuvlarini sinab, farqni tushuntiring.
4. Konstruktoriga xabar chiqarish qo‘shilgan sinfdan 3 elementli massiv yaratishga urinib ko‘ring: `Sana kunlar[3];`. Kompilyator xabarini o‘qing. Massivni qanday yaratish mumkinligini 2-bobni o‘qishdan oldin taxmin qiling.
5. 7-misolga `Nuqta* r = new Nuqta(1, 1);` qo‘shing, lekin `delete r;` yozmang. So‘ng `Nuqta` lardan uchta ko‘rsatkich e’lon qilib, ulardan faqat bittasiga `new` bilan obyekt bering. Konstruktor necha marta ishlashini oldindan ayting va dastur bilan tekshiring.
6. `new Nuqta(5, 6)` o‘rniga `new Nuqta[4]` yozish uchun `Nuqta` ga nima yetishmaydi? Kompilyator xabari bilan tekshiring.

## 2-bob. Konstruktor turlari

### Bobning maqsadi

Vaqtni kimdir soat va daqiqa bilan beradi, kimdir sutka boshidan o‘tgan soniyalar bilan, kimdir esa umuman bermaydi va «hozircha nol» bo‘lishini kutadi. Bitta konstruktor hammasiga yetadimi? Bu bobda bitta sinfda bir nechta konstruktor yozish, ular orasidan kompilyator qanday tanlashi, takrorlanishni kamaytiruvchi vositalar (standart argumentlar, delegatsiya) va yashirin tur o‘girishlarini to‘xtatuvchi `explicit` o‘rganiladi. So‘ng alohida o‘rinni egallaydigan konstruktor — mavjud obyektdan nusxa yaratuvchi nusxa konstruktori va obyektlar massivi ko‘rib chiqiladi.

Bob oxirida kompilyator standart konstruktorni qachon o‘zi yaratishini, bir nechta konstruktordan qaysi biri chaqirilishini va nusxa konstruktorining parametri nega havola ekanini tushuntira olishingiz kerak.

### 2.1. Argumentsiz konstruktor

2-darsda birorta ham konstruktor yozmagan edik, lekin `Hisob h;` bemalol ishlardi. Demak, kimdir obyektni qurib bergan. Kim va qanday?

Argumentsiz chaqiriladigan konstruktor **standart konstruktor** (default constructor) deyiladi. `Sinf obyekt;` yozuvi aynan uni chaqiradi. Agar sinfda birorta ham konstruktor yozilmagan bo‘lsa, kompilyator standart konstruktorni o‘zi yaratadi. 2-darsdagi barcha sinflar shu tufayli ishlagan. Kompilyator yaratgan standart konstruktor quyidagini qiladi:

- sukut bo‘yicha qiymati berilgan maydonlarga shu qiymatni beradi;
- sinf turidagi maydonlar (masalan, `std::string`) uchun ularning o‘z standart konstruktorini chaqiradi — satr bo‘sh bo‘ladi;
- qolgan oddiy turdagi maydonlarni (`int`, `double`, ko‘rsatkichlar) umuman tegmasdan qoldiradi. 1-bobning 1-misolidagi tasodifiy qiymatlar shundan.

**1-misol. Kompilyator yaratgan standart konstruktor nima qiladi**

```cpp
#include <iostream>
#include <string>

class Profil {
public:
    void chiqarish() {
        std::cout << "login: \"" << login << "\", urinishlar: " << urinishlar
                  << ", bloklangan: " << bloklangan << "\n";
    }

private:
    std::string login;         // std::string ning o‘z konstruktori — bo‘sh satr
    int urinishlar = 0;        // sukut bo‘yicha qiymat
    bool bloklangan{false};    // sukut bo‘yicha qiymat
};

int main() {
    Profil p;                  // kompilyator yaratgan Profil::Profil()
    p.chiqarish();
    return 0;
}
```

Natija:

```text
login: "", urinishlar: 0, bloklangan: 0
```

Sinfga istalgan konstruktor qo‘shilishi bilan kompilyator standart konstruktorni yaratmay qo‘yadi (1-bobning 3-misoli). Bu mantiqan to‘g‘ri: dasturchi «bu obyekt uchun shu ma’lumotlar kerak» deb aytdi, kompilyator esa uning o‘rniga «ma’lumotsiz ham bo‘laveradi» deb qaror qilmaydi.

Ammo ba’zi sinflar uchun argumentsiz obyekt ham ma’noli bo‘ladi: bo‘sh savat, nol hisob, «00:00» vaqt. Bunday holatda standart konstruktor qo‘lda yoziladi:

**2-misol. O‘zimiz yozgan standart konstruktor**

```cpp
#include <iostream>
#include <string>

class Savat {
public:
    Savat() {
        egasi = "mehmon";
        std::cout << "Bo‘sh savat yaratildi\n";
    }

    Savat(const std::string& e) {
        egasi = e;
        std::cout << egasi << " uchun savat yaratildi\n";
    }

    void chiqarish() {
        std::cout << egasi << ": " << soni << " ta mahsulot\n";
    }

private:
    std::string egasi;
    int soni = 0;
};

int main() {
    Savat a;                   // Savat()
    Savat b("Malika");         // Savat(const std::string&)
    a.chiqarish();
    b.chiqarish();
    return 0;
}
```

Natija:

```text
Bo‘sh savat yaratildi
Malika uchun savat yaratildi
mehmon: 0 ta mahsulot
Malika: 0 ta mahsulot
```

Agar standart konstruktor hech narsa qo‘shimcha qilmasa (faqat sukut bo‘yicha qiymatlar yetarli bo‘lsa), uni `= default` bilan e’lon qilish mumkin: `Savat() = default;`. Bu kompilyatorga «boshqa konstruktorlar bor bo‘lsa ham, standart konstruktorni o‘zing yaratib ber» degan buyruq.

### 2.2. Bir nechta konstruktor

Endi bob boshidagi savolga qaytamiz: vaqtni uch xil usulda berish kerak. Uch xil nomli funksiya o‘ylab topish shart emas. Bir sinfda parametrlari soni yoki turlari bilan farq qiladigan bir nechta konstruktor bo‘lishi mumkin. Bu Dasturlash 1 dan ma’lum funksiyalarni qayta yuklash (overloading) qoidasining konstruktorlarga qo‘llanishi. Kompilyator obyekt yaratilgan joydagi argumentlarga qarab mos konstruktorni tanlaydi.

**3-misol. Vaqtni uch xil usulda yaratish**

```cpp
#include <iostream>
#include <iomanip>

class Vaqt {
public:
    Vaqt() {
        soniyalar = 0;
        std::cout << "Vaqt()            -> ";
    }

    Vaqt(int soat, int daqiqa) {
        soniyalar = soat * 3600 + daqiqa * 60;
        std::cout << "Vaqt(int, int)    -> ";
    }

    Vaqt(long long jamiSoniya) {
        soniyalar = jamiSoniya % 86400;
        std::cout << "Vaqt(long long)   -> ";
    }

    void chiqarish() {
        std::cout << std::setfill('0') << std::setw(2) << soniyalar / 3600 << ":"
                  << std::setw(2) << soniyalar / 60 % 60 << ":"
                  << std::setw(2) << soniyalar % 60 << std::setfill(' ') << "\n";
    }

private:
    long long soniyalar;       // sutka boshidan o‘tgan soniyalar — ichki tasvir
};

int main() {
    Vaqt a;                    a.chiqarish();
    Vaqt b(8, 30);             b.chiqarish();
    Vaqt c(45296LL);           c.chiqarish();
    return 0;
}
```

Natija:

```text
Vaqt()            -> 00:00:00
Vaqt(int, int)    -> 08:30:00
Vaqt(long long)   -> 12:34:56
```

Uchala konstruktor ham bitta ichki tasvirni — sutka boshidan o‘tgan soniyalarni — to‘ldiradi. Tashqi kod vaqtni o‘zi uchun qulay shaklda beradi, ichki tasvir esa bitta qoladi. Bu 2-darsning 5-bobidagi «interfeys va ichki tuzilish» g‘oyasining davomi.

`Vaqt c(45296LL);` da `LL` qo‘shimchasi tasodifiy emas. Agar `Vaqt c(45296);` yozilsa, argument `int` turida bo‘ladi va kompilyator uni `long long` ga o‘girib, baribir uchinchi konstruktorni tanlaydi. Lekin turlar yaqin bo‘lgan qayta yuklashlarda tanlov ko‘pincha kutilmagan bo‘ladi, shuning uchun bunday konstruktorlar soni kam bo‘lgani ma’qul.

#### Standart argumentlar

Uchta konstruktor yozdingiz va qarasangiz, ulardan ikkitasi faqat «daqiqa berilmasa, nol bo‘lsin» degan narsani bildiradi. Shu uchun alohida konstruktor kerakmi? Kerak emas, ularni standart argumentlar bilan bittaga birlashtirish mumkin:

**4-misol. Standart argumentli konstruktor**

```cpp
#include <iostream>
#include <string>

class Xabar {
public:
    Xabar(const std::string& m, int d = 1, bool s = false) {
        matn = m;
        daraja = d;
        shoshilinch = s;
    }

    void chiqarish() {
        std::cout << "[" << daraja << (shoshilinch ? ", SHOSHILINCH" : "") << "] " << matn << "\n";
    }

private:
    std::string matn;
    int daraja;
    bool shoshilinch;
};

int main() {
    Xabar a("Server ishga tushdi");                 // d = 1, s = false
    Xabar b("Disk 90% to‘ldi", 2);                 // s = false
    Xabar c("Ruxsatsiz kirish urinishi", 3, true);
    a.chiqarish();
    b.chiqarish();
    c.chiqarish();
    return 0;
}
```

Natija:

```text
[1] Server ishga tushdi
[2] Disk 90% to‘ldi
[3, SHOSHILINCH] Ruxsatsiz kirish urinishi
```

Standart argumentlar faqat oxirgi parametrlardan boshlab beriladi va faqat bir joyda, konstruktor e’lonida yoziladi. Konstruktor sinfdan tashqarida ta’riflansa, ta’rifda ular takrorlanmaydi.

Standart argumentlar qayta yuklash bilan aralashganda noaniqlik paydo bo‘lishi mumkin:

**5-misol. Ikki konstruktor bir xil chaqiruvga mos keladi**

```cpp
class Hisoblagich {
public:
    Hisoblagich() {
        qiymat = 0;
    }
    Hisoblagich(int boshlangich = 0) {
        qiymat = boshlangich;
    }
private:
    int qiymat;
};

int main() {
    Hisoblagich h;     // qaysi biri?
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:14:17: error: call of overloaded ‘Hisoblagich()’ is ambiguous
```

`Hisoblagich h;` ham argumentsiz konstruktorga, ham barcha parametrlari standart qiymatli konstruktorga mos keladi, kompilyator esa ulardan birini tanlash uchun hech qanday asosga ega emas. Ikkinchi konstruktor yolg‘iz o‘zi ikkala vazifani bajaradi, shuning uchun birinchisini olib tashlash kerak.

#### Bir konstruktor boshqasini chaqiradi

Uch konstruktorning har birida bir xil tekshiruvni ko‘chirib yozish qanday oqibatga olib keladi? Bir kun tekshiruvni bittasida tuzatasiz, qolgan ikkitasini unutasiz. Buning oldini olish uchun konstruktor ishni boshqasiga topshirishi mumkin. Buning uchun konstruktor sarlavhasidan keyin ikki nuqta qo‘yib, shu sinfning boshqa konstruktori chaqiriladi:

**6-misol. Bir konstruktor ishni boshqasiga topshiradi**

```cpp
#include <iostream>

class Vaqt {
public:
    Vaqt(int soat, int daqiqa, int soniya) {
        soniyalar = soat * 3600 + daqiqa * 60 + soniya;
        std::cout << "  asosiy konstruktor: " << soniyalar << " s\n";
    }

    Vaqt(int soat, int daqiqa) : Vaqt(soat, daqiqa, 0) {
        std::cout << "  (soat, daqiqa) konstruktori tugadi\n";
    }

    Vaqt() : Vaqt(0, 0, 0) {
        std::cout << "  standart konstruktor tugadi\n";
    }

private:
    int soniyalar;
};

int main() {
    std::cout << "Vaqt a(10, 15, 30):\n";
    Vaqt a(10, 15, 30);
    std::cout << "Vaqt b(10, 15):\n";
    Vaqt b(10, 15);
    std::cout << "Vaqt c:\n";
    Vaqt c;
    return 0;
}
```

Natija:

```text
Vaqt a(10, 15, 30):
  asosiy konstruktor: 36930 s
Vaqt b(10, 15):
  asosiy konstruktor: 36900 s
  (soat, daqiqa) konstruktori tugadi
Vaqt c:
  asosiy konstruktor: 0 s
  standart konstruktor tugadi
```

Tartibga e’tibor bering: avval topshirilgan (asosiy) konstruktor to‘liq ishlaydi, so‘ng chaqirgan konstruktorning tanasi bajariladi. Shunday qilib, hisob-kitob yoki tekshiruv faqat bitta joyda yoziladi. Ikki nuqtadan keyingi yozuv initsializatsiya ro‘yxatining bir ko‘rinishi, uni 3-bobda batafsil ko‘ramiz.

#### Sondan hisob yasab bo‘ladimi?

Quyidagi kodda funksiya `Hisob` kutadi, unga esa oddiy son berilgan. Bu kompilyatsiya qilinadimi? Ko‘pchilik «yo‘q» deb javob beradi va adashadi. Bitta argument bilan chaqiriladigan konstruktor kompilyator uchun tur o‘girish qoidasi ham hisoblanadi. Masalan, `Vaqt(long long)` konstruktori bor bo‘lsa, kompilyator kerak bo‘lgan joyda sonni jimgina `Vaqt` ga aylantiradi. Ba’zan bu qulay, ba’zan esa xato yashiradi:

**7-misol. Yashirin o‘girish**

```cpp
#include <iostream>

class Hisob {
public:
    Hisob(long long boshlangichBalans) {
        balans = boshlangichBalans;
    }

    long long joriyBalans() {
        return balans;
    }

private:
    long long balans;
};

void hisobotChiqarish(Hisob h) {
    std::cout << "Hisob balansi: " << h.joriyBalans() << " so‘m\n";
}

int main() {
    Hisob h(250000);
    hisobotChiqarish(h);
    hisobotChiqarish(500);     // xato! lekin kompilyatsiya qilinadi
    return 0;
}
```

Natija:

```text
Hisob balansi: 250000 so‘m
Hisob balansi: 500 so‘m
```

`hisobotChiqarish(500)` chaqiruvida dasturchi ehtimol boshqa narsani nazarda tutgan (masalan, hisob raqamini). Kompilyator esa `500` dan `Hisob(500)` obyektini yaratib, uni funksiyaga uzatdi — balansi 500 so‘m bo‘lgan, hech qayerda yo‘q «xayoliy» hisob. Bunday o‘girishni taqiqlash uchun konstruktor oldiga `explicit` so‘zi yoziladi:

**8-misol.** **`explicit`** **konstruktor**

```cpp
#include <iostream>

class Hisob {
public:
    explicit Hisob(long long boshlangichBalans) {
        balans = boshlangichBalans;
    }

    long long joriyBalans() {
        return balans;
    }

private:
    long long balans;
};

void hisobotChiqarish(Hisob h) {
    std::cout << "Hisob balansi: " << h.joriyBalans() << " so‘m\n";
}

int main() {
    Hisob h(250000);           // to‘g‘ridan-to‘g‘ri chaqiruv — ruxsat etiladi
    hisobotChiqarish(h);
    hisobotChiqarish(500);     // endi xato
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:24:22: error: could not convert ‘500’ from ‘int’ to ‘Hisob’
```

Endi `Hisob` obyekti faqat ochiq-oydin yaratiladi: `Hisob h(250000);` yoki `hisobotChiqarish(Hisob(500));`. Amaliy qoida: bir argument bilan chaqiriladigan konstruktorlarni, agar o‘girish tabiiy bo‘lmasa (sondan hisob, sondan massiv), `explicit` qiling.

### 2.3. Nusxa konstruktori

`Hujjat b = a;` yozilganda `b` ni qaysi konstruktor quradi? Biz bunday konstruktor yozmaganmiz, lekin kod ishlaydi.

Mavjud obyekt asosida yangi obyekt yaratuvchi konstruktor **nusxa konstruktori** (copy constructor) deyiladi. Uning parametri — shu sinf obyektiga havola:

```cpp
Sinf(const Sinf& asl);
```

U obyekt boshqa obyekt bilan initsializatsiya qilinganda (`Sinf b = a;` yoki `Sinf b(a);`), obyekt funksiyaga qiymat bo‘yicha uzatilganda (`void f(Sinf x)` ga `f(a)`) va funksiya lokal obyektni qiymat bo‘yicha qaytarganda chaqiriladi. Oxirgi holatda kompilyator ko‘pincha nusxani optimallashtirib yuboradi.

Agar nusxa konstruktori yozilmasa, kompilyator uni o‘zi yaratadi: u har bir maydonni mos maydonga nusxalaydi. 1-darsda strukturalarni `Talaba b = a;` bilan nusxalash aynan shu tufayli ishlagan edi. Nusxa konstruktori qachon ishlayotganini ko‘rish uchun uni o‘zimiz yozib, xabar qo‘shamiz:

**9-misol. Nusxa konstruktori qachon chaqiriladi**

```cpp
#include <iostream>
#include <string>

class Hujjat {
public:
    Hujjat(const std::string& n) {
        nomi = n;
        std::cout << "  [yaratildi: " << nomi << "]\n";
    }

    Hujjat(const Hujjat& asl) {
        nomi = asl.nomi + " (nusxa)";
        std::cout << "  [nusxa olindi: " << nomi << "]\n";
    }

    std::string sarlavha() {
        return nomi;
    }

private:
    std::string nomi;
};

void qiymatBilan(Hujjat h) {
    std::cout << "  qiymatBilan: " << h.sarlavha() << "\n";
}

void havolaBilan(Hujjat& h) {
    std::cout << "  havolaBilan: " << h.sarlavha() << "\n";
}

int main() {
    std::cout << "1) Hujjat a(\"Shartnoma\")\n";
    Hujjat a("Shartnoma");

    std::cout << "2) Hujjat b = a\n";
    Hujjat b = a;

    std::cout << "3) qiymatBilan(a)\n";
    qiymatBilan(a);

    std::cout << "4) havolaBilan(a)\n";
    havolaBilan(a);
    return 0;
}
```

Natija:

```text
1) Hujjat a("Shartnoma")
  [yaratildi: Shartnoma]
2) Hujjat b = a
  [nusxa olindi: Shartnoma (nusxa)]
3) qiymatBilan(a)
  [nusxa olindi: Shartnoma (nusxa)]
  qiymatBilan: Shartnoma (nusxa)
4) havolaBilan(a)
  havolaBilan: Shartnoma
```

Uchinchi holatda funksiyaga obyektning o‘zi emas, uning nusxasi berildi — `h` parametri alohida obyekt. To‘rtinchi holatda nusxa yo‘q: havola faqat asl obyektning manzilini uzatadi. 1-darsda katta strukturalarni havola orqali uzatish tavsiya qilingani sababi endi aniq ko‘rinadi: qiymat bo‘yicha uzatish har safar nusxa konstruktorini chaqiradi.

Bu misoldagi nusxa konstruktori nomga «(nusxa)» qo‘shadi. Bu faqat kuzatish uchun qilindi. Haqiqiy dasturda nusxa asl obyektga teng bo‘lishi kerak, aks holda `Hujjat b = a;` yozuvi o‘quvchini aldaydi.

Parametr nima uchun aynan havola? Agar u qiymat bo‘yicha (`Hujjat(Hujjat asl)`) bo‘lganida, argumentni parametrga uzatish uchun nusxa kerak bo‘lardi, nusxa uchun esa yana shu konstruktor chaqirilardi — cheksiz rekursiya. Kompilyator bunday konstruktorni umuman qabul qilmaydi:

**10-misol. Qiymat bo‘yicha parametrli nusxa konstruktori**

```cpp
#include <string>

class Hujjat {
public:
    Hujjat(Hujjat asl) {
        nomi = asl.nomi;
    }

private:
    std::string nomi;
};

int main() {
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:5:5: error: invalid constructor; you probably meant ‘Hujjat (const Hujjat&)’
```

Kompilyator hatto to‘g‘ri yozuvni ham taklif qildi: `Hujjat(const Hujjat&)`. Parametrdagi `const` «nusxa olish aslni o‘zgartirmaydi» degan va’da. Bu 1-darsdan ma’lum `const` havola parametr; u yopiq maydonlarni o‘qishga xalaqit bermaydi, chunki nusxa konstruktori shu sinfning a’zosi (2-darsning 4.3-bo‘limi: murojaat nazorati obyekt emas, sinf darajasida ishlaydi).

Kompilyator yaratgan nusxa konstruktori ko‘p sinflar uchun yetarli. Qachon u yetarli emasligi — sinf dinamik xotiraga ega bo‘lganda — 5-bobning asosiy mavzusi.

### 2.4. Obyektlar massivi

1-bobning 4-topshirig‘ini bajargan bo‘lsangiz, `Sana kunlar[3];` kompilyatsiya qilinmaganini ko‘rgansiz. Nima uchun, va massivni baribir qanday yaratish mumkin?

Obyektlar massivi yaratilganda har bir element uchun alohida konstruktor chaqiriladi. Elementlarga argument berilmasa, standart konstruktor ishlatiladi; agar u yo‘q bo‘lsa, massiv yaratilmaydi. Bunday holatda elementlar ro‘yxat bilan beriladi:

**11-misol. Obyektlar massivi va konstruktorlar**

```cpp
#include <iostream>

class Nuqta {
public:
    Nuqta() {
        x = 0;
        y = 0;
        std::cout << "Nuqta()  ";
    }

    Nuqta(int a, int b) {
        x = a;
        y = b;
        std::cout << "Nuqta(" << a << "," << b << ")  ";
    }

    int yigindi() {
        return x + y;
    }

private:
    int x;
    int y;
};

int main() {
    std::cout << "A: ";
    Nuqta a[3];                                    // har biri uchun Nuqta()
    std::cout << "\nB: ";
    Nuqta b[3] = {Nuqta(1, 2), Nuqta(3, 4)};       // 3-element — Nuqta()
    std::cout << "\nC: ";
    Nuqta c[2] = {{5, 6}, {7, 8}};                 // ro‘yxat bilan
    std::cout << "\n";
    std::cout << a[0].yigindi() + b[1].yigindi() + b[2].yigindi() + c[1].yigindi() << "\n";
    return 0;
}
```

Natija:

```text
A: Nuqta()  Nuqta()  Nuqta()  
B: Nuqta(1,2)  Nuqta(3,4)  Nuqta()  
C: Nuqta(5,6)  Nuqta(7,8)  
22
```

`b` massivida ikkita element ro‘yxatdan, uchinchisi standart konstruktordan qurildi. Agar `Nuqta` da standart konstruktor bo‘lmaganida, `a` ham, `b` ham kompilyatsiya qilinmasdi; faqat barcha elementlari to‘liq berilgan `c` qolardi. Bu 1-bobning 4-topshirig‘iga javob: konstruktori bor, lekin standart konstruktori yo‘q sinfdan massivni faqat barcha elementlarni sanab yaratish mumkin. Shu sababli bunday sinflar uchun ko‘pincha ko‘rsatkichlar massivi ishlatiladi (8-bob loyihasi).

Obyektlar massivi 1-darsdagi strukturalar massividan deyarli farq qilmaydi: elementlar ketma-ket joylashadi. Farq shundaki, har bir element uchun konstruktor chaqiriladi, massiv boshidan oxiriga qarab.

### Bob bo‘yicha xulosa

Argumentsiz chaqiriladigan konstruktor — standart konstruktor. Sinfda boshqa konstruktor bo‘lmasa, kompilyator uni o‘zi yaratadi; u sukut bo‘yicha qiymatlarni beradi va sinf turidagi maydonlarni quradi, lekin oddiy turdagi maydonlarni initsializatsiya qilmaydi. Biror konstruktor yozilgach, standart konstruktor kerak bo‘lsa, uni qo‘lda yoki `= default` bilan e’lon qilish kerak. Konstruktorlar qayta yuklanadi; takrorlanishni standart argumentlar va delegatsiya kamaytiradi, ammo ular noaniqlikka olib kelmasligi kerak. Bir argumentli konstruktor yashirin tur o‘girishini ham bildiradi, `explicit` uni o‘chiradi. Nusxa konstruktori `Sinf(const Sinf&)` obyekt boshqa obyektdan initsializatsiya qilinganda va qiymat bo‘yicha uzatilganda chaqiriladi; uning parametri cheksiz rekursiyadan qochish uchun havola bo‘ladi. Obyektlar massivida har bir element uchun alohida konstruktor ishlaydi.

### Nazorat savollari

1. Kompilyator yaratgan standart konstruktor `std::string`, `int` va sukut bo‘yicha qiymati berilgan `int` maydonlar bilan nima qiladi?
2. Sinfga parametrli konstruktor qo‘shilganda standart konstruktor nima uchun yo‘qoladi? Uni qanday qaytarish mumkin?
3. 5-misoldagi noaniqlikni bartaraf etishning ikki usulini ayting.
4. Delegatsiya qiluvchi konstruktorda tanalar qaysi tartibda bajariladi?
5. 7-misoldagi `hisobotChiqarish(500)` chaqiruvida aslida nima sodir bo‘ladi va `explicit` buni qanday to‘xtatadi?
6. Nusxa konstruktori qaysi holatlarda chaqiriladi? Uning parametri nima uchun `const Sinf&` ko‘rinishida?

### Amaliy topshiriqlar

1. `Kasr` sinfini yozing (surat, maxraj). Konstruktorlar: `Kasr()` → 0/1, `Kasr(int butun)` → butun/1, `Kasr(int s, int m)`. So‘ng ularni bitta konstruktorga standart argumentlar bilan birlashtiring va natija o‘zgarmaganini tekshiring.
2. 1-topshiriqdagi `Kasr(int butun)` konstruktori bor bo‘lsa, `void chiqar(Kasr k)` funksiyasini `chiqar(3)` bilan chaqirish mumkinmi? Bu yerda yashirin o‘girish tabiiymi yoki xavflimi? Javobingizni `Hisob` misoli bilan solishtiring.
3. `Rang` sinfini yozing (qizil, yashil, ko‘k — 0..255). Konstruktorlar: uch son bilan, bitta kulrang darajasi bilan (uchalasi teng) va standart (qora). Kulrang va standart konstruktorlar asosiy konstruktorga delegatsiya qilsin.
4. 9-misolga `Hujjat nusxaQaytar(Hujjat h) { return h; }` funksiyasini qo‘shing va `Hujjat c = nusxaQaytar(a);` chaqiruvida nechta nusxa olinishini sanang. Natijani tushuntiring.
5. Nusxa konstruktori yozilmagan sinfning obyektini nusxalab, so‘ng nusxani o‘zgartiring. Asl obyekt o‘zgardimi? Sinfga `int*` maydon qo‘shib, tajribani takrorlang va farqni yozib qo‘ying (bu 5-bobga tayyorgarlik).
6. Standart konstruktori yo‘q `Sana` sinfi uchun 5 elementli massivni ikki usulda yarating: barcha elementlarni sanab, va `Sana*` ko‘rsatkichlar massivi hamda `new` yordamida. Ikkinchi usulda xotirani bo‘shatishni unutmang.

## 3-bob. Initsializatsiya ro‘yxati va noto‘g‘ri argumentlar

### Bobning maqsadi

Hozirgacha konstruktor tanasida `kun = k;` deb yozdik. Bu satr bajarilayotgan paytda `kun` maydoni qayerdan paydo bo‘lgan? U allaqachon yaratilgan bo‘ladi, demak biz uni yaratmayapmiz, faqat ustiga yozyapmiz. Bu bobda maydonlarni yaratilish paytining o‘zida to‘ldiradigan vosita, initsializatsiya ro‘yxati bilan tanishamiz. U qachon shunchaki qulaylik, qachon esa yagona imkoniyat ekani ko‘rsatiladi. Keyin ikkita savolga javob izlaymiz: maydonlar qaysi tartibda quriladi va `Sana(31, 13, 2026)` kabi mavjud bo‘lmagan sana berilsa, konstruktor nima qilishi kerak.

Bob oxirida initsializatsiya ro‘yxatini yoza olishingiz, u majburiy bo‘lgan holatlarni bilishingiz, `-Wreorder` ogohlantirishini tushunishingiz va noto‘g‘ri argumentni `throw` bilan rad eta olishingiz kerak.

### 3.1. `=` belgisi har doim ham initsializatsiya emas

Dasturlash 1 dan ma’lum ikki yozuvni eslaylik. Ular bir xil ishni qiladimi?

```cpp
int a = 5;      // initsializatsiya: a yaratilayotganda 5 oladi
int b;
b = 5;          // o‘zlashtirish: b avval yaratildi, keyin qiymat oldi
```

`int` uchun natija bir xil. Sinf turidagi o‘zgaruvchilar uchun esa bu ikki xil ish: birinchisida bitta konstruktor ishlaydi, ikkinchisida avval standart konstruktor, keyin o‘zlashtirish amali.

Konstruktor tanasi `{` dan boshlanadigan paytda barcha maydonlar allaqachon yaratilgan. Demak, tanadagi `ism = i;` — initsializatsiya emas, o‘zlashtirish. Maydonni yaratilish paytida to‘ldirish uchun konstruktor sarlavhasidan keyin ikki nuqta qo‘yilib, **initsializatsiya ro‘yxati** (member initializer list) yoziladi:

```cpp
Sana(int k, int o, int y) : kun(k), oy(o), yil(y) {
    // tana — bu yerga kelganda maydonlar to‘ldirilgan
}
```

Farqni ko‘rish uchun konstruktorlari xabar chiqaradigan yordamchi `Belgi` sinfini boshqa sinfning maydoni qilamiz:

**1-misol. Tanada o‘zlashtirish va ro‘yxatda initsializatsiya**

```cpp
#include <iostream>
#include <string>

class Belgi {
public:
    Belgi() {
        std::cout << "    Belgi() — bo‘sh yaratildi\n";
    }
    Belgi(const std::string& m) {
        matn = m;
        std::cout << "    Belgi(\"" << matn << "\") — qiymat bilan yaratildi\n";
    }

private:
    std::string matn;
};

class TanadaBeruvchi {
public:
    TanadaBeruvchi(const std::string& m) {
        std::cout << "  tana boshlandi\n";
        belgi = Belgi(m);          // o‘zlashtirish
    }

private:
    Belgi belgi;
};

class RoyxatdaBeruvchi {
public:
    RoyxatdaBeruvchi(const std::string& m) : belgi(m) {
        std::cout << "  tana boshlandi\n";
    }

private:
    Belgi belgi;
};

int main() {
    std::cout << "TanadaBeruvchi:\n";
    TanadaBeruvchi a("ALFA");
    std::cout << "RoyxatdaBeruvchi:\n";
    RoyxatdaBeruvchi b("ALFA");
    return 0;
}
```

Natija:

```text
TanadaBeruvchi:
    Belgi() — bo‘sh yaratildi
  tana boshlandi
    Belgi("ALFA") — qiymat bilan yaratildi
RoyxatdaBeruvchi:
    Belgi("ALFA") — qiymat bilan yaratildi
  tana boshlandi
```

Birinchi sinfda `belgi` maydoni tana boshlanishidan oldin standart konstruktor bilan bo‘sh holda yaratildi. Tanada esa yana bir vaqtinchalik `Belgi` qurildi va uning qiymati maydonga o‘zlashtirildi — jami ikki konstruktor va bitta o‘zlashtirish. Ikkinchi sinfda maydon birdaniga kerakli qiymat bilan, bitta konstruktor bilan qurildi. (O‘zlashtirish amalini kompilyator o‘zi yaratgan, shuning uchun u xabar chiqarmadi. Uni o‘zimiz yozish 4-darsda — operatorlarni qayta yuklashda o‘rganiladi.)

`int` kabi oddiy turlar uchun ikki usulning tezligi bir xil — kompilyator ikkalasini ham bir xil tez kodga aylantiradi. Internetda «initsializatsiya ro‘yxati har doim tezroq» degan gapni ko‘p uchratasiz, lekin u noaniq. Ro‘yxatning haqiqiy afzalliklari boshqa: sinf turidagi maydonlar ortiqcha ishsiz quriladi va, eng muhimi, ba’zi maydonlarni boshqacha umuman to‘ldirib bo‘lmaydi.

### 3.2. Ro‘yxatsiz ishlamaydigan holatlar

`Talaba` sinfiga 1-bobdagi `Sana` turidagi tug‘ilgan kun maydonini qo‘shsak, eski odat bilan yozilgan konstruktor kompilyatsiya qilinmay qoladi. Sababi shundaki, maydonni tanada o‘zlashtirish uchun u avval qandaydir yaratilgan bo‘lishi kerak. Agar uni «qandaydir» yaratib bo‘lmasa, ro‘yxat yagona yo‘l.

Bunday maydonlar uch xil: standart konstruktori yo‘q sinf turidagi maydon (masalan, faqat uch argument bilan yaratiladigan `Sana`), havola maydon (`Hisob& hisob;`, u yaratilganda biror obyektga bog‘lanishi shart) va `const` maydon (`const int id;`, uni keyin o‘zgartirib bo‘lmaydi). Amalda birinchisi eng ko‘p uchraydi:

**2-misol. Standart konstruktori yo‘q maydonni tanada to‘ldirish**

```cpp
#include <string>

class Sana {
public:
    Sana(int k, int o, int y) : kun(k), oy(o), yil(y) {}

private:
    int kun;
    int oy;
    int yil;
};

class Talaba {
public:
    Talaba(const std::string& i, int k, int o, int y) {
        ism = i;
        tugilgan = Sana(k, o, y);
    }

private:
    std::string ism;
    Sana tugilgan;
};

int main() {
    Talaba t("Aziz", 14, 5, 2007);
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:15:55: error: no matching function for call to ‘Sana::Sana()’
```

Xabar `Talaba` konstruktorining o‘zini ko‘rsatmoqda: tana boshlanishidan oldin `tugilgan` maydonini `Sana()` bilan yaratish kerak edi, bunday konstruktor esa yo‘q. Tanadagi `tugilgan = Sana(k, o, y);` satri bunga yetib bormaydi. To‘g‘ri yechim:

**3-misol. Ichki obyektni ro‘yxatda qurish**

```cpp
#include <iostream>
#include <string>

class Sana {
public:
    Sana(int k, int o, int y) : kun(k), oy(o), yil(y) {}

    void chiqarish() {
        std::cout << kun << "." << oy << "." << yil;
    }

private:
    int kun;
    int oy;
    int yil;
};

class Talaba {
public:
    Talaba(const std::string& i, int k, int o, int y) : ism(i), tugilgan(k, o, y) {}

    void chiqarish() {
        std::cout << ism << ", tug‘ilgan sana: ";
        tugilgan.chiqarish();
        std::cout << "\n";
    }

private:
    std::string ism;
    Sana tugilgan;
};

int main() {
    Talaba t("Aziz Rahimov", 14, 5, 2007);
    t.chiqarish();
    return 0;
}
```

Natija:

```text
Aziz Rahimov, tug‘ilgan sana: 14.5.2007
```

`tugilgan(k, o, y)` yozuvi `Sana tugilgan(k, o, y);` e’lonining aynan o‘zi, faqat maydon uchun. Bu 1-darsdagi ichma-ich strukturalarning sinflar uchun davomi: tashqi obyektning konstruktori ichki obyektlarga argument uzatadi.

Initsializatsiya ro‘yxatida parametr va maydon bir xil nomlanishi ham mumkin: `Talaba(const std::string& ism) : ism(ism) {}`. Qavsdan tashqaridagi `ism` faqat maydon bo‘lishi mumkin, qavs ichidagisi esa oddiy nom qidiruvi qoidasiga ko‘ra parametr. Konstruktor tanasida bunday yozuv xatoga olib keladi — bu 6-bobda ko‘riladi.

### 3.3. Ro‘yxat tartibi aldaydi

Quyidagi kodga qarang va `uzunlik` nechaga teng bo‘lishini kompyutersiz ayting. Ko‘pchilik «7» deydi, chunki ro‘yxatda u oxirida, `boshi` va `oxiri` hisoblangandan keyin yozilgan:

**4-misol. Ro‘yxat tartibi aldaydi**

```cpp
#include <iostream>

class Oraliq {
public:
    Oraliq(int b, int o) : boshi(b), oxiri(o), uzunlik(oxiri - boshi) {}

    void chiqarish() {
        std::cout << "[" << boshi << ", " << oxiri << "], uzunligi " << uzunlik << "\n";
    }

private:
    int uzunlik;      // birinchi e’lon qilingan — birinchi initsializatsiya qilinadi
    int boshi;
    int oxiri;
};

int main() {
    Oraliq x(3, 10);
    x.chiqarish();
    return 0;
}
```

Kompilyator ogohlantirishlari:

```text
main.cpp:14:9: warning: ‘Oraliq::oxiri’ will be initialized after [-Wreorder]
main.cpp:12:9: warning:   ‘int Oraliq::uzunlik’ [-Wreorder]
main.cpp:5:5: warning:   when initialized here [-Wreorder]
main.cpp:5:56: warning: member ‘Oraliq::oxiri’ is used uninitialized [-Wuninitialized]
main.cpp:5:64: warning: member ‘Oraliq::boshi’ is used uninitialized [-Wuninitialized]
main.cpp:5:56: warning: ‘*this.Oraliq::oxiri’ is used uninitialized [-Wuninitialized]
main.cpp:5:64: warning: ‘*this.Oraliq::boshi’ is used uninitialized [-Wuninitialized]
```

Natija:

```text
[3, 10], uzunligi 0
```

Ro‘yxatda qaysi tartibda yozilganining ahamiyati yo‘q: maydonlar har doim sinfda e’lon qilingan tartibda quriladi. `uzunlik` birinchi e’lon qilingan, shuning uchun u `boshi` va `oxiri` hali qiymat olmagan paytda hisoblandi. Natijadagi `0` tasodif; boshqa sharoitda istalgan son bo‘lishi mumkin. g++ `-Wall` bilan ikki narsani aytdi: ro‘yxat tartibi e’lon tartibiga mos emas (`-Wreorder`) va maydonlar initsializatsiyadan oldin ishlatilmoqda (`-Wuninitialized`).

Nima uchun C++ ro‘yxat tartibiga emas, e’lon tartibiga amal qiladi? Sinfning bir nechta konstruktori bo‘lishi mumkin va ularning ro‘yxatlari turli tartibda yozilishi mumkin. Destruktor esa (4-bob) maydonlarni bitta, aniq tartibda — teskari tartibda — yo‘q qilishi kerak. Bu tartib konstruktorga bog‘liq bo‘lmasligi uchun yagona manba tanlangan: sinfdagi e’lon tartibi.

Amaliy qoida: ro‘yxatni har doim e’lon tartibida yozing va maydonni boshqa maydondan hisoblashdan iloji boricha qoching. Bu yerda `uzunlik(o - b)` deb parametrlardan hisoblash xatoni butunlay yo‘qotadi.

### 3.4. Maydon yonidagi qiymat bilan ro‘yxatdagi qiymat to‘qnashsa

Maydon e’lonida `int qolganUrinish = 3;` deb yozilgan, konstruktor ro‘yxatida esa `qolganUrinish(u)`. Obyektda qaysi biri bo‘ladi? Qoida oddiy: agar konstruktorning ro‘yxatida maydon tilga olingan bo‘lsa, ro‘yxatdagi qiymat ishlatiladi; tilga olinmagan bo‘lsa, sukut bo‘yicha qiymat ishlatiladi.

**5-misol. Qaysi qiymat ishlatiladi**

```cpp
#include <iostream>
#include <string>

class Kirish {
public:
    Kirish(const std::string& l) : login(l) {}
    Kirish(const std::string& l, int u) : login(l), qolganUrinish(u) {}

    void chiqarish() {
        std::cout << login << ": " << qolganUrinish << " ta urinish, "
                  << (bloklangan ? "bloklangan" : "faol") << "\n";
    }

private:
    std::string login;
    int qolganUrinish = 3;     // ro‘yxatda berilmasa — 3
    bool bloklangan = false;   // hech bir konstruktor tilga olmaydi
};

int main() {
    Kirish a("talaba01");
    Kirish b("admin", 5);
    a.chiqarish();
    b.chiqarish();
    return 0;
}
```

Natija:

```text
talaba01: 3 ta urinish, faol
admin: 5 ta urinish, faol
```

Bu usul katta sinflarda juda foydali: odatiy qiymat bir marta, maydon yonida yoziladi, konstruktorlar esa faqat farq qiladigan maydonlarni ko‘rsatadi.

### 3.5. 13-oy berilsa nima qilamiz?

`Sana s(31, 13, 2026);` bemalol kompilyatsiya qilinadi va mavjud bo‘lmagan sana obyekti paydo bo‘ladi. Konstruktor bunga qanday javob berishi kerak?

2-darsdagi invariant tushunchasini eslang. Endi uni aniqroq aytish mumkin: invariantni konstruktor o‘rnatadi, har bir ochiq a’zo funksiya esa uni saqlaydi. Demak, noto‘g‘ri argument kelganda javobgarlik konstruktorda. Talabalar odatda uchta yechim taklif qiladi:

| Yo‘l                        | Misol                           | Kamchiligi                                                                         |
| --------------------------- | ------------------------------- | ---------------------------------------------------------------------------------- |
| Qiymatni «to‘g‘rilash»      | 13-oyni 12 ga aylantirish       | Xato jimgina yashiriladi, obyekt boshqa sana bo‘lib qoladi                         |
| «Yaroqsiz» belgisi          | `bool yaroqli = false;` maydoni | 2-darsdagi `royxatda` muammosi qaytadi: har bir funksiya belgini tekshirishi kerak |
| Obyekt yaratishni rad etish | `throw`                         | Chaqiruvchi xatoni qayta ishlashi kerak                                            |

Birinchi yechim eng xavflisi: foydalanuvchi 13-oy kiritdi, dastur esa indamay dekabr deb yozib qo‘ydi, va xato hech qachon topilmaydi. C++ da konstruktor xatosini bildirishning standart yo‘li uchinchisi, ya’ni istisno (exception) chiqarish. Konstruktor hech narsa qaytarmaydi, shuning uchun 2-darsdagidek `false` qaytarib bo‘lmaydi. `throw` ifodasi konstruktorning bajarilishini shu zahoti to‘xtatadi va obyekt yaratilmagan hisoblanadi. Ushbu qo‘llanmada istisnolarning faqat eng kerakli qismi ishlatiladi; ularni to‘liq qayta ishlash mexanizmi alohida o‘rganiladi.

Standart kutubxonaning `&lt;stdexcept&gt;` sarlavhasida noto‘g‘ri argument uchun tayyor tur bor — `std::invalid_argument`. Uni xato matni bilan yaratib chiqaramiz:

**6-misol. Noto‘g‘ri sanani rad etadigan konstruktor**

```cpp
#include <iostream>
#include <stdexcept>

class Sana {
public:
    Sana(int k, int o, int y) : kun(k), oy(o), yil(y) {
        if (!togriSanami()) {
            throw std::invalid_argument("bunday sana mavjud emas");
        }
    }

    void chiqarish() {
        std::cout << kun << "." << oy << "." << yil << "\n";
    }

private:
    int kun;
    int oy;
    int yil;

    bool kabisami() {
        return (yil % 4 == 0 && yil % 100 != 0) || yil % 400 == 0;
    }

    bool togriSanami() {
        if (oy < 1 || oy > 12 || kun < 1) {
            return false;
        }
        int kunlar[] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
        if (oy == 2 && kabisami()) {
            return kun <= 29;
        }
        return kun <= kunlar[oy - 1];
    }
};

int main() {
    Sana a(29, 2, 2028);
    a.chiqarish();
    Sana b(29, 2, 2027);       // 2027-yil kabisa emas
    b.chiqarish();
    std::cout << "dastur oxiri\n";
    return 0;
}
```

Natija (Linux terminalida; oxirgi satrni dastur emas, buyruq qobig‘i chiqaradi):

```text
29.2.2028
terminate called after throwing an instance of 'std::invalid_argument'
  what():  bunday sana mavjud emas
Aborted
```

`b` obyekti hech qachon paydo bo‘lmadi: `b.chiqarish()` ham, «dastur oxiri» ham bajarilmadi. Hech kim istisnoni «ushlab» olmagani uchun dastur favqulodda to‘xtatildi va standart kutubxona istisno turi hamda matnini xato oqimiga chiqardi. Bu ham yaxshi natija: noto‘g‘ri sana bilan jim ishlashda davom etgandan ko‘ra, xato joyida to‘xtash afzal.

E’tibor bering, tekshiruv yopiq yordamchi funksiyalarda (`togriSanami`, `kabisami`) yozildi va konstruktor ularni chaqirdi. Konstruktor tanasi bajarilayotgan paytda maydonlar ro‘yxat orqali to‘ldirilgan, shuning uchun a’zo funksiyalarni chaqirish xavfsiz.

Istisnoni ushlab, dasturni davom ettirish uchun xavfli kod `try` blokiga, xatoga javob esa `catch` blokiga yoziladi:

**7-misol. Rad etilgan obyektni ushlash**

```cpp
#include <iostream>
#include <stdexcept>

class Sana {
public:
    Sana(int k, int o, int y) : kun(k), oy(o), yil(y) {
        if (oy < 1 || oy > 12 || kun < 1 || kun > oydagiKunlar()) {
            throw std::invalid_argument("bunday sana mavjud emas");
        }
    }

    void chiqarish() {
        std::cout << kun << "." << oy << "." << yil;
    }

private:
    int kun;
    int oy;
    int yil;

    int oydagiKunlar() {
        int kunlar[] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
        bool kabisa = (yil % 4 == 0 && yil % 100 != 0) || yil % 400 == 0;
        return (oy == 2 && kabisa) ? 29 : kunlar[oy - 1];
    }
};

void sinash(int k, int o, int y) {
    try {
        Sana s(k, o, y);
        std::cout << "yaratildi:   ";
        s.chiqarish();
        std::cout << "\n";
    } catch (const std::invalid_argument& xato) {
        std::cout << "rad etildi:  " << k << "." << o << "." << y
                  << " (" << xato.what() << ")\n";
    }
}

int main() {
    sinash(29, 2, 2028);
    sinash(29, 2, 2027);
    sinash(31, 4, 2026);
    sinash(15, 13, 2026);
    sinash(1, 9, 2026);
    std::cout << "dastur oxiriga yetdi\n";
    return 0;
}
```

Natija:

```text
yaratildi:   29.2.2028
rad etildi:  29.2.2027 (bunday sana mavjud emas)
rad etildi:  31.4.2026 (bunday sana mavjud emas)
rad etildi:  15.13.2026 (bunday sana mavjud emas)
yaratildi:   1.9.2026
dastur oxiriga yetdi
```

`throw` bajarilishi bilan boshqaruv `try` blokining qolgan qismini tashlab, `catch` ga o‘tadi. `xato.what()` istisno yaratilganda berilgan matnni qaytaradi. Shunday qilib, konstruktori muvaffaqiyatli tugagan har bir obyekt invariantni bajaradi, to‘g‘ri qurib bo‘lmaydigan obyekt esa umuman mavjud bo‘lmaydi. Sinfning boshqa funksiyalarida «obyekt to‘g‘rimi?» degan tekshiruv endi kerak emas.

7-misolda `oydagiKunlar()` konstruktor ichida chaqirildi, lekin oy 1..12 oralig‘ida ekani undan oldin tekshirildi (`||` qisqa hisoblanadi). Aks holda `kunlar[oy - 1]` massiv chegarasidan chiqib ketardi. Tekshiruvning o‘zi ham invariantga tayanadigan kodni himoya qilishi kerak.

### Bob bo‘yicha xulosa

Konstruktor tanasi boshlanganda maydonlar allaqachon yaratilgan, shuning uchun tanadagi `=` — o‘zlashtirish. Maydonni yaratilish paytida to‘ldirish uchun initsializatsiya ro‘yxati `: maydon(qiymat), ...` ishlatiladi. U sinf turidagi maydonlarda ortiqcha ishni yo‘qotadi, standart konstruktori yo‘q sinf turidagi, havola va `const` maydonlar uchun esa majburiy. Maydonlar ro‘yxat tartibida emas, sinfdagi e’lon tartibida initsializatsiya qilinadi; buni buzish `-Wreorder` ogohlantirishi va initsializatsiya qilinmagan qiymatlarga olib keladi. Ro‘yxatda berilmagan maydon sukut bo‘yicha qiymatini oladi. Konstruktor sinf invariantini o‘rnatadi; to‘g‘ri obyekt qurib bo‘lmasa, u `throw std::invalid_argument(...)` bilan yaratishni rad etadi va bunday obyekt umuman paydo bo‘lmaydi.

### Nazorat savollari

1. Konstruktor tanasida `ism = i;` yozish va ro‘yxatda `ism(i)` yozish orasidagi farq nima? 1-misol natijasi asosida tushuntiring.
2. Initsializatsiya ro‘yxati majburiy bo‘lgan uchta holatni ayting va har biri nima uchun majburiyligini tushuntiring.
3. 4-misolda `uzunlik` nima uchun noto‘g‘ri hisoblandi? Xatoni ikki xil usulda tuzating.
4. Maydonning sukut bo‘yicha qiymati va ro‘yxatdagi qiymati ziddiyatga kelsa, qaysi biri ustun bo‘ladi?
5. Konstruktorda noto‘g‘ri argumentni «to‘g‘rilab qo‘yish» nima uchun yomon yechim?
6. 6-misolda `b` obyekti yaratildimi? «dastur oxiri» nima uchun chiqmadi?

### Amaliy topshiriqlar

1. 1-bobdagi `Talaba` va `Kitob` sinflarining konstruktorlarini initsializatsiya ro‘yxatiga o‘tkazing.
2. `Doira` sinfini yozing: maydonlar `radius` va `yuza`. `yuza` ni ro‘yxatda radiusdan hisoblang. So‘ng maydonlar e’lon tartibini almashtiring va natija hamda ogohlantirishlarni kuzating.
3. `Buyurtma` sinfini yozing: maydonlar — buyurtma raqami (`const int`), mijoz ismi va yetkazish sanasi (`Sana`, standart konstruktorsiz). Faqat ro‘yxat orqali ishlaydigan konstruktor yozing. `const` maydonni konstruktor tanasida o‘zlashtirib ko‘ring va xabarni o‘qing.
4. `Vaqt(int soat, int daqiqa)` konstruktoriga tekshiruv qo‘shing: soat 0..23, daqiqa 0..59, aks holda `std::invalid_argument`. 7-misoldagi kabi `sinash` funksiyasi bilan 5 ta to‘g‘ri va noto‘g‘ri holatni sinang.
5. 2-darsdagi `Hisob` sinfiga `Hisob(const std::string& egasi, long long boshlangich)` konstruktorini qo‘shing: egasi bo‘sh bo‘lmasin, boshlang‘ich summa manfiy bo‘lmasin. Shundan keyin `Hisob` ning qaysi funksiyalaridagi tekshiruvlar ortiqcha bo‘lib qoldi?
6. 3.5-bo‘limdagi jadvaldagi «yaroqsiz belgisi» usuli bilan `Sana` ni qayta yozing va `chiqarish`, `keyingiKun` funksiyalarida qancha qo‘shimcha tekshiruv kerak bo‘lishini sanang. Ikki yechimni solishtirib xulosa yozing.

## 4-bob. Destruktor va obyekt umri

### Bobning maqsadi

Obyekt konstruktor bilan tug‘iladi. U qachon o‘ladi va o‘lim paytida kimdir ish qilishi kerakmi? Ko‘pincha kerak: olingan xotirani qaytarish, faylni yopish, hisobotni yakunlash. Bu bobda umr oxirida avtomatik chaqiriladigan funksiya, destruktor bilan tanishamiz. Destruktor nima qilishini tushunish oson, qiyini uning qachon chaqirilishini bilish. Shuning uchun bobning katta qismi lokal, global, dinamik va boshqa obyekt ichidagi obyektlarning umrini kuzatishga bag‘ishlangan.

Bob oxirida istalgan dastur uchun «+» va «-» xabarlari qaysi tartibda chiqishini oldindan ayta olishingiz kerak. Bobning birinchi amaliy topshirig‘i aynan shunday.

### 4.1. Destruktor

**Destruktor** obyekt umri tugaganda avtomatik chaqiriladigan maxsus a’zo funksiya. Uning nomi sinf nomi oldiga to‘lqin belgisi qo‘yib yoziladi: `~Sana()`. Konstruktor kabi qaytarish turi yo‘q va uni dasturchi chaqirmaydi. Farqi shundaki, destruktorning parametrlari ham yo‘q, shuning uchun uni qayta yuklab bo‘lmaydi va sinfda faqat bittasi bo‘ladi. Yozilmasa, kompilyator o‘zi yaratadi; bunday destruktor faqat sinf turidagi maydonlarning destruktorlarini chaqiradi (masalan, `std::string` o‘z xotirasini qaytaradi).

Obyekt umrini kuzatish uchun bob davomida bitta yordamchi sinf ishlatamiz. U yaratilganda `+`, yo‘q bo‘lganda `-` bilan o‘z nomini chiqaradi. Natijani ko‘rishdan oldin xabarlar tartibini o‘zingiz yozib ko‘ring:

**1-misol. Eng sodda destruktor**

```cpp
#include <iostream>
#include <string>

class Iz {
public:
    Iz(const std::string& n) : nomi(n) {
        std::cout << "+ " << nomi << "\n";
    }

    ~Iz() {
        std::cout << "- " << nomi << "\n";
    }

private:
    std::string nomi;
};

int main() {
    std::cout << "main boshlandi\n";
    Iz a("a");
    {
        std::cout << "  blokka kirdik\n";
        Iz b("b");
        std::cout << "  blokdan chiqyapmiz\n";
    }
    std::cout << "blokdan keyin\n";
    return 0;
}
```

Natija:

```text
main boshlandi
+ a
  blokka kirdik
+ b
  blokdan chiqyapmiz
- b
blokdan keyin
- a
```

`b` o‘z blokining yopuvchi qavsida, `a` esa `main` tugaganda yo‘q bo‘ldi. Lokal obyektning umri u e’lon qilingan satrdan boshlanib, u joylashgan blokning oxirida tugaydi. Bu Dasturlash 1 dan ma’lum o‘zgaruvchilarning ko‘rinish sohasi (scope) qoidasi; destruktor uni ko‘zga ko‘rinadigan qiladi.

Talabalar ko‘pincha «obyekt dastur tugaganda yo‘q bo‘ladi» deb javob beradi. Bu faqat global obyektlar uchun to‘g‘ri. Lokal obyekt bloki tugashi bilan, dastur hali ishlab turgan paytda yo‘q bo‘ladi.

### 4.2. Kim birinchi ketadi?

Global obyekt, funksiya ichidagi obyekt, `new` bilan yaratilgan obyekt. Ularning umri qanday farq qiladi? Hammasini bitta dasturga yig‘amiz.

**2-misol. Global, lokal, blokdagi va dinamik obyektlar**

```cpp
#include <iostream>
#include <string>

class Iz {
public:
    Iz(const std::string& n) : nomi(n) {
        std::cout << "+ " << nomi << "\n";
    }

    ~Iz() {
        std::cout << "- " << nomi << "\n";
    }

private:
    std::string nomi;
};

Iz global("global");

void funksiya() {
    Iz f("funksiyadagi");
    std::cout << "  funksiya ishlayapti\n";
}

int main() {
    std::cout << "main boshlandi\n";
    Iz a("a");
    {
        Iz b("b");
        Iz c("c");
    }
    funksiya();
    Iz* d = new Iz("dinamik");
    Iz e("e");
    delete d;
    std::cout << "main tugayapti\n";
    return 0;
}
```

Natija:

```text
+ global
main boshlandi
+ a
+ b
+ c
- c
- b
+ funksiyadagi
  funksiya ishlayapti
- funksiyadagi
+ dinamik
+ e
- dinamik
main tugayapti
- e
- a
- global
```

Birinchi satrga qarang: `global` hali `main` boshlanmasdan yaratildi va eng oxirida, `main` tugagandan keyin yo‘q bo‘ldi. U statik xotira sohasida turadi va butun dastur bilan birga yashaydi. Funksiyadagi obyekt funksiya qaytganda ketdi. Dinamik obyekt esa blokka umuman bog‘liq emas: u `e` dan oldin yaratilgan bo‘lsa ham, undan oldin yo‘q bo‘ldi, chunki `delete` o‘sha joyda yozilgan.

Eng qiziq qoida `b` va `c` da ko‘rinadi: ular `b`, `c` tartibida yaratilib, `c`, `b` tartibida yo‘q bo‘ldi. Bir blokdagi obyektlar har doim teskari tartibda ketadi. Sababi oddiy. Keyin yaratilgan obyekt oldin yaratilganidan foydalanishi mumkin (masalan, ikkinchi obyekt birinchisiga havola saqlaydi). Agar avval birinchisi yo‘q qilinsa, ikkinchisining destruktori allaqachon yo‘q obyektga murojaat qilardi. Teskari tartib «har bir obyekt o‘zi tayangan obyektlardan oldin yo‘q bo‘ladi» degan kafolatni beradi. Bu stekning «oxirgi kirgan — birinchi chiqadi» (LIFO) tamoyiliga aynan mos keladi.

### 4.3. Funksiyada uchta `return` bo‘lsa

Funksiya o‘rtasida `return` bo‘lsa yoki sikl ichidan qaytilsa, o‘sha paytgacha yaratilgan obyektlar bilan nima bo‘ladi? Ular «osilib» qolmaydimi?

Qolmaydi. Destruktorning eng qimmatli xususiyati shundaki, u blokdan qaysi yo‘l bilan chiqilganidan qat’i nazar chaqiriladi: blok oxiriga yetganda ham, `return`, `break`, `continue` da ham, istisno chiqqanda ham.

**3-misol. Bir nechta** **`return`** **va qiymat bo‘yicha parametr**

```cpp
#include <iostream>
#include <string>

class Iz {
public:
    Iz(const std::string& n) : nomi(n) {
        std::cout << "  + " << nomi << "\n";
    }

    Iz(const Iz& asl) : nomi(asl.nomi + "-nusxa") {
        std::cout << "  + " << nomi << "\n";
    }

    ~Iz() {
        std::cout << "  - " << nomi << "\n";
    }

    std::string ismi() {
        return nomi;
    }

private:
    std::string nomi;
};

int tekshirish(Iz parametr, int qiymat) {
    std::cout << "  funksiya boshlandi, parametr: " << parametr.ismi() << "\n";
    Iz ish("ish");
    if (qiymat < 0) {
        std::cout << "  manfiy — erta qaytamiz\n";
        return -1;
    }
    for (int i = 0; i < 3; i++) {
        Iz qadam("qadam" + std::to_string(i));
        if (i == qiymat) {
            std::cout << "  topildi — sikl ichidan qaytamiz\n";
            return i;
        }
    }
    std::cout << "  oxirigacha yetdik\n";
    return 100;
}

int main() {
    Iz arg("arg");
    std::cout << "1) tekshirish(arg, -5)\n";
    tekshirish(arg, -5);
    std::cout << "2) tekshirish(arg, 1)\n";
    tekshirish(arg, 1);
    std::cout << "main tugayapti\n";
    return 0;
}
```

Natija:

```text
  + arg
1) tekshirish(arg, -5)
  + arg-nusxa
  funksiya boshlandi, parametr: arg-nusxa
  + ish
  manfiy — erta qaytamiz
  - ish
  - arg-nusxa
2) tekshirish(arg, 1)
  + arg-nusxa
  funksiya boshlandi, parametr: arg-nusxa
  + ish
  + qadam0
  - qadam0
  + qadam1
  topildi — sikl ichidan qaytamiz
  - qadam1
  - ish
  - arg-nusxa
main tugayapti
  - arg
```

Ikki chaqiruvda ham funksiya turli joylardan chiqdi, lekin har safar o‘sha paytgacha yaratilgan barcha lokal obyektlar to‘g‘ri tartibda yo‘q bo‘ldi. Ikkinchi chaqiruvda sikl ichidan qaytilganda `qadam1`, `ish` va `parametr` (`arg-nusxa`) yo‘q bo‘ldi; `qadam0` esa siklning birinchi aylanishi oxiridayoq yo‘q bo‘lgan edi. Sikl tanasida e’lon qilingan obyekt har aylanishda qayta yaratiladi va qayta yo‘q bo‘ladi.

Qiymat bo‘yicha parametr ham funksiyaning lokal obyekti: u nusxa konstruktori bilan chaqiruv paytida yaratiladi va funksiya tugaganda yo‘q bo‘ladi. Havola parametr esa obyekt emas, shuning uchun uning uchun hech narsa chaqirilmaydi.

Bu qanday ishlaydi? Dastur ishlab turganda destruktorlarni hech kim «eslab» turmaydi. Kompilyator dasturni mashina kodiga tarjima qilayotganda har bir chiqish yo‘lini, ya’ni har bir `return` ni, blok oxirini va istisno chiqishi mumkin bo‘lgan joyni ko‘radi va u yerga shu paytgacha yaratilgan obyektlarning destruktor chaqiruvlarini o‘zi qo‘yib chiqadi. Destruktor chaqirilishi xotira qaytarilishi degani ham emas: destruktor obyektning yakuniy ishini bajaradi, lokal obyektlar egallagan stek joyi esa funksiya tugaganda bir yo‘la bo‘shaydi.

### 4.4. Unutilgan `delete`

`new` bilan yaratilgan obyekt uchun kompilyator destruktorni qayerga qo‘yadi? Hech qayerga. U obyekt qachon kerak bo‘lmay qolishini bilmaydi: u obyekt qachon kerak bo‘lmay qolishini bilmaydi. Bu mas’uliyat to‘liq dasturchida. `delete` unutilsa, xotira qaytarilmaydi (Dasturlash 1 dan ma’lum xotira oqishi), destruktor esa umuman ishlamaydi:

**4-misol. Unutilgan** **`delete`** **va obyektlar massivi**

```cpp
#include <iostream>
#include <string>

int elementlar = 0;                        // standart konstruktor uchun tartib raqami

class Iz {
public:
    Iz() : nomi("element" + std::to_string(++elementlar)) {
        std::cout << "+ " << nomi << "\n";
    }

    Iz(const std::string& n) : nomi(n) {
        std::cout << "+ " << nomi << "\n";
    }

    ~Iz() {
        std::cout << "- " << nomi << "\n";
    }

private:
    std::string nomi;
};

int main() {
    Iz* p = new Iz("birinchi");
    p = new Iz("ikkinchi");                // birinchi obyektning manzili yo‘qotildi
    delete p;                              // faqat ikkinchisi bo‘shatiladi

    std::cout << "--- massiv ---\n";
    Iz* massiv = new Iz[3];
    std::cout << "--- delete[] ---\n";
    delete[] massiv;

    std::cout << "main tugayapti\n";
    return 0;
}
```

Natija:

```text
+ birinchi
+ ikkinchi
- ikkinchi
--- massiv ---
+ element1
+ element2
+ element3
--- delete[] ---
- element3
- element2
- element1
main tugayapti
```

«birinchi» obyekt uchun `-` satri hech qachon chiqmadi: `p` ga yangi manzil yozilganda uning yagona manzili yo‘qoldi va endi uni `delete` qilishning imkoni yo‘q. Bunday xato real dasturlarda ko‘pincha aynan shunday — ko‘rsatkichni qayta o‘zlashtirish orqali — paydo bo‘ladi. Dastur tugaganda operatsion tizim jarayonning butun xotirasini qaytarib oladi, lekin destruktor baribir chaqirilmaydi. Agar destruktor faqat xotira emas, masalan, faylga oxirgi ma’lumotni yozish yoki tarmoq ulanishini yopish bilan shug‘ullansa, bu ish bajarilmay qoladi.

`new Iz[3]` har bir element uchun standart konstruktorni chaqirdi, `delete[]` esa har biri uchun destruktorni — teskari tartibda. Massivni `delete[]` o‘rniga `delete` bilan bo‘shatish aniqlanmagan xatti-harakat: odatda faqat birinchi elementning destruktori ishlaydi va xotira ajratuvchisi buziladi.

Qo‘lda `new`/`delete` juftligini kuzatib borish qiyin va xatoga moyil. 5-bobda bu muammo destruktorning o‘zi yordamida hal qilinadi.

### 4.5. Obyekt ichidagi obyektlar

3-bobdagi `Talaba` ichida `Sana` bor edi. Qaysi biri avval quriladi: talabami yoki uning sanasimi? Buzilishda-chi?

Yaratilishda avval a’zolar e’lon tartibida quriladi, keyin tashqi obyekt konstruktorining tanasi ishlaydi. Yo‘q bo‘lishda hammasi teskari: avval tashqi destruktorning tanasi, keyin a’zolar teskari tartibda. Uyni qurishni va buzishni tasavvur qiling: avval g‘ishtlar, keyin uy; buzishda esa avval tom, keyin devorlar.

**5-misol. Ichma-ich obyektlar**

```cpp
#include <iostream>
#include <string>

class Qism {
public:
    Qism(const std::string& n) : nomi(n) {
        std::cout << "  + " << nomi << "\n";
    }

    ~Qism() {
        std::cout << "  - " << nomi << "\n";
    }

private:
    std::string nomi;
};

class Kompyuter {
public:
    Kompyuter() : xotira("xotira"), disk("disk") {
        std::cout << "  Kompyuter konstruktori tanasi\n";
    }

    ~Kompyuter() {
        std::cout << "  Kompyuter destruktori tanasi\n";
    }

private:
    Qism protsessor{"protsessor"};
    Qism xotira;
    Qism disk;
};

int main() {
    std::cout << "yig‘ish:\n";
    {
        Kompyuter k;
        std::cout << "ishlash...\n";
    }
    std::cout << "tugadi\n";
    return 0;
}
```

Natija:

```text
yig‘ish:
  + protsessor
  + xotira
  + disk
  Kompyuter konstruktori tanasi
ishlash...
  Kompyuter destruktori tanasi
  - disk
  - xotira
  - protsessor
tugadi
```

Tashqi obyektning konstruktori tanasi boshlanganda uning barcha qismlari tayyor, destruktori tanasi ishlayotganda esa ular hali mavjud. Shuning uchun konstruktor va destruktor tanasida a’zo obyektlardan xavfsiz foydalanish mumkin.

3-bobda konstruktor istisno bilan to‘xtashi mumkinligi ko‘rildi. Bunday obyekt yaratilmagan hisoblanadi, shuning uchun uning destruktori chaqirilmaydi. Lekin istisnogacha to‘liq yaratilib ulgurgan a’zolarning destruktorlari chaqiriladi — til yarim qurilgan obyektni ham tartib bilan buzadi.

### 4.6. Nomsiz obyekt qancha yashaydi?

`Iz("vaqtinchalik")` kabi nomsiz obyektning bloki ham, `delete` i ham yo‘q. U qachon ketadi? Javob: qaysi ifodada yaratilgan bo‘lsa, o‘sha to‘liq ifoda tugashi bilan, ya’ni nuqta-vergulda.

**6-misol. Nuqta-vergulgacha yashaydigan obyekt**

```cpp
#include <iostream>
#include <string>

class Iz {
public:
    Iz(const std::string& n) : nomi(n) {
        std::cout << "+ " << nomi << "\n";
    }

    ~Iz() {
        std::cout << "- " << nomi << "\n";
    }

    int uzunlik() {
        return nomi.size();
    }

private:
    std::string nomi;
};

int main() {
    std::cout << "1-satr\n";
    int n = Iz("vaqtinchalik").uzunlik();
    std::cout << "2-satr, n = " << n << "\n";
    Iz doimiy("doimiy");
    std::cout << "3-satr\n";
    return 0;
}
```

Natija:

```text
1-satr
+ vaqtinchalik
- vaqtinchalik
2-satr, n = 12
+ doimiy
3-satr
- doimiy
```

Vaqtinchalik obyekt `uzunlik()` natijasi olinishi bilan yo‘q bo‘ldi, «2-satr» chiqishidan oldin. Shuning uchun vaqtinchalik obyekt ichidagi biror narsaga ko‘rsatkich yoki havola saqlab, keyingi satrda ishlatish xato — u allaqachon mavjud emas.

### Bob bo‘yicha xulosa

Destruktor `~Sinf()` — parametrsiz, qaytarish turisiz va sinfda yagona bo‘lgan a’zo funksiya; u obyekt umri tugaganda avtomatik chaqiriladi. Lokal obyekt o‘z blokining oxirida, global obyekt `main` tugagandan keyin, dinamik obyekt `delete` da, vaqtinchalik obyekt to‘liq ifoda oxirida yo‘q bo‘ladi. Bir sohadagi obyektlar yaratilish tartibiga teskari tartibda yo‘q bo‘ladi, bu esa keyingi obyektlar oldingilariga tayanishi mumkinligini kafolatlaydi. Destruktor blokdan chiqishning har qanday yo‘lida chaqiriladi. `delete` unutilsa, destruktor umuman ishlamaydi. A’zo obyektlar tashqi obyekt konstruktori tanasidan oldin quriladi va destruktori tanasidan keyin buziladi. Destruktor chaqiruvlarini kompilyator har bir chiqish yo‘liga o‘zi joylashtiradi.

### Nazorat savollari

1. Destruktorni nima uchun qayta yuklab bo‘lmaydi?
2. 2-misolda `dinamik` obyekt nima uchun `e` dan oldin yo‘q bo‘ldi, garchi undan oldin yaratilgan bo‘lsa ham?
3. Bir blokdagi obyektlar nima uchun teskari tartibda yo‘q bo‘ladi? Buni buzish qanday xatoga olib kelishi mumkin?
4. 3-misolning ikkinchi chaqiruvida destruktorlar qaysi tartibda va nima uchun shu tartibda ishladi?
5. `Kompyuter` obyekti yaratilganda va yo‘q bo‘lganda uning qismlari va o‘z tanalari qaysi tartibda ishlaydi?
6. 6-misoldagi vaqtinchalik obyekt qachon yo‘q bo‘ldi? Nima uchun uning ichidagi narsaga havola saqlab, keyingi satrda ishlatish xato?

### Amaliy topshiriqlar

1. Quyidagi dastur natijasini kompyutersiz yozing, so‘ng tekshiring: global `Iz g("g")`; `main` da `Iz a("a")`, `for` sikli ichida 2 marta `Iz s("s")`, so‘ng `Iz* p = new Iz("p")`, `Iz b("b")`, `delete p`.
2. `Taymer` sinfini yozing: konstruktor joriy vaqtni (`std::chrono::steady_clock::now()`) eslab qoladi, destruktor o‘tgan vaqtni millisekundlarda chiqaradi. Uni funksiya boshida yaratib, funksiya qancha ishlaganini o‘lchang. Nega bu usul funksiyaning har bir `return` ida qo‘lda o‘lchashdan qulayroq?
3. 5-misoldagi `Kompyuter` ga `Qism` turidagi to‘rtinchi maydon qo‘shing va uni initsializatsiya ro‘yxatida birinchi yozing. Tartib o‘zgardimi? Kompilyator nima dedi?
4. 4-misolda `delete[] massiv;` o‘rniga `delete massiv;` yozing va `-Wall` bilan kompilyatsiya qiling. Kompilyator ogohlantirdimi? Dastur nima qildi? Natijani tushuntiring.
5. Ikki `Iz` obyektini global qilib, ularni ikki xil tartibda e’lon qiling. Global obyektlar qaysi tartibda yaratiladi va yo‘q bo‘ladi?
6. 3-misolga istisno qo‘shing: `qiymat == 2` bo‘lganda sikl ichida `throw std::invalid_argument("ikki")`, `main` da esa uni `try/catch` bilan ushlang. Istisno chiqqanda lokal obyektlarning destruktorlari chaqirildimi?

## 5-bob. RAII

### Bobning maqsadi

Dasturlash 1 da `new` yozgan har bir joyda `delete` ni eslab qolishga to‘g‘ri kelardi. Funksiyada beshta `return` bo‘lsa, beshtasida ham. Buni dasturchining xotirasiga emas, kompilyatorga topshirib bo‘lmaydimi? 4-bobdan bilamizki, destruktorni kompilyator har bir chiqish yo‘liga o‘zi qo‘yadi. Demak, resursni konstruktorda olib, destruktorda qaytarsak, muammo hal bo‘ladi. Bu usul RAII (Resource Acquisition Is Initialization, «resursni olish bu initsializatsiya») deb ataladi.

Bobning eng muhim qismi esa bundan keyin keladi. Resursga ega sinfni nusxalasak, dastur «double free» xabari bilan qulaydi. Bu xato nima uchun yuz berishini, uni qanday tuzatishni va kiberxavfsizlikda nima uchun jiddiy hisoblanishini ko‘ramiz. Bob oxirida sayoz va chuqur nusxa farqini tushuntira olishingiz va «uchlik qoidasi»ni bilishingiz kerak.

### 5.1. Ikki chiqish yo‘li, bitta `delete`

**Resurs** deganda dastur tizimdan vaqtincha oladigan va albatta qaytarishi kerak bo‘lgan har qanday narsani tushunamiz:

| Resurs                               | Olish          | Qaytarish            |
| ------------------------------------ | -------------- | -------------------- |
| Dinamik xotira                       | `new`, `new[]` | `delete`, `delete[]` |
| Ochiq fayl                           | `fopen`        | `fclose`             |
| Tarmoq ulanishi                      | ulanish ochish | ulanishni yopish     |
| Qulf (ko‘p oqimli dasturda, 13-dars) | qulflash       | qulfni ochish        |

Har bir resurs uchun qoida bir xil: dastur qaysi yo‘l bilan ketishidan qat’i nazar, olingan resurs aniq bir marta qaytarilishi kerak. Qaytarilmasa — oqish (leak), ikki marta qaytarilsa — dastur xotirasi buziladi.

Qo‘lda boshqarishdagi muammoni ko‘rish uchun ajratilgan va hali qaytarilmagan bloklarni sanaydigan global hisoblagich qo‘shamiz:

**1-misol. Erta** **`return`** **dagi xotira oqishi**

```cpp
#include <iostream>

int ochiqBloklar = 0;            // ajratilgan, lekin hali qaytarilmagan bloklar

int* blokOlish(int n) {
    ochiqBloklar++;
    return new int[n]();         // () — barcha elementlar 0
}

void blokQaytarish(int* p) {
    ochiqBloklar--;
    delete[] p;
}

// n ta sonni o‘qib, o‘rtachasini hisoblaydi (sonlar sifatida i*i olinadi)
double ortacha(int n) {
    int* sonlar = blokOlish(n);
    for (int i = 0; i < n; i++) {
        sonlar[i] = i * i;
    }
    if (n > 3 && sonlar[3] == 9) {
        std::cout << "  maxsus holat — erta qaytish\n";
        return -1;                       // blokQaytarish unutildi!
    }
    double jami = 0;
    for (int i = 0; i < n; i++) {
        jami += sonlar[i];
    }
    blokQaytarish(sonlar);
    return jami / n;
}

int main() {
    int sinovlar[] = {3, 10, 5};
    for (int n : sinovlar) {
        double natija = ortacha(n);
        std::cout << "ortacha(" << n << ") = " << natija << "\n";
    }
    std::cout << "Qaytarilmagan bloklar: " << ochiqBloklar << "\n";
    return 0;
}
```

Natija:

```text
ortacha(3) = 1.66667
  maxsus holat — erta qaytish
ortacha(10) = -1
  maxsus holat — erta qaytish
ortacha(5) = -1
Qaytarilmagan bloklar: 2
```

Funksiyada ikkita chiqish yo‘li bor, `blokQaytarish` esa faqat bittasida yozilgan. Ikki chaqiruvda xotira qaytarilmadi. Bu sun’iy misol emas: real funksiyalarda chiqish yo‘llari o‘nlab bo‘ladi, ularga istisnolar ham qo‘shiladi va har biriga `delete` qo‘yishni eslab qolish amalda mumkin emas. Muammoning ildizi shundaki, resursning umri hech narsaga bog‘lanmagan. U faqat dasturchining diqqatiga bog‘liq, diqqat esa topshiriq muddati oldidan tungi soat ikkida birinchi bo‘lib ketadi.

### 5.2. Massivni sinfga topshiramiz

Endi xuddi shu funksiyani massivni o‘zi bo‘shatadigan sinf bilan yozamiz. G‘oya: konstruktor massivni oladi (ololmasa, obyekt yaratilmaydi), destruktor uni qaytaradi, tashqi kod esa massivga faqat sinf funksiyalari orqali murojaat qiladi.

**2-misol. Dinamik massivga egalik qiluvchi sinf**

```cpp
#include <iostream>
#include <stdexcept>

int ochiqBloklar = 0;

class Bufer {
public:
    explicit Bufer(int n) : hajm(n) {
        if (n <= 0) {
            throw std::invalid_argument("bufer hajmi musbat bo‘lishi kerak");
        }
        malumot = new int[hajm]();
        ochiqBloklar++;
    }

    ~Bufer() {
        delete[] malumot;
        ochiqBloklar--;
    }

    int olish(int i) {
        tekshirish(i);
        return malumot[i];
    }

    void qoyish(int i, int qiymat) {
        tekshirish(i);
        malumot[i] = qiymat;
    }

    int hajmi() {
        return hajm;
    }

private:
    int* malumot;
    int hajm;

    void tekshirish(int i) {
        if (i < 0 || i >= hajm) {
            throw std::invalid_argument("indeks chegaradan tashqarida");
        }
    }
};

double ortacha(int n) {
    Bufer sonlar(n);                     // resurs shu yerda olindi
    for (int i = 0; i < n; i++) {
        sonlar.qoyish(i, i * i);
    }
    if (n > 3 && sonlar.olish(3) == 9) {
        std::cout << "  maxsus holat — erta qaytish\n";
        return -1;                       // destruktor baribir ishlaydi
    }
    double jami = 0;
    for (int i = 0; i < n; i++) {
        jami += sonlar.olish(i);
    }
    return jami / n;
}                                        // resurs shu yerda qaytarildi

int main() {
    int sinovlar[] = {3, 10, 5};
    for (int n : sinovlar) {
        double natija = ortacha(n);
        std::cout << "ortacha(" << n << ") = " << natija << "\n";
    }
    std::cout << "Qaytarilmagan bloklar: " << ochiqBloklar << "\n";
    return 0;
}
```

Natija:

```text
ortacha(3) = 1.66667
  maxsus holat — erta qaytish
ortacha(10) = -1
  maxsus holat — erta qaytish
ortacha(5) = -1
Qaytarilmagan bloklar: 0
```

`ortacha` funksiyasida `delete` umuman yo‘q, lekin oqish ham yo‘q. Funksiyaga yangi chiqish yo‘li qo‘shilsa ham, istisno chiqsa ham natija o‘zgarmaydi — resursni qaytarish kompilyator qo‘yadigan destruktor chaqiruviga topshirildi. `Bufer` qo‘shimcha foyda ham berdi: oddiy massivdan farqli ravishda, u chegaradan chiqishga yo‘l qo‘ymaydi (Dasturlash 1 dagi eng xavfli xatolardan biri).

RAII nomi biroz chalg‘ituvchi: asosiy g‘oya initsializatsiyada emas, destruktorda. Ko‘pchilik C++ mutaxassislari uni «resurs umrini obyekt umriga bog‘lash» deb tushuntiradi. Shu ma’noda fan dasturidagi ta’rif — «resurs egaligining obyekt umriga bog‘lanishi» — aniqroq.

### 5.3. `Bufer b = a;` va double free

`Bufer` ishlayapti. Endi talaba uning nusxasini olmoqchi: `Bufer b = a;`. Kompilyator indamaydi. Dastur oxirida nima bo‘ladi?

`Bufer` ning nusxa konstruktori yozilmagan, shuning uchun kompilyator uni o‘zi yaratadi va 2-bobda aytilganidek har bir maydonni nusxalaydi. `malumot` maydoni — ko‘rsatkich. Ko‘rsatkichning nusxasi — xuddi shu manzil. Natijada ikki obyekt bitta massivga ega bo‘lib qoladi va ikkalasi ham uni o‘zimniki deb hisoblaydi:

**3-misol. Kompilyator yaratgan nusxa konstruktori bilan nusxalash**

```cpp
#include <iostream>

class Bufer {
public:
    explicit Bufer(int n) : malumot(new int[n]()), hajm(n) {
        std::cout << "  ajratildi: " << hajm << " ta int\n";
    }

    ~Bufer() {
        std::cout << "  bo‘shatilmoqda\n";
        delete[] malumot;
    }

    int olish(int i) {
        return malumot[i];
    }

    void qoyish(int i, int qiymat) {
        malumot[i] = qiymat;
    }

    bool birXilXotiradami(Bufer& boshqa) {
        return malumot == boshqa.malumot;
    }

private:
    int* malumot;
    int hajm;
};

int main() {
    Bufer a(4);
    a.qoyish(0, 7);
    {
        Bufer b = a;                     // kompilyator yaratgan nusxa konstruktori
        std::cout << "  bitta xotiradami: " << a.birXilXotiradami(b) << "\n";
        b.qoyish(0, 99);
        std::cout << "  b ni o‘zgartirdik, a[0] = " << a.olish(0) << "\n";
        std::cout << "blok tugayapti\n";
    }
    std::cout << "main tugayapti\n";
    return 0;
}
```

Natija (Linux terminalida; oxirgi satrni buyruq qobig‘i chiqaradi):

```text
  ajratildi: 4 ta int
  bitta xotiradami: 1
  b ni o‘zgartirdik, a[0] = 99
blok tugayapti
  bo‘shatilmoqda
main tugayapti
  bo‘shatilmoqda
free(): double free detected in tcache 2
Aborted
```

«ajratildi» xabari bitta, demak `Bufer b = a;` yangi xotira olmadi: `b.malumot` ga shunchaki `a.malumot` dagi manzil yozildi. Shuning uchun `b` orqali yozilgan 99 `a` da ham ko‘rindi. Blok oxirida `b` ning destruktori umumiy massivni bo‘shatdi va shu lahzadan `a.malumot` osilgan ko‘rsatkichga (dangling pointer) aylandi. `main` oxirida `a` ning destruktori o‘sha massivni yana bo‘shatmoqchi bo‘ldi, standart kutubxona buni sezdi va dasturni to‘xtatdi.

E’tibor bering: kompilyator hech narsa demadi, `-Wall -Wextra` bilan ham. Bu xato faqat dastur ishlaganda namoyon bo‘ladi, va har doim ham bunday aniq xabar bilan emas.

Bu holat **sayoz nusxa** (shallow copy) deyiladi: obyektning o‘zi nusxalandi, u egalik qilgan resurs esa nusxalanmadi. Ko‘rsatkichni nusxalash — resursni nusxalash emas.

### 5.4. Chuqur nusxa

Xo‘sh, nusxa qanday bo‘lishi kerak edi? Nusxa o‘z resursini olishi kerak: yangi xotira ajratiladi va asl massivning qiymatlari unga ko‘chiriladi. Bu **chuqur nusxa** (deep copy) deyiladi va uni faqat o‘zimiz yozgan nusxa konstruktori bera oladi:

**4-misol. Chuqur nusxa konstruktori**

```cpp
#include <iostream>

class Bufer {
public:
    explicit Bufer(int n) : malumot(new int[n]()), hajm(n) {
        std::cout << "  ajratildi: " << hajm << " ta int\n";
    }

    Bufer(const Bufer& asl) : malumot(new int[asl.hajm]), hajm(asl.hajm) {
        for (int i = 0; i < hajm; i++) {
            malumot[i] = asl.malumot[i];
        }
        std::cout << "  nusxa uchun alohida ajratildi: " << hajm << " ta int\n";
    }

    ~Bufer() {
        std::cout << "  bo‘shatilmoqda\n";
        delete[] malumot;
    }

    int olish(int i) {
        return malumot[i];
    }

    void qoyish(int i, int qiymat) {
        malumot[i] = qiymat;
    }

    bool birXilXotiradami(Bufer& boshqa) {
        return malumot == boshqa.malumot;
    }

private:
    int* malumot;
    int hajm;
};

int main() {
    Bufer a(4);
    a.qoyish(0, 7);
    {
        Bufer b = a;                     // endi bizning nusxa konstruktorimiz
        std::cout << "  bitta xotiradami: " << a.birXilXotiradami(b) << "\n";
        b.qoyish(0, 99);
        std::cout << "  b ni o‘zgartirdik, a[0] = " << a.olish(0) << ", b[0] = " << b.olish(0) << "\n";
        std::cout << "blok tugayapti\n";
    }
    std::cout << "main tugayapti, a[0] = " << a.olish(0) << "\n";
    return 0;
}
```

Natija:

```text
  ajratildi: 4 ta int
  nusxa uchun alohida ajratildi: 4 ta int
  bitta xotiradami: 0
  b ni o‘zgartirdik, a[0] = 7, b[0] = 99
blok tugayapti
  bo‘shatilmoqda
main tugayapti, a[0] = 7
  bo‘shatilmoqda
```

Endi har bir obyekt o‘z massiviga ega: ikki «ajratildi» va ikki «bo‘shatilmoqda» xabari, `b` dagi o‘zgarish `a` ga ta’sir qilmadi, dastur to‘g‘ri tugadi. Nusxa konstruktori initsializatsiya ro‘yxatida yangi massivni ajratadi, tanasida esa qiymatlarni ko‘chiradi. `asl.malumot` va `asl.hajm` yopiq maydonlar, lekin nusxa konstruktori shu sinf a’zosi bo‘lgani uchun ularga murojaat qila oladi.

Bu sinf uchun «nusxa» so‘zining ma’nosi aniq: nusxa — asl bilan bir xil qiymatlarga ega, lekin undan mustaqil bufer. Ba’zi resurslar uchun nusxaning ma’nosi bo‘lmaydi (masalan, bitta tarmoq ulanishini «nusxalab» ikki ulanish olish mumkin emas). Bunday sinflarda nusxalash taqiqlanadi — 5.5-bo‘limga qarang.

### 5.5. Uchlik qoidasi

Nusxa konstruktorini yozdik, endi xotirjam bo‘lsak bo‘ladimi? Afsuski yo‘q. Nusxalash mavjud obyektga boshqa obyekt o‘zlashtirilganda ham yuz beradi: `b = a;`. Buni ham kompilyator o‘zi yaratgan amal bajaradi va u ham maydonlarni sayoz nusxalaydi. 4-misoldagi to‘g‘ri nusxa konstruktoriga ega `Bufer` bilan:

**5-misol. O‘zlashtirishdagi sayoz nusxa**

```cpp
#include <iostream>

class Bufer {
public:
    explicit Bufer(int n) : malumot(new int[n]()), hajm(n) {
        std::cout << "  ajratildi: " << hajm << " ta int\n";
    }

    Bufer(const Bufer& asl) : malumot(new int[asl.hajm]), hajm(asl.hajm) {
        for (int i = 0; i < hajm; i++) {
            malumot[i] = asl.malumot[i];
        }
    }

    ~Bufer() {
        std::cout << "  bo‘shatilmoqda\n";
        delete[] malumot;
    }

private:
    int* malumot;
    int hajm;
};

int main() {
    Bufer a(4);
    Bufer b(8);
    b = a;                               // nusxa konstruktori emas — o‘zlashtirish!
    std::cout << "main tugayapti\n";
    return 0;
}
```

Bu safar kompilyator `-Wextra` bilan ogohlantirdi:

```text
main.cpp:28:9: warning: implicitly-declared ‘constexpr Bufer& Bufer::operator=(const Bufer&)’ is deprecated [-Wdeprecated-copy]
```

Natija (Linux terminalida):

```text
  ajratildi: 4 ta int
  ajratildi: 8 ta int
main tugayapti
  bo‘shatilmoqda
  bo‘shatilmoqda
free(): double free detected in tcache 2
Aborted
```

Ogohlantirish aynan muammoni ko‘rsatmoqda: sinfda nusxa konstruktori o‘zimiz tomonimizdan yozilgan bo‘lsa, kompilyator yaratadigan o‘zlashtirish amaliga tayanish eskirgan (deprecated) hisoblanadi. `b = a;` dan keyin ikki muammo bor: `b` ning 8 elementli massivi manzili yo‘qoldi (oqish), ikkala obyekt esa `a` ning massivini ko‘rsatadi (ikki marta bo‘shatish). Nusxa konstruktori bu yerda yordam bermadi, chunki `b` yangi yaratilmayapti — u allaqachon mavjud.

Bundan C++ ning klassik qoidasi kelib chiqadi:

Uchlik qoidasi: agar sinfga destruktor, nusxa konstruktori yoki nusxa o‘zlashtirish amalidan birortasini o‘zingiz yozish kerak bo‘lsa, deyarli har doim uchalasini ham yozish kerak.

Sabab: o‘zimiz yozgan destruktor sinf resursga egalik qilishini bildiradi, demak kompilyator yaratgan sayoz nusxalash ikkala shaklda ham noto‘g‘ri. O‘zlashtirish amalini o‘zimiz yozish uchun `operator=` deb nomlangan maxsus a’zo funksiya kerak; u 4-darsda, operatorlarni qayta yuklash mavzusida yoziladi. Ungacha resursga ega obyektlarni bir-biriga o‘zlashtirmang.

Ba’zi sinflar uchun eng to‘g‘ri yechim — nusxalashni butunlay taqiqlash. Buning uchun kompilyatorga «bu konstruktorni yaratma va chaqirishga ruxsat berma» deyiladi:

**6-misol. Nusxalash taqiqlangan sinf**

```cpp
class Ulanish {
public:
    explicit Ulanish(int port) : port_(port) {}
    Ulanish(const Ulanish&) = delete;    // nusxalash taqiqlangan
    ~Ulanish() {}

private:
    int port_;
};

int main() {
    Ulanish a(443);
    Ulanish b = a;
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:13:17: error: use of deleted function ‘Ulanish::Ulanish(const Ulanish&)’
```

`= delete` bilan e’lon qilingan funksiya mavjud, lekin uni chaqirish kompilyatsiya xatosi. Shunday qilib, sayoz nusxa xavfi ish vaqtidagi qulashdan kompilyatsiya xatosiga aylanadi — 2-darsdagi `private` va 1-bobdagi konstruktor bilan bir xil g‘oya. O‘zlashtirishni ham shunday taqiqlash mumkin; uning yozuvi 4-darsda ko‘rsatiladi.

### 5.6. Double free nega zaiflik hisoblanadi

Dastur qulasa, qayta ishga tushiramiz, deyishingiz mumkin. Lekin 3-misoldagi xato «dastur qulab tushdi» bilan cheklanmaydi. Xotirani boshqarishdagi xatolar xalqaro zaifliklar tasnifida (CWE) alohida sinflar sifatida qayd etilgan:

| Xato                                               | CWE     | Bob misoli                                      |
| -------------------------------------------------- | ------- | ----------------------------------------------- |
| Xotira oqishi                                      | CWE-401 | 1-misol, 5-misoldagi `b` ning massivi           |
| Ikki marta bo‘shatish (double free)                | CWE-415 | 3- va 5-misollar                                |
| Bo‘shatilgandan keyin foydalanish (use-after-free) | CWE-416 | 3-misolda blokdan keyin `a.olish(0)` chaqirilsa |

Nima uchun ikki marta bo‘shatish xavfli? Xotira ajratuvchisi bo‘shatilgan bloklarni ro‘yxatda saqlaydi va keyingi `new` da ulardan qayta foydalanadi. Bitta blok ro‘yxatga ikki marta tushsa, keyingi ikki `new` bir xil manzilni qaytarishi mumkin — dasturning ikki turli obyekti bitta xotirada joylashib qoladi. Hujumchi ulardan biriga o‘z ma’lumotini yozib, ikkinchisining ichki maydonlarini (masalan, ko‘rsatkichlarni) boshqarishi mumkin. Bu real ekspluatatsiyalarning keng tarqalgan bosqichi.

3-misolda dastur xatoni o‘zi sezib, to‘xtadi. Bu omad. Ikki bo‘shatish orasida dastur boshqa xotira olib-qaytarsa, xato hech qanday xabarsiz o‘tib ketishi mumkin. Unda dastur ishlab turgandek ko‘rinadi, natijalar esa vaqti-vaqti bilan noto‘g‘ri chiqadi va sababini topish juda qiyin bo‘ladi. Laboratoriya ishlarida «bir marta ishladi, bir marta ishlamadi» degan shikoyatlarning ko‘pi shu turdagi xatolardan keladi.

Eng ishonchli himoya esa — bunday xatolarni yozib bo‘lmaydigan qilish: resursni RAII sinfiga berish, nusxalashni to‘g‘ri yozish yoki taqiqlash. Zamonaviy xavfsiz dasturlash standartlari (masalan, C++ Core Guidelines) xom `new`/`delete` ni sinflardan tashqarida ishlatmaslikni tavsiya qiladi.

### 5.7. `std::string` bilan nega bunday muammo bo‘lmagan?

2-darsdagi `Talaba` sinfida ism `std::string` edi va biz uni bemalol nusxalaganmiz. U ham dinamik xotira ishlatadi-ku? Ishlatadi. Gap shundaki, `std::string` RAII sinfining tayyor namunasi. U matnni saqlash uchun dinamik xotira oladi, destruktorida qaytaradi va nusxalanganda chuqur nusxa yaratadi. 3-misoldagi tajribani `Bufer` o‘rniga `std::string` bilan takrorlab ko‘ramiz.

**7-misol.** **`std::string`** **nusxasi mustaqil**

```cpp
#include <iostream>
#include <string>

int main() {
    std::string asl = "Olimpiada";
    {
        std::string nusxa = asl;          // std::string ning nusxa konstruktori
        nusxa += "-2026";
        std::cout << "blok ichida nusxa: " << nusxa << "\n";
        std::cout << "blok ichida asl:   " << asl << "\n";
    }                                     // nusxa o‘z xotirasini qaytardi
    std::cout << "blokdan keyin asl: " << asl << "\n";
    return 0;
}
```

Natija:

```text
blok ichida nusxa: Olimpiada-2026
blok ichida asl:   Olimpiada
blokdan keyin asl: Olimpiada
```

Nusxa o‘zgartirilganda asl o‘zgarmadi. Blok oxirida nusxa o‘z xotirasini qaytardi, dastur oxirida esa asl o‘zinikini qaytardi, va hech narsa qulamadi. `std::string` obyektining o‘zi kichik: uning ichida matnga ko‘rsatkich, matn uzunligi va juda qisqa matnlar uchun kichik ichki joy bor, uzun matnning o‘zi esa uyumda alohida turadi. Ya’ni bu yerda ham `Bufer` dagi kabi ko‘rsatkich bor, lekin uning nusxa konstruktori yangi xotira olib, matnni ko‘chiradi, destruktori esa faqat o‘z xotirasini qaytaradi. Biz 5.4-bo‘limda `Bufer` uchun qo‘lda yozgan narsa `std::string` da allaqachon yozib qo‘yilgan. Shuning uchun `std::string` li sinflarimiz (masalan, `Talaba`) uchun kompilyator yaratgan nusxa konstruktori va destruktori yetarli edi: ular `std::string` ning o‘z, to‘g‘ri yozilgan nusxa konstruktori va destruktorini chaqiradi.

Bu bobning eng muhim amaliy xulosasi shundan kelib chiqadi: resursni boshqarishni bitta kichik, maxsus sinfga bering (`Bufer`, `std::string`), qolgan sinflar esa shunday sinflardan maydon sifatida foydalansin. Ular uchun hech qanday maxsus funksiya yozish kerak bo‘lmaydi. Standart kutubxonaning `std::vector` (10-dars), fayl oqimlari va qulflari ham aynan shu tamoyil asosida qurilgan.

### Bob bo‘yicha xulosa

Resurs — olingandan keyin aniq bir marta qaytarilishi kerak bo‘lgan narsa: xotira, fayl, ulanish, qulf. Qo‘lda boshqarishda resurs umri dasturchining e’tiboriga bog‘liq va har bir chiqish yo‘lida xatoga yo‘l ochiladi. RAII resursni obyektga bog‘laydi: konstruktor oladi, destruktor qaytaradi, kompilyator esa destruktorni har qanday chiqishda chaqiradi. Resursga ko‘rsatkich saqlaydigan sinf uchun kompilyator yaratgan nusxa konstruktori sayoz nusxa beradi: ikki obyekt bitta resursga ega bo‘lib, uni ikki marta bo‘shatadi (CWE-415) yoki bo‘shatilgandan keyin ishlatadi (CWE-416). Bunday sinfga chuqur nusxa konstruktori yoziladi yoki nusxalash `= delete` bilan taqiqlanadi. Uchlik qoidasiga ko‘ra destruktor, nusxa konstruktori va nusxa o‘zlashtirish birga yoziladi; o‘zlashtirish amali 4-darsda o‘rganiladi. `std::string` — tayyor RAII sinfi.

### Nazorat savollari

1. RAII nima? Uning asosiy g‘oyasi konstruktordami yoki destruktordami?
2. 1-misolda nechta blok qaytarilmadi va nima uchun? 2-misolda bu muammo qanday yo‘qoldi?
3. Sayoz va chuqur nusxa farqini `Bufer` misolida tushuntiring.
4. 3-misolda blok tugagandan keyin `a.malumot` qanday ko‘rsatkichga aylandi va bu nima uchun xavfli?
5. Uchlik qoidasini ayting. 5-misolda nusxa konstruktori bo‘lsa ham dastur nima uchun qulab tushdi?
6. `Talaba` sinfi (`std::string` va `int` maydonlar) uchun nusxa konstruktori va destruktorini o‘zimiz yozishimiz kerakmi? Nima uchun?

### Amaliy topshiriqlar

1. `Matritsa` sinfini yozing: konstruktor `satrlar × ustunlar` elementli `double` massivni dinamik ajratadi, destruktor qaytaradi. `olish(i, j)`, `qoyish(i, j, x)` funksiyalari indeksni tekshirsin. Chuqur nusxa konstruktorini qo‘shing.
2. 1-topshiriqdagi `Matritsa` ning nusxa konstruktorini vaqtincha o‘chirib, 3-misoldagi tajribani takrorlang. Destruktorga obyekt nomini chiqaradigan xabar qo‘shing va aniqlang: massivni qaysi obyekt birinchi, qaysi biri ikkinchi marta qaytarmoqchi bo‘ldi?
3. `Fayl` sinfini yozing: konstruktor `std::fopen` bilan faylni ochadi (ocholmasa — `std::invalid_argument`), destruktor `std::fclose` bilan yopadi, `yozish(const std::string&)` esa `std::fputs` bilan yozadi. Nusxalashni taqiqlang. Faylni ochib, ikki satr yozing va `fclose` ni qo‘lda chaqirmasdan dasturni tugating — fayl to‘g‘ri yozildimi?
4. `Bufer` ga `kattalashtirish(int yangiHajm)` funksiyasini qo‘shing: yangi massiv ajratiladi, eski qiymatlar ko‘chiriladi, eski massiv qaytariladi. Funksiyadan keyin `ochiqBloklar` hisoblagichi to‘g‘ri qolishini tekshiring.
5. `Bufer` ning nusxa konstruktoriga `ochiqBloklar++` qo‘shishni unutsangiz nima bo‘ladi? Bu xato dastur oxirida qanday ko‘rinadi?
6. Kiberxavfsizlik: 3-misolga blokdan keyin `std::cout &lt;&lt; a.olish(0);` va undan oldin `Bufer c(4); c.qoyish(0, 12345);` qo‘shing. `a.olish(0)` nima qaytardi? Natijani 5.6-bo‘limdagi tushuntirish asosida izohlang.

## 6-bob. `this` ko‘rsatkichi

### Bobning maqsadi

2-darsda bitta a’zo funksiya turli obyektlar uchun chaqirilsa, har safar o‘sha obyektning maydonlari bilan ishlashini ko‘rgan edik. Demak, funksiya qaysi obyekt uchun chaqirilganini qandaydir yo‘l bilan biladi. Funksiya ichida shu obyektni qo‘lga olib, masalan, uni qaytarib yuborish mumkinmi? Mumkin, buning uchun C++ da `this` bor.

Bu bobda `this` kerak bo‘ladigan uchta amaliy vaziyatni ko‘ramiz: parametr maydon bilan bir xil nomlanganda, zanjirli chaqiruv qurishda va obyekt o‘zi bilan ishlayotganini aniqlashda. Bob oxirida `this->` qachon majburiy ekanini va zanjirli chaqiruvda nega havola qaytarish kerakligini tushuntira olishingiz kerak.

### 6.1. «Men» kimman?

`tanishtirish()` funksiyasi bitta, obyektlar esa ikkita: `ali` va `vali`. Funksiya ichida «hozir men qaysi obyektman» degan savolga qanday javob olinadi?

Har bir a’zo funksiya (va konstruktor, destruktor) ichida `this` nomli ko‘rsatkich mavjud. U funksiya qaysi obyekt uchun chaqirilgan bo‘lsa, o‘sha obyektning manzilini saqlaydi. `a.f()` chaqiruvida `f` ichidagi `this` `&a` ga, `b.f()` da esa `&b` ga teng.

**1-misol.** **`this`** **— chaqirgan obyektning manzili**

```cpp
#include <iostream>
#include <string>

class Talaba {
public:
    Talaba(const std::string& i) : ism(i) {}

    Talaba* manzilim() {
        return this;
    }

    void tanishtirish() {
        std::cout << "Men " << this->ism << "man\n";     // ism bilan bir xil
    }

private:
    std::string ism;
};

int main() {
    Talaba ali("Ali");
    Talaba vali("Vali");

    std::cout << "ali.manzilim() == &ali:  " << (ali.manzilim() == &ali) << "\n";
    std::cout << "vali.manzilim() == &vali: " << (vali.manzilim() == &vali) << "\n";
    std::cout << "ali.manzilim() == &vali: " << (ali.manzilim() == &vali) << "\n";

    ali.tanishtirish();
    vali.tanishtirish();

    Talaba* p = &vali;
    p->tanishtirish();          // this == p
    return 0;
}
```

Natija:

```text
ali.manzilim() == &ali:  1
vali.manzilim() == &vali: 1
ali.manzilim() == &vali: 0
Men Aliman
Men Valiman
Men Valiman
```

Hayotiy o‘xshatish: o‘qituvchi «ismingni ayt» deydi. Qaysi talabaga qarab aytilgan bo‘lsa, o‘sha talaba o‘z ismini aytadi. «Ismingni» so‘zi — a’zo funksiyadagi `ism`, o‘qituvchi kimga qarab turgani — `this`.

Xotirada bu qanday ishlaydi? Funksiyaning kodi xotirada bitta nusxada turadi, obyektlar esa ko‘p. Shuning uchun kompilyator har bir a’zo funksiyaga ko‘rinmaydigan qo‘shimcha parametr qo‘shadi va unga obyekt manzilini beradi. `ali.tanishtirish()` chaqiruvi mashina kodida taxminan `tanishtirish(&ali)` ko‘rinishiga keladi. `this` — shu yashirin parametrning nomi.

A’zo funksiya ichida maydon nomi yolg‘iz yozilganda (`ism`), kompilyator uni `this->ism` deb tushunadi. Shuning uchun 2-darsdan beri maydonlar «nuqtasiz» ishlatib kelindi. `this->` ni yozish odatda shart emas; quyida u majburiy bo‘lgan va foydali bo‘lgan holatlar ko‘riladi.

### 6.2. `this` ni boshqa obyektga yo‘naltirsa bo‘ladimi?

`Talaba` sinfining a’zo funksiyasida `this` ning turi `Talaba*`. Ko‘rsatkichga yangi manzil yozish mumkin. Demak, `this = boshqa;` ham ishlaydimi?

**2-misol.** **`this`** **ga qiymat berishga urinish**

```cpp
class Hisob {
public:
    void boshqaHisobgaOtish(Hisob* boshqa) {
        this = boshqa;
    }

private:
    long long balans = 0;
};

int main() {
    Hisob a;
    Hisob b;
    a.boshqaHisobgaOtish(&b);
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:4:9: error: lvalue required as left operand of assignment
```

Xabar «o‘zlashtirishning chap tomonida lvalue (manzilga ega o‘zgaruvchi) kerak» deydi. `this` — xuddi `5` yoki `a + b` kabi hisoblangan qiymat; uning o‘zi xotirada joy egallagan o‘zgaruvchi emas. Mantiqan ham shunday: obyekt boshqa obyektga «aylanib» qola olmaydi.

`this` faqat a’zo funksiyalar ichida mavjud. Erkin funksiyada yoki `main` da `this` yozish kompilyatsiya xatosi, chunki u yerda «joriy obyekt» tushunchasi yo‘q. (Bitta istisno — `static` a’zo funksiyalar: ular ham sinf ichida, lekin obyektsiz chaqiriladi, shuning uchun ularda `this` yo‘q. Ular 4-darsda o‘rganiladi.)

### 6.3. `ism = ism;`

Bu bo‘limdagi xato laboratoriya ishlarida eng ko‘p uchraydiganlardan biri. Talaba setter yozadi, dastur kompilyatsiya qilinadi, ishga tushadi, lekin obyekt o‘zgarmaydi. Nima uchun?

`this->` eng ko‘p kerak bo‘ladigan holat shu: parametr maydon bilan bir xil nomlanganda. Ichki sohadagi nom tashqi sohadagi nomni yashiradi (Dasturlash 1 dagi lokal va global o‘zgaruvchilar qoidasi): funksiya ichida `ism` deyilsa, kompilyator avval parametrlarni qaraydi va topadi. Bu noaniqlik emas, qat’iy qoida. Muammo shundaki, natija dasturchi kutgandek bo‘lmasligi mumkin:

**3-misol. O‘zini o‘ziga o‘zlashtirish**

```cpp
#include <iostream>
#include <string>

class Talaba {
public:
    Talaba(const std::string& i, int y) : ism(i), yosh(y) {}

    void yangilash(std::string ism, int yosh) {
        ism = ism;       // ?
        yosh = yosh;     // ?
    }

    void chiqarish() {
        std::cout << ism << ", " << yosh << " yosh\n";
    }

private:
    std::string ism;
    int yosh;
};

int main() {
    Talaba t("Eski Ism", 18);
    t.yangilash("Yangi Ism", 20);
    t.chiqarish();
    return 0;
}
```

Natija:

```text
Eski Ism, 18 yosh
```

Kompilyatsiya xatosi ham, `-Wall -Wextra` bilan ogohlantirish ham yo‘q, dastur ishladi — lekin obyekt o‘zgarmadi. Ikkala qatorda ham parametr o‘ziga o‘zi o‘zlashtirildi. (Agar parametr `const std::string&` bo‘lganida, birinchi qator kompilyatsiya xatosi berardi — `const` havolaga qiymat berib bo‘lmaydi. Bu `const` ning yana bir foydasi; lekin `int` parametr baribir jim qolardi.) Bunday jim xatolar ancha xavfli. Ularni ushlash uchun maxsus ogohlantirishlar bor. g++ da `-Wshadow` bayrog‘i yashirilgan nomlar haqida xabar beradi:

```text
$ g++ -std=c++17 -Wall -Wextra -Wshadow main.cpp
main.cpp:8:41: warning: declaration of 'yosh' shadows a member of 'Talaba' [-Wshadow]
main.cpp:8:32: warning: declaration of 'ism' shadows a member of 'Talaba' [-Wshadow]
```

clang kompilyatori esa `-Wall` bilanoq xatoni aniq ko‘rsatadi va to‘g‘ri yozuvni taklif qiladi:

```text
$ clang++ -std=c++17 -Wall -Wextra main.cpp
main.cpp:9:13: warning: explicitly assigning value of variable of type 'std::string' (aka 'basic_string<char>') to itself; did you mean to assign to member 'ism'? [-Wself-assign-overloaded]
main.cpp:10:14: warning: explicitly assigning value of variable of type 'int' to itself; did you mean to assign to member 'yosh'? [-Wself-assign]
```

Yechim — maydonni `this->` bilan aniq ko‘rsatish:

**4-misol.** **`this->`** **bilan ajratish**

```cpp
#include <iostream>
#include <string>

class Talaba {
public:
    Talaba(const std::string& ism, int yosh) : ism(ism), yosh(yosh) {}

    void yangilash(const std::string& ism, int yosh) {
        this->ism = ism;       // chapda — maydon, o‘ngda — parametr
        this->yosh = yosh;
    }

    void chiqarish() {
        std::cout << ism << ", " << yosh << " yosh\n";
    }

private:
    std::string ism;
    int yosh;
};

int main() {
    Talaba t("Eski Ism", 18);
    t.chiqarish();
    t.yangilash("Yangi Ism", 20);
    t.chiqarish();
    return 0;
}
```

Natija:

```text
Eski Ism, 18 yosh
Yangi Ism, 20 yosh
```

Konstruktorda bir xil nomlar bilan `: ism(ism), yosh(yosh)` yozildi va to‘g‘ri ishladi. 3-bobning 3.2-bo‘limida aytilganidek, initsializatsiya ro‘yxatida qavsdan tashqaridagi nom faqat maydon bo‘lishi mumkin, shuning uchun u yerda `this->` kerak emas.

Amaliyotda uchta uslub uchraydi: (1) parametr va maydon bir xil nomli, maydonga `this->` orqali murojaat; (2) maydon nomiga belgi qo‘shiladi (`ism_`, `m_ism`) — 1-bobning 4-misoli; (3) parametrga boshqa nom beriladi (`yangiIsm`). Qaysi biri tanlanishidan qat’i nazar, bitta loyihada bitta uslubga amal qilish muhim. Ushbu qo‘llanmada ko‘pincha uchinchi uslub ishlatiladi.

### 6.4. Zanjirli chaqiruv

`h.sarlavha(...).qator(...).qator(...)` kabi yozuvni ko‘rgansiz. Bunday zanjir qanday ishlaydi va uni o‘zimiz yozgan sinfda qanday qilish mumkin?

`this` obyekt manzili bo‘lsa, `*this` obyektning o‘zi. A’zo funksiya `*this` ni havola sifatida qaytarsa, chaqiruv natijasida yana o‘sha obyekt hosil bo‘ladi va unga keyingi funksiyani darhol chaqirish mumkin:

```cpp
obyekt.f().g().h();      // f, g, h — barchasi bitta obyekt ustida
```

Bu uslub zanjirli chaqiruv (method chaining) deyiladi va obyektni bosqichma-bosqich sozlashda qulay.

**5-misol. Hisobotni zanjir bilan qurish**

```cpp
#include <iostream>
#include <string>

class Hisobot {
public:
    Hisobot& sarlavha(const std::string& s) {
        matn += "=== " + s + " ===\n";
        return *this;
    }

    Hisobot& qator(const std::string& nomi, int qiymat) {
        matn += "  " + nomi + ": " + std::to_string(qiymat) + "\n";
        qatorlar++;
        return *this;
    }

    void chiqarish() {
        std::cout << matn << "  (" << qatorlar << " qator)\n";
    }

private:
    std::string matn;
    int qatorlar = 0;
};

int main() {
    Hisobot h;
    h.sarlavha("Kirishlar jurnali")
     .qator("muvaffaqiyatli", 1287)
     .qator("rad etilgan", 46)
     .qator("bloklangan IP", 3)
     .chiqarish();
    return 0;
}
```

Natija:

```text
=== Kirishlar jurnali ===
  muvaffaqiyatli: 1287
  rad etilgan: 46
  bloklangan IP: 3
  (3 qator)
```

Qaytarish turidagi `&` belgisi hal qiluvchi. Bitta `&` ni unutsak nima bo‘ladi? Funksiya `Hisobot` ni havolasiz qaytarsa, `return *this;` obyektning nusxasini qaytaradi va zanjirning keyingi bo‘g‘ini asl obyekt ustida emas, shu vaqtinchalik nusxa ustida ishlaydi. Nusxa esa 4-bobning 4.6-bo‘limidagidek nuqta-vergulda yo‘q bo‘ladi. Buni nusxa konstruktoriga xabar qo‘shib ko‘ramiz:

**6-misol. Qiymat qaytarilganda zanjir buziladi**

```cpp
#include <iostream>
#include <string>

class Sozlama {
public:
    Sozlama() {}

    Sozlama(const Sozlama& asl) : nomi(asl.nomi), quvvat(asl.quvvat) {
        std::cout << "  [nusxa olindi]\n";
    }

    Sozlama nomBerish(const std::string& n) {      // havola emas!
        nomi = n;
        return *this;
    }

    Sozlama quvvatBerish(int q) {                  // havola emas!
        quvvat = q;
        return *this;
    }

    void chiqarish() {
        std::cout << "  " << (nomi.empty() ? "(nomsiz)" : nomi) << ", quvvat " << quvvat << "%\n";
    }

private:
    std::string nomi;
    int quvvat = 0;
};

int main() {
    Sozlama s;
    std::cout << "zanjir:\n";
    s.nomBerish("Robot-7").quvvatBerish(95);
    std::cout << "natija:\n";
    s.chiqarish();
    return 0;
}
```

Natija:

```text
zanjir:
  [nusxa olindi]
  [nusxa olindi]
natija:
  Robot-7, quvvat 0%
```

`nomBerish` asl `s` ga nom yozdi va uning nusxasini qaytardi. `quvvatBerish(95)` shu nusxaga chaqirildi — 95 nusxaga yozildi va u ham nusxalandi, so‘ng ikkala vaqtinchalik obyekt yo‘q bo‘ldi. Asl obyekt faqat birinchi o‘zgarishni oldi. Kompilyator xato ham, ogohlantirish ham bermadi. Qaytarish turini `Sozlama&` ga o‘zgartirish (5-misoldagidek) muammoni butunlay yo‘qotadi va ortiqcha nusxalarni ham olib tashlaydi.

Farq xotirada ham ko‘rinadi. Havola qaytarilganda funksiya faqat obyekt manzilini qaytaradi, bu bitta sonni uzatish bilan barobar. Qiymat qaytarilganda esa butun obyekt, ichidagi satrlar bilan birga, yangi joyga nusxalanadi.

### 6.5. O‘z hisobiga pul o‘tkazish

Foydalanuvchi pul o‘tkazish oynasida qabul qiluvchi sifatida o‘z hisobini tanlasa nima bo‘ladi? Kodda bu `a.otkazish(a, 100)` ko‘rinishida bo‘ladi: parametr sifatida kelgan «boshqa» obyekt aslida o‘zi. Bunday chaqiruv ko‘pincha mantiqiy xato yoki nozik muammo manbai. `this` bu holatni aniqlash imkonini beradi: `&boshqa == this`.

**7-misol. O‘z hisobiga o‘tkazmani rad etish**

```cpp
#include <iostream>
#include <string>

class Hisob {
public:
    Hisob(const std::string& e, long long b) : egasi(e), balans(b) {}

    bool otkazish(Hisob& qabulQiluvchi, long long summa) {
        if (&qabulQiluvchi == this) {
            return false;                       // o‘ziga o‘tkazma
        }
        long long komissiya = summa / 100;      // 1%
        if (summa <= 0 || summa + komissiya > balans) {
            return false;
        }
        balans -= summa + komissiya;
        qabulQiluvchi.balans += summa;
        return true;
    }

    void chiqarish() {
        std::cout << "  " << egasi << ": " << balans << " so‘m\n";
    }

private:
    std::string egasi;
    long long balans;
};

int main() {
    Hisob a("Aziz", 1000000);
    Hisob b("Bobur", 200000);

    std::cout << "a -> b, 300000: " << a.otkazish(b, 300000) << "\n";
    std::cout << "a -> a, 300000: " << a.otkazish(a, 300000) << "\n";
    a.chiqarish();
    b.chiqarish();
    return 0;
}
```

Natija:

```text
a -> b, 300000: 1
a -> a, 300000: 0
  Aziz: 697000 so‘m
  Bobur: 500000 so‘m
```

Tekshiruvsiz `a.otkazish(a, 300000)` balansdan 303000 so‘m ayirib, 300000 so‘m qo‘shardi — hisob egasi hech narsa o‘tkazmasdan komissiya to‘lardi. Murakkabroq sinflarda o‘z-o‘zi bilan ishlash bundan ham jiddiyroq oqibatga olib keladi. Masalan, 5-bobdagi `Bufer` ga `boshqasidanKochirish(Bufer& manba)` funksiyasi yozilsa va u avval o‘z massivini `delete[]` qilib, keyin `manba` dan ko‘chirsa, `b.boshqasidanKochirish(b)` chaqiruvi endigina bo‘shatilgan xotiradan o‘qiydi (5.6-bo‘limdagi CWE-416). 4-darsda o‘zlashtirish amali (`operator=`) yozilganda aynan shu «o‘zini o‘ziga o‘zlashtirish» tekshiruvi qo‘llaniladi.

### Bob bo‘yicha xulosa

`this` — a’zo funksiya, konstruktor va destruktor ichida mavjud bo‘lgan, funksiya chaqirilgan obyektning manzilini saqlovchi ko‘rsatkich. Kompilyator bu manzilni a’zo funksiyaga yashirin parametr sifatida uzatadi. Uning turi `Sinf*`, lekin unga qiymat berib bo‘lmaydi. Maydon nomi yolg‘iz yozilsa, `this->` nazarda tutiladi; parametr maydonni yashirganda `this->` majburiy, aks holda jim xato yuzaga keladi (`-Wshadow` yoki clang uni ko‘rsatadi). `*this` — obyektning o‘zi; uni havola sifatida qaytarish zanjirli chaqiruv imkonini beradi, qiymat sifatida qaytarish esa zanjirni nusxalarga yo‘naltirib buzadi. `&boshqa == this` tekshiruvi obyektning o‘zi bilan ishlash holatini aniqlaydi.

### Nazorat savollari

1. `this` nima? `a.f()` va `b.f()` chaqiruvlarida `f` ichidagi `this` nimaga teng bo‘ladi?
2. `this = boshqa;` nima uchun kompilyatsiya qilinmaydi?
3. 3-misolda nima uchun obyekt o‘zgarmadi va nima uchun kompilyator (g++ `-Wall -Wextra`) jim qoldi?
4. Nima uchun initsializatsiya ro‘yxatida `ism(ism)` to‘g‘ri ishlaydi, konstruktor tanasida `ism = ism;` esa yo‘q?
5. Zanjirli chaqiruv uchun funksiya nima uchun `Sinf&` qaytarishi kerak? 6-misolda nechta nusxa yaratildi?
6. `&boshqa == this` tekshiruvi qaysi holatlarda zarur? Misol keltiring.

### Amaliy topshiriqlar

1. `Nuqta` sinfiga `Nuqta& surish(int dx, int dy)` va `Nuqta& aylantirish90()` funksiyalarini qo‘shing (havola qaytarsin). `p.surish(1, 2).aylantirish90().surish(-3, 0)` natijasini qo‘lda hisoblab, dastur bilan tekshiring.
2. 1-topshiriqdagi funksiyalar qaytarish turidan `&` ni olib tashlang. Natija qanday o‘zgardi? Nusxa konstruktoriga xabar qo‘shib, nechta nusxa yaratilganini sanang.
3. 3-misolni o‘zingizning kompyuteringizda `-Wshadow` bilan, imkon bo‘lsa clang bilan ham kompilyatsiya qiling. O‘z loyihalaringiz uchun qaysi bayroqlarni doim yoqishni tavsiya qilasiz?
4. `Talaba` sinfiga `bool tengdoshmi(Talaba& boshqa)` funksiyasini yozing (yoshlari teng). `t.tengdoshmi(t)` nima qaytarishi kerak? `this` bilan tekshiruv bu yerda kerakmi?
5. `SorovQuruvchi` sinfini yozing: `manzil(...)`, `port(...)`, `sarlavhaQosh(...)` zanjirli funksiyalari va natijaviy so‘rov satrini qaytaruvchi `qurish()`. Port 1..65535 oralig‘ida bo‘lmasa, `port` funksiyasi `std::invalid_argument` chiqarsin.
6. 5-bobdagi `Bufer` ga `boshqasidanKochirish(Bufer& manba)` funksiyasini yozing: o‘z massivini qaytarib, manbaning hajmi bilan yangisini ajratsin va qiymatlarni ko‘chirsin. `b.boshqasidanKochirish(b)` chaqirilganda nima bo‘lishini qog‘ozda qadamma-qadam kuzating: massiv qachon qaytarildi va qiymatlar qayerdan ko‘chirildi? So‘ng `this` tekshiruvini qo‘shib xatoni tuzating.

## 7-bob. Getter va setter

### Bobning maqsadi

Maydonlar `private`. Tashqi kodga esa talabaning ismini bilish kerak. Uni qanday beramiz? Va ismni o‘zgartirish kerak bo‘lsa-chi? Bunday funksiyalar getter va setter deb ataladi. Ularni yozish oson; qiyini, qachon yozmaslik kerakligini bilish. Har bir maydonga avtomatik getter va setter qo‘shish inkapsulyatsiyani yo‘qotishning eng keng tarqalgan usuli, shuning uchun bobning yarmi aynan shunday xatolarga bag‘ishlangan.

Bob oxirida setter va konstruktor bitta tekshiruvdan qanday foydalanishini, setter o‘rniga qachon soha amali kerakligini va havola qaytaruvchi getter nega xavfli ekanini tushuntira olishingiz kerak.

### 7.1. Inkapsulyatsiya endi to‘liq

Avval bir qadam orqaga qaytib, shu paytgacha nimaga erishganimizni ko‘raylik. **Inkapsulyatsiya** deganda ma’lumot va u ustidagi amallarni bitta birlikka (sinfga) birlashtirish hamda ichki holatni yashirib, unga faqat sinf belgilagan yo‘llar bilan murojaat qilish tamoyilini tushunamiz. 2-darsda bu tamoyilning bir qismi — obyekt umri davomidagi himoya — o‘rganildi. Endi konstruktor va destruktor bilan u to‘liq bo‘ldi:

| Obyekt umri bosqichi | Kim javobgar                                              | Nimani kafolatlaydi                                                                                      |
| -------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Yaratilish           | Konstruktor (1–3-boblar)                                  | Har bir obyekt invariant bajarilgan holda paydo bo‘ladi; to‘g‘ri qurib bo‘lmasa — umuman paydo bo‘lmaydi |
| Umr davomida         | `private` maydonlar va `public` a’zo funksiyalar (2-dars) | Holat faqat invariantni saqlaydigan amallar orqali o‘zgaradi                                             |
| Umr oxiri            | Destruktor (4–5-boblar)                                   | Obyekt egalik qilgan resurslar aniq bir marta qaytariladi                                                |

Shunday qilib, inkapsulyatsiyalangan sinfning foydalanuvchisi uchta narsani bilishi shart emas: obyekt ichida nima saqlanishini, uning qoidalari qanday tekshirilishini va u qanday resurslarni olib, qaytarishini. 2-darsning 4.5-bo‘limi ham shu yerda eslatilishi kerak: `private` dasturchilar orasidagi kelishuv, uni kompilyator tekshiradi; u xotirani o‘qiy oladigan dasturdan himoya qilmaydi va xavfsizlik chegarasi emas.

### 7.2. Yoshni qanday o‘zgartiramiz?

Foydalanuvchi profilida yosh maydoni bor. Kimdir unga −5 yoki 999 kiritishga urinsa nima bo‘lishi kerak?

Yopiq holat haqidagi ma’lumotni tashqariga beradigan funksiya **getter** (o‘quvchi funksiya), holatni tekshiruvdan o‘tkazib o‘zgartiradigani esa **setter** (o‘rnatuvchi funksiya) deyiladi. 2-darsdagi `joriyBalans()` — getter, `pulQoyish()` esa setterga yaqin, lekin undan muhim farqi bor (7.4-bo‘lim).

Ingliz tilidagi kodlarda ular odatda `getX()` va `setX()` deb nomlanadi. O‘zbekcha nomlashda bir xil qolipga amal qilish muhim; ushbu qo‘llanmada getter maydon ma’nosidagi so‘z bilan (`ismi()`, `yoshi()`), setter esa amal bilan (`ismniOzgartirish()`) nomlanadi.

**1-misol. Tekshiruvli getter va setter**

```cpp
#include <iostream>
#include <string>

class Foydalanuvchi {
public:
    Foydalanuvchi(const std::string& login) : login_(login) {}

    // getterlar
    std::string login() {
        return login_;
    }

    int yoshi() {
        return yosh;
    }

    // setter: noto‘g‘ri qiymat rad etiladi, obyekt o‘zgarmaydi
    bool yoshniOzgartirish(int yangiYosh) {
        if (yangiYosh < 0 || yangiYosh > 150) {
            return false;
        }
        yosh = yangiYosh;
        return true;
    }

private:
    std::string login_;
    int yosh = 0;
};

int main() {
    Foydalanuvchi f("aziza_07");
    std::cout << "yosh = -5:  " << f.yoshniOzgartirish(-5) << ", yosh: " << f.yoshi() << "\n";
    std::cout << "yosh = 19:  " << f.yoshniOzgartirish(19) << ", yosh: " << f.yoshi() << "\n";
    std::cout << "yosh = 999: " << f.yoshniOzgartirish(999) << ", yosh: " << f.yoshi() << "\n";
    std::cout << f.login() << "\n";
    return 0;
}
```

Natija:

```text
yosh = -5:  0, yosh: 0
yosh = 19:  1, yosh: 19
yosh = 999: 0, yosh: 19
aziza_07
```

Setter `bool` qaytardi: chaqiruvchi o‘zgarish qabul qilinganini bilishi kerak. Ko‘plab darsliklarda «setter har doim `void` qaytaradi» deyiladi; bu qoida emas, faqat odat. Setter `void`, `bool` yoki 6-bobdagidek `Sinf&` (zanjir uchun) qaytarishi mumkin; muhimi — u noto‘g‘ri qiymatni obyektga kiritmasligi.

`login_` uchun setter yo‘q. Bu ataylab: login konstruktorda beriladi va keyin o‘zgarmaydi. Har bir maydonga setter kerak emas — ko‘pincha aksincha.

### 7.3. Bir xil tekshiruvni ikki joyda yozmaslik

Parol konstruktorda ham beriladi, keyin almashtirish funksiyasida ham. «Kamida 8 belgi» talabi bir kuni «kamida 10 belgi» ga o‘zgarsa, uni nechta joyda tuzatish kerak bo‘ladi? Tekshiruv ikki joyda alohida yozilgan bo‘lsa, bittasini tuzatib, ikkinchisini unutish juda oson. Tekshiruv bitta yopiq funksiyaga chiqariladi va ikkala joyda chaqiriladi. Farq faqat xatoga javobda: konstruktor obyekt yaratishni rad etadi (`throw`), setter esa o‘zgarishni rad etadi (`false`), obyekt esa avvalgi to‘g‘ri holatda qoladi.

**2-misol. Umumiy tekshiruv funksiyasi**

```cpp
#include <iostream>
#include <stdexcept>
#include <string>

class Parol {
public:
    explicit Parol(const std::string& boshlangich) {
        if (!kuchlimi(boshlangich)) {
            throw std::invalid_argument("parol talablarga javob bermaydi");
        }
        qiymat = boshlangich;
    }

    bool ozgartirish(const std::string& eski, const std::string& yangi) {
        if (eski != qiymat || yangi == qiymat || !kuchlimi(yangi)) {
            return false;
        }
        qiymat = yangi;
        ozgarishlar++;
        return true;
    }

    bool tekshirish(const std::string& kiritilgan) {
        return kiritilgan == qiymat;
    }

    int ozgarishlarSoni() {
        return ozgarishlar;
    }

private:
    std::string qiymat;
    int ozgarishlar = 0;

    // kamida 8 belgi, kamida bitta raqam va bitta katta harf
    bool kuchlimi(const std::string& p) {
        if (p.size() < 8) {
            return false;
        }
        bool raqam = false;
        bool katta = false;
        for (char c : p) {
            if (c >= '0' && c <= '9') raqam = true;
            if (c >= 'A' && c <= 'Z') katta = true;
        }
        return raqam && katta;
    }
};

int main() {
    try {
        Parol zaif("12345");
    } catch (const std::invalid_argument& xato) {
        std::cout << "yaratilmadi: " << xato.what() << "\n";
    }

    Parol p("Talaba2026");
    std::cout << "noto‘g‘ri eski parol bilan: " << p.ozgartirish("talaba2026", "Yangi2027x") << "\n";
    std::cout << "zaif yangi parol bilan:     " << p.ozgartirish("Talaba2026", "qisqa") << "\n";
    std::cout << "to‘g‘ri almashtirish:       " << p.ozgartirish("Talaba2026", "Yangi2027x") << "\n";
    std::cout << "eski parol endi ishlaydimi: " << p.tekshirish("Talaba2026") << "\n";
    std::cout << "o‘zgarishlar soni: " << p.ozgarishlarSoni() << "\n";
    return 0;
}
```

Natija:

```text
yaratilmadi: parol talablarga javob bermaydi
noto‘g‘ri eski parol bilan: 0
zaif yangi parol bilan:     0
to‘g‘ri almashtirish:       1
eski parol endi ishlaydimi: 0
o‘zgarishlar soni: 1
```

E’tibor bering: `Parol` sinfida parolni qaytaruvchi getter yo‘q. Tashqi kodga parolning o‘zi emas, faqat «bu kiritilgan qiymat to‘g‘rimi?» degan savolga javob kerak. Ma’lumotni tashqariga bermasdan, u haqidagi savolga javob beradigan funksiya — inkapsulyatsiyaning eng kuchli shakli. (Haqiqiy tizimlarda parol ochiq holda umuman saqlanmaydi, faqat uning kriptografik xeshi saqlanadi — bu kiberxavfsizlik fanlarida o‘rganiladi.)

### 7.4. Har maydonga setter

Talabalardan sinf yozishni so‘rasangiz, ko‘pincha bir xil narsa chiqadi: barcha maydonlar `private`, har biriga `getX()` va `setX()`. Ba’zi muharrirlar bularni bir tugma bilan yaratib ham beradi. Tashqaridan qaraganda bu inkapsulyatsiyaga o‘xshaydi, lekin amalda maydonlar ochiq bo‘lgandan deyarli farqi yo‘q. Quyidagi bank hisobini ko‘ramiz. Uning invarianti: balans manfiy emas va har bir pul harakati tarixga (`amallar`) yoziladi.

**3-misol. Setter soha qoidasini aylanib o‘tadi**

```cpp
#include <iostream>
#include <string>

class Hisob {
public:
    explicit Hisob(const std::string& e) : egasi(e) {}

    // «soha amallari» — qoidalarni biladi
    bool pulQoyish(long long summa) {
        if (summa <= 0) {
            return false;
        }
        balans += summa;
        amallar++;
        return true;
    }

    bool pulYechish(long long summa) {
        if (summa <= 0 || summa > balans) {
            return false;
        }
        balans -= summa;
        amallar++;
        return true;
    }

    // «avtomatik» setter — faqat manfiylikni tekshiradi
    bool balansniOrnatish(long long yangi) {
        if (yangi < 0) {
            return false;
        }
        balans = yangi;
        return true;
    }

    void chiqarish() {
        std::cout << "  " << egasi << ": " << balans << " so‘m, amallar: " << amallar << "\n";
    }

private:
    std::string egasi;
    long long balans = 0;
    int amallar = 0;
};

int main() {
    Hisob h("Aziz");
    h.pulQoyish(100000);
    h.pulYechish(30000);
    std::cout << "soha amallari orqali:\n";
    h.chiqarish();

    h.balansniOrnatish(50000000);        // qayerdan keldi bu pul?
    std::cout << "setter orqali:\n";
    h.chiqarish();
    return 0;
}
```

Natija:

```text
soha amallari orqali:
  Aziz: 70000 so‘m, amallar: 2
setter orqali:
  Aziz: 50000000 so‘m, amallar: 2
```

Setter o‘z tekshiruvini bajardi — balans manfiy emas. Lekin sinfning haqiqiy qoidasi buzildi: 50 million so‘m hech qanday amalsiz paydo bo‘ldi, tarixda iz qolmadi. Sabab shundaki, setter maydon nuqtai nazaridan yozilgan («balansga qiymat berish»), qoida esa soha nuqtai nazaridan: bank hisobida balans «o‘rnatilmaydi», u faqat pul qo‘yish va yechish natijasida o‘zgaradi.

Bundan amaliy qoida kelib chiqadi:

- Setterni avtomatik yozmang. Avval so‘rang: tashqi kod bu obyekt bilan qanday ish qilmoqchi? Javob — soha amali (`pulQoyish`, `chetlatish`, `ballQoyish`).
- Obyekt yaratilgandan keyin o‘zgarmasligi kerak bo‘lgan maydonlar (id, login, hisob raqami) faqat konstruktorda beriladi va setteri bo‘lmaydi.
- Setter haqiqatan ham mustaqil o‘zgaradigan xususiyat uchun mos keladi: ism, telefon raqami, sozlama qiymati. Bunday holatda ham u tekshiruvni bajarishi kerak.

Getterlar uchun ham xuddi shunday savol beriladi: tashqi kodga maydonning o‘zi kerakmi yoki u haqidagi biror xulosa (2-misoldagi `tekshirish()`, 2-darsdagi `jamiBall()`)?

### 7.5. Harorat Kelvinda saqlanadi, lekin hech kim buni bilmaydi

Getter maydon qiymatini aynan qaytarishi shart emas va uning turi maydon turi bilan bir xil bo‘lishi ham shart emas. Aynan shu tufayli sinf ichki tasvirini tashqi kodni o‘zgartirmasdan almashtira oladi (2-darsning 5-bobi).

**4-misol. Bir ichki tasvir — bir nechta ko‘rinish**

```cpp
#include <iostream>
#include <stdexcept>

class Harorat {
public:
    explicit Harorat(double selsiy) {
        if (!selsiyniOrnatish(selsiy)) {
            throw std::invalid_argument("absolyut noldan past harorat");
        }
    }

    double selsiy() {
        return kelvin - 273.15;
    }

    double farengeyt() {
        return selsiy() * 9.0 / 5.0 + 32.0;
    }

    double kelvinda() {
        return kelvin;
    }

    bool selsiyniOrnatish(double c) {
        if (c < -273.15) {
            return false;
        }
        kelvin = c + 273.15;
        return true;
    }

private:
    double kelvin = 0;     // ichki tasvir: Kelvin shkalasi — hech qachon manfiy emas
};

int main() {
    Harorat h(36.6);
    std::cout << h.selsiy() << " C = " << h.farengeyt() << " F = " << h.kelvinda() << " K\n";
    std::cout << "-300 C o‘rnatish: " << h.selsiyniOrnatish(-300) << "\n";
    std::cout << "-40 C o‘rnatish:  " << h.selsiyniOrnatish(-40) << "\n";
    std::cout << h.selsiy() << " C = " << h.farengeyt() << " F\n";
    return 0;
}
```

Natija:

```text
36.6 C = 97.88 F = 309.75 K
-300 C o‘rnatish: 0
-40 C o‘rnatish:  1
-40 C = -40 F
```

Ichki tasvir uchun Kelvin shkalasi tanlandi, chunki unda invariant juda sodda: qiymat manfiy emas. Tashqi kod esa Selsiy va Farengeytda ishlaydi va ichki shkala haqida hech narsa bilmaydi. Ertaga ichki tasvirni, masalan, Selsiy bo‘yicha butun sonli yuzdan birlarga o‘zgartirish mumkin — `main` dagi birorta satr o‘zgarmaydi.

### 7.6. Getter orqali maydonni o‘zgartirish

Maydon `private`, setter yo‘q. Shunga qaramay, tashqi kod ismni bo‘sh satrga almashtira oladimi? Afsuski, ha, agar getter noto‘g‘ri yozilgan bo‘lsa. Katta obyektni (masalan, uzun satrni) qaytarishda nusxalashdan qochish uchun havola qaytarish istagi tug‘iladi. Agar bu oddiy (`const` siz) havola bo‘lsa, getter yopiq maydonga to‘g‘ridan-to‘g‘ri kirish eshigini ochib beradi:

**5-misol. Yopiq maydonga «orqa eshik»**

```cpp
#include <iostream>
#include <string>

class Ishtirokchi {
public:
    Ishtirokchi(int id, const std::string& ism) : id_(id), ism_(ism) {}

    std::string& ismi() {          // havola qaytaradi!
        return ism_;
    }

    int* ballar() {                // ichki massivning manzilini qaytaradi!
        return ballar_;
    }

    void chiqarish() {
        std::cout << "  " << id_ << " " << ism_ << ": ";
        for (int i = 0; i < 3; i++) {
            std::cout << ballar_[i] << " ";
        }
        std::cout << "\n";
    }

private:
    int id_;
    std::string ism_;
    int ballar_[3] = {};
};

int main() {
    Ishtirokchi x(101, "Kamola Rahimova");
    x.chiqarish();

    x.ismi() = "";                 // ism bo‘sh bo‘lmasligi kerak edi
    x.ballar()[1] = 900;           // ball 0..100 bo‘lishi kerak edi

    x.chiqarish();
    return 0;
}
```

Natija:

```text
  101 Kamola Rahimova: 0 0 0 
  101 : 0 900 0
```

Ikkala maydon ham `private`, lekin getterlar ularning manzilini tashqariga berdi va tashqi kod ularni istalgancha o‘zgartirdi — sinf buni hatto bilmadi ham. Ko‘rsatkich qaytaruvchi getter bundan ham xavfliroq: `x.ballar()[5] = -1;` kabi yozuv ham kompilyatsiya qilinadi va massiv chegarasidan tashqaridagi — obyektga tegishli bo‘lmagan — xotirani buzadi. Ko‘rsatkich massivning hajmi haqida hech narsa bilmaydi, sinf esa bunday yozuvni tekshira olmaydi.

To‘g‘ri yechimlar:

- Qiymat qaytarish: `std::string ismi() { return ism_; }`. Nusxa olinadi, lekin asl maydon himoyalangan. Kichik obyektlar uchun bu eng sodda va xavfsiz yo‘l.
- `const` havola qaytarish: `const std::string& ismi() { return ism_; }`. Nusxa olinmaydi va havola orqali o‘zgartirib bo‘lmaydi (`x.ismi() = "";` kompilyatsiya xatosi beradi). Bu 1-darsdan ma’lum `const` havola, faqat parametr o‘rnida emas, qaytarish turida.
- Massiv o‘rniga element bo‘yicha getter: `int ball(int masala)` — indeksni tekshirib, bitta qiymat qaytaradi.

Umumiy qilib aytganda, sinf o‘z ichki ma’lumotiga o‘zgartirish mumkin bo‘lgan havola yoki ko‘rsatkichni tashqariga bermasligi kerak, agar bu ataylab qilingan dizayn qarori bo‘lmasa. (2-dars loyihasidagi `Reestr::topish` ataylab `Ishtirokchi*` qaytargan edi: tashqi kod ishtirokchi ustida ishlashi kerak, lekin u faqat `Ishtirokchi` ning o‘z ochiq funksiyalari orqali ishlaydi, ularning har biri invariantni saqlaydi.)

### 7.7. `const&` orqali kelgan obyekt

1-darsda katta obyektlarni `const&` orqali uzatishni o‘rgangan edik. Talabani shunday uzatib, uning `ismi()` getterini chaqirsak nima bo‘ladi? Getter obyektni o‘zgartirmaydi, demak muammo bo‘lmasligi kerak...

**6-misol.** **`const`** **havola orqali olingan obyektning getteri**

```cpp
#include <iostream>
#include <string>

class Talaba {
public:
    Talaba(const std::string& i) : ism(i) {}

    std::string ismi() {
        return ism;
    }

private:
    std::string ism;
};

void salomlashish(const Talaba& t) {
    std::cout << "Salom, " << t.ismi() << "\n";
}

int main() {
    Talaba t("Aziz");
    salomlashish(t);
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:17:37: error: passing ‘const Talaba’ as ‘this’ argument discards qualifiers [-fpermissive]
```

Xabarni endi to‘liq o‘qish mumkin: «`const Talaba` ni `this` argumenti sifatida uzatish `const` belgisini yo‘qotadi». `ismi()` ga yashirin argument sifatida `Talaba*` turidagi `this` kerak, bizda esa faqat o‘zgartirib bo‘lmaydigan obyekt bor. Kompilyator ehtiyot bo‘lib, «bu funksiya obyektni o‘zgartirmaydi» degan va’dasiz chaqiruvga ruxsat bermadi. Shu sababli 2-darsda ham, ushbu darsda ham obyektlar oddiy havola (`&`) orqali uzatildi. Bu va’dani berish usuli — `const` a’zo funksiyalar — 4-darsning birinchi mavzusi.

### Bob bo‘yicha xulosa

Inkapsulyatsiya obyekt umrining uchala bosqichini qamraydi: konstruktor invariantni o‘rnatadi, yopiq maydonlar va ochiq amallar uni saqlaydi, destruktor resurslarni qaytaradi. Getter yopiq holat haqidagi ma’lumotni beradi, setter holatni tekshiruv bilan o‘zgartiradi; setter `void` qaytarishi shart emas. Konstruktor va setter bitta yopiq tekshiruv funksiyasidan foydalanadi: konstruktor xatoda `throw` qiladi, setter o‘zgarishni rad etadi. Har maydonga avtomatik getter/setter yozish soha qoidalarini aylanib o‘tishga yo‘l ochadi; setter o‘rniga ko‘pincha soha amali kerak, o‘zgarmas maydonlarga esa setter umuman kerak emas. Getter ichki tasvirni yashiradi va boshqa turda qiymat qaytarishi mumkin. Yopiq maydonga oddiy havola yoki ko‘rsatkich qaytaruvchi getter inkapsulyatsiyani buzadi; o‘rniga qiymat yoki `const` havola qaytariladi. `const` havola orqali olingan obyektning getterini chaqirish uchun `const` a’zo funksiyalar kerak (4-dars).

### Nazorat savollari

1. Inkapsulyatsiya obyekt umrining qaysi bosqichlarida va qaysi vositalar bilan ta’minlanadi?
2. Getter va setter nima? «Setter har doim `void` qaytaradi» degan gap to‘g‘rimi?
3. Konstruktor va setter tekshiruvni nima uchun bitta funksiyadan olishi kerak? Ularning xatoga javobi nimasi bilan farq qiladi?
4. 3-misolda `balansniOrnatish` o‘z tekshiruvidan o‘tdi, lekin sinf invarianti baribir buzildi. Nima uchun?
5. 4-misolda Kelvin shkalasi ichki tasvir sifatida nima uchun qulay?
6. 5-misoldagi ikki getter qanday qilib `private` himoyani yo‘qqa chiqardi? Ularni qanday tuzatish kerak?

### Amaliy topshiriqlar

1. `Kitob` sinfi (1-bob) uchun qaysi maydonlarga getter, qaysilariga setter kerakligini aniqlang va asoslang. ISBN raqami uchun setter kerakmi?
2. `Telefon` sinfini yozing: raqam `+998` bilan boshlanib, jami 13 belgidan iborat bo‘lishi kerak. Konstruktor va `raqamniOzgartirish` setteri bitta yopiq tekshiruvdan foydalansin.
3. 3-misoldagi `balansniOrnatish` ni olib tashlang. Uning o‘rniga «bank xatosini tuzatish» uchun soha amalini loyihalang: qanday parametrlar kerak va u tarixga qanday yozilishi kerak?
4. `Vaqt` sinfi (2-bob) uchun `soati()`, `daqiqasi()`, `jamiSoniya()` getterlarini yozing. So‘ng ichki tasvirni soniyalardan alohida `soat` va `daqiqa` maydonlariga o‘zgartiring; `main` ni o‘zgartirmasdan dastur ishlashini tekshiring.
5. 5-misoldagi getterlarni 7.6-bo‘limdagi uch usulda tuzating va har birida `x.ismi() = "";` qatori bilan nima bo‘lishini tekshiring.
6. `Sensor` sinfini yozing: o‘lchovlar dinamik massivda (5-bobdagi kabi RAII bilan) saqlanadi. Tashqi kodga massivni emas, faqat `oxirgisi()`, `ortachasi()`, `engKattasi()` kabi xulosalarni bering. Nega bu yechim `double* olchovlar()` getteridan yaxshiroq?

## 8-bob. Kompleks loyiha: olimpiada reestrini qayta qurish

### Bobning maqsadi

2-dars loyihasini eslang: dasturlash olimpiadasi ishtirokchilari reestri. U ishlardi, lekin oxirida uchta muammo qolgan edi: ishtirokchi «yarim tayyor» holatda yaratilishi mumkin edi, reestr sig‘imi qat’iy 50 ta bilan cheklangan edi va o‘qish funksiyalari tizimli loyihalanmagan edi. Shu dars davomida o‘rganilgan vositalar bilan bu muammolarning har birini yopsa bo‘ladimi? Bu bobda shuni tekshiramiz: `Ishtirokchi` faqat konstruktor orqali yaratiladi, `Reestr` esa dinamik xotirada saqlaydi, kengayadi, o‘z xotirasini o‘zi qaytaradi va chuqur nusxa bera oladi.

Loyihani o‘qiyotganda har bir sinf uchun bitta savolni bering: bu sinf qaysi resursga egalik qiladi va uni kim qaytaradi?

### 8.1. Vazifa

Talablar 2-darsdagidek: ishtirokchilarni ro‘yxatga olish, musobaqa holatlari (ro‘yxatda → qatnashmoqda → tugatdi, istalgan paytda chetlatish), har bir masala uchun 0..100 ball, jarima daqiqalari va reyting. Yangi talablar:

1. Id va ismsiz ishtirokchi umuman mavjud bo‘lmasligi kerak — na reestr ichida, na tashqarida.
2. Ishtirokchilar soni oldindan cheklanmasin.
3. Reestr yo‘q bo‘lganda barcha ishtirokchilar xotirasi qaytarilsin; dasturda `main` da birorta ham `delete` bo‘lmasin.
4. Musobaqa boshlangan paytdagi holatni saqlab qo‘yish uchun reestrning mustaqil nusxasini olish mumkin bo‘lsin.

### 8.2. 2-dars yechimidan nimalar o‘zgaradi

| 2-dars yechimi                                   | Muammo                                                                           | 3-dars yechimi                                                                                                          |
| ------------------------------------------------ | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Ishtirokchi yangi;`  • `royxatgaOlish(id, ism)` | Yarim tayyor obyekt; har bir funksiyada `royxatda` tekshiruvi                    | Konstruktor `Ishtirokchi(id, ism)`, noto‘g‘ri bo‘lsa `throw`; `royxatda` maydoni va uning tekshiruvlari olib tashlanadi |
| `Ishtirokchi royxat[50];`                        | Qat’iy sig‘im; 50 ta obyekt doim yaratiladi; standart konstruktor talab qilinadi | `Ishtirokchi** royxat` — ko‘rsatkichlar dinamik massivi, sig‘im to‘lsa ikki baravar kengayadi                           |
| Xotira masalasi yo‘q edi                         | —                                                                                | Destruktor har bir ishtirokchini va massivning o‘zini qaytaradi (RAII)                                                  |
| Reestrni nusxalash — massiv nusxasi              | Ko‘rsatkichlar bilan sayoz nusxa xavfi (5-bob)                                   | Chuqur nusxa konstruktori: har bir ishtirokchi ham nusxalanadi                                                          |
| `raqami()`, `ismi()`                             | O‘zgarmas maydonlar uchun setter yo‘qligi kafolatlanmagan edi                    | Id va ism faqat konstruktorda beriladi, getterlar qiymat qaytaradi                                                      |

Nima uchun `Ishtirokchi*` massivi, `Ishtirokchi` massivi emas? Birinchidan, `Ishtirokchi` da standart konstruktor yo‘q va bo‘lmasligi kerak, shuning uchun `new Ishtirokchi[sigim]` kompilyatsiya qilinmaydi (2-bobning 2.4-bo‘limi). Ikkinchidan, kengayishda va saralashda butun obyektlar emas, faqat ularning manzillari ko‘chiriladi. Uchinchidan, `topish()` qaytargan ko‘rsatkich reestr kengaygandan keyin ham to‘g‘ri qoladi: obyektlarning o‘zi joyidan siljimaydi, faqat ularga ko‘rsatkichlar massivi almashtiriladi.

Reestr xotirada shunday ko‘rinadi (sig‘im 4, 4 ishtirokchi):

```text
 Reestr r (lokal obyekt)         dinamik xotira
┌────────────────────┐         ┌──────┬──────┬──────┬──────┐
│ nomi_  "Olimp..."  │   ┌───> │  *   │  *   │  *   │  *   │  Ishtirokchi*[4]
│ royxat ────────────┼───┘     └──┼───┴──┼───┴──┼───┴──┼───┘
│ soni   4           │            v      v      v      v
│ sigim  4           │          [101]  [102]  [103]  [104]   har biri — alohida
└────────────────────┘                                        new Ishtirokchi(...)
```

Reestr destruktori bu rasmni pastdan yuqoriga buzadi: avval to‘rt ishtirokchi (`delete royxat[i]`), keyin ko‘rsatkichlar massivi (`delete[] royxat`). Chuqur nusxa esa butun rasmni — massivni ham, to‘rt obyektni ham — qayta quradi.

### 8.3. Dastur

**1-misol. Olimpiada reestri — to‘liq umr sikli**

```cpp
#include <iostream>
#include <iomanip>
#include <stdexcept>
#include <string>

// ===================== Umumiy turlar va o‘zgarmaslar =====================

enum class Holat { ROYXATDAN_OTGAN, QATNASHMOQDA, TUGATDI, CHETLATILDI };

const int MASALALAR = 5;

// =========================== Ishtirokchi ===========================
// Invariantlar:
//  1) id > 0 va ism bo‘sh emas — konstruktor kafolatlaydi; keyin o‘zgarmaydi;
//  2) har bir ball 0..100; ball faqat QATNASHMOQDA holatida qo‘yiladi;
//  3) jarima >= 0;
//  4) holat faqat oldinga o‘tadi: ROYXATDAN_OTGAN -> QATNASHMOQDA -> TUGATDI,
//     CHETLATILDI ga istalgan holatdan o‘tish mumkin, undan chiqib bo‘lmaydi.
// Barcha maydonlar qiymat turlari, shuning uchun kompilyator yaratgan
// nusxa konstruktori va destruktor to‘g‘ri ishlaydi.

class Ishtirokchi {
public:
    Ishtirokchi(int id, const std::string& ism) : id_(id), ism_(ism) {
        if (id_ <= 0 || ism_.empty()) {
            throw std::invalid_argument("id musbat, ism esa bo‘sh bo‘lmasligi kerak");
        }
    }

    bool boshlash() {
        return holatniOzgartirish(Holat::ROYXATDAN_OTGAN, Holat::QATNASHMOQDA);
    }

    bool tugatish() {
        return holatniOzgartirish(Holat::QATNASHMOQDA, Holat::TUGATDI);
    }

    bool chetlatish() {
        if (holat == Holat::CHETLATILDI) {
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

    // getterlar: faqat qiymat qaytaradi, ichki maydonlarga yo‘l ochmaydi
    int raqami()       { return id_; }
    std::string ismi() { return ism_; }
    Holat holati()     { return holat; }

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
        std::cout << std::setw(4) << id_ << "  " << std::left << std::setw(18) << ism_ << std::right;
        for (int i = 0; i < MASALALAR; i++) {
            std::cout << std::setw(5) << ballar[i];
        }
        std::cout << std::setw(7) << jamiBall() << std::setw(8) << jarima
                  << "  " << holatMatni() << "\n";
    }

private:
    int id_;
    std::string ism_;
    Holat holat = Holat::ROYXATDAN_OTGAN;
    int ballar[MASALALAR] = {};
    int jarima = 0;                            // daqiqalarda

    bool holatniOzgartirish(Holat qaysidan, Holat qaysiga) {
        if (holat != qaysidan) {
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
//  1) royxat — sigim ta ko‘rsatkichli dinamik massiv, 0 <= soni <= sigim;
//  2) royxat[0..soni-1] — reestr egalik qiladigan, new bilan yaratilgan ishtirokchilar;
//  3) barcha id lar har xil.
// Reestr resursga egalik qiladi: destruktor ham, chuqur nusxa konstruktori ham kerak.
// O‘zlashtirish (r1 = r2) hozircha ishlatilmaydi — uni 4-darsda yozamiz.

class Reestr {
public:
    explicit Reestr(const std::string& nomi, int boshlangichSigim = 2)
        : nomi_(nomi), royxat(nullptr), sigim(boshlangichSigim) {
        if (sigim <= 0) {
            throw std::invalid_argument("sig‘im musbat bo‘lishi kerak");
        }
        royxat = new Ishtirokchi*[sigim];
    }

    Reestr(const Reestr& asl, const std::string& nomi)
        : nomi_(nomi), royxat(new Ishtirokchi*[asl.sigim]), soni(asl.soni), sigim(asl.sigim) {
        for (int i = 0; i < soni; i++) {
            royxat[i] = new Ishtirokchi(*asl.royxat[i]);    // har bir ishtirokchining nusxasi
        }
        std::cout << "[" << nomi_ << "] «" << asl.nomi_ << "» dan chuqur nusxa olindi: "
                  << soni << " ishtirokchi\n";
    }

    Reestr(const Reestr& asl) : Reestr(asl, asl.nomi_ + " (nusxa)") {}

    ~Reestr() {
        for (int i = 0; i < soni; i++) {
            delete royxat[i];
        }
        delete[] royxat;
        std::cout << "[" << nomi_ << "] yopildi: " << soni << " ishtirokchi xotirasi qaytarildi\n";
    }

    bool qoshish(int id, const std::string& ism) {
        if (topish(id) != nullptr) {
            return false;
        }
        Ishtirokchi* yangi = nullptr;
        try {
            yangi = new Ishtirokchi(id, ism);
        } catch (const std::invalid_argument&) {
            return false;                       // obyekt yaratilmadi, xotira ham qaytarildi
        }
        if (soni == sigim) {
            kengaytirish();
        }
        royxat[soni] = yangi;
        soni++;
        return true;
    }

    Ishtirokchi* topish(int id) {
        for (int i = 0; i < soni; i++) {
            if (royxat[i]->raqami() == id) {
                return royxat[i];
            }
        }
        return nullptr;
    }

    void barchasiniBoshlash() {
        for (int i = 0; i < soni; i++) {
            royxat[i]->boshlash();
        }
    }

    void barchasiniTugatish() {
        for (int i = 0; i < soni; i++) {
            royxat[i]->tugatish();
        }
    }

    void reytingChiqarish() {
        saralash();
        std::cout << "[" << nomi_ << "] reyting:\n";
        std::cout << "  #    id  Ism              ";
        for (int i = 1; i <= MASALALAR; i++) {
            std::cout << "   M" << i;
        }
        std::cout << "   Jami  Jarima  Holat\n";
        for (int i = 0; i < soni; i++) {
            std::cout << std::setw(3) << i + 1 << " ";
            royxat[i]->qatorChiqarish();
        }
    }

    int ishtirokchilarSoni() { return soni; }
    int sigimi()             { return sigim; }

private:
    std::string nomi_;
    Ishtirokchi** royxat;                      // ko‘rsatkichlar massivi
    int soni = 0;
    int sigim;

    void kengaytirish() {
        int yangiSigim = sigim * 2;
        Ishtirokchi** yangi = new Ishtirokchi*[yangiSigim];
        for (int i = 0; i < soni; i++) {
            yangi[i] = royxat[i];              // obyektlar emas, faqat manzillar ko‘chiriladi
        }
        delete[] royxat;
        royxat = yangi;
        std::cout << "[" << nomi_ << "] sig‘im kengaytirildi: " << sigim << " -> " << yangiSigim << "\n";
        sigim = yangiSigim;
    }

    void saralash() {                          // ko‘rsatkichlarni almashtirib saralash
        for (int i = 0; i < soni; i++) {
            for (int j = i + 1; j < soni; j++) {
                if (royxat[j]->yaxshiroqmi(*royxat[i])) {
                    Ishtirokchi* vaqtincha = royxat[i];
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
    Reestr r("Olimpiada-2026");
    natija("101 Kamola Rahimova qo‘shish", r.qoshish(101, "Kamola Rahimova"));
    natija("102 Sardor Toshmatov qo‘shish", r.qoshish(102, "Sardor Toshmatov"));
    natija("103 Dilnoza Yusupova qo‘shish", r.qoshish(103, "Dilnoza Yusupova"));
    natija("104 Jasur Karimov qo‘shish", r.qoshish(104, "Jasur Karimov"));
    natija("101 Ali Valiyev qo‘shish (id band)", r.qoshish(101, "Ali Valiyev"));
    natija("0 ismsiz ishtirokchi qo‘shish", r.qoshish(0, ""));
    std::cout << "ishtirokchilar: " << r.ishtirokchilarSoni() << ", sig‘im: " << r.sigimi() << "\n";

    r.barchasiniBoshlash();
    std::cout << "--- musobaqa boshlandi ---\n";
    Reestr boshlanish(r, "Boshlanishdagi holat");     // tarixiy nusxa

    Ishtirokchi* k = r.topish(101);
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

    r.barchasiniTugatish();
    std::cout << "--- musobaqa tugadi ---\n";
    natija("Kamola: tugagandan keyin ball qo‘yish", k->ballQoyish(4, 100));

    std::cout << "\n";
    r.reytingChiqarish();
    std::cout << "\n";
    boshlanish.reytingChiqarish();
    std::cout << "\n";
    return 0;
}
```

Natija:

```text
[ bajarildi  ] 101 Kamola Rahimova qo‘shish
[ bajarildi  ] 102 Sardor Toshmatov qo‘shish
[Olimpiada-2026] sig‘im kengaytirildi: 2 -> 4
[ bajarildi  ] 103 Dilnoza Yusupova qo‘shish
[ bajarildi  ] 104 Jasur Karimov qo‘shish
[ RAD ETILDI ] 101 Ali Valiyev qo‘shish (id band)
[ RAD ETILDI ] 0 ismsiz ishtirokchi qo‘shish
ishtirokchilar: 4, sig‘im: 4
--- musobaqa boshlandi ---
[Boshlanishdagi holat] «Olimpiada-2026» dan chuqur nusxa olindi: 4 ishtirokchi
[ RAD ETILDI ] Kamola: 3-masalaga 900 ball
[ RAD ETILDI ] Sardor: -300 daqiqa jarima
[ bajarildi  ] Jasurni chetlatish
--- musobaqa tugadi ---
[ RAD ETILDI ] Kamola: tugagandan keyin ball qo‘yish

[Olimpiada-2026] reyting:
  #    id  Ism                 M1   M2   M3   M4   M5   Jami  Jarima  Holat
  1  103  Dilnoza Yusupova    100    0    0  100  100    300      10  tugatdi
  2  102  Sardor Toshmatov    100  100   60    0    0    260      25  tugatdi
  3  101  Kamola Rahimova     100  100   60    0    0    260      40  tugatdi
  4  104  Jasur Karimov       100  100  100  100    0    400       0  chetlatildi

[Boshlanishdagi holat] reyting:
  #    id  Ism                 M1   M2   M3   M4   M5   Jami  Jarima  Holat
  1  101  Kamola Rahimova       0    0    0    0    0      0       0  qatnashmoqda
  2  102  Sardor Toshmatov      0    0    0    0    0      0       0  qatnashmoqda
  3  103  Dilnoza Yusupova      0    0    0    0    0      0       0  qatnashmoqda
  4  104  Jasur Karimov         0    0    0    0    0      0       0  qatnashmoqda

[Boshlanishdagi holat] yopildi: 4 ishtirokchi xotirasi qaytarildi
[Olimpiada-2026] yopildi: 4 ishtirokchi xotirasi qaytarildi
```

### 8.4. Natijada nimalar ko‘rinadi

Oltita qo‘shish urinishidan ikkitasi rad etildi. Takroriy id ni `Reestr` o‘zi aniqladi (reestr invarianti 3), id va ismsiz ishtirokchini esa `Ishtirokchi` konstruktori rad etdi: `qoshish` ichidagi `try` blokida `new Ishtirokchi(0, "")` istisno chiqardi. `new` ifodasida konstruktor istisno bilan to‘xtasa, C++ ajratilgan xotirani o‘zi qaytaradi — oqish yo‘q. Reestrda ham, butun dasturda ham noto‘g‘ri ishtirokchi bir lahzaga ham mavjud bo‘lmadi.

Reestr 2 ta sig‘im bilan yaratildi va uchinchi ishtirokchida o‘zi 4 ga kengaydi. `main` bu haqida hech narsa bilmaydi va hech narsa qilmaydi.

900 ball, manfiy jarima, tugagandan keyin ball qo‘yish — 2-darsdagidek rad etildi. Bu qoidalar o‘zgarmadi, faqat endi ularning birortasida «ro‘yxatga olinganmi?» degan tekshiruv yo‘q: `holatniOzgartirish` va `chetlatish` funksiyalari qisqardi, chunki konstruktor bu savolni yaratilish paytida bir marta hal qildi.

Eng qiziq natija pastki jadvalda. «Boshlanishdagi holat» reestri musobaqa boshlangan zahoti nusxalandi. Keyin asl reestrdagi barcha ballar va holatlar o‘zgardi, lekin nusxa reytingida hamma ishtirokchi hali ham 0 ball bilan «qatnashmoqda». Bu ikki reestr umumiy hech narsaga ega emasligini ko‘rsatadi: nusxa konstruktori nafaqat ko‘rsatkichlar massivini, balki har bir ishtirokchini ham `new Ishtirokchi(*asl.royxat[i])` bilan nusxaladi. Bu yerda `Ishtirokchi` ning kompilyator yaratgan nusxa konstruktori ishladi va u yetarli: `Ishtirokchi` ning maydonlari — sonlar, `enum`, massiv va `std::string` — o‘zlari to‘g‘ri nusxalanadi.

E’tibor bering, `Reestr` da ikki konstruktor nusxa bilan bog‘liq. `Reestr(const Reestr& asl, const std::string& nomi)` — nusxaga yangi nom beradigan oddiy konstruktor (ikki parametrli, shuning uchun u nusxa konstruktori hisoblanmaydi). Haqiqiy nusxa konstruktori `Reestr(const Reestr& asl)` esa unga ishni delegatsiya qiladi (2-bobning 2.2-bo‘limi). `Reestr b = r;` yozilsa, ikkinchisi ishlaydi va nusxa «Olimpiada-2026 (nusxa)» deb nomlanadi.

Oxirgi ikki satrga qarang. Dastur oxirida ikki reestr yaratilish tartibiga teskari tartibda yopildi: avval nusxa, keyin asl (4-bob). Har biri o‘z to‘rt ishtirokchisini qaytardi — jami 8 ta `Ishtirokchi` va 2 ta ko‘rsatkichlar massivi, `main` da esa birorta ham `delete` yo‘q.

Nihoyat, saralash. Reyting chiqarilganda obyektlar emas, ko‘rsatkichlar almashtirildi. Bu qanchalik tejaydi? `sizeof` bilan o‘lchaymiz:

**2-misol. Obyekt va ko‘rsatkich hajmi**

```cpp
#include <iostream>
#include <string>

enum class Holat { ROYXATDAN_OTGAN, QATNASHMOQDA, TUGATDI, CHETLATILDI };

class Ishtirokchi {                    // maydonlari 1-misoldagi bilan bir xil
public:
    Ishtirokchi(int id, const std::string& ism) : id_(id), ism_(ism) {}

private:
    int id_;
    std::string ism_;
    Holat holat = Holat::ROYXATDAN_OTGAN;
    int ballar[5] = {};
    int jarima = 0;
};

int main() {
    std::cout << "sizeof(Ishtirokchi)  = " << sizeof(Ishtirokchi) << " bayt\n";
    std::cout << "sizeof(Ishtirokchi*) = " << sizeof(Ishtirokchi*) << " bayt\n";
    return 0;
}
```

Natija:

```text
sizeof(Ishtirokchi)  = 72 bayt
sizeof(Ishtirokchi*) = 8 bayt
```

2-darsdagi saralashda har bir almashtirish uchta butun obyektni, ular ichidagi satrlar bilan birga, nusxalardi. Endi esa faqat uchta manzil ko‘chiriladi (64 bitli kompyuterda har biri 8 bayt), obyektlarning o‘zi esa xotiradagi joyida qoladi. Ishtirokchilar soni minglab bo‘lganda bu farq sezilarli bo‘ladi.

### 8.5. Ismsiz ishtirokchini endi yaratib bo‘lmaydi

2-darsda «ismsiz ishtirokchi» faqat ish vaqtida, `royxatda` belgisi orqali ushlanardi. Hozir-chi? Eski kodni yangi sinf bilan kompilyatsiya qilib ko‘ramiz:

**3-misol. Konstruktorsiz ishtirokchi yaratishga urinish**

```cpp
#include <string>

class Ishtirokchi {
public:
    Ishtirokchi(int id, const std::string& ism) : id_(id), ism_(ism) {}

private:
    int id_;
    std::string ism_;
};

int main() {
    Ishtirokchi x;                     // 2-darsda bu ruxsat etilgan edi
    Ishtirokchi guruh[10];             // 2-darsdagi Reestr ham shunday saqlardi
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:13:17: error: no matching function for call to ‘Ishtirokchi::Ishtirokchi()’
main.cpp:14:25: error: no matching function for call to ‘Ishtirokchi::Ishtirokchi()’
```

Ikkala satr ham bir xil sabab bilan rad etildi: argumentsiz `Ishtirokchi` yo‘q. Ish vaqtidagi tekshiruvlar o‘rnini kompilyatsiya vaqtidagi kafolat egalladi. Natijada ish vaqtida faqat haqiqatan ish vaqtiga bog‘liq qiymatlar (foydalanuvchi kiritgan id va ism) tekshiriladi — bu konstruktordagi `throw`.

### 8.6. Hali nima yetishmaydi

Loyiha ancha mustahkam bo‘ldi, lekin unda hali uchta zaif joy bor. Birinchisi eng xavflisi: reestrni boshqa reestrga o‘zlashtirib bo‘lmaydi, dastur qulaydi. `Reestr` resursga egalik qiladi, unda destruktor va nusxa konstruktori bor, lekin o‘zlashtirish amali yo‘q (5-bobdagi uchlik qoidasi). `zaxira = r;` yozilsa, kompilyator `-Wextra` bilan `-Wdeprecated-copy` ogohlantirishini beradi va dastur qulaydi: `zaxira` ning destruktori `r` ning ishtirokchilarini o‘chiradi, keyin `r` ning destruktori allaqachon qaytarilgan obyektlarni yana o‘chirmoqchi bo‘ladi (sinovda dastur «Segmentation fault» bilan to‘xtadi), `zaxira` ning o‘z massivi esa oqib ketadi. Shuning uchun loyihada reestrlar faqat nusxa konstruktori bilan nusxalanadi.

Ikkinchisi: getterlarni `const` havola orqali olingan obyektda chaqirib bo‘lmaydi. `void chiqar(const Ishtirokchi& x)` ichida `x.ismi()` 7-bobning 6-misolidagi xatoni beradi. Shu sababli `yaxshiroqmi(Ishtirokchi& b)` parametri hali ham oddiy havola, ya’ni boshqa ishtirokchini o‘zgartirishga ochiq.

Uchinchisi kamroq xavfli, lekin noqulay: ishtirokchilarni `a == b`, `a &lt; b` bilan solishtirish va `std::cout &lt;&lt; a` bilan chiqarish mumkin emas. Jami nechta ishtirokchi obyekti yaratilganini sanaydigan, bitta obyektga emas, butun sinfga tegishli hisoblagich yo‘q.

| Muammo                                                      | Qaysi mavzuda hal bo‘ladi                         |
| ----------------------------------------------------------- | ------------------------------------------------- |
| `zaxira = r;` — o‘zlashtirishda sayoz nusxa                 | 4-dars: operatorlarni qayta yuklash (`operator=`) |
| Getterlarni `const&` orqali chaqirib bo‘lmaydi              | 4-dars: `const` a’zo funksiyalar                  |
| `==`, `&lt;`, `&lt;&lt;` operatorlari                       | 4-dars: operatorlarni qayta yuklash, `friend`     |
| Sinf darajasidagi hisoblagich va o‘zgarmaslar (`MASALALAR`) | 4-dars: `static` a’zolar                          |
| Ko‘rsatkichlar massivini qo‘lda kengaytirish                | 10-dars: `std::vector`                            |

### 8.7. Mustaqil kompleks topshiriqlar

**1-topshiriq.** 2-dars 6.7-bo‘limidagi menyuni yangi reestr uchun yozing: 1 — qo‘shish, 2 — ball, 3 — jarima, 4 — chetlatish, 5 — reyting, 6 — joriy holatning nusxasini saqlash, 7 — saqlangan nusxa reytingini ko‘rsatish, 0 — chiqish. Nusxa faqat bitta saqlansin: yangi nusxa saqlanganda eskisi to‘g‘ri yo‘q qilinsin (o‘zlashtirishsiz — `Reestr*` va `new`/`delete` bilan; bu ko‘rsatkichni ham RAII qoidasiga ko‘ra kim egalik qilishini aniq yozing).

**2-topshiriq.** `Reestr::ochirish(int id)` funksiyasini yozing: ishtirokchi obyekti qaytarilsin, massivdagi teshik oxirgi element bilan to‘ldirilsin. So‘ng `topish(id)` orqali olingan ko‘rsatkich o‘chirishdan keyin ishlatilsa nima bo‘lishini tushuntiring: bu ko‘rsatkich endi nimani ko‘rsatadi va 5-bobdagi qaysi xato turiga to‘g‘ri keladi?

**3-topshiriq.** `Ishtirokchi` ga tug‘ilgan sana maydonini qo‘shing — 3-bobdagi, noto‘g‘ri sanada `throw` qiladigan `Sana` sinfidan foydalaning. `Ishtirokchi` konstruktori sanani initsializatsiya ro‘yxatida qursin va yosh 14..18 oralig‘ida ekanini tekshirsin. `Reestr::qoshish` imzosi qanday o‘zgaradi?

**4-topshiriq.** Har bir `Ishtirokchi` obyekti yaratilganda va yo‘q bo‘lganda global hisoblagichlarni oshiring. Dastur oxirida «yaratildi» va «yo‘q qilindi» sonlari tengligini tekshiring. Chuqur nusxa va `qoshish` dagi rad etilgan urinish hisoblagichlarga qanday ta’sir qiladi?

**5-topshiriq.** `Reestr` nusxa konstruktorida `new Ishtirokchi(*asl.royxat[i])` o‘rniga `royxat[i] = asl.royxat[i];` deb yozing (sayoz nusxa). Dastur natijasida nima o‘zgaradi va u qanday tugaydi? Natijani 8.2-bo‘limdagi rasm yordamida chizib tushuntiring.

**6-topshiriq.** Reestrga musobaqa jurnalini qo‘shing: har bir amal («101 ga 3-masaladan 60 ball») matn sifatida saqlansin. Jurnal uchun alohida RAII sinfi yozing (dinamik massivda satrlar, kengayadi, chuqur nusxalanadi). `Reestr` o‘zi bu xotira bilan shug‘ullanmasin — u faqat jurnal sinfini maydon sifatida ishlatsin. `Reestr` ning destruktori va nusxa konstruktorida nima o‘zgarishi kerak?

### 8.8. Yakuniy nazorat savollari

1. 2-dars loyihasidagi `royxatda` maydoni nima uchun endi kerak emas? Uning vazifasini qaysi vosita o‘z zimmasiga oldi?
2. `Reestr` invariantlarini sanang. Ularning har birini qaysi funksiyalar o‘rnatadi va saqlaydi?
3. Reestr ko‘rsatkichlar massivini kengaytirganda `topish()` orqali olingan `Ishtirokchi*` ko‘rsatkichlari nima uchun to‘g‘ri qoladi? Agar reestr `Ishtirokchi` obyektlarining o‘zini dinamik massivda saqlaganida nima bo‘lardi?
4. `Ishtirokchi` uchun nusxa konstruktori va destruktor nima uchun yozilmadi, `Reestr` uchun esa nima uchun yozildi?
5. Dastur oxirida destruktorlar qaysi tartibda va nechta obyekt uchun chaqirildi? Natijadagi satrlar bilan tushuntiring.
6. `zaxira = r;` nima uchun hozircha xavfli? 5-bobdagi qaysi misol aynan shu holatni ko‘rsatadi va to‘g‘ri yechim qaysi darsda o‘rganiladi?

### Bob bo‘yicha xulosa

Loyiha olimpiada reestrini obyekt umrining barcha bosqichlarini boshqaradigan qilib qayta qurdi. `Ishtirokchi` endi faqat konstruktor orqali, to‘g‘ri id va ism bilan paydo bo‘ladi: argumentsiz yaratish kompilyatsiya xatosi, noto‘g‘ri qiymatlar esa `throw` bilan rad etiladi, shuning uchun ichki «ro‘yxatga olinganmi?» tekshiruvlari yo‘qoldi. `Reestr` ishtirokchilarni ko‘rsatkichlar dinamik massivida saqlaydi, kerak bo‘lganda kengayadi, destruktorida barcha xotirani qaytaradi va chuqur nusxa konstruktori orqali mustaqil nusxasini bera oladi; `main` da birorta ham `delete` yo‘q. Resursni boshqarish faqat bitta sinfda to‘plandi, `Ishtirokchi` esa kompilyator yaratgan nusxa konstruktori va destruktori bilan to‘g‘ri ishlaydi. Qolgan vazifalar — o‘zlashtirish amali, `const` a’zo funksiyalar, standart operatorlar va sinf darajasidagi a’zolar — keyingi mavzuda hal qilinadi.
