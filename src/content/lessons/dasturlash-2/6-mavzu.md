---
title: "Polimorfizm va virtual funksiyalar"
course: "dasturlash-2"
kind: "mavzu"
number: 6
slug: "6-mavzu"
notionId: "305bf1d8-d31f-80eb-af56-f8b945840910"
updated: "2026-12-16T12:36:00.000Z"
---

### Mundarija

1. Bitta havola, turli obyektlar. Shakllar hisoboti, statik va dinamik tur, «tur» maydoni va `switch` yechimi, polimorfizm nima.
2. `virtual` funksiya. Bitta kalit so‘z, bank hisobidagi teshikni yopish, virtual xususiyatning meros o‘tishi, obyektni qiymat bo‘yicha uzatish, bazaviy versiyani chaqirish, nima virtual bo‘la olmaydi.
3. `override` va `final`. Jim xatolar, `override` bilan ularni kompilyatsiyada ushlash, qaytariladigan tur, `final` funksiya va `final` sinf.
4. Kompilyatsiya va ish vaqtidagi bog‘lanish. Qaysi chaqiruv qachon tanlanadi, obyekt ichidagi yashirin ko‘rsatkich, virtualning narxi, konstruktor ichidagi virtual chaqiruv, standart argumentlar.
5. Virtual destruktor. Bazaviy ko‘rsatkich orqali `delete`, nima uchun hosila destruktori ishlamaydi, yechim, qachon kerak va qachon kerak emas, polimorfik sinf va nusxalash.
6. Bazaviy ko‘rsatkichlar massivi va `dynamic_cast`. Aralash ro‘yxat, obyektlarga kim egalik qiladi, yangi tur qo‘shish, hosilaga qaytish, `dynamic_cast` ning to‘g‘ri va noto‘g‘ri ishlatilishi.
7. Kompleks loyiha: bildirishnomalar tizimi. SMS, email va Telegram kanallari, navbat va egalik, yangi kanal qo‘shish, keyingi mavzuga ko‘prik.

## 1-bob. Bitta havola, turli obyektlar

### Bobning maqsadi

5-darsning oxirida bank hisoblari loyihasida teshik qoldi: `otkazish(Hisob& dan, ...)` funksiyasi jamg‘arma hisobidan pul yechganda jamg‘armaning oylik limiti tekshirilmadi. Funksiya faqat `Hisob&` ni bilardi va kompilyator `Hisob::yechish` ni tanladi. Bu tasodifiy xato emas, balki shu paytgacha o‘rgangan vositalarimizning chegarasi. Bu bobda o‘sha muammoni boshqa, soddaroq misolda sof holda ko‘ramiz, unga nom beramiz va virtual funksiyalarsiz uni qanday hal qilishga urinish mumkinligini va bu yo‘lning narxini ko‘ramiz.

Bobdan keyin har bir ifodada obyektning statik va dinamik turini ajrata olishingiz, «tur» maydoni bilan yozilgan kod nima uchun o‘sib borgan sari og‘irlashishini tushuntira olishingiz va polimorfizm so‘zining aniq ma’nosini bilishingiz kerak.

### 1.1. Hisobot hamma shakl uchun nol chiqaradi

Chizma dasturida doiralar va to‘rtburchaklar bor. Har bir shaklning nomi bor va har biri o‘z yuzasini hisoblay oladi. 5-darsdagidek, umumiy qism (nom) bazaviy sinfga ajratiladi, har bir hosila sinf `yuza()` ni o‘zicha qayta aniqlaydi. Endi istalgan shakl haqida bitta qator chiqaradigan funksiya kerak. Uni har bir shakl uchun alohida yozgimiz kelmaydi, shuning uchun parametr `const Shakl&` bo‘ladi: 5-darsda ko‘rdikki, unga istalgan hosila obyekt sig‘adi.

**1-misol. Bazaviy havola orqali hisobot**

```cpp
#include <iostream>
#include <string>

class Shakl {
public:
    Shakl(const std::string& nom) : nom_(nom) {}
    std::string nom() const { return nom_; }
    double yuza() const { return 0; }   // umumiy shaklning yuzasini bilmaymiz

private:
    std::string nom_;
};

class Doira : public Shakl {
public:
    Doira(double r) : Shakl("doira"), r_(r) {}
    double yuza() const { return 3.14159 * r_ * r_; }

private:
    double r_;
};

class Tortburchak : public Shakl {
public:
    Tortburchak(double a, double b) : Shakl("to‘rtburchak"), a_(a), b_(b) {}
    double yuza() const { return a_ * b_; }

private:
    double a_, b_;
};

void hisobot(const Shakl& s) {
    std::cout << s.nom() << ": yuza = " << s.yuza() << "\n";
}

int main() {
    Doira d(2);
    Tortburchak t(3, 4);

    std::cout << "To‘g‘ridan-to‘g‘ri: " << d.yuza() << " va " << t.yuza() << "\n";
    hisobot(d);
    hisobot(t);
    return 0;
}
```

Natija:

```text
To‘g‘ridan-to‘g‘ri: 12.5664 va 12
doira: yuza = 0
to‘rtburchak: yuza = 0
```

Obyektlar to‘g‘ri: to‘g‘ridan-to‘g‘ri chaqirilganda doiraning yuzasi 12.5664, to‘rtburchakniki 12. Nomlar ham hisobotda to‘g‘ri chiqdi, chunki nom bazaviy qismda saqlanadi. Lekin yuza ikkala holda nol: `hisobot` ichida `Shakl::yuza` ishladi.

Bu 5-darsning 5.6-bo‘limidagi holatning aynan o‘zi. `hisobot` funksiyasi bir marta kompilyatsiya qilinadi. O‘sha paytda kompilyator `s` haqida faqat bitta narsani biladi: u `const Shakl&`. Shuning uchun `s.yuza()` uchun `Shakl::yuza` ni tanlaydi va bu tanlov dasturga qotib qoladi. Keyin `hisobot` ga doira berilsa ham, to‘rtburchak berilsa ham, o‘sha tanlangan funksiya ishlaydi.

Talabalar bu yerda ko‘pincha «demak, `Shakl::yuza` ni umuman yozmaslik kerak edi» degan xulosaga keladi. Urinib ko‘ring: uni o‘chirsangiz, `hisobot` kompilyatsiya bo‘lmaydi, chunki `Shakl` da `yuza` degan a’zo yo‘q. Kompilyator chaqiruvni havolaning turi bo‘yicha tekshiradi va bog‘laydi, obyektning turi bo‘yicha emas.

### 1.2. Statik tur va dinamik tur

Bu darsning hamma narsasi bitta farqqa tayanadi, shuning uchun unga aniq nom beramiz.

Ifodaning statik turi — kompilyator kod matnidan ko‘radigan tur: o‘zgaruvchi, havola yoki ko‘rsatkich qanday e’lon qilingan bo‘lsa, shu. U dastur yozilganda ma’lum va hech qachon o‘zgarmaydi.

Dinamik tur — dastur ishlab turgan paytda havola yoki ko‘rsatkich ortida haqiqatda turgan obyektning turi. U har safar boshqacha bo‘lishi mumkin.

**2-misol. Bitta ko‘rsatkich, turli obyektlar**

```cpp
#include <iostream>
#include <string>

class Shakl {
public:
    Shakl(const std::string& nom) : nom_(nom) {}
    std::string nom() const { return nom_; }
    double yuza() const { return 0; }

private:
    std::string nom_;
};

class Doira : public Shakl {
public:
    Doira(double r) : Shakl("doira"), r_(r) {}
    double yuza() const { return 3.14159 * r_ * r_; }

private:
    double r_;
};

class Tortburchak : public Shakl {
public:
    Tortburchak(double a, double b) : Shakl("to‘rtburchak"), a_(a), b_(b) {}
    double yuza() const { return a_ * b_; }

private:
    double a_, b_;
};

int main() {
    Doira d(2);
    Tortburchak t(3, 4);

    const Shakl* p = &d;                      // statik tur: const Shakl*
    std::cout << p->nom() << " -> " << p->yuza() << "\n";

    p = &t;                                   // statik tur o‘zgarmadi
    std::cout << p->nom() << " -> " << p->yuza() << "\n";
    return 0;
}
```

Natija:

```text
doira -> 0
to‘rtburchak -> 0
```

`p->yuza()` ifodasi matnda bitta. Uning statik turi har doim `const Shakl*`. Dinamik turi birinchi marta `Doira`, ikkinchi marta `Tortburchak`. Ma’lumot (nom) obyektdan o‘qilgani uchun to‘g‘ri chiqdi, funksiya esa statik tur bo‘yicha tanlangani uchun noto‘g‘ri.

Bir nechta ifodani jadvalga qo‘yamiz (`Doira d(2);` deb hisoblaymiz):

| Ifoda                      | Statik tur | Dinamik tur |
| -------------------------- | ---------- | ----------- |
| `d`                        | `Doira`    | `Doira`     |
| `Shakl& h = d;` dagi `h`   | `Shakl`    | `Doira`     |
| `Shakl* p = &d;` dagi `*p` | `Shakl`    | `Doira`     |
| `Shakl s = d;` dagi `s`    | `Shakl`    | `Shakl`     |

Oxirgi qatorga e’tibor bering. `s` havola emas, alohida obyekt. 5-darsda ko‘rganimizdek, unga `d` ning faqat bazaviy qismi nusxalanadi (kesib olish). `s` ichida doira yo‘q, shuning uchun uning dinamik turi ham `Shakl`. Statik va dinamik tur faqat havola va ko‘rsatkichda farq qilishi mumkin. Bu kuzatish keyingi bobda muhim bo‘ladi.

Xotirada nima bo‘lyapti? `p` o‘zida bitta manzilni saqlaydi, xolos. U manzil doiraning boshini ko‘rsatadi. Doira obyektining boshida uning bazaviy qismi (nom) turadi, undan keyin radius. Ko‘rsatkich orqali nomni o‘qish uchun obyektning qayerda ekanini bilish kifoya. Lekin obyektning o‘zida «men doiraman» degan hech qanday belgi yo‘q: oddiy sinf obyekti faqat o‘z maydonlaridan iborat. Shuning uchun dastur, xohlasa ham, ishlab turgan paytda haqiqiy turni bilib ololmaydi. Bu belgini kim va qanday qo‘shishini 4-bobda ko‘ramiz.

### 1.3. Virtualsiz yechim: turni o‘zimiz saqlaymiz

Agar obyektda tur haqida belgi yo‘q bo‘lsa, uni o‘zimiz qo‘shishimiz mumkin. Bu C tilida yillar davomida ishlatilgan usul va hozir ham ko‘p eski kodlarda uchraydi. `Shakl` ga `enum class` turidagi maydon qo‘shamiz (1-dars), har bir hosila konstruktor uni to‘ldiradi, umumiy funksiya esa `switch` bilan turini tekshiradi.

Turini aniqlagandan keyin bazaviy havolani hosila havolasiga aylantirish kerak. Buning uchun `static_cast&lt;const Doira&&gt;(s)` yoziladi: «bu `Shakl` aslida `Doira`, menga ishon». Kompilyator ishonadi va hech narsani tekshirmaydi. Bu o‘girish 6-bobda batafsil ko‘riladi.

**3-misol. «Tur» maydoni va** **`switch`**

```cpp
#include <iostream>
#include <string>

enum class TurShakl { Doira, Tortburchak };

class Shakl {
public:
    Shakl(TurShakl tur, const std::string& nom) : tur_(tur), nom_(nom) {}
    TurShakl tur() const { return tur_; }
    std::string nom() const { return nom_; }

private:
    TurShakl tur_;
    std::string nom_;
};

class Doira : public Shakl {
public:
    Doira(double r) : Shakl(TurShakl::Doira, "doira"), r_(r) {}
    double yuza() const { return 3.14159 * r_ * r_; }

private:
    double r_;
};

class Tortburchak : public Shakl {
public:
    Tortburchak(double a, double b) : Shakl(TurShakl::Tortburchak, "to‘rtburchak"), a_(a), b_(b) {}
    double yuza() const { return a_ * b_; }

private:
    double a_, b_;
};

double yuza(const Shakl& s) {
    switch (s.tur()) {
        case TurShakl::Doira:
            return static_cast<const Doira&>(s).yuza();
        case TurShakl::Tortburchak:
            return static_cast<const Tortburchak&>(s).yuza();
    }
    return 0;
}

void hisobot(const Shakl& s) {
    std::cout << s.nom() << ": yuza = " << yuza(s) << "\n";
}

int main() {
    Doira d(2);
    Tortburchak t(3, 4);
    hisobot(d);
    hisobot(t);
    return 0;
}
```

Natija:

```text
doira: yuza = 12.5664
to‘rtburchak: yuza = 12
```

Ishladi. Endi bu kodning narxini hisoblaymiz. Uchburchak qo‘shish kerak bo‘lsin. Nimalarni o‘zgartiramiz?

1. `TurShakl` ga yangi qiymat — ya’ni bazaviy sinf faylini ochamiz.
2. `yuza(const Shakl&)` ga yangi `case`.
3. Dasturda turga qarab ishlaydigan boshqa har bir funksiyaga ham (`perimetr`, `chiz`, `faylgaYoz`...) yangi `case`. Bunday funksiyalar odatda turli fayllarga sochilgan bo‘ladi va ularning ro‘yxati hech qayerda yozilmagan.

Uchinchi band eng xavflisi. Bitta `case` ni unutsangiz, dastur kompilyatsiya bo‘ladi va uchburchak uchun nol qaytaradi yoki, yomonroq, uchburchakni boshqa tur deb noto‘g‘ri o‘giradi. g++ `-Wall` bilan `enum` bo‘yicha `switch` da qiymat qolib ketganini ogohlantiradi, lekin faqat `switch` da `default` bo‘lmasa. `if` zanjirlarida hech kim ogohlantirmaydi.

Bundan ham chuqurroq muammo bor. 5-darsning 1.6-bo‘limida bazaviy sinf o‘z hosilalarini bilmasligi kerak deb kelishgan edik. `TurShakl` aynan shu qoidani buzadi: `Shakl` barcha hosilalarining ro‘yxatini o‘zida saqlaydi. Boshqa jamoa sizning kutubxonangizdagi `Shakl` dan o‘z shaklini yaratmoqchi bo‘lsa, u sizning `enum` ingizni o‘zgartira olmaydi.

Muammoni bir jumlada aytsak: tur haqidagi bilim kod bo‘ylab sochilib ketdi. Har bir joy «sen qanday shaklsan?» deb so‘raydi va javobga qarab o‘zi hisoblaydi. Biz esa har bir shaklning o‘zidan «yuzangni hisobla» deb so‘rashni va u o‘zi bilgan usulda javob berishini xohlaymiz.

### 1.4. Polimorfizm so‘zining ma’nosi

Polimorfizm yunoncha «ko‘p shakllilik» degani. Dasturlashda bu: bitta ifoda (bitta nom, bitta chaqiruv) turli turlar bilan ishlaganda har biri uchun o‘ziga mos amalni bajaradi. C++ da buning ikki ko‘rinishi bor va ular bir-biridan qaror qachon qabul qilinishi bilan farq qiladi.

Statik polimorfizmda qaysi funksiya ishlashi kompilyatsiya paytida, argumentlarning statik turiga qarab hal qilinadi. Siz uni allaqachon bilasiz: funksiyalarni qayta yuklash (bitta `chiqar` nomi `int` va `std::string` uchun turli funksiya) va operatorlarni qayta yuklash (4-dars: `+` sonlar va kasrlar uchun turlicha ishlaydi). Shablonlar (9-dars) ham shu turga kiradi.

Dinamik polimorfizmda qaror dastur ishlab turganda, obyektning dinamik turiga qarab qabul qilinadi. 1.1 dagi `hisobot` ga aynan shu kerak edi. C++ da u merosxo‘rlik va virtual funksiyalar orqali amalga oshadi va bu darsning asosiy mavzusi. Bundan keyin «polimorfizm» desak, aynan dinamik polimorfizmni nazarda tutamiz.

|              | Statik polimorfizm                     | Dinamik polimorfizm         |
| ------------ | -------------------------------------- | --------------------------- |
| Qaror qachon | Kompilyatsiyada                        | Dastur ishlab turganda      |
| Nimaga qarab | Statik turga                           | Dinamik turga               |
| Vositalar    | Qayta yuklash, operatorlar, shablonlar | Meros + virtual funksiyalar |
| Kursda       | 4-dars, 9-dars                         | Shu dars, 7-dars            |

### 1.5. Loyihalash qarori: so‘ramang, buyuring

Bu bobning asosiy saboqi bitta qoidaga sig‘adi: obyektdan turini so‘rab, keyin uning o‘rniga ishlamang, obyektga nima qilish kerakligini ayting. Ingliz tilidagi adabiyotda bu «Tell, don’t ask» deb ataladi. `switch (s.tur())` — so‘rash. `s.yuza()` — buyurish. Keyingi bobda buyurish haqiqatda ishlaydigan bo‘ladi.

Lekin injener qoidani ko‘r-ko‘rona qo‘llamaydi, shuning uchun 1.3 dagi usulning ham o‘z o‘rni borligini aytib o‘tish kerak. Agar turlar to‘plami yopiq bo‘lsa (masalan, kalkulyatordagi tokenlar: son, operator, qavs — ular hech qachon ko‘paymaydi), yangi amallar esa tez-tez qo‘shilsa va hamma kod bitta jamoaning qo‘lida bo‘lsa, `switch` sodda va tushunarli bo‘lishi mumkin. Savol har doim bitta: kelajakda nima ko‘proq qo‘shiladi — yangi turlar yoki yangi amallar? Yangi turlar ko‘proq qo‘shiladigan bo‘lsa (shakllar, hisob turlari, to‘lov usullari, xabar kanallari), polimorfizm g‘olib.

### Bob bo‘yicha xulosa

Bazaviy havola yoki ko‘rsatkichga istalgan hosila obyektni bog‘lash mumkin, lekin shu paytgacha bunday havola orqali chaqirilgan funksiya havolaning statik turiga qarab, kompilyatsiya paytida tanlanadi. Statik tur — kod matnida e’lon qilingan tur, dinamik tur — dastur ishlaganda havola ortida turgan haqiqiy obyektning turi; ular faqat havola va ko‘rsatkichda farq qiladi. Oddiy sinf obyektida turi haqida hech qanday belgi yo‘q. Turni o‘zimiz saqlab, `switch` bilan tekshirish ishlaydi, lekin tur haqidagi bilim kod bo‘ylab sochiladi, bazaviy sinf hosilalarni bilishga majbur bo‘ladi va har yangi tur ko‘p joyni o‘zgartirishni talab qiladi. Polimorfizm — bitta ifodaning turli turlar uchun turlicha ishlashi; statik polimorfizm kompilyatsiyada, dinamik polimorfizm ish vaqtida hal qilinadi.

### Nazorat savollari

1. 1-misolda nomlar to‘g‘ri chiqdi, yuzalar esa yo‘q. Nima uchun?
2. Statik va dinamik turga ta’rif bering. `Tortburchak t(1, 2); Shakl& h = t; Shakl s = t;` qatorlaridagi `h` va `s` ning statik va dinamik turlari qanday?
3. Nima uchun oddiy sinf obyekti ishlab turgan dasturga o‘z turini «ayta olmaydi»?
4. 3-misolda uchburchak qo‘shish uchun qaysi joylarni o‘zgartirish kerak? Ulardan qaysi birini unutish eng xavfli va nima uchun?
5. `TurShakl` 5-darsdagi qaysi loyihalash qoidasini buzadi?
6. Statik va dinamik polimorfizmning farqi nimada? Har biriga kursdan bittadan misol keltiring.

### Amaliy topshiriqlar

1. (Oson) 1-misolga `Kvadrat` sinfini qo‘shing (`Shakl` dan, bitta tomoni bilan) va uni `hisobot` ga bering. Natijani oldindan ayting, keyin tekshiring.
2. (Oson) 3-misoldagi `yuza(const Shakl&)` ga `default: return -1;` qo‘shing, so‘ng `TurShakl` ga `Uchburchak` qiymatini qo‘shib, `case` yozmang. `-Wall` bilan kompilyatsiya qiling. `default` bo‘lganda va bo‘lmaganda kompilyator xabari qanday farq qiladi?
3. (O‘rta) 3-misolga `Uchburchak` (uch tomoni bilan, yuza Geron formulasi bo‘yicha, `&lt;cmath&gt;` dagi `std::sqrt`) va `perimetr(const Shakl&)` funksiyasini qo‘shing. Nechta joyni o‘zgartirganingizni sanang.
4. (O‘rta) `hisobot` funksiyasini `const Shakl&` o‘rniga `const Shakl*` bilan yozing va massivdagi uchta turli shakl ko‘rsatkichlari bilan chaqiring. 1-misoldagi muammo o‘zgardimi? Nima uchun?
5. (Injenerlik) Hamkasbingiz taklif qildi: «`Shakl` ga `double yuza_` maydonini qo‘shamiz, har bir hosila konstruktori uni hisoblab yozib qo‘yadi, `Shakl::yuza()` esa shu maydonni qaytaradi. Virtual kerak emas». Bu yechim qaysi holatlarda ishlaydi va qaysi holatda buziladi (doira radiusi o‘zgarishi mumkin bo‘lsa-chi? «Chiz» kabi natija qaytarmaydigan amal bo‘lsa-chi)? Qaroringizni asoslang.
6. (Injenerlik) Quyidagi ikki tizim uchun 1.5 dagi savolga javob bering va `switch` yoki polimorfizmni tanlang: (a) to‘lov tizimi, unga har yili yangi to‘lov usullari (karta, QR, hamyon...) qo‘shiladi; (b) protsessor emulyatori, unda 50 ta buyruq turi o‘zgarmaydi, lekin ular ustida bajariladigan amallar (bajarish, disassembler, statistika) ko‘payib boradi. Har bir tanlovni ikki-uch jumla bilan asoslang.

