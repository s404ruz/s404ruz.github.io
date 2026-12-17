---
title: "const a’zo funksiyalar, static a’zolar, friend funksiyalar"
subtitle: "Operatorlarni qayta yuklash"
course: "dasturlash-2"
kind: "mavzu"
number: 4
slug: "4-mavzu"
notionId: "305bf1d8-d31f-80cb-948c-e21d9d80c599"
updated: "2026-12-16T12:36:00.000Z"
---

### Mundarija

1. `const` a’zo funksiyalar. Getterni `const&` orqali chaqirib bo‘lmaydigan joy, va’da qavslardan keyin, `const` zanjiri, o‘zgarmas obyektlar, `const` va oddiy juftlik, `mutable`.
2. `static` a’zolar. Global hisoblagich muammosi, sinfga tegishli maydon, uning xotiradagi joyi va umri, `inline static`, nusxalashda adashadigan hisoblagich, sinf o‘zgarmaslari, `this` siz funksiyalar.
3. `friend` va inkapsulyatsiya chegarasi. Ikki sinfga tegishli funksiya, do‘st funksiya va do‘st sinf, do‘stlikni kim beradi, do‘st invariantni buza oladimi, qachon do‘st kerak emas.
4. Operatorlarni qayta yuklash. `operator+` — maxsus nomli funksiya, o‘zgartirib bo‘lmaydigan qoidalar, a’zo yoki tashqi operator, `+=` orqali `+`, unar `-` va `++`, butun son to‘lib ketishi.
5. Taqqoslash operatorlari. Invariant va `==`, oltita operator ikki formuladan, sanalarni taqqoslashdagi xato, bir-biriga mos taqqoslash, o‘z sinfimizni saralash.
6. Chiqarish va kiritish operatorlari. Nima uchun `&lt;&lt;` a’zo bo‘la olmaydi, to‘g‘ri imzo va zanjir, operator ichida nimani yozmaslik kerak, `&gt;&gt;` va noto‘g‘ri kiritish.
7. O‘zlashtirish operatori va uchlik qoidasi. Nusxa konstruktori yoki `operator=`, chuqur nusxa, `a = a` va xavfsiz tartib, nusxalashni taqiqlash, `[]` operatori.
8. Kompleks loyiha: olimpiada reestri — to‘liq interfeys. `const` getterlar, statik o‘zgarmaslar va hisoblagich, `&lt;&lt;` va `==`, xavfsiz `operator=`, `[]`, keyingi mavzuga ko‘prik.

---

## 1-bob. `const` a’zo funksiyalar

### Bobning maqsadi

3-darsning oxirida bitta noqulaylik ochiq qolgan edi: obyektni `const&` orqali olgan funksiya uning oddiy getterini ham chaqira olmaydi. Kompilyator funksiya obyektni o‘zgartirmasligini qayerdan bilishi kerak? Bu bobda shu savolga javob beramiz. A’zo funksiyani «o‘qish uchun» deb belgilash, bunday funksiyaning ichida nima mumkin va nima mumkin emasligi, `const` obyektlar, bir funksiyaning `const` va oddiy juftligi hamda `mutable` maydonlar ko‘rib chiqiladi.

Bobdan keyin har bir a’zo funksiyaga qarab, u `const` bo‘lishi kerakmi yoki yo‘qmi, aniq ayta olishingiz kerak. Bu C++ dasturchisi har kuni beradigan savol.

### 1.1. Getterni chaqirib bo‘lmaydigan joy

Talabalar ro‘yxatini chop etadigan funksiya yozyapmiz. Talaba katta obyekt (ismi satr), shuning uchun uni nusxalamaslik kerak. Funksiya talabani o‘zgartirmasligi ham kerak. 1-darsdan bilamizki, bu ikki talabni `const&` parametr bajaradi. Unda nima uchun quyidagi kod kompilyatsiya qilinmaydi?

**1-misol. Oddiy getter va** **`const&`** **parametr**

```cpp
#include <iostream>
#include <string>

class Talaba {
public:
    Talaba(const std::string& ism, int kurs) : ism_(ism), kurs_(kurs) {}

    std::string ismi() { return ism_; }
    int kursi() { return kurs_; }

private:
    std::string ism_;
    int kurs_;
};

void chopEtish(const Talaba& t) {
    std::cout << t.ismi() << ", " << t.kursi() << "-kurs\n";
}

int main() {
    Talaba t("Madina", 2);
    chopEtish(t);
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:17:24: error: passing ‘const Talaba’ as ‘this’ argument discards qualifiers [-fpermissive]
main.cpp:17:45: error: passing ‘const Talaba’ as ‘this’ argument discards qualifiers [-fpermissive]
```

Bu xabarni 3-darsning 7-bobida ko‘rgan edik. Endi uni oxirigacha tushunamiz. Har bir a’zo funksiyaga yashirin `this` ko‘rsatkichi uzatiladi (3-dars, 6-bob). `ismi()` uchun bu ko‘rsatkich `Talaba*` turida, ya’ni «o‘zgartirsa bo‘ladigan talaba manzili». Bizning qo‘limizda esa `const Talaba&` bor, ya’ni «o‘zgartirib bo‘lmaydigan talaba». Agar kompilyator bunday chaqiruvga ruxsat bersa, `ismi()` ichida `ism_ = "";` yozib qo‘yish mumkin bo‘lardi va `const` va’dasi buzilardi. Kompilyator funksiyaning ichiga qaramaydi, faqat e’loniga qaraydi. E’londa esa «bu funksiya obyektni o‘zgartirmaydi» degan va’da yo‘q.

Xabardagi «discards qualifiers» iborasi aynan shuni aytadi: chaqiruv `const` belgisini «tashlab yuborishi» kerak edi, kompilyator esa bunday qilmaydi.

### 1.2. Va’da qavslardan keyin yoziladi

Funksiya obyektni o‘zgartirmasligini kompilyatorga qanday aytamiz? Parametrlar qavsidan keyin `const` so‘zi yoziladi:

**2-misol.** **`const`** **a’zo funksiyalar**

```cpp
#include <iostream>
#include <string>

class Talaba {
public:
    Talaba(const std::string& ism, int kurs) : ism_(ism), kurs_(kurs) {}

    std::string ismi() const { return ism_; }
    int kursi() const { return kurs_; }

    void keyingiKurs() {              // obyektni o‘zgartiradi, const emas
        if (kurs_ < 4) {
            kurs_++;
        }
    }

private:
    std::string ism_;
    int kurs_;
};

void chopEtish(const Talaba& t) {
    std::cout << t.ismi() << ", " << t.kursi() << "-kurs\n";
}

int main() {
    Talaba t("Madina", 2);
    chopEtish(t);
    t.keyingiKurs();
    chopEtish(t);
    return 0;
}
```

Natija:

```text
Madina, 2-kurs
Madina, 3-kurs
```

O‘zgarish ikki so‘zdan iborat, lekin ma’nosi katta. `int kursi() const` e’loni endi funksiya imzosining bir qismi: «bu funksiya chaqirilgan obyektni o‘zgartirmaydi». Bunday funksiyani `const` a’zo funksiya deyiladi. Uning ichida `this` ning turi `const Talaba*` bo‘ladi, ya’ni u o‘zgarmas obyektni ko‘rsatadi. Shuning uchun uni `const&` orqali kelgan obyektda ham, oddiy obyektda ham chaqirish mumkin.

`keyingiKurs()` esa `const` emas va bo‘la olmaydi ham, chunki uning vazifasi obyektni o‘zgartirish. `chopEtish` ichida `t.keyingiKurs()` yozilsa, 1-misoldagi xato qaytadi. Aynan shu biz istagan narsa: o‘qish uchun berilgan obyektni o‘zgartirishga urinish kompilyatsiya bosqichidayoq to‘xtatiladi.

Funksiya sinfdan tashqarida ta’riflansa, `const` ikkala joyda ham yoziladi:

```cpp
class Talaba {
public:
    int kursi() const;                // e’lon
    // ...
};

int Talaba::kursi() const {           // ta’rif — const bu yerda ham bor
    return kurs_;
}
```

Ta’rifda `const` yozilmasa, kompilyator buni boshqa funksiya deb hisoblaydi va «`int Talaba::kursi()` sinfda e’lon qilinmagan» deb xato beradi. Bu xatoni birinchi ko‘rganda talabalar ko‘pincha hayron bo‘ladi: «e’lon qilingan-ku!». Yo‘q, e’lon qilingani `const` li funksiya edi.

### 1.3. Va’dani buzib bo‘lmaydi

Kimdir `const` deb belgilangan funksiyaning ichida maydonni o‘zgartirib qo‘ysa-chi? Masalan, «chop etilgan» degan belgini qo‘ymoqchi bo‘lsa:

**3-misol.** **`const`** **funksiya ichida maydonni o‘zgartirish**

```cpp
#include <string>

class Talaba {
public:
    Talaba(const std::string& ism) : ism_(ism) {}

    std::string ismi() const {
        sorovlar++;                   // necha marta so‘ralganini sanamoqchimiz
        return ism_;
    }

private:
    std::string ism_;
    int sorovlar = 0;
};

int main() {
    Talaba t("Madina");
    t.ismi();
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:8:9: error: increment of member ‘Talaba::sorovlar’ in read-only object
```

«Faqat o‘qiladigan obyektdagi `sorovlar` a’zosini o‘zgartirish». Funksiya ichida obyekt to‘liq faqat o‘qish uchun ko‘rinadi. Bu cheklov funksiyaning muallifi uchun ham ishlaydi: va’da berdingizmi, uni buza olmaysiz. Ko‘pincha bu xato getterga «yo‘l-yo‘lakay» ish qo‘shilganda chiqadi. Kompilyator shu bilan sizga eslatadi: bu getter endi faqat o‘qimayapti.

Hisoblagich misoli ataylab tanlandi, unga 1.7-bo‘limda qaytamiz.

### 1.4. `const` funksiya kimni chaqira oladi?

`const` funksiyaning ichidan boshqa a’zo funksiyani chaqirish kerak bo‘lsa-chi? Masalan, o‘rtacha bahoni hisoblaydigan funksiya yig‘indini hisoblaydigan yordamchi funksiyani chaqiradi:

**4-misol.** **`const`** **funksiyadan oddiy funksiyani chaqirish**

```cpp
class Baholar {
public:
    int yigindi() {                   // const yozish esdan chiqdi
        int s = 0;
        for (int i = 0; i < 5; i++) {
            s += baho[i];
        }
        return s;
    }

    double ortacha() const {
        return yigindi() / 5.0;
    }

private:
    int baho[5] = {5, 4, 5, 3, 4};
};

int main() {
    Baholar b;
    return b.ortacha() > 4 ? 0 : 1;
}
```

Kompilyator xabari:

```text
main.cpp:12:23: error: passing ‘const Baholar’ as ‘this’ argument discards qualifiers [-fpermissive]
```

`yigindi()` aslida hech narsani o‘zgartirmaydi, lekin buni e’lonida aytmagan. `ortacha()` ichida esa `this` o‘zgarmas obyektni ko‘rsatadi, shuning uchun undan faqat `const` funksiyalarni chaqirish mumkin. Yechim oddiy: `int yigindi() const`.

Bu misol `const` ning muhim xususiyatini ko‘rsatadi: u zanjir bo‘ylab tarqaladi. Bitta funksiyada `const` unutilsa, uni chaqiradigan barcha `const` funksiyalar ham kompilyatsiya qilinmaydi, ular esa o‘z navbatida `const&` parametrli funksiyalarni ishlatib bo‘lmas qiladi. Ba’zi talabalar bunga jahli chiqib, `const` ni hamma joydan olib tashlaydi. Bu noto‘g‘ri yo‘l. Yaxshisi, sinfni yozayotgandayoq o‘qiydigan funksiyalarni `const` qilish kerak. Keyin qo‘shish ancha qiyinroq, chunki zanjir allaqachon uzun bo‘lib qolgan bo‘ladi.

Qoidalarni bitta jadvalda yig‘amiz:

| `const` a’zo funksiya ichida                          | Mumkinmi?                                    |
| ----------------------------------------------------- | -------------------------------------------- |
| Maydonlarni o‘qish                                    | Ha                                           |
| Maydonlarni o‘zgartirish                              | Yo‘q (1.7-bo‘limdagi `mutable` dan tashqari) |
| Boshqa `const` a’zo funksiyani chaqirish              | Ha                                           |
| `const` bo‘lmagan a’zo funksiyani chaqirish           | Yo‘q                                         |
| Parametr sifatida kelgan boshqa obyektni o‘zgartirish | Parametr `const` emas bo‘lsa, ha             |

Oxirgi qatorga e’tibor bering. `const` faqat `this` ga tegishli, ya’ni funksiya chaqirilgan obyektga. Funksiyaga oddiy havola orqali boshqa obyekt berilsa, uni o‘zgartirish mumkin. Masalan, 3-dars loyihasidagi `yaxshiroqmi(Ishtirokchi& b)` funksiyasini `const` qilsak ham, `b` ochiq qoladi. Shuning uchun parametr ham `const Ishtirokchi&` bo‘lishi kerak.

### 1.5. O‘zgarmas obyektlar

Obyektning o‘zini `const` deb e’lon qilsak, u bilan nima qilish mumkin? Masalan, dasturda o‘zgarmasligi kerak bo‘lgan sana bor: universitet tashkil topgan kun.

**5-misol.** **`const`** **obyekt**

```cpp
#include <iostream>

class Sana {
public:
    Sana(int k, int o, int y) : kun(k), oy(o), yil(y) {}

    void chiqarish() const {
        std::cout << kun << "." << oy << "." << yil << "\n";
    }

    int yili() const { return yil; }

    void keyingiYil() { yil++; }

private:
    int kun, oy, yil;
};

int yoshi(const Sana& tashkilTopgan, int joriyYil) {
    return joriyYil - tashkilTopgan.yili();
}

int main() {
    const Sana tashkilTopgan(15, 9, 2021);
    tashkilTopgan.chiqarish();
    std::cout << "Universitet yoshi: " << yoshi(tashkilTopgan, 2026) << " yil\n";

    Sana muddat(1, 6, 2026);
    muddat.keyingiYil();              // oddiy obyekt — o‘zgartirish mumkin
    muddat.chiqarish();
    // tashkilTopgan.keyingiYil();    // xato: const obyekt
    return 0;
}
```

Natija:

```text
15.9.2021
Universitet yoshi: 5 yil
1.6.2027
```

`const` obyekt konstruktor orqali bir marta yaratiladi va shundan keyin u bilan faqat `const` funksiyalar orqali ishlash mumkin. Izohdagi satrni ochsangiz, 1-misoldagi xabar chiqadi. `const` obyektni konstruktorsiz yaratib bo‘lmaydi ham: keyin uni to‘ldirishning iloji yo‘q. 3-darsdagi konstruktor va initsializatsiya ro‘yxati shu yerda ham asqotdi.

Amalda `const` obyektni o‘zingiz kamdan-kam e’lon qilasiz. Ko‘pincha `const` obyekt bilan funksiyaning ichida, `const&` parametr orqali uchrashasiz (`yoshi` funksiyasi). Shuning uchun «`const` obyektda chaqirsa bo‘ladimi?» degan savol aslida «bu getterni `const&` parametrli funksiyada ishlata olamanmi?» degan savoldir.

Xotirada nima bo‘ladi? Hech narsa. `const` obyekt oddiy obyektdan bitta bayt ham farq qilmaydi, `const` a’zo funksiya esa oddiy funksiya kabi bir xil mashina buyruqlariga aylanadi. Bu tekshiruv 2-darsdagi `private` kabi faqat kompilyatsiya vaqtida ishlaydi. Dastur ishga tushgach, `const` haqida hech qanday ma’lumot qolmaydi. Demak `const` dasturni sekinlashtirmaydi, lekin u xotiradagi ma’lumotni himoya qiladigan qulf ham emas. U dasturchilar orasidagi kelishuvni kompilyator tekshiradigan qilib qo‘yadi.

### 1.6. Bir funksiya, ikki ko‘rinish

3-darsning 7-bobida getter yopiq maydonga oddiy havola qaytarsa, inkapsulyatsiya buzilishini ko‘rgan edik. Lekin ba’zan elementni joyida o‘zgartirish chindan kerak bo‘ladi, masalan, baholar jurnalida bitta bahoni tuzatish. Bitta funksiya o‘zgaruvchan obyekt uchun yozishga, o‘zgarmas obyekt uchun esa faqat o‘qishga ruxsat bera oladimi?

`const` funksiya imzoning bir qismi bo‘lgani uchun bir xil nomli ikki funksiya yozish mumkin: biri `const` bilan, biri usiz. Kompilyator obyektga qarab tanlaydi:

**6-misol.** **`const`** **va oddiy juftlik**

```cpp
#include <iostream>

class Jurnal {
public:
    int& baho(int i) {
        std::cout << "  [yozish uchun] ";
        return baholar[i];
    }

    int baho(int i) const {
        std::cout << "  [o‘qish uchun] ";
        return baholar[i];
    }

private:
    int baholar[3] = {4, 3, 5};
};

void korsatish(const Jurnal& j) {
    std::cout << j.baho(1) << "\n";
}

int main() {
    Jurnal j;
    j.baho(1) = 5;                    // oddiy obyekt: havola qaytadi, yozish mumkin
    std::cout << "\n";
    korsatish(j);                     // const havola: nusxa qaytadi
    return 0;
}
```

Natija:

```text
  [yozish uchun] 
  [o‘qish uchun] 5
```

`main` dagi `j` oddiy obyekt, shuning uchun kompilyator havola qaytaradigan versiyani tanladi va `j.baho(1) = 5` jurnalning ichidagi elementni o‘zgartirdi. `korsatish` ichida esa `j` faqat o‘qish uchun berilgan, shu sababli `const` versiya chaqirildi va u nusxa qaytardi. Unda `j.baho(1) = 5` yozib bo‘lmaydi: nusxaga qiymat berish mumkin emas.

Bu usul keyinroq qayta-qayta uchraydi. 7-bobda `[]` operatorini yozganda aynan shunday juftlik kerak bo‘ladi, standart kutubxonadagi konteynerlar ham shunday ishlaydi (10-dars).

### 1.7. Hisoblagich `const` funksiyada: `mutable`

3-misolga qaytamiz. Getter necha marta chaqirilganini sanash obyektning «ma’noli» holatini o‘zgartiradimi? Talabaning ismi ham, kursi ham o‘zgarmaydi. Hisoblagich esa ichki statistika. Bunday maydon uchun C++ da istisno bor: `mutable` deb belgilangan maydonni `const` funksiya ichida ham o‘zgartirish mumkin.

**7-misol.** **`mutable`** **hisoblagich**

```cpp
#include <iostream>
#include <string>

class Talaba {
public:
    Talaba(const std::string& ism) : ism_(ism) {}

    std::string ismi() const {
        sorovlar++;                   // mutable — const funksiyada ham ruxsat
        return ism_;
    }

    int sorovlarSoni() const { return sorovlar; }

private:
    std::string ism_;
    mutable int sorovlar = 0;
};

void salomlashish(const Talaba& t) {
    std::cout << "Salom, " << t.ismi() << "!\n";
}

int main() {
    Talaba t("Madina");
    salomlashish(t);
    salomlashish(t);
    std::cout << t.ismi() << " haqida " << t.sorovlarSoni() << " marta so‘raldi\n";
    return 0;
}
```

Natija:

```text
Salom, Madina!
Salom, Madina!
Madina haqida 3 marta so‘raldi
```

Natija 3 ekaniga e’tibor bering: `t.ismi()` oxirgi satrda ham chaqirildi.

`mutable` ni ishlatishdan oldin bitta savol bering: bu maydon o‘zgarsa, obyektdan foydalanuvchi buni sezadimi? Hisoblagich, ishlash vaqtini o‘lchash, oldin hisoblangan natijani eslab qolish — sezmaydi, `mutable` o‘rinli. Ism, ball, balans — sezadi. Bunday maydonni `mutable` qilish `const` va’dasini aldash bo‘ladi. Men talabalar ishida ba’zan butun sinf maydonlari `mutable` qilinganini ko‘raman, faqat kompilyator xato bermasin deb. Bunday kodda `const` so‘zi hech narsani kafolatlamaydi.

### Bob bo‘yicha xulosa

Parametrlar qavsidan keyin yozilgan `const` a’zo funksiya chaqirilgan obyektni o‘zgartirmasligini va’da qiladi. Uning ichida `this` o‘zgarmas obyektni ko‘rsatadi, shuning uchun maydonlarni o‘zgartirish va `const` bo‘lmagan a’zo funksiyalarni chaqirish kompilyatsiya xatosi. `const` obyektlarda va `const&` parametrlarda faqat `const` funksiyalarni chaqirish mumkin. Shuning uchun obyektni o‘zgartirmaydigan har bir funksiya sinf yozilayotgandayoq `const` qilinishi kerak, aks holda xato zanjir bo‘ylab tarqaladi. `const` imzoning qismi: bir nomli `const` va oddiy funksiyalar juftligi o‘zgarmas obyekt uchun o‘qishni, oddiy obyekt uchun yozishni beradi. `mutable` maydon `const` funksiyada ham o‘zgaradi va faqat foydalanuvchi sezmaydigan ichki ma’lumot uchun ishlatiladi. `const` faqat kompilyatsiya vaqtidagi tekshiruv, u dasturni sekinlashtirmaydi va xotirani himoya qilmaydi.

### Nazorat savollari

1. 1-misoldagi xabarda «passing 'const Talaba' as 'this' argument» deyilgan. Bu yerda `this` qaysi obyekt va nima uchun u `const`?
2. `const` a’zo funksiya ichida `this` ning turi qanday? Bu turdan qaysi cheklovlar kelib chiqadi?
3. Funksiya sinfdan tashqarida ta’riflanganda ta’rifda `const` yozilmasa, nima uchun kompilyator «e’lon qilinmagan» deydi?
4. 4-misoldagi xato `yigindi()` da emas, `ortacha()` da ko‘rsatildi. Nima uchun? `const` «zanjir bo‘ylab tarqaladi» degani nima?
5. 6-misolda `baho` nomli ikki funksiyadan qaysi biri chaqirilishini kompilyator nimaga qarab hal qiladi? `const` versiya nima uchun havola emas, nusxa qaytaradi?
6. Qaysi maydonni `mutable` qilish o‘rinli, qaysi birini qilish noto‘g‘ri? Har biriga bittadan misol keltiring.

### Amaliy topshiriqlar

1. 3-darsdagi `Hisob` sinfini oling (egasi, balans tiyinda). Barcha getterlarni `const` qiling va `void hisobotChiqarish(const Hisob& h)` funksiyasini yozing. `hisobotChiqarish` ichida `h.pulQoyish(100)` chaqirib ko‘ring va xabarni o‘qing.
2. `Tortburchak` sinfini yozing: eni, bo‘yi; `yuza()`, `perimetr()`, `kvadratmi()` va `kattalashtir(double k)`. Qaysi funksiyalar `const` bo‘lishini o‘zingiz hal qiling. `const Tortburchak` obyekt yaratib, har bir funksiyani chaqirib tekshiring.
3. 4-misolni olib, uch darajali zanjir quring: `yigindi()` → `ortacha()` → `hisobot()`, uchalasi ham `const`. So‘ng faqat `yigindi()` dan `const` ni olib tashlang. Kompilyator nechta xato beradi va qaysi satrlarda?
4. `Kutubxona` sinfida 5 ta kitob nomi massivda saqlansin. 6-misoldagidek `std::string& nomi(int i)` va `std::string nomi(int i) const` juftligini yozing. `const Kutubxona&` parametrli funksiya ichida nomni o‘zgartirishga urinib ko‘ring.
5. `Doira` sinfida `yuza()` funksiyasi `const` bo‘lsin, lekin u natijani birinchi chaqiruvda hisoblab, `mutable` maydonda eslab qolsin. Radiusni o‘zgartiradigan funksiya eslab qolingan natijani bekor qilsin. Hisob necha marta haqiqatan bajarilganini chiqarib tekshiring.
6. Quyidagi sinfdagi har bir funksiya `const` bo‘lishi kerakmi? Javobingizni asoslang va kod bilan tekshiring: `Navbat` (kutayotganlar soni, `qoshish()`, `chiqarish()`, `bosmi()`, `soni()`, `birinchisiniKorsat()`, `tozalash()`).

## 2-bob. `static` a’zolar

### Bobning maqsadi

