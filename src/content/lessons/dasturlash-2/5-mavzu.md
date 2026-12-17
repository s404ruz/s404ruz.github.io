---
title: "Merosxo‘rlik tushunchasi"
subtitle: "Bazaviy va hosila sinflar, protected, qayta aniqlash (override)"
course: "dasturlash-2"
kind: "mavzu"
number: 5
slug: "5-mavzu"
notionId: "305bf1d8-d31f-8042-b006-d2f34df49dcf"
updated: "2026-12-16T12:36:00.000Z"
---

### Mundarija

1. Nima uchun merosxo‘rlik kerak. Ikki sinfdagi takroriy kod, umumiy qismni bazaviy sinfga ajratish, hosila obyekt ichida nima bor, talaba shaxs kutilgan joyga sig‘adi, teskarisi va kesib olish, bazaviy sinfga nima tushadi.
2. `protected` va meros qilingan a’zolarga murojaat. Maydon bor, lekin ko‘rinmaydi, `protected` ning vazifasi va narxi, `private` maydon va `protected` funksiya, `protected` ning chegarasi.
3. Merosxo‘rlik turlari. Murojaat darajasining o‘zgarishi, `public`, `private` va `protected` meros, meros turini unutish, ierarxiya shakllari va bir nechta sinfdan meros.
4. Konstruktor va destruktorlarning chaqirilish tartibi. Qurilish va buzilish tartibi, bazaviy konstruktorni chaqirish, ko‘p darajali zanjir, hosila sinfda nusxalash tuzog‘i, konstruktorlarni meros qilish.
5. Hosila sinfda funksiyani qayta aniqlash. Bazaviy versiyani chaqirib kengaytirish, cheksiz rekursiya, nomni yashirish va `using`, uch xil tushuncha, bazaviy havola orqali chaqiruv.
6. Merosxo‘rlikni qachon qo‘llash va qachon qo‘llamaslik. «Is-a» sinovining ikki yarmi, kompozitsiya, kvadrat va to‘rtburchak, stek va ro‘yxat, qaror qabul qilish tartibi.
7. Kompleks loyiha: bank hisoblari. Jamg‘arma va kredit hisoblari, himoyalangan balans, mijoz va uning hisoblari, loyihadagi teshik va keyingi mavzuga ko‘prik.

## 1-bob. Nima uchun merosxo‘rlik kerak

### Bobning maqsadi

Universitet tizimida talabalar ham, o‘qituvchilar ham bor. Ikkalasida id, ism va telefon bor, ikkalasini ham bir xil chop etamiz. Shu qismni ikki sinfda alohida yozish kerakmi? Bu bobda takrorlangan kodning narxini ko‘ramiz va umumiy qismni bitta sinfga ajratib, qolgan sinflarni undan «meros qilib» yaratamiz. Hosila obyekt ichida nima borligi, hosila obyektni bazaviy sinf kutgan joyga berish mumkinligi va teskarisi nima uchun mumkin emasligi ko‘rib chiqiladi.

Bobdan keyin ikki sinfga qarab, ularning umumiy qismi nima, uni ajratish kerakmi va qaysi sinf qaysinisidan hosila bo‘lishi kerakligini ayta olishingiz kerak.

### 1.1. Ikki sinf, bir xil qatorlar

Quyidagi ikki sinfni 2–4-darslarda o‘rgangan vositalar bilan yozdik. Ularga diqqat bilan qarang.

**1-misol.** **`Talaba`** **va** **`Oqituvchi`** **alohida-alohida**

```cpp
#include <iostream>
#include <string>

class Talaba {
public:
    Talaba(int id, const std::string& ism, int kurs)
        : id_(id), ism_(ism), kurs_(kurs) {}

    int id() const { return id_; }
    std::string ism() const { return ism_; }
    int kurs() const { return kurs_; }

    void chiqar() const {
        std::cout << "[" << id_ << "] " << ism_ << ", " << kurs_ << "-kurs\n";
    }

private:
    int id_;
    std::string ism_;
    int kurs_;
};

class Oqituvchi {
public:
    Oqituvchi(int id, const std::string& ism, const std::string& kafedra)
        : id_(id), ism_(ism), kafedra_(kafedra) {}

    int id() const { return id_; }
    std::string ism() const { return ism_; }
    std::string kafedra() const { return kafedra_; }

    void chiqar() const {
        std::cout << "[" << id_ << "] " << ism_ << ", " << kafedra_ << " kafedrasi\n";
    }

private:
    int id_;
    std::string ism_;
    std::string kafedra_;
};

int main() {
    Talaba t(101, "Madina Karimova", 2);
    Oqituvchi o(7, "Rustam Aliyev", "Dasturiy injiniring");
    t.chiqar();
    o.chiqar();
    return 0;
}
```

Natija:

```text
[101] Madina Karimova, 2-kurs
[7] Rustam Aliyev, Dasturiy injiniring kafedrasi
```

Dastur to‘g‘ri ishlaydi. Endi ikki sinfda bir xil bo‘lgan qatorlarni sanang: `id_` va `ism_` maydonlari, ularning getterlari, konstruktordagi ikki initsializator va chop etishning boshlanishi. Har sinfda o‘nga yaqin qator, ya’ni sinfning yarmi takrorlangan.

Takrorlangan kodning narxi uni yozayotganda emas, keyinroq to‘lanadi. Ertaga dekanat «har bir shaxsga telefon raqami qo‘shilsin» deydi. Siz `Talaba` ga qo‘shasiz, `Oqituvchi` ni unutasiz. Indinga xodimlar uchun uchinchi sinf kerak bo‘ladi va siz yana o‘sha qatorlarni nusxalaysiz. Bir yildan keyin uchala sinfda id uch xil tekshiriladi. 

Muammo faqat qatorlar sonida emas. Kodda «talaba ham, o‘qituvchi ham shaxs» degan haqiqat hech qayerda yozilmagan. Bu bilim faqat dasturchining boshida. Kompilyator uchun `Talaba` va `Oqituvchi` bir-biriga hech qanday aloqasi yo‘q ikki tur.

### 1.2. Umumiy qismni ajratamiz

Umumiy qismni alohida `Shaxs` sinfiga yig‘amiz. `Talaba` esa «`Shaxs` ning hammasi va yana kurs» bo‘ladi. C++ da buni sinf nomidan keyin ikki nuqta bilan yozamiz:

**2-misol.** **`Shaxs`** **dan hosila** **`Talaba`** **va** **`Oqituvchi`**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    void tanishtir(int id, const std::string& ism) {
        id_ = id;
        ism_ = ism;
    }
    int id() const { return id_; }
    std::string ism() const { return ism_; }

private:
    int id_ = 0;
    std::string ism_;
};

class Talaba : public Shaxs {
public:
    void kursniBelgila(int kurs) { kurs_ = kurs; }
    int kurs() const { return kurs_; }

private:
    int kurs_ = 1;
};

class Oqituvchi : public Shaxs {
public:
    void kafedraniBelgila(const std::string& k) { kafedra_ = k; }
    std::string kafedra() const { return kafedra_; }

private:
    std::string kafedra_;
};

int main() {
    Talaba t;
    t.tanishtir(101, "Madina Karimova");   // Shaxs dan kelgan funksiya
    t.kursniBelgila(2);                    // Talaba ning o‘z funksiyasi

    Oqituvchi o;
    o.tanishtir(7, "Rustam Aliyev");
    o.kafedraniBelgila("Dasturiy injiniring");

    std::cout << t.id() << " " << t.ism() << ", " << t.kurs() << "-kurs\n";
    std::cout << o.id() << " " << o.ism() << ", " << o.kafedra() << "\n";
    return 0;
}
```

Natija:

```text
101 Madina Karimova, 2-kurs
7 Rustam Aliyev, Dasturiy injiniring
```

`class Talaba : public Shaxs` yozuvi «`Talaba` — bu `Shaxs`, qo‘shimcha ravishda kursi bor» degani. `Shaxs` bu yerda bazaviy sinf (inglizcha base class, ba’zi kitoblarda «ota sinf» yoki «asosiy sinf»), `Talaba` va `Oqituvchi` hosila sinflar (derived class, «bola sinf»). Bir sinfni boshqa sinf asosida shu tarzda yaratish merosxo‘rlik (inheritance) deyiladi.

`Talaba` sinfida `id()` ham, `ism()` ham, `tanishtir()` ham yozilmagan, lekin `t.id()` ishlaydi. Bu funksiyalar `Shaxs` dan meros bo‘lib o‘tgan. Endi telefon raqami kerak bo‘lsa, uni bir joyga, `Shaxs` ga qo‘shamiz va u ikkala hosila sinfda birdaniga paydo bo‘ladi.

Ikki nuqtadan keyingi `public` so‘zi meros turi. Hozircha har doim `public` yozamiz; boshqa turlar va bu so‘zni unutsangiz nima bo‘lishi 3-bobda ko‘riladi.

Bu misolda konstruktor o‘rniga `tanishtir()` funksiyasi ishlatilganini sezgandirsiz. 3-darsdan bilamizki, bu yaxshi uslub emas: obyekt bir lahza ismsiz yashaydi. Hosila sinfda bazaviy sinf konstruktorini qanday chaqirish 4-bobning mavzusi. Undan oldin merosxo‘rlikning o‘zini tushunib olaylik, shuning uchun hozircha soddaroq yo‘l tanladik.

### 1.3. Hosila obyekt ichida nima bor

`Talaba t;` yozilganda xotirada nima paydo bo‘ladi? Bitta yaxlit obyekt, uning ichida esa to‘liq `Shaxs` qismi va `Talaba` ning o‘z maydonlari:

```text
 Talaba t
┌──────────────────────────────┐
│  Shaxs qismi                 │
│  ┌────────────────────────┐  │
│  │ id_   = 101            │  │
│  │ ism_  = "Madina ..."   │  │
│  └────────────────────────┘  │
│  kurs_ = 2                   │
└──────────────────────────────┘
```

Xotira nuqtai nazaridan bu 1-darsdagi ichma-ich strukturaga juda o‘xshaydi: `Talaba` obyekti ichida `Shaxs` obyekti yotadi, odatda eng boshida. Uni bazaviy qism (base subobject) deyiladi. Alohida `Shaxs` obyekti yaratilmaydi, ko‘rsatkich ham saqlanmaydi: hammasi bitta obyekt, bitta joyda. Shuning uchun `t.id()` chaqiruvi oddiy a’zo funksiya chaqiruvidek tez: kompilyator `id_` obyekt boshidan qancha uzoqda ekanini kompilyatsiya paytida biladi.

Funksiyalar esa obyekt ichida saqlanmaydi (2-dars, 2-bob). `Shaxs::id()` xotirada bitta nusxada turadi va uni `Shaxs` obyekti ham, `Talaba` obyekti ham chaqiradi. Unga `this` sifatida `Talaba` obyektining ichidagi `Shaxs` qismining manzili beriladi.

### 1.4. Talaba shaxs kutilgan joyga sig‘adi

Merosxo‘rlik faqat qatorlarni tejash emas. Kompilyator endi «talaba — bu shaxs» ekanini biladi va bundan foydalanadi. Faqat `Shaxs` ni biladigan funksiya yozamiz:

**3-misol.** **`const Shaxs&`** **parametrga talaba va o‘qituvchini berish**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    void tanishtir(int id, const std::string& ism) { id_ = id; ism_ = ism; }
    int id() const { return id_; }
    std::string ism() const { return ism_; }

private:
    int id_ = 0;
    std::string ism_;
};

class Talaba : public Shaxs {
public:
    int kurs = 1;
};

class Oqituvchi : public Shaxs {
public:
    std::string kafedra;
};

void ruxsatnomaChiqar(const Shaxs& s) {
    std::cout << "Ruxsatnoma #" << s.id() << ": " << s.ism() << "\n";
}

int main() {
    Talaba t;
    t.tanishtir(101, "Madina Karimova");
    Oqituvchi o;
    o.tanishtir(7, "Rustam Aliyev");

    ruxsatnomaChiqar(t);
    ruxsatnomaChiqar(o);

    Shaxs* p = &t;                 // ko‘rsatkich ham bo‘ladi
    std::cout << "p orqali: " << p->ism() << "\n";
    return 0;
}
```

Natija:

```text
Ruxsatnoma #101: Madina Karimova
Ruxsatnoma #7: Rustam Aliyev
p orqali: Madina Karimova
```

`ruxsatnomaChiqar` talaba va o‘qituvchi haqida hech narsa bilmaydi. Unga talaba berilganda kompilyator `s` havolasini talaba ichidagi `Shaxs` qismiga bog‘laydi (1.3 dagi chizmani eslang). Funksiya faqat shu qismni ko‘radi va unga boshqa hech narsa kerak emas. Ertaga `Xodim` sinfi qo‘shilsa, `ruxsatnomaChiqar` ga birorta harf qo‘shmasdan u xodimlar uchun ham ishlaydi.

Hosila obyektni bazaviy sinf havolasi yoki ko‘rsatkichiga bog‘lash yuqoriga o‘girish (upcasting) deyiladi va u avtomatik bajariladi. 6-darsda ko‘rasizki, polimorfizm aynan shu imkoniyat ustiga quriladi.

### 1.5. Teskarisi ishlamaydi

Har bir talaba — shaxs. Lekin har bir shaxs talaba emas. Kompilyator ham shunday fikrlaydi:

**4-misol. Shaxsni talaba kutilgan joyga berish**

```cpp
#include <string>

class Shaxs {
public:
    std::string ism;
};

class Talaba : public Shaxs {
public:
    int kurs = 1;
};

void kursniOshir(Talaba& t) {
    t.kurs++;
}

int main() {
    Shaxs s;
    s.ism = "Rustam Aliyev";
    kursniOshir(s);
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:20:17: error: invalid initialization of reference of type ‘Talaba&’ from expression of type ‘Shaxs’
```

Sababini xotiradan ko‘rish oson. `Shaxs s` obyektida `kurs` maydoni uchun joy umuman yo‘q. Agar kompilyator ruxsat bersa, `t.kurs++` obyektdan tashqaridagi, boshqa birovga tegishli xotirani o‘zgartirgan bo‘lardi. Shuning uchun bazaviydan hosilaga o‘tish avtomatik emas. Bu yo‘nalish (downcasting) kerak bo‘ladigan kamdan-kam holatlar 6-darsda ko‘riladi.

Yana bir tuzoq bor. Talabani havola orqali emas, qiymat bo‘yicha `Shaxs` ga nusxalasangiz, faqat `Shaxs` qismi nusxalanadi, kurs yo‘qoladi:

```cpp
Talaba t;
Shaxs s = t;   // kompilyatsiya bo‘ladi, lekin s — oddiy shaxs, kursi yo‘q
```

Buni obyektni «kesib olish» (slicing) deyiladi. Hozircha qoidani eslab qoling: hosila obyektni bazaviy tur kutgan funksiyaga berganda parametrni `const Shaxs&` yoki `Shaxs&` qiling, `Shaxs` emas. Bu qoida 6-darsda yanada muhim bo‘ladi.

### 1.6. Bazaviy sinf o‘z hosilalarini bilmaydi

Uchinchi turdagi shaxs kerak bo‘ldi: xodim, uning lavozimi bor. `Shaxs` ga nima qo‘shish kerak?

**5-misol. Yangi hosila sinf qo‘shish**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    void tanishtir(int id, const std::string& ism) { id_ = id; ism_ = ism; }
    int id() const { return id_; }
    std::string ism() const { return ism_; }

private:
    int id_ = 0;
    std::string ism_;
};

class Talaba : public Shaxs {
public:
    int kurs = 1;
};

class Xodim : public Shaxs {       // yangi sinf, Shaxs o‘zgarmadi
public:
    std::string lavozim;
};

void ruxsatnomaChiqar(const Shaxs& s) {
    std::cout << "Ruxsatnoma #" << s.id() << ": " << s.ism() << "\n";
}

int main() {
    Xodim x;
    x.tanishtir(530, "Dilshod Usmonov");
    x.lavozim = "laborant";
    ruxsatnomaChiqar(x);
    std::cout << x.ism() << " — " << x.lavozim << "\n";
    return 0;
}
```

Natija:

```text
Ruxsatnoma #530: Dilshod Usmonov
Dilshod Usmonov — laborant
```

Hech narsa. `Shaxs` o‘zidan kimlar hosila olayotganini bilmaydi va bilishi shart ham emas. Merosxo‘rlikda bog‘liqlik faqat bir tomonga yo‘nalgan: hosila sinf bazaviyni biladi va unga tayanadi, bazaviy esa hosilalardan mustaqil. Bu juda qulay: `Shaxs` yozib, tekshirib bo‘lingan sinf, uni hosila qo‘shish uchun ochib o‘zgartirish kerak emas.

Sinflar orasidagi bunday bog‘liqlikni ierarxiya deyiladi va odatda daraxt ko‘rinishida chiziladi. Strelka hosiladan bazaviyga qaraydi, ya’ni «kim kimga tayanadi» yo‘nalishida:

```text
              Shaxs
            ↗   ↑   ↖
     Talaba  Oqituvchi  Xodim