## 2-bob. `virtual` funksiya

### Bobning maqsadi

1-bobda bazaviy havola orqali chaqirilgan funksiya havolaning turiga qarab tanlanishini ko‘rdik va bizga obyektning haqiqiy turiga qarab tanlash kerakligini aniqladik. C++ da buning uchun bitta kalit so‘z bor: `virtual`. Bu bobda uni qo‘yib 1-bobdagi hisobotni tuzatamiz, 5-darsdagi bank hisobidagi teshikni yopamiz va virtual funksiyaning qoidalarini ko‘ramiz: u qachon ishlaydi, qachon ishlamaydi va nimani virtual qilib bo‘lmaydi.

Bobdan keyin `virtual` funksiyani e’lon qila olishingiz, berilgan chaqiruvda qaysi versiya ishlashini aniq ayta olishingiz va obyektni qiymat bo‘yicha uzatish nima uchun polimorfizmni o‘chirib qo‘yishini tushuntira olishingiz kerak.

### 2.1. Bitta kalit so‘z

1-bobning 1-misolini olamiz va faqat bitta narsani o‘zgartiramiz: `Shakl` dagi `yuza()` ning oldiga `virtual` so‘zini qo‘yamiz. Hosila sinflarga va `hisobot` ga tegmaymiz.

**1-misol.** **`virtual`** **bilan hisobot**

```cpp
#include <iostream>
#include <string>

class Shakl {
public:
    Shakl(const std::string& nom) : nom_(nom) {}
    std::string nom() const { return nom_; }
    virtual double yuza() const { return 0; }   // yagona o‘zgarish

private:
    std::string nom_;
};

class Doira : public Shakl {
public:
    Doira(double r) : Shakl("doira"), r_(r) {}
    double yuza() const { return 3.14159 * r_ * r_; }

private:
    double r_;
};

class Tortburchak : public Shakl {
public:
    Tortburchak(double a, double b) : Shakl("to‘rtburchak"), a_(a), b_(b) {}
    double yuza() const { return a_ * b_; }

private:
    double a_, b_;
};

void hisobot(const Shakl& s) {
    std::cout << s.nom() << ": yuza = " << s.yuza() << "\n";
}

int main() {
    Doira d(2);
    Tortburchak t(3, 4);
    Shakl umumiy("noma’lum");

    hisobot(d);
    hisobot(t);
    hisobot(umumiy);

    const Shakl* p = &d;
    std::cout << "Ko‘rsatkich orqali: " << p->yuza() << "\n";
    return 0;
}
```

Natija:

```text
doira: yuza = 12.5664
to‘rtburchak: yuza = 12
noma’lum: yuza = 0
Ko‘rsatkich orqali: 12.5664
```

Endi `hisobot` har bir obyekt uchun uning o‘z `yuza()` sini chaqirdi. `hisobot` ning kodi o‘zgarmadi, lekin uning xatti-harakati o‘zgardi. Oddiy `Shakl` obyekti uchun esa `Shakl::yuza` ishladi, chunki uning dinamik turi `Shakl`.

`virtual` kompilyatorga quyidagini aytadi: «bu funksiyani chaqiruv joyida tanlama. Har safar dastur shu joyga yetib kelganda, havola ortidagi obyekt qaysi turdan ekanini aniqla va o‘sha turning versiyasini chaqir». Birinchisi kompilyatsiya vaqtidagi bog‘lanish (static binding), ikkinchisi ish vaqtidagi bog‘lanish (dynamic binding). Dastur obyektning turini qanday bilib oladi, holbuki 1-bobda obyektda bunday belgi yo‘q edi — bu savolga 4-bobda qaytamiz.

Bazaviy sinfdagi virtual funksiyani hosila sinfda bir xil imzo bilan qayta yozish endi haqiqiy ma’noda qayta aniqlash (overriding) deyiladi. 5-darsdagi qayta aniqlash statik edi, bu esa dinamik. Ikkalasi bir xil yoziladi, farqi faqat bazaviy funksiyadagi bitta so‘zda.

### 2.2. Bank hisobidagi teshik yopiladi

5-darsning kompleks loyihasiga qaytamiz. U yerdagi muammoni qisqartirilgan shaklda takrorlaymiz: jamg‘arma hisobidan oyiga faqat ikki marta pul yechish mumkin, `otkazish` esa faqat `Hisob&` ni biladi. Bu safar `Hisob::yechish` virtual.

**2-misol. Virtual** **`yechish`** **va** **`otkazish`**

```cpp
#include <iostream>
#include <string>

class Hisob {
public:
    Hisob(const std::string& raqam) : raqam_(raqam), balans_(0) {}
    std::string raqam() const { return raqam_; }
    long long balans() const { return balans_; }

    void pulQoy(long long summa) { balans_ += summa; }

    virtual bool yechish(long long summa) {
        if (summa > balans_) {
            std::cout << "  " << raqam_ << ": mablag‘ yetarli emas\n";
            return false;
        }
        balans_ -= summa;
        return true;
    }

private:
    std::string raqam_;
    long long balans_;
};

class JamgarmaHisobi : public Hisob {
public:
    JamgarmaHisobi(const std::string& raqam) : Hisob(raqam), buOy_(0) {}

    bool yechish(long long summa) {
        if (buOy_ >= 2) {
            std::cout << "  " << raqam() << ": oylik limit (2 marta) tugagan\n";
            return false;
        }
        if (!Hisob::yechish(summa)) return false;
        ++buOy_;
        return true;
    }

private:
    int buOy_;
};

bool otkazish(Hisob& dan, Hisob& ga, long long summa) {
    if (!dan.yechish(summa)) return false;   // dan ning haqiqiy turidagi yechish
    ga.pulQoy(summa);
    return true;
}

int main() {
    JamgarmaHisobi j("J-001");
    Hisob k("H-002");
    j.pulQoy(1000000);

    j.yechish(100000);
    j.yechish(100000);
    std::cout << "Uchinchi yechish:\n";
    j.yechish(100000);
    std::cout << "O‘tkazma orqali urinish:\n";
    otkazish(j, k, 100000);

    std::cout << j.raqam() << " balansi: " << j.balans() << "\n";
    std::cout << k.raqam() << " balansi: " << k.balans() << "\n";
    return 0;
}
```

Natija:

```text
Uchinchi yechish:
  J-001: oylik limit (2 marta) tugagan
O‘tkazma orqali urinish:
  J-001: oylik limit (2 marta) tugagan
J-001 balansi: 800000
H-002 balansi: 0
```

5-darsda `otkazish` orqali yechilgan pul limitni chetlab o‘tgan edi. Endi `dan.yechish(summa)` `JamgarmaHisobi::yechish` ni chaqirdi, limit ishladi va o‘tkazma rad etildi. Balanslar ham buni tasdiqlaydi: jamg‘armadan faqat ikki marta 100 000 yechildi, ikkinchi hisobga hech narsa tushmadi.

E’tibor bering, `JamgarmaHisobi::yechish` ichida `Hisob::yechish(summa)` chaqiruvi bor. U virtual mexanizmdan o‘tmaydi va aynan bazaviy versiyani chaqiradi (bu haqda 2.5 da). Aks holda funksiya o‘zini o‘zi cheksiz chaqirgan bo‘lardi.

5-darsda teshikni shu dars vositalari bilan tuzatishning uchta yo‘lini sanagan edik: har bir tur uchun alohida `otkazish`, limitni bazaviy sinfga ko‘chirish yoki tur maydoni. Uchalasi ham bazaviy sinfni yoki umumiy kodni har yangi turda o‘zgartirishni talab qilardi. `virtual` bilan `otkazish` ham, `Hisob` ning tekshiruvi ham o‘zgarmadi. Ertaga `DepozitHisobi` o‘z qoidasi bilan qo‘shilsa, `otkazish` uni ham to‘g‘ri hurmat qiladi.

### 2.3. Virtual xususiyat meros bo‘lib o‘tadi

Hosila sinflarda `virtual` so‘zini qayta yozish shart emas edi. Bazaviy sinfda bir marta virtual deb e’lon qilingan funksiya barcha avlodlarda, bir xil imzo bilan qayta aniqlangan har bir versiyada ham virtual bo‘lib qoladi. Buni uch darajali zanjirda tekshiramiz.

**3-misol. Uch darajali zanjirda virtual**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    Shaxs(const std::string& ism) : ism_(ism) {}
    std::string ism() const { return ism_; }
    virtual std::string lavozim() const { return "shaxs"; }

private:
    std::string ism_;
};

class Talaba : public Shaxs {
public:
    Talaba(const std::string& ism) : Shaxs(ism) {}
    std::string lavozim() const { return "talaba"; }      // virtual so‘zi yo‘q
};

class Magistrant : public Talaba {
public:
    Magistrant(const std::string& ism) : Talaba(ism) {}
    std::string lavozim() const { return "magistrant"; }
};

void tanishtir(const Shaxs& s) {
    std::cout << s.ism() << " - " << s.lavozim() << "\n";
}

void talabaSifatida(const Talaba& t) {
    std::cout << "  (talaba havolasi orqali: " << t.lavozim() << ")\n";
}

int main() {
    Shaxs a("Rustam");
    Talaba b("Madina");
    Magistrant c("Jasur");

    tanishtir(a);
    tanishtir(b);
    tanishtir(c);
    talabaSifatida(c);
    return 0;
}
```

Natija:

```text
Rustam - shaxs
Madina - talaba
Jasur - magistrant
  (talaba havolasi orqali: magistrant)
```

`Talaba::lavozim` da `virtual` yozilmagan, lekin `talabaSifatida(c)` chaqiruvi baribir `Magistrant` versiyasini ishlatdi. Demak, `Talaba::lavozim` ham virtual: virtual xususiyatni bazaviy sinfdan meros oldi.

Teskarisi ishlamaydi. Agar `Shaxs::lavozim` oddiy funksiya bo‘lib, `virtual` faqat `Talaba` da yozilganda edi, `Shaxs&` orqali chaqiruv statik qolardi, `Talaba&` orqali esa dinamik bo‘lardi. Virtuallik qayerdan boshlanishini bazaviy sinf muallifi hal qiladi.

Hosila sinfda `virtual` ni qayta yozish xato emas, ko‘p eski kodlarda shunday qilingan. Lekin bu o‘quvchiga hech qanday qo‘shimcha kafolat bermaydi: funksiya bazaviyni haqiqatan qayta aniqlayaptimi yoki yangi virtual funksiya ochyaptimi, ko‘rinmaydi. Buni aniq yozishning to‘g‘ri yo‘lini 3-bobda ko‘ramiz.

### 2.4. Obyektni qiymat bo‘yicha uzatsak

Talabalar ko‘pincha `hisobot` ni shunday yozadi: `void hisobot(Shakl s)`. Qisqaroq, `&` va `const` yo‘q. Nima bo‘lishini ko‘ramiz.

**4-misol. Qiymat va havola bo‘yicha parametr**

```cpp
#include <iostream>
#include <string>

class Shakl {
public:
    Shakl(const std::string& nom) : nom_(nom) {}
    std::string nom() const { return nom_; }
    virtual double yuza() const { return 0; }

private:
    std::string nom_;
};

class Doira : public Shakl {
public:
    Doira(double r) : Shakl("doira"), r_(r) {}
    double yuza() const { return 3.14159 * r_ * r_; }

private:
    double r_;
};

void qiymatBilan(Shakl s) {
    std::cout << "qiymat bilan:  " << s.nom() << ", " << s.yuza() << "\n";
}

void havolaBilan(const Shakl& s) {
    std::cout << "havola bilan:  " << s.nom() << ", " << s.yuza() << "\n";
}

int main() {
    Doira d(2);
    qiymatBilan(d);
    havolaBilan(d);

    Shakl nusxa = d;
    std::cout << "nusxa:         " << nusxa.nom() << ", " << nusxa.yuza() << "\n";
    return 0;
}
```

Natija:

```text
qiymat bilan:  doira, 0
havola bilan:  doira, 12.5664
nusxa:         doira, 0
```

Funksiya virtual bo‘lsa ham, qiymat bo‘yicha uzatilganda `Shakl::yuza` ishladi. Sababi virtual mexanizmda emas. `qiymatBilan(d)` chaqirilganda yangi `Shakl` obyekti yaratiladi va unga `d` ning faqat bazaviy qismi (nom) nusxalanadi. Radius uchun bu obyektda joy umuman yo‘q. 1-bobdagi jadvalning oxirgi qatorini eslang: bunday obyektning dinamik turi ham `Shakl`. Virtual funksiya «haqiqiy turni» so‘raydi va haqiqiy tur rostdan ham `Shakl`.

Kompilyator bunda xato ham, ogohlantirish ham bermaydi. Shuning uchun 5-darsdagi qoida endi qat’iy bo‘ladi: polimorfik ishlatiladigan obyektni hech qachon qiymat bo‘yicha uzatmang, faqat `const T&`, `T&` yoki ko‘rsatkich orqali. Massivlar uchun ham shunday: `Shakl royxat[3]` ichiga doira joylasangiz, u yerda doira emas, uning kesilgan nusxasi turadi. Turli shakllarni bitta massivda saqlash uchun ko‘rsatkichlar massivi kerak (6-bob).

### 2.5. Bazaviy versiyani chaqirish

5-darsda hosila funksiyani `Shaxs::chiqar()` ni chaqirib kengaytirishni o‘rgangan edik. Bazaviy funksiya virtual bo‘lganda bu usul o‘zgarmaydi: nom oldiga sinf va `::` qo‘yilsa, chaqiruv virtual mexanizmni chetlab o‘tib, aynan ko‘rsatilgan versiyaga boradi.

**5-misol. Virtual funksiyani kengaytirish va aniq versiyani chaqirish**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    Shaxs(int id, const std::string& ism) : id_(id), ism_(ism) {}
    virtual void chiqar() const {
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
        Shaxs::chiqar();                       // bazaviy qism, virtualsiz
        std::cout << ", " << kurs_ << "-kurs";
    }

private:
    int kurs_;
};

int main() {
    Talaba t(101, "Madina Karimova", 2);
    const Shaxs& s = t;

    s.chiqar();                                // virtual: Talaba::chiqar
    std::cout << "\n";
    s.Shaxs::chiqar();                         // aniq ko‘rsatilgan: Shaxs::chiqar
    std::cout << "\n";
    return 0;
}
```

Natija:

```text
[101] Madina Karimova, 2-kurs
[101] Madina Karimova
```

`Talaba::chiqar` ichida `Shaxs::` ni unutib, faqat `chiqar();` deb yozsangiz nima bo‘lishini 5-darsda ko‘rgansiz: funksiya o‘zini o‘zi chaqiradi va dastur qulaydi. Virtual funksiyada ham xuddi shunday.

Tashqaridan `s.Shaxs::chiqar()` yozish texnik jihatdan mumkin, lekin amalda kam ishlatiladi: hosila sinf qayta aniqlagan qoidani chetlab o‘tish ko‘pincha 2.2 dagi teshikning o‘zi.

### 2.6. Nima virtual bo‘la olmaydi

Virtual chaqiruv «qaysi obyekt uchun chaqirilyapti?» degan savolga tayanadi. Obyekti yo‘q funksiyalar uchun bu savolning ma’nosi yo‘q, shuning uchun ular virtual bo‘la olmaydi:

- Erkin (sinfga tegishli bo‘lmagan) funksiyalar va `friend` funksiyalar — ular sinfning a’zosi emas.
- `static` a’zo funksiyalar (4-dars) — ular obyektsiz chaqiriladi, ichida `this` yo‘q.
- Konstruktor — u chaqirilganda obyekt hali yo‘q, uning turi esa aynan konstruktor nomi bilan aniq ko‘rsatiladi: `new Doira(2)` deganda «qaysi tur?» degan savol yo‘q.

**6-misol.** **`static`** **funksiyani virtual qilishga urinish**

```cpp
class Hisob {
public:
    static virtual int ochiqHisoblar() { return 0; }
};

int main() {
    return Hisob::ochiqHisoblar();
}
```

Natija:

```text
main.cpp:3:12: error: member ‘ochiqHisoblar’ cannot be declared both ‘virtual’ and ‘static’
```

Destruktor esa virtual bo‘la oladi va ko‘pincha bo‘lishi shart. Bunga butun 5-bob bag‘ishlangan.

Operatorlarni qayta yuklashda ham bir nozik nuqta bor. 4-darsda `&lt;&lt;` operatorini `friend` erkin funksiya sifatida yozgan edik, demak u virtual bo‘la olmaydi. Lekin uni polimorfik qilish oson: operator ichida virtual a’zo funksiyani chaqirish kifoya. Bu amaliy topshiriqlardan birida.

### 2.7. Loyihalash qarori: qaysi funksiyani virtual qilish kerak

Virtual qilish yoki qilmaslikni bazaviy sinf muallifi hal qiladi va bu qaror hosila sinflarga beriladigan va’da. Virtual funksiya «buni o‘zgartirishingiz mumkin, umumiy kod sizning versiyangizni chaqiradi» deydi. Oddiy funksiya «bu hamma uchun bir xil va hech kim o‘zgartirmaydi» deydi.

Savol shunday qo‘yiladi: hosila sinflar bu amalni boshqacha bajarishi kerakmi? Shakllar uchun `yuza()` — albatta. `nom()` esa yo‘q: u faqat saqlangan qiymatni qaytaradi va hamma uchun bir xil.

Ikkinchi, xavfsizlik bilan bog‘liq tomoni ham bor. 5-darsdagi `Hisob` da balans qoidasini tekshiradigan `balansniOzgartir` funksiyasi bor edi. Agar uni virtual qilsak, har qanday hosila sinf uni qayta aniqlab, tekshiruvni olib tashlashi mumkin. Invariantni himoya qiladigan funksiyalar virtual qilinmaydi. Virtual bo‘ladiganlari — hosila sinflar o‘z qoidasini qo‘shadigan joylar (`yechish`), invariantning o‘zi esa yopiq qoladi.

Ayrim tillarda (masalan, Java) barcha a’zo funksiyalar sukut bo‘yicha virtual. C++ da teskarisi: virtual bo‘lishi kerakligini aniq yozish shart. Buning sababi narxda (4-bob) va yuqoridagi xavfsizlikda: qaysi joylar o‘zgartirilishi mumkinligini sinf muallifi ongli ravishda tanlasin.

### Bob bo‘yicha xulosa

Bazaviy sinfda `virtual` deb e’lon qilingan funksiya havola yoki ko‘rsatkich orqali chaqirilganda obyektning dinamik turiga qarab, dastur ishlab turgan paytda tanlanadi. Hosila sinfda bir xil imzo bilan qayta yozilgan versiya avtomatik virtual bo‘ladi va uni qayta aniqlash (overriding) deyiladi. Bitta kalit so‘z 1-bobdagi hisobotni ham, 5-darsdagi bank teshigini ham umumiy kodni o‘zgartirmasdan tuzatdi. Obyekt qiymat bo‘yicha uzatilsa yoki nusxalansa, hosila qismi kesiladi va virtual funksiya bazaviy versiyani chaqiradi, chunki obyektning haqiqiy turi bazaviy bo‘lib qoladi. `Baza::f()` yozuvi virtual mexanizmni chetlab o‘tadi va kengaytirish uchun ishlatiladi. Erkin, `friend`, `static` funksiyalar va konstruktor virtual bo‘la olmaydi. Qaysi funksiya virtual bo‘lishini bazaviy sinf muallifi hal qiladi; invariantni himoya qiladigan funksiyalar virtual qilinmaydi.

### Nazorat savollari