Hozirgacha sinfning har bir maydoni har bir obyektda alohida edi: ikki talabaning ikki ismi, ikki hisobning ikki balansi. Lekin ba’zi ma’lumot bitta obyektga emas, butun sinfga tegishli bo‘ladi. Masalan, nechta hisob ochilgan, keyingi hisob qaysi raqamni oladi, bitta guruhda nechta talaba bo‘lishi mumkin. Bunday ma’lumot qayerda saqlanadi? Bu bobda sinfga tegishli maydonlar va funksiyalar, ularning xotiradagi joyi va umri, sinf o‘zgarmaslari hamda statik hisoblagich bilan bog‘liq keng tarqalgan xato ko‘rib chiqiladi.

Bobdan keyin har bir ma’lumot uchun «bu obyektga tegishlimi yoki sinfga?» degan savolga javob berib, uni to‘g‘ri joyga qo‘ya olishingiz kerak.

### 2.1. Nechta hisob ochildi?

Bankda hozir nechta hisob ochiq ekanini bilmoqchimiz. 3-darsning 5-bobida xuddi shunday hisoblagich yozgan edik: `Bufer` obyektlari sonini global `ochiqBloklar` o‘zgaruvchisi sanardi. Bu yondashuvning qayeri yomon?

**1-misol. Global hisoblagich**

```cpp
#include <iostream>
#include <string>

int ochiqHisoblar = 0;                // hamma uchun ochiq

class Hisob {
public:
    Hisob(const std::string& egasi) : egasi_(egasi) { ochiqHisoblar++; }
    ~Hisob() { ochiqHisoblar--; }

private:
    std::string egasi_;
};

void hisobot() {
    ochiqHisoblar = 0;                // kimdir «tozalab» qo‘ydi
}

int main() {
    Hisob a("Aziz");
    Hisob b("Lola");
    std::cout << "Ochiq hisoblar: " << ochiqHisoblar << "\n";
    hisobot();
    Hisob c("Jamshid");
    std::cout << "Ochiq hisoblar: " << ochiqHisoblar << "\n";
    return 0;
}
```

Natija:

```text
Ochiq hisoblar: 2
Ochiq hisoblar: 1
```

Haqiqatda uchta hisob ochiq, hisoblagich esa bittani ko‘rsatyapti. Global o‘zgaruvchini dasturning istalgan joyi o‘zgartira oladi va kompilyator bunga qarshi chiqmaydi. `Hisob` sinfi «hisoblagich har doim to‘g‘ri» degan qoidani kafolatlay olmaydi, chunki hisoblagich sinfning ichida emas. 2-darsdagi barcha inkapsulyatsiya g‘oyasi shu bitta o‘zgaruvchi uchun ishlamayapti.

Hisoblagichni oddiy maydon qilib, sinfning ichiga kiritsak-chi? Unda har bir hisobning o‘z hisoblagichi bo‘ladi va har biri faqat o‘zini sanaydi. Bizga esa sinf ichida turadigan, lekin bitta nusxada mavjud bo‘lgan o‘zgaruvchi kerak.

### 2.2. Sinfga tegishli maydon

Maydon oldiga `static` so‘zi yozilsa, u statik maydon bo‘ladi. Statik maydon sinfning a’zosi, unga `private` va `public` qoidalari ishlaydi, lekin u bitta obyektga emas, butun sinfga tegishli. Obyektlar nechta bo‘lishidan qat’i nazar (hatto birorta ham bo‘lmasa ham), u bitta nusxada mavjud.

**2-misol. Statik hisoblagich**

```cpp
#include <iostream>
#include <string>

class Hisob {
public:
    Hisob(const std::string& egasi) : egasi_(egasi) { ochiq++; }
    ~Hisob() { ochiq--; }

    static int ochiqlarSoni() { return ochiq; }

private:
    std::string egasi_;
    static int ochiq;                 // e’lon: bitta nusxa, butun sinf uchun
};

int Hisob::ochiq = 0;                 // ta’rif: xotira shu yerda ajratiladi

int main() {
    std::cout << "Boshida: " << Hisob::ochiqlarSoni() << "\n";
    Hisob a("Aziz");
    {
        Hisob b("Lola");
        Hisob c("Jamshid");
        std::cout << "Blok ichida: " << Hisob::ochiqlarSoni() << "\n";
    }
    std::cout << "Blokdan keyin: " << Hisob::ochiqlarSoni() << "\n";
    return 0;
}
```

Natija:

```text
Boshida: 0
Blok ichida: 3
Blokdan keyin: 1
```

Uchta yangi narsa bor. Birinchisi, sinf ichida `static int ochiq;` faqat e’lon: «shunday o‘zgaruvchi bor». Ikkinchisi, sinfdan tashqarida `int Hisob::ochiq = 0;` ta’rif: o‘zgaruvchi shu yerda yaratiladi va boshlang‘ich qiymat oladi. Nomi oldidagi `Hisob::` uning qaysi sinfga tegishli ekanini aytadi (3-darsda konstruktor ta’rifida ishlatgan `Hisob::Hisob` bilan bir xil). Uchinchisi, `ochiqlarSoni()` ham `static`, shuning uchun uni obyektsiz, `Hisob::ochiqlarSoni()` deb chaqirdik. Statik funksiyalarga 2.8-bo‘limda qaytamiz.

Endi `ochiq` yopiq maydon. 1-misoldagi `hisobot()` funksiyasi uni o‘zgartira olmaydi, faqat konstruktor va destruktor o‘zgartiradi. Hisoblagichni buzish yo‘li yopildi.

### 2.3. Statik maydon obyekt ichida emas

Statik maydon obyektning bir qismi bo‘lmasa, u qayerda turadi? Avval o‘lchab ko‘ramiz:

**3-misol. Statik maydon obyekt hajmiga kirmaydi**

```cpp
#include <iostream>

class Oddiy {
    int qiymat = 0;
    int soni = 0;                     // har bir obyektda
};

class Statikli {
    int qiymat = 0;
    static int soni;                  // butun sinf uchun bitta
};

int Statikli::soni = 0;

int main() {
    std::cout << "sizeof(Oddiy)    = " << sizeof(Oddiy) << "\n";
    std::cout << "sizeof(Statikli) = " << sizeof(Statikli) << "\n";
    return 0;
}
```

Natija:

```text
sizeof(Oddiy)    = 8
sizeof(Statikli) = 4
```

`Statikli` obyektida faqat bitta `int` bor. `soni` esa obyektlardan tashqarida, global o‘zgaruvchilar turadigan sohada joylashgan. Dasturlash 1 dan esingizda bo‘lsa, xotirada lokal o‘zgaruvchilar uchun stek, `new` uchun uyum bor. Uchinchi soha esa statik xotira: global o‘zgaruvchilar, funksiya ichidagi `static` o‘zgaruvchilar va sinflarning statik maydonlari shu yerda turadi. Bu sohadagi har bir o‘zgaruvchining manzili dastur ishga tushganda belgilanadi va oxirigacha o‘zgarmaydi. Sinfning barcha a’zo funksiyalari `ochiq` ga murojaat qilganda aynan shu bitta manzilga murojaat qiladi.

Demak statik maydon aslida global o‘zgaruvchining o‘zi, faqat uning nomi sinf ichiga «yashirilgan» va unga murojaat sinf qoidalari bilan nazorat qilinadi.

### 2.4. Ta’rifni unutsangiz

Talabalar statik maydonni sinf ichida e’lon qiladi va ta’rifni yozishni unutadi. Kompilyator nima deydi?

**4-misol. Ta’rifi yo‘q statik maydon**

```cpp
class Hisob {
public:
    Hisob() { ochiq++; }

private:
    static int ochiq;                 // e’lon bor, ta’rif yo‘q
};

int main() {
    Hisob a;
    return 0;
}
```

Bog‘lovchi xabari:

```text
/usr/bin/ld: /tmp/ccLMiR9Y.o: in function `Hisob::Hisob()':
main.cpp:(.text._ZN5HisobC2Ev[_ZN5HisobC5Ev]+0xe): undefined reference to `Hisob::ochiq'
collect2: error: ld returned 1 exit status
```

(Xabar qisqartirildi: bog‘lovchi yana bir nechta xizmat satrini chiqaradi, asosiysi — «undefined reference to Hisob::ochiq».)

Bu safar xabar boshqacha ko‘rinishda. Uni kompilyator emas, bog‘lovchi (linker, `ld`) berdi. Kompilyator `main.cpp` ni muvaffaqiyatli tarjima qildi: e’lon bor, demak `Hisob::ochiq` qayerdadir mavjud deb hisobladi. Keyin bog‘lovchi barcha qismlarni birlashtirayotganda bu o‘zgaruvchini hech qayerdan topa olmadi: «aniqlanmagan murojaat». Shunday xabarni ko‘rsangiz, birinchi navbatda statik maydon yoki funksiyaning ta’rifi yozilganini tekshiring.

Nega C++ ta’rifni alohida yozishni talab qiladi? 8-darsda sinf e’lonlari sarlavha (`.h`) fayllariga ko‘chiriladi va bir nechta `.cpp` faylga qo‘shiladi. Agar sinf ichidagi e’lon xotira ajratsa, har bir fayl o‘z nusxasini yaratardi. Ta’rif esa faqat bitta `.cpp` faylda yoziladi va o‘zgaruvchi bitta bo‘ladi. Shu sababli sinf ichida initsializatsiya qilishga urinish xato:

```cpp
class Hisob {
    static int ochiq = 0;   // error: ISO C++ forbids in-class initialization
                            //        of non-const static member ‘Hisob::ochiq’
};
```

C++17 dan boshlab buning qulayroq yo‘li bor: `inline` so‘zi qo‘shilsa, statik maydonni sinf ichida ta’riflash mumkin va bog‘lovchi bir necha fayldagi nusxalardan bittasini qoldiradi.

**5-misol.** **`inline static`** **maydon**

```cpp
#include <iostream>

class Hisob {
public:
    Hisob() { ochiq++; }
    ~Hisob() { ochiq--; }
    static int ochiqlarSoni() { return ochiq; }

private:
    inline static int ochiq = 0;      // C++17: e’lon va ta’rif bir joyda
};

int main() {
    Hisob a, b;
    std::cout << Hisob::ochiqlarSoni() << "\n";
    return 0;
}
```

Natija:

```text
2
```

Ikkala usul ham to‘g‘ri. Qo‘llanmada ikkalasini ham uchratasiz: tashqaridagi ta’rif eski kitoblarda va kodlarda ko‘p, `inline static` esa zamonaviy kodda.

### 2.5. Statik maydon qachon tug‘iladi va qachon o‘ladi?

3-darsning 4-bobida global obyekt `main` dan oldin yaratilib, undan keyin yo‘q qilinishini ko‘rgan edik. Statik maydon ham statik xotirada turadi. Uning umri ham shundaymi? Ba’zi qo‘llanmalarda «statik o‘zgaruvchi hech qachon yo‘q qilinmaydi» deb yoziladi. Tekshirib ko‘ramiz. Statik maydon sifatida destruktori xabar chiqaradigan obyektni olamiz:

**6-misol. Statik maydonning umri**

```cpp
#include <iostream>
#include <string>

class Iz {
public:
    Iz(const std::string& n) : nomi(n) { std::cout << "+ " << nomi << "\n"; }
    ~Iz() { std::cout << "- " << nomi << "\n"; }

private:
    std::string nomi;
};

class Jurnal {
public:
    static Iz iz;
};

Iz Jurnal::iz("Jurnal::iz (statik maydon)");

int main() {
    std::cout << "main boshlandi\n";
    Iz lokal("lokal obyekt");
    std::cout << "main tugayapti\n";
    return 0;
}
```

Natija:

```text
+ Jurnal::iz (statik maydon)
main boshlandi
+ lokal obyekt
main tugayapti
- lokal obyekt
- Jurnal::iz (statik maydon)
```

Statik maydon `main` boshlanmasdan oldin yaratildi va `main` tugagandan keyin, lokal obyektdan keyin yo‘q qilindi. Ya’ni u yo‘q qilinadi, faqat dastur oxirida. Bu muhim: statik maydon resursga egalik qilsa (fayl, xotira), uni destruktor qaytaradi. «Hech qachon yo‘q qilinmaydi» degan gap noto‘g‘ri.

### 2.6. Nusxalanganda hisoblagich adashadi

2-misoldagi hisoblagich to‘g‘ri ishlayaptimi? Uchta obyekt yaratdik, u uchtani ko‘rsatdi. Endi hisobni funksiyaga qiymat bo‘yicha uzatib ko‘ramiz:

**7-misol. Nusxa hisoblagichdan o‘tib ketadi**

```cpp
#include <iostream>
#include <string>

class Hisob {
public:
    Hisob(const std::string& egasi) : egasi_(egasi) { ochiq++; }
    ~Hisob() { ochiq--; }
    std::string egasi() const { return egasi_; }
    static int ochiqlarSoni() { return ochiq; }

private:
    std::string egasi_;
    inline static int ochiq = 0;
};

void korish(Hisob h) {                // qiymat bo‘yicha — nusxa
    std::cout << h.egasi() << " ko‘rilmoqda, ochiq: " << Hisob::ochiqlarSoni() << "\n";
}

int main() {
    Hisob a("Aziz");
    korish(a);
    std::cout << "korish dan keyin: " << Hisob::ochiqlarSoni() << "\n";
    Hisob b("Lola");
    std::cout << "yana bittasi ochildi: " << Hisob::ochiqlarSoni() << "\n";
    return 0;
}
```

Natija:

```text
Aziz ko‘rilmoqda, ochiq: 1
korish dan keyin: 0
yana bittasi ochildi: 1
```

`korish` ichida ikkita hisob bor (`a` va uning nusxasi `h`), hisoblagich esa bittani ko‘rsatyapti. Funksiyadan qaytgach, `a` tirik, hisoblagich esa nolni ko‘rsatyapti. Ikkita hisob ochilgandan keyin esa — bitta.

Sabab 3-darsning 2-bobida: `h` nusxa konstruktori bilan yaratildi. Biz uni yozmaganmiz, kompilyator yaratgan versiya esa faqat `egasi_` ni nusxaladi. Bizning `ochiq++` faqat bitta konstruktorda bor. Destruktor esa har bir obyekt uchun ishlaydi, nusxa uchun ham. Natijada yaratishlar sanalmaydi, o‘chirishlar esa sanaladi.

Yechim — nusxa konstruktorida ham hisoblagichni oshirish:

```cpp
Hisob(const Hisob& asl) : egasi_(asl.egasi_) { ochiq++; }
```

Bu qo‘shilsa, natija `2`, `1`, `2` bo‘ladi (amaliy topshiriqda tekshirasiz). Bundan bitta qoida chiqadi: konstruktorda statik hisoblagichni o‘zgartirsangiz, sinfning barcha konstruktorlarini ko‘rib chiqing. Bunday xatolar qiyin topiladi, chunki dastur qulamaydi, shunchaki noto‘g‘ri son chiqaradi. Hisobotdagi noto‘g‘ri son esa ba’zan qulashdan ham yomonroq.

### 2.7. Sinf o‘zgarmaslari

Olimpiadada masalalar soni 5 ta. 3-dars loyihasida bu son global `const int MASALALAR = 5;` edi. U `Ishtirokchi` sinfiga tegishli ma’lumot, demak sinf ichida turgani ma’qul. Sinf ichida o‘zgarmasni qanday e’lon qilamiz va uni massiv o‘lchami sifatida ishlata olamizmi?

**8-misol. Statik o‘zgarmaslar**

```cpp
#include <iostream>

class Ishtirokchi {
public:
    static const int MASALALAR = 5;           // butun son: sinf ichida qiymat berish mumkin
    static constexpr double MAX_BALL = 100.0; // butun bo‘lmagan tur: constexpr kerak

    int jami() const {
        int s = 0;
        for (int i = 0; i < MASALALAR; i++) {
            s += ballar[i];
        }
        return s;
    }

private:
    int ballar[MASALALAR] = {100, 60, 0, 100, 40};   // massiv o‘lchami sifatida
};

int main() {
    Ishtirokchi x;
    std::cout << "Masalalar: " << Ishtirokchi::MASALALAR << "\n";
    std::cout << "Jami: " << x.jami() << " / " << Ishtirokchi::MASALALAR * Ishtirokchi::MAX_BALL << "\n";
    return 0;
}
```

Natija:

```text
Masalalar: 5
Jami: 300 / 500
```

Statik o‘zgarmas — 2.4-bo‘limdagi qoidaning istisnosi: `static const` butun son va `static constexpr` istalgan oddiy tur sinf ichida qiymat oladi, tashqi ta’rif kerak emas. `constexpr` so‘zi «qiymat kompilyatsiya vaqtida ma’lum» degan ma’noni beradi. `static const double MAX_BALL = 100.0;` deb yozsangiz, kompilyator xato beradi va `constexpr` ni taklif qiladi.

Internetda ba’zan «`static const` sekinroq, massiv o‘lchami bo‘la olmaydi, `constexpr` tezroq» degan jadvalni uchratasiz. Misol buning teskarisini ko‘rsatadi: `MASALALAR` massiv o‘lchami bo‘ldi. Butun sonli `static const` ham kompilyatsiya vaqtidagi o‘zgarmas. Kompilyator `5` sonini to‘g‘ridan-to‘g‘ri buyruqlarga qo‘yadi, ish vaqtida hech qanday qo‘shimcha murojaat yo‘q. Farq faqat butun bo‘lmagan turlarda.

Nega oddiy `const` maydon emas, `static const`? Oddiy `const int MASALALAR = 5;` maydoni har bir obyektda alohida 4 bayt egallardi, qiymati esa hammasida bir xil. Sinfga tegishli o‘zgarmas sinfga tegishli bo‘lishi kerak.

### 2.8. `this` siz funksiyalar

Statik maydonni o‘qish uchun obyekt yaratish kerakmi? 2-misolda `Hisob::ochiqlarSoni()` obyektsiz chaqirildi. Bunday funksiyaning ichida qaysi obyekt bilan ishlanadi?

Hech qaysi. Statik a’zo funksiya ham sinfga tegishli va unga yashirin `this` uzatilmaydi. Shuning uchun uning ichida oddiy maydonlarga murojaat qilib bo‘lmaydi: qaysi obyektning maydoni ekanini bilish uchun `this` kerak.

**9-misol. Statik funksiyada oddiy maydon**

```cpp
#include <string>

class Hisob {
public:
    static std::string egasiniKorsat() {
        return egasi_;                // qaysi hisobning egasi?
    }

private:
    std::string egasi_;
};

int main() {
    return Hisob::egasiniKorsat().empty() ? 0 : 1;
}
```

Kompilyator xabari:

```text
main.cpp:6:16: error: invalid use of member ‘Hisob::egasi_’ in static member function
```

Statik funksiya faqat statik maydonlar va boshqa statik funksiyalar bilan ishlaydi. Unga obyekt parametr sifatida berilsa, o‘sha obyektning maydonlarini ko‘rishi mumkin, chunki u sinfning a’zosi va yopiq maydonlarga ruxsati bor. Statik funksiya `const` ham bo‘la olmaydi: `const` ning ma’nosi `this` ga tegishli, `this` esa yo‘q.

Statik funksiyalar qayerda kerak? Eng ko‘p uchraydigan ikki holat: sinf darajasidagi ma’lumotni berish (`ochiqlarSoni()`) va obyekt yaratilishidan oldin kerak bo‘ladigan ish. Masalan, har bir yangi hisobga avtomatik raqam berish:

**10-misol. Avtomatik hisob raqami**

```cpp
#include <iostream>
#include <string>

class Hisob {
public:
    Hisob(const std::string& egasi) : raqam_(yangiRaqam()), egasi_(egasi) {}

    int raqami() const { return raqam_; }
    std::string egasi() const { return egasi_; }

    static bool raqamTogrimi(int r) {           // obyektsiz ishlaydigan tekshiruv
        return r >= BIRINCHI_RAQAM && r < keyingi;
    }

private:
    static constexpr int BIRINCHI_RAQAM = 1001;
    inline static int keyingi = BIRINCHI_RAQAM;

    static int yangiRaqam() { return keyingi++; }

    int raqam_;
    std::string egasi_;
};

int main() {
    Hisob a("Aziz"), b("Lola"), c("Jamshid");
    std::cout << a.raqami() << " " << a.egasi() << "\n";
    std::cout << b.raqami() << " " << b.egasi() << "\n";
    std::cout << c.raqami() << " " << c.egasi() << "\n";
    std::cout << "1002 bormi? " << Hisob::raqamTogrimi(1002) << "\n";
    std::cout << "1005 bormi? " << Hisob::raqamTogrimi(1005) << "\n";
    return 0;
}
```

Natija:

```text
1001 Aziz
1002 Lola
1003 Jamshid
1002 bormi? 1
1005 bormi? 0
```

`yangiRaqam()` yopiq statik funksiya: tashqaridan raqam «olib qo‘yish» mumkin emas, faqat konstruktor raqam oladi. Hisob obyekti hisoblagichni bilmaydi, u faqat o‘z raqamini saqlaydi. Hisoblagich esa butun sinf uchun bitta. 2.6-bo‘limdagi xatoni ham eslang: nusxa konstruktori bu yerda `raqam_` ni nusxalaydi, ya’ni nusxa asl hisob bilan bir xil raqamga ega bo‘ladi. Bank uchun bu to‘g‘rimi yoki yo‘q, sinf muallifi hal qilishi kerak. Ehtimol, hisobni nusxalashni umuman taqiqlash kerakdir (3-dars, 5-bob, `= delete`).

Statik funksiyani obyekt orqali ham chaqirish mumkin: `a.raqamTogrimi(1002)`. Bunday yozuv ishlaydi, lekin chalg‘itadi: o‘qigan odam funksiya `a` bilan ishlaydi deb o‘ylaydi. Statik a’zolarga `Sinf::` orqali murojaat qiling.

### Bob bo‘yicha xulosa

`static` deb e’lon qilingan maydon bitta obyektga emas, butun sinfga tegishli va bitta nusxada mavjud. U obyekt ichida emas, statik xotirada turadi, shuning uchun obyekt hajmiga kirmaydi. Sinf ichidagi `static int x;` faqat e’lon. Ta’rif sinfdan tashqarida `int Sinf::x = 0;` shaklida yoziladi, aks holda bog‘lovchi «undefined reference» xatosini beradi. C++17 dan `inline static` bilan sinf ichida ta’riflash mumkin. Statik maydon `main` dan oldin yaratiladi va undan keyin yo‘q qilinadi. Hisoblagichni konstruktorda oshirsangiz, nusxa konstruktorini ham unutmang. `static const` butun son va `static constexpr` sinf ichida qiymat oladi va kompilyatsiya vaqtidagi o‘zgarmas hisoblanadi. Statik a’zo funksiyada `this` yo‘q, u faqat statik a’zolar bilan ishlaydi va `Sinf::funksiya()` shaklida chaqiriladi.

### Nazorat savollari

1. 1-misoldagi global hisoblagich bilan statik maydonning farqi nimada? Ikkalasi ham xotiraning qaysi sohasida turadi?
2. Sinf ichidagi `static int ochiq;` va sinfdan tashqaridagi `int Hisob::ochiq = 0;` satrlarining har biri nima qiladi? Ikkinchisi unutilsa, xatoni kim beradi va nima uchun aynan u?
3. 3-misolda nima uchun `sizeof(Statikli)` 4 ga teng?
4. 7-misolda hisoblagich nima uchun noto‘g‘ri son ko‘rsatdi? Qaysi qator qo‘shilsa, u to‘g‘ri ishlaydi?
5. `static const int`, `static constexpr double` va oddiy `const int` maydonning farqi nimada? Qaysi biri har bir obyektda joy egallaydi?
6. Statik a’zo funksiya nima uchun oddiy maydonga murojaat qila olmaydi va `const` bo‘la olmaydi?

### Amaliy topshiriqlar

