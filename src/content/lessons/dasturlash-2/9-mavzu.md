---
title: "Generic dasturlash"
subtitle: "Shablonlar: funksiya va sinf shablonlari"
course: "dasturlash-2"
kind: "mavzu"
number: 9
slug: "9-mavzu"
notionId: "33abf1d8-d31f-8145-92d5-f5a31eb304d7"
updated: "2026-12-16T12:37:00.000Z"
---

C++ dasturlash tilida **shablonlar (templates)** — bu bir xil mantiqiy algoritmni turli ma'lumot turlari bilan ishlatish imkonini beradigan kuchli mexanizmdir. Shablonlar yordamida dasturchi bir marta umumiy kod yozadi va kompilyator kerakli tiplarga moslashtirilgan nusxalarni avtomatik ravishda yaratib beradi. Shablonlar zamonaviy C++ ning eng muhim xususiyatlaridan biri bo'lib, STL (Standard Template Library) to'liq shablonlar asosida qurilgan.

---

### Shablonlarga kirish

#### 1.1. Muammo: nima uchun shablonlar kerak?

Dasturlash jarayonida ko'pincha bir xil mantiqiy amalni turli ma'lumot turlari uchun bajarish zaruriyati tug'iladi. Masalan, ikkita sonning kattasini topish funksiyasi `int`, `double`, `float` turlari uchun bir xil ishlaydi - faqat tur nomi farq qiladi.

Shablonlar bo'lmagan holatda dasturchi har bir tur uchun alohida funksiya yozishga majbur bo'ladi:

```cpp
// int uchun
int maksimal(int a, int b) {
    return (a > b) ? a : b;
}

// double uchun
double maksimal(double a, double b) {
    return (a > b) ? a : b;
}

// float uchun
float maksimal(float a, float b) {
    return (a > b) ? a : b;
}
```

Ko'rib turganingizdek, uchta funksiyaning tanasi (body) mutlaqo bir xil - faqat qaytarish turi va parametr turlari farq qiladi. Bu yondashuv bir nechta jiddiy muammolarni keltirib chiqaradi:

- **Kodni takrorlash:** Bir xil mantiq qayta-qayta yoziladi.
- **Xatolik ehtimoli:** Bitta funksiyada xato topsangiz, qolgan barcha nusxalarni ham qo'lda tuzatishingiz kerak.
- **Kengaytirish qiyinligi:** Yangi tur qo'shmoqchi bo'lsangiz (masalan, `long long`), yana bitta funksiya yozishingiz shart.

#### 1.2. DRY tamoyili va shablonlarning paydo bo'lish sababi

Dasturlashda **DRY (Don't Repeat Yourself — O'zingni takrorlama)** tamoyili mavjud. Bu tamoyilga ko'ra, dasturda har qanday ma'lumot yoki mantiq faqat bitta joyda ifodalanishi kerak. Agar bir xil kod ikki va undan ortiq joyda takrorlansa, demak arxitekturada muammo bor.

Aynan shu muammoni hal qilish uchun C++ tiliga **shablonlar (templates)** mexanizmi kiritilgan. Shablon yordamida dasturchi algoritmni **ma'lumot turidan mustaqil (type-independent)** holda bir marta yozadi. Kompilyator esa dastur kodida qaysi turlar bilan foydalanilganini tahlil qilib, kerakli nusxalarni o'zi avtomatik yaratadi.

#### 1.3. Shablon tushunchasi va `template <typename T>` sintaksisi

Shablon yaratish uchun funksiya yoki sinf deklaratsiyasi oldidan `template` kalit so'zi yoziladi va burchakli qavslar ichida **tip parametri** ko'rsatiladi:

```cpp
template <typename T>
T maksimal(T a, T b) {
    return (a > b) ? a : b;
}
```

Bu yerda:

- `template` — kompilyatorga "bu shablon" ekanligini bildiruvchi kalit so'z.
- `<typename T>` — `T` bu **tip parametri** (type parameter). U har qanday ma'lumot turini ifodalash uchun xizmat qiladigan "joy egallash belgisi" (placeholder) dir.
- Funksiya tanasida `T` qaerda ishlatilsa, kompilyator uni haqiqiy tur bilan almashtiradi.

Endi yuqoridagi uchta funksiya o'rniga faqat bitta shablon yozish kifoya:

```cpp
int natija1 = maksimal(10, 20);       // T = int
double natija2 = maksimal(3.14, 2.71); // T = double
```

#### 1.4. `typename` va `class` kalit so'zlarining farqi

Shablon parametrini e'lon qilishda `typename` va `class` kalit so'zlarini ishlatish mumkin. Ular shablon kontekstida **mutlaqo bir xil** ma'noni anglatadi:

```cpp
template <typename T>  // Usul 1
template <class T>     // Usul 2 — xuddi shu ma'no
```

Ikkala yozuv ham to'g'ri va bir xil natija beradi. Tarixiy sabablarga ko'ra `class` avvalroq kiritilgan, keyinchalik `typename` qo'shilgan. Zamonaviy amaliyotda `typename` ishlatish tavsiya etiladi, chunki `class` so'zi sinf (class) deklaratsiyasi bilan chalkashishi mumkin.

> 💡 Muhim: `typename` va `class` faqat shablon parametri e'lonida bir xil ma'noga ega. Boshqa kontekstlarda ularning vazifalari butunlay farq qiladi.

---

### Funksiya shablonlari (Function Templates)

#### 2.1. Funksiya shablonining sintaksisi va ishlash mexanizmi

Funksiya shabloni — bu kompilyatorga berilgan "retsept" dir. U hali tayyor funksiya emas, balki kompilyator uchun ko'rsatmadir: "Agar mening kodimda shu shablon biror aniq tur bilan chaqirilsa, shu turga mos funksiyani yaratib ber."