1. 1-misolda `hisobot` funksiyasining kodi o‘zgarmagan bo‘lsa ham, natijasi nima uchun o‘zgardi?
2. 2-misolda `otkazish` ichidagi `dan.yechish(summa)` qaysi funksiyani chaqiradi? `JamgarmaHisobi::yechish` ichidagi `Hisob::yechish(summa)` chi? Nima uchun ular farq qiladi?
3. 3-misolda `Talaba::lavozim` da `virtual` yozilmagan. U virtualmi? Qanday tekshirdik?
4. Nima uchun 4-misolda `qiymatBilan(d)` doiraning yuzasini emas, nolni chiqardi, holbuki `yuza` virtual?
5. Nima uchun `static` a’zo funksiya va konstruktor virtual bo‘la olmaydi?
6. Bank hisobidagi `balansniOzgartir` nima uchun virtual qilinmasligi kerak? Virtual qilinsa, qanday hujum yoki xato mumkin bo‘ladi?

### Amaliy topshiriqlar

1. (Oson) 1-misolga `Kvadrat` va `Uchburchak` (asosi va balandligi bilan) sinflarini qo‘shing. `hisobot` ni o‘zgartirmasdan ular uchun ham to‘g‘ri yuza chiqishini tekshiring.
2. (Oson) 3-misolda `virtual` so‘zini `Shaxs` dan olib, `Talaba` ga qo‘ying. Natijani oldindan yozing, keyin tekshiring va farqni tushuntiring.
3. (O‘rta) 2-misolga `KreditHisobi` ni qo‘shing: u balansdan limitgacha ortiq yechishga ruxsat beradi. Buning uchun `Hisob` ga nima qo‘shish kerak bo‘ladi? `otkazish` ni o‘zgartirmasdan kredit hisobidan o‘tkazma qiling.
4. (O‘rta) 5-misoldagi `Shaxs` uchun `operator&lt;&lt;` ni `friend` erkin funksiya sifatida shunday yozingki, `std::cout &lt;&lt; s` (`s` — `const Shaxs&`) talaba uchun kursni ham chiqarsin. Operatorning o‘zi virtual emas — bu qanday ishladi?
5. (Injenerlik) Hamkasbingiz taklif qildi: «xato qilmaslik uchun barcha a’zo funksiyalarni virtual qilib qo‘yamiz, Java’da ham shunday». 2.7 asosida bu taklifga qarshi va uning foydasiga bittadan dalil keltiring. 2-misoldagi `Hisob` da qaysi funksiyalarni virtual qilasiz va qaysilarini yo‘q? Har birini bir jumla bilan asoslang.
6. (Injenerlik) 4-misoldagi kesish (slicing) muammosini kompilyatsiya xatosiga aylantirish mumkinmi? 3-darsda o‘rgangan `= delete` ni eslang. `Shakl` da nimani taqiqlash kerak, bundan keyin qaysi qatorlar kompilyatsiya bo‘lmaydi va bu qaror qanday noqulaylik keltiradi? Kod bilan tekshiring va qaroringizni yozing.

## 3-bob. `override` va `final`

### Bobning maqsadi

Virtual funksiyani qayta aniqlash uchun hosila sinfda funksiya imzosi bazaviy sinfdagi bilan to‘liq bir xil bo‘lishi kerak. Bitta `const` ni unutsangiz yoki parametr turini bir oz o‘zgartirsangiz, kompilyator buni xato deb hisoblamaydi: u yangi, alohida funksiya yaratadi, qayta aniqlash esa sodir bo‘lmaydi. Dastur ishlaydi, lekin noto‘g‘ri natija beradi. Bu bobda bunday jim xatolarni ko‘ramiz va C++11 dan beri tildagi ikki so‘z — `override` va `final` — ularni qanday kompilyatsiya xatosiga aylantirishini o‘rganamiz.

Bobdan keyin qayta aniqlash nima uchun sodir bo‘lmaganini kompilyator xabaridan topa olishingiz, har bir qayta aniqlashda `override` yozishni odat qilishingiz va `final` ni qachon qo‘yish kerakligini asoslay olishingiz kerak.

### 3.1. `const` unutildi

Talabalar ishini tekshirganda eng ko‘p uchraydigan xato shu. Bazaviy sinfda `virtual double yuza() const`, hosila sinfda esa `double yuza()`.

**1-misol. Imzodagi kichik farq**

```cpp
#include <iostream>
#include <string>

class Shakl {
public:
    virtual double yuza() const { return 0; }
};

class Doira : public Shakl {
public:
    Doira(double r) : r_(r) {}
    double yuza() { return 3.14159 * r_ * r_; }   // const yo‘q

private:
    double r_;
};

void hisobot(const Shakl& s) {
    std::cout << "yuza = " << s.yuza() << "\n";
}

int main() {
    Doira d(2);
    std::cout << "To‘g‘ridan-to‘g‘ri: " << d.yuza() << "\n";
    hisobot(d);
    return 0;
}
```

Natija:

```text
To‘g‘ridan-to‘g‘ri: 12.5664
yuza = 0
```

Kompilyator ogohlantirishi:

```text
main.cpp:6:20: warning: ‘virtual double Shakl::yuza() const’ was hidden [-Woverloaded-virtual=]
```

To‘g‘ridan-to‘g‘ri chaqirilganda doira o‘z yuzasini qaytardi, bazaviy havola orqali esa nol. 4-darsni eslang: `const` a’zo funksiyaning imzosining bir qismi. `double yuza() const` va `double yuza()` — ikki xil funksiya. Shuning uchun `Doira::yuza` bazaviy funksiyani qayta aniqlamadi, aksincha, 5-darsda ko‘rgan nomni yashirish sodir bo‘ldi: `Doira` da yangi funksiya paydo bo‘ldi, virtual `Shakl::yuza() const` esa o‘zgarmay qoldi.

g++ 13 `-Wall` bilan buni sezdi va «`was hidden`» deb ogohlantirdi. Bu yaxshi, lekin ogohlantirish xato emas: dastur kompilyatsiya bo‘ldi va ishga tushdi. Ogohlantirishlarga e’tibor bermaydigan talaba (va ishlab chiqarishdagi ko‘p jamoalar) buni ko‘rmaydi. Kompilyatorning eski versiyalari yoki boshqa kompilyatorlar esa umuman ogohlantirmasligi mumkin.

### 3.2. Boshqa jim xatolar

`const` yagona tuzoq emas. Quyidagilarning har birida ham hosila funksiya bazaviyni qayta aniqlamaydi va dastur kompilyatsiya bo‘ladi:

| Bazaviy sinfda                                | Hosila sinfda                                            | Nima bo‘ldi                                           |
| --------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------- |
| `virtual double yuza() const`                 | `double yuza()`                                          | `const` yo‘q — boshqa funksiya                        |
| `virtual void kattalashtir(double k)`         | `void kattalashtir(int k)`                               | Parametr turi boshqa                                  |
| `virtual double yuza() const`                 | `double Yuza() const`                                    | Nomda harf xatosi                                     |
| `double yuza() const` (virtual emas)          | `double yuza() const`                                    | Qayta aniqlash statik (5-dars)                        |
| `virtual void chiqar(std::ostream& os) const` | `void chiqar(std::ostream& os, int chekinish = 0) const` | Parametrlar soni boshqa, standart argument bo‘lsa ham |

Oxirgi qatorni ham alohida ta’kidlash kerak. Standart argument tufayli `chiqar(os)` ikkala sinfda bir xil chaqirilganday ko‘rinadi, lekin imzolar farq qiladi va qayta aniqlash yo‘q.

Bu xatolarning umumiy jihati: dasturchi niyatini kompilyatorga aytmagan. Kompilyator «yangi funksiya yaratmoqchimisiz yoki bazaviyni almashtirmoqchimisiz?» deb so‘ray olmaydi va birinchisini tanlaydi.

### 3.3. `override`: niyatni kompilyatorga aytamiz

`override` funksiya imzosidan keyin yoziladi va «bu funksiya bazaviy sinfdagi virtual funksiyani qayta aniqlashi shart» deydi. Agar shunday funksiya topilmasa, kompilyatsiya xatosi chiqadi.

**2-misol. 1-misol** **`override`** **bilan**

```cpp
#include <iostream>

class Shakl {
public:
    virtual double yuza() const { return 0; }
};

class Doira : public Shakl {
public:
    Doira(double r) : r_(r) {}
    double yuza() override { return 3.14159 * r_ * r_; }

private:
    double r_;
};

int main() {
    Doira d(2);
    std::cout << d.yuza() << "\n";
    return 0;
}
```

Natija:

```text
main.cpp:11:12: error: ‘double Doira::yuza()’ marked ‘override’, but does not override
```

Jim xato endi kompilyatsiya xatosi. Xabar aniq: «`override` deb belgilangan, lekin hech narsani qayta aniqlamaydi». Shundan keyin talaba imzoni bazaviy bilan solishtiradi va `const` yo‘qligini topadi.

Nom xatosi ham xuddi shunday ushlanadi:

**3-misol. Nomdagi xato**

```cpp
class Shakl {
public:
    virtual double yuza() const { return 0; }
};

class Tortburchak : public Shakl {
public:
    double Yuza() const override { return a_ * b_; }

private:
    double a_ = 3, b_ = 4;
};

int main() {
    Tortburchak t;
    return static_cast<int>(t.Yuza());
}
```

Natija:

```text
main.cpp:8:12: error: ‘double Tortburchak::Yuza() const’ marked ‘override’, but does not override
```

5-darsda ko‘rgan holat ham — bazaviy funksiya umuman virtual bo‘lmagani — `override` bilan darhol chiqadi va xabar xuddi shunday bo‘ladi. 3.2 dagi jadvalning har bir qatori `override` qo‘yilganda kompilyatsiya xatosiga aylanadi.

`override` qayerga yoziladi: `const` dan keyin, funksiya tanasidan oldin. Uni yozish uchun `virtual` ni hosilada takrorlash shart emas. Odatiy uslub: bazaviy sinfda `virtual`, hosila sinflarda faqat `override`. Shunda kodni o‘qigan odam darhol ko‘radi: `virtual` — yangi virtual funksiya ochilyapti, `override` — mavjudi qayta aniqlanyapti.

`override` ham, keyinroq ko‘radigan `final` ham to‘liq kalit so‘z emas: ular faqat funksiya e’lonining oxirida maxsus ma’noga ega. Shuning uchun `int override = 5;` kabi eski kodlar buzilmaydi. Lekin o‘zgaruvchini bunday nomlash, albatta, yaxshi fikr emas.

### 3.4. Qaytariladigan tur

Imzo faqat nom, parametrlar va `const` dan iborat, qaytariladigan tur unga kirmaydi. Unda bazaviy funksiya `double` qaytarsa-yu, hosila `int` qaytarsa nima bo‘ladi? Bu safar kompilyator jim turmaydi, hatto `override` siz ham.

**4-misol. Qaytariladigan tur mos emas**

```cpp
class Shakl {
public:
    virtual double yuza() const { return 0; }
};

class Kvadrat : public Shakl {
public:
    int yuza() const { return a_ * a_; }

private:
    int a_ = 3;
};

int main() {
    Kvadrat k;
    return k.yuza();
}
```

Natija:

```text
main.cpp:8:9: error: conflicting return type specified for ‘virtual int Kvadrat::yuza() const’
```

Mantiq oddiy: imzo mos keldi, demak kompilyator bu funksiyani qayta aniqlash deb hisoblaydi. Lekin `Shakl&` orqali chaqirgan kod `double` kutadi va `int` olsa, aldangan bo‘ladi. Shuning uchun qaytariladigan tur bir xil bo‘lishi kerak. Bitta istisno bor: bazaviy funksiya `Shakl*` yoki `Shakl&` qaytarsa, hosila `Doira*` yoki `Doira&` qaytarishi mumkin, chunki doira ko‘rsatkichi shakl kutilgan joyga sig‘adi. Bu bizga 7-bobda kerak bo‘lmaydi, faqat bilib qo‘ying.

### 3.5. `final` funksiya: qayta aniqlashni to‘xtatish

Ba’zan zanjirning qaysidir bosqichida virtual funksiyaning bajarilishi qat’iy bo‘lishi kerak. Misol: tizimga kirishni tekshirish. `Foydalanuvchi` sinfida virtual `kirishMumkin()` bor. `Xodim` uni qayta aniqlab, ish vaqti va bloklanganlikni tekshiradi. Agar endi kimdir `Xodim` dan `Stajyor` ni yaratib, `kirishMumkin()` ni «har doim `true`» qilib qayta aniqlasa, tekshiruv butunlay chetlab o‘tiladi. Xavfsizlik tekshiruvini hosila sinf o‘chirib qo‘ya olmasligi kerak.

`final` `override` kabi imzodan keyin yoziladi va «bundan keyingi avlodlar bu funksiyani qayta aniqlay olmaydi» deydi.

**5-misol.** **`final`** **funksiya**

```cpp
#include <string>

class Foydalanuvchi {
public:
    virtual bool kirishMumkin(int soat) const { return soat >= 0; }
};

class Xodim : public Foydalanuvchi {
public:
    bool kirishMumkin(int soat) const final {
        return !bloklangan_ && soat >= 8 && soat < 20;
    }

private:
    bool bloklangan_ = false;
};

class Stajyor : public Xodim {
public:
    bool kirishMumkin(int) const override { return true; }   // tekshiruvni chetlab o‘tish
};

int main() {
    Stajyor s;
    return s.kirishMumkin(3) ? 0 : 1;
}
```

Natija:

```text
main.cpp:20:10: error: virtual function ‘virtual bool Stajyor::kirishMumkin(int) const’ overriding final function
```

`Xodim::kirishMumkin` da `final` bor, shuning uchun `Stajyor` uni qayta aniqlay olmadi. `final` faqat virtual funksiyaga qo‘yiladi: oddiy funksiyaga qo‘yilsa, kompilyator «`marked 'final', but is not virtual`» deydi. Lekin `final` `override` ning o‘rnini to‘liq bosmaydi. `virtual void f() final` deb yangi virtual funksiya ochish ham mumkin, va imzodagi xato tufayli bazaviyni qayta aniqlamagan funksiya shunday holatga tushib qolsa, xato chiqmaydi. Shuning uchun ikkalasini birga yozish ham uchraydi: `bool kirishMumkin(int soat) const override final`. Bizda `Foydalanuvchi::kirishMumkin` bilan imzo mos, demak qayta aniqlash bor va `final` uni muhrlaydi.

### 3.6. `final` sinf: merosni to‘xtatish

`final` sinf nomidan keyin ham yozilishi mumkin. Bunday sinfdan umuman meros olib bo‘lmaydi.

**6-misol.** **`final`** **sinf**

```cpp
class Shifrlovchi {
public:
    virtual int kalitUzunligi() const { return 128; }
};

class AesShifrlovchi final : public Shifrlovchi {
public:
    int kalitUzunligi() const override { return 256; }
};

class ZaifShifrlovchi : public AesShifrlovchi {
public:
    int kalitUzunligi() const override { return 40; }
};

int main() {
    ZaifShifrlovchi z;
    return z.kalitUzunligi();
}
```

Natija:

```text
main.cpp:11:7: error: cannot derive from ‘final’ base ‘AesShifrlovchi’ in derived type ‘ZaifShifrlovchi’
```

`final` sinf ikki narsani bildiradi. Birinchisi — o‘quvchiga: bu sinf meros uchun mo‘ljallanmagan, uning ichki tuzilishi hosilalarni hisobga olmay yozilgan. Ikkinchisi — kompilyatorga: `AesShifrlovchi&` orqali chaqirilgan virtual funksiyaning boshqa versiyasi bo‘lishi mumkin emas, demak, uni oddiy funksiya kabi to‘g‘ridan-to‘g‘ri chaqirish mumkin. Bu ish vaqtidagi tanlov qadamini olib tashlaydi (4-bobda bu qadamning narxini ko‘ramiz).

### 3.7. Loyihalash qarori: har doim `override`, o‘ylab `final`

Birinchi qoida bahsli emas: virtual funksiyani qayta aniqlagan har bir joyda `override` yozing. Uning narxi bitta so‘z, foydasi esa 3.2 dagi butun bir xatolar sinfini kompilyatsiya bosqichiga ko‘chirish. Ko‘p jamoalarda bu kod ko‘rib chiqishda (code review) majburiy talab. g++ da `-Wsuggest-override` parametri `override` yozilmagan qayta aniqlashlarni ko‘rsatadi. Bu darsdan boshlab misollarimizda `override` har doim yoziladi.

`final` bilan holat murakkabroq. U kelajakdagi dasturchilarga eshikni yopadi, va ba’zan ular sizdan ko‘ra ko‘proq bilishadi. Shuning uchun `final` ni odatda ikki holatda qo‘yish asosli:

- Qayta aniqlanishi xavfsizlik yoki to‘g‘rilikni buzadigan funksiyalar (3.5 dagi kirish tekshiruvi, imzo tekshiruvi, to‘lovni tasdiqlash).
- Meros uchun loyihalanmagan sinflar, ayniqsa ichida invarianti nozik bo‘lgan sinflar. Kerak bo‘lsa, keyinroq `final` ni olib tashlash oson va xavfsiz; aksincha, allaqachon meros olingan sinfga `final` qo‘shib bo‘lmaydi.

«Tezroq ishlasin» deb `final` qo‘yish odatda yetarli sabab emas: tezlikdagi farq juda kichik va faqat o‘lchab ko‘rilgandan keyin ahamiyatli.

### Bob bo‘yicha xulosa

Virtual funksiya faqat to‘liq bir xil imzo (nom, parametrlar, `const`) bilan qayta aniqlanadi. Imzodagi har qanday farq yangi funksiya yaratadi va bazaviy funksiyani yashiradi; dastur kompilyatsiya bo‘ladi, polimorfik chaqiruv esa bazaviy versiyaga boradi. `override` bu niyatni kompilyatorga aytadi va qayta aniqlash sodir bo‘lmasa, kompilyatsiya xatosi beradi. Odatiy uslub: bazaviy sinfda `virtual`, hosilalarda `override`. Imzo mos kelib, qaytariladigan tur farq qilsa, kompilyator xato beradi. `final` funksiya keyingi avlodlarda qayta aniqlashni, `final` sinf esa merosni taqiqlaydi; ular xavfsizlik yoki to‘g‘rilik uchun muhim joylarda va meros uchun mo‘ljallanmagan sinflarda ishlatiladi.

### Nazorat savollari

1. 1-misolda nima uchun `d.yuza()` va `hisobot(d)` turli natija berdi? Kompilyator ogohlantirishi nima deydi?
2. 3.2 dagi jadvaldan uchta holatni tanlang va har birida nima uchun qayta aniqlash sodir bo‘lmasligini tushuntiring.
3. `override` qanday xatolarni ushlaydi va qanday xatolarni ushlay olmaydi (masalan, to‘g‘ri imzo bilan noto‘g‘ri formula)?
4. Nima uchun qaytariladigan tur farq qilganda kompilyator `override` siz ham xato beradi, parametr turi farq qilganda esa yo‘q?
5. `final` funksiya va `final` sinfning farqi nimada? Har biriga hayotiy misol keltiring.
6. Nima uchun `final` ni keyinroq olib tashlash oson, lekin keyinroq qo‘shish qiyin?

### Amaliy topshiriqlar

1. (Oson) 1-misolni uch xil yo‘l bilan tuzating: (a) `const` qo‘shish, (b) `const` va `override` qo‘shish, (c) `override` ni qo‘shib, `const` ni qo‘shmaslik. Har birida kompilyator nima deydi va natija qanday?
2. (Oson) 3.2 dagi jadvalning 2- va 5-qatorlarini kodda takrorlang: avval `override` siz (natijani va ogohlantirishni yozing), keyin `override` bilan (xato xabarini yozing).
3. (O‘rta) 2-bobning 2-misolidagi bank hisoblarini shu bob qoidalari bo‘yicha qayta yozing: `override` hamma joyda, jamg‘arma sinfi `final`. Keyin `-Wsuggest-override` bilan kompilyatsiya qilib, birorta ogohlantirish qolmaganini tekshiring.
4. (O‘rta) 5-misolda `Xodim::kirishMumkin` dagi `final` ni olib tashlang va `Stajyor` bilan dastur kompilyatsiya bo‘lishini ko‘ring. So‘ng `bool tizimgaKir(const Foydalanuvchi& f, int soat)` funksiyasini yozib, soat 3 da stajyor tizimga kira olishini ko‘rsating. Bu qanday real xavfga o‘xshaydi?
5. (Injenerlik) Jamoangizda qoida taklif qilindi: «barcha sinflar sukut bo‘yicha `final` bo‘lsin, merosga ochiq bo‘lishi kerak bo‘lsa, buni alohida asoslang». Bu qoidaning foyda va zararlarini 3.7 asosida tahlil qiling. Siz bunday qoidani qaysi turdagi loyihada (kutubxona, ichki xizmat, o‘quv loyihasi) qabul qilardingiz?
6. (Injenerlik) 5-misolda `Xodim` ning kirish qoidasiga hosila sinflar faqat qo‘shimcha cheklov qo‘sha olishi kerak (masalan, stajyor faqat 9 dan 18 gacha), lekin cheklovni yumshata olmasligi kerak. `final` va bitta qo‘shimcha virtual funksiya yordamida shunday loyihani taklif qiling va kodda amalga oshiring. (Ko‘rsatma: `kirishMumkin` `final` bo‘lib qoladi va ichida hosila beradigan qo‘shimcha tekshiruvni chaqiradi.)