1. 7-misolga nusxa konstruktorini qo‘shing va natija `2`, `1`, `2` bo‘lishini tekshiring. So‘ng `korish` parametrini `const Hisob&` ga almashtiring. Nusxa konstruktori endi necha marta chaqiriladi?
2. `Talaba` sinfiga ikkita statik hisoblagich qo‘shing: hozir tirik talabalar soni va dastur boshidan beri jami yaratilgan talabalar soni. Bloklar ichida talabalar yaratib, ikkala sonni kuzating.
3. `Guruh` sinfida maksimal talabalar soni `static constexpr int SIGIM = 25` bo‘lsin va ichki massiv o‘lchami sifatida ishlatilsin. 26-talabani qo‘shishga urinish rad etilsin.
4. 4-misolni kompilyatsiya qilib, bog‘lovchi xabarini o‘zingiz ko‘ring. Keyin ta’rifni qo‘shing, lekin `Hisob::` qismini yozmang (`int ochiq = 0;`). Dastur kompilyatsiya qilinadimi? Bu `ochiq` qaysi o‘zgaruvchi?
5. `Avtomobil` sinfini yozing: modeli, davlat raqami va ijarada ekanligi. Ijaradagi avtomobillar sonini statik maydon sanasin; `ijaragaBerish()` va `qaytarish()` uni to‘g‘ri o‘zgartirsin (bir mashinani ikki marta ijaraga berib bo‘lmasin). Statik `ijaradagilar()` funksiyasini yozing.
6. 10-misoldagi `Hisob` ni nusxalashni `= delete` bilan taqiqlang. `Hisob b = a;` qanday xato beradi? Nusxalash taqiqlangan bo‘lsa, 2.6-bo‘limdagi hisoblagich muammosi qoladimi?

## 3-bob. `friend` va inkapsulyatsiya chegarasi

### Bobning maqsadi

2-darsdan beri qoida oddiy edi: yopiq maydonlarni faqat sinfning a’zo funksiyalari ko‘radi. Lekin ba’zi amallar bitta sinfga tegishli emas. Ikki xil sinf obyekti bilan baravar ishlaydigan funksiya qaysi sinfning a’zosi bo‘lishi kerak? Bu bobda shunday holatlar uchun C++ beradigan vosita, do‘st funksiya va do‘st sinf bilan tanishamiz. Do‘stlikni kim beradi, u qaysi tomonga ishlaydi va inkapsulyatsiyani buzadimi yoki yo‘q — shu savollarga javob beramiz.

Bobdan keyin `friend` qachon o‘rinli, qachon esa oddiy ochiq interfeys yetarli ekanini ajrata olishingiz kerak. Bu bilim 6-bobda chiqarish operatorini yozganda bevosita kerak bo‘ladi.

### 3.1. Bu funksiya kimniki?

Yugurish musobaqasi dasturida ikki sinf bor: `Masofa` (ichida metrlarda) va `Vaqt` (ichida soniyalarda). Ikkalasining ham ichki tasviri yopiq. Endi o‘rtacha tezlikni km/soatda hisoblaydigan funksiya kerak. U `Masofa` ning a’zosi bo‘lsinmi yoki `Vaqt` ning? Ikkalasi ham bir xil darajada asosli, demak hech biri emas. Oddiy funksiya yozamiz:

**1-misol. Ikki sinfning yopiq maydonlari**

```cpp
#include <iostream>

class Masofa {
public:
    explicit Masofa(double metr) : metr_(metr) {}

private:
    double metr_;
};

class Vaqt {
public:
    Vaqt(int daqiqa, int soniya) : soniya_(daqiqa * 60 + soniya) {}

private:
    int soniya_;
};

double tezlik(const Masofa& m, const Vaqt& v) {
    return (m.metr_ / 1000.0) / (v.soniya_ / 3600.0);
}

int main() {
    std::cout << tezlik(Masofa(5000), Vaqt(25, 0)) << " km/soat\n";
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:20:15: error: ‘double Masofa::metr_’ is private within this context
main.cpp:20:36: error: ‘int Vaqt::soniya_’ is private within this context
```

Kutilgan natija: `tezlik` hech qaysi sinfning a’zosi emas, shuning uchun yopiq maydonlarni ko‘ra olmaydi. Ikki yo‘l bor. Birinchisi, ikkala sinfga ochiq getter qo‘shish. Lekin ba’zan sinf muallifi ichki tasvirni umuman ko‘rsatmoqchi emas. Masalan, `Vaqt` ichida soniyalar saqlanishini hech kim bilmasligi kerak, ertaga u millisoniyalarga o‘tishi mumkin. Ikkinchi yo‘l — shu bitta funksiyaga yopiq maydonlarni ko‘rishga ruxsat berish.

### 3.2. Do‘st funksiya

Sinf ichida `friend` so‘zi bilan funksiya e’lon qilinsa, u funksiya sinfning do‘sti bo‘ladi: sinfning a’zosi bo‘lmasa ham, uning yopiq va himoyalangan a’zolarini ko‘ra oladi.

**2-misol. Ikki sinfning do‘sti**

```cpp
#include <iostream>

class Vaqt;                           // oldindan e’lon: «shunday sinf bor»

class Masofa {
public:
    explicit Masofa(double metr) : metr_(metr) {}
    friend double tezlik(const Masofa& m, const Vaqt& v);

private:
    double metr_;
};

class Vaqt {
public:
    Vaqt(int daqiqa, int soniya) : soniya_(daqiqa * 60 + soniya) {}
    friend double tezlik(const Masofa& m, const Vaqt& v);

private:
    int soniya_;
};

double tezlik(const Masofa& m, const Vaqt& v) {
    return (m.metr_ / 1000.0) / (v.soniya_ / 3600.0);
}

int main() {
    std::cout << "5 km, 25:00 -> " << tezlik(Masofa(5000), Vaqt(25, 0)) << " km/soat\n";
    std::cout << "10 km, 48:30 -> " << tezlik(Masofa(10000), Vaqt(48, 30)) << " km/soat\n";
    return 0;
}
```

Natija:

```text
5 km, 25:00 -> 12 km/soat
10 km, 48:30 -> 12.3711 km/soat
```

Har ikkala sinf `tezlik` ni o‘z do‘sti deb e’lon qildi, shuning uchun funksiya ikkala sinfning yopiq maydonini o‘qiy oldi. `Masofa` ichidagi e’londa `Vaqt` turi ishlatilgan, lekin `Vaqt` sinfi hali yozilmagan. Shuning uchun fayl boshida `class Vaqt;` deb oldindan e’lon qildik. Bu kompilyatorga «`Vaqt` nomli sinf bor, tafsilotlari keyin» deydi. Havola parametr uchun shuning o‘zi yetarli.

Bir nechta narsaga e’tibor bering. `tezlik` a’zo funksiya emas: u `tezlik(m, v)` deb chaqiriladi, `m.tezlik(v)` deb emas, unda `this` ham yo‘q. Ta’rifda `Masofa::` yozilmaydi. `friend` e’loni `public` yoki `private` bo‘limda turishi farq qilmaydi: bu e’lon a’zo emas, murojaat darajasi unga ta’sir qilmaydi. Odatda uni sinfning boshiga yoki ochiq qismiga, ko‘zga ko‘rinadigan joyga yozishadi.

### 3.3. Do‘stlikni kim beradi?

Agar istalgan funksiya o‘zini sinfning do‘sti deb e’lon qila olsa, `private` ning ma’nosi qolmasdi. Do‘stlikni kim beradi va uni tashqaridan olish mumkinmi?

Do‘stlikni faqat sinfning o‘zi beradi, ya’ni `friend` e’loni faqat sinfning ichida yoziladi. Sinf tashqarisidagi kod «men sizning do‘stingizman» deb e’lon qila olmaydi. Hayotdagi kabi: kimgadir uyingiz kalitini o‘zingiz berasiz, u o‘zi olib qo‘ya olmaydi. Demak `friend` 2-darsda o‘rgangan qoidani buzmaydi: sinfning yopiq qismini kim ko‘rishini hali ham faqat sinfning muallifi hal qiladi. U ro‘yxatni biroz kengaytiradi, xolos.

Shu nuqtai nazardan `tezlik` funksiyasi `Masofa` va `Vaqt` interfeysining bir qismi, faqat sinf tashqarisida yozilgan. Agar ertaga `Vaqt` millisoniyalarga o‘tsa, o‘zgartirish kerak bo‘ladigan funksiyalar ro‘yxati aniq: `Vaqt` ning a’zo funksiyalari va uning do‘stlari. Boshqa hech qanday kod bu o‘zgarishdan ta’sirlanmaydi.

### 3.4. Do‘st sinf

Ba’zan bitta funksiya emas, butun sinf boshqa sinfning ichini ko‘rishi kerak bo‘ladi. Bankda auditor hisoblarning barcha ichki yozuvlarini tekshiradi, lekin oddiy mijozlar bu yozuvlarni ko‘rmasligi kerak. Auditorning har bir funksiyasini alohida do‘st qilib e’lon qilish noqulay. Shuning uchun butun sinfni do‘st qilish mumkin:

**3-misol. Do‘st sinf**

```cpp
#include <iostream>
#include <string>

class Hisob {
public:
    Hisob(const std::string& egasi, long long tiyin) : egasi_(egasi), tiyin_(tiyin) {}

    void pulYechish(long long tiyin) {
        if (tiyin > 0 && tiyin <= tiyin_) {
            tiyin_ -= tiyin;
            amallar_++;
        }
    }

    friend class Auditor;             // Auditor ning barcha funksiyalari — do‘st

private:
    std::string egasi_;
    long long tiyin_;
    int amallar_ = 0;
};

class Auditor {
public:
    void tekshirish(const Hisob& h) const {
        std::cout << h.egasi_ << ": " << h.tiyin_ / 100 << " so‘m, "
                  << h.amallar_ << " ta amal";
        if (h.tiyin_ < 0) {
            std::cout << "  (XATO: manfiy balans!)";
        }
        std::cout << "\n";
    }
};

int main() {
    Hisob a("Aziz", 500000), b("Lola", 120000);
    a.pulYechish(150000);
    a.pulYechish(900000);             // rad etiladi
    b.pulYechish(20000);

    Auditor auditor;
    auditor.tekshirish(a);
    auditor.tekshirish(b);
    return 0;
}
```

Natija:

```text
Aziz: 3500 so‘m, 1 ta amal
Lola: 1000 so‘m, 1 ta amal
```

`friend class Auditor;` satri `Auditor` ning barcha a’zo funksiyalariga `Hisob` ning yopiq qismini ochdi. `main` uchun esa hech narsa o‘zgarmadi: `a.tiyin_` yozilsa, hali ham xato.

Do‘stlikning uchta xususiyatini bilish kerak, ular ko‘pincha imtihonda so‘raladi:

- Do‘stlik bir tomonlama. `Auditor` `Hisob` ning ichini ko‘radi, lekin `Hisob` `Auditor` ning yopiq maydonlarini ko‘rmaydi. Buning uchun `Auditor` ham o‘z navbatida `friend class Hisob;` yozishi kerak.
- Do‘stlik zanjir bo‘ylab o‘tmaydi. `Auditor` ning do‘sti `Hisob` ning do‘sti bo‘lib qolmaydi.
- Do‘stlik merosga o‘tmaydi. Meros 5-darsda o‘rganiladi, hozircha shuni eslab qoling: `Auditor` dan hosil qilingan sinf avtomatik ravishda `Hisob` ning do‘sti bo‘lmaydi.

Bir tomonlamalikni tekshiramiz:

**4-misol. Do‘stlik teskari tomonga ishlamaydi**

```cpp
class Hisob;

class Auditor {
public:
    void tekshirish(const Hisob& h) const;

private:
    int tekshiruvlar_ = 0;
};

class Hisob {
public:
    friend class Auditor;

    int auditorQanchaTekshirdi(const Auditor& a) const {
        return a.tekshiruvlar_;       // Hisob Auditor ning do‘sti emas
    }

private:
    long long tiyin_ = 0;
};

void Auditor::tekshirish(const Hisob& h) const {
    (void)h.tiyin_;                   // bu yerda muammo yo‘q
}

int main() {
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:16:18: error: ‘int Auditor::tekshiruvlar_’ is private within this context
```

Xato faqat bitta joyda: `Hisob` ichidan `Auditor` ning yopiq maydoniga murojaatda. `Auditor::tekshirish` ichidagi `h.tiyin_` esa muammosiz kompilyatsiya qilindi. Bu misolda yana bir texnik narsa bor: `Auditor::tekshirish` ning tanasi `Hisob` sinfidan keyin yozildi, chunki `h.tiyin_` ga murojaat qilish uchun kompilyator `Hisob` ning to‘liq tuzilishini bilishi kerak. Oldindan e’lon (`class Hisob;`) faqat nomni beradi.

### 3.5. Do‘st invariantni buza oladimi?

Do‘st funksiya yopiq maydonga yozishi ham mumkinmi yoki faqat o‘qiydimi? Agar yoza olsa, sinf invarianti uchun javobgarlik kimda?

**5-misol. Noto‘g‘ri yozilgan do‘st**

```cpp
#include <iostream>
#include <string>

class Hisob {
public:
    Hisob(const std::string& egasi, long long tiyin) : egasi_(egasi), tiyin_(tiyin < 0 ? 0 : tiyin) {}

    long long balans() const { return tiyin_; }

    friend void tuzatish(Hisob& h, long long farq);

private:
    std::string egasi_;
    long long tiyin_;                 // invariant: tiyin_ >= 0
};

void tuzatish(Hisob& h, long long farq) {
    h.tiyin_ += farq;                 // tekshiruv yo‘q!
}

int main() {
    Hisob a("Aziz", 10000);
    tuzatish(a, -25000);
    std::cout << "Balans: " << a.balans() << " tiyin\n";
    return 0;
}
```

Natija:

```text
Balans: -15000 tiyin
```

Do‘st funksiya yopiq maydonga xuddi a’zo funksiya kabi yoza oladi va invariantni bemalol buzdi. Bundan to‘g‘ri xulosa chiqarish kerak. `friend` inkapsulyatsiyani buzmaydi, lekin uning chegarasini kengaytiradi: chegaradan ichkarida endi a’zo funksiyalar va do‘stlar bor. Invariantni saqlash mas’uliyati ularning barchasida. Do‘st funksiyani yozayotganda xuddi a’zo funksiyani yozayotgandek ehtiyot bo‘lish kerak: tekshiruvlar, chegaralar, holatlar.

Xotirada esa hech narsa o‘zgarmaydi. `private` va `const` kabi `friend` ham faqat kompilyatsiya vaqtidagi tekshiruv. Dastur ishga tushganda do‘st funksiya oddiy funksiyadan farq qilmaydi, obyekt ham bir bayt kattalashmaydi.

### 3.6. Qachon do‘st kerak emas

Talabalar `friend` ni bilib olgach, ba’zan uni hamma joyda ishlatishni boshlaydi: getter yozish o‘rniga funksiyani do‘st qilib qo‘yishadi. Har safar do‘st e’lon qilishdan oldin o‘zingizga savol bering: sinfning ochiq interfeysi bu ish uchun yetarli emasmi?

1-misolga qaytamiz. Agar `Masofa` va `Vaqt` ichki tasvirni yashirmasdan, ochiq getterlar bersa (masalan, `Masofa::km()`, `Vaqt::soat()`), `tezlik` do‘stsiz yoziladi:

**6-misol. Ochiq interfeys orqali, do‘stsiz**

```cpp
#include <iostream>

class Masofa {
public:
    explicit Masofa(double metr) : metr_(metr) {}
    double km() const { return metr_ / 1000.0; }

private:
    double metr_;
};

class Vaqt {
public:
    Vaqt(int daqiqa, int soniya) : soniya_(daqiqa * 60 + soniya) {}
    double soat() const { return soniya_ / 3600.0; }

private:
    int soniya_;
};

double tezlik(const Masofa& m, const Vaqt& v) {
    return m.km() / v.soat();
}

int main() {
    std::cout << tezlik(Masofa(5000), Vaqt(25, 0)) << " km/soat\n";
    return 0;
}
```

Natija:

```text
12 km/soat
```

Natija bir xil, lekin endi `tezlik` sinflarning ichki tuzilishiga bog‘liq emas. `Vaqt` millisoniyalarga o‘tsa, faqat `soat()` ni tuzatish kifoya, `tezlik` ga tegmaysiz. Getterlar `const` bo‘lgani uchun ular `const&` parametrda ham ishladi (1-bob).

Oddiy amaliy qoida: avval ochiq interfeys bilan yozishga harakat qiling. Do‘st faqat ikki holatda kerak bo‘ladi: amal ikki sinfning ichki tuzilishiga chindan bog‘liq bo‘lsa va uni ochiq interfeysga chiqarish noo‘rin bo‘lsa, yoki amalni a’zo funksiya sifatida yozib bo‘lmasa. Ikkinchi holat juda tez-tez uchraydi, 4 va 6-boblarda ko‘ramiz: `2 + kasr` va `std::cout &lt;&lt; kasr` ifodalarida chap tomonda bizning sinfimiz yo‘q, shuning uchun operatorni a’zo qilib bo‘lmaydi.

### Bob bo‘yicha xulosa

`friend` e’loni sinf a’zosi bo‘lmagan funksiyaga yoki boshqa sinfga sinfning yopiq a’zolarini ko‘rish huquqini beradi. Do‘stlikni faqat sinfning o‘zi beradi, tashqaridan uni olib bo‘lmaydi. U bir tomonlama, zanjir bo‘ylab o‘tmaydi va merosga o‘tmaydi. Do‘st funksiya a’zo emas: unda `this` yo‘q, u oddiy funksiya kabi chaqiriladi, `friend` e’lonining sinfning qaysi bo‘limida turgani ahamiyatsiz. Ikki sinfga tegishli funksiya uchun ulardan birini oldindan e’lon qilish kerak bo‘ladi. Do‘st funksiya yopiq maydonlarni o‘zgartira oladi, shuning uchun u sinf interfeysining bir qismi va invariantni saqlash mas’uliyati unda ham bor. Ochiq interfeys yetarli bo‘lsa, do‘st kerak emas. Bu tekshiruv ham faqat kompilyatsiya vaqtida ishlaydi.

### Nazorat savollari

1. 1-misoldagi `tezlik` funksiyasini nima uchun `Masofa` yoki `Vaqt` ning a’zosi qilish noqulay?
2. 2-misolda `class Vaqt;` satri nima uchun kerak? U olib tashlansa, qaysi satrda xato chiqadi?
3. «`friend` inkapsulyatsiyani buzadi» degan gapga qo‘shilasizmi? Do‘stlikni kim beradi va kim ola olmaydi?
4. `A` sinfi `B` ni do‘st deb e’lon qildi, `B` esa `C` ni. `C` `A` ning yopiq maydoniga murojaat qila oladimi? `A` `B` ning yopiq maydonigachi?
5. 5-misoldagi xato uchun kim javobgar: `Hisob` ning muallifimi yoki `tuzatish` ning? Javobingizni inkapsulyatsiya chegarasi tushunchasi bilan izohlang.
6. Qaysi hollarda do‘st funksiya o‘rniga ochiq getterlar bilan ishlash yaxshiroq? Do‘stsiz ishlab bo‘lmaydigan holatga misol keltiring.

### Amaliy topshiriqlar

1. 1-misolni ikki xil yo‘l bilan tuzating: do‘st funksiya bilan va getterlar bilan. So‘ng `Vaqt` ning ichki tasvirini millisoniyaga o‘zgartiring (`long long millisoniya_`). Har bir yechimda nechta funksiyani o‘zgartirishga to‘g‘ri keldi?
2. `Talaba` (ism, baholar massivi) va `Fan` (nomi, kredit) sinflarini yozing. Ikkalasining yopiq ma’lumotlarini ishlatadigan `void transkript(const Talaba&, const Fan[], int n)` funksiyasini do‘st qilib yozing.
3. 3-misoldagi `Auditor` ga `int tekshirilganlar() const` funksiyasini qo‘shing va `Hisob` ichidan uni chaqirib ko‘ring. Bu do‘stlikni talab qiladimi? Nima uchun?
4. 4-misoldagi xatoni ikki usulda tuzating: `Auditor` da `friend class Hisob;` e’loni bilan va ochiq getter bilan. Qaysi biri yaxshiroq?
5. 5-misoldagi `tuzatish` ni invariantni saqlaydigan qilib qayta yozing: balans manfiy bo‘lib qolsa, tuzatish rad etilsin va `false` qaytarilsin.
6. `Matritsa2x2` va `Vektor2` sinflarini yozing (elementlar yopiq). Matritsani vektorga ko‘paytiradigan `Vektor2 kopaytirish(const Matritsa2x2&, const Vektor2&)` funksiyasini ikkala sinfning do‘sti qilib yozing va natijani tekshiring.

## 4-bob. Operatorlarni qayta yuklash

### Bobning maqsadi

`int` larni `a + b * c` deb yozamiz va bu formula maktab matematikasi kabi o‘qiladi. O‘zimiz yozgan sinf obyektlari bilan esa hozircha faqat `a.qoshish(b.kopaytirish(c))` deb yozish mumkin. O‘z sinfimiz uchun ham `+` va `*` ni ishlatsa bo‘ladimi? Bu bobda operatorlarni qayta yuklash bilan tanishamiz: operator aslida maxsus nomli funksiya ekanini ko‘ramiz, uni a’zo yoki tashqi funksiya sifatida qachon yozish kerakligini, qaysi qoidalarni o‘zgartirib bo‘lmasligini va bir operandli operatorlarni o‘rganamiz. Butun bob davomida misol sifatida oddiy kasrlar sinfi `Kasr` ishlatiladi.

Bobdan keyin o‘z sinfingiz uchun arifmetik operatorlarni to‘g‘ri imzo bilan yozib, `2 + k` kabi ifodalar nima uchun ishlamasligi mumkinligini tushuntira olishingiz kerak.

### 4.1. Formula funksiyalar zanjiriga aylanganda

`Kasr` sinfini yozamiz: surat va maxraj yopiq, konstruktor maxraj nol emasligini tekshiradi va kasrni qisqartiradi. Qo‘shish va ko‘paytirish uchun a’zo funksiyalar bor. Bitta oddiy formulani hisoblaymiz: (1/2 + 1/3) · 3/5.

**1-misol. Funksiyalar bilan kasr arifmetikasi**

```cpp
#include <iostream>
#include <stdexcept>

class Kasr {
public:
    Kasr(long long surat = 0, long long maxraj = 1) : s(surat), m(maxraj) {
        if (m == 0) {
            throw std::invalid_argument("maxraj nol bo‘lishi mumkin emas");
        }
        qisqartirish();
    }

    Kasr qoshish(const Kasr& b) const { return Kasr(s * b.m + b.s * m, m * b.m); }
    Kasr kopaytirish(const Kasr& b) const { return Kasr(s * b.s, m * b.m); }

    void chiqarish() const {
        std::cout << s;
        if (m != 1) {
            std::cout << "/" << m;
        }
    }

private:
    long long s, m;                   // surat va maxraj; invariant: m > 0, kasr qisqargan

    static long long ekub(long long a, long long b) {
        if (a < 0) a = -a;
        while (b != 0) {
            long long q = a % b;
            a = b;
            b = q;
        }
        return a;
    }

    void qisqartirish() {
        if (m < 0) {                  // ishorani suratga o‘tkazamiz
            s = -s;
            m = -m;
        }
        long long d = ekub(s, m);
        s /= d;
        m /= d;
    }
};

int main() {
    Kasr a(1, 2), b(1, 3), c(3, 5);
    Kasr natija = a.qoshish(b).kopaytirish(c);
    natija.chiqarish();
    std::cout << "\n";
    Kasr(6, -8).chiqarish();
    std::cout << "\n";
    return 0;
}
```

Natija:

```text
1/2
-3/4
```

Sinf to‘g‘ri ishlayapti: 5/6 · 3/5 = 1/2, 6/(−8) esa −3/4 ko‘rinishiga keltirildi. Lekin `a.qoshish(b).kopaytirish(c)` ni o‘qib, unda (a + b) · c yozilganini darhol ko‘rish qiyin. Formula biroz murakkablashsa, masalan a · b + c · d, funksiyalar zanjiri butunlay o‘qib bo‘lmaydigan bo‘ladi. Bundan tashqari, tartibda adashish oson: `a.qoshish(b.kopaytirish(c))` boshqa natija beradi, ikkalasi ham kompilyatsiya qilinadi.

Yana bir narsaga e’tibor bering. Konstruktor `explicit` emas va parametrlari sukut bo‘yicha qiymatga ega. Demak `Kasr k = 2;` yozuvi 2/1 kasrini yaratadi (3-darsning 2-bobidagi yashirin o‘girish). Bu bu yerda ataylab qilingan: butun son haqiqatan ham kasrning xususiy holi. Bu xususiyat 4.5-bo‘limda kerak bo‘ladi.

### 4.2. `operator+` — maxsus nomli funksiya