```

Bir hosila sinf o‘z navbatida boshqa sinfga bazaviy bo‘lishi ham mumkin: magistrant — bu talaba, unda ilmiy rahbar bor. `class Magistrant : public Talaba` yozsak, magistrantda `Shaxs` ning ham, `Talaba` ning ham hamma narsasi bo‘ladi. Bunday zanjirlar 3 va 4-boblarda uchraydi.

### 1.7. Loyihalash qarori: bazaviy sinfga nima tushadi

Umumiy qismni ajratish qaroridagi eng ko‘p uchraydigan xato — bazaviy sinfga «ko‘pchilikka kerak» bo‘lgan narsani qo‘yish. Masalan, universitetdagi shaxslarning ko‘pchiligi talaba, shuning uchun `kurs_` ni ham `Shaxs` ga qo‘yaylik, o‘qituvchida u shunchaki 0 bo‘lib turadi, deb o‘ylash. Natijada `o.kurs()` kompilyatsiya bo‘ladi va 0 qaytaradi, lekin bu ma’nosiz: o‘qituvchining kursi yo‘q, «0-kurs» ham emas. Bu kod endi yolg‘on gapiradi.

Qoida oddiy: bazaviy sinfga faqat barcha hosilalar uchun bir xil ma’noda to‘g‘ri bo‘lgan narsa tushadi. Har bir shaxsning id va ismi bor — bazaviyga. Kurs faqat talabada — talabaga. Shubha bo‘lsa, maydonni hosilada qoldiring: keyinchalik uni bazaviyga ko‘chirish oson, bazaviydan olib tashlash esa barcha hosilalarni buzadi.

Ikkinchi savol: umumiy qism umuman bormi? Ikki sinfda bir xil nomli maydon borligi hali «is-a» munosabati degani emas. `Talaba` da ham, `Kitob` da ham `nom_` bo‘lishi mumkin, lekin kitob talaba emas va ikkalasi ham bir xil narsa emas. Merosxo‘rlikni qachon qo‘llamaslik 6-bobda batafsil ko‘riladi.

### Bob bo‘yicha xulosa

Bir nechta sinfda takrorlangan maydon va funksiyalar keyinchalik ularni sinxron saqlash muammosini keltirib chiqaradi. Merosxo‘rlik umumiy qismni bitta bazaviy sinfga ajratadi: `class Talaba : public Shaxs` yozuvida `Talaba` hosila sinf bo‘lib, `Shaxs` ning barcha a’zolariga ega bo‘ladi va o‘zinikini qo‘shadi. Hosila obyekt xotirada bitta yaxlit obyekt bo‘lib, uning ichida to‘liq bazaviy qism yotadi. Shuning uchun hosila obyektni bazaviy sinf havolasi yoki ko‘rsatkichiga avtomatik bog‘lash mumkin, teskarisi esa mumkin emas. Qiymat bo‘yicha nusxalashda hosila qism kesib tashlanadi. Bazaviy sinf o‘z hosilalarini bilmaydi, yangi hosila qo‘shish uchun uni o‘zgartirish shart emas. Bazaviy sinfga faqat barcha hosilalar uchun bir xil ma’noda to‘g‘ri bo‘lgan narsa tushadi.

### Nazorat savollari

1. 1-misoldagi ikki sinfda qaysi qatorlar takrorlangan? Takrorlanish qanday aniq xatolarga olib kelishi mumkin?
2. `class Talaba : public Shaxs` yozuvidagi har bir so‘zning ma’nosini tushuntiring. Qaysi sinf bazaviy, qaysi hosila?
3. `Talaba` obyekti xotirada qanday tuzilgan? Unda nechta obyekt bor: bitta yoki ikkita?
4. Nima uchun `const Shaxs&` parametrga talabani berish mumkin, `Talaba&` parametrga shaxsni berish esa mumkin emas?
5. `Shaxs s = t;` qatorida nima yo‘qoladi va nima uchun? Bu xatoning oldini qanday olish mumkin?
6. `Shaxs` ga `kurs_` maydonini qo‘yish nima uchun noto‘g‘ri qaror? Bazaviy sinfga nima tushishi kerakligini qanday aniqlaysiz?

### Amaliy topshiriqlar

1. (Oson) 2-misoldagi `Shaxs` ga telefon raqami maydoni, uning getteri va setterini qo‘shing. `Talaba` va `Oqituvchi` ga hech narsa qo‘shmasdan ikkalasida telefon ishlashini tekshiring.
2. (Oson) 3-misolga `Magistrant : public Talaba` sinfini qo‘shing (ilmiy rahbar ismi). Magistrantni `ruxsatnomaChiqar` ga bering. Nima uchun ishladi? Magistrant obyektining xotiradagi chizmasini 1.3 dagidek chizing.
3. (O‘rta) `Transport` bazaviy sinfini yozing (davlat raqami, ishlab chiqarilgan yili, `yoshi(int joriyYil)`). Undan `Avtobus` (o‘rinlar soni) va `YukMashinasi` (yuk ko‘tarish, tonna) hosila sinflarini yarating. `void texKorik(const Transport& t)` funksiyasi 10 yoshdan katta transportga «texnik ko‘rik kerak» deb chiqarsin.
4. (O‘rta) 4-misolda `kursniOshir` ga `Shaxs` ni berib ko‘rdik. Endi teskarisini qiling: `Talaba` ni qiymat bo‘yicha `Shaxs` parametrli funksiyaga bering va funksiya ichida ism va (bo‘lsa) kursni chiqarishga urining. Kesib olish qayerda sodir bo‘ldi? Parametrni `const Shaxs&` qilganda nima o‘zgaradi?
5. (Injenerlik) Kutubxona tizimida `Kitob` (muallif, sahifalar soni, ISBN), `Jurnal` (son raqami, oyi, ISSN) va `Dissertatsiya` (muallif, ilmiy rahbar, himoya yili) bor. Uchalasida nom va javon raqami ham bor. Qaysi maydonlar bazaviy sinfga tushadi? «Muallif» ni bazaviyga qo‘yish kerakmi? Ierarxiyani chizing, qaroringizni 1.7 dagi qoida asosida yozma asoslang va kodda amalga oshiring.
6. (Injenerlik) Hamkoringiz `Talaba` va `Avtomobil` sinflarida ikkalasida ham `nom_` va `raqam_` borligini ko‘rib, ularni `NomliNarsa` bazaviy sinfiga ajratishni taklif qildi. Bu taklifga qarshi kamida ikki dalil keltiring. Qaysi holatda bunday umumiy bazaviy sinf baribir o‘rinli bo‘lishi mumkin?

## 2-bob. `protected` va meros qilingan a’zolarga murojaat

### Bobning maqsadi

1-bobda hosila sinflar bazaviy sinfning faqat ochiq funksiyalarini chaqirdi. Lekin `Talaba` o‘zining chop etish funksiyasida `ism_` ni to‘g‘ridan-to‘g‘ri ishlatmoqchi bo‘lsa-chi? Maydon talaba obyektining ichida turibdi-ku. Bu bobda `private` a’zolar merosda nima bo‘lishini, 2-darsda faqat nomi aytilgan `protected` ning haqiqiy vazifasini va uning narxini ko‘ramiz.

Bobdan keyin bazaviy sinfning har bir a’zosiga qarab, u `public`, `protected` yoki `private` bo‘lishi kerakligini asoslab ayta olishingiz kerak.

### 2.1. Maydon bor, lekin ko‘rinmaydi

Talabaning ma’lumotini bitta qatorda chiqaradigan funksiya yozamiz va undagi ismni bazaviy sinf maydonidan olamiz:

**1-misol. Hosila sinfdan bazaviy sinfning** **`private`** **maydoniga murojaat**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    void tanishtir(const std::string& ism) { ism_ = ism; }
    std::string ism() const { return ism_; }

private:
    std::string ism_;
};

class Talaba : public Shaxs {
public:
    void chiqar() const {
        std::cout << ism_ << ", " << kurs_ << "-kurs\n";
    }

private:
    int kurs_ = 1;
};

int main() {
    Talaba t;
    t.tanishtir("Madina Karimova");
    t.chiqar();
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:16:22: error: ‘std::string Shaxs::ism_’ is private within this context
```

Talabalar buni ko‘rganda odatda «demak, `private` maydonlar meros bo‘lmas ekan» degan xulosaga keladi. Bu noto‘g‘ri. Maydon meros bo‘lgan: u har bir `Talaba` obyektining ichida, bazaviy qismda turibdi (1-bob, 1.3), `t.tanishtir()` unga ism yozadi, `t.ism()` uni o‘qiydi. Faqat `Talaba` ning a’zo funksiyalariga unga nomi bilan murojaat qilish taqiqlangan.

Xabarning matni ham shuni aytadi: «`Shaxs::ism_` bu kontekstda `private`». `private` «faqat shu sinfning a’zo funksiyalari uchun» degani va hosila sinf bu qoidadan istisno emas. Hosila sinf ham bazaviy sinfga nisbatan tashqi kod.

Eng sodda yechim ochiq getterdan foydalanish:

```cpp
void chiqar() const {
    std::cout << ism() << ", " << kurs_ << "-kurs\n";   // Shaxs::ism()
}
```

Ko‘p hollarda shu yetarli va bundan yaxshisi kerak emas. Agar bazaviy sinf kerakli narsani ochiq funksiya orqali bersa, hosila sinf ham uni xuddi boshqa kod kabi ishlatadi.

### 2.2. `protected`: oila uchun ochiq eshik

2-darsning 4-bobida `Xodim` sinfidagi `maosh` maydoni misolida `protected` ni ko‘rgan edik va «hosila sinflarga ochiq» degan edik. Endi shu gapni kodda tekshiramiz. Ba’zi ma’lumotni tashqi kodga ochish kerak emas, lekin hosila sinflarga kerak:

**2-misol.** **`protected`** **maydon hosila sinfda**

```cpp
#include <iostream>
#include <string>

class Xodim {
public:
    Xodim(const std::string& ism, int maosh) : maosh_(maosh), ism_(ism) {}
    std::string ism() const { return ism_; }

protected:
    int maosh_;              // hosila sinflar ko‘radi, tashqi kod ko‘rmaydi

private:
    std::string ism_;
};

class Dasturchi : public Xodim {
public:
    Dasturchi(const std::string& ism, int maosh) : Xodim(ism, maosh) {}

    void loyihaBonusi(int foiz) {
        maosh_ += maosh_ * foiz / 100;      // protected maydonga murojaat
    }
    void hisobot() const {
        std::cout << ism() << ": " << maosh_ << " so‘m\n";
    }
};

int main() {
    Dasturchi d("Jasur", 12000000);
    d.hisobot();
    d.loyihaBonusi(10);
    d.hisobot();
    return 0;
}
```

Natija:

```text
Jasur: 12000000 so‘m
Jasur: 13200000 so‘m
```

Bu misolda `Dasturchi` konstruktorida yangi yozuv bor: `: Xodim(ism, maosh)`. U bazaviy sinf konstruktorini chaqiradi va 4-bobda batafsil ko‘riladi. Hozircha `maosh_` ga qarang. `Dasturchi` ning a’zo funksiyalari uni bemalol o‘qiydi va o‘zgartiradi. `main` esa yo‘q: `d.maosh_ = 0;` yozib ko‘ring, xabar 1-misoldagiga o‘xshaydi, faqat `private` o‘rniga `protected` deydi.

Uchala murojaat darajasini bitta jadvalda yig‘amiz:

| A’zo        | Sinfning o‘zi | Hosila sinf | Tashqi kod |
| ----------- | ------------- | ----------- | ---------- |
| `public`    | ha            | ha          | ha         |
| `protected` | ha            | ha          | yo‘q       |
| `private`   | ha            | yo‘q        | yo‘q       |

2-darsdagi kabi, bu tekshiruvlar faqat kompilyatsiya vaqtida bajariladi. Tayyor dasturda `protected` maydon oddiy maydondan hech narsa bilan farq qilmaydi: obyekt ichida xuddi shu joyda, xuddi shu o‘lchamda turadi.

### 2.3. `protected` maydonning narxi

2-misol qulay ko‘rindi. Endi kimdir boshqa hosila sinf yozadi. Firmada qoida bor: maosh eng kam ish haqidan kam bo‘lmasligi kerak. `Xodim` konstruktori buni tekshiradi. Lekin hosila sinf `maosh_` ga to‘g‘ridan-to‘g‘ri kira oladi:

**3-misol. Hosila sinf bazaviy sinf invariantini buzadi**

```cpp
#include <iostream>
#include <string>

class Xodim {
public:
    static constexpr int ENG_KAM_MAOSH = 1155000;

    Xodim(const std::string& ism, int maosh) : maosh_(maosh), ism_(ism) {
        if (maosh_ < ENG_KAM_MAOSH) {
            maosh_ = ENG_KAM_MAOSH;
        }
    }
    std::string ism() const { return ism_; }
    int maosh() const { return maosh_; }

protected:
    int maosh_;

private:
    std::string ism_;
};

class Stajyor : public Xodim {
public:
    Stajyor(const std::string& ism, int maosh) : Xodim(ism, maosh) {}

    void jarima(int summa) {
        maosh_ -= summa;          // hech qanday tekshiruv yo‘q
    }
};

int main() {
    Stajyor s("Aziz", 2000000);
    std::cout << s.ism() << ": " << s.maosh() << "\n";
    s.jarima(1500000);
    std::cout << s.ism() << ": " << s.maosh() << "\n";
    return 0;
}
```

Natija:

```text
Aziz: 2000000
Aziz: 500000
```

`Xodim` sinfining muallifi invariantni (2-dars, 4-bob) to‘g‘ri himoya qilgan edi: konstruktor maoshni tekshiradi, tashqi kod uni o‘zgartira olmaydi. Lekin `protected` maydon eshikni ochib qo‘ydi. Endi invariant to‘g‘ri ekanini tekshirish uchun `Xodim` ning o‘zini o‘qish yetarli emas, uning barcha hosila sinflarini ham o‘qish kerak. Ular esa boshqa fayllarda, boshqa dasturchilar tomonidan, bir necha yildan keyin yozilishi mumkin.

Boshqacha aytganda, `protected` maydon tashqi kod uchun yopiq, lekin hosila sinflar uchun `public` bilan bir xil. Hosila sinf yozish esa har kimning qo‘lidan keladi.

### 2.4. Maydon yopiq, funksiya himoyalangan

Hosilaga ma’lumotni o‘zgartirish imkonini beraylik, lekin qoidani o‘zimiz nazorat qilaylik. Maydonni `private` qoldiramiz, hosilalar uchun esa tekshiruvli `protected` funksiya beramiz:

**4-misol.** **`private`** **maydon va** **`protected`** **funksiya**

```cpp
#include <iostream>
#include <string>

class Xodim {
public:
    static constexpr int ENG_KAM_MAOSH = 1155000;

    Xodim(const std::string& ism, int maosh) : ism_(ism), maosh_(ENG_KAM_MAOSH) {
        maoshniOzgartir(maosh);
    }
    std::string ism() const { return ism_; }
    int maosh() const { return maosh_; }

protected:
    // hosila sinflar maoshni faqat shu funksiya orqali o‘zgartiradi
    bool maoshniOzgartir(int yangi) {
        if (yangi < ENG_KAM_MAOSH) {
            return false;
        }
        maosh_ = yangi;
        return true;
    }

private:
    std::string ism_;
    int maosh_;
};

class Stajyor : public Xodim {
public:
    Stajyor(const std::string& ism, int maosh) : Xodim(ism, maosh) {}

    void jarima(int summa) {
        if (!maoshniOzgartir(maosh() - summa)) {
            std::cout << "Jarima rad etildi: maosh eng kam miqdordan tushib ketadi\n";
        }
    }
};

int main() {
    Stajyor s("Aziz", 2000000);
    s.jarima(500000);
    std::cout << s.ism() << ": " << s.maosh() << "\n";
    s.jarima(1500000);
    std::cout << s.ism() << ": " << s.maosh() << "\n";
    return 0;
}
```

Natija:

```text
Aziz: 1500000
Jarima rad etildi: maosh eng kam miqdordan tushib ketadi
Aziz: 1500000
```

Endi qoida bitta joyda: `maoshniOzgartir` ichida. Hosila sinf qanchalik noto‘g‘ri yozilmasin, maoshni minimaldan pastga tushira olmaydi. Konstruktor ham shu funksiyadan foydalanadi, shuning uchun tekshiruv takrorlanmaydi.

`protected` funksiya — bu bazaviy sinfning ikkinchi interfeysi. Birinchisi (`public`) hamma uchun, ikkinchisi hosila sinflar uchun. Ikkalasini ham ochiq interfeys kabi o‘ylab loyihalash kerak: unga nima kiradi, qanday tekshiruvlar bor, nima qaytaradi.

### 2.5. `protected` ning chegarasi

`protected` «hosila sinf bazaviy sinfning himoyalangan a’zolarini ko‘radi» degani. Lekin qaysi obyektda? Quyidagi kodda `Dasturchi` boshqa xodimning maoshini ko‘rmoqchi:

**5-misol. Boshqa obyektning** **`protected`** **maydoniga murojaat**

```cpp
#include <string>

class Xodim {
public:
    explicit Xodim(int maosh) : maosh_(maosh) {}

protected:
    int maosh_;
};

class Dasturchi : public Xodim {
public:
    explicit Dasturchi(int maosh) : Xodim(maosh) {}

    bool mendanKopOladimi(const Xodim& boshqa) const {
        return boshqa.maosh_ > maosh_;
    }
};

int main() {
    Dasturchi d(12000000);
    Xodim x(15000000);
    return d.mendanKopOladimi(x) ? 0 : 1;
}
```

Kompilyator xabari:

```text
main.cpp:16:23: error: ‘int Xodim::maosh_’ is protected within this context
```

`maosh_` (ya’ni `this-&gt;maosh_`) ishlaydi, `boshqa.maosh_` esa yo‘q. Qoida: hosila sinf `protected` a’zoga faqat o‘z turidagi obyekt orqali murojaat qila oladi, ya’ni o‘zi yoki boshqa `Dasturchi` orqali. Ixtiyoriy `Xodim` orqali — yo‘q.

Nima uchun shunday? Agar bunga ruxsat berilganda, istalgan odam `class Josus : public Xodim {}` yozib, uning ichidan har qanday xodimning himoyalangan ma’lumotini o‘qiy olardi. `protected` «mening oilam a’zolari o‘z ichki qismini ko‘radi» degani, «oila a’zolari bir-birining cho‘ntagini ko‘radi» degani emas. Bu holatda to‘g‘ri yechim `Xodim` ga ochiq `maosh()` getteri qo‘shish.

### 2.6. Loyihalash qarori: maydonlar odatda `private`