## 4-bob. Kompilyatsiya va ish vaqtidagi bog‘lanish

### Bobning maqsadi

Endi bizda ikki xil chaqiruv bor: kompilyatsiya paytida hal qilinadigan va dastur ishlab turganda hal qilinadigan. Kod yozayotganda har bir chaqiruv qaysi turga kirishini ko‘ra bilish kerak, aks holda 2- va 3-boblardagi kabi kutilmagan natijalar paydo bo‘laveradi. Bu bobda ikkala bog‘lanishni yonma-yon qo‘yamiz, 1-bobdagi «obyekt o‘z turini bilmaydi» degan savolga javob beramiz, virtual funksiyaning narxini baholaymiz va eng xavfli tuzoqlardan birini — konstruktor ichidagi virtual chaqiruvni ko‘ramiz.

Bobdan keyin istalgan chaqiruv uchun bog‘lanish qachon sodir bo‘lishini ayta olishingiz, virtual funksiyali sinf obyekti nima uchun kattaroq ekanini tushuntira olishingiz va konstruktor yoki destruktor ichidan virtual funksiyani chaqirmaslikni asoslay olishingiz kerak.

### 4.1. Qaysi chaqiruv qachon tanlanadi

Bitta dasturda barcha holatlarni ko‘ramiz. `Shakl` da ikkita funksiya bor: oddiy `tavsif()` va virtual `yuza()`. Har birini to‘rt xil yo‘l bilan chaqiramiz.

**1-misol. Bog‘lanishning barcha holatlari**

```cpp
#include <iostream>
#include <string>

class Shakl {
public:
    std::string tavsif() const { return "Shakl::tavsif"; }
    virtual std::string yuza() const { return "Shakl::yuza"; }
};

class Doira : public Shakl {
public:
    std::string tavsif() const { return "Doira::tavsif"; }
    std::string yuza() const override { return "Doira::yuza"; }
};

int main() {
    Doira d;
    Shakl& h = d;
    Shakl* p = &d;
    Shakl s = d;

    std::cout << "1) obyekt nomi:  " << d.tavsif() << ", " << d.yuza() << "\n";
    std::cout << "2) havola:       " << h.tavsif() << ", " << h.yuza() << "\n";
    std::cout << "3) ko‘rsatkich:  " << p->tavsif() << ", " << p->yuza() << "\n";
    std::cout << "4) kesilgan:     " << s.tavsif() << ", " << s.yuza() << "\n";
    std::cout << "5) aniq nom:     " << p->Shakl::yuza() << "\n";
    return 0;
}
```

Natija:

```text
1) obyekt nomi:  Doira::tavsif, Doira::yuza
2) havola:       Shakl::tavsif, Doira::yuza
3) ko‘rsatkich:  Shakl::tavsif, Doira::yuza
4) kesilgan:     Shakl::tavsif, Shakl::yuza
5) aniq nom:     Shakl::yuza
```

Natijani jadvalga aylantiramiz:

| Chaqiruv                         | Oddiy funksiya                        | Virtual funksiya                              |
| -------------------------------- | ------------------------------------- | --------------------------------------------- |
| Obyekt nomi orqali (`d.f()`)     | Statik tur bo‘yicha                   | Statik va dinamik tur bir xil, natija bir xil |
| Havola orqali (`h.f()`)          | Statik tur bo‘yicha (kompilyatsiyada) | Dinamik tur bo‘yicha (ish vaqtida)            |
| Ko‘rsatkich orqali (`p->f()`)    | Statik tur bo‘yicha (kompilyatsiyada) | Dinamik tur bo‘yicha (ish vaqtida)            |
| Kesilgan nusxa (`s.f()`)         | `Shakl`                               | `Shakl`, chunki obyekt haqiqatan `Shakl`      |
| Aniq nom bilan (`p->Shakl::f()`) | Ko‘rsatilgan versiya                  | Ko‘rsatilgan versiya, virtual mexanizmsiz     |

Bu jadvaldan bitta oddiy qoida chiqadi: ish vaqtidagi bog‘lanish faqat bitta holatda sodir bo‘ladi — virtual funksiya havola yoki ko‘rsatkich orqali, sinf nomi ko‘rsatilmasdan chaqirilganda. Qolgan barcha holatlarda kompilyator qarorni o‘zi qabul qiladi. Obyekt nomi orqali chaqirilgan virtual funksiyani kompilyator odatda oddiy chaqiruvga aylantiradi, chunki `d` ning turi aniq ma’lum va o‘zgarmaydi.

Atamalar ham shu yerda joyiga tushadi. Kompilyatsiya vaqtidagi bog‘lanish «erta bog‘lanish» (early binding), ish vaqtidagi bog‘lanish «kech bog‘lanish» (late binding) deb ham ataladi.

### 4.2. Obyekt o‘z turini qanday biladi

1-bobda oddiy sinf obyektida turi haqida hech qanday belgi yo‘qligini aytgan edik. Unda `p->yuza()` ish vaqtida qaysi funksiyani chaqirishni qayerdan biladi? Javob: virtual funksiyasi bor sinf obyektiga kompilyator yashirincha bitta qo‘shimcha maydon qo‘shadi. Buni `sizeof` bilan ko‘rish mumkin.

**2-misol. Virtual funksiya obyekt hajmiga ta’siri**

```cpp
#include <iostream>

class Oddiy {
public:
    int qiymat() const { return x_; }

private:
    int x_ = 0;
};

class Virtualli {
public:
    virtual int qiymat() const { return x_; }

private:
    int x_ = 0;
};

class IkkiVirtualli {
public:
    virtual int qiymat() const { return x_; }
    virtual int ikkilangan() const { return 2 * x_; }

private:
    int x_ = 0;
};

int main() {
    std::cout << "Oddiy:          " << sizeof(Oddiy) << " bayt\n";
    std::cout << "Virtualli:      " << sizeof(Virtualli) << " bayt\n";
    std::cout << "IkkiVirtualli:  " << sizeof(IkkiVirtualli) << " bayt\n";
    return 0;
}
```

Natija:

```text
Oddiy:          4 bayt
Virtualli:      16 bayt
IkkiVirtualli:  16 bayt
```

Bitta `int` maydonli sinf 4 bayt. Bitta virtual funksiya qo‘shildi — 16 bayt. Ikkinchi virtual funksiya hajmni o‘zgartirmadi. Demak, qo‘shilgan narsa funksiyalar soniga bog‘liq emas.

Bu yashirin maydon ko‘rsatkich. 64 bitli tizimda ko‘rsatkich 8 bayt, `int` esa 4. Obyekt 12 emas, 16 bayt bo‘lishining sababi 1-darsda ko‘rgan tekislash: 8 baytli ko‘rsatkich 8 ga karrali manzilda turishi kerak, shuning uchun obyekt oxiriga 4 bayt to‘ldiruvchi qo‘shiladi.

Bu ko‘rsatkich nimani ko‘rsatadi? Kompilyator har bir polimorfik sinf uchun bitta jadval tuzadi. Jadvalda shu sinfning har bir virtual funksiyasi uchun bitta qator bor: «`yuza` chaqirilsa, mana bu funksiyaga bor». `Shakl` ning jadvalida `yuza` qatori `Shakl::yuza` ni, `Doira` ning jadvalida esa `Doira::yuza` ni ko‘rsatadi. Jadval sinf uchun bitta va dastur boshlanishidan oldin tayyor bo‘ladi. Har bir obyekt esa yaratilganda o‘z sinfining jadvaliga ko‘rsatkich oladi va shu bilan «men doiraman» degan belgini o‘zida olib yuradi.

```text
  Doira d1              Doira jadvali
 ┌────────────┐        ┌────────────────────────────┐
 │ jadvalga ●─┼───────►│ yuza → Doira::yuza         │
 │ nom        │   ┌───►│ chiz → Doira::chiz         │
 │ r_ = 2     │   │    └────────────────────────────┘
 └────────────┘   │
  Doira d2        │
 ┌────────────┐   │
 │ jadvalga ●─┼───┘
 │ nom        │
 │ r_ = 5     │
 └────────────┘

  Tortburchak t         Tortburchak jadvali
 ┌────────────┐        ┌────────────────────────────┐
 │ jadvalga ●─┼───────►│ yuza → Tortburchak::yuza   │
 │ nom        │        │ chiz → Shakl::chiz         │
 │ a_, b_     │        └────────────────────────────┘
 └────────────┘
```

Chizmada `Tortburchak` `chiz` ni qayta aniqlamagan deb faraz qilingan: uning jadvalida bu qator bazaviy `Shakl::chiz` ni ko‘rsatadi. Endi `p->yuza()` chaqiruvini dastur shunday bajaradi: `p` ko‘rsatgan obyektdan jadval ko‘rsatkichini o‘qiydi, jadvaldan `yuza` qatorini oladi va o‘sha funksiyani chaqiradi. Ya’ni kompilyator «qaysi funksiya» degan savolni hal qilmaydi, lekin «uni qayerdan topish» yo‘lini oldindan tayyorlab qo‘yadi. Qaror esa obyektning o‘zida saqlangan belgiga qarab qabul qilinadi.

Ingliz tilidagi adabiyotda jadval vtable (virtual table), obyekt ichidagi ko‘rsatkich vptr deb ataladi. Shuni bilish kerak: C++ standarti bu mexanizmni talab qilmaydi, u faqat natijani — dinamik tur bo‘yicha chaqiruvni — talab qiladi. Lekin amalda barcha keng tarqalgan kompilyatorlar aynan shunday ishlaydi.

### 4.3. Virtualning narxi

Hech narsa tekin emas, shuning uchun narxni aniq bilish kerak.

Xotira. Har bir obyekt bitta ko‘rsatkichga kattalashadi (64 bitli tizimda 8 bayt, tekislash bilan undan ham ko‘proq bo‘lishi mumkin). Million kichik obyekt saqlanadigan dasturda (masalan, o‘yindagi zarrachalar yoki grafdagi tugunlar) bu sezilarli: 4 baytli obyekt 16 baytga aylansa, xotira to‘rt baravar ko‘p ketadi. Uchta maydonli o‘rtacha obyekt uchun esa farq deyarli sezilmaydi. Jadvallarning o‘zi sinf uchun bitta, ularning hajmi ahamiyatsiz.

Vaqt. Virtual chaqiruv oddiy chaqiruvdan ikki qadam uzunroq: jadval ko‘rsatkichini o‘qish va jadvaldan manzilni o‘qish. Zamonaviy kompyuterda bu nanosekundning ulushlari yoki bir necha nanosekund. Eski adabiyotda uchraydigan «virtual funksiyalar sekin» degan gap bugungi kunda deyarli hech qachon to‘g‘ri emas.

Haqiqiy narxi boshqa joyda. Kompilyator chaqiruvning qaysi funksiyaga borishini oldindan bilmasa, uni joyiga qo‘yolmaydi (inline). Kichik funksiyalar uchun (masalan, faqat bitta maydonni qaytaradigan) joyiga qo‘yish chaqiruvning o‘zidan ko‘ra ko‘proq tezlik beradi va boshqa optimizatsiyalarga yo‘l ochadi. Shuning uchun milliardlab marta chaqiriladigan, juda kichik funksiyalarni virtual qilishda o‘ylash kerak. Qolgan 99 foiz hollarda virtualning narxi dastur loyihasiga beradigan moslashuvchanlik oldida sezilmaydi.

Injenerlik qoidasi: tezlik haqida taxmin qilmang, o‘lchang. Virtual chaqiruv dasturning sekin joyi ekanini o‘lchov ko‘rsatmaguncha, loyihani u bilan buzmang.

### 4.4. Konstruktor ichida virtual chaqiruv

Endi bu bobning eng muhim tuzog‘i. Bazaviy sinf konstruktorida obyektni «tanishtirish» uchun virtual funksiyani chaqirish tabiiy fikrdek tuyuladi. Masalan, har bir hujjat yaratilganda o‘z turini jurnalga yozsin.

**3-misol. Bazaviy konstruktordan virtual chaqiruv**

```cpp
#include <iostream>
#include <string>

class Hujjat {
public:
    Hujjat(const std::string& nom) : nom_(nom) {
        std::cout << "Yaratildi: " << nom_ << " (" << tur() << ")\n";
    }
    virtual std::string tur() const { return "oddiy hujjat"; }
    void chiqar() const { std::cout << nom_ << " - " << tur() << "\n"; }

private:
    std::string nom_;
};

class Shartnoma : public Hujjat {
public:
    Shartnoma(const std::string& nom, const std::string& tomon)
        : Hujjat(nom), tomon_(tomon) {}
    std::string tur() const override { return "shartnoma (" + tomon_ + " bilan)"; }

private:
    std::string tomon_;
};

int main() {
    Shartnoma s("SH-17", "Toshkent IT Park");
    s.chiqar();
    return 0;
}
```

Natija:

```text
Yaratildi: SH-17 (oddiy hujjat)
SH-17 - shartnoma (Toshkent IT Park bilan)
```

Konstruktor ichida `Hujjat::tur` ishladi, keyinroq `chiqar()` ichida esa `Shartnoma::tur`. Bir xil obyekt, bir xil chaqiruv, ikki xil natija. Bu kompilyator xatosi emas, tilning qasddan qilingan qoidasi.

Sababini 5-darsning 4-bobidan bilasiz: hosila obyekt bazaviy qismdan boshlab quriladi. `Hujjat` konstruktori ishlayotgan paytda `Shartnoma` qismi hali qurilmagan, `tomon_` satri hali yaratilmagan. Agar shu paytda `Shartnoma::tur` chaqirilganda, u hali mavjud bo‘lmagan `tomon_` ni o‘qigan bo‘lardi — bu ishga tushirilmagan xotirani o‘qish va dastur qulashi yoki chiqindi ma’lumotning chop etilishi bilan tugardi. C++ bundan himoya qiladi: bazaviy konstruktor ishlayotganda obyekt rasman hali faqat `Hujjat` hisoblanadi va uning dinamik turi ham `Hujjat`. Har bir konstruktor tugagach, obyekt bir qadam «hosilaroq» bo‘ladi.

4.2 dagi mexanizm bilan aytsak: bazaviy konstruktor obyektning jadval ko‘rsatkichiga `Hujjat` jadvalini yozadi, hosila konstruktor ishga tushganda uni `Shartnoma` jadvaliga almashtiradi.

Destruktorda xuddi shu narsa teskari tartibda sodir bo‘ladi. Hosila destruktori tugagach, hosila qismi yo‘q qilingan, shuning uchun bazaviy destruktor ichida obyekt yana faqat bazaviy hisoblanadi.

**4-misol. Destruktor ichida virtual chaqiruv**

```cpp
#include <iostream>
#include <string>

class Hujjat {
public:
    virtual ~Hujjat() { std::cout << "Yopildi: " << tur() << "\n"; }
    virtual std::string tur() const { return "oddiy hujjat"; }
};

class Shartnoma : public Hujjat {
public:
    ~Shartnoma() override { std::cout << "Shartnoma qismi yo‘q qilindi\n"; }
    std::string tur() const override { return "shartnoma"; }
};

int main() {
    Shartnoma s;
    std::cout << "Ishlatilmoqda: " << s.tur() << "\n";
    return 0;
}
```

Natija:

```text
Ishlatilmoqda: shartnoma
Shartnoma qismi yo‘q qilindi
Yopildi: oddiy hujjat
```

Bu misolda destruktor ham virtual qilingan — buning sababi 5-bobda. Hozir muhimi: `~Hujjat` ichidagi `tur()` bazaviy versiyani chaqirdi, chunki `Shartnoma` qismi allaqachon yo‘q qilingan edi.

### 4.5. Standart argumentlar statik tanlanadi

Bu kamroq uchraydigan, lekin topish juda qiyin bo‘lgan tuzoq. Virtual funksiyaning standart argumenti bo‘lsa va hosila sinf boshqa standart qiymat bersa nima bo‘ladi?

**5-misol. Virtual funksiya va standart argument**

```cpp
#include <iostream>

class Printer {
public:
    virtual void chopEt(int nusxa = 1) const {
        std::cout << "Printer: " << nusxa << " nusxa\n";
    }
};

class RangliPrinter : public Printer {
public:
    void chopEt(int nusxa = 2) const override {
        std::cout << "RangliPrinter: " << nusxa << " nusxa\n";
    }
};

int main() {
    RangliPrinter r;
    const Printer& p = r;
    r.chopEt();
    p.chopEt();
    return 0;
}
```

Natija:

```text
RangliPrinter: 2 nusxa
RangliPrinter: 1 nusxa
```

`p.chopEt()` da funksiya hosiladan olindi (virtual, ish vaqtida), lekin argument bazaviydan (1). Standart argument chaqiruv joyida kompilyator tomonidan qo‘yiladi, ya’ni u ham statik tur bo‘yicha tanlanadi. Natijada «yarim bazaviy, yarim hosila» chaqiruv hosil bo‘ldi. Amaliy qoida: virtual funksiyaning standart argumentini hosilada o‘zgartirmang. Eng yaxshisi — virtual funksiyalarda standart argument ishlatmang.

### 4.6. Loyihalash qarori: konstruktor faqat quradi

4.4 dan amaliy qoida: konstruktor va destruktor ichidan virtual funksiyani chaqirmang (to‘g‘ridan-to‘g‘ri ham, boshqa funksiya orqali bilvosita ham). Kompilyator bu haqda ogohlantirmaydi, chunki bunday chaqiruv texnik jihatdan to‘g‘ri — u faqat siz kutgan narsani qilmaydi.

Agar 3-misoldagi kabi «yaratilganda hosila turiga bog‘liq ish qilish» rostdan ham kerak bo‘lsa, ikki yo‘l bor.

Birinchisi — kerakli ma’lumotni konstruktor parametri sifatida yuqoriga uzatish. `Hujjat(const std::string& nom, const std::string& tur)`, `Shartnoma` esa `Hujjat(nom, "shartnoma")` ni chaqiradi. 5-darsning bank loyihasida kredit qoidasini xuddi shunday — virtual funksiya emas, konstruktor parametri bilan — bergan edik.

Ikkinchisi — qurish va ishga tushirishni ajratish: obyekt to‘liq qurilgandan keyin alohida funksiya chaqiriladi (masalan, `s.royxatgaOl()`). Bu yo‘lning xavfi ham bor: kimdir uni chaqirishni unutishi mumkin. Shuning uchun birinchi yo‘l odatda afzal.

Umumiy tamoyil shunday: konstruktorning yagona vazifasi — obyektni to‘g‘ri holatda qurish (3-dars). Obyekt hali to‘liq bo‘lmagan paytda uning «aqlli» xatti-harakatiga tayanish xato.

### Bob bo‘yicha xulosa

Ish vaqtidagi bog‘lanish faqat virtual funksiya havola yoki ko‘rsatkich orqali, sinf nomi ko‘rsatilmasdan chaqirilganda sodir bo‘ladi; qolgan barcha chaqiruvlar kompilyatsiyada hal qilinadi. Virtual funksiyali sinfning har bir obyekti o‘z sinfining funksiyalar jadvaliga yashirin ko‘rsatkich saqlaydi va virtual chaqiruv shu ko‘rsatkich va jadval orqali bajariladi. Narxi: obyekt bir ko‘rsatkichga kattalashadi, chaqiruv ikki qadam uzayadi va kompilyator funksiyani joyiga qo‘ya olmaydi; ko‘p hollarda bu sezilmaydi. Konstruktor va destruktor ichida obyektning dinamik turi shu konstruktor yoki destruktor sinfining turi, shuning uchun u yerdan chaqirilgan virtual funksiya hosila versiyasiga bormaydi. Virtual funksiyaning standart argumenti statik tur bo‘yicha olinadi.

### Nazorat savollari

1. 1-misoldagi beshta chaqiruvdan qaysilari ish vaqtida bog‘lanadi? Qolganlari nima uchun kompilyatsiyada hal qilinadi?
2. 2-misolda nima uchun bitta virtual funksiya hajmni 4 dan 16 baytga oshirdi, ikkinchisi esa hech narsa qo‘shmadi?
3. Funksiyalar jadvali nechta: har bir obyekt uchun bittami yoki har bir sinf uchun bittami? Obyektda nima saqlanadi?
4. Virtual chaqiruvning asosiy narxi nimada? Qaysi turdagi dasturlarda bu sezilarli bo‘lishi mumkin?
5. 3-misolda konstruktor ichida nima uchun `Hujjat::tur` chaqirildi? Agar C++ bu yerda `Shartnoma::tur` ni chaqirganda nima bo‘lardi?
6. 5-misolda `p.chopEt()` nima uchun «RangliPrinter: 1 nusxa» deb chiqardi?

### Amaliy topshiriqlar