Umumiy sintaksis:

```cpp
template <typename T>
qaytarish_turi funksiya_nomi(parametrlar) {
    // funksiya tanasi
}
```

Kompilyator shablon kodini o'zi bajarishga harakat qilmaydi. U faqat dastur kodida shu shablon qaysi turlar bilan chaqirilganini tekshiradi va har bir tur uchun alohida funksiya nusxasini generatsiya qiladi. Bu jarayonni **shablon instantsiyalash (template instantiation)** deb ataladi.

#### 2.2. Birinchi misol: `swap`, `max`, `min` funksiyalari

Keling, shablonlarning eng klassik qo'llanilishini ko'rib chiqamiz — ikkita qiymatni almashtirish:

```cpp
#include <iostream>
using namespace std;

// Ikki qiymatni almashtirish shabloni
template <typename T>
void almashtiruv(T &a, T &b) {
    T vaqtinchalik = a;
    a = b;
    b = vaqtinchalik;
}

// Katta qiymatni topish
template <typename T>
T kattasi(T a, T b) {
    return (a > b) ? a : b;
}

// Kichik qiymatni topish
template <typename T>
T kichigi(T a, T b) {
    return (a < b) ? a : b;
}

int main() {
    int x = 5, y = 10;
    cout << "Oldin: x=" << x << ", y=" << y << endl;
    almashtiruv(x, y);  // T = int deb aniqlanadi
    cout << "Keyin: x=" << x << ", y=" << y << endl;

    cout << "Kattasi: " << kattasi(3.14, 2.71) << endl;   // T = double
    cout << "Kichigi: " << kichigi('A', 'Z') << endl;     // T = char

    return 0;
}
```

**Natija:**

```javascript
Oldin: x=5, y=10
Keyin: x=10, y=5
Kattasi: 3.14
Kichigi: A
```

#### 2.3. Shablon instantsiyalash (Template Instantiation)

Qachonki dastur kodida `almashtiruv(x, y)` deb yozilsa (bu yerda `x` va `y` `int` turiga mansub), kompilyator quyidagi ishni bajaradi:

1. Shablon ta'rifini topadi.
2. `T` ni `int` ga almashtiradi.
3. Quyidagi funksiyani **avtomatik generatsiya** qiladi:

```cpp
void almashtiruv(int &a, int &b) {
    int vaqtinchalik = a;
    a = b;
    b = vaqtinchalik;
}
```

Agar dasturda `almashtiruv(d1, d2)` ham chaqirilsa (bu yerda `d1`, `d2` `double`), kompilyator yana alohida `double` versiyasini generatsiya qiladi.

Bu jarayon **kompilyatsiya vaqtida** sodir bo'ladi, shuning uchun dastur ishlash tezligiga hech qanday salbiy ta'sir ko'rsatmaydi.

#### 2.4. Argument deduction — kompilyator T tipini qanday aniqlaydi?

Kompilyator funksiyaga berilgan argumentlar turidan `T` ning haqiqiy turini **avtomatik ravishda aniqlash** qobiliyatiga ega. Bu jarayon **Template Argument Deduction** (Shablon argumentini chiqarish) deb ataladi.

```cpp
template <typename T>
T kvadrat(T x) {
    return x * x;
}

int main() {
    cout << kvadrat(5) << endl;     // T = int (5 butun son)
    cout << kvadrat(2.5) << endl;   // T = double (2.5 haqiqiy son)
    cout << kvadrat(3.0f) << endl;  // T = float (3.0f float literali)
    return 0;
}
```

Kompilyator har bir chaqiruvda argumentning turini tahlil qilib, `T` ni shu turga moslashtiradi. Dasturchi turni aniq ko'rsatishi shart emas — kompilyator buni o'zi hal qiladi.

**Muhim holat:** Agar bir funksiyada ikki parametr bo'lsa va ularning turlari har xil bo'lsa, kompilyator xato beradi:

```cpp
template <typename T>
T qoshish(T a, T b) { return a + b; }

// qoshish(5, 2.5);  // XATO! T bir vaqtda int ham, double ham bo'la olmaydi
```

Bu muammoni hal qilish yo'llari keyingi bo'limlarda ko'rsatiladi.

#### 2.5. Aniq tip ko'rsatish (Explicit Template Argument)

Ba'zida kompilyatorga turni avtomatik aniqlashiga ishonmasdan, dasturchi o'zi aniq ko'rsatishi mumkin yoki kerak bo'ladi. Buning uchun funksiya nomidan keyin burchakli qavslar ichida tur yoziladi:

```cpp
template <typename T>
T qoshish(T a, T b) { return a + b; }

int main() {
    // Aniq tip ko'rsatish
    cout << qoshish<double>(5, 2.5) << endl;  // T = double, 5 ham double ga aylanadi
    cout << qoshish<int>(3.7, 2.1) << endl;   // T = int, natija: 5 (kasr qismi kesiladi)
    return 0;
}
```

Aniq tip ko'rsatish quyidagi hollarda foydali:

- Kompilyator turni aniqlay olmagan paytda.
- Boshqa turga majburiy  o’tish paytida.
- Qaytarish turi parametrlardan farq qilgan paytda.

#### 2.6. Bir nechta shablon parametrlari

Shablon faqat bitta `T` bilan cheklanmaydi. Bir nechta mustaqil tip parametrlarini ko'rsatish mumkin:

```cpp
template <typename T, typename U>
void chiqar(T birinchi, U ikkinchi) {
    cout << "Birinchi: " << birinchi << " (turi: " << typeid(birinchi).name() << ")" << endl;
    cout << "Ikkinchi: " << ikkinchi << " (turi: " << typeid(ikkinchi).name() << ")" << endl;
}

int main() {
    chiqar(42, "Salom");          // T = int, U = const char*
    chiqar(3.14, 'A');            // T = double, U = char
    chiqar(string("test"), 100);  // T = string, U = int
    return 0;
}
```

Ikki xil turdan katta qiymatni qaytarish uchun esa `auto` (C++14) yoki `decltype` ishlatish mumkin:

```cpp
template <typename T, typename U>
auto kattasi(T a, U b) -> decltype((a > b) ? a : b) {
    return (a > b) ? a : b;
}

int main() {
    cout << kattasi(10, 3.14) << endl;  // T=int, U=double, natija: 10
    return 0;
}
```

#### 2.7. Non-type (qiymat) shablon parametrlari

Shablon parametri faqat tip bo'lishi shart emas. U **aniq qiymat** ham bo'lishi mumkin. Bunday parametrlar **non-type template parameters** deb ataladi. Bu qiymat kompilyatsiya vaqtida ma'lum bo'lishi (konstanta bo'lishi) shart.

```cpp
template <typename T, int N>
void massivniChiqar(T (&arr)[N]) {
    cout << "Massiv (" << N << " ta element): ";
    for (int i = 0; i < N; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;
}

int main() {
    int sonlar[] = {10, 20, 30, 40, 50};
    double kasrlar[] = {1.1, 2.2, 3.3};

    massivniChiqar(sonlar);   // T=int, N=5
    massivniChiqar(kasrlar);  // T=double, N=3
    return 0;
}
```

**Natija:**

```javascript
Massiv (5 ta element): 10 20 30 40 50
Massiv (3 ta element): 1.1 2.2 3.3
```

Bu yerda `N` kompilyatsiya vaqtida aniqlanadi — kompilyator massivning uzunligini avtomatik ravishda hisoblab, `N` parametriga o'rnatadi. Bu `sizeof` dan ko'ra xavfsizroq va qulay usuldir.

#### 2.8. Funksiya shabloni va oddiy funksiya overloading bilan birga ishlashi

Agar bitta nomli oddiy (non-template) funksiya va shablon funksiya bir vaqtda mavjud bo'lsa, kompilyator quyidagi ustuvorlik tartibiga amal qiladi:

1. Avval **aniq mos keluvchi oddiy funksiya** qidiriladi.
2. Agar topilmasa, **shablon** dan mos versiya generatsiya qilinadi.

```cpp
#include <iostream>
using namespace std;

// Shablon funksiya
template <typename T>
void chiqar(T qiymat) {
    cout << "Shablon: " << qiymat << endl;
}

// Oddiy funksiya — const char* uchun maxsus
void chiqar(const char* qiymat) {
    cout << "Maxsus (const char*): " << qiymat << endl;
}

int main() {
    chiqar(42);         // Shablon: 42
    chiqar(3.14);       // Shablon: 3.14
    chiqar("Salom");    // Maxsus (const char*): Salom
    return 0;
}
```

Uchinchi chaqiruvda `"Salom"` ning turi `const char*` bo'lgani uchun kompilyator shablonni emas, aniq mos keluvchi oddiy funksiyani tanlaydi.

---

### Class shablonlari (Class Templates)

#### 3.1. Class shablonining sintaksisi va tuzilishi

Funksiya shablonlari faqat bitta funksiyani umumlashtiradi. Lekin ko'pincha butun bir sinf — uning barcha o'zgaruvchilari va metodlari — turli ma'lumot turlari bilan ishlashi kerak bo'ladi. Bunday holatlarda **class shabloni** ishlatiladi.

Class shabloni ham funksiya shabloni kabi `template` kalit so'zi bilan boshlanadi:

```cpp
template <typename T>
class SinfNomi {
    T o'zgaruvchi;
public:
    SinfNomi(T qiymat);
    T qiymatniOl();
    void qiymatniOzgartir(T yangi);
};
```

Class shabloni kompilyatorga quyidagicha buyruq beradi: "Bu sinfni men qaysi tur bilan ishlatishimni ko'rsatganimda, shu turga moslashtirilgan alohida sinf versiyasini yarat."

#### 3.2. Birinchi misol: `Quti<T>` — universal saqlash sinfi

Keling, har qanday turdagi bitta qiymatni saqlaydigan oddiy sinf yaratamiz:

```cpp
#include <iostream>
using namespace std;

template <typename T>
class Quti {
    T qiymat;
public:
    Quti(T q) : qiymat(q) {}

    T ochish() const {
        return qiymat;
    }

    void yangilash(T yangiQiymat) {
        qiymat = yangiQiymat;
    }

    void malumotniBerish() const {
        cout << "Qutidagi qiymat: " << qiymat << endl;
    }
};

int main() {
    Quti<int> butunSonQuti(42);
    butunSonQuti.malumotniBerish();   // Qutidagi qiymat: 42

    Quti<string> matnQuti("Salom Dunyo");
    matnQuti.malumotniBerish();        // Qutidagi qiymat: Salom Dunyo

    Quti<double> kasrQuti(3.14159);
    kasrQuti.malumotniBerish();        // Qutidagi qiymat: 3.14159

    // Qiymatni yangilash
    butunSonQuti.yangilash(100);
    butunSonQuti.malumotniBerish();   // Qutidagi qiymat: 100

    return 0;
}
```

**Muhim:** Funksiya shablonidan farqli o'laroq, class shablonidan obyekt yaratishda turni **albatta aniq ko'rsatish kerak**: `Quti<int>`, `Quti<string>`. Kompilyator bu yerda turni avtomatik aniqlay olmaydi (C++17 dagi CTAD bundan mustasno — bu haqda keyinroq).

#### 3.3. A'zo funksiyalarni sinf ichida va tashqarisida aniqlash

Shablon sinf a'zo funksiyalarini ikki usulda yozish mumkin:

**1. Sinf ichida (inline):**

```cpp
template <typename T>
class Hisob {
    T qiymat;
public:
    Hisob(T q) : qiymat(q) {}
    T olish() const { return qiymat; }  // Sinf ichida
};
```

**2. Sinf tashqarisida:**

```cpp
template <typename T>
class Hisob {
    T qiymat;
public:
    Hisob(T q);
    T olish() const;
    void qoshish(T mikdor);
};

// Har bir metod oldida template <typename T> va SinfNomi<T>:: yoziladi
template <typename T>
Hisob<T>::Hisob(T q) : qiymat(q) {}

template <typename T>
T Hisob<T>::olish() const {
    return qiymat;
}

template <typename T>
void Hisob<T>::qoshish(T mikdor) {
    qiymat += mikdor;
}
```

Sinf tashqarisida yozishda har bir metod oldiga `template <typename T>` qayta yozilishi va sinf nomi `Hisob<T>::` shaklida ko'rsatilishi shart. Bu sintaksis dastlab murakkab ko'rinishi mumkin, lekin amaliyotda tez o'rganiladi.

#### 3.4. Shablon klass obyektini yaratish

Shablon sinfdan obyekt yaratishda tur burchakli qavslar ichida ko'rsatiladi:

```cpp
Hisob<int> butunHisob(1000);        // T = int
Hisob<double> kasrHisob(1500.50);   // T = double
Hisob<long long> kattaHisob(999999999999LL); // T = long long

butunHisob.qoshish(500);
cout << butunHisob.olish() << endl; // 1500
```

Har bir `Hisob<int>`, `Hisob<double>` va `Hisob<long long>` — bular kompilyator tomonidan yaratilgan **alohida mustaqil sinflardir**. Ular xotirada bir-biridan butunlay ajralgan holda mavjud bo'ladi.

#### 3.5. Bir nechta shablon parametrlari: `Juftlik<K, V>`

Class shabloni ham bir nechta tip parametrlarini qabul qilishi mumkin. Klassik misol — kalit-qiymat juftligi:

```cpp
#include <iostream>
#include <string>
using namespace std;

template <typename K, typename V>
class Juftlik {
    K kalit;
    V qiymat;
public:
    Juftlik(K k, V v) : kalit(k), qiymat(v) {}

    K kalitniOl() const { return kalit; }
    V qiymatniOl() const { return qiymat; }

    void chiqar() const {
        cout << kalit << " : " << qiymat << endl;
    }
};

int main() {
    Juftlik<string, int> yosh("Ali", 20);
    yosh.chiqar();  // Ali : 20

    Juftlik<int, double> natija(1, 95.5);
    natija.chiqar();  // 1 : 95.5

    Juftlik<string, string> tarjima("hello", "salom");
    tarjima.chiqar();  // hello : salom

    return 0;
}
```

Bu tuzilma STL dagi `std::pair<T1, T2>` ning soddalashtirilgan versiyasidir.

#### 3.6. Non-type parametrlar class shablonida

Class shablonlarida ham qiymat parametrlari (non-type parameters) ishlatish mumkin. Bu ayniqsa massiv o'lchamini kompilyatsiya vaqtida belgilashda juda qulay:

```cpp
#include <iostream>
using namespace std;

template <typename T, int Hajm>
class StatikMassiv {
    T elementlar[Hajm];  // O'lcham kompilyatsiya vaqtida belgilanadi
    int joriyHajm = 0;

public:
    void qoshish(T element) {
        if (joriyHajm < Hajm) {
            elementlar[joriyHajm++] = element;
        } else {
            cout << "Massiv to'lgan!" << endl;
        }
    }

    void chiqarish() const {
        cout << "[";
        for (int i = 0; i < joriyHajm; i++) {
            cout << elementlar[i];
            if (i < joriyHajm - 1) cout << ", ";
        }
        cout << "]" << " (sig'im: " << Hajm << ")" << endl;
    }

    int olcham() const { return joriyHajm; }
    int sigim() const { return Hajm; }
};

int main() {
    StatikMassiv<int, 5> sonlar;
    sonlar.qoshish(10);
    sonlar.qoshish(20);
    sonlar.qoshish(30);
    sonlar.chiqarish();  // [10, 20, 30] (sig'im: 5)

    StatikMassiv<string, 3> ismlar;
    ismlar.qoshish("Ali");
    ismlar.qoshish("Vali");
    ismlar.chiqarish();  // [Ali, Vali] (sig'im: 3)

    return 0;
}
```

`Hajm` parametri kompilyatsiya vaqtida aniqlanadi, shuning uchun massiv stek xotirasida (stack) joylashadi va dinamik xotira ajratish (heap allocation) talab qilinmaydi. Bu esa dasturning ishlash tezligini oshiradi.

#### 3.7. Default shablon argumentlari class shablonida

Class shablonlarida ham standart (default) tip argumentlarini berish mumkin:

```cpp
template <typename T = int, int Hajm = 10>
class Bufer {
    T massiv[Hajm];
public:
    void malumot() {
        cout << "Bufer: tip hajmi = " << sizeof(T)
             << " bayt, sig'im = " << Hajm << endl;
    }
};

int main() {
    Bufer<> standart;              // T=int, Hajm=10
    Bufer<double> kasrBufer;       // T=double, Hajm=10
    Bufer<char, 256> charBufer;    // T=char, Hajm=256

    standart.malumot();   // Bufer: tip hajmi = 4 bayt, sig'im = 10
    kasrBufer.malumot();  // Bufer: tip hajmi = 8 bayt, sig'im = 10
    charBufer.malumot();  // Bufer: tip hajmi = 1 bayt, sig'im = 256

    return 0;
}
```

**Diqqat:** Default argumentlar ishlatilganda ham burchakli qavslar (`<>`) yozilishi shart — bo'sh bo'lsa ham: `Bufer<>` ✅, `Bufer` ❌.

---

### Shablonlarni ixtisoslashtirish (Template Specialization)

#### 4.1. Nima uchun ixtisoslashtirish kerak?

Shablon umumiy holat uchun yoziladi, lekin ba'zan ma'lum bir tur uchun **butunlay boshqacha mantiq** kerak bo'ladi. Masalan, umumiy shablon sonlarni taqqoslaydi, lekin `const char*` (C-string) uchun `strcmp` ishlatish kerak — chunki ko'rsatkichlarni `>` bilan taqqoslash manzillarni taqqoslaydi, satr mazmunini emas.

Bunday hollarda shu muayyan tur uchun shablonning **maxsus versiyasini** yozish mumkin. Bu jarayon **Template Specialization** (Shablonni ixtisoslashtirish) deb ataladi.

#### 4.2. To'liq ixtisoslashtirish (Full/Explicit Specialization)

To'liq ixtisoslashtirishda shablon parametrining **aniq bir qiymati** uchun alohida versiya yoziladi:

```cpp
#include <iostream>
#include <cstring>
using namespace std;

// Umumiy shablon
template <typename T>
T kattasi(T a, T b) {
    return (a > b) ? a : b;
}

// const char* uchun to'liq ixtisoslashtirish
template <>
const char* kattasi<const char*>(const char* a, const char* b) {
    return (strcmp(a, b) > 0) ? a : b;
}

int main() {
    cout << kattasi(10, 20) << endl;              // 20 (umumiy shablon)
    cout << kattasi(3.14, 2.71) << endl;          // 3.14 (umumiy shablon)
    cout << kattasi("olma", "banan") << endl;     // olma (maxsus versiya)
    return 0;
}
```

Sintaksisga e'tibor bering: `template <>` bo'sh burchakli qavslar — bu kompilyatorga "bu shablonning ixtisoslashtirilgan versiyasi" ekanligini bildiradi. `kattasi<const char*>` esa qaysi tur uchun ixtisoslashtirish qilinganini ko'rsatadi.

#### 4.3. Qisman ixtisoslashtirish (Partial Specialization)

Qisman ixtisoslashtirish **faqat class shablonlari** uchun ishlaydi (funksiya shablonlari uchun emas). Bunda shablon parametrlarining faqat bir qismi aniqlanadi.

Misol — umumiy `Juftlik<K,V>` sinfining `V = bool` bo'lgan holati uchun maxsus versiya:

```cpp
#include <iostream>
using namespace std;

// Umumiy versiya
template <typename K, typename V>
class Juftlik {
public:
    K kalit;
    V qiymat;
    void chiqar() {
        cout << kalit << " = " << qiymat << endl;
    }
};

// Qisman ixtisoslashtirish: V = bool bo'lganda
template <typename K>
class Juftlik<K, bool> {
public:
    K kalit;
    bool qiymat;
    void chiqar() {
        cout << kalit << " = " << (qiymat ? "HA" : "YO'Q") << endl;
    }
};

int main() {
    Juftlik<string, int> yosh;
    yosh.kalit = "Ali";
    yosh.qiymat = 20;
    yosh.chiqar();  // Ali = 20

    Juftlik<string, bool> faol;
    faol.kalit = "Ali";
    faol.qiymat = true;
    faol.chiqar();  // Ali = HA  (maxsus versiya ishladi)

    return 0;
}
```

#### 4.4. Amaliy misol: `Printer<T>` sinfi

Quyidagi misolda turli tiplar uchun chop etish uslubini ixtisoslashtirish ko'rsatilgan:

```cpp
#include <iostream>
#include <vector>
using namespace std;

// Umumiy shablon
template <typename T>
class Printer {
public:
    static void chop(const T& qiymat) {
        cout << "[Umumiy] " << qiymat << endl;
    }
};

// string uchun ixtisoslashtirish
template <>
class Printer<string> {
public:
    static void chop(const string& qiymat) {
        cout << "[Satr] \"" << qiymat << "\" (uzunlik: " << qiymat.size() << ")" << endl;
    }
};

// bool uchun ixtisoslashtirish
template <>
class Printer<bool> {
public:
    static void chop(const bool& qiymat) {
        cout << "[Bool] " << (qiymat ? "TRUE" : "FALSE") << endl;
    }
};

int main() {
    Printer<int>::chop(42);              // [Umumiy] 42
    Printer<double>::chop(3.14);         // [Umumiy] 3.14
    Printer<string>::chop("Salom");      // [Satr] "Salom" (uzunlik: 5)
    Printer<bool>::chop(true);           // [Bool] TRUE
    return 0;
}
```

---

## Shablonlar bilan ishlashda muhim qoidalar

#### 5.1. Shablonlar va header fayllar — nima uchun `.h` da yozish kerak?

Oddiy sinf va funksiyalarni yozishda ko'pincha deklaratsiyani `.h` faylga, realizatsiyani esa `.cpp` faylga joylaymiz. Lekin **shablonlar bilan bu yondashuv ishlamaydi.**

Sababi: kompilyator shablondan aniq funksiya yoki sinf yaratish uchun **shablon ta'rifining to'liq matnini** ko'rishi kerak. Agar ta'rif `.cpp` faylda bo'lsa, boshqa `.cpp` fayllar uni ko'ra olmaydi.

**To'g'ri yondashuv:**

```cpp
// shablon.h — ta'rif to'liq shu yerda
#ifndef SHABLON_H
#define SHABLON_H

template <typename T>
class Quti {
    T qiymat;
public:
    Quti(T q) : qiymat(q) {}
    T ochish() const { return qiymat; }
};

#endif
```

**Noto'g'ri yondashuv (kompilyatsiya xatosi beradi):**

```cpp
// shablon.h
template <typename T>
class Quti {
    T qiymat;
public:
    Quti(T q);
    T ochish() const;
};

// shablon.cpp — Boshqa fayllar bu ta'rifni ko'rmaydi!
template <typename T>
Quti<T>::Quti(T q) : qiymat(q) {}

template <typename T>
T Quti<T>::ochish() const { return qiymat; }
```

Bu C++ shablonlarining eng ko'p xato qilinadigan joylaridan biri. Qoida oddiy: **shablon kodi to'liq header (****`.h`****) faylda yozilishi kerak.**

#### 5.2. Kompilyatsiya modeli: Inclusion Model

Yuqoridagi qoida C++ ning **Inclusion Model** (Qo'shish modeli) deb ataladigan kompilyatsiya yondashuviga asoslanadi:

1. Har bir `.cpp` fayl mustaqil ravishda kompilyatsiya qilinadi.
2. Kompilyator `.cpp` fayldagi `#include` lar orqali header fayllarni o'qiydi.
3. Shablon instantsiyalash faqat kompilyator shablon ta'rifini to'liq ko'rgan paytda amalga oshiriladi.

Shuning uchun shablon ta'rifini `.cpp` faylda qoldirish — kompilyatorning "ko'r" qolishiga olib keladi.

#### 5.3. Eng ko'p uchraydigan xatolar va ularning yechimlari

**Xato 1: Shablon ta'rifini** **`.cpp`** **faylga qo'yish**

Yuqorida tushuntirilgandek, bu linker xatosiga olib keladi: "undefined reference to..." xabarini ko'rasiz. Yechim: barcha shablon kodini `.h` faylga ko'chiring.

**Xato 2: Tip nomuvofiqligi (Type mismatch)**

```cpp
template <typename T>
T qoshish(T a, T b) { return a + b; }

qoshish(5, 2.5);  // XATO! T bir vaqtda int ham, double ham bo'la olmaydi
```

Yechim: `qoshish<double>(5, 2.5)` deb aniq tur ko'rsating yoki ikki parametrli shablon ishlating.

**Xato 3:** **`>`** **belgisining noto'g'ri talqini**

Ichma-ich shablonlarda C++11 dan oldingi standardalarda `>>` belgisi siljitish operatori sifatida talqin qilinishi mumkin edi:

```cpp
vector<vector<int>> matritsa;   // C++11 da to'g'ri
vector<vector<int> > matritsa;  // C++03 da bo'sh joy kerak edi
```

Zamonaviy kompilyatorlarda bu muammo hal qilingan, lekin eski kodlar bilan ishlashda bilish foydali.

#### 5.4. `static` a'zolar shablon klasslarda

Shablon sinfda `static` a'zo e'lon qilinsa, **har bir instantsiya o'zining alohida** **`static`** **nusxasiga** ega bo'ladi:

```cpp
template <typename T>
class Hisoblagich {
public:
    static int soni;
    Hisoblagich() { soni++; }
};

template <typename T>
int Hisoblagich<T>::soni = 0;

int main() {
    Hisoblagich<int> a, b, c;
    Hisoblagich<double> d, e;

    cout << "int soni: " << Hisoblagich<int>::soni << endl;     // 3
    cout << "double soni: " << Hisoblagich<double>::soni << endl; // 2
    return 0;
}
```

`Hisoblagich<int>` va `Hisoblagich<double>` — bular alohida sinflar, shuning uchun ularning `soni` o'zgaruvchilari ham alohida.

#### 5.5. `typedef` va `using` bilan shablon turlarini soddalashtirish

Shablon turlari ko'pincha uzun va o'qishga qiyin bo'ladi. `typedef` va `using` (C++11) yordamida ularni soddalashtirish mumkin:

```cpp
// C++03 usuli — typedef
typedef vector<int> IntVektor;
typedef pair<string, int> YoshJuftlik;

// C++11 usuli — using (afzalroq, chunki shablonlar bilan ham ishlaydi)
using IntVektor = vector<int>;
using YoshJuftlik = pair<string, int>;

// Shablon alias (faqat using bilan mumkin!)
template <typename T>
using Juftliklar = vector<pair<string, T>>;

int main() {
    IntVektor sonlar = {1, 2, 3};
    Juftliklar<int> yoshlar = {{"Ali", 20}, {"Vali", 22}};
    return 0;
}
```

`using` ning `typedef` dan afzalligi shundaki, `using` bilan **shablon aliaslar** ham yaratish mumkin, `typedef` bilan esa bu imkonsiz.

---

### STL bilan bog'liqlik

#### 6.1. STL nima va u shablonlarga qanday asoslangan?

**STL (Standard Template Library)** — C++ standart kutubxonasining asosiy qismi bo'lib, u **to'liq shablonlar asosida** qurilgan. STL dagi har bir konteyner, iterator va algoritm — bular aslida shablon sinf yoki shablon funksiyalardir.

STL ning uchta asosiy tarkibiy qismi:

- **Konteynerlar (Containers):** `vector<T>`, `list<T>`, `map<K,V>`, `set<T>` — bular class shablonlari.
- **Algoritmlar (Algorithms):** `sort()`, `find()`, `count()` — bular funksiya shablonlari.
- **Iteratorlar (Iterators):** Konteyner elementlarini ko'rib chiqish uchun umumlashtirilgan ko'rsatkichlar.

#### 6.2. STL konteynerlari — class shablonlariga misollar

Quyidagi STL konteynerlari aslida bizning o'rgangan class shablonlarimizning professional versiyalaridir:

```cpp
#include <iostream>
#include <vector>
#include <map>
#include <utility> // pair uchun
using namespace std;

int main() {
    // vector<T> — dinamik massiv shabloni
    vector<int> sonlar = {5, 3, 8, 1, 9};
    vector<string> ismlar = {"Ali", "Vali", "Sami"};

    // map<K, V> — kalit-qiymat juftligi shabloni
    map<string, int> yoshlar;
    yoshlar["Ali"] = 20;
    yoshlar["Vali"] = 22;

    // pair<T1, T2> — ikki qiymatli juftlik shabloni
    pair<string, double> talaba = make_pair("Aziz", 4.5);
    cout << talaba.first << ": " << talaba.second << endl;

    return 0;
}
```

#### 6.3. STL algoritmlari — funksiya shablonlariga misollar

STL algoritmlari ham shablonlar asosida ishlaydi. Ular har qanday konteyner va har qanday tur bilan ishlash qobiliyatiga ega:

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> sonlar = {5, 3, 8, 1, 9, 2};

    // sort — funksiya shabloni
    sort(sonlar.begin(), sonlar.end());
    // Natija: 1 2 3 5 8 9

    // find — funksiya shabloni
    auto natija = find(sonlar.begin(), sonlar.end(), 8);
    if (natija != sonlar.end()) {
        cout << "8 topildi!" << endl;
    }

    // count — funksiya shabloni
    vector<string> mevalar = {"olma", "banan", "olma", "anor"};
    int soni = count(mevalar.begin(), mevalar.end(), "olma");
    cout << "Olma soni: " << soni << endl; // 2

    return 0;
}
```

#### 6.4. O'z shablon klassimizni STL uslubida yozish

Endi biz STL dagi `vector` ga o'xshash soddalashtirilgan dinamik massivni o'zimiz yozamiz:

```cpp
#include <iostream>
using namespace std;

template <typename T>
class MiniVector {
    T* data;
    int hajm;     // joriy elementlar soni
    int sigim;    // ajratilgan xotira sig'imi

    void kengaytirish() {
        sigim *= 2;
        T* yangi = new T[sigim];
        for (int i = 0; i < hajm; i++) {
            yangi[i] = data[i];
        }
        delete[] data;
        data = yangi;
    }

public:
    MiniVector() : hajm(0), sigim(4) {
        data = new T[sigim];
    }

    ~MiniVector() {
        delete[] data;
    }

    void push_back(const T& element) {
        if (hajm >= sigim) kengaytirish();
        data[hajm++] = element;
    }

    T& operator[](int index) {
        return data[index];
    }

    int size() const { return hajm; }

    void chiqar() const {
        cout << "[";
        for (int i = 0; i < hajm; i++) {
            cout << data[i];
            if (i < hajm - 1) cout << ", ";
        }
        cout << "]" << endl;
    }
};

int main() {
    MiniVector<int> sonlar;
    sonlar.push_back(10);
    sonlar.push_back(20);
    sonlar.push_back(30);
    sonlar.push_back(40);
    sonlar.push_back(50);  // sig'im avtomatik kengayadi
    sonlar.chiqar();       // [10, 20, 30, 40, 50]

    MiniVector<string> ismlar;
    ismlar.push_back("Ali");
    ismlar.push_back("Vali");
    ismlar.chiqar();       // [Ali, Vali]

    return 0;
}
```

---

### Amaliy loyiha

#### 7.1. `Stack<T>` — universal stek klassi

Stek — bu LIFO (Last In, First Out — Oxirgi kirgan birinchi chiqadi) tamoyili asosida ishlaydigan ma'lumotlar tuzilmasi. Keling, uni shablon sinf sifatida yozamiz:

```cpp
#include <iostream>
#include <string>
using namespace std;

template <typename T, int MaxHajm = 100>
class Stack {
    T elementlar[MaxHajm];
    int tepa;  // stekning eng ustki elementi indeksi

public:
    Stack() : tepa(-1) {}

    bool boshmi() const {
        return tepa == -1;
    }

    bool tolganmi() const {
        return tepa == MaxHajm - 1;
    }

    void push(const T& element) {
        if (tolganmi()) {
            cout << "Xato: Stek to'lgan!" << endl;
            return;
        }
        elementlar[++tepa] = element;
    }

    void pop() {
        if (boshmi()) {
            cout << "Xato: Stek bo'sh!" << endl;
            return;
        }
        tepa--;
    }

    T top() const {
        if (boshmi()) {
            cout << "Xato: Stek bo'sh!" << endl;
            return T(); // default qiymat
        }
        return elementlar[tepa];
    }

    int hajm() const {
        return tepa + 1;
    }

    void chiqar() const {
        cout << "Stek (" << hajm() << " ta): ";
        for (int i = tepa; i >= 0; i--) {
            cout << elementlar[i];
            if (i > 0) cout << " | ";
        }
        cout << endl;
    }
};

int main() {
    cout << "=== int Stek ===" << endl;
    Stack<int, 5> sonStek;
    sonStek.push(10);
    sonStek.push(20);
    sonStek.push(30);
    sonStek.chiqar();      // Stek (3 ta): 30 | 20 | 10
    cout << "Tepa: " << sonStek.top() << endl;  // 30
    sonStek.pop();
    sonStek.chiqar();      // Stek (2 ta): 20 | 10

    cout << "\n=== string Stek ===" << endl;
    Stack<string> satrStek;
    satrStek.push("Salom");
    satrStek.push("Dunyo");
    satrStek.push("C++");
    satrStek.chiqar();     // Stek (3 ta): C++ | Dunyo | Salom

    return 0;
}
```

#### 7.2. `Calculator<T>` — universal kalkulyator

Turli sonli turlar bilan ishlaydigan kalkulyator sinfi:

```cpp
#include <iostream>
#include <cmath>
using namespace std;

template <typename T>
class Calculator {
    T natija;

public:
    Calculator() : natija(T()) {}
    Calculator(T boshlangich) : natija(boshlangich) {}

    Calculator& qoshish(T qiymat) {
        natija += qiymat;
        return *this;  // zanjirli chaqiruv uchun
    }

    Calculator& ayirish(T qiymat) {
        natija -= qiymat;
        return *this;
    }

    Calculator& kopaytirish(T qiymat) {
        natija *= qiymat;
        return *this;
    }

    Calculator& bolish(T qiymat) {
        if (qiymat == T()) {
            cout << "Xato: Nolga bo'lish mumkin emas!" << endl;
            return *this;
        }
        natija /= qiymat;
        return *this;
    }

    T olish() const {
        return natija;
    }

    void tozalash() {
        natija = T();
    }

    void chiqar() const {
        cout << "Natija: " << natija << endl;
    }
};

int main() {
    // int kalkulyator
    Calculator<int> intCalc(100);
    intCalc.qoshish(50).ayirish(30).kopaytirish(2);
    intCalc.chiqar();  // Natija: 240

    // double kalkulyator
    Calculator<double> dblCalc(0);
    dblCalc.qoshish(10.5).kopaytirish(3).ayirish(1.5);
    dblCalc.chiqar();  // Natija: 30

    // Nolga bo'lishni tekshirish
    dblCalc.bolish(0);  // Xato: Nolga bo'lish mumkin emas!

    return 0;
}
```

Bu loyihada **zanjirli chaqiruv** (method chaining) usuli qo'llangan: `qoshish(50).ayirish(30).kopaytirish(2)` — bu har bir metod `*this` ga reference qaytargani uchun ishlaydi.

---

### Xulosa va tavsiyalar

#### 8.1. Shablonlar qachon ishlatilishi kerak, qachon kerak emas

**Ishlating:**

- Bir xil algoritmni turli ma'lumot turlari uchun yozishingiz kerak bo'lganda.
- Ma'lumotlar tuzilmalari (stek, navbat, bog'langan ro'yxat) yaratayotganda.
- Kutubxona yoki qayta ishlatiladigan komponentlar yozayotganda.

**Ishlatmang:**

- Faqat bitta tur bilan ishlash kerak bo'lganda (ortiqcha murakkablik).
- Xato xabarlarini tushunish qiyin bo'lib qolganda (shablon xatolari juda uzun bo'lishi mumkin).
- Kompilyatsiya vaqti muhim bo'lganda (ko'p shablonlar kompilyatsiyani sekinlashtiradi).

#### 8.2. Funksiya vs Class shablonlari — qiyosiy jadval

| **Xususiyat**                | **Funksiya shabloni**           | **Class shabloni**                      |
| ---------------------------- | ------------------------------- | --------------------------------------- |
| **Nima uchun?**              | Bitta funksiyani umumlashtirish | Butun sinfni umumlashtirish             |
| **Tip aniqlash**             | Avtomatik (argument deduction)  | Aniq ko'rsatish kerak (C++17 dan oldin) |
| **Qisman ixtisoslashtirish** | Mumkin emas                     | Mumkin                                  |
| **Default argumentlar**      | C++11 dan boshlab               | Doim mavjud                             |
| **Misol (STL)**              | `sort()`, `find()`, `swap()`    | `vector<T>`, `map<K,V>`, `stack<T>`     |

#### 8.3. Eng ko'p yo'l qo'yiladigan xatolar

1. **Shablon kodini** **`.cpp`** **faylga qo'yish** — linker xatosi kelib chiqadi.
2. **Tip nomuvofiqligini e'tiborsiz qoldirish** — `shablon(int, double)` kabi chaqiruvlar xato beradi.
3. **Default argument bo'lsa ham** **`<>`** **qavslarni unutish** — `Bufer standart;` emas, `Bufer<> standart;` to'g'ri.
4. **Shablon xato xabarlaridan cho'chish** — ularni oxiridan o'qish va "required from here" qatorini topish foydali.
5. **`static`** **a'zolarning har bir instantsiyada alohida ekanini unutish** — `Sinf<int>::soni` va `Sinf<double>::soni` bular ikki xil o'zgaruvchi.

#### 8.4. Mustaqil mashqlar

**1-mashq (oson):** `minimum` va `maximum` shablonlarini yozing. Ularni `int`, `double`, `char` va `string` turlari bilan sinab ko'ring.

**2-mashq (o'rta):** `Massiv<T, N>` shablon sinfini yarating. Unda `qoshish()`, `olish(index)`, `hajm()` va `chiqar()` metodlari bo'lsin. Non-type parametr `N` massiv sig'imini belgilasin.

**3-mashq (murakkab):** `Dictionary<K, V>` shablon sinfini yarating — bu kalit-qiymat juftliklari to'plamidir. Unda `qoshish(kalit, qiymat)`, `qidirish(kalit)`, `ochirish(kalit)` va `chiqar()` metodlarini amalga oshiring.

**4-mashq (qo'shimcha):** `Printer<T>` sinfini `vector<T>` uchun qisman ixtisoslashtirib, vektor elementlarini chiroyli formatda chop etadigan versiyasini yozing.