Kompilyator `a + b` ni ko‘rganda, `a` va `b` `Kasr` bo‘lsa, nima qiladi? U `operator+` nomli funksiyani qidiradi. Bunday funksiyani o‘zimiz yozishimiz mumkin. Nomida faqat `operator` so‘zi va belgi bor, qolgani oddiy funksiya:

**2-misol.** **`+`** **va** **`*`** **operatorlari**

```cpp
#include <iostream>
#include <stdexcept>

class Kasr {
public:
    Kasr(long long surat = 0, long long maxraj = 1) : s(surat), m(maxraj) {
        if (m == 0) {
            throw std::invalid_argument("maxraj nol bo‘lishi mumkin emas");
        }
        qisqartirish();
    }

    Kasr operator+(const Kasr& b) const { return Kasr(s * b.m + b.s * m, m * b.m); }
    Kasr operator*(const Kasr& b) const { return Kasr(s * b.s, m * b.m); }

    void chiqarish() const {
        std::cout << s;
        if (m != 1) {
            std::cout << "/" << m;
        }
        std::cout << "\n";
    }

private:
    long long s, m;

    static long long ekub(long long a, long long b) {
        if (a < 0) a = -a;
        while (b != 0) {
            long long q = a % b;
            a = b;
            b = q;
        }
        return a;
    }

    void qisqartirish() {
        if (m < 0) {
            s = -s;
            m = -m;
        }
        long long d = ekub(s, m);
        s /= d;
        m /= d;
    }
};

int main() {
    Kasr a(1, 2), b(1, 3), c(3, 5);
    ((a + b) * c).chiqarish();        // formula o‘zi
    (a + b * c).chiqarish();          // * oldin bajariladi: 1/2 + 1/5
    a.operator+(b).chiqarish();       // a + b ning to‘liq yozuvi
    return 0;
}
```

Natija:

```text
1/2
7/10
5/6
```

Uchinchi qator eng muhimi. `a + b` aslida `a.operator+(b)` chaqiruvining qisqa yozuvi. Kompilyator ifodani ko‘rib, uni oddiy a’zo funksiya chaqiruviga aylantiradi: chap operand funksiya chaqirilgan obyekt bo‘ladi (`this`), o‘ng operand esa parametrga uzatiladi. Shuning uchun binar operator a’zo funksiya sifatida yozilsa, uning faqat bitta parametri bor.

Ikkinchi qatorga ham qarang: `a + b * c` da avval ko‘paytirish bajarildi (3/15 = 1/5), keyin qo‘shish (1/2 + 1/5 = 7/10). Biz faqat funksiyalar yozdik, ustuvorlik haqida hech narsa demadik. Operatorlarning ustuvorligi tilda qat’iy belgilangan va o‘z sinfimiz uchun ham xuddi shunday qoladi.

Xotirada `a + b` ham, `a.operator+(b)` ham aynan bir xil funksiya chaqiruviga aylanadi. Operator yozuvi faqat dasturchi uchun qulaylik. Ish vaqtida u hech qanday qo‘shimcha xarajat bermaydi.

### 4.3. O‘zgartirib bo‘lmaydigan qoidalar

Operator funksiya bo‘lsa, istalgan belgini yangi operatorga aylantirsa bo‘ladimi? Masalan, darajaga ko‘tarish uchun `**`? Yoki `int` larni qo‘shishni o‘zgartirib qo‘ysa-chi?

Qayta yuklashning bir nechta qat’iy chegarasi bor:

1. Faqat tilda mavjud operatorlarni qayta yuklash mumkin. `**`, `@`, `&lt;&gt;` kabi yangi operator yaratib bo‘lmaydi.
2. Quyidagilarni umuman qayta yuklab bo‘lmaydi: `::`, `.`, `.*`, `?:`, `sizeof`, `typeid`.
3. Ustuvorlik va guruhlash tartibi o‘zgarmaydi (2-misoldagi `a + b * c`).
4. Operandlar soni o‘zgarmaydi. Ba’zi belgilarning ikki shakli bor: `-` ham binar (`a - b`), ham unar (`-a`). Har bir shakl alohida funksiya va o‘z operandlar sonini saqlaydi.
5. Operandlardan kamida bittasi foydalanuvchi turida bo‘lishi kerak. Ya’ni o‘rnatilgan turlar uchun operatorlarning ma’nosini o‘zgartirib bo‘lmaydi.

Oxirgi qoidani tekshiramiz:

**3-misol.** **`int`** **lar uchun** **`+`** **ni qayta yuklashga urinish**

```cpp
int operator+(int a, int b) {
    return a - b;                     // hamkasblarni aldash rejasi
}

int main() {
    return 2 + 2;
}
```

Kompilyator xabari:

```text
main.cpp:1:5: error: ‘int operator+(int, int)’ must have an argument of class or enumerated type
```

Kompilyator talab qilmaydigan, lekin undan kam bo‘lmagan muhim qoida ham bor: operator kutilgan ma’noni saqlashi kerak. `operator+` ichida ayirish yozsangiz, kompilyator indamaydi, lekin kodni o‘qigan har bir odam adashadi. `&amp;&amp;` va `||` ni qayta yuklamang ham: o‘rnatilgan versiyasi ikkinchi operandni kerak bo‘lmasa hisoblamaydi, qayta yuklangani esa doim ikkalasini hisoblaydi.

### 4.4. `const` esdan chiqsa

2-misolda operatorlar `const` edi. Ko‘p qo‘llanmalarda va talabalar kodida `Kasr operator+(const Kasr& b)` ni oxirida `const` siz uchratasiz. Kod ishlaydi-ku, nima farqi bor?

**4-misol.** **`const`** **siz operator va o‘zgarmas kasr**

```cpp
class Kasr {
public:
    Kasr(long long surat = 0, long long maxraj = 1) : s(surat), m(maxraj) {}

    Kasr operator+(const Kasr& b) {   // oxirida const yo‘q
        return Kasr(s * b.m + b.s * m, m * b.m);
    }

private:
    long long s, m;
};

Kasr ikkiBaravar(const Kasr& k) {
    return k + k;
}

int main() {
    const Kasr yarim(1, 2);
    Kasr bir = yarim + yarim;
    Kasr yana = ikkiBaravar(bir);
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:14:16: error: passing ‘const Kasr’ as ‘this’ argument discards qualifiers [-fpermissive]
main.cpp:19:24: error: passing ‘const Kasr’ as ‘this’ argument discards qualifiers [-fpermissive]
```

1-bobdagi xato aynan shu yerda qaytdi. `yarim + yarim` bu `yarim.operator+(yarim)`, `yarim` esa o‘zgarmas, `operator+` esa obyektni o‘zgartirmaslikka va’da bermagan. `const&` parametrli `ikkiBaravar` ichida ham xuddi shunday. `a + b` hech qachon `a` ni o‘zgartirmasligi kerak, demak bunday operator har doim `const` bo‘ladi. Parametr ham `const Kasr&`: o‘ng operand ham o‘zgarmaydi, nusxalanmaydi ham.

### 4.5. `k + 2` ishlaydi, `2 + k` esa yo‘q

Konstruktor `int` dan `Kasr` yasay olishini 4.1-bo‘limda eslatgan edik. Demak `k + 2` va `2 + k` ikkalasi ham ishlashi kerakdek. Tekshiramiz:

**5-misol. A’zo operator va chap tomondagi son**

```cpp
class Kasr {
public:
    Kasr(long long surat = 0, long long maxraj = 1) : s(surat), m(maxraj) {}

    Kasr operator+(const Kasr& b) const {
        return Kasr(s * b.m + b.s * m, m * b.m);
    }

private:
    long long s, m;
};

int main() {
    Kasr k(1, 2);
    Kasr x = k + 2;                   // k.operator+(Kasr(2)) — ishlaydi
    Kasr y = 2 + k;                   // 2.operator+(k) ???
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:16:16: error: no match for ‘operator+’ (operand types are ‘int’ and ‘Kasr’)
```

Kompilyator faqat ikkinchi satrdan shikoyat qildi. Sababi a’zo funksiya chaqiruvida. `k + 2` ifodasi `k.operator+(2)` ga aylanadi. Bu yerda `2` funksiya argumenti, argument esa konstruktor orqali kerakli turga o‘giriladi. `2 + k` uchun esa `2.operator+(k)` kerak bo‘lardi. `2` sinf obyekti emas, unda a’zo funksiyalar yo‘q. Kompilyator chap operand uchun yashirin o‘girish qilmaydi, chunki a’zo funksiya qaysi obyektda chaqirilishi o‘girishsiz aniq bo‘lishi kerak.

Kasrlarni qo‘shish o‘rin almashtiriladigan amal, shuning uchun `2 + k` ishlamasligi foydalanuvchini hayron qoldiradi. Yechim — operatorni sinf a’zosi emas, oddiy funksiya qilib yozish. Unda ikkala operand ham parametr bo‘ladi va ikkalasiga ham o‘girish qo‘llanadi:

**6-misol. Tashqi (a’zo bo‘lmagan) operator**

```cpp
#include <iostream>

class Kasr {
public:
    Kasr(long long surat = 0, long long maxraj = 1) : s(surat), m(maxraj) {}

    long long surati() const { return s; }
    long long maxraji() const { return m; }

    void chiqarish() const { std::cout << s << "/" << m << "\n"; }

private:
    long long s, m;
};

Kasr operator+(const Kasr& a, const Kasr& b) {
    return Kasr(a.surati() * b.maxraji() + b.surati() * a.maxraji(),
                a.maxraji() * b.maxraji());
}

int main() {
    Kasr k(1, 2);
    (k + 2).chiqarish();              // operator+(k, Kasr(2))
    (2 + k).chiqarish();              // operator+(Kasr(2), k)
    (k + k).chiqarish();
    return 0;
}
```

Natija:

```text
5/2
5/2
4/4
```

(Bu misolda qisqalik uchun qisqartirish olib tashlangan, shuning uchun `k + k` natijasi 4/4 ko‘rinishida chiqdi.)

Tashqi operator sinfning ochiq getterlari orqali ishladi, unga do‘stlik kerak bo‘lmadi (3-bobning 3.6-bo‘limi). Agar sinf ichki tasvirni getter orqali bermasa, xuddi shu funksiyani sinf ichida `friend` deb e’lon qilish mumkin. Ikkala usul ham to‘g‘ri. Asosiysi, operator a’zo bo‘lmasin.

Qachon a’zo, qachon tashqi? Amaliy qoida:

| Operator                             | Qanday yoziladi | Sabab                                                        |
| ------------------------------------ | --------------- | ------------------------------------------------------------ |
| `+`, `-`, `*`, `/`                   | Tashqi          | Ikkala operand teng huquqli, chap tomonga ham o‘girish kerak |
| `==`, `&lt;` va boshqa taqqoslashlar | Tashqi          | Xuddi shu sabab (5-bob)                                      |
| `+=`, `-=` va boshqalar              | A’zo            | Chap operandni o‘zgartiradi, u albatta bizning obyekt        |
| Unar `-`, `++`, `--`                 | A’zo            | Bitta operand, u bizning obyekt                              |
| `=`, `[]`                            | Faqat a’zo      | Til shuni talab qiladi (7-bob)                               |
| `&lt;&lt;`, `&gt;&gt;`               | Faqat tashqi    | Chap operand `std::ostream` (6-bob)                          |

### 4.6. Avval `+=`, keyin `+`

`k += x` ham kerak bo‘ladi, `k = k + x` deb yozish noqulay. Lekin `+` va `+=` da bir xil formulani ikki marta yozish takrorlanish va xato manbai. Qaysi biri ikkinchisi orqali yozilishi kerak?

Odatda avval `+=` yoziladi. U chap operandni joyida o‘zgartiradi, shuning uchun a’zo funksiya bo‘ladi. `+` esa tashqi funksiya sifatida chap operandning nusxasini olib, unga `+=` qo‘llaydi:

**7-misol.** **`+=`** **orqali** **`+`**

```cpp
#include <iostream>
#include <stdexcept>

class Kasr {
public:
    Kasr(long long surat = 0, long long maxraj = 1) : s(surat), m(maxraj) {
        if (m == 0) {
            throw std::invalid_argument("maxraj nol bo‘lishi mumkin emas");
        }
        qisqartirish();
    }

    Kasr& operator+=(const Kasr& b) {
        s = s * b.m + b.s * m;
        m = m * b.m;
        qisqartirish();
        return *this;                 // o‘zgargan obyektning o‘zi
    }

    Kasr& operator*=(const Kasr& b) {
        s *= b.s;
        m *= b.m;
        qisqartirish();
        return *this;
    }

    void chiqarish() const {
        std::cout << s;
        if (m != 1) {
            std::cout << "/" << m;
        }
        std::cout << "\n";
    }

private:
    long long s, m;

    static long long ekub(long long a, long long b) {
        if (a < 0) a = -a;
        while (b != 0) {
            long long q = a % b;
            a = b;
            b = q;
        }
        return a;
    }

    void qisqartirish() {
        if (m < 0) {
            s = -s;
            m = -m;
        }
        long long d = ekub(s, m);
        s /= d;
        m /= d;
    }
};

Kasr operator+(Kasr a, const Kasr& b) {   // a — nusxa, uni o‘zgartirish mumkin
    a += b;
    return a;
}

Kasr operator*(Kasr a, const Kasr& b) {
    a *= b;
    return a;
}

int main() {
    Kasr jami;                        // 0
    for (int i = 1; i <= 4; i++) {
        jami += Kasr(1, i * (i + 1)); // 1/2 + 1/6 + 1/12 + 1/20
    }
    jami.chiqarish();

    Kasr k(2, 3);
    (k * 3 + 1).chiqarish();          // 2/3 * 3 + 1
    (1 + k).chiqarish();
    k.chiqarish();                    // k o‘zgarmadi
    return 0;
}
```

Natija:

```text
4/5
3
5/3
2/3
```

Bu yondashuvning afzalliklari bor. Formula bitta joyda yozilgan. `+` do‘stlikka ham, getterga ham muhtoj emas, chunki u faqat ochiq `+=` ni chaqiradi. Tashqi `+` ning birinchi parametri ataylab qiymat bo‘yicha olingan: bizga baribir nusxa kerak edi, uni parametrning o‘zi beradi. Oxirgi satr `k` ning o‘zgarmaganini ko‘rsatadi: `+` nusxa ustida ishladi.

`+=` nima uchun `Kasr&` qaytaradi? `int` lar uchun `(a += b) += c` va `x = (a += b)` yozish mumkin, o‘z sinfimiz ham shunday ishlashi kerak. 3-darsning 6-bobidagi zanjirli chaqiruvni eslang: `*this` ni havola orqali qaytarish keyingi amal aynan shu obyekt ustida bajarilishini ta’minlaydi.

### 4.7. Bir operandli operatorlar: `-k` va `++k`

Unar minus va inkrement bitta operandga ega. Ular a’zo funksiya sifatida yozilsa, parametri umuman bo‘lmaydi: yagona operand `this`. Lekin `++k` va `k++` ikkalasi ham `operator++`. Kompilyator ularni qanday farqlaydi?

C++ da buning uchun shartli qoida bor: postfiks shaklga ishlatilmaydigan `int` parametri qo‘shiladi. Bu parametr hech qanday qiymat olib kelmaydi, u faqat ikki funksiyani bir-biridan ajratadigan belgi.

**8-misol. Unar minus, prefiks va postfiks** **`++`**

```cpp
#include <iostream>

class Kasr {
public:
    Kasr(long long surat = 0, long long maxraj = 1) : s(surat), m(maxraj) {}

    Kasr operator-() const {          // -k: yangi kasr, k o‘zgarmaydi
        return Kasr(-s, m);
    }

    Kasr& operator++() {              // ++k: avval oshiradi, keyin o‘zini qaytaradi
        s += m;                       // k + 1
        return *this;
    }

    Kasr operator++(int) {            // k++: eski qiymatning nusxasini qaytaradi
        Kasr eski = *this;
        ++(*this);
        return eski;
    }

    void chiqarish() const { std::cout << s << "/" << m << "\n"; }

private:
    long long s, m;
};

int main() {
    Kasr k(1, 3);
    (-k).chiqarish();
    (++k).chiqarish();                // 4/3
    (k++).chiqarish();                // hali 4/3
    k.chiqarish();                    // endi 7/3
    return 0;
}
```

Natija:

```text
-1/3
4/3
4/3
7/3
```

Prefiks `++k` obyektni o‘zgartirib, uning o‘zini havola orqali qaytaradi. Postfiks `k++` esa nusxa yaratishga majbur: o‘zgarishdan oldingi qiymatni qaytarish kerak, obyektning o‘zi esa allaqachon o‘zgargan. Shuning uchun u qiymat bo‘yicha qaytaradi va qo‘shimcha nusxa xarajati bor. `int` lar uchun bu farq ahamiyatsiz, kompilyator uni yo‘qotadi. Katta obyektlarda esa sikllarda `++i` yozish odati foydali.

Postfiks shaklini yozmasdan `k++` ishlatsak, kompilyator buni aniq aytadi:

**9-misol. Postfiks shakl yo‘q**

```cpp
class Hisoblagich {
public:
    Hisoblagich& operator++() {
        qiymat++;
        return *this;
    }

private:
    int qiymat = 0;
};

int main() {
    Hisoblagich h;
    ++h;
    h++;
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:15:6: error: no ‘operator++(int)’ declared for postfix ‘++’ [-fpermissive]
```

«Postfiks `++` uchun `operator++(int)` e’lon qilinmagan». Kompilyator prefiks va postfiksni chalkashtirib yubormaydi, faqat yetishmayotgan funksiyani so‘raydi.

### 4.8. Kasr juda katta bo‘lsa

Kasrning surati va maxraji `long long`. Ko‘p qo‘llanmalarda ular `int` bo‘ladi va bu ko‘pincha sezilmaydi. Qachon seziladi? Ko‘paytirishda surat va maxraj tez o‘sadi. Bir xil formulani `int` va `long long` bilan hisoblab ko‘ramiz:

**10-misol.** **`int`** **to‘lib ketishi**

```cpp
#include <iostream>

class KichikKasr {                    // surat va maxraj int da
public:
    KichikKasr(int surat, int maxraj) : s(surat), m(maxraj) {}
    KichikKasr operator*(const KichikKasr& b) const { return KichikKasr(s * b.s, m * b.m); }
    void chiqarish() const { std::cout << s << "/" << m << "\n"; }

private:
    int s, m;
};

class KattaKasr {                     // surat va maxraj long long da
public:
    KattaKasr(long long surat, long long maxraj) : s(surat), m(maxraj) {}
    KattaKasr operator*(const KattaKasr& b) const { return KattaKasr(s * b.s, m * b.m); }
    void chiqarish() const { std::cout << s << "/" << m << "\n"; }

private:
    long long s, m;
};

int main() {
    KichikKasr a(50000, 7);
    (a * a).chiqarish();
    KattaKasr b(50000, 7);
    (b * b).chiqarish();
    return 0;
}
```

Natija:

```text
-1794967296/49
2500000000/49
```

50000² = 2 500 000 000, `int` esa ko‘pi bilan 2 147 483 647 ni sig‘diradi. Ko‘paytma ishorali butun son chegarasidan chiqib ketdi va natija manfiy bo‘lib qoldi. `-Wall -Wextra` bilan ham kompilyator hech narsa demadi: u ish vaqtida qanday sonlar kelishini bilmaydi.

Xotirada nima bo‘ldi? `int` 32 bit. Protsessor ko‘paytmaning faqat pastki 32 bitini saqladi, ortib qolgan bitlar tashlab yuborildi. Qolgan bitlarning eng yuqorisi 1 bo‘lib qoldi va u ishora biti sifatida o‘qildi. C++ standarti bo‘yicha ishorali butun sonning to‘lib ketishi aniqlanmagan xatti-harakat, ya’ni kafolatlangan natija umuman yo‘q.

Kiberxavfsizlik yo‘nalishi talabalari uchun bu ahamiyatli: butun son to‘lib ketishi (CWE-190) xalqaro zaifliklar ro‘yxatining doimiy a’zosi. Hisoblangan o‘lcham to‘lib ketib kichik songa aylansa, dastur kerakligidan kichik xotira ajratadi, keyin unga ko‘proq yozadi. `long long` chegarani 9·10¹⁸ gacha suradi, lekin muammoni butunlay yo‘qotmaydi. Shuning uchun keyingi boblarda kasrlarni taqqoslashda ham ko‘paytmalar hajmini yodda tutamiz.

### Bob bo‘yicha xulosa

Operatorni qayta yuklash — `operator+` kabi maxsus nomli funksiya yozish. Kompilyator `a + b` ni a’zo funksiya bo‘lsa `a.operator+(b)` ga, tashqi funksiya bo‘lsa `operator+(a, b)` ga aylantiradi. Faqat mavjud operatorlarni qayta yuklash mumkin. Ustuvorlik va operandlar soni o‘zgarmaydi, kamida bitta operand foydalanuvchi turida bo‘ladi, `::`, `.`, `.*`, `?:`, `sizeof`, `typeid` qayta yuklanmaydi. Operandlarni o‘zgartirmaydigan operator `const` bo‘ladi, aks holda o‘zgarmas obyektlarda ishlamaydi. A’zo operatorda chap operand o‘girilmaydi, shuning uchun simmetrik operatorlar (`+`, `*`, `==`) tashqi funksiya sifatida yoziladi. Odatda avval a’zo `+=` yoziladi va u `*this` ni havola orqali qaytaradi, keyin tashqi `+` uni nusxa ustida chaqiradi. Unar operatorlar a’zo funksiya bo‘lib parametrsiz yoziladi. Postfiks `++`/`--` ishlatilmaydigan `int` parametri bilan farqlanadi va eski qiymatning nusxasini qaytaradi. Sonli maydonlarning to‘lib ketishi jim xato bo‘lib, kompilyator uni ogohlantirmaydi.

### Nazorat savollari

1. `a * b` ifodasini kompilyator qanday funksiya chaqiruviga aylantiradi: (a) `operator*` a’zo bo‘lsa; (b) tashqi bo‘lsa?
2. Nima uchun `operator**` yozib bo‘lmaydi? `int operator+(int, int)` nima uchun taqiqlangan?
3. 4-misoldagi xatoni tushuntiring. `operator+` ning nechta joyida `const` bo‘lishi kerak va har biri nimani kafolatlaydi?
4. 5-misolda `k + 2` kompilyatsiya qilindi, `2 + k` esa yo‘q. Farq nimada va uni qanday tuzatish mumkin?
5. Nima uchun `+=` `Kasr&` ni, `+` esa `Kasr` ni qaytaradi? Teskarisi qilinsa nima bo‘lardi?
6. Prefiks va postfiks `++` ning imzolari qanday farq qiladi? Nima uchun postfiks shakl qimmatroq?

### Amaliy topshiriqlar

1. 7-misoldagi `Kasr` ga `-=`, `/=` va ular orqali tashqi `-` va `/` operatorlarini qo‘shing. Nolga bo‘lishda `std::invalid_argument` chiqsin. 1/2 − 1/3 : 2/5 ni hisoblang va natijani qo‘lda tekshiring.
2. `Vektor2` sinfini yozing (x, y — `double`): `+`, `-`, unar `-`, songa ko‘paytirish (`v * 2` va `2 * v` ikkalasi ham ishlasin), `+=`. Qaysi operatorlar a’zo, qaysilari tashqi bo‘lganini izohda yozing.
3. `Vaqt` sinfini yozing (soat, daqiqa, soniya; ichida soniyalarda saqlansin). `+=` (soniyalar qo‘shish), `+`, prefiks va postfiks `++` (bir soniya qo‘shish) operatorlarini yozing. 23:59:59 dan keyin 00:00:00 bo‘lsin.
4. 5-misoldagi xatoni ikki usul bilan tuzating: tashqi `operator+` va getterlar; tashqi `operator+` va `friend`. Keyin konstruktorni `explicit` qiling. Qaysi ifodalar endi kompilyatsiya qilinmaydi va nima uchun?
5. `Pul` sinfi tiyinlarda `long long` saqlasin. `+`, `-`, `+=`, `-=` va songa ko‘paytirishni yozing. Ikki `Pul` ni bir-biriga ko‘paytirish ma’noga egami? Bunday operatorni yozasizmi?
6. 10-misolda `KichikKasr(46341, 1)` va `KichikKasr(46340, 1)` ni o‘ziga ko‘paytiring. Natijalarni `2147483647` bilan solishtirib tushuntiring. `KattaKasr` uchun qaysi son ko‘paytmada to‘lib ketishni boshlaydi?

## 5-bob. Taqqoslash operatorlari