1. (Oson) 2-misolga virtual funksiyasi yo‘q, lekin virtual funksiyali sinfdan meros olgan `Hosila` sinfini qo‘shing (`Virtualli` dan, bitta qo‘shimcha `int` bilan). Uning hajmini oldindan hisoblang, keyin tekshiring.
2. (Oson) 3-misolni 4.6 dagi birinchi yo‘l bilan tuzating: tur nomi konstruktor parametri orqali uzatilsin va konstruktor ichida to‘g‘ri chiqsin.
3. (O‘rta) Uch darajali zanjir yozing: `A → B → C`, har birining konstruktori va destruktori virtual `kim()` ni chaqirib chop etsin. `C c;` uchun natijani oldindan yozing va tekshiring. Har bir qator nima uchun shunday ekanini 4.4 asosida tushuntiring.
4. (O‘rta) 1-misolga `Shakl` dan meros olgan va `final` deb belgilangan `Kvadrat` ni qo‘shing. `Kvadrat&` orqali `yuza()` chaqiruvi qaysi bog‘lanish turiga kiradi? Javobingizni 3.6 bilan bog‘lang.
5. (Injenerlik) O‘yin dvigatelida 10 million zarracha bor, har birida `float x, y` va `virtual void yangila()`. Zarrachalarning 3 turi bor. Virtual funksiya qo‘shilishi xotiraga qanday ta’sir qiladi (hisoblang)? Polimorfizmsiz muqobil loyiha taklif qiling (masalan, har bir tur uchun alohida massiv) va ikkalasini xotira, tezlik va yangi tur qo‘shish qulayligi bo‘yicha solishtiring.
6. (Injenerlik) Jamoadagi dasturchi `Hujjat` konstruktorida virtual `tekshir()` funksiyasini chaqirmoqchi: har bir hujjat turi yaratilishida o‘z formatini tekshirsin. 4.4 asosida bu nima uchun ishlamasligini tushuntiring va ikki xil to‘g‘ri yechimni taklif qiling. Qaysi biri afzal va nima uchun? Bittasini kodda amalga oshiring.

## 5-bob. Virtual destruktor

### Bobning maqsadi

Turli obyektlarni bazaviy ko‘rsatkich orqali boshqarish odatda ularni `new` bilan yaratishni anglatadi: 6-bobdagi aralash ro‘yxat ham, 7-bobdagi loyiha ham shunday quriladi. `new` bilan yaratilgan obyekt esa qachondir `delete` qilinishi kerak va bu `delete` ko‘pincha bazaviy ko‘rsatkich orqali bajariladi. Bu bobda shunday `delete` paytida nima noto‘g‘ri ketishi mumkinligini, buning nima uchun shunchaki «xotira sizib chiqishi» emas, balki ancha jiddiyroq xato ekanini va uni bitta qator bilan qanday tuzatishni ko‘ramiz.

Bobdan keyin qaysi sinfga virtual destruktor kerakligini aniq ayta olishingiz, uning yo‘qligi qanday oqibatlarga olib kelishini tushuntira olishingiz va kompilyator ogohlantirishini taniy olishingiz kerak.

### 5.1. Kalit xotirada qolib ketdi

Hujjatlar tizimida oddiy hujjat va shifrlangan hujjat bor. Shifrlangan hujjat o‘z kalitini dinamik xotirada saqlaydi. Kiberxavfsizlikda yaxshi odat bor: maxfiy ma’lumot kerak bo‘lmay qolganda xotirani bo‘shatishdan oldin uni nollar bilan ustidan yozish, aks holda kalit bo‘shatilgan xotirada qolib ketadi va keyinroq boshqa ma’lumot bilan birga «oqib chiqishi» mumkin. Destruktor aynan shu ishni qiladi. Ochiq qolgan kalitlarni sanash uchun 4-darsdagi kabi `static` hisoblagich qo‘shamiz.

**1-misol. Bazaviy ko‘rsatkich orqali** **`delete`**

```cpp
#include <iostream>
#include <string>

class Hujjat {
public:
    Hujjat(const std::string& nom) : nom_(nom) {}
    ~Hujjat() { std::cout << "~Hujjat: " << nom_ << "\n"; }   // virtual emas
    virtual void ochish() const { std::cout << "Ochildi: " << nom_ << "\n"; }

private:
    std::string nom_;
};

class ShifrlanganHujjat : public Hujjat {
public:
    ShifrlanganHujjat(const std::string& nom, int kalitUzunligi)
        : Hujjat(nom), n_(kalitUzunligi), kalit_(new char[kalitUzunligi]) {
        for (int i = 0; i < n_; ++i) kalit_[i] = static_cast<char>('A' + i % 26);
        ++ochiqKalitlar;
    }
    ~ShifrlanganHujjat() {
        for (int i = 0; i < n_; ++i) kalit_[i] = 0;   // kalitni o‘chirib tashlash
        delete[] kalit_;
        --ochiqKalitlar;
        std::cout << "~ShifrlanganHujjat: kalit o‘chirildi\n";
    }
    void ochish() const override { std::cout << "Kalit bilan ochildi\n"; }

    static int ochiqKalitlar;

private:
    int n_;
    char* kalit_;
};

int ShifrlanganHujjat::ochiqKalitlar = 0;

int main() {
    Hujjat* h = new ShifrlanganHujjat("maxfiy.pdf", 32);
    h->ochish();
    delete h;
    std::cout << "Xotirada qolgan kalitlar: " << ShifrlanganHujjat::ochiqKalitlar << "\n";
    return 0;
}
```

Natija:

```text
Kalit bilan ochildi
~Hujjat: maxfiy.pdf
Xotirada qolgan kalitlar: 1
```

Kompilyator ogohlantirishi:

```text
main.cpp:41:5: warning: deleting object of polymorphic class type ‘Hujjat’ which has non-virtual destructor might cause undefined behavior [-Wdelete-non-virtual-dtor]
```

`h->ochish()` to‘g‘ri ishladi — bu oldingi boblarda ko‘rgan virtual funksiya. Lekin `delete h` faqat `~Hujjat` ni chaqirdi. `~ShifrlanganHujjat` umuman ishlamadi: kalit nollanmadi, uning xotirasi bo‘shatilmadi va hisoblagich buni tasdiqlaydi — bitta kalit xotirada qoldi.

Ogohlantirishni diqqat bilan o‘qing, unda barcha javob bor: «polimorfik sinf turidagi obyektni o‘chirish, uning destruktori virtual bo‘lmasa, aniqlanmagan xatti-harakatga olib kelishi mumkin». Bu ogohlantirish `-Wall` bilan chiqadi va uni hech qachon e’tiborsiz qoldirmang.

### 5.2. Nima uchun shunday bo‘ldi

`delete h` ikki ishni bajaradi: obyektning destruktorini chaqiradi va keyin uning xotirasini bo‘shatadi. Destruktor ham funksiya va u boshqa funksiyalar kabi tanlanadi. `h` ning statik turi `Hujjat*`, `~Hujjat` esa virtual emas. Demak, kompilyator 4-bobdagi jadvalga ko‘ra uni kompilyatsiya paytida, statik tur bo‘yicha tanlaydi — `~Hujjat`. Bu 1-bobdagi `hisobot` ning aynan o‘sha muammosi, faqat bu safar noto‘g‘ri tanlangan funksiya destruktor.

Natijada xotirada nima bo‘ldi? `new` `ShifrlanganHujjat` uchun butun obyektga joy ajratgan edi (bazaviy qism, kalit uzunligi va kalit ko‘rsatkichi), bundan tashqari kalitning o‘zi uchun alohida 32 bayt. Destruktor faqat bazaviy qismni tozaladi. Kalit uchun ajratilgan 32 bayt endi hech kimga tegishli emas, lekin hech qachon qaytarilmaydi, va unda kalit ochiq holda turibdi.

Nega bu «aniqlanmagan xatti-harakat», shunchaki xotira sizib chiqishi emas? C++ standarti bunday `delete` natijasini umuman belgilamaydi. g++ da biz ko‘rgan natija chiqdi, lekin standart dastur qulashi, xotira boshqaruvchisining buzilishi yoki boshqa har qanday natijaga yo‘l qo‘yadi. Masalan, xotirani bo‘shatish qismi qancha joy qaytarishni ham statik tur bo‘yicha hisoblashi mumkin, haqiqiy obyekt esa kattaroq. Ko‘p bazaviy sinfdan meros olingan holatlarda esa bazaviy ko‘rsatkich obyektning boshini ham ko‘rsatmasligi mumkin. Aniqlanmagan xatti-harakat «bugun ishladi» degani «doim ishlaydi» degani emasligini 1-darsdan beri ko‘rib kelyapmiz.

### 5.3. Yechim: `virtual` destruktor

Tuzatish bitta so‘z: bazaviy sinf destruktorini virtual qilish. Shunda `delete h` destruktorni ham ish vaqtida, obyektning dinamik turi bo‘yicha tanlaydi.

**2-misol. Virtual destruktor bilan**

```cpp
#include <iostream>
#include <string>

class Hujjat {
public:
    Hujjat(const std::string& nom) : nom_(nom) {}
    virtual ~Hujjat() { std::cout << "~Hujjat: " << nom_ << "\n"; }
    virtual void ochish() const { std::cout << "Ochildi: " << nom_ << "\n"; }

private:
    std::string nom_;
};

class ShifrlanganHujjat : public Hujjat {
public:
    ShifrlanganHujjat(const std::string& nom, int kalitUzunligi)
        : Hujjat(nom), n_(kalitUzunligi), kalit_(new char[kalitUzunligi]) {
        for (int i = 0; i < n_; ++i) kalit_[i] = static_cast<char>('A' + i % 26);
        ++ochiqKalitlar;
    }
    ~ShifrlanganHujjat() override {
        for (int i = 0; i < n_; ++i) kalit_[i] = 0;
        delete[] kalit_;
        --ochiqKalitlar;
        std::cout << "~ShifrlanganHujjat: kalit o‘chirildi\n";
    }
    void ochish() const override { std::cout << "Kalit bilan ochildi\n"; }

    static int ochiqKalitlar;

private:
    int n_;
    char* kalit_;
};

int ShifrlanganHujjat::ochiqKalitlar = 0;

int main() {
    Hujjat* h = new ShifrlanganHujjat("maxfiy.pdf", 32);
    h->ochish();
    delete h;
    std::cout << "Xotirada qolgan kalitlar: " << ShifrlanganHujjat::ochiqKalitlar << "\n";
    return 0;
}
```

Natija:

```text
Kalit bilan ochildi
~ShifrlanganHujjat: kalit o‘chirildi
~Hujjat: maxfiy.pdf
Xotirada qolgan kalitlar: 0
```

Endi avval `~ShifrlanganHujjat`, keyin `~Hujjat` ishladi — 5-darsning 4-bobidagi teskari tartib to‘liq saqlandi. Kalit nollandi, xotira qaytarildi, hisoblagich nolga tushdi, ogohlantirish yo‘qoldi.

Ikki kichik eslatma. Birinchidan, hosila destruktoriga `override` yozish mumkin va foydali: agar bazaviy destruktor virtual bo‘lmasa, kompilyator xato beradi. Ikkinchidan, ko‘p hollarda bazaviy destruktorda hech qanday ish yo‘q. Unda uni bo‘sh tana bilan yozish shart emas, standart destruktorni virtual qilib e’lon qilish kifoya:

```cpp
virtual ~Shakl() = default;
```

### 5.4. Virtuallik zanjir bo‘ylab o‘tadi

2-bobdagi qoida destruktorlarga ham tegishli: bazaviy destruktor virtual bo‘lsa, barcha hosila sinflarning destruktorlari, hatto siz yozmagan, kompilyator yaratgan destruktorlar ham, avtomatik virtual. Uch darajali zanjirda tekshiramiz.

**3-misol. Uch darajali zanjirda** **`delete`**

```cpp
#include <iostream>

class Qurilma {
public:
    virtual ~Qurilma() { std::cout << "~Qurilma\n"; }
};

class Kamera : public Qurilma {
public:
    ~Kamera() override { std::cout << "~Kamera\n"; }
};

class IpKamera : public Kamera {
public:
    ~IpKamera() override { std::cout << "~IpKamera (tarmoq ulanishi yopildi)\n"; }
};

int main() {
    Qurilma* q = new IpKamera;
    std::cout << "Qurilma* orqali delete:\n";
    delete q;

    Kamera* k = new IpKamera;
    std::cout << "Kamera* orqali delete:\n";
    delete k;
    return 0;
}
```

Natija:

```text
Qurilma* orqali delete:
~IpKamera (tarmoq ulanishi yopildi)
~Kamera
~Qurilma
Kamera* orqali delete:
~IpKamera (tarmoq ulanishi yopildi)
~Kamera
~Qurilma
```

Qaysi darajadagi ko‘rsatkich orqali o‘chirilmasin, eng pastki hosiladan boshlab barcha destruktorlar tartib bilan ishladi. Virtual destruktorni har bir sinfda qayta yozish shart emas — faqat ierarxiyaning eng tepasida.

### 5.5. Qachon kerak va qachon kerak emas

Virtual destruktor tekin emas: 4-bobda ko‘rganimizdek, u sinfga funksiyalar jadvalini va har bir obyektga yashirin ko‘rsatkichni qo‘shadi (agar sinfda boshqa virtual funksiya bo‘lmasa). Shuning uchun uni hamma joyga qo‘yish ham to‘g‘ri emas.

Muammo faqat bitta holatda paydo bo‘ladi: hosila obyekt bazaviy ko‘rsatkich orqali `delete` qilinganda. Obyekt stekda yaratilgan bo‘lsa, kompilyator uning haqiqiy turini biladi va to‘g‘ri destruktorni chaqiradi, bazaviy destruktor virtual bo‘lmasa ham.

**4-misol. Stekdagi obyekt: virtual destruktorsiz ham to‘g‘ri**

```cpp
#include <iostream>

class Hujjat {
public:
    ~Hujjat() { std::cout << "~Hujjat\n"; }
};

class Shartnoma : public Hujjat {
public:
    ~Shartnoma() { std::cout << "~Shartnoma\n"; }
};

int main() {
    {
        Shartnoma s;
        Hujjat& h = s;      // havola o‘chirishga ta’sir qilmaydi
        (void)h;
    }
    std::cout << "Blokdan chiqildi\n";
    return 0;
}
```

Natija:

```text
~Shartnoma
~Hujjat
Blokdan chiqildi
```

Bu yerda `s` blokdan chiqqanda yo‘q qilinadi va kompilyator uning turi `Shartnoma` ekanini aniq biladi. Havola orqali yo‘q qilish degan narsa yo‘q. (`(void)h;` qatori faqat «ishlatilmagan o‘zgaruvchi» ogohlantirishini o‘chirish uchun.)

Shundan amaliy qoida chiqadi. Sinf polimorfik bazaviy sinf sifatida mo‘ljallangan bo‘lsa — ya’ni unda kamida bitta virtual funksiya bor yoki undan meros olib, obyektlarni bazaviy ko‘rsatkich orqali boshqarish kutilsa — uning destruktori `public` va `virtual` bo‘lishi kerak. Meros uchun mo‘ljallanmagan sinflarga (sonlar, satrlar, 4-darsdagi `Kasr` kabi qiymat sinflari) virtual destruktor kerak emas; ularni `final` qilish ham mumkin (3-bob).

Uchinchi, kamroq uchraydigan variant ham bor: bazaviy sinfning destruktorini `protected` va virtual emas qilib qo‘yish. Shunda bazaviy ko‘rsatkich orqali `delete` yozishga kompilyator umuman ruxsat bermaydi, hosila sinflar esa o‘z destruktorlarida uni bemalol chaqiradi.

**5-misol.** **`protected`** **destruktor bazaviy orqali o‘chirishni taqiqlaydi**

```cpp
class Hujjat {
protected:
    ~Hujjat() = default;
};

class Shartnoma : public Hujjat {};

int main() {
    Hujjat* h = new Shartnoma;
    delete h;
    return 0;
}
```

Natija:

```text
main.cpp:10:12: error: ‘Hujjat::~Hujjat()’ is protected within this context
```

Bu usul bazaviy sinf obyektlarni bazaviy ko‘rsatkich orqali o‘chirish uchun mo‘ljallanmagan holatlarda ishlatiladi. Bu kursda bizga asosan birinchi variant — `public virtual` — kerak bo‘ladi.

### 5.6. Polimorfik sinf va nusxalash

Polimorfik bazaviy sinfda yana bir narsa haqida o‘ylash kerak. 2-bobda `Shakl s = d;` qatori doirani jimgina kesib tashlashini ko‘rdik. Polimorfik ierarxiyada bazaviy sinf obyektini nusxalash deyarli har doim xato: nusxa hosila sinfning ma’lumotlarini ham, qoidalarini ham yo‘qotadi. 3-darsda o‘rgangan `= delete` bu xatoni kompilyatsiya xatosiga aylantiradi.

**6-misol. Polimorfik bazaviy sinfda nusxalashni taqiqlash**

```cpp
#include <string>

class Hujjat {
public:
    Hujjat() = default;
    Hujjat(const Hujjat&) = delete;
    Hujjat& operator=(const Hujjat&) = delete;
    virtual ~Hujjat() = default;
    virtual std::string tur() const { return "hujjat"; }
};

class Shartnoma : public Hujjat {
public:
    std::string tur() const override { return "shartnoma"; }
};

void saqla(Hujjat h) {        // qiymat bo‘yicha — kesish
    (void)h;
}

int main() {
    Shartnoma s;
    saqla(s);
    return 0;
}
```

Natija:

```text
main.cpp:23:10: error: use of deleted function ‘Hujjat::Hujjat(const Hujjat&)’
```

2-bobdagi jim kesish endi kompilyatsiya xatosi. Narxi shundaki, bu sinflarning obyektlarini endi oddiy usulda nusxalab bo‘lmaydi, `Shartnoma` ni ham. Ko‘p polimorfik sinflar uchun bu to‘g‘ri: bank hisobi, ochiq fayl, tarmoq ulanishi nusxalanmasligi kerak (5-darsdagi bank loyihasida ham shunday qilgan edik). Agar polimorfik obyektni nusxalash rostdan ham kerak bo‘lsa, buning maxsus usuli bor (virtual «nusxa yarat» funksiyasi), uni 7-bobdagi topshiriqlardan birida ko‘rasiz.

### 5.7. Loyihalash qarori: polimorfik bazaviy sinfning uch qatori

Bu bobni amaliy ro‘yxatga aylantiramiz. Polimorfik bazaviy sinf yozayotganda uning boshida deyarli har doim shu uch qator bo‘ladi:

```cpp
class Hujjat {
public:
    virtual ~Hujjat() = default;                  // bazaviy orqali delete xavfsiz
    Hujjat(const Hujjat&) = delete;               // kesishdan himoya
    Hujjat& operator=(const Hujjat&) = delete;
    // ... virtual funksiyalar
};
```

Birinchi qator majburiy, qolgan ikkitasi — odatiy tanlov, lekin har safar «bu obyektni nusxalash ma’noga egami?» degan savolni berib qo‘yish kerak. Nusxalash taqiqlangach, kompilyator standart konstruktorni ham yaratmaydi (3-dars), shuning uchun kerak bo‘lsa uni o‘zingiz yozasiz (6-misoldagi `Hujjat() = default;`).

Bu qoidaning sababini yodda saqlang: bazaviy sinf muallifi uning qanday ishlatilishini oldindan bilmaydi. Sizning sinfingizdan kimdir meros olib, obyektni `new` bilan yaratadi va bazaviy ko‘rsatkich orqali o‘chiradi. Virtual destruktor bo‘lmasa, xato sizning sinfingizda emas, ularning kodida namoyon bo‘ladi va uni topish juda qiyin bo‘ladi.

### Bob bo‘yicha xulosa

Hosila obyekt bazaviy ko‘rsatkich orqali `delete` qilinganda destruktor ham boshqa funksiyalar kabi tanlanadi: virtual bo‘lmasa, statik tur bo‘yicha, ya’ni faqat bazaviy destruktor ishlaydi. Bu aniqlanmagan xatti-harakat: hosila qismi tozalanmaydi, resurslar qaytarilmaydi, maxfiy ma’lumot xotirada qolishi mumkin. g++ `-Wall` bu haqda ogohlantiradi. Yechim — bazaviy destruktorni `virtual` qilish (`virtual ~Baza() = default;`); shunda destruktorlar dinamik tur bo‘yicha, eng pastki hosiladan boshlab chaqiriladi va virtuallik butun ierarxiyaga o‘tadi. Virtual destruktor polimorfik bazaviy sinflarga kerak; qiymat sinflariga kerak emas. Bazaviy orqali o‘chirish umuman kutilmasa, destruktorni `protected` qilish mumkin. Polimorfik bazaviy sinfda nusxalashni taqiqlash kesish xatolarini kompilyatsiya bosqichiga ko‘chiradi.