Bobning amaliy xulosasi bitta qoidaga sig‘adi: bazaviy sinfdagi maydonlar `private` bo‘ladi, hosila sinflarga kerak bo‘lgan imkoniyatlar `protected` funksiyalar orqali beriladi. `protected` maydon faqat invarianti yo‘q, har qanday qiymati to‘g‘ri bo‘lgan ma’lumot uchun qabul qilinadi.

Talabalarning ko‘pchiligi buning teskarisini qiladi: «keyin meros olinadi» degan sinfdagi hamma maydonlarni oldindan `protected` qilib qo‘yadi. Bu 2-darsda `private` ni o‘rganmasdan oldingi holatga qaytish bilan barobar, faqat eshik endi hosila sinflar uchun ochiq. Haqiqiy loyihalarda ham men ko‘rgan eng chalkash xatolar ko‘pincha shu yerdan chiqadi: bazaviy sinf hech qachon tushmasligi kerak bo‘lgan holatga tushadi, sababini esa o‘nlab hosila sinflar orasidan qidirish kerak bo‘ladi.

Qaror qabul qilishda bitta savol yordam beradi: «agar hosila sinf bu maydonga ixtiyoriy qiymat yozsa, bazaviy sinf to‘g‘ri ishlashda davom etadimi?» Javob «yo‘q» bo‘lsa, maydon `private`.

### Bob bo‘yicha xulosa

Bazaviy sinfning `private` a’zolari meros bo‘ladi va hosila obyekt ichida joylashadi, lekin hosila sinfning a’zo funksiyalari ularga nomi bilan murojaat qila olmaydi: hosila sinf bazaviyga nisbatan tashqi kod. `protected` a’zo tashqi kod uchun yopiq, hosila sinflar uchun ochiq. Hosila sinf `protected` a’zoga faqat o‘z turidagi obyekt orqali murojaat qiladi. `protected` maydon bazaviy sinfning invariantini barcha hosila sinflarga ishonib topshiradi, shuning uchun maydonlar odatda `private` qoldiriladi, hosilalarga esa tekshiruvli `protected` funksiyalar beriladi. Murojaat darajalari faqat kompilyatsiya vaqtida tekshiriladi.

### Nazorat savollari

1. «`private` maydonlar meros bo‘lmaydi» degan gap nima uchun noto‘g‘ri? Bazaviy sinfning `private` maydoni hosila obyektning qayerida joylashadi?
2. `public`, `protected` va `private` a’zoga sinfning o‘zi, hosila sinf va tashqi kod murojaat qila oladimi? Jadvalni xotiradan to‘ldiring.
3. 3-misolda `Xodim` ning invarianti qanday buzildi? Buning uchun qaysi sinfning kodida xato bor, va bu xatoni topish nima uchun qiyin?
4. 4-misolda maoshni minimaldan pastga tushirish nima uchun endi mumkin emas? `maoshniOzgartir` nima uchun `public` emas?
5. 5-misolda `maosh_` ishlaydi, `boshqa.maosh_` esa yo‘q. Qoidani va uning sababini tushuntiring.
6. Qaysi turdagi maydonni `protected` qilish maqbul? Bitta misol keltiring va nima uchun bu maydonda invariant yo‘qligini ko‘rsating.

### Amaliy topshiriqlar

1. (Oson) 1-misoldagi xatoni ikki usulda tuzating: getter orqali va `ism_` ni `protected` qilib. Ikkala variantni ishlatib ko‘ring va qaysi biri yaxshiroq ekanini bir jumlada yozing.
2. (Oson) 2-misoldagi `main` ga `d.maosh_ = 0;` qatorini qo‘shing. Kompilyator xabarini 1-misoldagi xabar bilan solishtiring: nima farq qiladi?
3. (O‘rta) `Termometr` bazaviy sinfini yozing: harorat Selsiyda `private` maydonda, u −273.15 dan past bo‘lmasligi kerak. Hosila sinflar uchun `protected bool haroratniOrnat(double)` bering. `KochaTermometri` (shamol tezligi) va `XonaTermometri` (xona nomi) hosila sinflarini yarating. Hosila sinflardan birida −300 ni o‘rnatishga urinib, invariant saqlanishini ko‘rsating.
4. (O‘rta) 5-misolni ikki usulda tuzating: a) `Xodim` ga ochiq getter qo‘shib; b) parametr turini `const Dasturchi&` qilib. Ikkinchi usul nima uchun kompilyatsiya bo‘ladi? Endi bu funksiya qaysi xodimlar bilan solishtirishga yaraydi?
5. (Injenerlik) Kutubxona tizimida `Nashr` bazaviy sinfi bor: nomi, sahifalar soni, nusxalar soni, qo‘ldagi nusxalar soni. Har bir maydon uchun `public`/`protected`/`private` va kerak bo‘lsa `protected` funksiyalarni tanlang. Invariantlarni yozing (masalan, qo‘ldagi nusxalar soni 0 va jami nusxalar orasida). Har bir qarorni 2.6 dagi savol bilan asoslang va kodda amalga oshiring.
6. (Injenerlik) Jamoadoshingiz «keyinchalik kimdir meros olishi mumkin, qulay bo‘lsin» deb barcha maydonlarni `protected` qildi. Uni boshqacha yo‘lga ko‘ndiradigan qisqa izoh yozing (5–7 jumla): qanday xavf bor, uni qanday kod misoli bilan ko‘rsatasiz, qanday muqobil taklif qilasiz.

## 3-bob. Merosxo‘rlik turlari

### Bobning maqsadi

Shu paytgacha ikki nuqtadan keyin har doim `public` yozdik. Bu so‘z nima uchun kerak, uning o‘rniga yana nima yozish mumkin va umuman yozmasa nima bo‘ladi? Bu bobda `public`, `protected` va `private` merosni, ular bazaviy sinf a’zolarining murojaat darajasini qanday o‘zgartirishini va eng ko‘p uchraydigan xato — meros turini yozishni unutishni ko‘ramiz. Bob oxirida ierarxiyalarning shakllari, jumladan bir nechta sinfdan meros olish qisqacha ko‘rib chiqiladi.

Bobdan keyin har qanday `class B : ... A` yozuviga qarab, `A` ning qaysi a’zolari `B` orqali kimga ko‘rinishini ayta olishingiz kerak.

### 3.1. Ikki xil savol

2-bobda bitta savolga javob berdik: hosila sinf bazaviy sinfning qaysi a’zolarini ko‘radi? Javob meros turiga bog‘liq emas: `public` va `protected` a’zolarni ko‘radi, `private` ni ko‘rmaydi.

Meros turi boshqa savolga javob beradi: bazaviy sinfdan kelgan a’zolar hosila sinf orqali tashqi kodga qanday ko‘rinadi? Masalan, `Talaba t` bor. `t.ism()` deb yozish mumkinmi? `ism()` — `Shaxs` ning ochiq funksiyasi. Lekin `main` uni `Talaba` orqali chaqiryapti va bu `Talaba` qanday meros olganiga bog‘liq.

| Bazaviy sinfdagi a’zo | `public` meros            | `protected` meros         | `private` meros      |
| --------------------- | ------------------------- | ------------------------- | -------------------- |
| `public`              | `public` bo‘lib qoladi    | `protected` bo‘ladi       | `private` bo‘ladi    |
| `protected`           | `protected` bo‘lib qoladi | `protected` bo‘lib qoladi | `private` bo‘ladi    |
| `private`             | hosilada ko‘rinmaydi      | hosilada ko‘rinmaydi      | hosilada ko‘rinmaydi |

Jadvalni yodlash shart emas, qoidasi bitta: meros turi a’zolarning ochiqligini faqat kamaytiradi, hech qachon oshirmaydi. Har bir a’zo «o‘z darajasi» va «meros turi» dan qaysi biri yopiqroq bo‘lsa, o‘shani oladi.

### 3.2. `public` meros: interfeys saqlanadi

`public` merosda bazaviy sinfning ochiq interfeysi hosila sinfda ham ochiq qoladi. 1-bobdagi barcha misollar shunday edi: `t.ism()` ishladi, talabani `const Shaxs&` ga berish mumkin edi. Bu «`Talaba` — bu `Shaxs`» degan gapning kodda yozilishi: shaxs bajara oladigan hamma narsani talaba ham bajaradi va bu hamma uchun ko‘rinadi.

Amalda merosxo‘rlikning deyarli hammasi aynan shu tur. Real loyihalarda boshqa turlarni yilda bir-ikki marta ko‘rasiz. Shuning uchun quyidagi bo‘limlarni ular nima ekanini tanish, lekin o‘zingiz kamdan-kam yozish uchun o‘qing.

### 3.3. `private` meros: ichkarida ishlatish uchun

Stek yozmoqchimiz. Bizda tayyor, tekshirilgan `Royxat` sinfi bor: oxiriga qo‘shish, oxiridan olish, o‘rni bo‘yicha o‘qish va istalgan o‘ringa qo‘yish. Stekka faqat dastlabki ikkitasi kerak. Agar `public` meros olsak, stekdan foydalanuvchi o‘rtadagi elementni ham o‘zgartira oladi va bu endi stek emas. `private` meros boshqacha ishlaydi:

**1-misol.** **`private`** **meros**

```cpp
#include <iostream>

class Royxat {
public:
    bool oxirigaQosh(int x) {
        if (soni_ == SIGIM) return false;
        a_[soni_++] = x;
        return true;
    }
    int oxiridanOl() { return a_[--soni_]; }
    int ornida(int i) const { return a_[i]; }
    void ornigaQoy(int i, int x) { a_[i] = x; }
    int soni() const { return soni_; }

private:
    static constexpr int SIGIM = 100;
    int a_[SIGIM];
    int soni_ = 0;
};

class Stek : private Royxat {
public:
    bool qosh(int x) { return oxirigaQosh(x); }     // ichkarida bemalol
    int ol() { return oxiridanOl(); }
    bool bosh() const { return soni() == 0; }
};

int main() {
    Stek s;
    s.qosh(10);
    s.qosh(20);
    s.qosh(30);
    while (!s.bosh()) {
        std::cout << s.ol() << " ";
    }
    std::cout << "\n";
    return 0;
}
```

Natija:

```text
30 20 10
```

`Stek` ichida `Royxat` ning barcha ochiq funksiyalari ishlatildi. Endi `main` da ular bilan nima bo‘lganini tekshiramiz:

**2-misol.** **`private`** **merosdan keyin tashqi kod**

```cpp
class Royxat {
public:
    void ornigaQoy(int i, int x) { a_[i] = x; }
private:
    int a_[100] = {};
};

class Stek : private Royxat {
public:
    void qosh(int x) { ornigaQoy(0, x); }
};

void tozala(Royxat& r) {
    r.ornigaQoy(0, 0);
}

int main() {
    Stek s;
    s.qosh(5);
    s.ornigaQoy(0, 99);   // 1-xato
    tozala(s);            // 2-xato
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:20:16: error: ‘void Royxat::ornigaQoy(int, int)’ is inaccessible within this context
main.cpp:20:16: error: ‘Royxat’ is not an accessible base of ‘Stek’
```

Ikkala xabar ham 1-xatoli qatorga tegishli. Birinchisi kutilgan: `ornigaQoy` `Stek` da `private` bo‘lib qoldi (jadvaldagi uchinchi ustun). Ikkinchisi muhimroq: «`Royxat` — `Stek` ning ochiq bazasi emas». 2-xatoli qator (`tozala(s)`) ham xuddi shu sababli xato beradi: «`'Royxat' is an inaccessible base of 'Stek'`». Ya’ni tashqi kod uchun `Stek` va `Royxat` o‘rtasida hech qanday bog‘liqlik yo‘q, stekni ro‘yxat kutgan joyga berib bo‘lmaydi. `private` meros «stek — bu ro‘yxat» degan gapni bildirmaydi. U «stek ichida ro‘yxat bor va u stekni amalga oshirish uchun ishlatiladi» degan gapni bildiradi. 6-bobda ko‘rasizki, bu gapni yanada aniqroq ifodalaydigan oddiyroq vosita bor — kompozitsiya.

### 3.4. `protected` meros

`protected` meros `private` ga o‘xshaydi, bitta farqi bor: bazaviy sinfning ochiq a’zolari tashqi kod uchun yopiladi, lekin keyingi hosila sinflarga ko‘rinib qoladi.

**3-misol.** **`protected`** **va** **`private`** **merosning farqi nabira sinfda**

```cpp
class Royxat {
public:
    int soni() const { return 0; }
};

class StekP : protected Royxat {};
class StekX : private Royxat {};

class MaxsusStekP : public StekP {
public:
    int hajm() const { return soni(); }   // ishlaydi: soni() bu yerda protected
};

class MaxsusStekX : public StekX {
public:
    int hajm() const { return soni(); }   // xato: soni() StekX da private
};

int main() {
    MaxsusStekP a;
    MaxsusStekX b;
    return a.hajm() + b.hajm();
}
```

Kompilyator xabari:

```text
main.cpp:16:31: error: ‘int Royxat::soni() const’ is private within this context
```

`MaxsusStekP` «nabira» sinf sifatida `soni()` ni ko‘radi, `MaxsusStekX` esa yo‘q. Amalda `protected` meros juda kam uchraydi. Uni ko‘rsangiz, ma’nosini jadvaldan tiklay olsangiz yetarli.

### 3.5. Meros turini unutish

Endi o‘quv yilining birinchi haftasida deyarli har bir guruhda uchraydigan xato:

**4-misol. Meros turi yozilmagan**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    std::string ism() const { return "Madina"; }
};

class Talaba : Shaxs {        // public yozilmagan
public:
    int kurs = 2;
};