### Bobning maqsadi

Ikki kasr qachon teng? 1/2 va 2/4 tengmi? Ikki sanadan qaysi biri oldin? Bu savollarga `int` uchun javob tayyor, o‘z sinfimiz uchun esa javobni o‘zimiz yozishimiz kerak. Bu bobda `==`, `!=`, `&lt;`, `&gt;`, `&lt;=`, `&gt;=` operatorlarini yozamiz, oltitasini ikkita asosiy operator orqali ifodalaymiz, sanalarni taqqoslashdagi keng tarqalgan xatoni ko‘ramiz va taqqoslash operatorlari bir-biriga mos bo‘lishi nimani anglatishini tushunamiz. Oxirida o‘z sinfimiz obyektlarini `&lt;` yordamida saralaymiz.

Bobdan keyin taqqoslash operatorlarini to‘g‘ri imzo bilan yozib, ularning natijalari bir-biriga zid emasligini tekshira olishingiz kerak.

### 5.1. 1/2 va 2/4 tengmi?

Matematikada albatta teng. Dasturda-chi? Eng sodda yo‘l — maydonlarni birma-bir solishtirish. Ikki sinfni yonma-yon qo‘yamiz: biri kasrni qisqartirmaydi, ikkinchisi qisqartiradi.

**1-misol. Maydonlar bo‘yicha tenglik**

```cpp
#include <iostream>

class XomKasr {                       // qisqartirmaydi
public:
    XomKasr(long long surat, long long maxraj) : s(surat), m(maxraj) {}
    long long surati() const { return s; }
    long long maxraji() const { return m; }

private:
    long long s, m;
};

bool operator==(const XomKasr& a, const XomKasr& b) {
    return a.surati() == b.surati() && a.maxraji() == b.maxraji();
}

class Kasr {                          // har doim qisqargan holda saqlaydi
public:
    Kasr(long long surat = 0, long long maxraj = 1) : s(surat), m(maxraj) {
        if (m < 0) {
            s = -s;
            m = -m;
        }
        long long a = s < 0 ? -s : s, b = m;
        while (b != 0) {
            long long q = a % b;
            a = b;
            b = q;
        }
        s /= a;
        m /= a;
    }
    long long surati() const { return s; }
    long long maxraji() const { return m; }

private:
    long long s, m;                   // invariant: m > 0, ekub(s, m) = 1
};

bool operator==(const Kasr& a, const Kasr& b) {
    return a.surati() == b.surati() && a.maxraji() == b.maxraji();
}

int main() {
    std::cout << std::boolalpha;
    std::cout << "XomKasr: 1/2 == 2/4 ? " << (XomKasr(1, 2) == XomKasr(2, 4)) << "\n";
    std::cout << "Kasr:    1/2 == 2/4 ? " << (Kasr(1, 2) == Kasr(2, 4)) << "\n";
    std::cout << "Kasr:    -1/2 == 1/-2 ? " << (Kasr(-1, 2) == Kasr(1, -2)) << "\n";
    std::cout << "Kasr:    3 == 6/2 ? " << (Kasr(3) == Kasr(6, 2)) << "\n";
    return 0;
}
```

Natija:

```text
XomKasr: 1/2 == 2/4 ? false
Kasr:    1/2 == 2/4 ? true
Kasr:    -1/2 == 1/-2 ? true
Kasr:    3 == 6/2 ? true
```

Ikkala `operator==` ning matni bir xil, natijalar esa har xil. Farq taqqoslashda emas, sinf invariantida. `Kasr` har doim qisqargan va maxraji musbat holda saqlanadi, shuning uchun bitta sonning faqat bitta yozuvi bor. Bunday holda maydonlarni solishtirish to‘g‘ri. `XomKasr` da esa bitta sonning cheksiz ko‘p yozuvi bor va maydonlar bo‘yicha taqqoslash noto‘g‘ri javob beradi.

Bu darsning muhim kuzatuvlaridan biri. Operatorning to‘g‘riligi ko‘pincha konstruktor nima kafolatlashiga bog‘liq. 3-darsda «konstruktor invariantni o‘rnatadi» deganimizning amaliy foydasi shu yerda ko‘rinadi: invariant tufayli `==` bitta satrdan iborat bo‘ldi.

`std::boolalpha` — `bool` qiymatlarni `1`/`0` emas, `true`/`false` ko‘rinishida chiqarish uchun.

### 5.2. Olti operator, ikkita formula

Taqqoslash operatorlari oltita. Har birini alohida formula bilan yozish kerakmi?

Kerak emas. Ikkitasini yozish yetarli, qolganlari ular orqali ifodalanadi:

| Operator    | Ifodasi       |
| ----------- | ------------- |
| `a != b`    | `!(a == b)`   |
| `a &gt; b`  | `b &lt; a`    |
| `a &lt;= b` | `!(b &lt; a)` |
| `a &gt;= b` | `!(a &lt; b)` |

Kasrlar uchun `a/b &lt; c/d` ni qanday hisoblaymiz? Ikkala tomonni `b·d` ga ko‘paytirsak, `a·d &lt; c·b` chiqadi. Bu faqat `b·d &gt; 0` bo‘lgandagina to‘g‘ri: manfiy songa ko‘paytirilsa, tengsizlik belgisi aylanadi. Bizning invariantimiz maxrajni doim musbat saqlaydi. Yana bir marta invariant formulani soddalashtirdi.

**2-misol. Oltita taqqoslash operatori**

```cpp
#include <iomanip>
#include <iostream>

class Kasr {
public:
    Kasr(long long surat = 0, long long maxraj = 1) : s(surat), m(maxraj) {
        if (m < 0) {
            s = -s;
            m = -m;
        }
        long long a = s < 0 ? -s : s, b = m;
        while (b != 0) {
            long long q = a % b;
            a = b;
            b = q;
        }
        s /= a;
        m /= a;
    }
    long long surati() const { return s; }
    long long maxraji() const { return m; }

private:
    long long s, m;                   // invariant: m > 0, ekub(s, m) = 1
};

bool operator==(const Kasr& a, const Kasr& b) {
    return a.surati() == b.surati() && a.maxraji() == b.maxraji();
}

bool operator<(const Kasr& a, const Kasr& b) {
    return a.surati() * b.maxraji() < b.surati() * a.maxraji();   // maxrajlar musbat
}

bool operator!=(const Kasr& a, const Kasr& b) { return !(a == b); }
bool operator>(const Kasr& a, const Kasr& b)  { return b < a; }
bool operator<=(const Kasr& a, const Kasr& b) { return !(b < a); }
bool operator>=(const Kasr& a, const Kasr& b) { return !(a < b); }

void solishtir(const Kasr& a, const Kasr& b) {
    std::cout << std::setw(4) << a.surati() << "/" << std::left << std::setw(3) << a.maxraji()
              << " va " << std::right << std::setw(3) << b.surati() << "/"
              << std::left << std::setw(3) << b.maxraji() << std::right;
    bool javob[6] = {a == b, a != b, a < b, a > b, a <= b, a >= b};
    for (int i = 0; i < 6; i++) {
        std::cout << std::setw(4) << javob[i];
    }
    std::cout << "\n";
}

int main() {
    const char* nomlar[6] = {"==", "!=", "<", ">", "<=", ">="};
    std::cout << std::setw(19) << "";
    for (int i = 0; i < 6; i++) {
        std::cout << std::setw(4) << nomlar[i];
    }
    std::cout << "\n";
    solishtir(Kasr(1, 3), Kasr(1, 2));
    solishtir(Kasr(2, 4), Kasr(1, 2));
    solishtir(Kasr(-1, 2), Kasr(1, -3));
    solishtir(Kasr(7), Kasr(13, 2));
    return 0;
}
```

Natija:

```text
                     ==  !=   <   >  <=  >=
   1/3   va   1/2     0   1   1   0   1   0
   1/2   va   1/2     1   0   0   0   1   1
  -1/2   va  -1/3     0   1   1   0   1   0
   7/1   va  13/2     0   1   0   1   0   1
```

Har bir ustun bitta operatorning javobi (`1` — rost, `0` — yolg‘on). Ikkinchi qatorda 2/4 qisqartirilib 1/2 ko‘rinishida chiqdi. Bitta yaxshi sinov: har bir qatorda `&lt;`, `==` va `&gt;` dan aynan bittasi `1` bo‘lishi kerak. Shunday bo‘ldi.

Barcha operatorlar tashqi funksiyalar, sababini 4-bobda ko‘rdik: ikkala operand teng huquqli, `2 &lt; k` ham ishlashi kerak. Ular `bool` qaytaradi va parametrlari `const&`. Taqqoslash hech narsani o‘zgartirmaydi.

Qolgan to‘rttasini `==` va `&lt;` orqali yozish faqat yozuvni qisqartirish uchun emas. Agar `&lt;=` ni alohida formula bilan yozsak va unda xato qilsak, `a &lt; b` va `a &lt;= b` bir-biriga zid javob berishi mumkin. Bitta formula bo‘lsa, ular hech qachon ziddiyatga kirmaydi.

C++20 da `&lt;=&gt;` («kosmik kema») operatori paydo bo‘ldi, u oltitasini bittada yozishga imkon beradi. Bu kursda C++17 ishlatiladi, shuning uchun uni faqat eslatib o‘tamiz.

### 5.3. 1-fevral 15-yanvardan oldinmi?

Sanalarni taqqoslash eng ko‘p uchraydigan vazifalardan biri, va unda talabalar deyarli har yili bir xil xatoga yo‘l qo‘yadi. Quyidagi `&lt;` ga qarang. U to‘g‘riga o‘xshaydi:

**3-misol. Sanalarni taqqoslashdagi xato**

```cpp
#include <iostream>

class Sana {
public:
    Sana(int k, int o, int y) : kun(k), oy(o), yil(y) {}
    int kuni() const { return kun; }
    int oyi() const { return oy; }
    int yili() const { return yil; }

private:
    int kun, oy, yil;
};

bool xatoKichik(const Sana& a, const Sana& b) {          // talabalar ko‘p yozadigan variant
    return a.kuni() < b.kuni() || a.oyi() < b.oyi() || a.yili() < b.yili();
}

bool operator<(const Sana& a, const Sana& b) {           // to‘g‘ri variant
    if (a.yili() != b.yili()) {
        return a.yili() < b.yili();
    }
    if (a.oyi() != b.oyi()) {
        return a.oyi() < b.oyi();
    }
    return a.kuni() < b.kuni();
}

int main() {
    Sana fevral1(1, 2, 2026), yanvar15(15, 1, 2026);
    std::cout << std::boolalpha;
    std::cout << "xato:    1.2 < 15.1 ? " << xatoKichik(fevral1, yanvar15) << "\n";
    std::cout << "xato:    15.1 < 1.2 ? " << xatoKichik(yanvar15, fevral1) << "\n";
    std::cout << "to‘g‘ri: 1.2 < 15.1 ? " << (fevral1 < yanvar15) << "\n";
    std::cout << "to‘g‘ri: 15.1 < 1.2 ? " << (yanvar15 < fevral1) << "\n";
    return 0;
}
```

Natija:

```text
xato:    1.2 < 15.1 ? true
xato:    15.1 < 1.2 ? true
to‘g‘ri: 1.2 < 15.1 ? false
to‘g‘ri: 15.1 < 1.2 ? true
```

Noto‘g‘ri variant ikkala savolga ham «ha» dedi: 1-fevral 15-yanvardan ham oldin, ham keyin bo‘lib chiqdi. Xato shundaki, `||` zanjiri har bir maydonni boshqalaridan mustaqil tekshiradi. Kun kichik bo‘lsa, oy va yil qanday bo‘lishidan qat’i nazar `true` qaytaradi.

To‘g‘ri yondashuv lug‘atdagi so‘zlar tartibi kabi ishlaydi: avval eng muhim maydon (yil) solishtiriladi, faqat ular teng bo‘lsa keyingisiga (oy) o‘tiladi, va hokazo. Bunday tartib leksikografik deyiladi. Ko‘p maydonli har qanday obyektni (familiya, keyin ism; ball, keyin jarima) shu usulda solishtiriladi. 8-bobdagi loyihada ishtirokchilar reytingi aynan shunday tuziladi.

Xatoni qanday sezish mumkin edi? Natijada ko‘rinib turibdi: `a &lt; b` va `b &lt; a` bir vaqtda rost bo‘lishi mumkin emas. Har qanday `&lt;` ni yozgach, shu oddiy sinovni o‘tkazing.

### 5.4. Teng emas, lekin hech biri kichik ham emas

Tekislikdagi nuqtalar uchun `==` ni koordinatalar bo‘yicha, `&lt;` ni esa koordinata boshidan masofa bo‘yicha yozdik. Har biri o‘zicha mantiqli. Birgalikda-chi?

**4-misol. Bir-biriga mos kelmaydigan** **`==`** **va** **`&lt;`**

```cpp
#include <iostream>

class Nuqta {
public:
    Nuqta(long long x, long long y) : x_(x), y_(y) {}
    long long x() const { return x_; }
    long long y() const { return y_; }
    long long masofaKvadrati() const { return x_ * x_ + y_ * y_; }

private:
    long long x_, y_;
};

bool operator==(const Nuqta& a, const Nuqta& b) {
    return a.x() == b.x() && a.y() == b.y();
}

bool operator<(const Nuqta& a, const Nuqta& b) {
    return a.masofaKvadrati() < b.masofaKvadrati();
}

int main() {
    Nuqta p(3, 4), q(4, 3);
    std::cout << std::boolalpha;
    std::cout << "p == q ? " << (p == q) << "\n";
    std::cout << "p <  q ? " << (p < q) << "\n";
    std::cout << "q <  p ? " << (q < p) << "\n";
    return 0;
}
```

Natija:

```text
p == q ? false
p <  q ? false
q <  p ? false
```

`p` va `q` teng emas, lekin hech biri ikkinchisidan kichik ham emas. Sonlar uchun bunday bo‘lmaydi: ikki son yo teng, yo biri kichik. Bu nuqtalar bilan ishlaydigan dasturchi esa «`p &lt; q` ham, `q &lt; p` ham yolg‘on, demak ular teng» deb o‘ylaydi va adashadi. Masalan, takrorlanmaydigan elementlar to‘plami (11-darsdagi `std::set`) elementlarni faqat `&lt;` orqali taqqoslaydi va bunday nuqtalardan bittasini «takror» deb tashlab yuboradi.

Qoida: `!(a &lt; b) &amp;&amp; !(b &lt; a)` va `a == b` bir xil javob berishi kerak. Nuqtalar uchun ikki yo‘l bor. Agar masofa bo‘yicha tartib kerak bo‘lsa, uni `&lt;` deb emas, alohida nomli funksiya qilib yozing: `yaqinroqmi(a, b)`. Agar `&lt;` kerak bo‘lsa, uni `==` ga mos qiling, masalan, avval `x`, keyin `y` bo‘yicha leksikografik.

Ba’zi sinflar uchun tabiiy tartib umuman yo‘q. Ikki rangdan qaysi biri «kichik»? Ikki talabadan-chi? Bunday sinflarga `==` yetarli, `&lt;` ni zo‘rlab o‘ylab topish shart emas.

### 5.5. O‘z sinfimizni saralash

Taqqoslash operatorlari bo‘lsa, Dasturlash 1 da sonlar uchun yozgan saralash algoritmini o‘z sinfimiz obyektlari uchun ishlata olamizmi?

**5-misol. Sanalar massivini saralash**

```cpp
#include <iostream>

class Sana {
public:
    Sana(int k = 1, int o = 1, int y = 2000) : kun(k), oy(o), yil(y) {}
    void chiqarish() const { std::cout << kun << "." << oy << "." << yil; }

    friend bool operator<(const Sana& a, const Sana& b);

private:
    int kun, oy, yil;
};

bool operator<(const Sana& a, const Sana& b) {
    if (a.yil != b.yil) {
        return a.yil < b.yil;
    }
    if (a.oy != b.oy) {
        return a.oy < b.oy;
    }
    return a.kun < b.kun;
}

void saralash(Sana s[], int n) {                  // pufakchali saralash
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (s[j + 1] < s[j]) {                // yagona talab — operator<
                Sana t = s[j];
                s[j] = s[j + 1];
                s[j + 1] = t;
            }
        }
    }
}

int main() {
    Sana muddatlar[5] = {Sana(15, 1, 2027), Sana(1, 2, 2026), Sana(31, 12, 2026),
                         Sana(15, 1, 2026), Sana(1, 9, 2026)};
    saralash(muddatlar, 5);
    for (int i = 0; i < 5; i++) {
        muddatlar[i].chiqarish();
        std::cout << "\n";
    }
    return 0;
}
```

Natija:

```text
15.1.2026
1.2.2026
1.9.2026
31.12.2026
15.1.2027
```

Saralash funksiyasi sonlar uchun yozilganidan faqat bitta joyda farq qiladi: massiv turi. Algoritm elementlar haqida bitta narsani bilishi kerak: ulardan qaysi biri kichik. Buni `operator&lt;` beradi.

Bu safar `operator&lt;` getterlar orqali emas, do‘st funksiya sifatida yozildi. `Sana` getterlarsiz ham yashay oladi va taqqoslash uning interfeysining bir qismi (3-bob, 3.3). Ikkala usul ham to‘g‘ri, siz qaysi birini tanlasangiz, butun sinf bo‘ylab bir xil qiling.

9-darsda shu saralash funksiyasi istalgan tur uchun bitta qilib yoziladi (shablonlar), 11-darsda esa standart kutubxonadagi `std::sort` ishlatiladi. Ikkalasi ham elementlardan faqat `&lt;` ni talab qiladi. Bugun yozgan operatoringiz o‘shanda ham ishlaydi.

### Bob bo‘yicha xulosa

Taqqoslash operatorlari tashqi funksiyalar sifatida yoziladi, `bool` qaytaradi va ikkala parametrni `const&` orqali oladi. Odatda faqat `==` va `&lt;` formulasi yoziladi, qolgan to‘rttasi ular orqali ifodalanadi. Shunda ular hech qachon bir-biriga zid javob bermaydi. Sinf invarianti (kasr qisqargan, maxraj musbat) taqqoslash formulalarini soddalashtiradi va to‘g‘riligini ta’minlaydi. Ko‘p maydonli obyektlar leksikografik tartibda taqqoslanadi: muhimroq maydon teng bo‘lgandagina keyingisiga o‘tiladi. Maydonlarni `||` bilan mustaqil taqqoslash xato. `&lt;` va `==` bir-biriga mos bo‘lishi kerak: `!(a &lt; b) &amp;&amp; !(b &lt; a)` faqat `a == b` bo‘lganda rost. Tabiiy tartib bo‘lmasa, `&lt;` yozilmaydi. `operator&lt;` bo‘lsa, o‘z sinfimiz obyektlarini odatiy saralash algoritmlari bilan saralash mumkin.

### Nazorat savollari

1. 1-misolda bir xil matnli ikki `operator==` har xil natija berdi. Nima uchun? Bunda konstruktorning roli qanday?
2. `a/b &lt; c/d` ni `a·d &lt; c·b` ga almashtirish qaysi shartda to‘g‘ri? `Kasr` sinfi bu shartni qanday kafolatlaydi?
3. `&lt;=` va `&gt;=` ni `&lt;` orqali yozing. Nima uchun ularni alohida formula bilan yozish xavfli?
4. 3-misoldagi `xatoKichik` funksiyasi qayerda xato qiladi? Uning xatoligini qaysi oddiy sinov bilan aniqlash mumkin?
5. 4-misoldagi `Nuqta` uchun «mos kelmaydigan» taqqoslash nimani anglatadi? Uni qanday ikki usulda tuzatish mumkin?
6. 5-misoldagi saralash funksiyasi `Sana` haqida qaysi bitta narsani bilishi kerak? `operator&lt;` noto‘g‘ri yozilsa (3-misoldagidek), saralash natijasi qanday bo‘ladi?

### Amaliy topshiriqlar

1. 2-misoldagi `Kasr` ga 4-bobdagi arifmetik operatorlarni qo‘shing va 1/2, 1/3, 1/4, ... 1/10 kasrlarining yig‘indisi 2 dan kichik ekanini `&lt;` yordamida tekshiring.
2. `Vaqt` sinfi (soat, daqiqa) uchun oltita taqqoslash operatorini yozing. Ikki vaqtning har bir juftligi uchun «`&lt;`, `==`, `&gt;` dan aynan bittasi rost» shartini barcha 24·60 ta vaqtdan tasodifiy olingan 1000 juftlikda tekshiradigan sinov yozing.
3. 3-misoldagi `xatoKichik` bilan 5-misoldagi saralashni ishlating (operatorni almashtiring). Massiv qanday tartibda chiqadi? Natijani tushuntiring.
4. `Talaba` sinfi (familiya, ism, kurs) uchun `&lt;` ni yozing: avval familiya, keyin ism bo‘yicha (`std::string` larning o‘z `&lt;` operatori bor). 6 ta talabani saralang. Bir xil familiyali talabalarni ham qo‘shing.
5. 4-misoldagi `Nuqta` ning `&lt;` operatorini `==` ga mos qilib qayta yozing va masofa bo‘yicha taqqoslashni `yaqinroqmi` nomli funksiyaga chiqaring. 5 ta nuqtani ikkala mezon bo‘yicha alohida saralang.
6. `Kasr` ning `operator&lt;` ida `a.surati() * b.maxraji()` ko‘paytmasi qaysi qiymatlarda `long long` chegarasidan chiqadi? Ikkita shunday kasr toping va taqqoslash natijasi noto‘g‘ri chiqishini dastur bilan ko‘rsating.

## 6-bob. Chiqarish va kiritish operatorlari

### Bobning maqsadi

Kasrlarni qo‘shish va taqqoslashni o‘rgandik, lekin natijani ekranga chiqarish uchun hali ham alohida `chiqarish()` funksiyasini chaqiramiz. `std::cout &lt;&lt; k` deb yozish uchun nima kerak? Bu bobda `&lt;&lt;` operatori nima uchun sinf a’zosi bo‘la olmasligini, uning to‘g‘ri imzosini, oqimni havola orqali qaytarish nima berishini va operator ichida nimalarni yozmaslik kerakligini ko‘ramiz. Keyin teskari amal, `&gt;&gt;` bilan kasrni klaviaturadan o‘qiymiz va noto‘g‘ri kiritishni to‘g‘ri qayta ishlaymiz.

Bobdan keyin istalgan sinfingiz uchun `&lt;&lt;` va `&gt;&gt;` ni yozib, ularni `int` kabi zanjirda ishlata olishingiz kerak.

### 6.1. `chiqarish()` nimasi bilan yomon?

Kasrni gap ichida chiqarish kerak: «Natija: 5/6 (taxminan 0.833333)». `chiqarish()` bilan bu uchta alohida satr bo‘ladi. `std::cout` zanjiriga qo‘shib ko‘ramiz:

**1-misol. Sinf obyektini** **`std::cout`** **ga yuborish**

```cpp
#include <iostream>

class Kasr {
public:
    Kasr(long long surat = 0, long long maxraj = 1) : s(surat), m(maxraj) {}
    void chiqarish() const { std::cout << s << "/" << m; }

private:
    long long s, m;
};

int main() {
    Kasr k(5, 6);
    std::cout << "Natija: ";          // shunday yozishga majburmiz
    k.chiqarish();
    std::cout << "\n";

    std::cout << "Natija: " << k << "\n";    // shunday yozmoqchimiz
    return 0;
}
```

Kompilyator xabari (birinchi satri):

```text
main.cpp:18:29: error: no match for ‘operator<<’ (operand types are ‘std::basic_ostream<char>’ and ‘Kasr’)
```

Kompilyator `&lt;&lt;` ning chap tomonida `std::ostream` ni (xabardagi `std::basic_ostream&lt;char&gt;` — uning to‘liq nomi), o‘ng tomonida `Kasr` ni ko‘rib, mos funksiyani topmadi. Haqiqiy xabar bundan ancha uzun: kompilyator `int`, `double`, `char*` va boshqa turlar uchun o‘nlab tayyor `operator&lt;&lt;` ni sanab, ularning hech biri to‘g‘ri kelmasligini tushuntiradi. Bunday uzun xabarni ko‘rib qo‘rqmang, birinchi satrini o‘qing.

`chiqarish()` ning yana bir kamchiligi bor: u qattiq `std::cout` ga bog‘langan. Kasrni xatolar oqimi `std::cerr` ga yoki faylga yozish kerak bo‘lsa, yangi funksiya yozishga to‘g‘ri keladi.