### Nazorat savollari

1. 1-misolda nima uchun `~ShifrlanganHujjat` ishlamadi, holbuki `h->ochish()` to‘g‘ri versiyani chaqirdi?
2. `delete h` qanday ikki ishni bajaradi? Ulardan qaysi biri statik tur bo‘yicha tanlanganda muammo beradi?
3. Nima uchun virtual destruktor yo‘qligi shunchaki «xotira sizib chiqishi» emas, balki aniqlanmagan xatti-harakat deyiladi? Kiberxavfsizlik nuqtai nazaridan 1-misolning xavfi nimada?
4. 3-misolda `Kamera*` orqali o‘chirilganda ham `~IpKamera` nima uchun chaqirildi, holbuki `~Kamera` da `virtual` yozilmagan?
5. 4-misolda bazaviy destruktor virtual bo‘lmasa ham, nima uchun ikkala destruktor ham ishladi?
6. Qanday sinflarga virtual destruktor kerak va qanday sinflarga kerak emas? Har biriga ikkitadan misol keltiring.

### Amaliy topshiriqlar

1. (Oson) 1-misoldagi `delete h;` o‘rniga `delete static_cast&lt;ShifrlanganHujjat*&gt;(h);` yozing (destruktor virtual emas). Natija qanday o‘zgaradi? Nima uchun bu «yechim» amalda yaroqsiz?
2. (Oson) 3-misoldagi `~Qurilma` dan `virtual` ni olib tashlang va hosila destruktorlaridagi `override` ni qoldiring. Kompilyator nima deydi? So‘ng `override` larni ham olib tashlang va natijani kuzating.
3. (O‘rta) `Ulanish` bazaviy sinfi va undan `TcpUlanish` (ichida dinamik bufer), `TlsUlanish` (`TcpUlanish` dan, ichida sertifikat nomi va kalit buferi) sinflarini yozing. Har bir destruktor nima tozalayotganini chop etsin. `Ulanish*` massivini yaratib, barcha obyektlarni o‘chiring va hech bir resurs qolmaganini `static` hisoblagich bilan isbotlang.
4. (O‘rta) 5.7 dagi «uch qator» bilan `Shakl` bazaviy sinfini yozing va 2-bobning 4-misolidagi `qiymatBilan(d)` hamda `Shakl nusxa = d;` qatorlari endi qanday xato berishini ko‘rsating.
5. (Injenerlik) Ochiq kodli kutubxonaning `Logger` sinfida virtual `yoz()` funksiyasi bor, lekin destruktor virtual emas. Kutubxona yangi versiyasida destruktorni virtual qilish taklif qilinmoqda. Bu o‘zgarish mavjud foydalanuvchilarga qanday ta’sir qiladi (obyekt hajmi, ishlash, eski kodning to‘g‘riligi)? Foyda va xavflarni tortib, qaror qabul qiling.
6. (Injenerlik) Jamoada «har bir sinfga, ehtiyot uchun, virtual destruktor qo‘yamiz» degan qoida taklif qilindi. 5.5 va 4-bobdagi narx asosida bu qoidaga baho bering. 4-darsdagi `Kasr` sinfi va 7-bobdagi `Bildirishnoma` sinfi misolida qoidaning to‘g‘ri va noto‘g‘ri tomonlarini ko‘rsating hamda o‘z qoidangizni bir jumla bilan yozing.

## 6-bob. Bazaviy ko‘rsatkichlar massivi va `dynamic_cast`

### Bobning maqsadi

Polimorfizmning asl kuchi bitta obyekt bilan emas, ko‘p turli obyektlar bilan ishlaganda ko‘rinadi. Universitetning oylik to‘lov hisobotida talabalar (stipendiya), o‘qituvchilar (soatbay maosh) va xodimlar (oklad) bor. Ularni bitta ro‘yxatda saqlab, bitta sikl bilan har biriga to‘g‘ri hisoblangan summani chiqarish kerak. Bu bobda shunday ro‘yxatni quramiz, undagi obyektlarga kim egalik qilishi va ularni kim o‘chirishi masalasini hal qilamiz, ro‘yxat kodiga tegmasdan yangi tur qo‘shamiz. So‘ng teskari yo‘nalishni — bazaviy ko‘rsatkichdan hosila turga qaytishni (`dynamic_cast`) — o‘rganamiz va u qachon to‘g‘ri, qachon esa dizayndagi xatoning belgisi ekanini ko‘ramiz.

Bobdan keyin turli hosila obyektlarni bazaviy ko‘rsatkichlar massivida saqlab, ularni xavfsiz o‘chira olishingiz, `dynamic_cast` ni ko‘rsatkich va havola bilan ishlata olishingiz va uning o‘rniga virtual funksiya qo‘shish kerak bo‘lgan holatlarni taniy olishingiz kerak.

### 6.1. Aralash ro‘yxat

2-bobda `Shakl royxat[3]` massiviga doira qo‘yilsa, u kesilishini ko‘rdik. Massiv elementlari bir xil o‘lchamli obyektlar bo‘lishi kerak, hosila obyektlar esa turli o‘lchamli. Yechim — massivda obyektlarning o‘zini emas, ularga ko‘rsatkichlarni saqlash. Barcha ko‘rsatkichlar bir xil o‘lchamli, har biri esa istalgan hosila obyektni ko‘rsata oladi. Obyektlarning o‘zi `new` bilan uyumda (heap) yaratiladi.

**1-misol.** **`Shaxs*`** **massivi va oylik to‘lov hisoboti**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    Shaxs(const std::string& ism) : ism_(ism) {}
    virtual ~Shaxs() = default;
    std::string ism() const { return ism_; }
    virtual std::string lavozim() const { return "shaxs"; }
    virtual long long oylikTolov() const { return 0; }

private:
    std::string ism_;
};

class Talaba : public Shaxs {
public:
    Talaba(const std::string& ism, long long stipendiya) : Shaxs(ism), stipendiya_(stipendiya) {}
    std::string lavozim() const override { return "talaba"; }
    long long oylikTolov() const override { return stipendiya_; }

private:
    long long stipendiya_;
};

class Oqituvchi : public Shaxs {
public:
    Oqituvchi(const std::string& ism, int soat, long long stavka)
        : Shaxs(ism), soat_(soat), stavka_(stavka) {}
    std::string lavozim() const override { return "o‘qituvchi"; }
    long long oylikTolov() const override { return soat_ * stavka_; }

private:
    int soat_;
    long long stavka_;
};

class Xodim : public Shaxs {
public:
    Xodim(const std::string& ism, long long oklad) : Shaxs(ism), oklad_(oklad) {}
    std::string lavozim() const override { return "xodim"; }
    long long oylikTolov() const override { return oklad_; }

private:
    long long oklad_;
};

int main() {
    const int n = 4;
    Shaxs* royxat[n] = {
        new Talaba("Madina Karimova", 900000),
        new Oqituvchi("Rustam Aliyev", 72, 85000),
        new Xodim("Dilnoza Saidova", 4500000),
        new Talaba("Jasur Toshmatov", 650000),
    };

    long long jami = 0;
    for (int i = 0; i < n; ++i) {
        std::cout << royxat[i]->ism() << " (" << royxat[i]->lavozim() << "): "
                  << royxat[i]->oylikTolov() << " so‘m\n";
        jami += royxat[i]->oylikTolov();
    }
    std::cout << "Jami: " << jami << " so‘m\n";

    for (int i = 0; i < n; ++i) delete royxat[i];
    return 0;
}
```

Natija:

```text
Madina Karimova (talaba): 900000 so‘m
Rustam Aliyev (o‘qituvchi): 6120000 so‘m
Dilnoza Saidova (xodim): 4500000 so‘m
Jasur Toshmatov (talaba): 650000 so‘m
Jami: 12170000 so‘m
```

Siklning tanasi turlardan butunlay bexabar: unda na `if`, na `switch` bor. Har bir element o‘z to‘lovini o‘zi hisobladi. 1-bobdagi «so‘ramang, buyuring» shu yerda to‘liq ishladi.

Oxirgi sikl ham muhim: har bir obyekt `Shaxs*` orqali o‘chirildi va bu xavfsiz, chunki `~Shaxs` virtual (5-bob). Destruktor virtual bo‘lmaganda, bu sikl 5-bobning 1-misolidagi xatoni to‘rt marta takrorlagan bo‘lardi.

### 6.2. Obyektlarga kim egalik qiladi

1-misolda `delete` ni `main` ning oxirida qo‘lda yozdik. Haqiqiy dasturda bu xavfli: kimdir oxirgi siklni unutadi, kimdir ro‘yxatdan elementni olib tashlaganda uni o‘chirmaydi, kimdir esa bir obyektni ikki marta o‘chiradi. Har bir `new` uchun aniq bitta egasi bo‘lishi va aynan o‘sha ega uni o‘chirishi kerak. 3-darsdagi RAII tamoyili aynan shuni talab qiladi: resursni obyekt boshqarsin, destruktor uni qaytarsin.

Ro‘yxatni sinfga aylantiramiz. `Royxat` unga berilgan har bir ko‘rsatkichning egasiga aylanadi va destruktorida ularning hammasini o‘chiradi. Ro‘yxatni nusxalash taqiqlanadi, aks holda ikki ro‘yxat bir xil obyektlarni ikki marta o‘chirgan bo‘lardi (3-darsdagi ikki marta o‘chirish xatosi). Hozircha sig‘imi qat’iy belgilangan massiv ishlatamiz; o‘zgaruvchan o‘lchamli konteynerlar (`std::vector`) 10-darsda.

**2-misol. Egalik qiluvchi** **`Royxat`** **sinfi**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    Shaxs(const std::string& ism) : ism_(ism) { ++tirik_; }
    virtual ~Shaxs() { --tirik_; }
    Shaxs(const Shaxs&) = delete;
    Shaxs& operator=(const Shaxs&) = delete;

    std::string ism() const { return ism_; }
    virtual std::string lavozim() const { return "shaxs"; }
    virtual long long oylikTolov() const { return 0; }
    static int tirik() { return tirik_; }

private:
    std::string ism_;
    static int tirik_;
};

int Shaxs::tirik_ = 0;

class Talaba : public Shaxs {
public:
    Talaba(const std::string& ism, long long stipendiya) : Shaxs(ism), stipendiya_(stipendiya) {}
    std::string lavozim() const override { return "talaba"; }
    long long oylikTolov() const override { return stipendiya_; }

private:
    long long stipendiya_;
};

class Xodim : public Shaxs {
public:
    Xodim(const std::string& ism, long long oklad) : Shaxs(ism), oklad_(oklad) {}
    std::string lavozim() const override { return "xodim"; }
    long long oylikTolov() const override { return oklad_; }

private:
    long long oklad_;
};

class Royxat {
public:
    static const int SIGIM = 10;

    Royxat() : soni_(0) {}
    ~Royxat() {
        for (int i = 0; i < soni_; ++i) delete elementlar_[i];
        std::cout << "Royxat: " << soni_ << " ta obyekt o‘chirildi\n";
    }
    Royxat(const Royxat&) = delete;
    Royxat& operator=(const Royxat&) = delete;

    // Ro‘yxat obyektga egalik qiladi. Joy bo‘lmasa, uni o‘zi o‘chiradi.
    bool qosh(Shaxs* s) {
        if (soni_ == SIGIM) {
            delete s;
            return false;
        }
        elementlar_[soni_++] = s;
        return true;
    }

    void hisobot() const {
        long long jami = 0;
        for (int i = 0; i < soni_; ++i) {
            std::cout << "  " << elementlar_[i]->ism() << " (" << elementlar_[i]->lavozim()
                      << "): " << elementlar_[i]->oylikTolov() << "\n";
            jami += elementlar_[i]->oylikTolov();
        }
        std::cout << "  Jami: " << jami << " so‘m\n";
    }

private:
    Shaxs* elementlar_[SIGIM];
    int soni_;
};

int main() {
    {
        Royxat r;
        r.qosh(new Talaba("Madina Karimova", 900000));
        r.qosh(new Xodim("Dilnoza Saidova", 4500000));
        std::cout << "Tirik obyektlar: " << Shaxs::tirik() << "\n";
        r.hisobot();
    }
    std::cout << "Blokdan keyin tirik obyektlar: " << Shaxs::tirik() << "\n";
    return 0;
}
```

Natija:

```text
Tirik obyektlar: 2
  Madina Karimova (talaba): 900000
  Dilnoza Saidova (xodim): 4500000
  Jami: 5400000 so‘m
Royxat: 2 ta obyekt o‘chirildi
Blokdan keyin tirik obyektlar: 0
```

`main` da birorta ham `delete` yo‘q, lekin blokdan chiqqanda barcha obyektlar o‘chirildi va hisoblagich nolga tushdi. `qosh` ning shartnomasi izohda yozilgan: ko‘rsatkichni bergan kod endi uni o‘chirmasligi kerak, joy bo‘lmasa ham. Bu muhim: aks holda «qo‘shilmadi, endi kim o‘chiradi?» degan savol chaqiruvchiga qolardi va u ko‘pincha unutilardi.

C++ standart kutubxonasida egalikni avtomatik boshqaradigan maxsus «aqlli ko‘rsatkichlar» bor (`std::unique_ptr`). Ular aynan shu bobdagi g‘oyani — har bir obyektning bitta egasi bor va ega uni o‘chiradi — tayyor shaklda beradi. Bu kursda ular o‘tilmaydi, lekin real loyihalarda qo‘lda yozilgan `delete` o‘rniga odatda ular ishlatiladi. Ichida nima bo‘layotganini tushunish uchun esa bir marta o‘zingiz yozib ko‘rishingiz kerak.

### 6.3. Yangi tur qo‘shamiz

Universitetda magistratura ochildi. Magistrant talaba, lekin stipendiyasiga ilmiy grant qo‘shiladi. 2-misolga nimani qo‘shish kerak?

**3-misol.** **`Royxat`** **ga tegmasdan** **`Magistrant`** **qo‘shish**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    Shaxs(const std::string& ism) : ism_(ism) {}
    virtual ~Shaxs() = default;
    Shaxs(const Shaxs&) = delete;
    Shaxs& operator=(const Shaxs&) = delete;

    std::string ism() const { return ism_; }
    virtual std::string lavozim() const { return "shaxs"; }
    virtual long long oylikTolov() const { return 0; }

private:
    std::string ism_;
};

class Talaba : public Shaxs {
public:
    Talaba(const std::string& ism, long long stipendiya) : Shaxs(ism), stipendiya_(stipendiya) {}
    std::string lavozim() const override { return "talaba"; }
    long long oylikTolov() const override { return stipendiya_; }

private:
    long long stipendiya_;
};

// ===== YANGI: faqat shu sinf qo‘shildi =====
class Magistrant : public Talaba {
public:
    Magistrant(const std::string& ism, long long stipendiya, long long grant)
        : Talaba(ism, stipendiya), grant_(grant) {}
    std::string lavozim() const override { return "magistrant"; }
    long long oylikTolov() const override { return Talaba::oylikTolov() + grant_; }

private:
    long long grant_;
};
// ===========================================

class Royxat {
public:
    static const int SIGIM = 10;
    Royxat() : soni_(0) {}
    ~Royxat() { for (int i = 0; i < soni_; ++i) delete elementlar_[i]; }
    Royxat(const Royxat&) = delete;
    Royxat& operator=(const Royxat&) = delete;

    bool qosh(Shaxs* s) {
        if (soni_ == SIGIM) { delete s; return false; }
        elementlar_[soni_++] = s;
        return true;
    }

    void hisobot() const {
        long long jami = 0;
        for (int i = 0; i < soni_; ++i) {
            std::cout << "  " << elementlar_[i]->ism() << " (" << elementlar_[i]->lavozim()
                      << "): " << elementlar_[i]->oylikTolov() << "\n";
            jami += elementlar_[i]->oylikTolov();
        }
        std::cout << "  Jami: " << jami << " so‘m\n";
    }

private:
    Shaxs* elementlar_[SIGIM];
    int soni_;
};

int main() {
    Royxat r;
    r.qosh(new Talaba("Madina Karimova", 900000));
    r.qosh(new Magistrant("Jasur Toshmatov", 1200000, 2000000));
    r.hisobot();
    return 0;
}
```

Natija:

```text
  Madina Karimova (talaba): 900000
  Jasur Toshmatov (magistrant): 3200000
  Jami: 4100000 so‘m
```

Yangi sinf qo‘shildi va `main` da ishlatildi. `Shaxs`, `Talaba` va `Royxat` da birorta belgi o‘zgarmadi. Agar `Royxat` boshqa jamoaning kutubxonasida, kompilyatsiya qilingan holda bo‘lganida ham, magistrant uning hisobotida to‘g‘ri ko‘rinardi. 1-bobdagi `switch` yechimida bu mumkin emas edi: `enum` ga yangi qiymat va har bir `switch` ga yangi `case` kerak bo‘lardi.

Bu xususiyatning nomi bor: ochiq/yopiqlik tamoyili (Open/Closed Principle). Uni Bertrand Meyer 1988-yilda «Object-Oriented Software Construction» kitobida shunday ta’riflagan: dastur qismi kengaytirish uchun ochiq, o‘zgartirish uchun yopiq bo‘lishi kerak. Robert Martin 1990-yillarda tamoyilni aynan polimorfizm bilan bog‘lab qayta tushuntirgan va keyinchalik u SOLID deb ataladigan besh tamoyil qatoriga kirgan. Ta’rifni so‘zma-so‘z tushunmaslik kerak: «eski kodga hech qachon qo‘l tegizma» degani emas, xatolarni tuzatish va qayta tuzish (refactoring) doim bo‘ladi. Ma’nosi shunda: yangi turdagi talab paydo bo‘lganda, uni mavjud, sinovdan o‘tgan kodni o‘zgartirmasdan, yangi kod qo‘shish orqali bajarish mumkin bo‘lsin.

### 6.4. Teskari yo‘nalish: bazaviydan hosilaga

Endi boshqa vazifa. Rektor buyrug‘i: barcha talabalarning stipendiyasi 10 foizga oshirilsin. `stipendiyaniOshir` funksiyasi faqat `Talaba` da bor va bu to‘g‘ri: xodimning stipendiyasi yo‘q. Lekin ro‘yxatda bizda faqat `Shaxs*` lar. Qaysi biri talaba ekanini qanday bilamiz?

5-darsning 1-bobida bazaviydan hosilaga o‘tish (downcasting) avtomatik emasligini ko‘rgan edik, chunki bazaviy ko‘rsatkich ortida hosila obyekt bo‘lmasligi mumkin. 1-bobda esa `static_cast` ni ko‘rdik: u o‘girishni bajaradi, lekin tekshirmaydi. Bizga tekshiradigan o‘girish kerak: «agar bu obyekt haqiqatan talaba bo‘lsa, menga `Talaba*` ber, bo‘lmasa, buni ayt». Bu `dynamic_cast`.

`dynamic_cast&lt;Talaba*&gt;(p)` dastur ishlab turganda `p` ko‘rsatgan obyektning dinamik turini tekshiradi. Agar obyekt `Talaba` yoki undan meros olgan biror sinf bo‘lsa, unga to‘g‘ri ko‘rsatkich qaytaradi. Aks holda `nullptr` qaytaradi.

**4-misol.** **`dynamic_cast`** **ko‘rsatkich bilan**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    Shaxs(const std::string& ism) : ism_(ism) {}
    virtual ~Shaxs() = default;
    std::string ism() const { return ism_; }
    virtual long long oylikTolov() const { return 0; }

private:
    std::string ism_;
};

class Talaba : public Shaxs {
public:
    Talaba(const std::string& ism, long long stipendiya) : Shaxs(ism), stipendiya_(stipendiya) {}
    long long oylikTolov() const override { return stipendiya_; }
    void stipendiyaniOshir(int foiz) { stipendiya_ += stipendiya_ * foiz / 100; }

private:
    long long stipendiya_;
};

class Magistrant : public Talaba {
public:
    Magistrant(const std::string& ism, long long stipendiya, long long grant)
        : Talaba(ism, stipendiya), grant_(grant) {}
    long long oylikTolov() const override { return Talaba::oylikTolov() + grant_; }

private:
    long long grant_;
};

class Xodim : public Shaxs {
public:
    Xodim(const std::string& ism, long long oklad) : Shaxs(ism), oklad_(oklad) {}
    long long oylikTolov() const override { return oklad_; }

private:
    long long oklad_;
};

int main() {
    const int n = 3;
    Shaxs* royxat[n] = {
        new Talaba("Madina", 900000),
        new Xodim("Dilnoza", 4500000),
        new Magistrant("Jasur", 1200000, 2000000),
    };

    for (int i = 0; i < n; ++i) {
        Talaba* t = dynamic_cast<Talaba*>(royxat[i]);
        if (t != nullptr) {
            t->stipendiyaniOshir(10);
            std::cout << royxat[i]->ism() << ": stipendiya oshirildi\n";
        } else {
            std::cout << royxat[i]->ism() << ": talaba emas, o‘tkazib yuborildi\n";
        }
    }

    for (int i = 0; i < n; ++i) {
        std::cout << royxat[i]->ism() << " -> " << royxat[i]->oylikTolov() << "\n";
        delete royxat[i];
    }
    return 0;
}
```