int main() {
    Talaba t;
    std::cout << t.ism() << "\n";
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:16:23: error: ‘std::string Shaxs::ism() const’ is inaccessible within this context
```

Talaba bu xabarni o‘qib, «`ism()` `public` bo‘limda turibdi-ku!» deb hayron bo‘ladi. Sababi: `class` kalit so‘zi bilan e’lon qilingan sinfda meros turi yozilmasa, u `private` hisoblanadi. Ya’ni `class Talaba : Shaxs` aslida `class Talaba : private Shaxs`. `struct` da esa standart meros turi `public`, xuddi a’zolarning standart murojaat darajasi kabi (2-dars, 2-bob).

Bu farq tufayli hech qachon meros turini tushirib qoldirmang, `struct` da ham. `public` so‘zini har doim yozish o‘quvchiga niyatingizni aniq aytadi va bu xatoni butunlay yo‘qotadi.

### 3.6. Ierarxiya shakllari

Shu paytgacha ko‘rgan ierarxiyalarimiz bir necha shaklda edi. Darsliklarda ular ko‘pincha «merosxo‘rlik turlari» deb ham ataladi, shuning uchun nomlarini bilib qo‘ying:

| Shakl                   | Tuzilishi                        | Misol                                        |
| ----------------------- | -------------------------------- | -------------------------------------------- |
| Yakka                   | Bitta bazaviy, bitta hosila      | `Shaxs` → `Talaba`                           |
| Ko‘p darajali           | Zanjir: hosila o‘zi ham bazaviy  | `Shaxs` → `Talaba` → `Magistrant`            |
| Ierarxik                | Bitta bazaviy, bir nechta hosila | `Shaxs` → `Talaba`, `Oqituvchi`, `Xodim`     |
| Ko‘p sinfdan (multiple) | Bitta hosila, bir nechta bazaviy | `Printer`, `Skaner` → `KopFunksiyaliQurilma` |

Dastlabki uchtasi C++ ning birorta yangi qoidasini talab qilmaydi: ularning hammasi `class B : public A` ning takrorlanishi. Oxirgisi esa yangi yozuvga ega:

**5-misol. Ikki sinfdan meros olish**

```cpp
#include <iostream>
#include <string>

class Printer {
public:
    void chopEt(const std::string& hujjat) const {
        std::cout << "Chop etildi: " << hujjat << "\n";
    }
};

class Skaner {
public:
    std::string skanerla() const { return "pasport_nusxasi.pdf"; }
};

class KopFunksiyaliQurilma : public Printer, public Skaner {
public:
    void nusxaKochir() const {
        chopEt(skanerla());          // ikkala bazaviy sinfdan
    }
};

int main() {
    KopFunksiyaliQurilma q;
    q.nusxaKochir();
    return 0;
}
```

Natija:

```text
Chop etildi: pasport_nusxasi.pdf
```

Bazaviy sinflar vergul bilan sanaladi va har birining meros turi alohida yoziladi. Qurilma ichida endi ikkita bazaviy qism bor: `Printer` qismi va `Skaner` qismi.

Muammo ikkala bazaviy sinfda bir xil nomli a’zo bo‘lganda boshlanadi. Printer ham, skaner ham o‘z holatini qaytaradigan `holat()` funksiyasiga ega bo‘lsin:

**6-misol. Nomlar to‘qnashuvi**

```cpp
#include <iostream>
#include <string>

class Printer {
public:
    std::string holat() const { return "printer: qog‘oz bor"; }
};

class Skaner {
public:
    std::string holat() const { return "skaner: tayyor"; }
};

class KopFunksiyaliQurilma : public Printer, public Skaner {};

int main() {
    KopFunksiyaliQurilma q;
    std::cout << q.holat() << "\n";
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:18:20: error: request for member ‘holat’ is ambiguous
```

Kompilyator qaysi `holat()` nazarda tutilganini bilmaydi va taxmin qilmaydi. Biz aniq aytishimiz kerak: `q.Printer::holat()` yoki `q.Skaner::holat()`. Yaxshiroq yechim — qurilmaning o‘z `holat()` funksiyasini yozib, unda ikkalasini birlashtirish (bu 5-bobda ko‘riladigan «qayta aniqlash»).

Ko‘p sinfdan merosning yana bir mashhur muammosi bor. Agar `Printer` ham, `Skaner` ham umumiy `Qurilma` sinfidan hosila bo‘lsa, qurilma ichida ikkita `Qurilma` qismi paydo bo‘ladi. Ierarxiya chizmasi olmosga o‘xshagani uchun buni «olmos muammosi» (diamond problem) deyiladi. Uning yechimi (`virtual` meros) bu kursda o‘tilmaydi. Amaliy maslahat shu: ko‘p sinfdan merosni faqat bazaviy sinflar bir-biriga aloqasi yo‘q, kichik va maydonsiz bo‘lganda ishlating. 7-darsda interfeyslar bilan aynan shunday holatni ko‘rasiz.

### 3.7. Loyihalash qarori: deyarli har doim `public`

Meros turini tanlash aslida munosabatni tanlash:

- «B — bu A» va B ni A kutilgan har qanday joyda ishlatish mumkin bo‘lishi kerak → `public` meros.
- «B ichida A bor va B uni o‘z ishini bajarish uchun ishlatadi» → kompozitsiya, ya’ni A turidagi maydon (6-bob). `private` meros ham shu ma’noni beradi, lekin kompozitsiya soddaroq va o‘quvchi uchun tushunarliroq.
- `protected` meros → amalda deyarli hech qachon.

Shuning uchun men talabalardan `private` yoki `protected` meros ko‘rsam, birinchi savolim doim bir xil: «Bu yerda nima uchun maydon emas?» Javob tayyor bo‘lsa, qaror qabul qilingan. Bo‘lmasa, kompozitsiyaga o‘ting.

### Bob bo‘yicha xulosa

Meros turi bazaviy sinfdan kelgan a’zolarning hosila sinf orqali tashqi kodga qanday ko‘rinishini belgilaydi va ochiqlikni faqat kamaytiradi. `public` merosda bazaviy interfeys saqlanadi va hosila obyektni bazaviy tur kutgan joyga berish mumkin: bu «is-a» munosabati va deyarli barcha merosxo‘rlik shu turda. `private` merosda bazaviy sinf hosila ichida ishlatiladi, tashqi kod uchun esa ular orasida bog‘liqlik yo‘q. `protected` meros bazaviy a’zolarni faqat keyingi hosilalar uchun ochiq qoldiradi. `class` da meros turi yozilmasa `private`, `struct` da `public` bo‘ladi, shuning uchun uni har doim aniq yozish kerak. Ierarxiyalar yakka, ko‘p darajali, ierarxik va ko‘p sinfdan bo‘lishi mumkin. Ko‘p sinfdan merosda nomlar to‘qnashuvi va olmos muammosi bor, uni ehtiyotkorlik bilan ishlatish kerak.

### Nazorat savollari

1. 2-bobda «hosila sinf nimani ko‘radi?» savoliga javob berdik. Meros turi qaysi boshqa savolga javob beradi?
2. `Shaxs` ning `public` funksiyasi `private` merosdan keyin `Talaba` da qanday darajaga ega bo‘ladi? `protected` merosdan keyin-chi?
3. 2-misoldagi ikkinchi xato «inaccessible base» nimani anglatadi? Nima uchun `private` meros «is-a» munosabatini bildirmaydi?
4. `class Talaba : Shaxs` va `struct Talaba : Shaxs` yozuvlari nima bilan farq qiladi?
5. Ierarxiyaning to‘rt shaklini ayting va har biriga universitet hayotidan misol keltiring.
6. Ko‘p sinfdan merosda nomlar to‘qnashuvi qanday yuzaga keladi va qanday hal qilinadi? «Olmos muammosi» nima?

### Amaliy topshiriqlar

1. (Oson) 4-misoldagi xatoni tuzating. So‘ng `class` ni `struct` ga almashtirib (`public` yozmasdan) yana kompilyatsiya qiling. Natijani 3.5 dagi qoida bilan tushuntiring.
2. (Oson) 6-misoldagi to‘qnashuvni `q.Printer::holat()` va `q.Skaner::holat()` bilan hal qiling, ikkala holatni chiqaring.
3. (O‘rta) `Royxat` dan `private` meros olib, `Navbat` sinfini yozing (oxiriga qo‘shish, boshidan olish). Ro‘yxatda «boshidan olish» yo‘q — uni `Navbat` ning o‘zida qanday amalga oshirasiz? `main` da navbatni ro‘yxat kutgan funksiyaga berishga urinib ko‘ring.
4. (O‘rta) 3.1 dagi jadvalning to‘qqiz katagini tekshiradigan kichik dastur yozing: `A` sinfida `public`, `protected`, `private` a’zolar; uchta meros turi bilan `B1`, `B2`, `B3`; har biridan yana bir hosila `C1`, `C2`, `C3`. Har bir katak uchun bitta qatorni izohdan chiqarib, kompilyatsiya natijasini jadvalga yozing.
5. (Injenerlik) Universitetda «talaba-xodim» bor: u ham talaba (kursi bor), ham xodim (lavozimi va maoshi bor). `class TalabaXodim : public Talaba, public Xodim` yozilsa, `Talaba` va `Xodim` ikkalasi `Shaxs` dan hosila bo‘lgani uchun qanday muammo paydo bo‘ladi? Obyekt ichida nechta ism bo‘ladi? Kodda tekshiring va ko‘p sinfdan merossiz muqobil loyiha taklif qiling.
6. (Injenerlik) Quyidagi uch holat uchun `public` meros, `private` meros yoki kompozitsiyadan birini tanlang va bir-ikki jumlada asoslang: a) `Kvartira` va `Xona`; b) `ElektronKitob` va `Kitob`; c) `Parol` va `std::string`.

## 4-bob. Konstruktor va destruktorlarning chaqirilish tartibi

### Bobning maqsadi

1-bobda hosila sinflar konstruktorsiz yozildi va ism `tanishtir()` bilan berildi. 3-darsdan bilamizki, bu yomon: obyekt bir lahza ismsiz yashaydi. Hosila sinfga konstruktor yozsak, u bazaviy sinfning `private` maydonlarini qanday to‘ldiradi? Bu bobda hosila obyekt qanday tartibda quriladi va buziladi, bazaviy sinf konstruktori qanday chaqiriladi, ko‘p darajali zanjirda nima bo‘ladi va hosila sinfda nusxalashni qo‘lda yozganda qanday xato yashirinadi — shularni ko‘ramiz.

Bobdan keyin har qanday ierarxiya uchun obyekt yaratilganda va yo‘q qilinganda qaysi konstruktor va destruktorlar qaysi tartibda ishlashini oldindan yoza olishingiz kerak.

### 4.1. Tartibni ko‘zimiz bilan ko‘ramiz

Har bir konstruktor va destruktor o‘z nomini chiqarsin. Talabaning ichida yana bir a’zo obyekt — talaba guvohnomasi — ham bo‘lsin:

**1-misol. Bazaviy qism, a’zo obyekt va hosilaning o‘zi**

```cpp
#include <iostream>

class Shaxs {
public:
    Shaxs()  { std::cout << "  Shaxs konstruktori\n"; }
    ~Shaxs() { std::cout << "  Shaxs destruktori\n"; }
};

class Guvohnoma {
public:
    Guvohnoma()  { std::cout << "  Guvohnoma konstruktori\n"; }
    ~Guvohnoma() { std::cout << "  Guvohnoma destruktori\n"; }
};

class Talaba : public Shaxs {
public:
    Talaba()  { std::cout << "  Talaba konstruktori\n"; }
    ~Talaba() { std::cout << "  Talaba destruktori\n"; }

private:
    Guvohnoma guvohnoma_;
};

int main() {
    std::cout << "Obyekt yaratilmoqda:\n";
    {
        Talaba t;
        std::cout << "Obyekt tayyor, blok tugamoqda:\n";
    }
    std::cout << "Blokdan chiqdik\n";
    return 0;
}
```

Natija:

```text
Obyekt yaratilmoqda:
  Shaxs konstruktori
  Guvohnoma konstruktori
  Talaba konstruktori
Obyekt tayyor, blok tugamoqda:
  Talaba destruktori
  Guvohnoma destruktori
  Shaxs destruktori
Blokdan chiqdik
```

Qurilish tartibi: avval bazaviy qism, keyin a’zo obyektlar (e’lon qilingan tartibda), eng oxirida hosila konstruktorining tanasi. Buzilish aynan teskari tartibda.

Bu tartib tasodifiy emas. Hosila konstruktorining tanasi ishlay boshlaganda u bazaviy qismdan ham, o‘z maydonlaridan ham foydalanishi mumkin, demak ular tayyor bo‘lishi shart. Uyni qurishda avval poydevor, keyin devorlar, oxirida ichki bezak. Destruktorda esa hosila tanasi bazaviy qismdan hali foydalanishi mumkin (masalan, ismni log faylga yozish uchun), shuning uchun bazaviy qism eng oxirigacha tirik turadi. Uyni buzishda ham avval tom, oxirida poydevor.

3-darsdagi stek qoidasini eslang: bir blokdagi obyektlar yaratilgan tartibga teskari tartibda yo‘q qilinadi. Hosila obyekt ichida ham xuddi shu qoida ishlaydi: bazaviy qism birinchi yaratilgan, shuning uchun oxirgi bo‘lib yo‘q qilinadi.

### 4.2. Bazaviy sinfda standart konstruktor bo‘lmasa

1-misolda barcha konstruktorlar parametrsiz edi va kompilyator `Shaxs()` ni o‘zi chaqirdi. Endi `Shaxs` to‘g‘ri yozilgan: ismsiz shaxs yaratib bo‘lmaydi.

**2-misol. Hosila konstruktori bazaviy maydonlarni o‘zi to‘ldirmoqchi**

```cpp
#include <string>

class Shaxs {
public:
    Shaxs(int id, const std::string& ism) : id_(id), ism_(ism) {}

private:
    int id_;
    std::string ism_;
};

class Talaba : public Shaxs {
public:
    Talaba(int id, const std::string& ism, int kurs)
        : id_(id), ism_(ism), kurs_(kurs) {}

private:
    int kurs_;
};

int main() {
    Talaba t(101, "Madina Karimova", 2);
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:15:11: error: ‘int Shaxs::id_’ is private within this context
main.cpp:15:11: error: class ‘Talaba’ does not have any field named ‘id_’
```

Talaba o‘zicha mantiqli ish qildi: konstruktor maydonlarni initsializatsiya ro‘yxatida to‘ldiradi (3-dars). Lekin kompilyator buni rad etadi va ikkita xabarda ikkita sababni aytadi. Birinchisi tanish: `id_` — `Shaxs` ning `private` maydoni (2-bob). Ikkinchisi chuqurroq: «`Talaba` da `id_` degan maydon yo‘q». Hatto `id_` `protected` bo‘lganida ham shu xato chiqardi. Initsializatsiya ro‘yxatida faqat sinfning o‘z maydonlari va uning to‘g‘ridan-to‘g‘ri bazaviy sinflari turishi mumkin. Bazaviy sinfning maydonlari bazaviy sinfning ishi.

Xabarlar ro‘yxatini oxirigacha o‘qisangiz, yana bir xato bor: `no matching function for call to 'Shaxs::Shaxs()'`. Biz bazaviy konstruktorni chaqirmadik, kompilyator standart konstruktorni chaqirmoqchi bo‘ldi va topmadi. Talabalar ko‘pincha aynan shu xabarni ko‘radi (masalan, maydonlarni konstruktor tanasida o‘zlashtirganda) va «`Shaxs()` ni hech qayerda chaqirmadim-ku» deb hayron bo‘ladi. Chaqirdingiz: yozmagan bo‘lsangiz, kompilyator o‘zi yozadi.

### 4.3. Bazaviy konstruktorni chaqirish

To‘g‘ri yo‘l: initsializatsiya ro‘yxatining boshida bazaviy sinf nomi va qavs ichida uning konstruktoriga argumentlar. 2-bobning 2-misolida bu yozuvni ko‘rgan edik:

**3-misol. Initsializatsiya ro‘yxatida bazaviy konstruktor**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    Shaxs(int id, const std::string& ism) : id_(id), ism_(ism) {
        if (ism_.empty()) {
            ism_ = "Noma’lum";
        }
        std::cout << "  Shaxs(" << id_ << ", " << ism_ << ")\n";
    }
    int id() const { return id_; }
    std::string ism() const { return ism_; }

private:
    int id_;
    std::string ism_;
};

class Talaba : public Shaxs {
public:
    Talaba(int id, const std::string& ism, int kurs)
        : Shaxs(id, ism), kurs_(kurs) {
        if (kurs_ < 1 || kurs_ > 4) {
            kurs_ = 1;
        }
        std::cout << "  Talaba(" << kurs_ << "-kurs)\n";
    }
    int kurs() const { return kurs_; }

private:
    int kurs_;
};

int main() {
    Talaba a(101, "Madina Karimova", 2);
    Talaba b(102, "", 7);
    std::cout << a.ism() << ", " << a.kurs() << "-kurs\n";
    std::cout << b.ism() << ", " << b.kurs() << "-kurs\n";
    return 0;
}
```

Natija:

```text
  Shaxs(101, Madina Karimova)
  Talaba(2-kurs)
  Shaxs(102, Noma’lum)
  Talaba(1-kurs)
Madina Karimova, 2-kurs
Noma’lum, 1-kurs
```

`: Shaxs(id, ism)` — bu «bazaviy qismni shu argumentlar bilan qur» degan buyruq. E’tibor bering, bo‘sh ism tekshiruvi faqat `Shaxs` da yozilgan va `Talaba` uni bepul oldi. `Talaba` faqat o‘z invariantini (kurs 1..4) tekshiradi. Har bir sinf o‘z maydonlari uchun javob beradi: bu 3-darsdagi inkapsulyatsiyaning merosdagi davomi.

Initsializatsiya ro‘yxatida bazaviy sinfni qayerga yozmang, u baribir birinchi quriladi. `: kurs_(kurs), Shaxs(id, ism)` deb yozsangiz ham tartib o‘zgarmaydi, faqat `-Wall` bilan kompilyator «tartib boshqacha» deb ogohlantiradi. Shuning uchun uni har doim birinchi yozing: kod haqiqiy tartibni aks ettirsin.

### 4.4. Ko‘p darajali zanjir

Magistrant — talaba, talaba — shaxs. `Magistrant` konstruktori kimni chaqiradi?

**4-misol. Uch darajali ierarxiyada konstruktorlar**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    explicit Shaxs(const std::string& ism) : ism_(ism) {
        std::cout << "  Shaxs: " << ism_ << "\n";
    }
    ~Shaxs() { std::cout << "  ~Shaxs: " << ism_ << "\n"; }
    std::string ism() const { return ism_; }

private:
    std::string ism_;
};

class Talaba : public Shaxs {
public:
    Talaba(const std::string& ism, int kurs) : Shaxs(ism), kurs_(kurs) {
        std::cout << "  Talaba: " << kurs_ << "-kurs\n";
    }
    ~Talaba() { std::cout << "  ~Talaba\n"; }

private:
    int kurs_;
};

class Magistrant : public Talaba {
public:
    Magistrant(const std::string& ism, int kurs, const std::string& rahbar)
        : Talaba(ism, kurs), rahbar_(rahbar) {
        std::cout << "  Magistrant: rahbari " << rahbar_ << "\n";
    }
    ~Magistrant() {
        std::cout << "  ~Magistrant: " << ism() << " ketmoqda\n";
    }

private:
    std::string rahbar_;
};

int main() {
    std::cout << "Yaratish:\n";
    Magistrant m("Laylo Qodirova", 1, "prof. Saidov");
    std::cout << "Yo‘q qilish:\n";
    return 0;
}
```

Natija:

```text
Yaratish:
  Shaxs: Laylo Qodirova
  Talaba: 1-kurs
  Magistrant: rahbari prof. Saidov
Yo‘q qilish:
  ~Magistrant: Laylo Qodirova ketmoqda
  ~Talaba
  ~Shaxs: Laylo Qodirova
```

Har bir sinf faqat o‘zining to‘g‘ridan-to‘g‘ri bazaviy sinfining konstruktorini chaqiradi: `Magistrant` → `Talaba`, `Talaba` → `Shaxs`. `Magistrant` `Shaxs` ning konstruktorini chaqira olmaydi va chaqirishi ham shart emas: shaxsni qanday qurish `Talaba` ning ishi. Zanjir eng tepadagi sinfdan pastga qarab quriladi va pastdan tepaga qarab buziladi.

`~Magistrant` ichida `ism()` chaqirildi va ishladi. Bu 4.1 dagi tartibning amaliy foydasi: hosila destruktori ishlayotganda bazaviy qism hali butun.

### 4.5. Hosila sinfda nusxalash

Agar hosila sinfda nusxa konstruktori va `operator=` yozilmasa, kompilyator yaratganlari to‘g‘ri ishlaydi: ular avval bazaviy qismni bazaviy sinfning nusxa konstruktori (yoki `operator=`) bilan, keyin hosilaning maydonlarini birma-bir nusxalaydi. Muammo ularni qo‘lda yozganda paydo bo‘ladi. Masalan, nusxa olinganini kuzatmoqchimiz:

**5-misol. Hosila sinfning nusxa konstruktorida bazaviy qism unutilgan**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    Shaxs() : ism_("Noma’lum") {}
    explicit Shaxs(const std::string& ism) : ism_(ism) {}
    std::string ism() const { return ism_; }

private:
    std::string ism_;
};

class Talaba : public Shaxs {
public:
    Talaba(const std::string& ism, int kurs) : Shaxs(ism), kurs_(kurs) {}

    Talaba(const Talaba& boshqa) : kurs_(boshqa.kurs_) {
        std::cout << "Talaba nusxalandi\n";
    }
    int kurs() const { return kurs_; }

private:
    int kurs_;
};

int main() {
    Talaba a("Madina Karimova", 2);
    Talaba b = a;
    std::cout << b.ism() << ", " << b.kurs() << "-kurs\n";
    return 0;
}
```

Kompilyator ogohlantirishi:

```text
main.cpp:18:5: warning: base class ‘class Shaxs’ should be explicitly initialized in the copy constructor [-Wextra]
```

Natija:

```text
Talaba nusxalandi
Noma’lum, 2-kurs
```

Nusxa «Noma’lum» bo‘lib qoldi. Initsializatsiya ro‘yxatida bazaviy sinf yozilmagani uchun kompilyator 4.2 dagidek `Shaxs()` ni chaqirdi. Bu yerda `Shaxs` da standart konstruktor bor edi, shuning uchun kod jim kompilyatsiya bo‘ldi va noto‘g‘ri ishladi. Faqat `-Wextra` ogohlantirdi. Bunday xato kompilyatsiya xatosidan yomonroq: dastur ishlaydi, lekin noto‘g‘ri ma’lumot bilan.

To‘g‘risi, bazaviy qismni ham nusxalash:

```cpp
Talaba(const Talaba& boshqa) : Shaxs(boshqa), kurs_(boshqa.kurs_) {
    std::cout << "Talaba nusxalandi\n";
}
```

`Shaxs(boshqa)` da `boshqa` `Talaba`, lekin `Shaxs` ning nusxa konstruktori `const Shaxs&` kutadi. 1-bobdagi qoida bo‘yicha talaba shaxs kutilgan joyga sig‘adi va nusxa konstruktori aynan talabaning shaxs qismini nusxalaydi. `operator=` da ham xuddi shunday: tanasida avval `Shaxs::operator=(boshqa);`, keyin o‘z maydonlari.

Eng yaxshi yechim esa umuman yozmaslik. 4-darsning 7-bobidagi «nol qoidasi» ni eslang: agar sinf resurs boshqarmasa, nusxa konstruktori, `operator=` va destruktorni kompilyatorga qoldiring. Faqat «nusxalandi» deb chiqarish uchun nusxa konstruktorini yozish odatda arzimaydi.

### 4.6. Konstruktorlarni meros qilib olish

Ba’zan hosila sinf yangi maydon qo‘shmaydi, faqat yangi funksiya qo‘shadi. Bunda bazaviy sinfning barcha konstruktorlarini qayta yozish zerikarli:

**6-misol.** **`using`** **bilan konstruktorlarni meros qilish**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    explicit Shaxs(const std::string& ism) : ism_(ism) {}
    Shaxs(const std::string& ism, int id) : ism_(ism + " #" + std::to_string(id)) {}
    std::string ism() const { return ism_; }

private:
    std::string ism_;
};

class Mehmon : public Shaxs {
public:
    using Shaxs::Shaxs;      // Shaxs ning barcha konstruktorlari Mehmon da ham

    void salomlash() const {
        std::cout << "Xush kelibsiz, " << ism() << "!\n";
    }
};

int main() {
    Mehmon a("Elena Petrova");
    Mehmon b("Tom Brown", 17);
    a.salomlash();
    b.salomlash();
    return 0;
}
```

Natija:

```text
Xush kelibsiz, Elena Petrova!
Xush kelibsiz, Tom Brown #17!
```

1-bobda «konstruktorlar meros bo‘lmaydi» degan edik. Bu hamon to‘g‘ri: odatiy holatda ular meros bo‘lmaydi. `using Shaxs::Shaxs;` — buni aniq so‘rash usuli. Faqat hosila sinfda initsializatsiya talab qiladigan yangi maydon bo‘lmaganda ishlating, aks holda bu maydonlar initsializatsiyasiz qoladi.

### 4.7. Loyihalash qarori: hosila bazaviyning maydonlarini emas, konstruktorini chaqiradi

Bu bobdagi qoidalar ortida bitta tamoyil turibdi: har bir sinf o‘z qismini o‘zi quradi va o‘zi buzadi. Hosila sinf bazaviy qismni qanday qurishni bilmaydi va bilishi shart emas. U faqat «shu ma’lumot bilan qur» deydi, qolganini bazaviy konstruktor bajaradi: tekshiradi, standart qiymat qo‘yadi, kerak bo‘lsa resurs oladi.

Natijasi amaliy: `Shaxs` ning ism tekshiruvi o‘zgarsa, o‘nta hosila sinfdan birortasini ham o‘zgartirish kerak emas. Agar hosila sinflar bazaviy maydonlarni o‘zlari to‘ldirganida (masalan, `protected` maydonlar orqali konstruktor tanasida), tekshiruv har birida takrorlanar va 1-bobdagi takrorlanish muammosi boshqa shaklda qaytardi.

Shuning uchun bazaviy sinfga konstruktor yozayotganda uni hosila sinflar uchun interfeys deb o‘ylang: qaysi ma’lumotsiz bu qismni qurib bo‘lmaydi? Shu ma’lumotlar konstruktor parametrlari bo‘ladi. Standart konstruktorni «hosilalarga qulay bo‘lsin» deb qo‘shmang, agar standart obyektning ma’nosi bo‘lmasa: 5-misol ko‘rsatganidek, u xatolarni yashiradi.

### Bob bo‘yicha xulosa

Hosila obyekt quyidagi tartibda quriladi: bazaviy qism, a’zo obyektlar (e’lon tartibida), hosila konstruktorining tanasi. Yo‘q qilish teskari tartibda. Hosila konstruktori bazaviy sinfning maydonlarini initsializatsiya qila olmaydi, u bazaviy konstruktorni initsializatsiya ro‘yxatida chaqiradi: `: Shaxs(id, ism)`. Chaqirilmasa, kompilyator standart konstruktorni chaqiradi, u bo‘lmasa xato beradi. Ko‘p darajali zanjirda har bir sinf faqat to‘g‘ridan-to‘g‘ri bazaviy sinf konstruktorini chaqiradi. Hosilada qo‘lda yozilgan nusxa konstruktori va `operator=` bazaviy qismni ham nusxalashi kerak, aks holda nusxa jim buziladi. `using Baza::Baza;` bazaviy konstruktorlarni hosilaga olib o‘tadi. Har bir sinf o‘z qismini o‘zi quradi: bu inkapsulyatsiyaning merosdagi ko‘rinishi.

### Nazorat savollari

1. 1-misoldagi to‘rt qatorli qurilish va to‘rt qatorli buzilish tartibini tushuntiring. Nima uchun a’zo obyekt bazaviy qismdan keyin, lekin hosila tanasidan oldin quriladi?
2. 2-misolda kompilyator qanday sabablarga ko‘ra rad etdi? `id_` `protected` bo‘lganda nima o‘zgarardi?
3. «`no matching function for call to 'Shaxs::Shaxs()'`» xabari qachon chiqadi, agar siz `Shaxs()` ni hech qayerda yozmagan bo‘lsangiz?
4. 4-misolda `Magistrant` konstruktori nima uchun `Shaxs` konstruktorini chaqirmaydi? `~Magistrant` ichida `ism()` ni chaqirish nima uchun xavfsiz?
5. 5-misoldagi xato nima uchun «jim» xato? Uni qanday tuzatish mumkin va qanday qilib umuman oldini olish mumkin?
6. `using Shaxs::Shaxs;` qachon o‘rinli va qachon xavfli?

### Amaliy topshiriqlar

1. (Oson) 3-misoldagi initsializatsiya ro‘yxatini `: kurs_(kurs), Shaxs(id, ism)` tartibida yozing va `-Wall` bilan kompilyatsiya qiling. Ogohlantirishni o‘qing va chiqish natijasi o‘zgarganmi, tekshiring.
2. (Oson) 4-misolga `Magistrant` ichida `Guvohnoma` a’zo obyektini qo‘shing (1-misoldagidek, o‘z konstruktor va destruktor xabarlari bilan). Avval natijani qog‘ozda yozing, keyin dasturni ishga tushirib solishtiring.
3. (O‘rta) `Hisob` sinfini yozing (raqam, egasi, balans; konstruktorda balans manfiy bo‘lmasligi tekshiriladi). Undan `JamgarmaHisobi` (yillik foiz, 0..50) hosila sinfini yarating. Har bir sinf faqat o‘z maydonlarini tekshirsin. Noto‘g‘ri qiymatlar bilan bir nechta obyekt yaratib, tekshiruvlar ishlashini ko‘rsating.
4. (O‘rta) 5-misoldagi `Talaba` ga qo‘lda yozilgan `operator=` qo‘shing, avval bazaviy qismni unutgan holda, keyin to‘g‘ri. Ikkala holatda `b = a;` dan keyingi natijani chiqarib, farqni ko‘rsating.
5. (Injenerlik) Hamkoringiz `Shaxs` ga bo‘sh standart konstruktor qo‘shishni taklif qildi: «shunda hosila sinflarda `: Shaxs(...)` yozish shart bo‘lmaydi, ismni keyin setter bilan berish mumkin». Bu taklifning foyda va zararlarini 5-misol va 4.7 asosida yozing. Qaysi holatda standart konstruktor baribir o‘rinli?
6. (Injenerlik) Uch darajali ierarxiya loyihalang: `Transport` (davlat raqami — bo‘sh bo‘lmasligi kerak), `Avtomobil` (o‘rinlar soni 1..9), `Taksi` (litsenziya raqami). Har bir sinfning konstruktori qanday parametrlarni oladi va nimani tekshiradi? Qurilish va buzilish tartibini chiqaradigan dastur yozing va natijani oldindan bashorat qilib, keyin tekshiring.

## 5-bob. Hosila sinfda funksiyani qayta aniqlash

### Bobning maqsadi

`Shaxs` da `chiqar()` funksiyasi bor: id va ismni chop etadi. Talaba uchun bu yetarli emas, kursi ham chiqishi kerak. O‘qituvchi uchun kafedrasi. Har bir hosila sinf «chiqar» degan bir xil buyruqni o‘zicha bajarishi kerak. Bu bobda hosila sinfda bazaviy sinfdagi funksiyani qayta aniqlashni, bazaviy versiyani chaqirib uni takrorlamasdan kengaytirishni va bu bilan bog‘liq ikki tuzoqni — cheksiz rekursiya va nomni yashirishni ko‘ramiz. Bob oxirida qayta aniqlashning bitta muhim chegarasiga duch kelamiz, u 6-darsning boshlang‘ich nuqtasi bo‘ladi.

Bobdan keyin qayta yuklash (overloading), qayta aniqlash (redefinition) va nomni yashirishni farqlay olishingiz, hosila obyektda qaysi funksiya chaqirilishini aniq ayta olishingiz kerak.

### 5.1. Bir xil buyruq, turli bajarilish

**1-misol. Hosila sinfda** **`chiqar()`** **ni qayta aniqlash**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    Shaxs(int id, const std::string& ism) : id_(id), ism_(ism) {}
    void chiqar() const {
        std::cout << "[" << id_ << "] " << ism_ << "\n";
    }

private:
    int id_;
    std::string ism_;
};

class Talaba : public Shaxs {
public:
    Talaba(int id, const std::string& ism, int kurs) : Shaxs(id, ism), kurs_(kurs) {}
    void chiqar() const {
        std::cout << "Talaba, " << kurs_ << "-kurs\n";
    }

private:
    int kurs_;
};

int main() {
    Shaxs s(7, "Rustam Aliyev");
    Talaba t(101, "Madina Karimova", 2);
    s.chiqar();
    t.chiqar();
    return 0;
}
```

Natija:

```text
[7] Rustam Aliyev
Talaba, 2-kurs
```

`Talaba` da xuddi shu nomli va xuddi shu parametrli funksiya yozildi. Endi `t.chiqar()` talabaning versiyasini chaqiradi, `s.chiqar()` esa shaxsnikini. Hosila sinfda bazaviy sinf funksiyasini bir xil imzo bilan qaytadan yozish funksiyani qayta aniqlash deyiladi.

Kompilyator qaysi funksiyani chaqirishni qanday hal qiladi? U nomni qidiradi: avval obyektning o‘z sinfida (`Talaba`), topilmasa bazaviy sinfda (`Shaxs`), keyin undan yuqorida. Birinchi topilgan joyda to‘xtaydi. `Talaba` da `chiqar` bor, shuning uchun `Shaxs::chiqar` gacha yetib bormaydi.

Lekin natijada bir narsa yetishmaydi: talabaning ismi va id si chiqmadi. Ular `Shaxs` ning `private` maydonlarida, `Talaba::chiqar` ularni ko‘rmaydi.

### 5.2. Bazaviy versiyani chaqirib kengaytirish

Id va ismni chiqarish uchun getterlar qo‘shib, `Talaba::chiqar` da formatni takrorlash mumkin. Lekin bu 1-bobdagi takrorlanish muammosining qaytishi: ertaga shaxsni chiqarish formati o‘zgarsa, uni har bir hosila sinfda alohida o‘zgartirish kerak bo‘ladi. Yaxshiroq yo‘l — bazaviy sinfning tayyor funksiyasini chaqirish va unga qo‘shish. Buning uchun funksiya nomi oldiga sinf nomi va `::` qo‘yiladi:

**2-misol.** **`Shaxs::chiqar()`** **ni chaqirib kengaytirish**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    Shaxs(int id, const std::string& ism) : id_(id), ism_(ism) {}
    void chiqar() const {
        std::cout << "[" << id_ << "] " << ism_;
    }

private:
    int id_;
    std::string ism_;
};