### 6.2. A’zo qilib ko‘ramiz

4-bobda binar operatorni a’zo funksiya sifatida yozdik. `&lt;&lt;` ni ham `Kasr` ning a’zosi qilsak bo‘ladimi?

**2-misol. A’zo** **`operator&lt;&lt;`**

```cpp
#include <iostream>

class Kasr {
public:
    Kasr(long long surat = 0, long long maxraj = 1) : s(surat), m(maxraj) {}

    std::ostream& operator<<(std::ostream& oqim) const {
        oqim << s << "/" << m;
        return oqim;
    }

private:
    long long s, m;
};

int main() {
    Kasr k(5, 6);
    k << std::cout;                   // k.operator<<(std::cout)
    std::cout << "\n";
    return 0;
}
```

Natija:

```text
5/6
```

Kompilyatsiya qilindi va ishladi, lekin `k &lt;&lt; std::cout` yozuvi teskari. A’zo operatorda chap operand doim sinf obyekti bo‘ladi (4.2-bo‘lim), bizga esa chap tomonda oqim kerak. `std::cout &lt;&lt; k` uchun a’zo funksiya `std::ostream` sinfida bo‘lishi kerak edi, standart kutubxonaning sinfiga esa biz hech narsa qo‘sha olmaymiz.

Xulosa: `&lt;&lt;` faqat tashqi funksiya bo‘la oladi. 4-bobdagi `2 + k` bilan bir xil vaziyat, faqat bu yerda boshqa yo‘l umuman yo‘q.

### 6.3. To‘g‘ri shakl

Tashqi `operator&lt;&lt;` ikki parametr oladi: chapda oqim, o‘ngda bizning obyekt. U nimani qaytarishi kerak?

**3-misol. Tashqi** **`operator&lt;&lt;`**

```cpp
#include <iostream>

class Kasr {
public:
    Kasr(long long surat = 0, long long maxraj = 1) : s(surat), m(maxraj) {}

    double qiymati() const { return static_cast<double>(s) / m; }

    friend std::ostream& operator<<(std::ostream& oqim, const Kasr& k);

private:
    long long s, m;
};

std::ostream& operator<<(std::ostream& oqim, const Kasr& k) {
    oqim << k.s;
    if (k.m != 1) {
        oqim << "/" << k.m;
    }
    return oqim;
}

int main() {
    Kasr k(5, 6), butun(3);
    std::cout << "Natija: " << k << " (taxminan " << k.qiymati() << ")\n";
    std::cout << "Butun: " << butun << ", ikkisi: " << k << " va " << butun << "\n";
    std::cerr << "Xatolar oqimiga ham: " << k << "\n";
    return 0;
}
```

Natija:

```text
Natija: 5/6 (taxminan 0.833333)
Butun: 3, ikkisi: 5/6 va 3
```

Imzoning har bir qismining sababi bor:

- Birinchi parametr `std::ostream&`. Oqimni nusxalab bo‘lmaydi (bitta ekran, bitta fayl), shuning uchun u havola orqali olinadi. `const` emas, chunki oqimga yozish uning holatini o‘zgartiradi.
- Ikkinchi parametr `const Kasr&`. Chiqarish obyektni o‘zgartirmaydi.
- Funksiya ichida `std::cout` emas, `oqim` ishlatiladi. Shuning uchun xuddi shu funksiya `std::cerr` bilan ham ishladi va kelajakda fayl oqimi bilan ham ishlaydi.
- Qaytariladigan qiymat `std::ostream&`, ya’ni shu oqimning o‘zi.

Natijada uchinchi satr ko‘rinmayapti, chunki `std::cerr` boshqa oqim. Terminalda u `std::cout` bilan aralashib ko‘rinadi, lekin bu qo‘llanmadagi natijalar faqat `std::cout` dan olingan. Bu ham foydali: ekranga chiqadigan natija va xatolar haqidagi xabarlarni bir-biridan ajratish mumkin.

`Kasr` surat va maxrajni getter orqali bermaydi, shuning uchun operator do‘st qilib e’lon qilindi. Agar sinfda getterlar bo‘lsa, `friend` kerak emas (3-bob, 3.6). Ko‘p kitoblarda «`&lt;&lt;` doim `friend` bo‘ladi» deb yoziladi. Bu noaniq. U doim tashqi funksiya bo‘ladi, do‘stlik esa faqat yopiq maydonlar kerak bo‘lsa kerak.

### 6.4. Nima uchun oqimni qaytaramiz?

`operator&lt;&lt;` `void` qaytarsa ham bitta kasrni chiqarardi. Unda nima yo‘qoladi?

`std::cout &lt;&lt; "Natija: " &lt;&lt; k &lt;&lt; "\n"` ifodasi chapdan o‘ngga guruhlanadi:

```cpp
((std::cout << "Natija: ") << k) << "\n";
```

Har bir qavs ichidagi amal tugagach, uning natijasi keyingi `&lt;&lt;` ning chap operandi bo‘ladi. Agar `(... &lt;&lt; k)` `void` qaytarsa, oxirgi `&lt;&lt; "\n"` ning chap tomonida hech narsa qolmaydi:

**4-misol.** **`void`** **qaytaruvchi** **`operator&lt;&lt;`**

```cpp
#include <iostream>

class Kasr {
public:
    Kasr(long long surat = 0, long long maxraj = 1) : s(surat), m(maxraj) {}
    friend void operator<<(std::ostream& oqim, const Kasr& k);

private:
    long long s, m;
};

void operator<<(std::ostream& oqim, const Kasr& k) {
    oqim << k.s << "/" << k.m;
}

int main() {
    Kasr k(5, 6);
    std::cout << k;                   // bu ishlaydi
    std::cout << "Natija: " << k << "\n";    // bu esa yo‘q
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:19:34: error: invalid operands of types ‘void’ and ‘const char [2]’ to binary ‘operator<<’
```

«`void` va `const char [2]` turidagi operandlar binar `operator&lt;&lt;` uchun yaroqsiz». Bu aynan `(void) &lt;&lt; "\n"`: chap tomonda qiymat yo‘q. Oqimni havola orqali qaytarish zanjirni davom ettiradi. 3-darsdagi zanjirli chaqiruv (`*this` ni havola orqali qaytarish) va 4-bobdagi `+=` bilan bir xil g‘oya, faqat bu yerda qaytariladigan obyekt bizniki emas, oqimniki.

### 6.5. Operator ichida `std::endl` yozmang

Talabalar ko‘pincha `operator&lt;&lt;` ichiga chiroyli bo‘lsin deb sarlavha, yangi satr yoki `std::endl` qo‘shishadi. Kasrni ro‘yxatda, jadvalda, qavs ichida chiqarmoqchi bo‘lsak nima bo‘ladi?

**5-misol. Yangi satrni o‘zi qo‘shadigan operator**

```cpp
#include <iostream>

class Kasr {
public:
    Kasr(long long surat = 0, long long maxraj = 1) : s(surat), m(maxraj) {}
    friend std::ostream& operator<<(std::ostream& oqim, const Kasr& k);

private:
    long long s, m;
};

std::ostream& operator<<(std::ostream& oqim, const Kasr& k) {
    oqim << "Kasr: " << k.s << "/" << k.m << std::endl;    // ortiqcha bezak
    return oqim;
}

int main() {
    Kasr a(1, 2), b(1, 3);
    std::cout << "[" << a << "] + [" << b << "]\n";
    return 0;
}
```

Natija:

```text
[Kasr: 1/2
] + [Kasr: 1/3
]
```

Operator kasrni qanday kontekstda chiqarishini bilmaydi va bilmasligi kerak. Satr qayerda tugashi, oldida qanday so‘z turishi — buni chaqiruvchi hal qiladi. `int` uchun `std::cout &lt;&lt; 5` faqat `5` ni chiqaradi, yangi satr qo‘shmaydi. O‘z sinfingizning operatori ham xuddi shunday tutsin: faqat obyektning o‘zini, ortiqcha belgilarsiz.

### 6.6. Kasrni klaviaturadan o‘qish

`&gt;&gt;` ni xuddi shu sxema bo‘yicha yozamiz: tashqi funksiya, chapda `std::istream&`, o‘ngda obyekt, qaytariladigan qiymat — oqim. Farqi bitta: obyekt o‘zgaradi, shuning uchun u `const` emas. Lekin foydalanuvchi «3/4» o‘rniga «abc» yoki «5/0» kiritsa-chi?

Ikkita qoidaga amal qilamiz. Birinchisi, xato kiritishda obyekt o‘zgarmasin: avval hammasi vaqtinchalik o‘zgaruvchilarga o‘qiladi va tekshiriladi, faqat oxirida obyektga yoziladi. Ikkinchisi, xato haqida oqimning o‘zi xabar bersin. Har bir oqimda xato holati bor: `std::cin &gt;&gt; x` son o‘rniga harf ko‘rsa, oqim «muvaffaqiyatsiz» holatga o‘tadi va `if (std::cin &gt;&gt; x)` yolg‘on bo‘ladi. Dasturlash 1 da buni `int` lar bilan ko‘rgansiz. O‘z operatorimiz ham xatoni xuddi shunday bildirishi kerak, buning uchun `oqim.setstate(std::ios::failbit)` chaqiriladi.

**6-misol.** **`operator&gt;&gt;`** **va noto‘g‘ri kiritish**

```cpp
#include <iostream>

class Kasr {
public:
    Kasr(long long surat = 0, long long maxraj = 1) : s(surat), m(maxraj) {
        if (m < 0) {
            s = -s;
            m = -m;
        }
        long long a = s < 0 ? -s : s, b = m;
        while (b != 0) {
            long long q = a % b;
            a = b;
            b = q;
        }
        s /= a;
        m /= a;
    }

    friend std::ostream& operator<<(std::ostream& oqim, const Kasr& k);

private:
    long long s, m;
};

std::ostream& operator<<(std::ostream& oqim, const Kasr& k) {
    oqim << k.s;
    if (k.m != 1) {
        oqim << "/" << k.m;
    }
    return oqim;
}

std::istream& operator>>(std::istream& oqim, Kasr& k) {
    long long s = 0, m = 0;
    char chiziq = ' ';
    oqim >> s >> chiziq >> m;
    if (!oqim || chiziq != '/' || m == 0) {
        oqim.setstate(std::ios::failbit);     // xatoni oqimning o‘zi bildiradi
        return oqim;                          // k ga tegmaymiz
    }
    k = Kasr(s, m);                           // hammasi to‘g‘ri — endi yozamiz
    return oqim;
}

int main() {
    Kasr k(1, 2);
    for (int i = 0; i < 4; i++) {
        std::cout << "Kasr kiriting: ";
        if (std::cin >> k) {
            std::cout << "Qabul qilindi: " << k << "\n";
        } else {
            std::cout << "Noto‘g‘ri kiritish, kasr o‘zgarmadi: " << k << "\n";
            std::cin.clear();                 // xato holatini tozalaymiz
            std::cin.ignore(1000, '\n');      // qolgan satrni tashlab yuboramiz
        }
    }
    return 0;
}
```

Natija:

```text
Kasr kiriting: 3/4
Qabul qilindi: 3/4
Kasr kiriting: 5/0
Noto‘g‘ri kiritish, kasr o‘zgarmadi: 3/4
Kasr kiriting: abc
Noto‘g‘ri kiritish, kasr o‘zgarmadi: 3/4
Kasr kiriting: -6/8
Qabul qilindi: -3/4
```

To‘rtta urinishning ikkitasi rad etildi. «5/0» da maxraj nol, «abc» da esa son umuman o‘qilmadi. Ikkala holatda ham `k` avvalgi qiymatini saqladi, chunki operator unga faqat barcha tekshiruvlardan keyin yozadi. «-6/8» esa qabul qilindi va konstruktor uni -3/4 ga qisqartirdi. Kiritilgan qiymat ham konstruktor orqali o‘tgani uchun `Kasr` invarianti saqlandi.

Bir nechta tafsilot. `oqim &gt;&gt; s &gt;&gt; chiziq &gt;&gt; m` bo‘shliqlarni o‘zi o‘tkazib yuboradi, shuning uchun «3 / 4» ham qabul qilinadi. `k = Kasr(s, m);` satrida kompilyator yaratgan o‘zlashtirish ishlatildi. `Kasr` da faqat sonlar bor, shuning uchun u to‘g‘ri ishlaydi (7-bobda u qachon xavfli ekanini ko‘ramiz). Xato kiritishdan keyin `std::cin.clear()` oqimni yana ishlaydigan holatga qaytaradi, `ignore` esa satrning qolgan qismini tashlab yuboradi. Ularsiz keyingi barcha o‘qishlar ham darhol muvaffaqiyatsiz bo‘lardi.

«Kasr kiriting:» so‘rovi operatorning ichida emas, `main` da yozilganiga e’tibor bering. Ba’zi qo‘llanmalarda `operator&gt;&gt;` ichida `std::cout &lt;&lt; "x ni kiriting"` yoziladi. Bu xato: `&gt;&gt;` fayldan yoki boshqa oqimdan o‘qiganda ham ekranga so‘rov chiqaradi. 6.5-bo‘limdagi qoida bu yerda ham ishlaydi: operator faqat o‘z ishini qiladi, muloqotni esa chaqiruvchi boshqaradi.

### Bob bo‘yicha xulosa

`&lt;&lt;` va `&gt;&gt;` operatorlarining chap operandi oqim, shuning uchun ular faqat tashqi funksiya bo‘la oladi. Chiqarish operatorining imzosi `std::ostream& operator&lt;&lt;(std::ostream&, const T&)`, kiritishniki `std::istream& operator&gt;&gt;(std::istream&, T&)`. Oqim havola orqali olinadi va havola orqali qaytariladi, shu tufayli zanjir ishlaydi: `void` qaytaruvchi operator bilan `std::cout &lt;&lt; a &lt;&lt; "\n"` kompilyatsiya qilinmaydi. Funksiya ichida `std::cout` emas, parametr sifatida kelgan oqim ishlatiladi, shunda operator istalgan oqim bilan ishlaydi. `friend` faqat yopiq maydonlarga murojaat kerak bo‘lsa yoziladi. Chiqarish operatori faqat obyektning o‘zini chiqaradi, yangi satr va bezaklarni chaqiruvchi qo‘shadi. Kiritish operatori avval vaqtinchalik o‘zgaruvchilarga o‘qiydi va tekshiradi, xato bo‘lsa obyektga tegmasdan `setstate(std::ios::failbit)` bilan oqimni xato holatiga o‘tkazadi. So‘rovlar operator ichida emas, uni chaqiruvchi kodda yoziladi.

### Nazorat savollari

1. Nima uchun `operator&lt;&lt;` ni `Kasr` ning a’zosi qilib, `std::cout &lt;&lt; k` ko‘rinishida ishlatib bo‘lmaydi?
2. `std::ostream& operator&lt;&lt;(std::ostream& oqim, const Kasr& k)` imzosidagi uchta `&` belgisining har biri nima uchun kerak?
3. `std::cout &lt;&lt; "a = " &lt;&lt; a &lt;&lt; "\n"` ifodasini qavslar bilan to‘liq yozing va har bir qadamda qaysi funksiya chaqirilishini ayting.
4. `operator&lt;&lt;` uchun `friend` qachon kerak, qachon kerak emas?
5. 5-misoldagi operator qanday noqulaylik tug‘dirdi? Shunday operator bilan kasrlar jadvalini chiqarishga harakat qilsangiz nima bo‘ladi?
6. 6-misoldagi `operator&gt;&gt;` xato kiritishda `k` ni nima uchun o‘zgartirmaydi? `std::cin.clear()` va `std::cin.ignore(...)` qatorlari olib tashlansa nima bo‘ladi?

### Amaliy topshiriqlar

1. 4-bobdagi `Vektor2` sinfiga `&lt;&lt;` ni qo‘shing: `(1.5, -2)` ko‘rinishida chiqarsin. Getterlar bilan va `friend` bilan, ikki usulda yozing.
2. 5-bobdagi `Sana` uchun `&lt;&lt;` va `&gt;&gt;` yozing. Kiritish formati «15.01.2026». Oy 1..12, kun o‘sha oy uchun to‘g‘ri bo‘lmasa, kiritish rad etilsin va sana o‘zgarmasin. Kabisa yilini ham hisobga oling.
3. 6-misoldagi `main` ni o‘zgartiring: foydalanuvchi kasrlarni ketma-ket kiritadi, dastur ularning yig‘indisini hisoblaydi. Kiritish «0/1» yoki fayl oxiri bilan tugasin. Noto‘g‘ri kiritilgan kasrlar o‘tkazib yuborilsin va ularning soni oxirida chiqsin.
4. 3-misoldagi `operator&lt;&lt;` ni `void` qaytaradigan qilib o‘zgartiring. `main` dagi qaysi satrlar endi kompilyatsiya qilinmaydi? Ularni qanday yozish kerak bo‘lardi?
5. `Talaba` sinfiga (ism, guruh, o‘rtacha baho) `&lt;&lt;` ni yozing. So‘ng 5 talabadan iborat massivni ustunlari tekis jadval shaklida chiqaring. Jadval chizig‘i va sarlavha operatorning ichida emas, `main` da bo‘lsin.
6. Ba’zi qo‘llanmalardagi kabi `operator&gt;&gt;` ning ichida `std::cout &lt;&lt; "surat: "` so‘rovini yozing. Kasrlarni fayldan yoki `echo "1/2 3/4" | ./dastur` bilan o‘qib, natijani ko‘ring. Nima uchun bu yomon g‘oya?

## 7-bob. O‘zlashtirish operatori va uchlik qoidasi

### Bobning maqsadi

3-darsning 5-bobida `Bufer` sinfi uchun chuqur nusxa konstruktorini yozdik, lekin `b = a;` baribir dasturni qulatdi. O‘shanda «uchlik qoidasi»ning uchinchi a’zosi, o‘zlashtirish operatori keyinga qoldirilgan edi. Endi uni yozish uchun barcha bilim bor. Bu bobda nusxa konstruktori va o‘zlashtirish qachon chaqirilishini aniq ajratamiz, chuqur nusxali `operator=` ni yozamiz, `a = a` holatini tekshiramiz va xavfsiz amallar tartibini ko‘ramiz. Bob oxirida `Bufer` ga `[]` operatorini qo‘shib, 1-bobdagi `const` juftligiga qaytamiz.

Bobdan keyin resursga egalik qiladigan sinf uchun uchala maxsus funksiyani (destruktor, nusxa konstruktori, `operator=`) to‘g‘ri yoza olishingiz yoki nusxalashni ongli ravishda taqiqlay olishingiz kerak.

### 7.1. Ikki xil «=» belgisi

`Bufer b = a;` va `b = a;` ikkalasida ham «=» bor. Ikkalasi bir xil ishmi? 3-darsda ulardan biri nusxa konstruktori ekanini ko‘rgan edik. Har bir holatda qaysi funksiya chaqirilishini aniq ko‘rish uchun sinfga xabar chiqaradigan nusxa konstruktori va `operator=` qo‘shamiz:

**1-misol. Nusxa konstruktori yoki o‘zlashtirish?**

```cpp
#include <iostream>
#include <string>

class Iz {
public:
    Iz(const std::string& n) : nomi(n) {}

    Iz(const Iz& asl) : nomi(asl.nomi + "'") {
        std::cout << "  nusxa konstruktori: " << nomi << "\n";
    }

    Iz& operator=(const Iz& boshqa) {
        std::cout << "  o‘zlashtirish: " << nomi << " <- " << boshqa.nomi << "\n";
        nomi = boshqa.nomi + "'";
        return *this;
    }

private:
    std::string nomi;
};

void qiymatBilan(Iz) {}               // parametr nomsiz: bizga faqat nusxa kerak

int main() {
    Iz a("a"), d("d");
    std::cout << "Iz b = a;\n";
    Iz b = a;
    std::cout << "Iz c(a);\n";
    Iz c(a);
    std::cout << "d = a;\n";
    d = a;
    std::cout << "qiymatBilan(a);\n";
    qiymatBilan(a);
    return 0;
}
```

Natija:

```text
Iz b = a;
  nusxa konstruktori: a'
Iz c(a);
  nusxa konstruktori: a'
d = a;
  o‘zlashtirish: d <- a
qiymatBilan(a);
  nusxa konstruktori: a'
```

Qoida oddiy: yangi obyekt paydo bo‘layotgan bo‘lsa, nusxa konstruktori ishlaydi, «=» belgisi bo‘lsa ham. Mavjud obyektga qiymat berilayotgan bo‘lsa, `operator=` ishlaydi. `Iz b = a;` satrida `b` endi tug‘ilmoqda, uning eski holati yo‘q, shuning uchun bu initsializatsiya. `d = a;` da esa `d` allaqachon yashayapti va uning ichida eski qiymat bor.

Bu farq aynan nusxalash qiyin bo‘lgan joyda muhim. Nusxa konstruktori bo‘sh joyni to‘ldiradi. O‘zlashtirish esa avval obyektda nima bor edi, shuni hisobga olishi kerak. Agar obyekt xotiraga egalik qilsa, eski xotira bilan nima qilish kerak?

### 7.2. Chuqur nusxali `operator=`

3-darsdagi `Bufer` ni olamiz: konstruktor `new int[n]` qiladi, destruktor `delete[]`, nusxa konstruktori esa chuqur nusxa oladi. `b = a;` to‘g‘ri ishlashi uchun `operator=` nima qilishi kerak? `b` ning eski massivi kerak emas, uni qaytarish kerak. `a` ning ma’lumotlari esa yangi, `b` ga tegishli massivga ko‘chirilishi kerak.

Qadamlar tartibi muhim. Avval yangi xotira olinadi va to‘ldiriladi, keyin eski xotira bo‘shatiladi. Sababini 7.3-bo‘limda ko‘ramiz.

**2-misol.** **`Bufer`** **uchun** **`operator=`**

```cpp
#include <iostream>

class Bufer {
public:
    explicit Bufer(int n) : malumot(new int[n]()), hajm(n) {}

    Bufer(const Bufer& asl) : malumot(new int[asl.hajm]), hajm(asl.hajm) {
        for (int i = 0; i < hajm; i++) {
            malumot[i] = asl.malumot[i];
        }
    }

    Bufer& operator=(const Bufer& boshqa) {
        int* yangi = new int[boshqa.hajm];        // 1) yangi xotira
        for (int i = 0; i < boshqa.hajm; i++) {   // 2) nusxa
            yangi[i] = boshqa.malumot[i];
        }
        delete[] malumot;                         // 3) eskisini qaytarish
        malumot = yangi;                          // 4) yangisini egallash
        hajm = boshqa.hajm;
        return *this;                             // 5) zanjir uchun
    }

    ~Bufer() { delete[] malumot; }

    void qoyish(int i, int qiymat) { malumot[i] = qiymat; }

    void chiqarish() const {
        std::cout << "[";
        for (int i = 0; i < hajm; i++) {
            std::cout << (i ? " " : "") << malumot[i];
        }
        std::cout << "]\n";
    }

private:
    int* malumot;
    int hajm;
};

int main() {
    Bufer a(3);
    a.qoyish(0, 10);
    a.qoyish(1, 20);
    a.qoyish(2, 30);

    Bufer b(5);
    b = a;                            // b ning 5 talik massivi qaytariladi, 3 talik nusxa olinadi
    b.qoyish(0, 99);
    std::cout << "a: "; a.chiqarish();
    std::cout << "b: "; b.chiqarish();

    Bufer c(1), d(2);
    d = c = a;                        // o‘ngdan chapga: avval c = a, keyin d = c
    std::cout << "d: "; d.chiqarish();

    a = a;                            // o‘ziga o‘zlashtirish
    std::cout << "a: "; a.chiqarish();
    std::cout << "main tugadi\n";
    return 0;
}
```

Natija:

```text
a: [10 20 30]
b: [99 20 30]
d: [10 20 30]
a: [10 20 30]
main tugadi
```

`b` ni o‘zgartirish `a` ga ta’sir qilmadi, demak ular endi umumiy xotiraga ega emas. Dastur oxirida to‘rtta destruktor o‘z massivlarini qaytardi va dastur qulamadi. 3-darsdagi double free yo‘qoldi.

Imzoni ko‘rib chiqamiz. `Bufer& operator=(const Bufer& boshqa)`:

- U faqat a’zo funksiya bo‘la oladi. Til `operator=` ni tashqi funksiya sifatida yozishga ruxsat bermaydi, chunki u obyektning eng ichki holatini boshqaradi.
- Parametr `const Bufer&`: manbani o‘zgartirmaymiz va nusxalamaymiz. Agar parametr qiymat bo‘yicha olinsa, har bir o‘zlashtirish oldin keraksiz nusxa konstruktorini chaqirardi.
- Qaytarish turi `Bufer&`, qaytariladigan qiymat `*this`. Shu tufayli `d = c = a;` ishladi. O‘zlashtirish o‘ngdan chapga guruhlanadi, `c = a` ning natijasi (`c` ning o‘zi) `d` ga beriladi. `int` lar bilan ham xuddi shunday.
- Funksiya `const` emas, uning vazifasi aynan obyektni o‘zgartirish.

### 7.3. `a = a` va amallar tartibi

2-misoldagi oxirgi o‘zlashtirish `a = a` g‘alati ko‘rinadi. Kim ham shunday yozadi? To‘g‘ridan-to‘g‘ri hech kim. Lekin `royxat[i] = royxat[j];` da `i` va `j` teng bo‘lib qolishi, yoki ikki havola bitta obyektni ko‘rsatishi oddiy holat. Ko‘p qo‘llanmalardagi kabi amallar tartibini teskari qilsak nima bo‘ladi: avval eski xotirani bo‘shatib, keyin yangisini olsak?

**3-misol. Avval** **`delete`****, keyin** **`new`**

```cpp
#include <iostream>

class Bufer {
public:
    explicit Bufer(int n) : malumot(new int[n]()), hajm(n) {}
    ~Bufer() { delete[] malumot; }

    Bufer& operator=(const Bufer& boshqa) {
        delete[] malumot;                         // eskisini birinchi bo‘lib qaytaramiz
        hajm = boshqa.hajm;
        malumot = new int[hajm];
        for (int i = 0; i < hajm; i++) {
            malumot[i] = boshqa.malumot[i];       // boshqa — biz o‘zimiz!
        }
        return *this;
    }

    void qoyish(int i, int qiymat) { malumot[i] = qiymat; }

    void chiqarish() const {
        for (int i = 0; i < hajm; i++) {
            std::cout << malumot[i] << " ";
        }
        std::cout << "\n";
    }

private:
    int* malumot;
    int hajm;
};

int main() {
    Bufer a(5);
    a.qoyish(0, 10);
    a.qoyish(1, 20);
    a.qoyish(2, 30);
    a.chiqarish();
    Bufer& xuddiShu = a;              // dasturning boshqa joyida olingan havola
    a = xuddiShu;
    a.chiqarish();
    return 0;
}
```

Natija:

```text
10 20 30 0 0 
1476068257 5 0 0 0
```

Ma’lumot jimgina yo‘qoldi. Dastur qulamadi ham, ogohlantirish ham bermadi. Sizning kompyuteringizda boshqa sonlar chiqishi mumkin.

Nima bo‘lganini xotira darajasida kuzatamiz. `a = xuddiShu` da `boshqa` va `*this` bitta obyekt. Birinchi qator `a` ning massivini qaytardi. Keyingi `new` yangi massiv oldi va `malumot` uni ko‘rsatadigan bo‘ldi. Lekin `boshqa.malumot` ham aynan shu maydon, demak u ham yangi massivni ko‘rsatyapti. Sikl yangi massivni o‘zidan o‘ziga ko‘chirdi. Yangi massiv esa initsializatsiya qilinmagan: unda uyumdagi bu joydan oldin qolgan baytlar bor. Ko‘pincha bu yerda xotira boshqaruvchisining o‘z xizmat yozuvlari turadi, natijadagi katta son shulardan biri.

Ba’zi qo‘llanmalar bu holatni «o‘chirilgan xotiradan o‘qiydi» deb tushuntiradi. Bu kod uchun bu noto‘g‘ri, uni bajarib ko‘rish kerak. Natija bundan ham yomonroq: o‘qilayotgan xotira yaroqli, shuning uchun hech qanday vosita xatoni sezmaydi.

Ikki yechim bor. Birinchisi, funksiya boshida tekshirish:

```cpp
if (this == &boshqa) {
    return *this;                     // o‘ziga o‘zlashtirish — hech narsa qilmaymiz
}
```

Ikkinchisi, 2-misoldagi tartib: avval yangi xotira, nusxa, keyin eskisini bo‘shatish. Bu tartibda `a = a` ortiqcha ish qiladi (o‘zining nusxasini oladi), lekin to‘g‘ri ishlaydi. 2-misol natijasining oxirgi satrlari buni ko‘rsatdi. Bu tartibning ikkinchi afzalligi bor. Agar `new` xotira topa olmasa, u istisno chiqaradi. Avval `delete` qilingan bo‘lsa, obyekt bo‘shatilgan xotirani ko‘rsatib qolardi va keyin destruktor uni ikkinchi marta bo‘shatardi. To‘g‘ri tartibda esa `new` muvaffaqiyatsiz bo‘lsa, obyekt eski holatida, butun qoladi.

Ko‘pincha ikkalasini birga ishlatishadi: tekshiruv keraksiz ishni tejaydi, tartib esa xavfsizlikni ta’minlaydi.

### 7.4. Uchlik qoidasi to‘liq

Endi 3-darsda boshlangan qoidani yakunlash mumkin. Resursga egalik qiladigan sinf uchun uchta funksiya bir-biri bilan bog‘liq:

| Funksiya                                     | Qachon chaqiriladi                    | Nima qilishi kerak                           |
| -------------------------------------------- | ------------------------------------- | -------------------------------------------- |
| Destruktor `~T()`                            | Obyekt umri tugaganda                 | Resursni qaytarish                           |
| Nusxa konstruktori `T(const T&)`             | Yangi obyekt boshqasidan yaratilganda | Resursning o‘z nusxasini olish               |
| Nusxa o‘zlashtirish `T& operator=(const T&)` | Mavjud obyektga boshqasi berilganda   | Eski resursni qaytarish va yangi nusxa olish |

Agar ulardan birini yozishga to‘g‘ri kelsa, qolgan ikkitasini ham yozing yoki taqiqlang. Kompilyator yaratgan versiyalar maydonlarni birma-bir nusxalaydi va ko‘rsatkich maydon uchun bu doim noto‘g‘ri.

Ba’zi sinflar uchun nusxalash umuman ma’nosiz: tarmoq ulanishi, ochiq fayl, 2-bobdagi raqamli bank hisobi. 3-darsda nusxa konstruktorini `= delete` bilan taqiqlagan edik va o‘zlashtirishni taqiqlash yozuvi shu darsda ko‘rsatilishini aytgan edik. Mana u:

**4-misol. O‘zlashtirish ham taqiqlangan**

```cpp
class Ulanish {
public:
    explicit Ulanish(int port) : port_(port) {}
    Ulanish(const Ulanish&) = delete;
    Ulanish& operator=(const Ulanish&) = delete;
    ~Ulanish() {}

private:
    int port_;
};

int main() {
    Ulanish a(443), b(80);
    b = a;
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:14:9: error: use of deleted function ‘Ulanish& Ulanish::operator=(const Ulanish&)’
```

Sayoz nusxaning yashirin xavfi ochiq kompilyatsiya xatosiga aylandi.

Eng yaxshi holat esa uchalasini umuman yozmaslik. 3-darsdagi `Ishtirokchi` kabi, sinfning barcha maydonlari o‘zini o‘zi to‘g‘ri nusxalasa (sonlar, `std::string`, boshqa to‘g‘ri yozilgan sinflar), kompilyator yaratgan uchala funksiya ham to‘g‘ri ishlaydi. Resursni bitta kichik sinfga (`Bufer`) topshirib, qolgan sinflarda undan maydon sifatida foydalanish, uchlik qoidasini faqat bir marta bajarishga imkon beradi. Buni ba’zan «nol qoidasi» deyishadi.

C++11 dan boshlab nusxalashdan tashqari ko‘chirish (move) amallari ham paydo bo‘ldi va qoida «beshlik qoidasi»ga kengaydi. Bu kurs doirasida ko‘chirish o‘rganilmaydi. Ularni yozmasangiz, nusxalash ishlatiladi va dastur to‘g‘ri ishlaydi.

### 7.5. `[]` operatori

`Bufer` ning elementlariga hozircha `qoyish(i, x)` va `olish(i)` orqali murojaat qilamiz. Massiv kabi `b[i] = x` deb yozish mumkinmi? Va `const Bufer&` orqali kelgan buferda `b[i] = x` taqiqlanishi uchun nima qilish kerak?

`[]` ham faqat a’zo funksiya bo‘la oladi va bitta parametr oladi. Yozish va o‘qish uchun 1-bobning 1.6-bo‘limidagi juftlik kerak: oddiy obyekt uchun havola qaytaruvchi versiya, `const` obyekt uchun qiymat qaytaruvchi versiya. Massivdan farqli ravishda, biz indeksni tekshira olamiz:

**5-misol. Chegarasi tekshiriladigan** **`[]`**

```cpp
#include <iostream>
#include <stdexcept>

class Bufer {
public:
    explicit Bufer(int n) : malumot(new int[n]()), hajm(n) {}
    Bufer(const Bufer&) = delete;                 // bu misolda nusxa kerak emas
    Bufer& operator=(const Bufer&) = delete;
    ~Bufer() { delete[] malumot; }

    int& operator[](int i) {                      // yozish uchun
        tekshirish(i);
        return malumot[i];
    }

    int operator[](int i) const {                 // faqat o‘qish uchun
        tekshirish(i);
        return malumot[i];
    }

    int hajmi() const { return hajm; }

private:
    int* malumot;
    int hajm;

    void tekshirish(int i) const {
        if (i < 0 || i >= hajm) {
            throw std::out_of_range("indeks chegaradan tashqarida");
        }
    }
};

int yigindi(const Bufer& b) {
    int s = 0;
    for (int i = 0; i < b.hajmi(); i++) {
        s += b[i];                                // const versiya
    }
    return s;
}

int main() {
    Bufer b(4);
    for (int i = 0; i < b.hajmi(); i++) {
        b[i] = (i + 1) * 10;                      // oddiy versiya: havola
    }
    b[2] += 5;
    std::cout << "b[2] = " << b[2] << ", yig‘indi = " << yigindi(b) << "\n";

    try {
        b[4] = 1;                                 // oddiy massivda bu jim xato bo‘lardi
    } catch (const std::out_of_range& xato) {
        std::cout << "Xato: " << xato.what() << "\n";
    }
    return 0;
}
```

Natija:

```text
b[2] = 35, yig‘indi = 105
Xato: indeks chegaradan tashqarida
```

`b[i] = (i + 1) * 10` ishladi, chunki oddiy obyektda havola qaytaradigan versiya chaqirildi va havola orqali massiv elementining o‘ziga yozildi. `b[2] += 5` ham xuddi shunday. `yigindi` ichida esa `b` o‘zgarmas, `const` versiya chaqirildi. U yerda `b[i] = 0` yozilsa, nusxaga qiymat berish xatosi chiqadi.

`b[4]` oddiy massivda chegaradan tashqariga yozish bo‘lardi. Dasturlash 1 dan bilasizki, bunday yozuv ko‘pincha jim o‘tadi va qo‘shni o‘zgaruvchini buzadi. Kiberxavfsizlikda bu bufer to‘lib ketishi (CWE-787) deb ataladi va eng xavfli zaifliklar ro‘yxatida doim yuqorida turadi. Bizning operator esa indeksni tekshirib, `std::out_of_range` istisnosini chiqardi. 3-darsdagi kabi istisnoni minimal ishlatdik: `try` blokida xato ushlandi va xabari chiqarildi.

Tekshiruvning narxi bor: har bir murojaatda bitta taqqoslash. Ko‘pincha bu sezilmaydi. Standart kutubxonada ikkala variant ham mavjud: `std::vector` ning `[]` operatori tekshirmaydi, `at()` funksiyasi esa tekshiradi (10-dars).

### Bob bo‘yicha xulosa

Yangi obyekt boshqasidan yaratilganda nusxa konstruktori, mavjud obyektga boshqasi berilganda esa `operator=` chaqiriladi; «=» belgisi borligi muhim emas. `operator=` faqat a’zo funksiya, uning imzosi `T& operator=(const T&)` va u `*this` ni qaytaradi, shuning uchun `a = b = c` ishlaydi. Resursga egalik qiladigan sinfda u eski resursni qaytarib, yangi nusxa oladi. Xavfsiz tartib: avval yangi xotira va nusxa, keyin eskisini bo‘shatish. Bu tartib `a = a` ni ham, `new` muvaffaqiyatsizligini ham to‘g‘ri ko‘taradi. Teskari tartibda o‘ziga o‘zlashtirish ma’lumotni jimgina yo‘qotadi. Uchlik qoidasi: destruktor, nusxa konstruktori va `operator=` dan birini yozsangiz, qolganlarini ham yozing yoki `= delete` bilan taqiqlang. Eng yaxshisi esa resursni bitta sinfga topshirib, qolgan sinflarda uchalasini umuman yozmaslik. `[]` operatori ham faqat a’zo; `const` va oddiy juftligi o‘zgarmas obyekt uchun o‘qishni, oddiy obyekt uchun yozishni beradi va indeksni tekshirish imkonini beradi.

### Nazorat savollari

1. 1-misoldagi to‘rtta holatning har birida qaysi funksiya chaqirildi? Qoidani bir gap bilan ayting.
2. `operator=` nusxa konstruktoridan qaysi jihati bilan qiyinroq? U qo‘shimcha nimani hisobga olishi kerak?
3. Nima uchun `operator=` `Bufer&` qaytaradi? `void` qaytarsa, 2-misoldagi qaysi satr kompilyatsiya qilinmaydi?
4. 3-misoldagi `a = xuddiShu` dan keyin massivda nima uchun eski qiymatlar emas, tasodifiy sonlar paydo bo‘ldi? Bu «o‘chirilgan xotiradan o‘qish»mi?
5. «Avval yangi, keyin eskisini bo‘shatish» tartibi qaysi ikki muammoni hal qiladi?
6. Uchlik qoidasini ayting. «Nol qoidasi» nima va nima uchun u ko‘pincha eng yaxshi yechim?

### Amaliy topshiriqlar

1. 3-misolga `if (this == &boshqa)` tekshiruvini qo‘shing va natijani solishtiring. Keyin tekshiruvni olib tashlab, 2-misoldagi tartibga o‘ting. Ikkala usulda ham `a = xuddiShu` to‘g‘ri ishlashini ko‘rsating.
2. 3-darsdagi `Jurnal` (dinamik massivda satrlar, kengayadi) sinfiga `operator=` yozing. `j1 = j2` dan keyin `j2` ga yozuv qo‘shilsa, `j1` o‘zgarmasligini tekshiring. Sig‘imlari har xil jurnallar bilan sinang.
3. `Matn` sinfini yozing: `char*` va uzunlik (oxiridagi `'\0'` bilan). Uchlik qoidasini to‘liq bajaring, `&lt;&lt;`, `==` va `+=` (satr qo‘shish) operatorlarini qo‘shing. `a = a`, `a += a` holatlarini alohida sinab ko‘ring.
4. 5-misoldagi `Bufer` ga nusxa konstruktori va `operator=` ni qaytaring (2-misoldagidek). So‘ng `Bufer` ni maydon sifatida ishlatadigan `Rasm` sinfini yozing (eni, bo‘yi, piksellar — `Bufer`). `Rasm` uchun uchala maxsus funksiyadan birortasini yozish kerakmi? Nusxalab tekshiring.
5. `Matritsa` sinfi qatorlar va ustunlar sonini hamda `Bufer` ni saqlasin. `m(i, j)` o‘rniga `m.element(i, j)` funksiyasining `const` va oddiy juftligini yozing, chegaradan chiqishda `std::out_of_range` chiqsin.
6. 2-misoldagi `operator=` da `new int[boshqa.hajm]` ni `new int[-1]` deb ataylab buzing (yoki juda katta son bering) va `try/catch` bilan ushlang. Xatodan keyin `b` eski qiymatlarini saqlaganini ko‘rsating. 3-misoldagi tartibda xuddi shu tajriba nima beradi?

## 8-bob. Kompleks loyiha: olimpiada reestri — to‘liq interfeys

### Bobning maqsadi

3-darsda olimpiada reestri obyekt umrini to‘liq boshqaradigan bo‘ldi: ishtirokchi faqat konstruktor orqali paydo bo‘ladi, reestr xotirasini o‘zi oladi va qaytaradi. Lekin 3-darsning oxirida uchta zaif joy qolgan edi: reestrni boshqa reestrga o‘zlashtirsa dastur qulaydi, getterlarni `const&` orqali kelgan obyektda chaqirib bo‘lmaydi, ishtirokchilarni solishtirish va chop etish uchun maxsus funksiyalar kerak. Shu darsning barcha vositalari bilan bu bo‘shliqlarni yopish mumkinmi? Bu bobda loyihani qayta ko‘rib chiqamiz va har bir o‘zgarish qaysi bobga tayanishini kuzatamiz.

Loyihani o‘qiyotganda har bir a’zo funksiyaga qarab ikki savol bering: u obyektni o‘zgartiradimi (`const` kerakmi?) va u bitta obyektga tegishlimi yoki butun sinfga (`static` kerakmi?).

### 8.1. Vazifa

2–3-darslardagi barcha talablar saqlanadi: ro‘yxatga olish, musobaqa holatlari, 0..100 ball, jarima, reyting, sig‘imi cheklanmagan reestr, `main` da birorta ham `delete` yo‘q. Yangi talablar:

1. Reestrni boshqa reestrga o‘zlashtirish mumkin bo‘lsin (`zaxira = r;`), shu jumladan o‘ziga ham.
2. Reestr va ishtirokchilarni faqat o‘qiydigan funksiyalar ularni `const&` orqali olsin va o‘zgartira olmasin.
3. Ishtirokchini `std::cout &lt;&lt; x` bilan chiqarish, ikki ishtirokchini `==` bilan solishtirish mumkin bo‘lsin.
4. Reestrdagi ishtirokchiga o‘rni bo‘yicha `r[i]` deb murojaat qilish mumkin bo‘lsin, noto‘g‘ri o‘rin xato bersin.
5. Dastur xotirada nechta `Ishtirokchi` obyekti borligini istalgan paytda ayta olsin. Dastur oxirida bu son nol bo‘lishi kerak: bu xotira oqmaganini tekshirish usuli.

### 8.2. 3-dars yechimidan nimalar o‘zgaradi

| 3-dars yechimi                                 | Muammo                                      | 4-dars yechimi                                                                             |
| ---------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Global `const int MASALALAR = 5;`              | Sinfga tegishli ma’lumot sinfdan tashqarida | `static constexpr int MASALALAR`, `MAX_BALL` (2-bob, 2.7)                                  |
| Obyektlar sonini bilish imkoni yo‘q            | Xotira oqishini tekshirib bo‘lmaydi         | `inline static int tirik` va `static int tiriklar()`; nusxa konstruktori ham sanaydi (2.6) |
| Getterlar `const` emas                         | `const&` orqali chaqirib bo‘lmaydi          | Barcha o‘qiydigan funksiyalar `const` (1-bob)                                              |
| `topish(id)` faqat oddiy ko‘rsatkich qaytaradi | `const Reestr&` da qidirib bo‘lmaydi        | `topish` ning `const` va oddiy juftligi (1.6)                                              |
| `yaxshiroqmi(Ishtirokchi& b)` a’zo funksiya    | Boshqa ishtirokchini o‘zgartirishga ochiq   | Tashqi `reytingdaOldinmi(const&, const&)` (5-bob)                                          |
| `qatorChiqarish()` faqat `std::cout` ga        | Zanjirda ishlatib bo‘lmaydi                 | Do‘st `operator&lt;&lt;` (3 va 6-boblar)                                                   |
| `zaxira = r;` — qulash                         | Uchlik qoidasining uchinchi a’zosi yo‘q     | Chuqur nusxali, xavfsiz tartibli `Reestr::operator=` (7-bob)                               |
| O‘rin bo‘yicha murojaat yo‘q                   | —                                           | Chegarasi tekshiriladigan `operator[]` juftligi (7.5)                                      |

### 8.3. Dastur

**1-misol. Olimpiada reestri — to‘liq interfeys**