Natija:

```text
Madina: stipendiya oshirildi
Dilnoza: talaba emas, o‘tkazib yuborildi
Jasur: stipendiya oshirildi
Madina -> 990000
Dilnoza -> 4500000
Jasur -> 3320000
```

Ikki narsaga e’tibor bering. Birinchidan, `dynamic_cast` xodim uchun `nullptr` qaytardi va biz uni tekshirdik. `dynamic_cast` natijasini tekshirmasdan ishlatish — talabalarning eng ko‘p qiladigan xatosi: `nullptr` orqali funksiya chaqirish dasturni qulatadi. Ikkinchidan, magistrant ham «talaba» deb tanildi. `dynamic_cast` «obyekt aynan `Talaba` mi?» deb emas, «obyekt `Talaba` sifatida ishlatilishi mumkinmi?» deb so‘raydi, ya’ni «is-a» munosabatini tekshiradi. Magistrantning stipendiyasi oshdi, granti o‘zgarmadi: 1 320 000 + 2 000 000.

### 6.5. `dynamic_cast` havola bilan

`dynamic_cast` havolalar bilan ham ishlaydi: `dynamic_cast&lt;Talaba&&gt;(s)`. Lekin «bo‘sh havola» degan narsa yo‘q, shuning uchun muvaffaqiyatsizlikni `nullptr` bilan bildirib bo‘lmaydi. Buning o‘rniga `dynamic_cast` istisno (exception) otadi — 3-darsda konstruktorda `throw` bilan ko‘rgan mexanizm. Istisno turi `std::bad_cast` (`&lt;typeinfo&gt;` sarlavhasida). Uni ushlash uchun `try`/`catch` bloki kerak. Istisnolar bilan ishlash bu kursda chuqur o‘rganilmaydi, shuning uchun eng sodda shaklini ko‘rsatamiz: `try` ichidagi kod istisno otsa, bajarilish to‘g‘ridan-to‘g‘ri mos `catch` blokiga o‘tadi.

**5-misol.** **`dynamic_cast`** **havola bilan va** **`std::bad_cast`**

```cpp
#include <iostream>
#include <string>
#include <typeinfo>

class Shaxs {
public:
    Shaxs(const std::string& ism) : ism_(ism) {}
    virtual ~Shaxs() = default;
    std::string ism() const { return ism_; }

private:
    std::string ism_;
};

class Talaba : public Shaxs {
public:
    Talaba(const std::string& ism, int kurs) : Shaxs(ism), kurs_(kurs) {}
    int kurs() const { return kurs_; }

private:
    int kurs_;
};

class Xodim : public Shaxs {
public:
    Xodim(const std::string& ism) : Shaxs(ism) {}
};

void kursniChiqar(const Shaxs& s) {
    try {
        const Talaba& t = dynamic_cast<const Talaba&>(s);
        std::cout << s.ism() << ": " << t.kurs() << "-kurs\n";
    } catch (const std::bad_cast&) {
        std::cout << s.ism() << ": talaba emas\n";
    }
}

int main() {
    Talaba t("Madina", 2);
    Xodim x("Dilnoza");
    kursniChiqar(t);
    kursniChiqar(x);
    return 0;
}
```

Natija:

```text
Madina: 2-kurs
Dilnoza: talaba emas
```

Qaysi shaklni tanlash kerak? Agar obyekt kutilgan turda bo‘lmasligi oddiy, kutilgan holat bo‘lsa (4-misoldagidek, ro‘yxatda har xil odamlar bor), ko‘rsatkich shakli va `nullptr` tekshiruvi ishlatiladi. Agar obyekt albatta shu turda bo‘lishi kerak va boshqa tur dasturdagi xatoni bildirsa, havola shakli ishlatiladi: xato jim qolib ketmaydi.

### 6.6. `static_cast` va `dynamic_cast`

1-bobning 3-misolida `static_cast` bilan bazaviydan hosilaga o‘tgan edik. Ikkalasining farqini bitta misolda ko‘ramiz.

**6-misol. Noto‘g‘ri turga o‘girish**

```cpp
#include <iostream>
#include <string>

class Shaxs {
public:
    virtual ~Shaxs() = default;
};

class Talaba : public Shaxs {
public:
    int kurs = 2;
};

class Xodim : public Shaxs {
public:
    std::string lavozim = "kotib";
};

int main() {
    Shaxs* p = new Xodim;

    Talaba* d = dynamic_cast<Talaba*>(p);
    Talaba* s = static_cast<Talaba*>(p);

    std::cout << "dynamic_cast: " << (d == nullptr ? "nullptr" : "ko‘rsatkich") << "\n";
    std::cout << "static_cast:  " << (s == nullptr ? "nullptr" : "ko‘rsatkich") << "\n";

    delete p;
    return 0;
}
```

Natija:

```text
dynamic_cast: nullptr
static_cast:  ko‘rsatkich
```

`dynamic_cast` obyekt talaba emasligini aniqladi va `nullptr` qaytardi. `static_cast` esa hech narsani tekshirmadi va xodim obyektini ko‘rsatadigan «talaba ko‘rsatkichi» qaytardi. Agar endi `s->kurs` ni o‘qisak, dastur xodimning satr maydoniga tegishli baytlarni son deb o‘qiydi — bu aniqlanmagan xatti-harakat va biz uni ataylab chop etmadik. Bunday xato kompilyatsiya ham, ishga tushish ham bo‘ladi, natijasi esa tasodifiy.

Demak, `static_cast` bilan bazaviydan hosilaga faqat obyektning turi boshqa yo‘l bilan aniq ma’lum bo‘lganda o‘tish mumkin (1-bobdagi tur maydoni kabi). Aks holda `dynamic_cast`.

`dynamic_cast` qanday qilib tekshiradi? 4-bobdagi yashirin ko‘rsatkich orqali: obyektning funksiyalar jadvali bilan birga uning sinfi haqidagi ma’lumot ham saqlanadi va `dynamic_cast` shu ma’lumotdan foydalanib, obyektning sinfi so‘ralgan sinfga meros zanjiri bo‘yicha mos kelishini tekshiradi. Bundan ikki xulosa chiqadi. Birinchidan, `dynamic_cast` faqat polimorfik sinflar (kamida bitta virtual funksiyasi bor) bilan ishlaydi, chunki boshqa sinflar obyektida bu ma’lumot yo‘q. Ikkinchidan, u virtual chaqiruvdan qimmatroq, chunki ierarxiyani bo‘ylab qidirishi mumkin.

**7-misol. Polimorfik bo‘lmagan sinfda** **`dynamic_cast`**

```cpp
class Shaxs {};
class Talaba : public Shaxs {};

int main() {
    Shaxs* p = new Talaba;
    Talaba* t = dynamic_cast<Talaba*>(p);
    delete t;
    return 0;
}
```

Natija:

```text
main.cpp:6:17: error: cannot ‘dynamic_cast’ ‘p’ (of type ‘class Shaxs*’) to type ‘class Talaba*’ (source type is not polymorphic)
```

Kompilyator «manba turi polimorfik emas» deydi. Shu sababli 5-bobdagi virtual destruktor bu yerda ham yordam beradi: u sinfni polimorfik qiladi.

### 6.7. Loyihalash qarori: `dynamic_cast` zanjiri — ogohlantiruvchi belgi

`dynamic_cast` ni o‘rgangan talaba ko‘pincha uni hamma joyda ishlatishni boshlaydi. Masalan, 1-misoldagi to‘lov hisobotini shunday yozadi:

```cpp
long long tolov(const Shaxs* s) {
    if (auto t = dynamic_cast<const Talaba*>(s)) return t->stipendiya();
    if (auto o = dynamic_cast<const Oqituvchi*>(s)) return o->soat() * o->stavka();
    if (auto x = dynamic_cast<const Xodim*>(s)) return x->oklad();
    return 0;
}
```

(`auto` bu yerda o‘zgaruvchi turini kompilyator o‘ng tomondan aniqlashini bildiradi; `if` ichida e’lon qilingan o‘zgaruvchi `nullptr` bo‘lmasa, shart rost.)

Bu kodni 1-bobning 3-misoli bilan solishtiring. Bu o‘sha `switch`, faqat chiroyliroq kiyimda. Uning barcha kamchiliklari qaytdi: yangi tur qo‘shilsa, bu funksiya o‘zgaradi; bitta tur unutilsa, kompilyator ogohlantirmaydi va to‘lov jimgina nol chiqadi; tur haqidagi bilim yana bitta funksiyada to‘plandi. Bundan tashqari, `dynamic_cast` zanjiri virtual chaqiruvdan ancha sekinroq. Bunday kod ko‘rganda o‘zingizga savol bering: «bu amal barcha turlarga tegishlimi?» Agar ha — u bazaviy sinfda virtual funksiya bo‘lishi kerak (`oylikTolov()`).

`dynamic_cast` qachon to‘g‘ri tanlov? Amal haqiqatan faqat ba’zi turlarga tegishli bo‘lganda va bazaviy sinfga qo‘shilsa, boshqa turlar uchun ma’nosiz bo‘lganda. 4-misoldagi stipendiyani oshirish aynan shunday: «xodimning stipendiyasini oshir» degan buyruqning ma’nosi yo‘q va `Shaxs` ga `stipendiyaniOshir` qo‘shish 5-darsning 1.7-bo‘limidagi xatoni takrorlagan bo‘lardi. Ammo bunda ham `dynamic_cast` kod bo‘ylab sochilib ketmasligi, bir-ikki joyda to‘planishi kerak.

Qisqa qoida: `dynamic_cast` — favqulodda chiqish eshigi, asosiy kirish emas. Agar u har bir sikl ichida uchrasa, virtual funksiyalar kamligining belgisi.

### Bob bo‘yicha xulosa

Turli hosila obyektlarni bitta massivda saqlash uchun massivda bazaviy ko‘rsatkichlar saqlanadi, obyektlar esa `new` bilan yaratiladi; ular bilan ishlaydigan sikl virtual funksiyalar tufayli turlardan bexabar bo‘ladi. Bunday obyektlarning aniq bitta egasi bo‘lishi va u ularni o‘chirishi kerak; egalik qiluvchi sinf destruktorida obyektlarni o‘chiradi va nusxalashni taqiqlaydi, bazaviy destruktor esa virtual bo‘lishi shart. Yangi hosila tur ro‘yxat kodini o‘zgartirmasdan qo‘shiladi — bu ochiq/yopiqlik tamoyili. Bazaviydan hosilaga tekshirib o‘tish uchun `dynamic_cast` ishlatiladi: ko‘rsatkich bilan muvaffaqiyatsizlikda `nullptr`, havola bilan esa `std::bad_cast` istisnosi; u «is-a» munosabatini tekshiradi va faqat polimorfik sinflar bilan ishlaydi. `static_cast` tekshirmaydi va noto‘g‘ri turda aniqlanmagan xatti-harakatga olib keladi. `dynamic_cast` zanjiri ko‘pincha virtual funksiya yetishmasligining belgisi.

### Nazorat savollari

1. Nima uchun turli shakllarni `Shakl` massivida emas, `Shakl*` massivida saqlash kerak?
2. 2-misolda `Royxat` nima uchun nusxalashni taqiqlaydi? Taqiqlanmaganda `Royxat r2 = r;` qatoridan keyin nima bo‘lardi?
3. `qosh` funksiyasi joy bo‘lmaganda nima uchun berilgan obyektni o‘zi o‘chiradi?
4. Ochiq/yopiqlik tamoyilini o‘z so‘zlaringiz bilan tushuntiring. 3-misolda u qanday namoyon bo‘ldi?
5. 4-misolda magistrant uchun `dynamic_cast&lt;Talaba*&gt;` nima uchun muvaffaqiyatli bo‘ldi? `dynamic_cast` ko‘rsatkich va havola bilan muvaffaqiyatsiz bo‘lganda nima qiladi?
6. 6.7 dagi `tolov` funksiyasining kamchiliklarini sanang. `dynamic_cast` qanday holatda to‘g‘ri tanlov?

### Amaliy topshiriqlar

1. (Oson) 1-misolga `Oqituvchi` dan meros olgan `Professor` sinfini qo‘shing (soatbay maoshga qo‘shimcha ilmiy ustama). Hisobot siklini o‘zgartirmasdan uni ro‘yxatga qo‘shing.
2. (Oson) 4-misolni shunday o‘zgartiringki, stipendiya faqat magistrantlarga oshirilsin. Qaysi qatorni o‘zgartirdingiz? Natijada Madinaning to‘lovi qanday?
3. (O‘rta) 2-misoldagi `Royxat` ga `bool ochir(const std::string& ism)` funksiyasini qo‘shing: ism bo‘yicha topib, obyektni o‘chirsin va massivdagi teshikni yopsin. Hisoblagich bilan hech qanday obyekt «yo‘qolmagani» va ikki marta o‘chirilmaganini tekshiring.
4. (O‘rta) `Royxat` ga `int talabalarSoni() const` funksiyasini ikki xil yo‘l bilan yozing: (a) `dynamic_cast` bilan; (b) `Shaxs` ga virtual `bool talabami() const` qo‘shib. Ikkala yechimni 6.7 nuqtai nazaridan solishtiring.
5. (Injenerlik) 6.7 dagi `tolov` funksiyasini kod bazangizda topdingiz va unga yana uchta tur qo‘shilishi kutilmoqda. Kodni qanday qayta tuzasiz (refactoring)? Qadamlarni yozing: nima qaysi sinfga ko‘chadi, qaysi funksiyalar yo‘qoladi, qayta tuzishdan keyin dastur avvalgidek ishlashini qanday tekshirasiz?
6. (Injenerlik) Universitet tizimida ba’zi xodimlar bir vaqtning o‘zida dars ham beradi (o‘rindoshlik). Bu holatni modellashtirishning kamida ikki yo‘lini taklif qiling (masalan, ko‘p sinfdan meros, kompozitsiya — «xodimda o‘qituvchilik yuklamasi bor»). Har bir yo‘lda oylik to‘lov qanday hisoblanadi va `dynamic_cast` kerak bo‘ladimi? Bittasini tanlab, asoslang.

## 7-bob. Kompleks loyiha: bildirishnomalar tizimi

### Bobning maqsadi

Universitetning axborot tizimi talabalar va xodimlarga xabar yuboradi: tasdiqlash kodlari SMS orqali, imtihon jadvallari email orqali, dars o‘zgarishlari Telegram orqali. Har bir kanalning o‘z qoidalari bor: SMS pullik va uzun matnni bo‘laklarga bo‘ladi, email ilova hajmini cheklaydi, Telegram esa foydalanuvchi botni ishga tushirgan bo‘lsagina yuboradi. Xabarlarni yig‘ib, oylik byudjet doirasida yuboradigan navbat esa bu kanallarning birortasini ham bilmasligi kerak, chunki ertaga yangi kanal qo‘shiladi. Bu bobda shu darsning barcha vositalari — virtual funksiyalar, `override` va `final`, virtual destruktor, bazaviy ko‘rsatkichlar massivi va egalik — bitta loyihada ishlaydi. Bob oxirida loyihada javobsiz qolgan bitta savolni topamiz: u keyingi darsga ko‘prik bo‘ladi.

Loyihani o‘qiyotganda har bir sinf va funksiya uchun o‘zingizga ikki savol bering: bu qaror shu darsning qaysi bobiga tayanadi va uning muqobili nima edi?

### 7.1. Vazifa

1. Har bir bildirishnomaning qabul qiluvchisi va matni bor. Matni bo‘sh bildirishnoma hech qaysi kanal orqali yuborilmaydi.
2. SMS: qabul qiluvchi `+998XXXXXXXXX` ko‘rinishidagi telefon raqami. Matn 160 belgilik bo‘laklarga bo‘linadi, har bir bo‘lak 50 so‘m.
3. Email: manzilda `@` bo‘lishi, mavzu bo‘sh bo‘lmasligi, ilova 10 MB dan oshmasligi kerak. Bepul.
4. Telegram: foydalanuvchi botni ishga tushirgan bo‘lishi kerak (chat raqami musbat). Bepul. Telegram kanali boshqa kanallar uchun asos bo‘lmaydi.
5. Navbat bildirishnomalarni yig‘adi va bitta buyruq bilan hammasini yuboradi. Har bir rad etilgan bildirishnoma sababi bilan ko‘rsatiladi. Oylik byudjetdan oshadigan xabar yuborilmaydi. Oxirida yuborilgan, rad etilganlar soni va sarflangan summa chiqadi.
6. Navbat kodi kanallarni bilmaydi: yangi kanal qo‘shilganda `Navbat` o‘zgarmaydi.
7. Bildirishnomalarni navbat boshqaradi va o‘chiradi. Navbat yopilganda xotirada birorta bildirishnoma qolmasligi kerak, buni dastur o‘zi ko‘rsatsin.
8. Bildirishnoma va navbatni nusxalab bo‘lmaydi: bitta xabar ikki marta yuborilmasligi kerak.

### 7.2. Loyiha va qarorlar

Ierarxiya:

```text
                          Bildirishnoma
          ↗              ↗             ↖                ↖
SmsBildirishnoma  EmailBildirishnoma  TelegramBildirishnoma  PushBildirishnoma
                                          (final)               (final)

Navbat ──(egalik qiladi)──► Bildirishnoma* elementlar_[20]
```

Har bir qaror va u qaysi bobga tayanishi:

| Qaror                                                                      | Sabab                                                                                           | Bob                  |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | -------------------- |
| Qabul qiluvchi, matn, bo‘sh matn tekshiruvi — `Bildirishnoma` da           | Barcha kanallar uchun bir xil                                                                   | 5-dars, 1.7          |
| `kanal()`, `narx()` — `public virtual`                                     | Har bir kanal o‘zicha javob beradi, navbat esa faqat so‘raydi                                   | 2-bob                |
| `yubor()` — virtual emas, ichida `protected virtual tekshir()` va `uzat()` | Yuborish tartibi va umumiy tekshiruvni hosila chetlab o‘ta olmaydi, faqat o‘z qadamini qo‘shadi | 2-bob, 2.7           |
| Hosilalarda hamma joyda `override`                                         | Imzodagi xato kompilyatsiyada ushlanadi                                                         | 3-bob, 3.7           |
| `TelegramBildirishnoma` va `PushBildirishnoma` — `final`                   | Ular meros uchun mo‘ljallanmagan (Telegram uchun 4-talab)                                       | 3-bob, 3.6           |
| Konstruktorlarda virtual chaqiruv yo‘q                                     | Obyekt hali to‘liq qurilmagan                                                                   | 4-bob, 4.4           |
| `virtual ~Bildirishnoma()`                                                 | Navbat obyektlarni bazaviy ko‘rsatkich orqali o‘chiradi (7-talab)                               | 5-bob                |
| Nusxalash `= delete` ikkala sinfda                                         | Kesish va ikki marta o‘chirishdan himoya (8-talab)                                              | 5-bob 5.6, 6-bob 6.2 |
| `Navbat` — `Bildirishnoma*` massiviga egalik qiladi                        | Har bir obyektning aniq bitta egasi bor                                                         | 6-bob, 6.2           |
| Byudjet tekshiruvi `Navbat` da, `narx()` orqali                            | Navbat kanallarni bilmasdan pul hisoblaydi (6-talab)                                            | 6-bob, 6.3           |
| `dynamic_cast` ishlatilmagan                                               | Navbatga kerak bo‘lgan hamma narsa bazaviy sinf interfeysida bor                                | 6-bob, 6.7           |

Eng qiziq qaror — `yubor()` ning virtual emasligi. Birinchi xayolga kelgan yo‘l: `yubor()` ni virtual qilib, har bir kanalda to‘liq qayta yozish. Lekin unda «bo‘sh matnni yuborma» degan umumiy qoida har bir kanalda takrorlanishi kerak bo‘ladi, va yangi kanal yozgan dasturchi uni unutishi mumkin. Shuning uchun tartib bitta joyda qotirildi: avval umumiy tekshiruv, keyin kanal tekshiruvi, keyin uzatish. Hosila sinflar faqat o‘z qadamlarini (`tekshir`, `uzat`) qayta aniqlaydi va umumiy qoidani chetlab o‘ta olmaydi. Bu 5-darsdagi bank loyihasida balans qoidasini `private` maydon va yagona funksiyada saqlaganimizning virtual funksiyalar bilan davomi. Ingliz tilidagi adabiyotda bu usul «template method» deb ataladi (9-darsdagi shablonlarga — template — aloqasi yo‘q).