class Talaba : public Shaxs {
public:
    Talaba(int id, const std::string& ism, int kurs) : Shaxs(id, ism), kurs_(kurs) {}
    void chiqar() const {
        Shaxs::chiqar();                       // bazaviy qism
        std::cout << ", " << kurs_ << "-kurs"; // o‘z qismi
    }

private:
    int kurs_;
};

class Oqituvchi : public Shaxs {
public:
    Oqituvchi(int id, const std::string& ism, const std::string& kafedra)
        : Shaxs(id, ism), kafedra_(kafedra) {}
    void chiqar() const {
        Shaxs::chiqar();
        std::cout << ", " << kafedra_ << " kafedrasi";
    }

private:
    std::string kafedra_;
};

int main() {
    Talaba t(101, "Madina Karimova", 2);
    Oqituvchi o(7, "Rustam Aliyev", "Dasturiy injiniring");
    t.chiqar();
    std::cout << "\n";
    o.chiqar();
    std::cout << "\n";
    t.Shaxs::chiqar();                         // tashqaridan ham mumkin
    std::cout << "\n";
    return 0;
}
```

Natija:

```text
[101] Madina Karimova, 2-kurs
[7] Rustam Aliyev, Dasturiy injiniring kafedrasi
[101] Madina Karimova
```

`Shaxs::chiqar()` — «shu obyektning `Shaxs` qismi uchun `Shaxs` sinfidagi `chiqar` ni chaqir». Endi format bitta joyda, har bir hosila sinf unga faqat o‘zinikini qo‘shadi. Bu naqsh juda ko‘p uchraydi: hosila funksiya avval (yoki oxirida) bazaviy versiyani chaqiradi va qo‘shimcha ish bajaradi.

Oxirgi qatordagi `t.Shaxs::chiqar()` xuddi shu yozuvni tashqaridan ishlatadi. Bu mumkin, lekin kamdan-kam kerak bo‘ladi: odatda talabani so‘raganda talaba versiyasi ishlashi kerak.

### 5.3. Birinchi tuzoq: `Shaxs::` ni unutish

2-misolni qo‘lda yozayotgan talaba ko‘pincha bitta narsani tushirib qoldiradi:

**3-misol. Cheksiz rekursiya**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    explicit Shaxs(const std::string& ism) : ism_(ism) {}
    void chiqar() const { std::cout << ism_; }

private:
    std::string ism_;
};

class Talaba : public Shaxs {
public:
    Talaba(const std::string& ism, int kurs) : Shaxs(ism), kurs_(kurs) {}
    void chiqar() const;

private:
    int kurs_;
};

void Talaba::chiqar() const {
    chiqar();                                  // Shaxs:: yozilmagan
    std::cout << ", " << kurs_ << "-kurs\n";
}

int main() {
    std::cout << "Boshlandi\n";
    // Talaba t("Madina", 2);
    // t.chiqar();
    return 0;
}
```

Kompilyator ogohlantirishi:

```text
main.cpp:22:6: warning: infinite recursion detected [-Winfinite-recursion]
```

Funksiya bu safar sinfdan tashqarida ta’riflandi (2-dars, 3-bob), bu natijaga ta’sir qilmaydi. `Talaba::chiqar` ichida `chiqar()` yozilganda nom qidiruvi yana avval `Talaba` dan boshlanadi va `Talaba::chiqar` ning o‘zini topadi. Funksiya o‘zini chaqiradi, u yana o‘zini chaqiradi va hokazo. Har bir chaqiruv stekda joy egallaydi (3-dars, 1-bob), stek bir zumda to‘lib ketadi va dastur «Segmentation fault» bilan qulaydi. Shuning uchun `main` dagi qatorlar izohga olingan: bu dasturni ishga tushirishning ma’nosi yo‘q, natija baribir qulash.

Bu yerda kompilyator yordam berdi: g++ «cheksiz rekursiya aniqlandi» deb ogohlantirdi. Ogohlantirishlarni o‘chirib ishlaydigan talabalar buni ko‘rmaydi va qulash sababini uzoq qidiradi. `-Wall -Wextra` bilan ishlash va har bir ogohlantirishni o‘qish odati shunday soatlarni tejaydi.

### 5.4. Ikkinchi tuzoq: nomni yashirish

`Shaxs` da tabriklash uchun ikki funksiya bor: oddiy va matnli. `Talaba` faqat oddiysini qayta aniqladi:

**4-misol. Hosila funksiya bazaviy sinfdagi barcha bir nomlilarni yashiradi**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    void tabrikla() const {
        std::cout << "Tabriklaymiz!\n";
    }
    void tabrikla(const std::string& bayram) const {
        std::cout << bayram << " bilan tabriklaymiz!\n";
    }
};

class Talaba : public Shaxs {
public:
    void tabrikla() const {
        std::cout << "Talabalar kuni bilan tabriklaymiz!\n";
    }
};