```cpp
#include <iomanip>
#include <iostream>
#include <stdexcept>
#include <string>

// ===================== Umumiy turlar =====================

enum class Holat { ROYXATDAN_OTGAN, QATNASHMOQDA, TUGATDI, CHETLATILDI };

// =========================== Ishtirokchi ===========================
// Invariantlar (3-darsdagidek):
//  1) id > 0 va ism bo‘sh emas — konstruktor kafolatlaydi; keyin o‘zgarmaydi;
//  2) har bir ball 0..MAX_BALL; ball faqat QATNASHMOQDA holatida qo‘yiladi;
//  3) jarima >= 0;
//  4) holat faqat oldinga o‘tadi, CHETLATILDI dan chiqib bo‘lmaydi.
// Yangi: o‘qiydigan funksiyalar const; o‘zgarmaslar va tirik obyektlar
// hisoblagichi sinfga tegishli (static); chop etish — operator<<.

class Ishtirokchi {
public:
    static constexpr int MASALALAR = 5;
    static constexpr int MAX_BALL = 100;

    Ishtirokchi(int id, const std::string& ism) : id_(id), ism_(ism) {
        if (id_ <= 0 || ism_.empty()) {
            throw std::invalid_argument("id musbat, ism esa bo‘sh bo‘lmasligi kerak");
        }
        tirik++;
    }

    Ishtirokchi(const Ishtirokchi& asl)
        : id_(asl.id_), ism_(asl.ism_), holat(asl.holat), jarima(asl.jarima) {
        for (int i = 0; i < MASALALAR; i++) {
            ballar[i] = asl.ballar[i];
        }
        tirik++;                              // nusxa ham tirik obyekt (2-bob, 2.6)
    }

    Ishtirokchi& operator=(const Ishtirokchi& boshqa) {
        id_ = boshqa.id_;                     // resurs yo‘q — faqat maydonlar;
        ism_ = boshqa.ism_;                   // obyektlar soni o‘zgarmaydi
        holat = boshqa.holat;
        jarima = boshqa.jarima;
        for (int i = 0; i < MASALALAR; i++) {
            ballar[i] = boshqa.ballar[i];
        }
        return *this;
    }

    ~Ishtirokchi() { tirik--; }

    static int tiriklar() { return tirik; }

    bool boshlash() { return holatniOzgartirish(Holat::ROYXATDAN_OTGAN, Holat::QATNASHMOQDA); }
    bool tugatish() { return holatniOzgartirish(Holat::QATNASHMOQDA, Holat::TUGATDI); }

    bool chetlatish() {
        if (holat == Holat::CHETLATILDI) {
            return false;
        }
        holat = Holat::CHETLATILDI;
        return true;
    }

    bool ballQoyish(int masala, int ball) {
        if (holat != Holat::QATNASHMOQDA || masala < 1 || masala > MASALALAR
            || ball < 0 || ball > MAX_BALL) {
            return false;
        }
        if (ball > ballar[masala - 1]) {      // eng yaxshi urinish saqlanadi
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

    int raqami() const { return id_; }
    std::string ismi() const { return ism_; }
    Holat holati() const { return holat; }
    int jarimasi() const { return jarima; }

    int jamiBall() const {
        int jami = 0;
        for (int i = 0; i < MASALALAR; i++) {
            jami += ballar[i];
        }
        return jami;
    }

    friend std::ostream& operator<<(std::ostream& oqim, const Ishtirokchi& x);

private:
    int id_;
    std::string ism_;
    Holat holat = Holat::ROYXATDAN_OTGAN;
    int ballar[MASALALAR] = {};
    int jarima = 0;                           // daqiqalarda
    inline static int tirik = 0;              // hozir xotirada nechta Ishtirokchi bor

    bool holatniOzgartirish(Holat qaysidan, Holat qaysiga) {
        if (holat != qaysidan) {
            return false;
        }
        holat = qaysiga;
        return true;
    }

    std::string holatMatni() const {
        switch (holat) {
            case Holat::ROYXATDAN_OTGAN: return "ro‘yxatda";
            case Holat::QATNASHMOQDA:    return "qatnashmoqda";
            case Holat::TUGATDI:         return "tugatdi";
            case Holat::CHETLATILDI:     return "chetlatildi";
        }
        return "?";
    }
};

// bitta jadval qatori, oxirida yangi satrsiz (6-bob, 6.5)
std::ostream& operator<<(std::ostream& oqim, const Ishtirokchi& x) {
    oqim << std::setw(4) << x.id_ << "  " << std::left << std::setw(18) << x.ism_ << std::right;
    for (int i = 0; i < Ishtirokchi::MASALALAR; i++) {
        oqim << std::setw(5) << x.ballar[i];
    }
    oqim << std::setw(7) << x.jamiBall() << std::setw(8) << x.jarima << "  " << x.holatMatni();
    return oqim;
}

// bir xil id — bir xil ishtirokchi
bool operator==(const Ishtirokchi& a, const Ishtirokchi& b) { return a.raqami() == b.raqami(); }
bool operator!=(const Ishtirokchi& a, const Ishtirokchi& b) { return !(a == b); }

// reyting tartibi: chetlatilganlar oxirida, keyin ball (ko‘p), keyin jarima (kam).
// Bu operator< emas: teng ballli ikki xil ishtirokchi «teng» emas (5-bob, 5.4).
bool reytingdaOldinmi(const Ishtirokchi& a, const Ishtirokchi& b) {
    bool aChetda = a.holati() == Holat::CHETLATILDI;
    bool bChetda = b.holati() == Holat::CHETLATILDI;
    if (aChetda != bChetda) {
        return bChetda;
    }
    if (a.jamiBall() != b.jamiBall()) {
        return a.jamiBall() > b.jamiBall();
    }
    return a.jarimasi() < b.jarimasi();
}

// ============================== Reestr ==============================
// Invariantlar:
//  1) royxat — sigim ta ko‘rsatkichli dinamik massiv, 0 <= soni <= sigim;
//  2) royxat[0..soni-1] — reestr egalik qiladigan, new bilan yaratilgan ishtirokchilar;
//  3) barcha id lar har xil.
// Reestr resursga egalik qiladi: uchlik qoidasi to‘liq bajarilgan.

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
        : nomi_(nomi), royxat(nusxaOlish(asl)), soni_(asl.soni_), sigim(asl.sigim) {}

    Reestr(const Reestr& asl) : Reestr(asl, asl.nomi_ + " (nusxa)") {}

    // Nom — reestrning o‘ziga tegishli («Zaxira»), o‘zlashtirishda faqat tarkib almashadi.
    Reestr& operator=(const Reestr& boshqa) {
        Ishtirokchi** yangi = nusxaOlish(boshqa);    // 1) avval yangi nusxa
        tozalash();                                  // 2) keyin eskisini qaytarish
        royxat = yangi;                              // 3) yangisini egallash
        soni_ = boshqa.soni_;
        sigim = boshqa.sigim;
        std::cout << "[" << nomi_ << "] «" << boshqa.nomi_ << "» tarkibi o‘zlashtirildi: "
                  << soni_ << " ishtirokchi\n";
        return *this;
    }

    ~Reestr() {
        std::cout << "[" << nomi_ << "] yopildi: " << soni_ << " ishtirokchi xotirasi qaytarildi\n";
        tozalash();
    }

    bool qoshish(int id, const std::string& ism) {
        if (topish(id) != nullptr) {
            return false;
        }
        Ishtirokchi* yangi = nullptr;
        try {
            yangi = new Ishtirokchi(id, ism);
        } catch (const std::invalid_argument&) {
            return false;
        }
        if (soni_ == sigim) {
            kengaytirish();
        }
        royxat[soni_] = yangi;
        soni_++;
        return true;
    }

    Ishtirokchi* topish(int id) {                    // o‘zgartirish uchun
        for (int i = 0; i < soni_; i++) {
            if (royxat[i]->raqami() == id) {
                return royxat[i];
            }
        }
        return nullptr;
    }

    const Ishtirokchi* topish(int id) const {        // faqat o‘qish uchun
        for (int i = 0; i < soni_; i++) {
            if (royxat[i]->raqami() == id) {
                return royxat[i];
            }
        }
        return nullptr;
    }

    Ishtirokchi& operator[](int orin) {              // joriy tartibdagi o‘rin bo‘yicha
        tekshirish(orin);
        return *royxat[orin];
    }

    const Ishtirokchi& operator[](int orin) const {
        tekshirish(orin);
        return *royxat[orin];
    }

    int soni() const { return soni_; }

    void barchasiniBoshlash() {
        for (int i = 0; i < soni_; i++) {
            royxat[i]->boshlash();
        }
    }

    void barchasiniTugatish() {
        for (int i = 0; i < soni_; i++) {
            royxat[i]->tugatish();
        }
    }

    void saralash() {                                // ko‘rsatkichlarni almashtirib
        for (int i = 0; i < soni_; i++) {
            for (int j = i + 1; j < soni_; j++) {
                if (reytingdaOldinmi(*royxat[j], *royxat[i])) {
                    Ishtirokchi* t = royxat[i];
                    royxat[i] = royxat[j];
                    royxat[j] = t;
                }
            }
        }
    }

    void jadval(std::ostream& oqim) const {
        oqim << "[" << nomi_ << "]\n";
        oqim << "  #    id  Ism              ";
        for (int i = 1; i <= Ishtirokchi::MASALALAR; i++) {
            oqim << "   M" << i;
        }
        oqim << "   Jami  Jarima  Holat\n";
        for (int i = 0; i < soni_; i++) {
            oqim << std::setw(3) << i + 1 << " " << *royxat[i] << "\n";
        }
    }

private:
    std::string nomi_;
    Ishtirokchi** royxat;
    int soni_ = 0;
    int sigim;

    static Ishtirokchi** nusxaOlish(const Reestr& asl) {
        Ishtirokchi** yangi = new Ishtirokchi*[asl.sigim];
        for (int i = 0; i < asl.soni_; i++) {
            yangi[i] = new Ishtirokchi(*asl.royxat[i]);   // har bir ishtirokchining nusxasi
        }
        return yangi;
    }

    void tozalash() {
        for (int i = 0; i < soni_; i++) {
            delete royxat[i];
        }
        delete[] royxat;
    }

    void tekshirish(int orin) const {
        if (orin < 0 || orin >= soni_) {
            throw std::out_of_range("reestrda bunday o‘rin yo‘q");
        }
    }

    void kengaytirish() {
        int yangiSigim = sigim * 2;
        Ishtirokchi** yangi = new Ishtirokchi*[yangiSigim];
        for (int i = 0; i < soni_; i++) {
            yangi[i] = royxat[i];
        }
        delete[] royxat;
        royxat = yangi;
        sigim = yangiSigim;
    }
};

// =============================== Sinov ===============================

void natija(const std::string& amal, bool bajarildi) {
    std::cout << (bajarildi ? "[ bajarildi  ] " : "[ RAD ETILDI ] ") << amal << "\n";
}

void golibniElonQilish(const Reestr& r) {           // r faqat o‘qish uchun
    if (r.soni() == 0) {
        return;
    }
    const Ishtirokchi& g = r[0];                     // const operator[]
    std::cout << "G‘olib: " << g.ismi() << ", " << g.jamiBall() << " ball\n";
}

int main() {
    {
        Reestr r("Olimpiada-2026");
        natija("101 Kamola Rahimova qo‘shish", r.qoshish(101, "Kamola Rahimova"));
        natija("102 Sardor Toshmatov qo‘shish", r.qoshish(102, "Sardor Toshmatov"));
        natija("103 Dilnoza Yusupova qo‘shish", r.qoshish(103, "Dilnoza Yusupova"));
        natija("104 Jasur Karimov qo‘shish", r.qoshish(104, "Jasur Karimov"));
        natija("101 Ali Valiyev qo‘shish (id band)", r.qoshish(101, "Ali Valiyev"));
        natija("0 ismsiz ishtirokchi qo‘shish", r.qoshish(0, ""));

        r.barchasiniBoshlash();
        Reestr zaxira("Zaxira");
        zaxira = r;                                  // 3-darsda bu satr dasturni qulatardi
        std::cout << "Xotirada Ishtirokchi obyektlari: " << Ishtirokchi::tiriklar() << "\n";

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

        Ishtirokchi* d = r.topish(103);
        d->ballQoyish(1, 100);
        d->ballQoyish(4, 100);
        d->ballQoyish(5, 100);
        d->jarimaQoshish(10);

        Ishtirokchi* j = r.topish(104);
        for (int m = 1; m <= 4; m++) {
            j->ballQoyish(m, 100);
        }
        natija("Jasurni chetlatish", j->chetlatish());
        r.barchasiniTugatish();

        r.saralash();
        std::cout << "\n";
        r.jadval(std::cout);
        std::cout << "\n";
        zaxira.jadval(std::cout);
        std::cout << "\n";

        golibniElonQilish(r);
        std::cout << "Zaxiradagi 101: " << *zaxira.topish(101) << "\n";
        std::cout << "3-o‘rindagi Kamolami? " << (r[2] == *r.topish(101) ? "ha" : "yo‘q") << "\n";
        try {
            std::cout << r[10] << "\n";
        } catch (const std::out_of_range& xato) {
            std::cout << "r[10]: " << xato.what() << "\n";
        }

        zaxira = zaxira;                             // o‘ziga o‘zlashtirish ham xavfsiz
        std::cout << "Xotirada Ishtirokchi obyektlari: " << Ishtirokchi::tiriklar() << "\n";
    }
    std::cout << "Reestrlar yopilgandan keyin: " << Ishtirokchi::tiriklar() << "\n";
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
[Zaxira] «Olimpiada-2026» tarkibi o‘zlashtirildi: 4 ishtirokchi
Xotirada Ishtirokchi obyektlari: 8
[ RAD ETILDI ] Kamola: 3-masalaga 900 ball
[ bajarildi  ] Jasurni chetlatish

[Olimpiada-2026]
  #    id  Ism                 M1   M2   M3   M4   M5   Jami  Jarima  Holat
  1  103  Dilnoza Yusupova    100    0    0  100  100    300      10  tugatdi
  2  102  Sardor Toshmatov    100  100   60    0    0    260      25  tugatdi
  3  101  Kamola Rahimova     100  100   60    0    0    260      40  tugatdi
  4  104  Jasur Karimov       100  100  100  100    0    400       0  chetlatildi

[Zaxira]
  #    id  Ism                 M1   M2   M3   M4   M5   Jami  Jarima  Holat
  1  101  Kamola Rahimova       0    0    0    0    0      0       0  qatnashmoqda
  2  102  Sardor Toshmatov      0    0    0    0    0      0       0  qatnashmoqda
  3  103  Dilnoza Yusupova      0    0    0    0    0      0       0  qatnashmoqda
  4  104  Jasur Karimov         0    0    0    0    0      0       0  qatnashmoqda

G‘olib: Dilnoza Yusupova, 300 ball
Zaxiradagi 101:  101  Kamola Rahimova       0    0    0    0    0      0       0  qatnashmoqda
3-o‘rindagi Kamolami? ha
r[10]: reestrda bunday o‘rin yo‘q
[Zaxira] «Zaxira» tarkibi o‘zlashtirildi: 4 ishtirokchi
Xotirada Ishtirokchi obyektlari: 8
[Zaxira] yopildi: 4 ishtirokchi xotirasi qaytarildi
[Olimpiada-2026] yopildi: 4 ishtirokchi xotirasi qaytarildi
Reestrlar yopilgandan keyin: 0
```

### 8.4. Natijada nimalar ko‘rinadi

Boshlanishi 3-darsdagidek: oltita qo‘shish urinishidan ikkitasi rad etildi, 900 ball qabul qilinmadi. Farqlar keyin boshlanadi.

`zaxira = r;` satri. 3-darsda aynan shu satr dasturni «Segmentation fault» bilan to‘xtatardi. Endi `Reestr::operator=` ishladi va xabar chiqardi. U 7-bobdagi tartibga amal qiladi: avval `nusxaOlish` to‘rt ishtirokchining yangi nusxalari bilan yangi massiv quradi, keyin `tozalash` zaxiraning eski (bo‘sh) massivini qaytaradi va shundan keyingina yangi massiv egallanadi. `nusxaOlish` va `tozalash` yopiq yordamchi funksiyalar, ular nusxa konstruktori, `operator=` va destruktorda qayta ishlatiladi. Bitta kod uch joyda ishlaydi, demak xato ham bitta joyda tuzatiladi.

Keyingi satr: «Xotirada Ishtirokchi obyektlari: 8». To‘rtta asl ishtirokchi va zaxiradagi to‘rtta nusxa. Bu sonni statik hisoblagich berdi. Hisoblagich to‘g‘ri bo‘lishi uchun 2.6-bo‘limdagi xato takrorlanmasligi kerak edi: `Ishtirokchi` ning nusxa konstruktori o‘zimiz tomonimizdan yozildi va u ham `tirik++` qiladi. Uni yozmaganimizda (sinab ko‘rdik) bu satrda 4, `zaxira = zaxira;` dan keyin 0, dastur oxirida esa −8 chiqardi.

Ikki jadval. Asl reestr reyting bo‘yicha saralandi, zaxira esa musobaqa boshlangan paytdagi holatda qoldi: barchasi 0 ball bilan «qatnashmoqda». Ya’ni o‘zlashtirishdan keyin ikki reestr umumiy hech narsaga ega emas. Jadvaldagi har bir qatorni `Ishtirokchi` ning `operator&lt;&lt;` chiqardi. U yangi satr qo‘shmaydi, shuning uchun `jadval` funksiyasi qator oldiga o‘rin raqamini, oxiriga `"\n"` ni o‘zi qo‘shdi. «Zaxiradagi 101:» satrida esa xuddi shu operator gap ichida ishladi.

Reytingga qarang: Sardor ham, Kamola ham 260 ball to‘pladi, Sardor jarimasi kamligi uchun yuqorida. Jasur esa eng ko‘p ball to‘plagan bo‘lsa ham oxirida, chunki chetlatilgan. Bu tartibni `reytingdaOldinmi` belgiladi. Nima uchun u `operator&lt;` emas? 5-bobning 5.4-bo‘limidagi qoidani eslang: `&lt;` va `==` bir-biriga mos bo‘lishi kerak. Ishtirokchilar uchun `==` «bir xil id» degani. Agar reyting `&lt;` bo‘lsa, ball va jarimasi teng ikki xil odam «na kichik, na katta», ya’ni teng bo‘lib chiqardi. Shuning uchun reyting tartibi nomli funksiyaga chiqarildi, `==` esa id bo‘yicha qoldi.

«G‘olib: Dilnoza Yusupova, 300 ball» satrini `golibniElonQilish(const Reestr& r)` chiqardi. Uning ichida `r[0]` `const` versiyani chaqirdi va `const Ishtirokchi&` qaytardi. `g.ismi()` va `g.jamiBall()` esa `const` bo‘lgani uchun chaqirildi. 3-darsda bunday funksiyani yozib bo‘lmas edi.

`r[10]` mavjud bo‘lmagan o‘ringa murojaat. `operator[]` uni `std::out_of_range` bilan rad etdi.

`zaxira = zaxira;` ham muammosiz o‘tdi: avval nusxa olinadi, keyin eskisi qaytariladi, shuning uchun o‘ziga o‘zlashtirish ma’lumotni buzmaydi. Hisoblagich yana 8 ni ko‘rsatdi: vaqtincha 12 ta obyekt bor edi, keyin eski to‘rttasi qaytarildi.

Oxirgi uch satr. Reestrlar yaratilish tartibiga teskari tartibda yopildi va oxirgi satrda hisoblagich 0 ni ko‘rsatdi. Bu dasturda yaratilgan barcha `Ishtirokchi` obyektlari (konstruktor, nusxa konstruktori va o‘zlashtirish orqali yaratilganlarning barchasi) qaytarilganini isbotlaydi. Xotira oqishini statik hisoblagich bilan tekshirish oddiy, lekin samarali usul. Uni o‘z sinflaringizda ham sinov vaqtida ishlatishingiz mumkin.

`Ishtirokchi` ga ham `operator=` yozilganiga e’tibor bering, garchi loyihada u ishlatilmasa ham. Sababi uchlik qoidasi: hisoblagich uchun nusxa konstruktori va destruktor yozildi, demak o‘zlashtirish ham ko‘rib chiqilishi kerak edi. Bu yerda hech qanday resurs yo‘q, shuning uchun `operator=` faqat maydonlarni ko‘chiradi va hisoblagichga tegmaydi: o‘zlashtirishda yangi obyekt paydo bo‘lmaydi.

### 8.5. `const` endi ishlaydi

`const Reestr&` orqali olingan reestrda kimdir ball qo‘ymoqchi bo‘lsa-chi? 3-darsda bunday kafolatni berib bo‘lmas edi, chunki `const` havola bilan umuman ishlab bo‘lmasdi. Tekshiramiz:

**2-misol. O‘qish uchun berilgan reestrni o‘zgartirishga urinish**

```cpp
#include <string>

class Ishtirokchi {
public:
    Ishtirokchi(int id, const std::string& ism) : id_(id), ism_(ism) {}
    int raqami() const { return id_; }
    bool ballQoyish(int, int) { return true; }

private:
    int id_;
    std::string ism_;
};

class Reestr {
public:
    Ishtirokchi& operator[](int i) { return *royxat[i]; }
    const Ishtirokchi& operator[](int i) const { return *royxat[i]; }

private:
    Ishtirokchi* royxat[4] = {};
};

void hisobot(const Reestr& r) {
    int id = r[0].raqami();           // o‘qish — ruxsat
    r[0].ballQoyish(1, 100);          // o‘zgartirish — taqiqlangan
    (void)id;
}

int main() {
    return 0;
}
```

Kompilyator xabari:

```text
main.cpp:25:20: error: passing ‘const Ishtirokchi’ as ‘this’ argument discards qualifiers [-fpermissive]
```

`r[0]` o‘zgarmas reestrda `const Ishtirokchi&` qaytardi, `ballQoyish` esa `const` emas. Natijada «hisobot» funksiyasi ma’lumotni faqat o‘qiy oladi va bu kafolatni kompilyator beradi. Bu misolda reestr qisqartirilgan, lekin to‘liq loyihada ham aynan shunday ishlaydi.

Shuni ham aytish kerak: `const` faqat sinfning o‘z interfeysi orqali kafolatlanadi. Agar `Reestr` ning `const` funksiyasi oddiy `Ishtirokchi*` qaytarganida, kafolat buzilardi. Shuning uchun `topish` va `operator[]` ning `const` versiyalari `const` ko‘rsatkich va havola qaytaradi.

### 8.6. Keyingi mavzuga ko‘prik

Loyiha endi C++ sinfining deyarli barcha asosiy vositalarini ishlatadi. Lekin dastur kattalashsa, yangi muammo paydo bo‘ladi. Olimpiadada faqat ishtirokchilar emas, hakamlar va tashkilotchilar ham bor. Ularning hammasida ism, id va `&lt;&lt;` bilan chop etish bor, lekin har birining o‘z qo‘shimcha ma’lumoti va qoidalari ham bor. Umumiy qismni uch marta yozish kerakmi?

| Muammo                                                                                 | Qaysi mavzuda hal bo‘ladi                                    |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `Ishtirokchi`, `Hakam`, `Tashkilotchi` da umumiy maydonlar va funksiyalar takrorlanadi | 5-dars: merosxo‘rlik, bazaviy va hosila sinflar, `protected` |
| Turli shaxslarni bitta ro‘yxatda saqlab, har birini o‘z usulida chop etish             | 6-dars: polimorfizm va virtual funksiyalar                   |
| Bitta faylda 400 satr: sinflar, operatorlar va `main` aralash                          | 8-dars: `.h` va `.cpp` fayllarga ajratish                    |
| Ko‘rsatkichlar massivini qo‘lda kengaytirish                                           | 10-dars: `std::vector`                                       |
| O‘zimiz yozgan saralash                                                                | 11-dars: `std::sort` va taqqoslash mezoni                    |

### 8.7. Mustaqil kompleks topshiriqlar

**1-topshiriq.** `Reestr` ga `==` operatorini qo‘shing: ikki reestr bir xil id li ishtirokchilardan iborat bo‘lsa (tartibidan qat’i nazar) teng. `zaxira = r;` dan keyin `zaxira == r`, ball qo‘yilgandan keyin ham teng bo‘lib qolishini tekshiring. Bu to‘g‘rimi? Agar «teng» degani ballar ham teng bo‘lishi kerak bo‘lsa, `==` qanday o‘zgaradi?

**2-topshiriq.** `Reestr::operator+=(const Reestr& boshqa)` ni yozing: boshqa reestrdagi ishtirokchilarning nusxalari qo‘shilsin, id lari band bo‘lganlar o‘tkazib yuborilsin. `r += r;` holatini alohida sinab ko‘ring va `Ishtirokchi::tiriklar()` bilan oqish yo‘qligini tekshiring.

**3-topshiriq.** Loyihaga 6-bobdagi kabi `operator&gt;&gt;` ni qo‘shing: ishtirokchi «105 Aziz Karimov» ko‘rinishida kiritilsin (id, keyin satr oxirigacha ism). Noto‘g‘ri kiritishda oqim xato holatiga o‘tsin. Klaviaturadan bir nechta ishtirokchini o‘qib, reestrga qo‘shadigan menyu yozing.

**4-topshiriq.** `Ishtirokchi` ga statik `engYaxshiBall` maydonini qo‘shing: barcha ishtirokchilar orasida eng ko‘p to‘plangan jami ball. U `ballQoyish` da yangilansin. Statik funksiya orqali o‘qilsin. Ishtirokchi chetlatilganda yoki zaxira nusxa olinganda bu qiymat qanday bo‘lishi kerakligini o‘zingiz hal qiling va izohda asoslang.

**5-topshiriq.** `Reestr::operator=` dagi qadamlar tartibini ataylab almashtiring (avval `tozalash()`, keyin `nusxaOlish(boshqa)`). `zaxira = r;` va `zaxira = zaxira;` da nima bo‘ladi? Natijani 7-bobning 7.3-bo‘limi asosida tushuntiring. So‘ng to‘g‘ri tartibni qaytaring.

**6-topshiriq.** `Hakam` sinfini yozing (id, ism, toifasi), unga `&lt;&lt;` va `==` qo‘shing. Har bir hakam bir nechta ishtirokchini tekshiradi: `Hakam` da ishtirokchilar id lari dinamik massivda saqlansin, uchlik qoidasi bajarilsin. `Ishtirokchi` va `Hakam` da qaysi kod takrorlanganini yozib chiqing — 5-darsda shu ro‘yxat bilan ishlaymiz.

### 8.8. Yakuniy nazorat savollari

1. `Ishtirokchi` ning qaysi funksiyalari `const`, qaysilari yo‘q? Har bir guruhdan ikkitadan misol keltirib, sababini ayting.
2. `tirik` hisoblagichi nima uchun `static`? Nusxa konstruktori yozilmaganida natijadagi «8» va «0» qanday bo‘lardi?
3. `Ishtirokchi` ning `operator&lt;&lt;` i nima uchun do‘st, `operator==` esa yo‘q?
4. Nima uchun reyting tartibi `operator&lt;` emas, `reytingdaOldinmi` funksiyasi qilib yozildi?
5. `Reestr::operator=` qanday qadamlardan iborat? `zaxira = zaxira;` nima uchun xavfsiz?
6. `topish` va `operator[]` nima uchun ikki versiyada yozildi? `golibniElonQilish` funksiyasida qaysi versiyalar chaqirildi?

### Bob bo‘yicha xulosa

Loyiha 4-darsning barcha mavzularini birlashtirdi. O‘qiydigan funksiyalar `const` bo‘ldi va reestrni faqat o‘qiydigan funksiyalar uni `const&` orqali oladi; `topish` va `operator[]` ning `const` juftligi bu kafolatni ichki obyektlarga ham uzaytiradi. Masalalar soni va maksimal ball sinf o‘zgarmaslari bo‘ldi, statik hisoblagich esa xotirada nechta ishtirokchi borligini ko‘rsatib, oqish yo‘qligini isbotladi. Ishtirokchi do‘st `operator&lt;&lt;` bilan istalgan oqimga chiqariladi, `==` id bo‘yicha solishtiradi, reyting esa `==` ga zid kelmasligi uchun nomli funksiya bilan tuziladi. `Reestr` uchlik qoidasini to‘liq bajaradi: nusxa konstruktori, `operator=` va destruktor umumiy yopiq yordamchilardan foydalanadi, `operator=` esa avval nusxa olib, keyin eskisini qaytaradi, shuning uchun o‘ziga o‘zlashtirish ham xavfsiz. Keyingi mavzuda turli xil shaxslarning umumiy qismini bitta bazaviy sinfga chiqarishni o‘rganamiz.