`tekshir` va `uzat` nima uchun `protected`? Ularni tashqaridan chaqirish ma’nosiz va xavfli: `uzat()` ni to‘g‘ridan-to‘g‘ri chaqirgan kod tekshiruvlarni chetlab o‘tadi. Virtual funksiyaning `protected` bo‘lishi uni qayta aniqlashga to‘sqinlik qilmaydi: bazaviy sinfning `yubor()` i ularni chaqiradi va virtual mexanizm hosila versiyasini tanlaydi.

### 7.3. Dastur

**1-misol. Bildirishnomalar tizimi**

```cpp
#include <iostream>
#include <string>

// ============ Bildirishnoma: barcha kanallar uchun umumiy qism ============
class Bildirishnoma {
public:
    Bildirishnoma(const std::string& qabulQiluvchi, const std::string& matn)
        : qabulQiluvchi_(qabulQiluvchi), matn_(matn) {
        ++tirik_;
    }
    virtual ~Bildirishnoma() { --tirik_; }

    Bildirishnoma(const Bildirishnoma&) = delete;
    Bildirishnoma& operator=(const Bildirishnoma&) = delete;

    std::string qabulQiluvchi() const { return qabulQiluvchi_; }
    std::string matn() const { return matn_; }

    virtual std::string kanal() const { return "?"; }
    virtual long long narx() const { return 0; }

    // Yuborish tartibi hamma kanal uchun bir xil, shuning uchun virtual emas.
    bool yubor(std::string& sabab) const {
        if (matn_.empty()) {
            sabab = "matn bo‘sh";
            return false;
        }
        if (!tekshir(sabab)) return false;
        uzat();
        return true;
    }

    static int tirik() { return tirik_; }

protected:
    // Kanalga xos qism: hosila sinflar qayta aniqlaydi.
    virtual bool tekshir(std::string&) const { return true; }
    virtual void uzat() const {
        std::cout << "    (kanal tanlanmagan, hech narsa yuborilmadi)\n";
    }

private:
    std::string qabulQiluvchi_;
    std::string matn_;
    static int tirik_;
};

int Bildirishnoma::tirik_ = 0;

// ============ SMS ============
class SmsBildirishnoma : public Bildirishnoma {
public:
    static const int BOLAK = 160;            // bitta SMS dagi belgilar
    static const long long BOLAK_NARXI = 50; // so‘m

    SmsBildirishnoma(const std::string& telefon, const std::string& matn)
        : Bildirishnoma(telefon, matn) {}

    std::string kanal() const override { return "SMS"; }
    long long narx() const override { return bolaklar() * BOLAK_NARXI; }
    int bolaklar() const {
        int n = static_cast<int>(matn().size());
        return (n + BOLAK - 1) / BOLAK;
    }

protected:
    bool tekshir(std::string& sabab) const override {
        std::string t = qabulQiluvchi();
        if (t.size() != 13 || t.compare(0, 4, "+998") != 0) {
            sabab = "telefon raqami +998XXXXXXXXX ko‘rinishida emas";
            return false;
        }
        return true;
    }
    void uzat() const override {
        std::cout << "    SMS -> " << qabulQiluvchi() << " (" << bolaklar() << " bo‘lak)\n";
    }
};

// ============ Email ============
class EmailBildirishnoma : public Bildirishnoma {
public:
    static const int ILOVA_CHEGARASI = 10;   // MB

    EmailBildirishnoma(const std::string& manzil, const std::string& mavzu,
                       const std::string& matn, int ilovaMb)
        : Bildirishnoma(manzil, matn), mavzu_(mavzu), ilovaMb_(ilovaMb) {}

    std::string kanal() const override { return "Email"; }

protected:
    bool tekshir(std::string& sabab) const override {
        if (qabulQiluvchi().find('@') == std::string::npos) {
            sabab = "manzilda @ yo‘q";
            return false;
        }
        if (mavzu_.empty()) {
            sabab = "mavzu bo‘sh";
            return false;
        }
        if (ilovaMb_ > ILOVA_CHEGARASI) {
            sabab = "ilova " + std::to_string(ilovaMb_) + " MB, chegara 10 MB";
            return false;
        }
        return true;
    }
    void uzat() const override {
        std::cout << "    Email -> " << qabulQiluvchi() << ", mavzu: \"" << mavzu_ << "\"\n";
    }

private:
    std::string mavzu_;
    int ilovaMb_;
};

// ============ Telegram ============
class TelegramBildirishnoma final : public Bildirishnoma {
public:
    TelegramBildirishnoma(const std::string& foydalanuvchi, long long chatId,
                          const std::string& matn)
        : Bildirishnoma(foydalanuvchi, matn), chatId_(chatId) {}

    std::string kanal() const override { return "Telegram"; }

protected:
    bool tekshir(std::string& sabab) const override {
        if (chatId_ <= 0) {
            sabab = qabulQiluvchi() + " botni ishga tushirmagan";
            return false;
        }
        return true;
    }
    void uzat() const override {
        std::cout << "    Telegram -> " << qabulQiluvchi() << " (chat " << chatId_ << ")\n";
    }

private:
    long long chatId_;
};

// ============ YANGI KANAL: keyinroq qo‘shilgan, boshqa sinflar o‘zgarmadi ============
class PushBildirishnoma final : public Bildirishnoma {
public:
    PushBildirishnoma(const std::string& qurilma, const std::string& matn)
        : Bildirishnoma(qurilma, matn) {}

    std::string kanal() const override { return "Push"; }
    long long narx() const override { return 5; }

protected:
    bool tekshir(std::string& sabab) const override {
        if (matn().size() > 100) {
            sabab = "push uchun matn 100 belgidan uzun";
            return false;
        }
        return true;
    }
    void uzat() const override {
        std::cout << "    Push -> qurilma " << qabulQiluvchi() << "\n";
    }
};

// ============ Navbat: bildirishnomalarga egalik qiladi va ularni yuboradi ============
class Navbat {
public:
    static const int SIGIM = 20;

    Navbat(long long byudjet) : soni_(0), byudjet_(byudjet) {}
    ~Navbat() {
        for (int i = 0; i < soni_; ++i) delete elementlar_[i];
    }
    Navbat(const Navbat&) = delete;
    Navbat& operator=(const Navbat&) = delete;

    // Navbat bildirishnomaga egalik qiladi; joy bo‘lmasa, uni o‘zi o‘chiradi.
    bool qosh(Bildirishnoma* b) {
        if (soni_ == SIGIM) {
            delete b;
            return false;
        }
        elementlar_[soni_++] = b;
        return true;
    }

    void yuborHammasini() {
        int yuborildi = 0, radEtildi = 0;
        long long sarflandi = 0;
        for (int i = 0; i < soni_; ++i) {
            const Bildirishnoma& b = *elementlar_[i];
            std::cout << "[" << b.kanal() << "] " << b.qabulQiluvchi() << ":\n";

            std::string sabab;
            if (sarflandi + b.narx() > byudjet_) {
                std::cout << "    RAD: byudjet yetmaydi (kerak " << b.narx() << ", qoldi "
                          << byudjet_ - sarflandi << ")\n";
                ++radEtildi;
            } else if (b.yubor(sabab)) {
                sarflandi += b.narx();
                ++yuborildi;
            } else {
                std::cout << "    RAD: " << sabab << "\n";
                ++radEtildi;
            }
        }
        std::cout << "Yuborildi: " << yuborildi << ", rad etildi: " << radEtildi
                  << ", sarflandi: " << sarflandi << " so‘m (byudjet " << byudjet_ << ")\n";
    }

private:
    Bildirishnoma* elementlar_[SIGIM];
    int soni_;
    long long byudjet_;
};

int main() {
    {
        Navbat navbat(200);
        std::string uzun(400, 'x');   // 400 belgili matn: 3 ta SMS bo‘lagi

        navbat.qosh(new SmsBildirishnoma("+998901234567", "Kodingiz: 4821"));
        navbat.qosh(new SmsBildirishnoma("901234567", "Kodingiz: 4821"));
        navbat.qosh(new EmailBildirishnoma("dekanat@univ.uz", "Imtihon jadvali",
                                           "Jadval ilovada.", 2));
        navbat.qosh(new EmailBildirishnoma("talaba@univ.uz", "Kurs ishi",
                                           "Ishingiz ilovada.", 25));
        navbat.qosh(new TelegramBildirishnoma("@madina_k", 7712093, "Dars 10:00 da"));
        navbat.qosh(new TelegramBildirishnoma("@jasur_t", 0, "Dars 10:00 da"));
        navbat.qosh(new SmsBildirishnoma("+998935550011", uzun));
        navbat.qosh(new PushBildirishnoma("A17-TOKEN", "Yangi baho qo‘yildi"));
        navbat.qosh(new SmsBildirishnoma("+998977770000", ""));

        std::cout << "Navbatda: " << Bildirishnoma::tirik() << " ta bildirishnoma\n\n";
        navbat.yuborHammasini();
    }
    std::cout << "\nNavbat yopildi. Xotirada qolgan bildirishnomalar: "
              << Bildirishnoma::tirik() << "\n";
    return 0;
}
```

Natija:

```text
Navbatda: 9 ta bildirishnoma

[SMS] +998901234567:
    SMS -> +998901234567 (1 bo‘lak)
[SMS] 901234567:
    RAD: telefon raqami +998XXXXXXXXX ko‘rinishida emas
[Email] dekanat@univ.uz:
    Email -> dekanat@univ.uz, mavzu: "Imtihon jadvali"
[Email] talaba@univ.uz:
    RAD: ilova 25 MB, chegara 10 MB
[Telegram] @madina_k:
    Telegram -> @madina_k (chat 7712093)
[Telegram] @jasur_t:
    RAD: @jasur_t botni ishga tushirmagan
[SMS] +998935550011:
    SMS -> +998935550011 (3 bo‘lak)
[Push] A17-TOKEN:
    RAD: byudjet yetmaydi (kerak 5, qoldi 0)
[SMS] +998977770000:
    RAD: matn bo‘sh
Yuborildi: 4, rad etildi: 5, sarflandi: 200 so‘m (byudjet 200)

Navbat yopildi. Xotirada qolgan bildirishnomalar: 0
```

### 7.4. Natijani o‘qiymiz

Har bir qator bitta talabni tekshiradi. To‘g‘ri raqamli SMS bitta bo‘lak bilan yuborildi, `+998` siz raqam esa SMS ning o‘z tekshiruvida rad etildi (2-talab). Birinchi email yuborildi, ikkinchisi 25 MB ilova tufayli rad etildi (3-talab). Botni ishga tushirmagan foydalanuvchiga Telegram xabari bormadi (4-talab). 400 belgili SMS uchta bo‘lakka bo‘lindi va 150 so‘m turdi.

Push xabarni ko‘ring: u to‘g‘ri, lekin rad etildi, chunki 50 + 150 = 200 so‘m sarflangan, byudjet 200 va yana 5 so‘mga joy qolmagan (5-talab). `Navbat` bu qarorni push kanali haqida hech narsa bilmasdan qabul qildi: u faqat virtual `narx()` ni so‘radi. Noto‘g‘ri raqamli SMS byudjetni «yemadi», chunki pul faqat `yubor` muvaffaqiyatli bo‘lgandan keyin hisobga olinadi.

Oxirgi bildirishnomaning matni bo‘sh va uni `SmsBildirishnoma` emas, `Bildirishnoma::yubor` ning umumiy tekshiruvi to‘xtatdi (1-talab). SMS sinfida bo‘sh matn haqida bitta qator ham yo‘q.

Oxirida navbat blokdan chiqdi, uning destruktori to‘qqizta bildirishnomaning hammasini `Bildirishnoma*` orqali o‘chirdi va hisoblagich nolga tushdi (7-talab). Bu faqat `~Bildirishnoma` virtual bo‘lgani uchun to‘g‘ri ishladi: har bir obyektning o‘z destruktori, keyin bazaviy destruktor chaqirildi. `EmailBildirishnoma` ichidagi `mavzu_` satri ham to‘g‘ri yo‘q qilindi.

### 7.5. Yangi kanal qo‘shildi

Dasturdagi `PushBildirishnoma` loyiha tayyor bo‘lgandan keyin qo‘shilgan kanal. Uni qo‘shish uchun nima qilindi? Bitta yangi sinf yozildi va `main` da bitta qator qo‘shildi. `Bildirishnoma`, uchta eski kanal va `Navbat` da birorta belgi o‘zgarmadi (6-talab). Push o‘z qoidasini (matn 100 belgidan oshmasin) va narxini (5 so‘m) o‘zi olib keldi, navbat esa uni darhol to‘g‘ri boshqardi: narxini byudjet bilan solishtirdi va 7.4 da ko‘rganimizdek, pul qolmaganini aniqladi. Byudjetni 300 ga oshirib ko‘ring — push ham yuboriladi. Bu 6-bobdagi ochiq/yopiqlik tamoyilining amaldagi ko‘rinishi.

Taqqoslash uchun 1-bobdagi usulni eslang. Agar `Navbat` `switch (b.tur())` bilan ishlaganda, push qo‘shish uchun turlar ro‘yxatini, narx hisoblashni, tekshiruvni va uzatishni — kamida to‘rt joyni o‘zgartirish kerak bo‘lardi.

### 7.6. Loyihadagi savol

Endi dasturdagi bitta g‘alati joyga qarang: `Bildirishnoma::uzat()`. U «kanal tanlanmagan, hech narsa yuborilmadi» deb chop etadi. `Bildirishnoma::kanal()` esa `"?"` qaytaradi. Bu funksiyalarning bazaviy versiyasi nima qilishi kerak edi?

Haqiqiy javob — hech narsa, chunki «umuman bildirishnoma» degan narsa yo‘q. Har bir bildirishnoma qaysidir kanal orqali yuboriladi. Bazaviy versiyalarni faqat kompilyator talab qilgani uchun yozdik: virtual funksiyaning tanasi bo‘lishi kerak. Lekin bu yozuv xavfli. Kimdir `main` ga `navbat.qosh(new Bildirishnoma("kimdir", "salom"));` qatorini yozsa, kod kompilyatsiya bo‘ladi, navbat esa bu xabarni «yuborilgan» deb hisoblaydi, holbuki u hech qayerga bormagan. Yangi kanal yozgan dasturchi `uzat()` ni qayta aniqlashni unutsa ham xuddi shu bo‘ladi: kompilyator jim, xabar yo‘qoladi.

Shu darsning vositalari bilan buni qanday tuzatish mumkin?

- `Bildirishnoma::uzat()` ichida xato chop etib, `yubor` ni `false` qaytaradigan qilish. Xato endi ko‘rinadi, lekin faqat dastur ishlaganda, kompilyatsiyada emas.
- `Bildirishnoma` konstruktorini `protected` qilish. Shunda `new Bildirishnoma(...)` yozib bo‘lmaydi. Lekin yangi kanal `uzat()` ni qayta aniqlashni unutgan holat baribir ushlanmaydi.

Bizga kerak bo‘lgan narsa: «bu funksiyaning bazaviy bajarilishi yo‘q, har bir hosila sinf uni albatta qayta aniqlashi shart, aks holda bu sinfdan obyekt yaratib bo‘lmaydi» deb kompilyatorga aytish. C++ da buning uchun sof virtual funksiyalar va abstrakt sinflar bor va bu 7-darsning mavzusi. Bitta qator — `virtual void uzat() const = 0;` — yuqoridagi ikkala muammoni kompilyatsiya xatosiga aylantiradi. 7-darsda `Bildirishnoma` kabi sinflar faqat shartnomadan iborat bo‘lgan interfeyslarga aylanadi va dastur qismlarini bir-biridan ajratishda qanday ishlatilishini ko‘rasiz.

### 7.7. Mustaqil kompleks topshiriqlar

1. (Oson) `main` ga `navbat.qosh(new Bildirishnoma("kimdir", "salom"));` qatorini qo‘shing. Natijada nima chiqadi va navbat uni qanday hisobladi? 7.6 dagi muammoni o‘z ko‘zingiz bilan ko‘ring.
2. (Oson) `main` ga `Navbat nusxa = navbat;` qatorini qo‘shing. Kompilyator xabarini o‘qing va 8-talab qaysi qaror bilan bajarilganini tushuntiring. Agar bu taqiq bo‘lmaganida dastur oxirida nima bo‘lardi?
3. (O‘rta) `OvozliQongiroq` kanalini qo‘shing: telefon raqami SMS dagi kabi tekshiriladi, narx matn uzunligiga qarab (har 15 belgi — 1 soniya, har soniya 20 so‘m). `Navbat` va boshqa kanallarga birorta qator qo‘shmasdan bajaring. SMS tekshiruvini takrorlamaslik uchun nima qilasiz?
4. (O‘rta) `Navbat::yuborHammasini` oxirida har bir kanal bo‘yicha alohida statistika chiqarsin (masalan, «SMS: 2 yuborildi, 1 rad etildi»). `dynamic_cast` ishlatmasdan va kanallar ro‘yxatini `Navbat` ga yozmasdan bajaring. Qaysi virtual funksiya bunga yordam beradi?
5. (Injenerlik) Muhim xabarlar (masalan, parolni tiklash kodi) SMS orqali yetib bormasa, Telegram orqali qayta yuborilishi kerak. Bu talabni amalga oshirishning kamida ikki loyihasini taklif qiling: (a) `Navbat` ichida `dynamic_cast` bilan; (b) yangi `ZaxiraliBildirishnoma` sinfi bilan, u ichida ikki bildirishnomaga egalik qiladi va avval birinchisini, bo‘lmasa ikkinchisini yuboradi. Qaysi biri 6.7 va ochiq/yopiqlik tamoyiliga mos? Tanlaganingizni kodda amalga oshiring va egalik masalasini (kim nimani o‘chiradi) alohida tushuntiring.
6. (Injenerlik) Navbatdagi bildirishnomani nusxalash kerak bo‘ldi: masalan, bitta xabarni boshqa navbatga ham qo‘yish uchun. Nusxa konstruktori taqiqlangan va bazaviy ko‘rsatkich orqali haqiqiy turini bilmaymiz. `Bildirishnoma` ga `virtual Bildirishnoma* nusxaYarat() const` funksiyasini qo‘shish g‘oyasini o‘rganing: har bir kanal o‘z turidagi yangi obyektni qaytaradi. Nusxa konstruktorlarini qayerda va qanday ruxsat berish kerak? 3.4 dagi qaytariladigan tur istisnosi bu yerda qanday foyda beradi? Qaroringizni kod va yozma asoslash bilan bering.

### 7.8. Yakuniy nazorat savollari

1. `Navbat` kanallarni bilmasdan qanday qilib narxni hisoblaydi va har bir kanalning qoidasini qo‘llaydi? Bu qaysi chaqiruvlarda ish vaqtidagi bog‘lanish sodir bo‘lishini sanang.
2. Nima uchun `yubor()` virtual emas, `tekshir()` va `uzat()` esa virtual va `protected`? `yubor()` virtual bo‘lganda qaysi talab xavf ostida qolardi?
3. Agar `~Bildirishnoma` virtual bo‘lmasa, dastur natijasining qaysi qatori o‘zgarardi va yana qanday yashirin xato paydo bo‘lardi?
4. `TelegramBildirishnoma` nima uchun `final`? `SmsBildirishnoma` ni ham `final` qilish kerakmi? 7.7 dagi 3-topshiriqni hisobga olib javob bering.
5. Agar `EmailBildirishnoma::tekshir` da `const` unutilganda va `override` yozilmaganda nima bo‘lardi? `override` bilan-chi?
6. 7.6 dagi muammo nimada? Uni shu dars vositalari bilan tuzatishning har bir yo‘li nima uchun yetarli emas?

### Bob bo‘yicha xulosa

Bildirishnomalar tizimida umumiy qism (qabul qiluvchi, matn, yuborish tartibi va umumiy tekshiruv) bitta `Bildirishnoma` sinfida, har bir kanal esa faqat o‘ziga xos qoidani, narxni va uzatish usulini qo‘shadi. Navbat faqat bazaviy sinf interfeysi bilan ishlaydi: virtual `kanal()` va `narx()` hamda ichida virtual qadamlarni chaqiradigan `yubor()` orqali har bir kanalni to‘g‘ri boshqaradi va byudjetni hisoblaydi, shuning uchun yangi kanal navbat kodini o‘zgartirmasdan qo‘shildi. Yuborish tartibi virtual bo‘lmagan funksiyada qotirildi, kanallar esa faqat `protected virtual` qadamlarni qayta aniqlaydi, shuning uchun umumiy qoidani chetlab o‘ta olmaydi. Barcha qayta aniqlashlar `override` bilan, meros uchun mo‘ljallanmagan kanallar `final`. Navbat bildirishnomalarga egalik qiladi va ularni virtual destruktor orqali xavfsiz o‘chiradi; nusxalash taqiqlangan. Loyiha bitta savolni ochiq qoldirdi: bazaviy sinfda ma’noli bajarilishi bo‘lmagan virtual funksiyalar xavfli. Bu muammo 7-darsda sof virtual funksiyalar va abstrakt sinflar bilan hal qilinadi.