int main() {
    Talaba t;
    t.tabrikla();
    t.tabrikla("Yangi yil");
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:24:15: error: no matching function for call to ‘Talaba::tabrikla(const char [10])’
```

`Talaba` `tabrikla(const std::string&)` ga hech narsa qilmagan, u `Shaxs` da turibdi va `public`. Nega topilmadi? 5.1 dagi qoida: kompilyator nomni qidiradi va birinchi topilgan sinfda to‘xtaydi. `Talaba` da `tabrikla` nomi bor, shuning uchun qidiruv shu yerda tugaydi va `Shaxs` dagi hech bir `tabrikla` ko‘rib chiqilmaydi. Shundan keyingina kompilyator parametrlarni solishtiradi va mos keladiganini topa olmaydi.

Bu hodisa nomni yashirish (name hiding) deyiladi: hosila sinfdagi nom bazaviy sinfdagi shu nomli barcha funksiyalarni, parametrlaridan qat’i nazar, yashiradi. Yashirilgan funksiyalarni qaytarish uchun hosila sinfda `using` yoziladi:

```cpp
class Talaba : public Shaxs {
public:
    using Shaxs::tabrikla;        // Shaxs dagi barcha tabrikla() lar ko‘rinsin
    void tabrikla() const {       // parametrsizini esa o‘zimiz qayta aniqlaymiz
        std::cout << "Talabalar kuni bilan tabriklaymiz!\n";
    }
};
```

Endi `t.tabrikla()` talabaning versiyasini, `t.tabrikla("Yangi yil")` esa shaxsnikini chaqiradi.

Yashirishning yanada xavfliroq ko‘rinishi ham bor: agar bazaviy funksiya `tabrikla(int yil)` bo‘lsa va hosilada `tabrikla(double)` yozilsa, `t.tabrikla(2025)` xato bermaydi, jim `double` ga o‘girilib hosila versiyasini chaqiradi. Bunday kodni o‘qiyotgan odam boshqa funksiya chaqirilayapti deb o‘ylaydi.

### 5.5. Uch xil narsa, o‘xshash nomlar

Talabalar eng ko‘p chalkashtiradigan uch tushunchani bir joyga yig‘amiz:

|              | Qayta yuklash (overloading)                                       | Qayta aniqlash (redefinition)                    | Nomni yashirish (hiding)                                                 |
| ------------ | ----------------------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------ |
| Qayerda      | Bitta sinf (yoki bitta ko‘rinish sohasi) ichida                   | Bazaviy va hosila sinfda                         | Bazaviy va hosila sinfda                                                 |
| Nomi         | Bir xil                                                           | Bir xil                                          | Bir xil                                                                  |
| Parametrlari | Har xil                                                           | Bir xil                                          | Istalgan                                                                 |
| Natijasi     | Bir nechta funksiya birga yashaydi, argumentlarga qarab tanlanadi | Hosila obyekt uchun hosila versiyasi chaqiriladi | Bazaviy sinfning shu nomli barcha funksiyalari hosila orqali ko‘rinmaydi |

Qayta aniqlash aslida nomni yashirishning bir holati: bir xil imzoli funksiya yozib, bazaviy versiyani ataylab yashirdik. Farq niyatda: qayta aniqlashda biz aynan shu funksiyani almashtirmoqchimiz, yashirishda esa ko‘pincha bilmasdan boshqa funksiyalarni ham berkitib qo‘yamiz.

### 5.6. Bazaviy havola orqali chaqirsak

1-bobning 1.4-bo‘limida talaba va o‘qituvchini `const Shaxs&` parametrli funksiyaga bergan edik. Endi ularda qayta aniqlangan `chiqar()` bor. Shunday funksiya ichida `chiqar()` ni chaqirsak, qaysi versiya ishlaydi?

**5-misol. Qayta aniqlangan funksiyani bazaviy havola orqali chaqirish**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    Shaxs(int id, const std::string& ism) : id_(id), ism_(ism) {}
    void chiqar() const {
        std::cout << "[" << id_ << "] " << ism_;
    }

private:
    int id_;
    std::string ism_;
};

class Talaba : public Shaxs {
public:
    Talaba(int id, const std::string& ism, int kurs) : Shaxs(id, ism), kurs_(kurs) {}
    void chiqar() const {
        Shaxs::chiqar();
        std::cout << ", " << kurs_ << "-kurs";
    }

private:
    int kurs_;
};

void royxatgaYoz(const Shaxs& s) {
    std::cout << "Ro‘yxatda: ";
    s.chiqar();
    std::cout << "\n";
}

int main() {
    Talaba t(101, "Madina Karimova", 2);

    t.chiqar();
    std::cout << "\n";

    royxatgaYoz(t);

    const Shaxs* p = &t;
    std::cout << "Ko‘rsatkich orqali: ";
    p->chiqar();
    std::cout << "\n";
    return 0;
}
```

Natija:

```text
[101] Madina Karimova, 2-kurs
Ro‘yxatda: [101] Madina Karimova
Ko‘rsatkich orqali: [101] Madina Karimova
```

Obyekt bitta — talaba. Lekin `royxatgaYoz` ichida va ko‘rsatkich orqali kursi chiqmadi: `Shaxs::chiqar` ishladi.

Sababi kompilyatorning qanday ishlashida. Kompilyator `royxatgaYoz` funksiyasini bir marta tarjima qiladi va o‘sha paytda `s` haqida bilgani faqat uning turi: `const Shaxs&`. `s` ga keyinchalik talaba, o‘qituvchi yoki oddiy shaxs berilishini u bilmaydi. Shuning uchun `s.chiqar()` uchun `Shaxs::chiqar` ni tanlaydi va bu tanlov dastur ishlashidan oldin, kompilyatsiya paytida qat’iy belgilanadi. Bu kompilyatsiya vaqtidagi bog‘lanish (static binding) deyiladi.

Shu paytgacha ko‘rgan qayta aniqlash, demak, faqat obyekt o‘z turi bilan chaqirilganda ishlaydi. Bu jiddiy cheklov. Universitetdagi barcha shaxslarni bitta ro‘yxatda saqlab, har birini o‘z usulida chiqarish mumkin emas: ro‘yxat `Shaxs` lardan iborat bo‘lsa, hammasi shaxs sifatida chiqadi.

Ingliz tilidagi adabiyotda bu bobning mavzusi ko‘pincha «overriding» deb ataladi. Aslida C++ da overriding atamasi faqat `virtual` funksiyalarga tegishli va u aynan yuqoridagi muammoni hal qiladi: chaqiruv havola turiga emas, obyektning haqiqiy turiga qarab ish vaqtida tanlanadi. Hosila sinfda `override` kalit so‘zini ham yozish mumkin, lekin bizning funksiyamizga qo‘ysak, kompilyator «`marked 'override', but does not override`» deb rad etadi, chunki bazaviy funksiya `virtual` emas. Bu mavzu 6-darsda to‘liq o‘rganiladi.

### 5.7. Loyihalash qarori: qayta aniqlash ma’noni o‘zgartirmaydi

Qayta aniqlashda bajarilish o‘zgaradi, ma’no esa saqlanishi kerak. `Shaxs::chiqar` «shaxs haqidagi ma’lumotni chop et» degan va’da beradi. `Talaba::chiqar` ham shu va’dani bajarishi kerak, faqat to‘liqroq. Agar kimdir `Talaba::chiqar` da chop etish o‘rniga talabani ro‘yxatdan o‘chirib yuborsa, kod kompilyatsiya bo‘ladi, lekin `chiqar` ni chaqirgan har bir odam aldanadi.

Ikkinchi amaliy qoida: kengaytirish uchun bazaviy versiyani chaqiring, uning kodini nusxalamang (5.2). Bazaviy versiyadan butunlay voz kechish kerak bo‘lsa, o‘zingizga savol bering: bu funksiya rostdan ham bir xil ishni bajaradimi yoki boshqa nom kerakmi?

Uchinchisi: bazaviy sinfda bir nomli bir nechta funksiya bo‘lsa, hosilada ulardan birini qayta aniqlashdan oldin `using` kerakligini o‘ylang (5.4). Bu savolni kod yozayotganda o‘zingizga bermasangiz, uni sizga kompilyator yoki, yomonroq holatda, foydalanuvchi beradi.

### Bob bo‘yicha xulosa

Hosila sinfda bazaviy sinf funksiyasini bir xil imzo bilan qayta yozish qayta aniqlash deyiladi: hosila obyekt uchun hosila versiyasi chaqiriladi, chunki kompilyator nomni avval obyektning o‘z sinfida qidiradi va birinchi topilgan joyda to‘xtaydi. `Baza::funksiya()` yozuvi bazaviy versiyani chaqiradi va bu kengaytirishning asosiy usuli. Uni unutish cheksiz rekursiyaga olib keladi. Hosila sinfdagi nom bazaviy sinfdagi shu nomli barcha funksiyalarni yashiradi; ularni `using Baza::funksiya;` qaytaradi. Qayta yuklash, qayta aniqlash va nomni yashirish uch xil narsa. Bazaviy havola yoki ko‘rsatkich orqali chaqirilganda funksiya kompilyatsiya paytida havola turiga qarab tanlanadi, shuning uchun bazaviy versiya ishlaydi; obyektning haqiqiy turiga qarab tanlash 6-darsdagi virtual funksiyalarning vazifasi. Qayta aniqlangan funksiya bazaviy versiyaning ma’nosini saqlashi kerak.

### Nazorat savollari

1. Kompilyator `t.chiqar()` chaqiruvi uchun qaysi funksiyani qanday qidiradi? Qidiruv qachon to‘xtaydi?
2. 2-misolda `Shaxs::chiqar()` nima uchun kerak? Getterlar orqali formatni takrorlashdan nimasi yaxshi?
3. 3-misolda dastur nima uchun qulaydi? Kompilyator buni qanday sezdi?
4. 4-misolda `t.tabrikla("Yangi yil")` nima uchun xato beradi, holbuki bunday funksiya `Shaxs` da `public`? Xatoni qanday tuzatish mumkin?
5. Qayta yuklash, qayta aniqlash va nomni yashirishning farqini o‘z misolingiz bilan tushuntiring.
6. 5-misolda bitta talaba obyekti uchun nima uchun ikki xil natija chiqdi? Bu qaysi turdagi masalalarda muammo bo‘ladi?

### Amaliy topshiriqlar

1. (Oson) 2-misolga `Xodim` sinfini qo‘shing (lavozimi) va uning `chiqar()` ini `Shaxs::chiqar()` orqali kengaytiring.
2. (Oson) 4-misolni `using` bilan tuzating. Keyin `Talaba` dagi `tabrikla()` ni o‘chirib tashlang va `using` ni qoldiring. Natija qanday o‘zgaradi?
3. (O‘rta) `Hisob` sinfida `yechish(int summa)` balansdan oshmasa pul yechadi. `KomissiyaliHisob` hosila sinfida `yechish` ni shunday qayta aniqlangki, u 1% komissiyani qo‘shib, bazaviy `yechish` ni chaqirsin. Balans yetmagan holatni ham sinab ko‘ring: komissiya alohida yechilib qolmasligi kerak.
4. (O‘rta) 5.4 oxiridagi holatni (`tabrikla(int)` bazaviyda, `tabrikla(double)` hosilada) kodda takrorlang. `t.tabrikla(2025)` qaysi funksiyani chaqirganini chiqaring. `-Wall -Wextra` ogohlantiradimi? `using` qo‘shilgandan keyin nima o‘zgaradi?
5. (Injenerlik) Universitet tizimi barcha shaxslarni bitta massivda saqlashi va ularni har birining turiga mos ravishda chop etishi kerak. 5-misol asosida `Shaxs` lar massivi bilan buni nima uchun bajarib bo‘lmasligini tushuntiring. Shu darsdagi vositalar bilan muqobil yechim taklif qiling (masalan, har bir tur uchun alohida massiv) va uning kamchiliklarini sanang. Bu kamchiliklar 6-darsda qanday hal qilinishini taxmin qiling.
6. (Injenerlik) `Fayl` sinfida `saqlash()` funksiyasi bor. Hamkoringiz `FaqatOqishFayli` hosila sinfida `saqlash()` ni bo‘sh funksiya qilib qayta aniqladi («saqlash kerak emas»). 5.7 asosida bu qarorni baholang: `saqlash()` ni chaqirgan kod nima kutadi va nimaga duch keladi? Yaxshiroq loyiha taklif qiling.

## 6-bob. Merosxo‘rlikni qachon qo‘llash va qachon qo‘llamaslik

### Bobning maqsadi

Merosxo‘rlikni o‘rgangan talaba ko‘pincha uni hamma joyda ko‘ra boshlaydi: ikki sinfda umumiy narsa bormi — demak, biri ikkinchisidan meros olishi kerak. Avtomobil dvigatelning hamma xususiyatiga ega bo‘lsin deb `class Avtomobil : public Dvigatel` yozadi. Kod ishlaydi. Qayerda xato? Bu bobda merosxo‘rlikni to‘g‘ri tanlash uchun sinovni, uning asosiy muqobili — kompozitsiyani va kitoblarda klassik bo‘lib qolgan ikki noto‘g‘ri ierarxiyani ko‘ramiz. Bu bobda yangi sintaksis yo‘q, faqat qarorlar bor.

Bobdan keyin ikki sinf orasidagi munosabatga qarab meros, kompozitsiya yoki umuman bog‘lamaslikdan birini tanlay olishingiz va tanlovingizni kod misoli bilan asoslay olishingiz kerak.

### 6.1. «Is-a» sinovi va uning ikkinchi yarmi

1-bobdan beri `public` merosni «B — bu A» gapi bilan tekshirdik. Talaba — shaxs: to‘g‘ri. Avtomobil — dvigatel: noto‘g‘ri, avtomobilda dvigatel bor. Bu sinov ko‘p xatolarni darhol ushlaydi.

Lekin sinovning birinchi yarmi gap tuzishga, ya’ni tilga tayanadi. Tilda esa «kvadrat — bu to‘rtburchak» to‘g‘ri gap. Shuning uchun ikkinchi yarmi kerak: B ni A kutilgan har qanday joyga bersak, u yerdagi kod to‘g‘ri ishlashda davom etadimi? 1-bobning 1.4-bo‘limidan bilamizki, `public` meros aynan shunga ruxsat beradi. Demak, biz kompilyatorga «A bilan ishlaydigan har qanday kod B bilan ham ishlaydi» deb va’da beramiz. Bu va’da gap tuzishdan kuchliroq talab.

Bu talabni ilmiy adabiyotda Liskov o‘rniga qo‘yish tamoyili (Liskov substitution principle) deyiladi. Nomini eslab qolish shart emas, mazmuni muhim: hosila obyekt bazaviy obyektning o‘rniga qo‘yilganda hech kim farqni sezib, aldanib qolmasligi kerak.

### 6.2. Kompozitsiya: «ichida bor»

Avtomobil va dvigatel misolini kodda ko‘ramiz. Avval noto‘g‘ri variant:

**1-misol.** **`Avtomobil : public Dvigatel`**

```cpp
#include <iostream>
#include <string>

class Dvigatel {
public:
    explicit Dvigatel(int quvvat) : quvvat_(quvvat) {}
    int quvvat() const { return quvvat_; }
    void tamirla() { std::cout << "Dvigatel ta’mirlandi (" << quvvat_ << " o.k.)\n"; }

private:
    int quvvat_;
};

class Avtomobil : public Dvigatel {
public:
    Avtomobil(const std::string& model, int quvvat) : Dvigatel(quvvat), model_(model) {}
    std::string model() const { return model_; }

private:
    std::string model_;
};

void dvigatelSexi(Dvigatel& d) {        // sex faqat dvigatellarni qabul qiladi
    d.tamirla();
}

int main() {
    Avtomobil a("Cobalt", 106);
    std::cout << a.model() << ": " << a.quvvat() << " o.k.\n";
    dvigatelSexi(a);                     // butun avtomobil sexga kirdi
    return 0;
}
```

Natija:

```text
Cobalt: 106 o.k.
Dvigatel ta’mirlandi (106 o.k.)
```

Hammasi kompilyatsiya bo‘ldi va ishladi. Lekin `dvigatelSexi(a)` qatoriga qarang: dvigatellar sexi butun avtomobilni dvigatel sifatida qabul qildi. Kompilyator bunga ruxsat berdi, chunki biz o‘zimiz «avtomobil — bu dvigatel» deb yozdik. Bundan tashqari, `Avtomobil` ning ochiq interfeysiga dvigatelning hamma funksiyalari aralashib ketdi: `a.quvvat()` — avtomobilning quvvatimi yoki dvigatelningmi? Ikkinchi dvigatelli gibrid avtomobil kerak bo‘lsa-chi? Ikki marta `Dvigatel` dan meros olib bo‘lmaydi.

To‘g‘ri variant — dvigatelni avtomobilning maydoni qilish:

**2-misol. Kompozitsiya**

```cpp
#include <iostream>
#include <string>

class Dvigatel {
public:
    explicit Dvigatel(int quvvat) : quvvat_(quvvat) {}
    int quvvat() const { return quvvat_; }

private:
    int quvvat_;
};

class Avtomobil {
public:
    Avtomobil(const std::string& model, int quvvat) : model_(model), dvigatel_(quvvat) {}
    std::string model() const { return model_; }
    int dvigatelQuvvati() const { return dvigatel_.quvvat(); }  // faqat keraklisi ochiladi

private:
    std::string model_;
    Dvigatel dvigatel_;          // avtomobil ICHIDA dvigatel bor
};

int main() {
    Avtomobil a("Cobalt", 106);
    std::cout << a.model() << ": " << a.dvigatelQuvvati() << " o.k.\n";
    return 0;
}
```

Natija:

```text
Cobalt: 106 o.k.
```

Bir sinfning obyektini boshqa sinf ichida maydon sifatida saqlash kompozitsiya deyiladi. Bu «has-a» munosabati: avtomobilda dvigatel bor. Siz uni 1-darsdan beri ishlatib kelasiz: `std::string` maydonli har bir sinf kompozitsiya.

Xotirada ikkala variant deyarli bir xil ko‘rinadi: ikkalasida ham dvigatel avtomobil obyektining ichida yotadi (1-bob, 1.3 ni 4-bobdagi a’zo obyekt bilan solishtiring). Farq faqat kompilyatorga nima va’da qilinganida. Kompozitsiyada avtomobil dvigatel kutilgan joyga sig‘maydi va avtomobil dvigatelning qaysi imkoniyatlarini tashqariga ochishni o‘zi tanlaydi.

### 6.3. Kvadrat to‘rtburchakmi?

Geometriyada kvadrat — to‘rtburchakning xususiy holi. Shuning uchun `Kvadrat : public Tortburchak` tabiiy ko‘rinadi. `Tortburchak` ning eni va bo‘yi alohida o‘zgaradi. Kvadratda esa ular har doim teng bo‘lishi kerak, buni kvadrat o‘z setterlarida ta’minlaydi:

**3-misol. Kvadrat to‘rtburchak kutilgan funksiyada**

```cpp
#include <iostream>

class Tortburchak {
public:
    Tortburchak(double en, double boy) : en_(en), boy_(boy) {}
    void enniOrnat(double en) { en_ = en; }
    void boyniOrnat(double boy) { boy_ = boy; }
    double en() const { return en_; }
    double boy() const { return boy_; }
    double yuza() const { return en_ * boy_; }

private:
    double en_;
    double boy_;
};

class Kvadrat : public Tortburchak {
public:
    explicit Kvadrat(double tomon) : Tortburchak(tomon, tomon) {}
    void enniOrnat(double x) { Tortburchak::enniOrnat(x); Tortburchak::boyniOrnat(x); }
    void boyniOrnat(double x) { Tortburchak::enniOrnat(x); Tortburchak::boyniOrnat(x); }
};

// Xona rejasini chizuvchi dastur: xonani eni bo‘yicha ikki baravar kengaytiradi
void kengaytir(Tortburchak& t) {
    double eskiYuza = t.yuza();
    t.enniOrnat(t.en() * 2);
    std::cout << "Yuza " << eskiYuza << " dan " << t.yuza() << " ga o‘zgardi\n";
}

int main() {
    Kvadrat k(3);
    k.enniOrnat(4);                       // Kvadrat::enniOrnat — 4x4
    std::cout << "k: " << k.en() << "x" << k.boy() << "\n";

    kengaytir(k);                         // Tortburchak::enniOrnat — ?
    std::cout << "k: " << k.en() << "x" << k.boy() << "\n";
    return 0;
}
```

Natija:

```text
k: 4x4
Yuza 16 dan 32 ga o‘zgardi
k: 8x4
```

Kvadrat o‘z qoidasini to‘g‘ri himoya qildi, lekin faqat o‘z nomi bilan chaqirilganda. `kengaytir` uni to‘rtburchak sifatida oldi va `Tortburchak::enniOrnat` ni chaqirdi (5-bob, 5.6). Natijada 8x4 o‘lchamli «kvadrat» paydo bo‘ldi. Obyektning invarianti buzildi va buni hech kim sezmadi.

Bu yerda «virtual funksiya ishlatilmagani uchun shunday bo‘ldi» deb o‘ylash xato. 6-darsda `enniOrnat` ni `virtual` qilsangiz, kvadrat qolmaydi, lekin endi `kengaytir` aldanadi: u faqat enini ikki baravar oshiryapman, yuza ham ikki baravar bo‘ladi deb kutadi, lekin yuza to‘rt baravar oshadi. Muammo til vositasida emas, va’dada. To‘rtburchak «eni va bo‘yi bir-biridan mustaqil o‘zgaradi» deb va’da beradi. Kvadrat bu va’dani bajara olmaydi. Demak, kvadrat geometriyada to‘rtburchak bo‘lsa ham, bu dasturda `Tortburchak` emas.

Yechimlar bir nechta va ularning hammasi «kvadrat to‘rtburchakdan meros olmaydi» degan xulosaga keladi: ikkalasi umumiy `Shakl` dan alohida hosila bo‘ladi; yoki to‘rtburchak o‘zgarmas qilinadi (setterlar yo‘q, faqat yangi obyekt yaratish), shunda «o‘zgartirish» va’dasi yo‘qoladi; yoki kvadrat alohida sinf, unda `Tortburchak` ga aylantiruvchi funksiya bo‘ladi.

### 6.4. Stek ro‘yxatmi?

3-bobda stekni `private` meros bilan yozgan edik. Agar talaba bu yerda `public` meros tanlasa nima bo‘ladi?

**4-misol.** **`Stek : public Royxat`**

```cpp
#include <iostream>

class Royxat {
public:
    void oxirigaQosh(int x) { a_[soni_++] = x; }
    int oxiridanOl() { return a_[--soni_]; }
    void ornigaQoy(int i, int x) { a_[i] = x; }
    int soni() const { return soni_; }

private:
    int a_[100] = {};
    int soni_ = 0;
};

class Stek : public Royxat {
public:
    void qosh(int x) { oxirigaQosh(x); }
    int ol() { return oxiridanOl(); }
    bool bosh() const { return soni() == 0; }
};

int main() {
    Stek tarix;                 // brauzer tarixi: oxirgi ochilgan sahifa tepada
    tarix.qosh(1);
    tarix.qosh(2);
    tarix.qosh(3);
    tarix.ornigaQoy(0, 99);     // stek uchun ma’nosiz amal, lekin ruxsat bor
    while (!tarix.bosh()) {
        std::cout << tarix.ol() << " ";
    }
    std::cout << "\n";
    return 0;
}
```

Natija:

```text
3 2 99
```

Stekning butun mohiyati — faqat tepasiga murojaat. `public` meros esa unga ro‘yxatning barcha imkoniyatlarini, jumladan o‘rtadagi elementni o‘zgartirishni ham berib qo‘ydi. Endi stekdan foydalanayotgan kod uning qoidasiga amal qilishiga hech kim kafolat bermaydi. Bundan tashqari, stekni ro‘yxat kutgan har qanday funksiyaga berish mumkin.

To‘g‘ri yechim — kompozitsiya: stek ichida ro‘yxat maydoni, tashqariga faqat `qosh`, `ol`, `bosh`. Bu 3-bobdagi `private` meros bilan bir xil natija beradi, lekin o‘qish osonroq va ichki ro‘yxatni keyinchalik boshqa tuzilmaga (masalan, 10-darsdagi `std::vector` ga) almashtirish istalgan paytda mumkin.

Standart kutubxonaning o‘zi ham shunday qiladi: `std::stack` ichida boshqa konteyner saqlaydi, undan meros olmaydi. Buni 10–12-darslarda ko‘rasiz.

### 6.5. Kodni qayta ishlatish uchun meros

Uchinchi keng tarqalgan xato motivning o‘zida. Talaba `Sana` sinfida yaxshi funksiyalar (kunlar farqi, formatlash) borligini ko‘radi va `Talaba` da tug‘ilgan sana kerak bo‘lgani uchun `class Talaba : public Shaxs, public Sana` yozadi. Endi talabani sana kutilgan joyga berish mumkin, `t.yil()` talabaning tug‘ilgan yilimi yoki o‘qishga kirgan yilimi — noma’lum, ikkinchi sana (o‘qishga kirgan sana) kerak bo‘lganda esa ierarxiya qulaydi.

Merosxo‘rlikning maqsadi kodni qayta ishlatish emas, turlarni bir-biriga bog‘lash. Kodni qayta ishlatish uning foydali yon ta’siri. Kodni qayta ishlatishning asosiy vositasi — kompozitsiya va oddiy funksiyalar: talabada `Sana tugilgan_;` maydoni bo‘lsin.

Yana bir kuzatuv: chuqur ierarxiyalar (beshta-oltita daraja) amalda kamdan-kam o‘zini oqlaydi. Har bir daraja o‘quvchiga yana bir sinfni yodda tutishni talab qiladi, chunki obyekt nima qilishini tushunish uchun butun zanjir bo‘ylab yuqoriga ko‘tarilish kerak. Agar ierarxiyangiz uch darajadan oshib ketsa, to‘xtab qayta o‘ylang.

### 6.6. Qaror qabul qilish tartibi

Ikki sinf `A` va `B` orasidagi munosabatni tanlashda quyidagi savollarni ketma-ket bering:

| Savol                                                                                             | «Ha» bo‘lsa                         | «Yo‘q» bo‘lsa                         |
| ------------------------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------------- |
| 1. `B` ichida `A` bormi yoki `B` `A` dan foydalanadimi?                                           | Kompozitsiya (maydon) yoki parametr | 2-savolga                             |
| 2. «Har bir `B` — bu `A`» gapi to‘g‘rimi?                                                         | 3-savolga                           | Bog‘lamang yoki kompozitsiya          |
| 3. `A` bilan ishlaydigan har qanday kod `B` bilan ham to‘g‘ri ishlaydimi (va’dalar buzilmaydimi)? | `public` meros                      | Kompozitsiya yoki umumiy bazaviy sinf |
| 4. Faqat kodni qayta ishlatish uchun bog‘lamoqchimisiz?                                           | Kompozitsiya yoki erkin funksiya    | —                                     |

Shubha bo‘lsa, kompozitsiyani tanlang. Kompozitsiyadan merosga keyinroq o‘tish oson, chunki sinfning tashqi interfeysi o‘zgarmaydi. Merosdan kompozitsiyaga o‘tish qiyin: hosilani bazaviy sinf o‘rnida ishlatayotgan barcha kodni topib o‘zgartirish kerak.

Bu ehtiyotkorlik merosxo‘rlikdan voz kechish degani emas. To‘g‘ri tanlangan ierarxiya (shaxs va uning turlari, hisob va uning turlari, 7-bobdagi kabi) kodni qisqartiradi va dasturni tushunarli qiladi. 6–7-darslarda ko‘rasizki, polimorfizm va interfeyslar aynan to‘g‘ri tanlangan `public` meros ustiga quriladi.

### Bob bo‘yicha xulosa

`public` meros «B — bu A» va «A bilan ishlaydigan har qanday kod B bilan ham to‘g‘ri ishlaydi» degan va’da. Faqat birinchi yarmini tekshirish yetarli emas: kvadrat geometriyada to‘rtburchak, lekin o‘zgaruvchan `Tortburchak` ning va’dasini bajara olmaydi va uning invarianti to‘rtburchak kutgan funksiyada buziladi. «Ichida bor» (has-a) munosabati kompozitsiya, ya’ni maydon bilan ifodalanadi: avtomobilda dvigatel bor, stekda ro‘yxat bor. Kompozitsiyada sinf boshqa sinfning faqat kerakli imkoniyatlarini ochadi va ichki tuzilmani keyin almashtirish oson. Merosning maqsadi kodni qayta ishlatish emas, turlarni bog‘lash. Shubha bo‘lsa, kompozitsiya tanlanadi, ierarxiyalar sayoz saqlanadi.

### Nazorat savollari

1. «Is-a» sinovining ikki yarmi nima? Nima uchun birinchi yarmi yetarli emas?
2. 1-misoldagi `Avtomobil : public Dvigatel` qaroridan kelib chiqadigan uchta muammoni sanang.
3. Kompozitsiya nima? 1-darsdan beri yozgan qaysi sinflaringiz kompozitsiyaga misol?
4. 3-misolda kvadratning invarianti qanday buzildi? Nima uchun `enniOrnat` ni 6-darsda `virtual` qilish muammoni hal qilmaydi?
5. 4-misoldagi stekka `public` meros qanday ortiqcha imkoniyatlar berdi? Kompozitsiya yechimi 3-bobdagi `private` merosdan nimasi bilan yaxshi?
6. Nima uchun «shubha bo‘lsa, kompozitsiyani tanlang» deyiladi? Kompozitsiyadan merosga va merosdan kompozitsiyaga o‘tishning qiyinligini solishtiring.

### Amaliy topshiriqlar

1. (Oson) 4-misoldagi `Stek` ni kompozitsiya bilan qayta yozing. `tarix.ornigaQoy(0, 99);` qatori endi qanday xato berishini tekshiring.
2. (Oson) Quyidagi juftliklar uchun meros, kompozitsiya yoki hech qanday bog‘lanishdan birini tanlang (bir jumla bilan asoslang): `Universitet`–`Fakultet`, `Talaba`–`Magistrant`, `Telefon`–`Kamera`, `Fayl`–`MatnliFayl`, `Buyurtma`–`Mijoz`, `Doira`–`Ellips`.
3. (O‘rta) 3-misoldagi muammoni `Shakl` bazaviy sinfi bilan hal qiling: `Tortburchak` va `Kvadrat` undan alohida hosila bo‘lsin. `kengaytir` funksiyasi endi faqat `Tortburchak` ni qabul qiladi. Kvadratni kengaytirmoqchi bo‘lsangiz nima qilasiz?
4. (O‘rta) `Sana` sinfini (kun, oy, yil, `chiqar()`) yozing va `Talaba` da tug‘ilgan sana va o‘qishga kirgan sana — ikkita kompozitsiya maydoni bo‘lsin. Shu vazifani `Talaba : public Sana` bilan bajarishga urinib ko‘ring va qayerda to‘xtab qolganingizni yozing.
5. (Injenerlik) Universitet tizimida `Talaba` va `Sportchi` bor. Ba’zi talabalar sportchi, ba’zi sportchilar esa talaba emas. Talaba sportchi bo‘lib qolishi yoki sportni tashlashi mumkin. Merosga asoslangan ikki variantni (`SportchiTalaba : public Talaba` va ko‘p sinfdan meros) va kompozitsiyaga asoslangan bir variantni (`Talaba` ichida sport ma’lumoti) solishtiring. Har biri uchun «talaba sportni tashladi» holatini qanday amalga oshirasiz? Tanlovingizni asoslang.
6. (Injenerlik) `Ellips` (ikki yarim o‘q, ikkalasini alohida o‘zgartirish mumkin) va `Doira` uchun 3-misoldagidek `Doira : public Ellips` ni yozing va doiraning invariantini buzadigan funksiya toping. So‘ng `Ellips` va `Doira` o‘zgarmas (setterlarsiz) bo‘lsa, muammo qolishini yoki yo‘qolishini kodda tekshiring va tushuntiring.

## 7-bob. Kompleks loyiha: bank hisoblari

### Bobning maqsadi

Bankda bir necha turdagi hisob bor. Jamg‘arma hisobiga oyiga foiz qo‘shiladi, lekin undan oyiga faqat ikki marta pul yechish mumkin. Kredit hisobidan limitgacha qarzga pul olish mumkin, qarzga esa foiz yoziladi. Ularning hammasida raqam, egasi, balans, pul qo‘yish va yechish bor va eng muhimi, hammasida balans qoidaga zid holatga tushmasligi kerak. Bu qoidani har bir turda alohida yozmasdan, bitta joyda qanday ushlab turamiz? Bu bobda shu darsning barcha vositalari — umumiy qismni ajratish, `protected` funksiya, konstruktor zanjiri, qayta aniqlash va kompozitsiya — bitta loyihada ishlaydi. Bob oxirida loyihada ataylab qoldirilgan teshikni topamiz: u keyingi darsga ko‘prik bo‘ladi.

Loyihani o‘qiyotganda har bir sinf va funksiya uchun o‘zingizga ikki savol bering: bu shu darsning qaysi bobidagi qaror va uning muqobili nima edi?

### 7.1. Vazifa

1. Har bir hisobning raqami, egasi va balansi bor (so‘mda, butun son). Pul qo‘yish va yechish faqat musbat summa bilan.
2. Oddiy holatda balans manfiy bo‘lmaydi. Kredit hisobida balans limitgacha manfiy bo‘lishi mumkin, undan pastga — yo‘q. Bu qoida hech qanday holatda buzilmasligi kerak.
3. Jamg‘arma hisobi: yillik foiz (oy oxirida oylik ulushi qo‘shiladi) va oyiga yechishlar soni bo‘yicha limit.
4. Kredit hisobi: kredit limiti va qarzga yillik foiz (oy oxirida yoziladi).
5. Har bir amal jurnalga (ekranga) yoziladi, rad etilgan amal sababi bilan.
6. Mijozda bitta jamg‘arma va bitta kredit hisobi bor. Mijoz o‘zining sof mablag‘ini (barcha hisoblar yig‘indisi) ko‘ra oladi.
7. Bank hisobini nusxalab bo‘lmaydi: bir hisobning ikki nusxasi ikki xil balans bilan yashashi mumkin emas.
8. Dastur istalgan paytda nechta hisob ochiq ekanini ayta olsin, oxirida bu son nol bo‘lsin.

### 7.2. Loyiha va qarorlar

Ierarxiya:

```text
                 Hisob
               ↗       ↖
   JamgarmaHisobi     KreditHisobi

   Mijoz ──(ichida)──► JamgarmaHisobi, KreditHisobi
```

Har bir qaror va u qaysi bobga tayanishi:

| Qaror                                                                      | Sabab                                                                       | Bob           |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------- |
| Raqam, egasi, balans, `pulQoy`, `yechish`, jurnal — `Hisob` da             | Barcha hisoblar uchun bir xil ma’noda to‘g‘ri                               | 1-bob, 1.7    |
| `balans_` — `private`, hosilalar uchun `protected balansniOzgartir`        | Balans qoidasi faqat bitta funksiyada; hosila sinf uni aylanib o‘ta olmaydi | 2-bob, 2.4    |
| Kredit qoidasi `minBalans` konstruktor parametri orqali                    | Hosila sinf bazaviy tekshiruvni o‘zgartirmaydi, unga ma’lumot beradi        | 4-bob, 4.7    |
| Hosila konstruktorlari `: Hisob(...)` ni chaqiradi                         | Har bir sinf o‘z qismini o‘zi quradi                                        | 4-bob, 4.3    |
| `JamgarmaHisobi::yechish` limitni tekshirib, `Hisob::yechish` ni chaqiradi | Takrorlamasdan kengaytirish                                                 | 5-bob, 5.2    |
| `chiqar()` har bir hosilada qayta aniqlangan                               | Bir xil buyruq, turli bajarilish                                            | 5-bob, 5.1    |
| `Mijoz` hisoblardan meros olmaydi, ularni ichida saqlaydi                  | Mijoz hisob emas, mijozda hisob bor                                         | 6-bob, 6.2    |
| Nusxalash `= delete`                                                       | Talab 7; hosilalar ham avtomatik nusxalanmaydi                              | 4-dars, 7-bob |
| `static` hisoblagich `Hisob` da                                            | Hamma turdagi hisoblar bitta joyda sanaladi                                 | 4-dars, 2-bob |

Eng qiziq qaror — kredit qoidasi. Birinchi xayolga kelgan yo‘l: `KreditHisobi` da `yechish` ni qayta aniqlab, balans tekshiruvini o‘zgacha yozish. Lekin `Hisob::yechish` ichidagi tekshiruv baribir «balans manfiy bo‘lmasin» deydi, uni hosiladan o‘zgartirib bo‘lmaydi. Uni chetlab o‘tish uchun `balans_` ni `protected` qilish kerak bo‘lardi — va 2-bobdagi muammo qaytadi. Shuning uchun qoidani ma’lumotga aylantirdik: `Hisob` «balans `minBalans_` dan kam bo‘lmasin» deb tekshiradi, oddiy hisoblar unga 0, kredit hisobi esa `-limit` beradi. Tekshiruv bitta joyda qoldi, hosila sinf esa uni faqat sozladi.

### 7.3. Dastur

**1-misol. Bank hisoblari**

```cpp
#include <iostream>
#include <string>

// ===================== Hisob: barcha hisoblar uchun umumiy qism =====================
class Hisob {
public:
    Hisob(const std::string& raqam, const std::string& egasi, long long minBalans)
        : raqam_(raqam), egasi_(egasi), balans_(0), minBalans_(minBalans) {
        ++ochiq_;
    }
    ~Hisob() { --ochiq_; }

    Hisob(const Hisob&) = delete;              // bank hisobini nusxalab bo‘lmaydi
    Hisob& operator=(const Hisob&) = delete;

    std::string raqam() const { return raqam_; }
    std::string egasi() const { return egasi_; }
    long long balans() const { return balans_; }
    static int ochiqHisoblar() { return ochiq_; }

    bool pulQoy(long long summa) {
        if (summa <= 0) {
            radEtish("summa musbat bo‘lishi kerak");
            return false;
        }
        return balansniOzgartir(summa, "pul qo‘yildi");
    }

    bool yechish(long long summa) {
        if (summa <= 0) {
            radEtish("summa musbat bo‘lishi kerak");
            return false;
        }
        return balansniOzgartir(-summa, "pul yechildi");
    }

    void chiqar() const {
        std::cout << "  [" << raqam_ << "] " << egasi_ << ": " << balans_ << " so‘m";
    }

protected:
    // Hosila sinflar balansni faqat shu funksiya orqali o‘zgartiradi.
    // Invariant: balans hech qachon minBalans_ dan kam bo‘lmaydi.
    bool balansniOzgartir(long long ozgarish, const std::string& izoh) {
        if (balans_ + ozgarish < minBalans_) {
            radEtish("mablag‘ yetarli emas");
            return false;
        }
        balans_ += ozgarish;
        std::cout << "  " << raqam_ << ": " << (ozgarish > 0 ? "+" : "") << ozgarish
                  << " (" << izoh << "), balans " << balans_ << "\n";
        return true;
    }

    void radEtish(const std::string& sabab) const {
        std::cout << "  " << raqam_ << ": rad etildi — " << sabab << "\n";
    }

private:
    std::string raqam_;
    std::string egasi_;
    long long balans_;
    long long minBalans_;
    inline static int ochiq_ = 0;
};

// ===================== Jamg‘arma hisobi: foiz va oylik yechish limiti =====================
class JamgarmaHisobi : public Hisob {
public:
    JamgarmaHisobi(const std::string& raqam, const std::string& egasi,
                   int yillikFoiz, int oylikLimit)
        : Hisob(raqam, egasi, 0), yillikFoiz_(yillikFoiz), oylikLimit_(oylikLimit) {}

    bool yechish(long long summa) {
        if (buOyYechildi_ >= oylikLimit_) {
            radEtish("oylik yechish limiti (" + std::to_string(oylikLimit_) + ")");
            return false;
        }
        if (!Hisob::yechish(summa)) {
            return false;
        }
        ++buOyYechildi_;
        return true;
    }

    void oyYakuni() {
        long long foiz = balans() * yillikFoiz_ / 1200;
        if (foiz > 0) {
            balansniOzgartir(foiz, "oylik foiz");
        }
        buOyYechildi_ = 0;
    }

    void chiqar() const {
        Hisob::chiqar();
        std::cout << ", jamg‘arma " << yillikFoiz_ << "%, bu oy yechildi "
                  << buOyYechildi_ << "/" << oylikLimit_ << "\n";
    }

private:
    int yillikFoiz_;
    int oylikLimit_;
    int buOyYechildi_ = 0;
};

// ===================== Kredit hisobi: limitgacha minusga kirish mumkin =====================
class KreditHisobi : public Hisob {
public:
    KreditHisobi(const std::string& raqam, const std::string& egasi,
                 long long limit, int yillikFoiz)
        : Hisob(raqam, egasi, -limit), limit_(limit), yillikFoiz_(yillikFoiz) {}

    long long qarz() const { return balans() < 0 ? -balans() : 0; }

    void oyYakuni() {
        long long foiz = qarz() * yillikFoiz_ / 1200;
        if (foiz > 0) {
            balansniOzgartir(-foiz, "kredit foizi");
        }
    }

    void chiqar() const {
        Hisob::chiqar();
        std::cout << ", kredit limiti " << limit_ << ", qarz " << qarz() << "\n";
    }

private:
    long long limit_;
    int yillikFoiz_;
};

// ===================== Mijoz: hisoblar mijozning ICHIDA (kompozitsiya) =====================
class Mijoz {
public:
    Mijoz(const std::string& ism, const std::string& jRaqam, const std::string& kRaqam)
        : ism_(ism),
          jamgarma_(jRaqam, ism, 18, 2),
          kredit_(kRaqam, ism, 5000000, 24) {}

    JamgarmaHisobi& jamgarma() { return jamgarma_; }
    KreditHisobi& kredit() { return kredit_; }

    void chiqar() const {
        std::cout << "Mijoz: " << ism_ << ", sof mablag‘: "
                  << jamgarma_.balans() + kredit_.balans() << " so‘m\n";
        jamgarma_.chiqar();
        kredit_.chiqar();
    }

private:
    std::string ism_;
    JamgarmaHisobi jamgarma_;
    KreditHisobi kredit_;
};

// Istalgan ikki hisob orasida pul o‘tkazish: faqat Hisob ni biladi
bool otkazish(Hisob& dan, Hisob& ga, long long summa) {
    if (!dan.yechish(summa)) {
        return false;
    }
    return ga.pulQoy(summa);
}

int main() {
    {
        Mijoz m("Madina Karimova", "J-1001", "K-2001");
        std::cout << "Ochiq hisoblar: " << Hisob::ochiqHisoblar() << "\n\n";

        JamgarmaHisobi& j = m.jamgarma();
        KreditHisobi& k = m.kredit();

        std::cout << "--- 1-oy ---\n";
        j.pulQoy(3000000);
        j.pulQoy(-500);
        j.yechish(500000);
        j.yechish(4000000);
        j.yechish(200000);
        j.yechish(100000);
        k.yechish(4000000);
        k.yechish(2000000);
        j.oyYakuni();
        k.oyYakuni();
        m.chiqar();

        std::cout << "\n--- 2-oy ---\n";
        j.yechish(300000);
        j.yechish(300000);
        j.yechish(300000);
        std::cout << "Kredit qarzini jamg‘armadan yopamiz:\n";
        otkazish(j, k, 1000000);
        m.chiqar();
    }
    std::cout << "\nMijoz blokdan chiqdi. Ochiq hisoblar: " << Hisob::ochiqHisoblar() << "\n";
    return 0;
}
```

Natija:

```text
Ochiq hisoblar: 2

--- 1-oy ---
  J-1001: +3000000 (pul qo‘yildi), balans 3000000
  J-1001: rad etildi — summa musbat bo‘lishi kerak
  J-1001: -500000 (pul yechildi), balans 2500000
  J-1001: rad etildi — mablag‘ yetarli emas
  J-1001: -200000 (pul yechildi), balans 2300000
  J-1001: rad etildi — oylik yechish limiti (2)
  K-2001: -4000000 (pul yechildi), balans -4000000
  K-2001: rad etildi — mablag‘ yetarli emas
  J-1001: +34500 (oylik foiz), balans 2334500
  K-2001: -80000 (kredit foizi), balans -4080000
Mijoz: Madina Karimova, sof mablag‘: -1745500 so‘m
  [J-1001] Madina Karimova: 2334500 so‘m, jamg‘arma 18%, bu oy yechildi 0/2
  [K-2001] Madina Karimova: -4080000 so‘m, kredit limiti 5000000, qarz 4080000

--- 2-oy ---
  J-1001: -300000 (pul yechildi), balans 2034500
  J-1001: -300000 (pul yechildi), balans 1734500
  J-1001: rad etildi — oylik yechish limiti (2)
Kredit qarzini jamg‘armadan yopamiz:
  J-1001: -1000000 (pul yechildi), balans 734500
  K-2001: +1000000 (pul qo‘yildi), balans -3080000
Mijoz: Madina Karimova, sof mablag‘: -2345500 so‘m
  [J-1001] Madina Karimova: 734500 so‘m, jamg‘arma 18%, bu oy yechildi 2/2
  [K-2001] Madina Karimova: -3080000 so‘m, kredit limiti 5000000, qarz 3080000

Mijoz blokdan chiqdi. Ochiq hisoblar: 0
```

### 7.4. Natijani o‘qiymiz

1-oydagi har bir qator bitta talabni tekshiradi. Manfiy summa rad etildi (1-talab). Balansdan katta yechish rad etildi va balans o‘zgarmadi (2-talab). To‘rtinchi urinish (100 000) oylik limitga urildi (3-talab): e’tibor bering, rad etilgan 4 000 000 lik urinish limitni «yemadi», chunki `buOyYechildi_` faqat `Hisob::yechish` muvaffaqiyatli bo‘lganda oshadi. Kredit hisobidan 4 000 000 olindi va balans manfiyga o‘tdi, yana 2 000 000 esa limitdan oshgani uchun rad etildi: `Hisob` ning bitta tekshiruvi ikki xil qoidani to‘g‘ri bajardi.

Oy yakunida jamg‘armaga 2 300 000 × 18 / 1200 = 34 500 so‘m qo‘shildi, kreditga 4 000 000 × 24 / 1200 = 80 000 so‘m foiz yozildi. Ikkala yozuv ham `protected balansniOzgartir` orqali o‘tdi, ya’ni foiz ham balans qoidasidan qochib qutula olmaydi.

`m.chiqar()` har bir hisobning qayta aniqlangan `chiqar()` ini chaqirdi: umumiy qism `Hisob::chiqar` dan, qo‘shimcha ma’lumot hosiladan. Dastur oxirida `Mijoz` blokdan chiqdi, uning ichidagi ikki hisob yo‘q qilindi va hisoblagich nolga tushdi (8-talab). Har bir hisobning destruktori avval o‘z qismini, keyin `~Hisob` ni ishga tushirdi (4-bob).

### 7.5. Loyihadagi teshik

Endi 2-oyga qarang. Jamg‘armadan ikki marta pul yechildi, uchinchisi limit tufayli rad etildi. Shundan keyin `otkazish(j, k, 1000000)` chaqirildi va jamg‘armadan yana 1 000 000 yechildi. Natijada «bu oy yechildi 2/2» deb turibdi, lekin aslida bu oy uch marta pul chiqdi. 3-talab buzildi.

Sababi 5-bobning 5.6-bo‘limida. `otkazish` faqat `Hisob&` ni biladi. Kompilyator `dan.yechish(summa)` uchun kompilyatsiya paytida `Hisob::yechish` ni tanladi. `JamgarmaHisobi::yechish` dagi limit tekshiruvi umuman ishlamadi.

Shu darsning vositalari bilan buni qanday tuzatish mumkin? Bir nechta yo‘l bor va hammasi yomon:

- `otkazish` ni har bir hisob turi uchun alohida yozish (`JamgarmaHisobi&`, `KreditHisobi&` parametrli). Yangi hisob turi qo‘shilganda har bir bunday funksiyani yana ko‘paytirish kerak.
- Limit tekshiruvini `Hisob` ga ko‘chirish. Lekin limit faqat jamg‘armaga tegishli — bu 1-bobning 1.7-bo‘limidagi xato (bazaviy sinfga hammaga tegishli bo‘lmagan narsani qo‘yish).
- `Hisob` da «hisob turi» maydonini saqlab, `yechish` ichida `if` bilan turini tekshirish. Bu bazaviy sinf o‘z hosilalarini bilishini talab qiladi va 1-bobning 1.6-bo‘limidagi eng muhim xususiyatni buzadi.

Bizga kerak bo‘lgan narsa: `Hisob&` orqali chaqirilganda ham obyektning haqiqiy turidagi `yechish` ishlashi. Aynan shu imkoniyatni C++ da virtual funksiyalar beradi va bu 6-darsning mavzusi. Shu teshik 6-darsda bitta kalit so‘z bilan yopiladi va siz nima uchun bu so‘z kerakligini allaqachon bilasiz.

### 7.6. Mustaqil kompleks topshiriqlar

1. (Oson) `h.chiqar()` ni chaqiradigan `void hisobotQatori(const Hisob& h)` erkin funksiyasini yozing va uni `j` va `k` bilan chaqiring. Natijada nima yetishmaydi? 5-bobning qaysi bo‘limi buni tushuntiradi?
2. (Oson) `main` ga `JamgarmaHisobi nusxa = m.jamgarma();` qatorini qo‘shing. Kompilyator xabarini o‘qing va 7-talab qaysi qaror bilan bajarilganini tushuntiring.
3. (O‘rta) `DepozitHisobi` ni qo‘shing: muddatli omonat, muddat tugaguncha (oylar soni) pul yechib bo‘lmaydi, `oyYakuni()` qolgan oylarni kamaytiradi va foiz qo‘shadi. `Hisob` ga birorta qator qo‘shmasdan bajaring. Bu nima uchun mumkin bo‘ldi?
4. (O‘rta) `Mijoz` ga `bool qarzniYop()` funksiyasini qo‘shing: kredit qarzini jamg‘armadan, limitni hisobga olgan holda, iloji boricha yopsin. 7.5 dagi teshikdan qochish uchun `otkazish` o‘rniga nimani chaqirasiz?
5. (Injenerlik) Kredit foizi qarzni limitdan oshirib yuborishi mumkin bo‘lgan holatni toping (raqamlarni o‘zingiz tanlang) va dasturda tekshiring: `oyYakuni` da nima bo‘ladi? Bank nuqtai nazaridan qaysi xatti-harakat to‘g‘ri: foizni yozmaslik, qisman yozish yoki limitdan oshirib yozish? Tanlagan variantingizni balans invariantini buzmasdan qanday amalga oshirasiz? Qarorni yozma asoslang.
6. (Injenerlik) Hozir `Hisob` ning konstruktori `public`, ya’ni «oddiy hisob» ham ochish mumkin. Bankda oddiy hisob bo‘lmasa, uni qanday taqiqlaysiz (shu darsdagi vositalar bilan)? Bu qaror `JamgarmaHisobi` va `KreditHisobi` ga ta’sir qiladimi? 7-darsda «abstrakt sinf» nomi bilan shu g‘oya qaytib keladi.

### 7.7. Yakuniy nazorat savollari

1. `Hisob`, `JamgarmaHisobi`, `KreditHisobi` va `Mijoz` orasidagi munosabatlarni «is-a» va «has-a» bilan tavsiflang. `Mijoz` nima uchun hisobdan meros olmaydi?
2. Balans invarianti qaysi funksiyada tekshiriladi? Hosila sinf uni buzishga urinsa nima bo‘ladi? `balans_` `protected` bo‘lganda nima o‘zgarardi?
3. Kredit hisobi balansning manfiy bo‘lishiga qanday erishdi, holbuki `Hisob` ning tekshiruvi o‘zgartirilmagan?
4. `JamgarmaHisobi::yechish` qanday qadamlardan iborat? Nima uchun `buOyYechildi_` `Hisob::yechish` dan keyin oshiriladi, oldin emas?
5. Dastur oxirida obyektlar qaysi tartibda yo‘q qilinadi (`Mijoz`, uning maydonlari, har bir hisobning bazaviy qismi)?
6. 7.5 dagi teshik qayerdan paydo bo‘ldi? Uni shu dars vositalari bilan tuzatishning har bir yo‘li qaysi tamoyilni buzadi?

### Bob bo‘yicha xulosa

Bank hisoblari loyihasida umumiy qism (raqam, egasi, balans, jurnal) bitta `Hisob` sinfida, har bir hisob turi esa faqat o‘ziga xos qoidani qo‘shadi. Balans invarianti `private` maydon va yagona `protected` funksiya bilan himoyalangan, shuning uchun hosila sinflar va hatto foiz hisoblash ham uni buza olmaydi. Turli qoidalar tekshiruvni o‘zgartirish orqali emas, konstruktor orqali berilgan ma’lumot bilan ifodalandi. Hosila sinflar bazaviy konstruktorni chaqiradi, bazaviy funksiyalarni chaqirib kengaytiradi va `chiqar()` ni qayta aniqlaydi. Mijoz hisoblarni kompozitsiya orqali saqlaydi. Loyiha bitta muhim cheklovni ham ko‘rsatdi: bazaviy havola orqali chaqirilganda qayta aniqlangan funksiya ishlamaydi va hosila sinfning qoidasi chetlab o‘tiladi. Bu muammo 6-darsda virtual funksiyalar bilan hal qilinadi.
