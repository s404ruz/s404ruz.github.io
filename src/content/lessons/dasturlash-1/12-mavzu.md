---
title: "Vektorlar va ular ustida amallar"
course: "dasturlash-1"
kind: "mavzu"
number: 12
slug: "12-mavzu"
notionId: "3d1bf1d8-d31f-805c-b899-f5a89892e9d7"
updated: "2026-11-25T16:29:00.000Z"
---

### Mundarija

1. Vektor — dinamik massiv abstraksiyasi — qo‘lda boshqariladigan dinamik massivdan vektorga o‘tish, `#include <vector>`, e’lon qilish va boshlang‘ich qiymat berish usullari, vektorning ichki tuzilishi, xotiraning avtomatik bo‘shatilishi.
2. Hajm va sig‘im — `size()` va `capacity()`, sig‘imning avtomatik kengayishi, qayta ajratishda blokning ko‘chishi, `reserve()`, `shrink_to_fit()`, `clear()` va sig‘im, ko‘rsatkichlarning yaroqsizlanishi.
3. Elementlarga murojaat va ko‘rib chiqish — `[]` va `at()`, `front()`, `back()`, `data()`, indeksli sikl va `size_t` tuzog‘i, diapazonli `for` (qiymat, havola va `const` havola bo‘yicha).
4. Element qo‘shish va o‘chirish — `push_back()`, `pop_back()`, `insert()`, `erase()` va elementlarni surish narxi, `resize()`, `assign()`, `clear()`, `swap()`, sikl ichida xavfsiz o‘chirish.
5. Iterator haqida dastlabki tushuncha — `begin()` va `end()`, `*it`, `++it`, `it - v.begin()`, `auto`, teskari va o‘zgarmas iteratorlar, iterator va ko‘rsatkich, `find`, `count`, `sort`, `reverse` bilan tanishuv.
6. Vektorni funksiyaga uzatish — qiymat, havola va `const` havola bo‘yicha uzatish, nusxalash narxi, funksiyadan vektor qaytarish, ikki o‘lchovli vektor.
7. Vektor va oddiy massivning qiyosi — statik massiv, `new[]` va `vector` ni taqqoslash, bitta masalaning uch xil yechimi, tezlik o‘lchovi, qaysi holatda nimani tanlash.
8. Kompleks amaliy loyiha: “Talabalar reytingi” — parallel vektorlar, funksiyalarga to‘g‘ri uzatish, qidirish, o‘chirish, reyting, to‘liq kod, sinash, mustaqil kompleks topshiriqlar va yakuniy nazorat savollari.

---

## 1-bob. Vektor — dinamik massiv abstraksiyasi

### Bobning maqsadi

Ushbu bobda standart kutubxonadagi `vector` turi bilan tanishamiz. 11-mavzuda biz dinamik massivni qo‘lda boshqardik: `new[]` bilan ajratdik, sig‘im tugaganda yangi blok ochib nusxaladik, oxirida `delete[]` bilan bo‘shatdik. Vektor aynan shu ishlarni o‘zi bajaradi. Bu bobda vektor nima ekanini, uni qanday e’lon qilishni va u xotirada qanday tuzilganini ko‘ramiz.

Bob yakunida talaba vektorni “dinamik massiv + uni boshqaruvchi kod” sifatida tushuntira olishi, vektorni besh xil usulda e’lon qila olishi, vektor obyekti va uning elementlari xotiraning qaysi sohalarida turishini ayta olishi hamda nega vektor bilan `delete[]` yozish kerak emasligini tushuntira olishi kerak.

### 1.1. Qo‘lda boshqaruvdan vektorga

11-mavzuning 5-bobida foydalanuvchi kiritgan sonlarni saqlaydigan, o‘z-o‘zidan kattalashadigan massiv yozgan edik. U uchun bizga to‘rtta narsa kerak bo‘lgan edi:

- blok manzili (`int* a`);
- elementlar soni (`soni`);
- sig‘im (`sigim`);
- `kattalashtir` funksiyasi va oxirida `delete[]`.

Bu to‘rttasini har safar qo‘lda yozish zerikarli va xatoga moyil: bitta `delete[]` unutilsa, xotira sizadi. C++ standart kutubxonasi bu ishni bir marta, puxta va tekshirilgan holda bajarib qo‘ygan. Natija `std::vector` deb ataladi.

**Vektor** — elementlari xotirada ketma-ket joylashadigan, o‘lchami ish vaqtida o‘zgara oladigan va o‘z xotirasini o‘zi boshqaradigan massiv. Boshqacha aytganda, vektor — 11-mavzudagi dinamik massivning “o‘ralgan”, ya’ni ichki tafsilotlari yashirilgan ko‘rinishi. Bunday o‘rash **abstraksiya** deyiladi: biz “nima qilish kerak” (element qo‘shish) bilan shug‘ullanamiz, “qanday qilish” (blok ajratish, nusxalash, bo‘shatish) esa kutubxona zimmasida.

Vektordan foydalanish uchun `<vector>` sarlavhasi ulanadi. To‘liq nomi `std::vector`, lekin `using namespace std;` yozilgan bo‘lsa, `vector` deyish kifoya.

**1-misol. Foydalanuvchi kiritgan sonlarni vektorda saqlash**

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> sonlar;          // bo'sh vektor: hali birorta element yo'q

    int x;
    cout << "Sonlarni kiriting (0 - tugatish):" << endl;
    while (cin >> x && x != 0)
        sonlar.push_back(x);     // oxiriga qo'shish, joy o'zi topiladi

    cout << "Kiritilgan " << sonlar.size() << " ta son: ";
    for (size_t i = 0; i < sonlar.size(); i++)
        cout << sonlar[i] << " ";
    cout << endl;
    return 0;                    // delete[] kerak emas
}
```

Natija (foydalanuvchi `7 3 9 12 5 0` kiritdi):

```text
Sonlarni kiriting (0 - tugatish):
7 3 9 12 5 0
Kiritilgan 5 ta son: 7 3 9 12 5
```

**Tahlil:** 11-mavzudagi 30 qatorlik dastur 15 qatorga qisqardi. `vector<int>` yozuvidagi burchakli qavslar ichida element turi ko‘rsatiladi: `vector<double>`, `vector<string>` va hokazo. `push_back(x)` elementni oxiriga qo‘shadi va joy yetmasa, sig‘imni o‘zi oshiradi. `size()` hozirgi elementlar sonini beradi. Elementga murojaat odatdagidek `sonlar[i]`. Eng muhimi, dastur oxirida `delete[]` yo‘q va u kerak ham emas.

**Eslatma:** `size()` ishorasiz `size_t` turidagi qiymat qaytaradi. Shuning uchun sikl o‘zgaruvchisi ham `size_t` qilib olindi. Agar `int i` yozilsa, kompilyator `-Wall` bilan “ishorali va ishorasiz sonlarni taqqoslash” haqida ogohlantiradi. Bu masala 3-bobda batafsil ko‘riladi.

### 1.2. Vektorni e’lon qilish usullari

Vektorni e’lon qilishning beshta asosiy usuli bor:

| Yozuv                             | Natija                                       |
| --------------------------------- | -------------------------------------------- |
| `vector<int> a;`                  | bo‘sh vektor, `size() == 0`                  |
| `vector<int> b(5);`               | 5 ta element, har biri 0 (son turlari uchun) |
| `vector<int> c(4, 7);`            | 4 ta element, har biri 7                     |
| `vector<int> d = {3, 1, 4};`      | ro‘yxatdagi elementlar                       |
| `vector<int> e(d);` yoki `e = d;` | `d` ning to‘liq nusxasi                      |

**2-misol. Beshta usul bir dasturda**

```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

void chiqar(const string& nom, const vector<int>& v) {
    cout << nom << " (size = " << v.size() << "): ";
    for (size_t i = 0; i < v.size(); i++)
        cout << v[i] << " ";
    cout << endl;
}

int main() {
    vector<int> a;                    // 1) bo'sh
    vector<int> b(5);                 // 2) 5 ta element, hammasi 0
    vector<int> c(4, 7);              // 3) 4 ta element, hammasi 7
    vector<int> d = {3, 1, 4, 1, 5};  // 4) ro'yxat bilan
    vector<int> e(d);                 // 5) d ning nusxasi

    e[0] = 100;                       // nusxani o'zgartiramiz

    chiqar("a", a);
    chiqar("b", b);
    chiqar("c", c);
    chiqar("d", d);
    chiqar("e", e);
    return 0;
}
```

Natija:

```text
a (size = 0): 
b (size = 5): 0 0 0 0 0 
c (size = 4): 7 7 7 7 
d (size = 5): 3 1 4 1 5 
e (size = 5): 100 1 4 1 5
```

**Tahlil:** `e` — `d` ning **mustaqil nusxasi**. `e[0] = 100;` faqat nusxani o‘zgartirdi, `d` esa o‘zgarmadi. Bu oddiy massivdan katta farq: massivni `=` bilan nusxalab bo‘lmas edi (11-mavzu, 1.2-bo‘lim), vektor esa butun mazmunini yangi blokka ko‘chiradi.

**Diqqat:** oddiy va figurali qavslarning farqiga e’tibor bering. `vector<int> v(5, 7);` — beshta 7. `vector<int> v{5, 7};` — ikkita element: 5 va 7. Figurali qavs har doim “mana shu elementlar” degan ma’noni beradi.

**Eslatma:** `vector<string> s(3);` uchta bo‘sh satr yaratadi. Har qanday tur uchun `vector<T> v(n);` elementlarni shu turning “standart” qiymati bilan to‘ldiradi: sonlar uchun 0, satrlar uchun bo‘sh satr.

### 1.3. Vektor ichida nima bor?

Vektor obyektining o‘zi juda kichik. GCC va Clang kutubxonalarida u uchta ko‘rsatkichdan iborat:

```text
  vector<int> v  (stekda, 24 bayt)
 ┌──────────────────┐
 │ boshi        ────┼────► ┌────┬────┬────┬────┬────┬────┐
 │ oxiri        ────┼──┐   │ 10 │ 20 │ 30 │    │    │    │   uyumdagi blok
 │ sig‘im oxiri ────┼─┐│   └────┴────┴────┴────┴────┴────┘
 └──────────────────┘ ││                  ▲              ▲
                      │└──────────────────┘              │
                      └──────────────────────────────────┘
       size = oxiri - boshi = 3,   capacity = sig‘im oxiri - boshi = 6
```

- **boshi** — uyumdagi blokning birinchi elementi manzili (11-mavzudagi `int* a`);
- **oxiri** — oxirgi haqiqiy elementdan keyingi joy (2-bobdagi `end`);
- **sig‘im oxiri** — ajratilgan blokning tugash joyi.

`size()` va `capacity()` alohida saqlanmaydi, ular ko‘rsatkichlar ayirmasidan hisoblanadi. Bu 11-mavzudagi `end - begin` qoidasining aynan o‘zi.

**3-misol. Vektor obyekti va uning ma’lumotlari**

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> kichik = {1, 2, 3};
    vector<int> katta(1000000, 5);
    vector<double> d(10);

    cout << "sizeof(vector<int>) kichik: " << sizeof(kichik) << " bayt" << endl;
    cout << "sizeof(vector<int>) katta:  " << sizeof(katta) << " bayt" << endl;
    cout << "sizeof(vector<double>):     " << sizeof(d) << " bayt" << endl;

    cout << "kichik obyektining manzili:  " << &kichik << "  (stek)" << endl;
    cout << "kichik ma'lumotlari manzili: " << kichik.data() << "  (uyum)" << endl;
    cout << "&kichik[0]:                  " << &kichik[0] << endl;
    return 0;
}
```

Natija (namunaviy, 64 bitli Linux, GCC):

```text
sizeof(vector<int>) kichik: 24 bayt
sizeof(vector<int>) katta:  24 bayt
sizeof(vector<double>):     24 bayt
kichik obyektining manzili:  0x7ffda1ae3af0  (stek)
kichik ma'lumotlari manzili: 0x55e036e842b0  (uyum)
&kichik[0]:                  0x55e036e842b0
```

**Tahlil:** 3 ta elementli ham, 1 million elementli ham vektor 24 bayt egallaydi: bu uchta 8 baytlik ko‘rsatkich. Elementlarning o‘zi obyekt ichida emas, uyumda turadi. `data()` metodi shu blokning manzilini qaytaradi va u `&kichik[0]` bilan bir xil. Obyekt esa (`0x7ffd...`) stekda, chunki u oddiy lokal o‘zgaruvchi.

**Eslatma:** 24 bayt — GCC va Clang uchun. Standart vektorning ichki tuzilishini belgilamaydi, Microsoft Visual C++ da sozlamalarga qarab o‘lcham boshqacha bo‘lishi mumkin. Lekin g‘oya hamma joyda bir xil: kichik “boshqaruvchi” obyekt va uyumdagi uzluksiz blok.

### 1.4. Xotira o‘z-o‘zidan bo‘shatiladi

Vektor obyekti yo‘qolganda (masalan, funksiya yoki `{ }` blok tugaganda) u uyumdagi blokni avtomatik bo‘shatadi. Buning uchun C++ da maxsus mexanizm bor: obyekt yo‘q bo‘lish paytida chaqiriladigan funksiya, **destruktor**. Destruktorlar keyingi kurslarda o‘rganiladi. Hozircha bitta qoidani bilish yetarli: **vektor qayerda yaratilgan bo‘lsa, o‘sha blok tugaganda uning xotirasi qaytariladi**.

**4-misol. Xotira blokdan chiqqanda qaytariladi**

```cpp
#include <iostream>
#include <fstream>
#include <string>
#include <vector>
using namespace std;

long rss_kb() {   // 11-mavzudagi funksiya: jarayonning haqiqiy xotirasi
    ifstream f("/proc/self/status");
    string kalit;
    long qiymat;
    while (f >> kalit) {
        if (kalit == "VmRSS:") { f >> qiymat; return qiymat; }
        getline(f, kalit);
    }
    return -1;
}

int main() {
    cout << "Boshida:          " << rss_kb() << " KB" << endl;
    {
        vector<int> v(10000000, 1);   // 10 mln int = ~40 MB
        cout << "Blok ichida:      " << rss_kb() << " KB" << endl;
    }                                  // v shu yerda yo'qoladi
    cout << "Blokdan keyin:    " << rss_kb() << " KB" << endl;
    return 0;
}
```

Natija (namunaviy, Linux):

```text
Boshida:          3392 KB
Blok ichida:      42520 KB
Blokdan keyin:    3456 KB
```

**Tahlil:** 10 million `int` ~40 MB ni tashkil qiladi. Blok ichida jarayon xotirasi shuncha o‘sdi. Blok tugaganda `v` yo‘qoldi, destruktor esa uyumdagi blokni bo‘shatdi va xotira boshlang‘ich holatga qaytdi. Bizdan hech qanday `delete[]` talab qilinmadi. 11-mavzuning 6-bobidagi sizish misoli bilan solishtiring: u yerda xotira faqat o‘sib borar edi.

**Apparat darajasida:** 40 MB kabi katta bloklarni glibc allokatori to‘g‘ridan-to‘g‘ri operatsion tizimdan (`mmap` orqali) oladi va bo‘shatilganda darhol qaytaradi. Shuning uchun RSS deyarli boshlang‘ich qiymatga tushdi. Kichik bloklar esa allokator ichida qayta ishlatish uchun saqlanib qoladi va RSS da bunday keskin pasayish ko‘rinmasligi mumkin.

**Diqqat: keng tarqalgan xatolar**

- `#include <vector>` ni unutish. Kompilyator `vector` nomini tanimaydi.
- `vector<int> v(5, 7);` va `vector<int> v{5, 7};` ni adashtirish.
- Bo‘sh vektorga (`vector<int> v;`) `v[0] = 1;` deb yozish. Bo‘sh vektorda 0-element yo‘q: avval `push_back` yoki `vector<int> v(n);` kerak.
- `sizeof(v)` ni elementlar hajmi deb o‘ylash. U doim 24 (vektor obyekti), elementlar soni `v.size()`.
- Vektor bilan `delete` yoki `delete[]` ishlatishga urinish. Vektor xotirasini faqat vektorning o‘zi boshqaradi.

### Bob bo‘yicha xulosa

Vektor — standart kutubxonadagi dinamik massiv. U 11-mavzuda qo‘lda yozilgan barcha ishni — blok ajratish, sig‘imni kuzatish, kattalashtirish va bo‘shatishni — o‘zi bajaradi. Vektor besh asosiy usulda e’lon qilinadi: bo‘sh, o‘lcham bilan, o‘lcham va qiymat bilan, ro‘yxat bilan va boshqa vektordan nusxa olib. Vektor obyekti kichik (GCC da 24 bayt) bo‘lib, uchta ko‘rsatkich saqlaydi, elementlar esa uyumdagi uzluksiz blokda turadi. Obyekt yo‘qolganda blok avtomatik bo‘shatiladi, shuning uchun vektor bilan xotira sizishi deyarli mumkin emas.

### Nazorat savollari

1. Vektor 11-mavzudagi qo‘lda boshqariladigan dinamik massivning qaysi ishlarini o‘z zimmasiga oladi?
2. “Abstraksiya” deganda nima tushuniladi? Vektor misolida tushuntiring.
3. `vector<int> a(3);`, `vector<int> b(3, 1);` va `vector<int> c{3, 1};` qanday vektorlar yaratadi?
4. Nega 3 elementli va 1 million elementli vektorning `sizeof` qiymati bir xil?
5. Vektor obyekti va uning elementlari xotiraning qaysi sohalarida joylashadi?
6. Nega vektor ishlatganda `delete[]` yozish kerak emas? Vektorning xotirasi qachon bo‘shatiladi?

### Amaliy topshiriqlar

**1-topshiriq.** Foydalanuvchidan `n` ni so‘rang, `vector<double> v(n);` yarating va klaviaturadan to‘ldiring. Elementlarning o‘rtacha qiymatini chiqaring.

**2-topshiriq.** `vector<string>` yordamida foydalanuvchi “stop” so‘zini kiritguncha so‘zlarni yig‘ing. Keyin so‘zlarni teskari tartibda chiqaring.

**3-topshiriq.** `vector<int> a = {1, 2, 3};` yarating, `vector<int> b = a;` deb nusxalang va `b` ga yana ikki element qo‘shing. Ikkala vektorning hajmini va elementlarini chiqarib, ular mustaqil ekanini ko‘rsating.

**4-topshiriq.** 3-misolni `vector<char>`, `vector<long long>` va `vector<string>` uchun takrorlang. `sizeof` natijalarini yozib, xulosa chiqaring.

**5-topshiriq.** 11-mavzuning 5-bobidagi 3-misolni (kattalashadigan massiv) vektor bilan qayta yozing. Ikkala dastur qatorlari sonini va ulardagi xavfli joylar (unutilishi mumkin bo‘lgan amallar) sonini solishtiring.

**6-topshiriq.** 4-misolni o‘zgartiring: blok ichida vektor o‘rniga `int* p = new int[10000000];` yarating, uni sikl bilan 1 ga to‘ldiring va `delete[]` yozmang. Blokdan keyingi RSS qanday bo‘ldi? Natijani 4-misol bilan solishtirib tushuntiring.

## 2-bob. Hajm va sig‘im

### Bobning maqsadi

Ushbu bobda vektorning ikki asosiy o‘lchami — hajm (`size`) va sig‘im (`capacity`) o‘rganiladi. Sig‘im qanday qoida bilan kengayishi real dasturda o‘lchab ko‘riladi, qayta ajratish paytida xotirada nima sodir bo‘lishi va bu nima uchun eski ko‘rsatkichlarni yaroqsiz qilishi tushuntiriladi.

Bob yakunida talaba hajm va sig‘imni farqlay olishi, sig‘imning ikki barobar kengayishini kuzata olishi, `reserve()` qachon foydali ekanini bilishi, `clear()` va `shrink_to_fit()` sig‘imga qanday ta’sir qilishini ayta olishi hamda vektor elementlariga olingan ko‘rsatkich qachon yaroqsiz bo‘lishini tushuntira olishi kerak.

### 2.1. `size()` va `capacity()`

11-mavzuda ikki xil o‘lchamni ajratgan edik: `soni` va `sigim`. Vektorda ular metodlar orqali olinadi:

| Metod        | Ma’nosi                                    | 11-mavzudagi nomi |
| ------------ | ------------------------------------------ | ----------------- |
| `size()`     | vektorda hozir nechta element bor          | `soni`            |
| `capacity()` | qayta ajratmasdan nechta elementga joy bor | `sigim`           |
| `empty()`    | `size() == 0` mi                           | `soni == 0`       |

Har doim `size() <= capacity()`. Elementlarga faqat `0` dan `size() - 1` gacha indekslar bilan murojaat qilinadi. `size()` dan `capacity()` gacha bo‘lgan joy ajratilgan, lekin u yerda hali element yo‘q.

### 2.2. Sig‘imning avtomatik kengayishi

`push_back` chaqirilganda `size() == capacity()` bo‘lsa, vektor 11-mavzudagi to‘rt qadamni bajaradi: kattaroq yangi blok ajratadi, elementlarni ko‘chiradi, eski blokni bo‘shatadi va ichki ko‘rsatkichlarni yangilaydi. Bu jarayon **qayta ajratish** (reallocation) deyiladi.

**1-misol. Sig‘im qanday o‘sadi?**

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v;
    size_t oldingi = v.capacity();
    cout << "Boshida: size = 0, capacity = " << oldingi << endl;

    for (int i = 1; i <= 100; i++) {
        v.push_back(i);
        if (v.capacity() != oldingi) {
            cout << "size = " << v.size()
                 << "\tcapacity = " << v.capacity()
                 << "\tdata() = " << v.data() << endl;
            oldingi = v.capacity();
        }
    }
    return 0;
}
```

Natija (namunaviy, GCC):

```text
Boshida: size = 0, capacity = 0
size = 1	capacity = 1	data() = 0x5637b79f72c0
size = 2	capacity = 2	data() = 0x5637b79f72e0
size = 3	capacity = 4	data() = 0x5637b79f72c0
size = 5	capacity = 8	data() = 0x5637b79f7300
size = 9	capacity = 16	data() = 0x5637b79f7330
size = 17	capacity = 32	data() = 0x5637b79f7380
size = 33	capacity = 64	data() = 0x5637b79f7410
size = 65	capacity = 128	data() = 0x5637b79f7520
```

**Tahlil:** 100 ta `push_back` davomida sig‘im atigi 8 marta o‘zgardi: 1, 2, 4, 8, 16, 32, 64, 128. GCC kutubxonasi sig‘imni har safar **ikki barobar** oshiradi. Bu 11-mavzuning 5.3-bo‘limida tanlagan strategiyamizning aynan o‘zi. Microsoft Visual C++ kutubxonasi esa sig‘imni 1,5 barobar oshiradi. Standart aniq koeffitsiyentni belgilamaydi, faqat `push_back` ning o‘rtacha narxi o‘zgarmas bo‘lishini talab qiladi.

Har bir qayta ajratishda `data()` manzili o‘zgardi: elementlar **yangi blokka ko‘chdi**. Qiziq holat: `size = 3` da blok yana `...72c0` manziliga qaytdi. Bu tasodif emas: `size = 2` ga o‘tishda birinchi blok bo‘shatilgan edi va allokator 16 baytlik yangi so‘rovni aynan shu bo‘sh joyga joylashtirdi (11-mavzu, 4.5-bo‘lim).

**Apparat darajasida: qayta ajratish narxi**

Qayta ajratishda barcha elementlar nusxalanadi. 1 million `int` li vektor 2 millionga kengaysa, 4 MB ma’lumot bir joydan ikkinchi joyga ko‘chiriladi. Zamonaviy kompyuterda bu taxminan 1 ms. Ammo ikki barobar strategiya tufayli bunday qimmat qadamlar juda kam uchraydi: 1 million element qo‘shish davomida jami ~2 million element ko‘chiriladi, ya’ni har bir elementga o‘rtacha 2 ta nusxalash to‘g‘ri keladi.

### 2.3. `reserve()`: oldindan joy so‘rash

Agar elementlar soni oldindan taxminan ma’lum bo‘lsa, `reserve(n)` bilan sig‘imni bir marta ajratib qo‘yish mumkin. `reserve` elementlar yaratmaydi, `size()` o‘zgarmaydi, faqat `capacity()` kamida `n` ga yetkaziladi.

**2-misol. Qayta ajratishlar sonini sanash**

```cpp
#include <iostream>
#include <vector>
using namespace std;

int qayta_ajratishlar(bool zaxira) {
    vector<int> v;
    if (zaxira)
        v.reserve(1000000);          // oldindan joy so'raymiz
    int soni = 0;
    const int* oldingi = v.data();
    for (int i = 0; i < 1000000; i++) {
        v.push_back(i);
        if (v.data() != oldingi) {   // blok ko'chdi
            soni++;
            oldingi = v.data();
        }
    }
    return soni;
}

int main() {
    cout << "reserve siz: " << qayta_ajratishlar(false) << " marta qayta ajratildi" << endl;
    cout << "reserve bilan: " << qayta_ajratishlar(true) << " marta qayta ajratildi" << endl;
    return 0;
}
```

Natija:

```text
reserve siz: 21 marta qayta ajratildi
reserve bilan: 0 marta qayta ajratildi
```

**Tahlil:** 1 million elementga yetish uchun sig‘im 1, 2, 4, ..., 1 048 576 bo‘lib 21 marta o‘zgardi ($2^{20} = 1048576$). `reserve(1000000)` dan keyin esa birorta ham qayta ajratish bo‘lmadi: barcha elementlar bitta blokka, ko‘chirilmasdan yozildi. Hisoblash uchun `data()` manzilining o‘zgarishini kuzatdik, chunki har bir qayta ajratish blokni yangi joyga ko‘chiradi.

**Muhim:** `reserve` faqat tezlikni oshiradi, dastur mantiqiga ta’sir qilmaydi. Kichik va o‘rta vektorlarda uni yozmasangiz ham bo‘ladi. Katta hajmlarda va elementlar soni aniq ma’lum bo‘lganda foydali.

### 2.4. `clear()`, `shrink_to_fit()`, `resize()` va sig‘im

Bu metodlar `size` va `capacity` ga turlicha ta’sir qiladi.

**3-misol. Hajm va sig‘imning o‘zgarishi**

```cpp
#include <iostream>
#include <vector>
using namespace std;

void holat(const char* izoh, const vector<int>& v) {
    cout << izoh << "\tsize = " << v.size() << ", capacity = " << v.capacity() << endl;
}

int main() {
    vector<int> v(1000, 1);
    holat("Boshida:", v);

    v.clear();                 // elementlar yo'q, lekin blok qoladi
    holat("clear():", v);

    v.shrink_to_fit();         // ortiqcha joyni qaytarishni so'raymiz
    holat("shrink_to_fit():", v);

    v.reserve(50);             // faqat sig'im, elementlar yo'q
    holat("reserve(50):", v);

    v.resize(10);              // 10 ta haqiqiy element (0 bilan)
    holat("resize(10):", v);
    return 0;
}
```

Natija (GCC):

```text
Boshida:	size = 1000, capacity = 1000
clear():	size = 0, capacity = 1000
shrink_to_fit():	size = 0, capacity = 0
reserve(50):	size = 0, capacity = 50
resize(10):	size = 10, capacity = 50
```

**Tahlil:**

- `clear()` barcha elementlarni o‘chirdi, lekin blok qoldi: sig‘im 1000. Vektor yana to‘ldirilganda qayta ajratish shart bo‘lmaydi.
- `shrink_to_fit()` ortiqcha joyni qaytarishni **so‘raydi**. Standart bu so‘rovni bajarishni majbur qilmaydi, lekin GCC uni bajardi va sig‘im 0 ga tushdi.
- `reserve(50)` sig‘imni oshirdi, ammo element qo‘shmadi.
- `resize(10)` esa haqiqiy 10 ta element yaratdi (0 qiymat bilan). Endi `v[0]` dan `v[9]` gacha murojaat qilish mumkin.

**Diqqat:** `reserve` va `resize` ni adashtirmang. `reserve(10)` dan keyin `v[5] = 1;` yozish xato: `size()` hali 0, demak 5-element yo‘q. Joy ajratilgan bo‘lsa ham, element yaratilmagan.

### 2.5. Qayta ajratish va ko‘rsatkichlarning yaroqsizlanishi

Qayta ajratishda eski blok bo‘shatiladi. Demak, vektor elementlariga oldin olingan har qanday ko‘rsatkich, havola yoki iterator (5-bob) **osilib qoladi**. Bu 11-mavzuning 6.3-bo‘limidagi xatoning vektordagi ko‘rinishi.

**4-misol.** **`push_back`** **dan keyin eski ko‘rsatkich**

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {10, 20, 30};      // size = 3, capacity = 3
    int* p = &v[0];                    // birinchi elementga ko'rsatkich

    cout << "Oldin: *p = " << *p << ", data() = " << v.data() << endl;
    v.push_back(40);                   // sig'im yetmaydi: blok ko'chadi
    cout << "Keyin: data() = " << v.data() << endl;
    cout << "*p = " << *p << endl;     // xato: p eski blokni ko'rsatadi
    return 0;
}
```

Oddiy ishga tushirishdagi natija (namunaviy):

```text
Oldin: *p = 10, data() = 0x563011a862b0
Keyin: data() = 0x563011a872e0
*p = 1661016710
```

AddressSanitizer bilan (qisqartirilgan):

```text
==347==ERROR: AddressSanitizer: heap-use-after-free on address 0x502000000010
READ of size 4 at 0x502000000010 thread T0
    #0 0x561ce55dc7e8 in main e08.cpp:12

0x502000000010 is located 0 bytes inside of 12-byte region
freed by thread T0 here:
    #0 0x7f05ecaff5e8 in operator delete(void*, unsigned long)
    ...
    #4 0x561ce55ddbae in std::vector<int>::_M_realloc_insert<int>(...)
```

**Tahlil:** `v` 3 ta element va 3 ta sig‘im bilan yaratildi. To‘rtinchi element qo‘shilganda blok ko‘chdi: `data()` boshqa manzilga o‘tdi. `p` esa eski blokni ko‘rsatishda davom etdi va u yerda tasodifiy qiymat chiqdi. AddressSanitizer hisoboti xatoning aniq sababini ko‘rsatdi: blok vektorning ichki `_M_realloc_insert` funksiyasida, ya’ni qayta ajratish paytida bo‘shatilgan.

**Muhim:** vektor elementiga olingan ko‘rsatkich yoki havolani vektor o‘lchamini o‘zgartiradigan amaldan (`push_back`, `insert`, `resize`, `reserve`) keyin ishlatmang. Kerak bo‘lsa, ko‘rsatkich o‘rniga **indeksni** saqlang: indeks qayta ajratishdan keyin ham to‘g‘ri elementni bildiradi.

**Diqqat: keng tarqalgan xatolar**

- `size()` va `capacity()` ni adashtirish. Sikllar doim `size()` gacha yuradi.
- `reserve(n)` dan keyin elementlarga `[]` bilan yozish. Element yaratish uchun `resize(n)` yoki `push_back` kerak.
- `clear()` xotirani bo‘shatadi deb o‘ylash. U faqat elementlarni o‘chiradi, sig‘im saqlanadi.
- Vektor elementiga ko‘rsatkich saqlab, keyin vektorga element qo‘shish.
- Sig‘im aniq 2 barobar o‘sadi deb hisoblab, kodni shunga bog‘lash. Koeffitsiyent kutubxonaga qarab farq qiladi.

### Bob bo‘yicha xulosa

Vektorning hajmi (`size`) — undagi elementlar soni, sig‘imi (`capacity`) — qayta ajratmasdan sig‘adigan elementlar soni. Sig‘im tugaganda vektor kattaroq blok ajratadi, elementlarni ko‘chiradi va eski blokni bo‘shatadi. GCC sig‘imni ikki barobar oshiradi, shuning uchun qayta ajratishlar kam uchraydi va `push_back` o‘rtacha o‘zgarmas vaqt oladi. `reserve` sig‘imni oldindan ajratadi, `clear` elementlarni o‘chiradi, lekin sig‘imni saqlaydi, `shrink_to_fit` ortiqcha joyni qaytarishni so‘raydi. Qayta ajratishda blok ko‘chgani uchun elementlarga olingan eski ko‘rsatkichlar yaroqsiz bo‘ladi.

### Nazorat savollari

1. `size()` va `capacity()` ning farqi nima? Qaysi biri har doim kattaroq yoki teng?
2. Qayta ajratish nima va u qaysi to‘rt qadamdan iborat?
3. 1-misol natijasida nega `data()` manzili ba’zan oldingi qiymatiga qaytadi?
4. `reserve(100)` va `resize(100)` o‘rtasidagi farqni tushuntiring.
5. `clear()` dan keyin `capacity()` nimaga teng bo‘ladi? Nega?
6. Nega vektor elementiga olingan ko‘rsatkich `push_back` dan keyin yaroqsiz bo‘lishi mumkin? Bu xatodan qanday saqlanish mumkin?

### Amaliy topshiriqlar

**1-topshiriq.** 1-misolni 1000 ta element uchun ishga tushiring va har bir qayta ajratishda ko‘chirilgan elementlar sonini (`size() - 1`) yig‘ib boring. Jami ko‘chirishlar soni 2000 dan kam ekanini tekshiring.

**2-topshiriq.** Foydalanuvchidan `n` ni so‘rang, `reserve(n)` chaqiring va `n` ta son kiriting. Kiritish davomida `capacity()` o‘zgarmaganini dastur o‘zi tekshirib, natijasini chiqarsin.

**3-topshiriq.** `vector<int> v(10);` va `vector<int> w; w.reserve(10);` yarating. Ikkala vektor uchun `size()`, `capacity()` ni chiqaring va `push_back(1)` dan keyin qaysi indeksga element yozilganini aniqlang.

**4-topshiriq.** 3-misolga `v.push_back(1);` ni `clear()` dan keyin qo‘shing. Sig‘im qanday bo‘ldi? Keyin `shrink_to_fit()` dan keyin yana `push_back(1)` qilib, sig‘imni solishtiring.

**5-topshiriq.** 4-misoldagi xatoni ikki usulda tuzating: (a) ko‘rsatkich o‘rniga indeks saqlab; (b) `push_back` dan oldin `reserve(10)` chaqirib. Ikkinchi usul nega ishlashini va nega u xavfliroq ekanini izohda yozing.

**6-topshiriq.** 2-misolni `vector<double>` va `vector<string>` uchun takrorlang. Qayta ajratishlar soni element turiga bog‘liqmi? Natijani tushuntiring.

## 3-bob. Elementlarga murojaat va ko‘rib chiqish

### Bobning maqsadi

Ushbu bobda vektor elementlarini o‘qish va o‘zgartirish usullari o‘rganiladi: `[]` operatori, chegarani tekshiradigan `at()` metodi, `front()`, `back()` va `data()`. Vektorni ko‘rib chiqishning ikki asosiy yo‘li — indeksli sikl va diapazonli `for` sikli ko‘riladi, ulardagi keng tarqalgan tuzoqlar real natijalar bilan ko‘rsatiladi.

Bob yakunida talaba `[]` va `at()` ning farqini va har birining narxini tushuntira olishi, bo‘sh vektorda `size() - 1` nega xavfli ekanini bilishi, diapazonli `for` siklini qiymat, havola va `const` havola bo‘yicha to‘g‘ri tanlay olishi hamda vektorni ko‘rsatkich kutadigan funksiyaga `data()` orqali uzata olishi kerak.

### 3.1. `[]` va `at()`

Vektor elementiga ikki usulda murojaat qilish mumkin:

| Yozuv     | Chegara tekshiruvi | Noto‘g‘ri indeksda                                 |
| --------- | ------------------ | -------------------------------------------------- |
| `v[i]`    | yo‘q               | aniqlanmagan xatti-harakat (oddiy massivdagi kabi) |
| `v.at(i)` | bor                | `std::out_of_range` istisnosi                      |

**1-misol. Chegaradan tashqaridagi indeks**

```cpp
#include <iostream>
#include <vector>
#include <stdexcept>    // out_of_range
using namespace std;

int main() {
    vector<int> v = {100, 200, 300};

    cout << "v[1] = " << v[1] << ", v.at(1) = " << v.at(1) << endl;

    try {
        cout << v.at(5) << endl;          // chegara tekshiriladi
    } catch (const out_of_range& e) {
        cout << "at(5) xatosi: " << e.what() << endl;
    }

    cout << "v[5] = " << v[5] << endl;    // tekshirilmaydi: aniqlanmagan xatti-harakat
    return 0;
}
```

Natija (namunaviy):

```text
v[1] = 200, v.at(1) = 200
at(5) xatosi: vector::_M_range_check: __n (which is 5) >= this->size() (which is 3)
v[5] = 0
```

AddressSanitizer bilan oxirgi qator o‘rniga:

```text
==412==ERROR: AddressSanitizer: heap-buffer-overflow on address 0x502000000024
READ of size 4 at 0x502000000024 thread T0
    #0 0x55c000b1b81a in main e09.cpp:17
```

**Tahlil:** to‘g‘ri indeksda ikkala usul bir xil natija berdi. `at(5)` esa indeksni `size()` bilan taqqosladi va `out_of_range` istisnosini yuzaga keltirdi. Istisnoni `try` / `catch` bilan ushladik va dastur davom etdi. Istisnolar 13-mavzuda batafsil o‘rganiladi. `v[5]` esa hech narsani tekshirmadi: blokdan tashqaridagi baytlarni o‘qidi va `0` chiqardi. Bu qiymat tasodifiy. AddressSanitizer buni `heap-buffer-overflow` deb aniqladi.

**Muhim:** vektor ham `[]` bilan murojaatda chegarani tekshirmaydi. “Vektor xavfsiz” degani — u xotirani o‘zi boshqaradi, degani. Lekin noto‘g‘ri indeks bilan `[]` ishlatsangiz, oddiy massivdagi kabi aniqlanmagan xatti-harakat yuzaga keladi.

**Apparat darajasida:** **`at()`** **narxi**

`at(i)` har murojaatda bitta qo‘shimcha taqqoslash (`i < size()`) va shartli o‘tish bajaradi. Zamonaviy protsessor bu shartning natijasini oldindan taxmin qiladi (bu **shartli o‘tishni bashorat qilish**, branch prediction deyiladi). Indeks deyarli har doim to‘g‘ri bo‘lgani uchun taxmin ham deyarli har doim to‘g‘ri chiqadi va tekshiruv amalda bepul bo‘ladi. 7-bobda buni o‘lchab ko‘ramiz. Shuning uchun foydalanuvchi kiritgan yoki tekshirilmagan indekslar bilan ishlaganda `at()` ni tanlang.

### 3.2. `front()`, `back()` va `data()`

**2-misol. Birinchi va oxirgi element, ichki blok manzili**

```cpp
#include <iostream>
#include <vector>
using namespace std;

// 11-mavzudagi uslubdagi funksiya: ko'rsatkich va o'lcham oladi
int yigindi(const int* a, int n) {
    int s = 0;
    for (int i = 0; i < n; i++)
        s += a[i];
    return s;
}

int main() {
    vector<int> v = {4, 8, 15, 16, 23, 42};

    cout << "front() = " << v.front() << endl;   // v[0]
    cout << "back()  = " << v.back() << endl;    // v[v.size() - 1]

    v.front() = 1;                               // havola qaytaradi, o'zgartirsa bo'ladi
    v.back() = 2;

    // data() ichki blok manzilini beradi
    cout << "Yig'indi: " << yigindi(v.data(), v.size()) << endl;
    return 0;
}
```

Natija:

```text
front() = 4
back()  = 42
Yig'indi: 65
```

**Tahlil:** `front()` va `back()` birinchi va oxirgi elementga **havola** qaytaradi, shuning uchun ular orqali qiymatni o‘zgartirish ham mumkin. Yig‘indi `1 + 8 + 15 + 16 + 23 + 2 = 65`: birinchi va oxirgi element almashtirilgan. `data()` uyumdagi blok manzilini (`int*`) beradi. Shu tufayli vektorni 11-mavzuda yozilgan, ko‘rsatkich va o‘lcham oladigan funksiyalarga bemalol uzatish mumkin.

**Diqqat:** bo‘sh vektorda `front()` va `back()` ni chaqirish aniqlanmagan xatti-harakat. Avval `empty()` bilan tekshiring.

### 3.3. Indeksli sikl va `size_t` tuzog‘i

`size()` `size_t` turidagi qiymat qaytaradi. Bu **ishorasiz** butun son turi: u manfiy bo‘la olmaydi. 64 bitli tizimda uning qiymatlari 0 dan $2^{64} - 1$ gacha. Ishorasiz sonlarda 0 dan 1 ni ayirsak, natija manfiy emas, eng katta qiymat bo‘ladi.

**3-misol. Bo‘sh vektorda** **`size() - 1`**

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v;                       // bo'sh vektor

    cout << "v.size()     = " << v.size() << endl;
    cout << "v.size() - 1 = " << v.size() - 1 << endl;   // ishorasiz tur!

    // Xato: oxirgi indeksgacha "ehtiyotkorlik bilan" yurish
    for (size_t i = 0; i <= v.size() - 1; i++) {
        cout << v[i] << endl;            // bo'sh vektorda ham bajariladi
        if (i == 2) break;               // namunada to'xtatib qo'yamiz
    }
    return 0;
}
```

Natija:

```text
v.size()     = 0
v.size() - 1 = 18446744073709551615
Segmentation fault
```

**Tahlil:** bo‘sh vektorda `v.size() - 1` −1 emas, balki $2^{64} - 1$ ga teng bo‘ldi. Shuning uchun `i <= v.size() - 1` sharti `i = 0` da rost bo‘ldi va bo‘sh vektordan `v[0]` o‘qishga urinildi. Bo‘sh vektorda blok umuman yo‘q (`data()` `nullptr` ga teng), shuning uchun murojaat 0 manziliga tushdi va dastur `Segmentation fault` bilan to‘xtadi.

**Apparat darajasida:** protsessor uchun ishorali va ishorasiz sonlar bir xil bitlar. 0 dan 1 ni ayirganda 64 ta bitning hammasi 1 ga aylanadi. Bu bitlar ishorali son sifatida o‘qilsa −1, ishorasiz son sifatida o‘qilsa $2^{64} - 1$. Qaysi biri ekanini faqat tur belgilaydi.

**Muhim:** indeksli siklni doim `i < v.size()` ko‘rinishida yozing, `i <= v.size() - 1` ko‘rinishida emas. Teskari tartibda yurish kerak bo‘lsa, quyidagi shakl xavfsiz:

```cpp
for (size_t i = v.size(); i > 0; i--)
    cout << v[i - 1] << " ";
```

### 3.4. Diapazonli `for` sikli

C++11 dan boshlab barcha elementlarni ko‘rib chiqish uchun qisqa yozuv bor:

```cpp
for (int x : v)
    cout << x << " ";
```

Buni “`v` dagi har bir `x` uchun” deb o‘qiladi. Indeks ham, `size()` ham kerak emas, chegaradan chiqish xatosi ham bo‘lmaydi. Ammo sikl o‘zgaruvchisining turi muhim.

**4-misol. Qiymat, havola va** **`const`** **havola bo‘yicha**

```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    vector<int> ballar = {70, 85, 90};

    for (int b : ballar)        // qiymat bo'yicha: b — nusxa
        b += 5;
    cout << "Qiymat bo'yicha: ";
    for (int b : ballar) cout << b << " ";
    cout << endl;

    for (int& b : ballar)       // havola bo'yicha: b — asl element
        b += 5;
    cout << "Havola bo'yicha: ";
    for (int b : ballar) cout << b << " ";
    cout << endl;

    vector<string> ismlar = {"Ali", "Dilnoza", "Jasur"};
    for (const string& ism : ismlar)   // nusxasiz va o'zgartirmasdan o'qish
        cout << ism << " (" << ism.size() << " harf)" << endl;
    return 0;
}
```

Natija:

```text
Qiymat bo'yicha: 70 85 90 
Havola bo'yicha: 75 90 95 
Ali (3 harf)
Dilnoza (7 harf)
Jasur (5 harf)
```

**Tahlil:** birinchi siklda `b` har bir elementning **nusxasi** edi: `b += 5` nusxani o‘zgartirdi, vektor o‘zgarmadi. Ikkinchi siklda `int& b` — asl elementga havola, shuning uchun ballar haqiqatan oshdi. Uchinchi siklda `const string& ism` satrlarni nusxalamasdan o‘qidi va tasodifan o‘zgartirishdan himoya qildi.

| Yozuv                       | Qachon ishlatiladi                                      |
| --------------------------- | ------------------------------------------------------- |
| `for (int x : v)`           | kichik turlar (`int`, `double`, `char`) ni faqat o‘qish |
| `for (int& x : v)`          | elementlarni o‘zgartirish                               |
| `for (const string& s : v)` | katta turlar (`string`, ichki vektor) ni faqat o‘qish   |

Diapazonli `for` da indeks yo‘q. Agar element bilan birga uning raqami ham kerak bo‘lsa (masalan, “3-talaba”), indeksli sikl ishlatiladi.

**Diqqat: keng tarqalgan xatolar**

- Noma’lum indeks bilan `[]` ishlatish. Tekshirilmagan indeks uchun `at()` qulayroq.
- `i <= v.size() - 1` sharti. Bo‘sh vektorda u dasturni to‘xtatadi.
- `int i` ni `v.size()` bilan taqqoslash. Kompilyator ogohlantiradi, katta vektorlarda esa `int` to‘lib qolishi mumkin.
- Diapazonli `for` da elementlarni `int x` orqali o‘zgartirishga urinish. Havola (`int& x`) kerak.
- Bo‘sh vektorda `front()` yoki `back()` chaqirish.

### Bob bo‘yicha xulosa

Vektor elementiga `[]` yoki `at()` orqali murojaat qilinadi. `[]` chegarani tekshirmaydi va noto‘g‘ri indeksda aniqlanmagan xatti-harakatga olib keladi. `at()` esa indeksni tekshiradi va `out_of_range` istisnosini chiqaradi, uning qo‘shimcha narxi esa amalda juda kichik. `front()` va `back()` chekka elementlarga havola qaytaradi, `data()` ichki blok manzilini beradi. `size()` ishorasiz tur qaytargani uchun bo‘sh vektorda `size() - 1` juda katta songa aylanadi. Shuning uchun sikl sharti `i < v.size()` ko‘rinishida yoziladi. Diapazonli `for` barcha elementlarni qisqa va xavfsiz ko‘rib chiqadi: o‘zgartirish uchun havola, katta turlarni o‘qish uchun `const` havola ishlatiladi.

### Nazorat savollari

1. `v[i]` va `v.at(i)` noto‘g‘ri indeksda o‘zini qanday tutadi?
2. Nega `at()` dagi qo‘shimcha tekshiruv amalda dasturni deyarli sekinlashtirmaydi?
3. `front()` havola qaytarishi nima beradi? Bo‘sh vektorda uni chaqirsa nima bo‘ladi?
4. Bo‘sh vektorda `v.size() - 1` nimaga teng va nima uchun?
5. `for (int x : v)`, `for (int& x : v)` va `for (const int& x : v)` o‘rtasidagi farqni tushuntiring.
6. Qaysi holatda diapazonli `for` o‘rniga indeksli sikl ishlatish kerak?

### Amaliy topshiriqlar

**1-topshiriq.** 10 elementli vektor yarating. Foydalanuvchi indeks kiritadi, dastur `at()` orqali elementni chiqaradi. Noto‘g‘ri indeksda dastur to‘xtamasdan “Bunday indeks yo‘q” deb chiqarsin va yana so‘rasin. −1 kiritilganda dastur tugasin.

**2-topshiriq.** Vektordagi eng katta va eng kichik elementlarni diapazonli `for` bilan toping. Bo‘sh vektor holatini alohida tekshiring.

**3-topshiriq.** 3-misoldagi siklni ikki xil to‘g‘ri usulda qayta yozing va bo‘sh, bitta elementli va besh elementli vektorlar bilan sinab ko‘ring.

**4-topshiriq.** `vector<string>` dagi har bir so‘zni diapazonli `for` va havola yordamida katta harflarga o‘tkazing (9-mavzudagi `toupper` dan foydalaning).

**5-topshiriq.** 11-mavzudagi `int yigindi(const int* begin, const int* end)` funksiyasini vektor bilan chaqiring: `v.data()` va `v.data() + v.size()` argumentlarini bering.

**6-topshiriq.** Elementlarni teskari tartibda indeks orqali chiqaruvchi siklni `int i = v.size() - 1; i >= 0; i--` ko‘rinishida va `size_t i = v.size() - 1; i >= 0; i--` ko‘rinishida yozing. Ikkinchi variantda nima bo‘lishini oldindan ayting, keyin tekshiring (siklni 20 qadamda majburan to‘xtating).

## 4-bob. Element qo‘shish va o‘chirish

### Bobning maqsadi

Ushbu bobda vektorga element qo‘shish va undan o‘chirish amallari o‘rganiladi: oxiriga ishlaydigan `push_back()` va `pop_back()`, istalgan joyga ishlaydigan `insert()` va `erase()`, butun vektorni o‘zgartiruvchi `resize()`, `assign()`, `clear()` va `swap()`. Har bir amalning xotirada qancha ish talab qilishi va sikl ichida elementlarni xavfsiz o‘chirish usuli ko‘riladi.

Bob yakunida talaba vektorning istalgan joyiga element qo‘sha olishi va o‘chira olishi, nega oxiriga qo‘shish tez, boshiga qo‘shish esa sekin ekanini tushuntira olishi, sikl ichida o‘chirishdagi keng tarqalgan xatoni topa olishi hamda `erase()` qaytargan iterator yordamida to‘g‘ri sikl yoza olishi kerak.

### 4.1. Oxiriga qo‘shish va oxiridan olib tashlash

- `push_back(x)` — `x` ni oxiriga qo‘shadi. Joy bo‘lsa, faqat bitta yozuv bajariladi. Joy bo‘lmasa, 2-bobdagi qayta ajratish yuz beradi.
- `pop_back()` — oxirgi elementni olib tashlaydi. Sig‘im o‘zgarmaydi. Bo‘sh vektorda chaqirish aniqlanmagan xatti-harakat.

Bu ikki amal vektorni **stek** (11-mavzuning 3-bobidagi xotira steki g‘oyasi) sifatida ishlatish imkonini beradi: oxirgi qo‘yilgan element birinchi bo‘lib olinadi. Oxirgi element `back()` bilan o‘qiladi.

### 4.2. Istalgan joyga qo‘shish va o‘chirish: `insert()` va `erase()`

`insert` va `erase` o‘rinni indeks bilan emas, **iterator** bilan oladi. Iteratorlar 5-bobda batafsil o‘rganiladi. Hozircha quyidagi qoida yetarli: `v.begin()` — 0-element o‘rni, `v.begin() + k` — `k`-element o‘rni, `v.end()` — oxirgi elementdan keyingi joy. Bu 11-mavzuning 2-bobidagi ko‘rsatkich arifmetikasining aynan o‘zi.

| Yozuv                                         | Vazifasi                                          |
| --------------------------------------------- | ------------------------------------------------- |
| `v.insert(v.begin() + k, x)`                  | `k`-o‘ringa `x` ni qo‘yadi                        |
| `v.insert(v.begin() + k, n, x)`               | `k`-o‘ringa `n` ta `x` ni qo‘yadi                 |
| `v.insert(v.begin() + k, w.begin(), w.end())` | `k`-o‘ringa `w` ning barcha elementlarini qo‘yadi |
| `v.erase(v.begin() + k)`                      | `k`-elementni o‘chiradi                           |
| `v.erase(v.begin() + a, v.begin() + b)`       | `[a, b)` oralig‘idagi elementlarni o‘chiradi      |

**1-misol. Qo‘shish va o‘chirish ketma-ketligi**

```cpp
#include <iostream>
#include <vector>
using namespace std;

void chiqar(const vector<int>& v) {
    for (int x : v) cout << x << " ";
    cout << "(size = " << v.size() << ")" << endl;
}

int main() {
    vector<int> v = {10, 20, 30};
    chiqar(v);

    v.push_back(40);                  // oxiriga
    chiqar(v);

    v.pop_back();                     // oxirgisini olib tashlash
    chiqar(v);

    v.insert(v.begin() + 1, 15);      // 1-o'ringa 15
    chiqar(v);

    v.insert(v.begin(), 3, 0);        // boshiga uchta 0
    chiqar(v);

    v.erase(v.begin() + 4);           // 4-o'rindagi elementni o'chirish
    chiqar(v);

    v.erase(v.begin(), v.begin() + 3); // [0, 3) oralig'ini o'chirish
    chiqar(v);
    return 0;
}
```

Natija:

```text
10 20 30 (size = 3)
10 20 30 40 (size = 4)
10 20 30 (size = 3)
10 15 20 30 (size = 4)
0 0 0 10 15 20 30 (size = 7)
0 0 0 10 20 30 (size = 6)
10 20 30 (size = 3)
```

**Tahlil:** har bir qatorni kod bilan solishtiring. `insert(v.begin() + 1, 15)` 15 ni 10 va 20 orasiga qo‘ydi. `insert(v.begin(), 3, 0)` boshiga uchta 0 qo‘shdi. `erase(v.begin() + 4)` 4-o‘rindagi 15 ni o‘chirdi (indekslar 0 dan sanaladi). Oxirgi `erase` `[0, 3)` oralig‘idagi uchta 0 ni o‘chirdi: o‘ng chegara kirmaydi.

### 4.3. `insert` va `erase` narxi: elementlarni surish

Vektor elementlari xotirada **uzluksiz** turadi va oralarida bo‘sh joy bo‘lmaydi. Demak, o‘rtaga element qo‘yish uchun undan keyingi barcha elementlar bir pog‘ona o‘ngga surilishi kerak. O‘chirishda esa ular chapga suriladi:

```text
 insert(begin() + 1, 15):

 oldin:  [10][20][30][40][  ]
                 ───────►          20, 30, 40 bir pog‘ona o‘ngga
 keyin:  [10][15][20][30][40]
```

`n` elementli vektorning boshiga qo‘shish `n` ta elementni surishni talab qiladi, oxiriga qo‘shish esa hech narsani surmaydi. Algoritmlar tilida (8-mavzu): `push_back` — $O(1)$, boshiga `insert` — $O(n)$.

**2-misol. Oxiriga va boshiga 100 000 ta element qo‘shish**

```cpp
#include <iostream>
#include <vector>
#include <chrono>
using namespace std;
using namespace std::chrono;

int main() {
    const int N = 100000;

    auto t1 = steady_clock::now();
    vector<int> a;
    for (int i = 0; i < N; i++)
        a.push_back(i);                 // oxiriga: surish yo'q
    auto t2 = steady_clock::now();

    vector<int> b;
    for (int i = 0; i < N; i++)
        b.insert(b.begin(), i);         // boshiga: hammasi o'ngga suriladi
    auto t3 = steady_clock::now();

    cout << "push_back:        " << duration_cast<microseconds>(t2 - t1).count() << " mks" << endl;
    cout << "insert(begin()):  " << duration_cast<microseconds>(t3 - t2).count() << " mks" << endl;
    return 0;
}
```

Natija (namunaviy, `-O2` bilan):

```text
push_back:        815 mks
insert(begin()):  494075 mks
```

**Tahlil:** boshiga qo‘shish ~600 barobar sekin bo‘ldi: 0,8 ms ga qarshi ~0,5 sekund. Ikkinchi siklda har bir `insert` barcha mavjud elementlarni suradi: jami $1 + 2 + ... + 100000 \approx 5 \cdot 10^9$ ta element surildi. Element soni 10 barobar oshsa, bu vaqt 100 barobar oshadi.

**Apparat darajasida:** elementlarni surish uchun kutubxona `memmove` funksiyasini ishlatadi. U protsessorning keng registrlari bilan bir buyruqda 32 yoki 64 baytni ko‘chiradi va juda tez ishlaydi. Shunga qaramay, million marta million element surilsa, eng tez ko‘chirish ham yordam bermaydi. Agar ma’lumotlarni tez-tez boshiga qo‘shish yoki o‘rtasidan o‘chirish kerak bo‘lsa, boshqa tuzilmalar (`deque`, `list`) ishlatiladi. Ular keyingi kurslarda o‘rganiladi.

**Eslatma:** agar elementlar tartibi muhim bo‘lmasa, `k`-elementni o‘chirishning tez usuli bor: uni oxirgi element bilan almashtirib, `pop_back()` chaqirish. Bunda hech narsa surilmaydi.

### 4.4. Butun vektorni o‘zgartiruvchi amallar

| Metod               | Vazifasi                                                                               |
| ------------------- | -------------------------------------------------------------------------------------- |
| `resize(n)`         | hajmni `n` ga keltiradi: ortiqcha elementlar kesiladi, yetmaganlari 0 bilan qo‘shiladi |
| `resize(n, x)`      | yetmagan elementlar `x` bilan qo‘shiladi                                               |
| `assign(n, x)`      | barcha eski elementlar o‘rniga `n` ta `x`                                              |
| `assign({a, b, c})` | barcha eski elementlar o‘rniga ro‘yxat                                                 |
| `clear()`           | barcha elementlarni o‘chiradi (sig‘im qoladi)                                          |
| `swap(w)`           | ikki vektor mazmunini almashtiradi                                                     |

**3-misol.** **`resize`****,** **`assign`****,** **`swap`****,** **`clear`**

```cpp
#include <iostream>
#include <vector>
using namespace std;

void chiqar(const char* nom, const vector<int>& v) {
    cout << nom << ": ";
    for (int x : v) cout << x << " ";
    cout << "(size = " << v.size() << ")" << endl;
}

int main() {
    vector<int> v = {1, 2, 3, 4, 5, 6};

    v.resize(4);           // oxiridagi 2 ta element kesiladi
    chiqar("resize(4)   ", v);

    v.resize(7, 9);        // yangi 3 ta element 9 bilan
    chiqar("resize(7, 9)", v);

    v.assign(3, 5);        // eski hammasi o'rniga uchta 5
    chiqar("assign(3, 5)", v);

    vector<int> w = {100, 200};
    v.swap(w);             // mazmun almashadi
    chiqar("swap: v     ", v);
    chiqar("swap: w     ", w);

    v.clear();
    chiqar("clear()     ", v);
    cout << "empty() = " << boolalpha << v.empty() << endl;
    return 0;
}
```

Natija:

```text
resize(4)   : 1 2 3 4 (size = 4)
resize(7, 9): 1 2 3 4 9 9 9 (size = 7)
assign(3, 5): 5 5 5 (size = 3)
swap: v     : 100 200 (size = 2)
swap: w     : 5 5 5 (size = 3)
clear()     : (size = 0)
empty() = true
```

**Tahlil:** `resize(7, 9)` faqat **yangi** elementlarni 9 bilan to‘ldirdi, eskilari o‘zgarmadi. `assign` esa avvalgi mazmunni butunlay almashtirdi.

**Apparat darajasida:** **`swap`** **nega bir zumda ishlaydi?** 1.3-bo‘limdagi rasmni eslang: vektor obyekti faqat uchta ko‘rsatkichdan iborat. `swap` elementlarni ko‘chirmaydi, u ikki obyektdagi uchta ko‘rsatkichni almashtiradi xolos. Shuning uchun 3 ta elementli va 1 milliard elementli vektorlarni almashtirish bir xil vaqt oladi: 6 ta 8 baytlik qiymatni ko‘chirish.

### 4.5. Sikl ichida elementlarni o‘chirish

Vazifa: vektordagi barcha juft sonlarni o‘chirish. Birinchi bo‘lib xayolga keladigan yechim noto‘g‘ri ishlaydi.

**4-misol. Noto‘g‘ri va to‘g‘ri o‘chirish**

```cpp
#include <iostream>
#include <vector>
using namespace std;

void chiqar(const char* nom, const vector<int>& v) {
    cout << nom;
    for (int x : v) cout << x << " ";
    cout << endl;
}

int main() {
    // Noto'g'ri usul: indeks har safar oshadi
    vector<int> a = {2, 4, 6, 7, 8};
    for (size_t i = 0; i < a.size(); i++)
        if (a[i] % 2 == 0)
            a.erase(a.begin() + i);   // keyingi element shu o'ringa suriladi
    chiqar("Noto'g'ri: ", a);

    // To'g'ri usul: erase qaytargan iteratordan davom etamiz
    vector<int> b = {2, 4, 6, 7, 8};
    auto it = b.begin();
    while (it != b.end()) {
        if (*it % 2 == 0)
            it = b.erase(it);         // o'chirilgandan keyingi elementga
        else
            ++it;
    }
    chiqar("To'g'ri:   ", b);
    return 0;
}
```

Natija:

```text
Noto'g'ri: 4 7 
To'g'ri:   7
```

**Tahlil:** birinchi siklni qadamma-qadam kuzatamiz:

1. `i = 0`: `a[0] = 2` juft, o‘chiriladi. Vektor `{4, 6, 7, 8}` bo‘ladi, 4 endi 0-o‘rinda.
2. `i = 1`: `a[1] = 6` juft, o‘chiriladi. 4 tekshirilmay qoldi! Vektor `{4, 7, 8}`.
3. `i = 2`: `a[2] = 8` juft, o‘chiriladi. Vektor `{4, 7}`.
4. `i = 3`: `3 < 2` yolg‘on, sikl tugaydi.

Xatoning sababi: o‘chirishdan keyin keyingi element joriy o‘ringa suriladi, sikl esa baribir `i` ni oshirib, uni o‘tkazib yuboradi. Ketma-ket ikkita juft son bo‘lsa, ikkinchisi o‘chmay qoladi.

To‘g‘ri siklda iteratorni faqat element o‘chirilmaganda oldinga suramiz. `erase(it)` o‘chirilgan elementdan **keyingi** elementni ko‘rsatuvchi iteratorni qaytaradi va biz siklni shu joydan davom ettiramiz. Indeks bilan ham xuddi shu g‘oyani yozish mumkin: o‘chirilganda `i` oshirilmaydi.

**Eslatma:** bunday sikl har bir o‘chirishda qolgan elementlarni suradi, shuning uchun katta vektorlarda sekin ($O(n^2)$). Standart kutubxonada buni bir o‘tishda bajaradigan usul ham bor (`remove_if` algoritmi). U keyingi kurslarda, funksiya obyektlari bilan birga o‘rganiladi.

**Diqqat: keng tarqalgan xatolar**

- Bo‘sh vektorda `pop_back()` chaqirish.
- `insert` va `erase` ga indeks berish: `v.erase(3)` kompilyatsiya qilinmaydi, `v.erase(v.begin() + 3)` kerak.
- `v.erase(v.end())` deb yozish. `end()` da element yo‘q, uni o‘chirib bo‘lmaydi.
- Sikl ichida `erase` dan keyin indeks yoki iteratorni baribir oshirish.
- Katta vektorning boshiga ko‘p marta `insert` qilish. Dastur to‘g‘ri, lekin juda sekin ishlaydi.
- `erase` yoki `insert` dan keyin eski iteratorlar va ko‘rsatkichlardan foydalanish. O‘zgartirilgan joydan keyingi barcha elementlar surilgan.

### Bob bo‘yicha xulosa

`push_back` va `pop_back` vektorning oxirida ishlaydi va tez bajariladi. `insert` va `erase` istalgan joyda ishlaydi, o‘rinni iterator orqali oladi va o‘zgartirilgan joydan keyingi barcha elementlarni suradi. Shuning uchun boshiga yoki o‘rtasiga qo‘shish va o‘chirish $O(n)$ vaqt oladi va katta vektorlarda sezilarli sekin. `resize`, `assign`, `clear` va `swap` butun vektor bilan ishlaydi, `swap` esa faqat ichki ko‘rsatkichlarni almashtirgani uchun bir zumda bajariladi. Sikl ichida o‘chirganda keyingi element joriy o‘ringa suriladi, shuning uchun o‘chirishdan keyin indeks yoki iterator oshirilmaydi: `erase` qaytargan iteratordan davom etiladi.

### Nazorat savollari

1. `push_back` va `pop_back` sig‘imga qanday ta’sir qiladi?
2. Nega `insert` va `erase` o‘rinni indeks emas, iterator orqali oladi? `k`-o‘rin qanday yoziladi?
3. Nega vektorning boshiga element qo‘shish oxiriga qo‘shishdan ancha sekin?
4. `resize(n, x)` va `assign(n, x)` farqini misol bilan tushuntiring.
5. Nega `swap` vektor o‘lchamidan qat’i nazar bir xil vaqt oladi?
6. 4-misoldagi noto‘g‘ri sikl `{2, 4, 6, 7, 8}` uchun nega `{4, 7}` qoldirdi? To‘g‘ri siklda nima o‘zgardi?

### Amaliy topshiriqlar

**1-topshiriq.** `vector<int>` ni stek sifatida ishlating: foydalanuvchi musbat son kiritsa — `push_back`, 0 kiritsa — oxirgi elementni chiqarib `pop_back`, −1 kiritsa — dastur tugaydi. Bo‘sh stekdan olishga urinishni tekshiring.

**2-topshiriq.** Saralangan vektorga yangi sonni tartib buzilmaydigan joyga qo‘shadigan `void tartibli_qosh(vector<int>& v, int x)` funksiyasini yozing. O‘rinni sikl bilan toping va `insert` ishlating.

**3-topshiriq.** Vektordan berilgan qiymatga teng barcha elementlarni o‘chiradigan funksiya yozing. 4-misoldagi to‘g‘ri usuldan foydalaning va `{5, 5, 1, 5, 2, 5, 5}` bilan sinab ko‘ring.

**4-topshiriq.** 2-misolni `insert(v.begin() + v.size() / 2, i)` (o‘rtaga qo‘shish) bilan to‘ldiring. Uch xil vaqtni solishtiring va natijani surilgan elementlar soni bilan tushuntiring.

**5-topshiriq.** Tartib muhim bo‘lmagan holat uchun `void tez_ochir(vector<int>& v, size_t k)` funksiyasini yozing: `k`-elementni oxirgi element bilan almashtirib, `pop_back` qiling. 100 000 elementli vektordan 50 000 ta elementni shu usulda va `erase` bilan o‘chirib, vaqtlarni solishtiring.

**6-topshiriq.** Ikki vektorni birlashtiring: `a` ning oxiriga `b` ning barcha elementlarini `insert` ning diapazon shakli bilan qo‘shing. Keyin `a` ning o‘rtasiga `{0, 0, 0}` ni qo‘shing. Har bosqichdan keyin vektorni chiqaring.

## 5-bob. Iterator haqida dastlabki tushuncha

### Bobning maqsadi

Ushbu bobda iterator tushunchasi bilan tanishamiz. Oldingi boblarda `v.begin()` va `v.end()` ni `insert` va `erase` uchun ishlatdik. Endi ular nima ekanini, qanday amallarni qo‘llab-quvvatlashini va 11-mavzudagi ko‘rsatkichlar bilan qanday bog‘liqligini ko‘ramiz. Bob oxirida standart kutubxonaning bir nechta oddiy algoritmlari iteratorlar orqali qanday ishlashi ko‘rsatiladi.

Bob yakunida talaba iteratorni “konteyner elementini ko‘rsatuvchi obyekt” sifatida tushuntira olishi, `begin()` / `end()` oralig‘ini 11-mavzudagi `[begin, end)` bilan bog‘lay olishi, `*it`, `++it`, `it - v.begin()` amallaridan foydalana olishi, `auto` kalit so‘zini to‘g‘ri ishlata olishi hamda `find`, `count`, `sort`, `reverse` ni vektorga qo‘llay olishi kerak.

### 5.1. Iterator nima?

**Iterator** — konteyner (vektor, satr va boshqa ma’lumotlar to‘plami) ichidagi elementni ko‘rsatuvchi va keyingi elementga o‘ta oladigan obyekt. Iteratorni “aqlli ko‘rsatkich” deb tasavvur qilish mumkin: u ko‘rsatkich kabi ishlaydi, lekin qaysi konteynerga tegishli ekanini va qanday qilib keyingi elementga o‘tishni “biladi”.

Vektor uchun eng muhim ikki iterator:

- `v.begin()` — birinchi elementni ko‘rsatadi;
- `v.end()` — **oxirgi elementdan keyingi** joyni ko‘rsatadi.

Bu aynan 11-mavzuning 2.2-bo‘limidagi `[begin, end)` oralig‘i. Bo‘sh vektorda `v.begin() == v.end()`.

Iterator bilan bajariladigan asosiy amallar:

| Amal                            | Ma’nosi                         | Ko‘rsatkichdagi o‘xshashi |
| ------------------------------- | ------------------------------- | ------------------------- |
| `*it`                           | ko‘rsatilgan element            | `*p`                      |
| `++it`, `--it`                  | keyingi / oldingi element       | `++p`, `--p`              |
| `it + k`, `it - k`              | `k` ta element oldinga / orqaga | `p + k`                   |
| `it2 - it1`                     | ular orasidagi elementlar soni  | `q - p`                   |
| `it1 == it2`, `it1 != it2`, `<` | taqqoslash                      | `p == q`                  |

**1-misol. Iterator bilan ishlash**

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {5, 10, 15, 20};

    vector<int>::iterator it = v.begin();   // birinchi element
    cout << "*it = " << *it << endl;

    ++it;                                   // keyingi elementga
    cout << "++it dan keyin *it = " << *it << endl;

    *it = 11;                               // iterator orqali o'zgartirish
    cout << "Indeksi: " << it - v.begin() << endl;

    cout << "Barcha elementlar: ";
    for (auto p = v.begin(); p != v.end(); ++p)   // auto: turini kompilyator topadi
        cout << *p << " ";
    cout << endl;

    cout << "Elementlar soni: " << v.end() - v.begin() << endl;
    cout << "&*v.begin() == v.data(): " << boolalpha << (&*v.begin() == v.data()) << endl;
    return 0;
}
```

Natija:

```text
*it = 5
++it dan keyin *it = 10
Indeksi: 1
Barcha elementlar: 5 11 15 20 
Elementlar soni: 4
&*v.begin() == v.data(): true
```

**Tahlil:** iteratorning to‘liq turi `vector<int>::iterator`. U uzun, shuning uchun odatda `auto` yoziladi: kompilyator turni `v.begin()` dan o‘zi aniqlaydi. `*it = 11` iterator orqali elementni o‘zgartirdi. `it - v.begin()` iteratorni indeksga aylantirdi. Oxirgi qator iterator ko‘rsatgan element manzili `data()` bilan bir xil ekanini ko‘rsatdi.

**Apparat darajasida:** vektor iteratori ichida bitta oddiy ko‘rsatkich saqlanadi. `-O2` bilan kompilyatsiya qilinganda `++it` va `*it` ko‘rsatkichdagi `++p` va `*p` bilan aynan bir xil mashina buyruqlariga aylanadi. Iterator qo‘shimcha narx talab qilmaydi, u faqat kompilyator darajasidagi “qobiq”.

**Eslatma:** ko‘rsatkich va iterator bir xil emas. `int* p = v.begin();` kompilyatsiya qilinmaydi: iteratorning turi boshqa. Ko‘rsatkich kerak bo‘lsa, `v.data()` yoki `&v[0]` ishlatiladi.

### 5.2. Nima uchun indeks emas, iterator?

Vektorda indeks ham, iterator ham bir xil ishlaydi. Lekin iterator **barcha konteynerlar uchun yagona usul**. Masalan, keyingi kurslarda o‘rganiladigan bog‘langan ro‘yxat (`list`) yoki to‘plam (`set`) da elementlar xotirada ketma-ket turmaydi va ularda `[i]` umuman yo‘q. Iterator esa ularning hammasida bor: `begin()`, `end()`, `*it`, `++it`.

Shuning uchun standart kutubxonadagi algoritmlar indeks emas, iteratorlar oralig‘ini oladi va istalgan konteyner bilan ishlay oladi. 3-bobdagi diapazonli `for` ham ichida aynan iteratorlardan foydalanadi:

```cpp
for (int x : v) { ... }

// kompilyator uni taxminan shunday tushunadi:
for (auto it = v.begin(); it != v.end(); ++it) {
    int x = *it;
    ...
}
```

### 5.3. Teskari va o‘zgarmas iteratorlar

| Funksiya             | Iterator turi    | Vazifasi                      |
| -------------------- | ---------------- | ----------------------------- |
| `begin()`, `end()`   | `iterator`       | o‘qish va yozish              |
| `cbegin()`, `cend()` | `const_iterator` | faqat o‘qish                  |
| `rbegin()`, `rend()` | teskari iterator | oxiridan boshiga qarab yurish |

**2-misol. Teskari tartib va faqat o‘qish**

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {1, 2, 3, 4, 5};

    cout << "Teskari tartibda: ";
    for (auto it = v.rbegin(); it != v.rend(); ++it)
        cout << *it << " ";
    cout << endl;

    // cbegin / cend: faqat o'qish uchun iterator (const_iterator)
    int s = 0;
    for (auto it = v.cbegin(); it != v.cend(); ++it) {
        s += *it;
        // *it = 0;   // xato: const_iterator orqali o'zgartirib bo'lmaydi
    }
    cout << "Yig'indi: " << s << endl;
    return 0;
}
```

Natija:

```text
Teskari tartibda: 5 4 3 2 1 
Yig'indi: 15
```

**Tahlil:** `rbegin()` oxirgi elementni ko‘rsatadi va `++it` uni **oldingi** elementga suradi. `rend()` birinchi elementdan oldingi “joy”ni bildiradi. 11-mavzuning 2.2-bo‘limida qo‘lda yozgan xavfsiz teskari siklni kutubxona tayyor holda beradi. `const_iterator` 11-mavzudagi `const int*` ning o‘xshashi: u orqali elementni o‘zgartirishga urinish kompilyatsiya xatosi beradi.

### 5.4. Iteratorlarning yaroqsizlanishi

Iterator ichida ko‘rsatkich bo‘lgani uchun 2.5-bo‘limdagi qoida iteratorlarga ham tegishli:

- qayta ajratish (`push_back`, `insert`, `reserve`, `resize` sig‘imdan oshganda) **barcha** iteratorlarni yaroqsiz qiladi;
- `insert` va `erase` qayta ajratishsiz ham o‘zgartirilgan joydan **keyingi** barcha iteratorlarni yaroqsiz qiladi, chunki u yerdagi elementlar surilgan;
- `erase` yangi, yaroqli iteratorni qaytaradi. 4.5-bo‘limdagi to‘g‘ri sikl aynan shundan foydalandi.

Oddiy qoida: vektor o‘lchamini o‘zgartiradigan amaldan keyin eski iteratorlarni ishlatmang, ularni qayta oling.

### 5.5. Standart algoritmlar bilan tanishuv

`<algorithm>` sarlavhasida iteratorlar oralig‘i bilan ishlaydigan ko‘plab tayyor funksiyalar bor. Bu yerda faqat to‘rttasi bilan tanishamiz:

| Funksiya         | Vazifasi                            | Natijasi                   |
| ---------------- | ----------------------------------- | -------------------------- |
| `find(b, e, x)`  | `x` ni chiziqli qidiradi            | topilgan iterator yoki `e` |
| `count(b, e, x)` | `x` necha marta uchrashini sanaydi  | son                        |
| `sort(b, e)`     | oraliqni o‘sish tartibida saralaydi | —                          |
| `reverse(b, e)`  | oraliq tartibini teskari qiladi     | —                          |

**3-misol. Qidirish, sanash, saralash**

```cpp
#include <iostream>
#include <vector>
#include <algorithm>    // find, sort, reverse, count
using namespace std;

void chiqar(const char* nom, const vector<int>& v) {
    cout << nom;
    for (int x : v) cout << x << " ";
    cout << endl;
}

int main() {
    vector<int> v = {42, 7, 19, 7, 3, 25};

    auto it = find(v.begin(), v.end(), 19);
    if (it != v.end())
        cout << "19 topildi, indeksi: " << it - v.begin() << endl;

    if (find(v.begin(), v.end(), 100) == v.end())
        cout << "100 topilmadi" << endl;

    cout << "7 soni " << count(v.begin(), v.end(), 7) << " marta uchradi" << endl;

    sort(v.begin(), v.end());
    chiqar("sort:    ", v);

    reverse(v.begin(), v.end());
    chiqar("reverse: ", v);

    sort(v.begin() + 1, v.end() - 1);   // faqat o'rtadagi qism
    chiqar("o'rtasi: ", v);
    return 0;
}
```

Natija:

```text
19 topildi, indeksi: 2
100 topilmadi
7 soni 2 marta uchradi
sort:    3 7 7 19 25 42 
reverse: 42 25 19 7 7 3 
o'rtasi: 42 7 7 19 25 3
```

**Tahlil:** `find` topa olmasa, oraliqning oxirini (`v.end()`) qaytaradi: bu “topilmadi” degan kelishilgan belgi. 11-mavzudagi `top` topshirig‘i ham aynan shunday ishlagan edi. Oxirgi qatorda `sort` butun vektorga emas, `[begin() + 1, end() - 1)` oralig‘iga qo‘llandi: birinchi (42) va oxirgi (3) element joyida qoldi. Iterator oralig‘i yordamida algoritmni vektorning istalgan qismiga qo‘llash mumkin.

**Eslatma:** 8-mavzuda saralash algoritmlarini qo‘lda yozgan edik. `sort` ancha murakkab va tez algoritmdan foydalanadi (odatda `introsort`, o‘rtacha $O(n \log n)$). O‘quv topshiriqlarida saralash algoritmini o‘zingiz yozish so‘ralsa, `sort` ishlatmang.

**Diqqat: keng tarqalgan xatolar**

- `*v.end()` ni o‘qish. `end()` da element yo‘q.
- `find` natijasini `end()` bilan tekshirmasdan ishlatish.
- Iteratorni ko‘rsatkichga o‘zlashtirish: `int* p = v.begin();`.
- Ikki xil vektorning iteratorlarini aralashtirish: `sort(a.begin(), b.end())`. Bu aniqlanmagan xatti-harakat.
- Vektor o‘lchami o‘zgargandan keyin eski iteratordan foydalanish.

### Bob bo‘yicha xulosa

Iterator — konteyner elementini ko‘rsatuvchi va keyingisiga o‘ta oladigan obyekt. Vektor iteratori ichida oddiy ko‘rsatkich turadi, shuning uchun u ko‘rsatkich arifmetikasining barcha amallarini qo‘llab-quvvatlaydi va qo‘shimcha narx talab qilmaydi. `begin()` va `end()` 11-mavzudagi `[begin, end)` oralig‘ini beradi. Iteratorlar barcha konteynerlar uchun yagona usul bo‘lgani sababli standart algoritmlar (`find`, `count`, `sort`, `reverse`) iteratorlar oralig‘i bilan ishlaydi. `const_iterator` faqat o‘qishga, teskari iterator oxiridan boshiga yurishga xizmat qiladi. Vektor o‘lchamini o‘zgartiradigan amallar iteratorlarni yaroqsiz qilishi mumkin.

### Nazorat savollari

1. Iterator nima va u ko‘rsatkichga qanday o‘xshaydi? Ular qanday farq qiladi?
2. `v.end()` nimani ko‘rsatadi? Bo‘sh vektorda `begin()` va `end()` qanday bog‘langan?
3. Iteratorni indeksga va indeksni iteratorga qanday aylantirish mumkin?
4. Nega standart algoritmlar indeks emas, iteratorlar oralig‘ini oladi?
5. `const_iterator` va teskari iteratorning vazifasi nima?
6. Qaysi amallardan keyin vektor iteratorlari yaroqsiz bo‘ladi?

### Amaliy topshiriqlar

**1-topshiriq.** Vektordagi eng katta elementni faqat iteratorlar yordamida toping va uning indeksini `it - v.begin()` orqali chiqaring.

**2-topshiriq.** `find` yordamida foydalanuvchi kiritgan sonni vektordan qidiring. Topilsa, uni `erase` bilan o‘chiring, topilmasa, xabar chiqaring.

**3-topshiriq.** Vektordagi barcha manfiy sonlarni iterator orqali nolga almashtiring (`*it = 0`). Keyin `count` bilan nollar sonini chiqaring.

**4-topshiriq.** `vector<string>` ni `sort` bilan alifbo tartibida saralang va `reverse` bilan teskari tartibga keltiring. Katta va kichik harfli so‘zlar qanday tartiblanishini kuzating va tushuntiring.

**5-topshiriq.** Vektorning faqat ikkinchi yarmini `sort` bilan saralang, birinchi yarmini esa `reverse` bilan teskari qiling. Iterator oralig‘larini to‘g‘ri hisoblang.

**6-topshiriq.** 8-mavzudagi tanlash usulida saralash algoritmini `vector<int>` uchun iteratorlar yordamida yozing (indekssiz). Natijani `sort` natijasi bilan solishtirib tekshiring.

## 6-bob. Vektorni funksiyaga uzatish

### Bobning maqsadi

Ushbu bobda vektorni funksiyaga uzatishning uchta usuli — qiymat, havola va `const` havola bo‘yicha uzatish o‘rganiladi. Har bir usul nimani anglatishi va qancha turishi real o‘lchov bilan ko‘rsatiladi. Shuningdek, funksiyadan vektor qaytarish va ikki o‘lchovli vektor (`vector<vector<int>>`) ko‘riladi.

Bob yakunida talaba har bir funksiya uchun to‘g‘ri uzatish usulini tanlay olishi, qiymat bo‘yicha uzatishda butun vektor nusxalanishini va bu qimmatligini tushuntira olishi, funksiyadan vektorni xavfsiz qaytara olishi hamda ikki o‘lchovli vektor yaratib, u bilan ishlay olishi kerak.

### 6.1. Uchta uzatish usuli

Oddiy massiv funksiyaga doim manzil sifatida uzatilar edi (11-mavzu, 1.4-bo‘lim). Vektor esa oddiy o‘zgaruvchi kabi uzatiladi va usul parametr turiga qarab tanlanadi:

| Parametr               | Nima uzatiladi           | Funksiya vektorni o‘zgartira oladimi | Qachon ishlatiladi                         |
| ---------------------- | ------------------------ | ------------------------------------ | ------------------------------------------ |
| `vector<int> v`        | to‘liq nusxa             | faqat nusxani                        | nusxa haqiqatan kerak bo‘lganda (kam)      |
| `vector<int>& v`       | asl vektor (havola)      | ha, aslini                           | funksiya vektorni o‘zgartirishi kerak      |
| `const vector<int>& v` | asl vektor, faqat o‘qish | yo‘q                                 | funksiya faqat o‘qiydi (eng ko‘p uchraydi) |

**1-misol. Uch usulni taqqoslash**

```cpp
#include <iostream>
#include <vector>
using namespace std;

void qiymat(vector<int> v) {          // nusxa oladi
    v.push_back(99);
    cout << "qiymat ichida size = " << v.size() << endl;
}

void havola(vector<int>& v) {         // aslini oladi
    v.push_back(99);
}

int yigindi(const vector<int>& v) {   // aslini oladi, lekin o'zgartirmaydi
    int s = 0;
    for (int x : v) s += x;
    // v.push_back(1);  // kompilyatsiya xatosi: v o'zgarmas
    return s;
}

int main() {
    vector<int> a = {1, 2, 3};

    qiymat(a);
    cout << "qiymat() dan keyin a.size() = " << a.size() << endl;

    havola(a);
    cout << "havola() dan keyin a.size() = " << a.size() << endl;

    cout << "yigindi(a) = " << yigindi(a) << endl;
    return 0;
}
```

Natija:

```text
qiymat ichida size = 4
qiymat() dan keyin a.size() = 3
havola() dan keyin a.size() = 4
yigindi(a) = 105
```

**Tahlil:** `qiymat` funksiyasi nusxa oldi va nusxaga element qo‘shdi: ichkarida `size = 4`, lekin `main` dagi `a` 3 ta elementli bo‘lib qoldi. `havola` asl vektorni oldi va o‘zgarish saqlandi. `yigindi` ham aslini oldi, lekin `const` tufayli uni o‘zgartira olmaydi: izohdagi `push_back` ochilsa, kompilyatsiya xatosi bo‘ladi. Yig‘indi `1 + 2 + 3 + 99 = 105`.

### 6.2. Qiymat bo‘yicha uzatishning narxi

Qiymat bo‘yicha uzatishda vektorning faqat 24 baytlik obyekti emas, **uyumdagi barcha elementlari** ham nusxalanadi: yangi blok ajratiladi, elementlar ko‘chiriladi, funksiya tugaganda esa blok bo‘shatiladi.

**2-misol. 1 million elementli vektorni 1000 marta uzatish**

```cpp
#include <iostream>
#include <vector>
#include <chrono>
using namespace std;
using namespace std::chrono;

long long qiymat_boyicha(vector<int> v)  { return v[0] + v.back(); }
long long havola_boyicha(const vector<int>& v) { return v[0] + v.back(); }

int main() {
    vector<int> katta(1000000, 1);    // 1 mln element, ~4 MB
    long long s = 0;

    auto t1 = steady_clock::now();
    for (int i = 0; i < 1000; i++) s += qiymat_boyicha(katta);
    auto t2 = steady_clock::now();
    for (int i = 0; i < 1000; i++) s += havola_boyicha(katta);
    auto t3 = steady_clock::now();

    cout << "Qiymat bo'yicha (1000 chaqiruv): "
         << duration_cast<milliseconds>(t2 - t1).count() << " ms" << endl;
    cout << "const& bo'yicha (1000 chaqiruv): "
         << duration_cast<microseconds>(t3 - t2).count() << " mks" << endl;
    cout << "(s = " << s << ")" << endl;
    return 0;
}
```

Natija (namunaviy, `-O2` bilan):

```text
Qiymat bo'yicha (1000 chaqiruv): 327 ms
const& bo'yicha (1000 chaqiruv): 0 mks
(s = 4000)
```

**Tahlil:** ikkala funksiya ham faqat ikkita elementni o‘qiydi. Lekin qiymat bo‘yicha uzatilganda har chaqiruvda 4 MB ajratildi, nusxalandi va bo‘shatildi: 1000 chaqiruvda jami 4 GB ma’lumot ko‘chirildi va bu 0,3 sekund oldi. `const&` bo‘yicha esa faqat manzil uzatildi va vaqt o‘lchab bo‘lmaydigan darajada kichik chiqdi (1 mikrosekunddan kam).

**Apparat darajasida:** havola mashina darajasida ko‘rsatkichning o‘zi. `const vector<int>& v` parametri funksiyaga bitta 8 baytlik manzilni registr orqali uzatadi. Vektorda 10 ta yoki 10 million element bo‘lishidan qat’i nazar, narx bir xil.

**Muhim:** asosiy qoida: **vektorni funksiyaga sukut bo‘yicha** **`const&`** **bilan uzating**. Funksiya vektorni o‘zgartirishi kerak bo‘lsa, `&` bilan uzating. Qiymat bo‘yicha faqat funksiya ichida mustaqil nusxa haqiqatan kerak bo‘lsagina uzating.

### 6.3. Funksiyadan vektor qaytarish

11-mavzuda funksiyadan dinamik massiv qaytarganda egalikni chaqiruvchiga berib, “`delete[]` ni unutmang” deb izoh yozgan edik. Vektor bilan bu muammo yo‘q: vektorni oddiy qiymat kabi qaytarish mumkin.

**3-misol. Juft sonlardan iborat vektor qaytarish**

```cpp
#include <iostream>
#include <vector>
using namespace std;

// Yangi vektor yaratib qaytaradi. Egalik, delete[] haqida o'ylash shart emas.
vector<int> juftlar(const vector<int>& v) {
    vector<int> natija;
    for (int x : v)
        if (x % 2 == 0)
            natija.push_back(x);
    return natija;
}

int main() {
    vector<int> a = {5, 8, 13, 2, 7, 10, 4, 1, 6, 9};
    vector<int> j = juftlar(a);

    cout << "Juft sonlar (" << j.size() << " ta): ";
    for (int x : j) cout << x << " ";
    cout << endl;
    return 0;
}
```

Natija:

```text
Juft sonlar (5 ta): 8 2 10 4 6
```

**Tahlil:** 11-mavzuning 5.2-bo‘limidagi `juftlarni_ajrat` funksiyasi bilan solishtiring. U yerda ikki marta o‘tish, alohida `int& m` parametri va `main` da `delete[]` kerak edi. Bu yerda funksiya bitta o‘tishda vektorni to‘ldirdi va uni qaytardi. O‘lcham vektorning ichida, bo‘shatish avtomatik.

**Apparat darajasida: qaytarish qimmatmi?** Vektorni qaytarish butun mazmunni nusxalaydi deb o‘ylash mumkin. Aslida unday emas. C++17 da kompilyator `natija` obyektini to‘g‘ridan-to‘g‘ri chaqiruvchidagi `j` ning joyida yaratadi (bu **nusxani tashlab ketish**, copy elision deyiladi). Bunday imkon bo‘lmagan holatlarda ham vektor nusxalanmaydi, balki **ko‘chiriladi** (move): yangi obyekt eski obyektning uchta ko‘rsatkichini oladi, eski obyekt esa bo‘sh qoladi. Bu 4.4-bo‘limdagi `swap` kabi bir zumda bajariladi. Ko‘chirish semantikasi keyingi kurslarda batafsil o‘rganiladi.

### 6.4. Ikki o‘lchovli vektor

Vektorning elementi har qanday tur bo‘lishi mumkin, jumladan boshqa vektor ham. `vector<vector<int>>` — vektorlar vektori, ya’ni matritsa:

```cpp
vector<vector<int>> m(q, vector<int>(u, 0));   // q ta qator, har birida u ta 0
```

Bu 11-mavzuning 7.2-bo‘limidagi `int**` usulining xavfsiz o‘xshashi: tashqi vektor qatorlarni saqlaydi, har bir qator — alohida vektor va alohida uyum bloki. Bo‘shatish tartibini o‘ylash shart emas: tashqi vektor yo‘qolganda har bir qator o‘z blokini o‘zi bo‘shatadi.

**4-misol. Matritsa va notekis massiv**

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int q = 3, u = 4;
    vector<vector<int>> m(q, vector<int>(u, 0));   // q x u, hammasi 0

    for (int i = 0; i < q; i++)
        for (int j = 0; j < u; j++)
            m[i][j] = i * 10 + j;

    for (const vector<int>& qator : m) {
        for (int x : qator) cout << x << "\t";
        cout << endl;
    }

    // Notekis massiv: Paskal uchburchagi
    vector<vector<int>> p;
    for (int i = 0; i < 5; i++) {
        vector<int> qator(i + 1, 1);
        for (int j = 1; j < i; j++)
            qator[j] = p[i - 1][j - 1] + p[i - 1][j];
        p.push_back(qator);
    }
    for (const auto& qator : p) {
        for (int x : qator) cout << x << " ";
        cout << endl;
    }
    return 0;
}
```

Natija:

```text
0	1	2	3	
10	11	12	13	
20	21	22	23	
1 
1 1 
1 2 1 
1 3 3 1 
1 4 6 4 1
```

**Tahlil:** birinchi qismda 3 × 4 matritsa yaratildi va `m[i][j]` bilan to‘ldirildi. Chiqarishda `const vector<int>& qator` ishlatildi: har bir qator nusxalanmasdan o‘qildi. Ikkinchi qismda qatorlari turli uzunlikdagi Paskal uchburchagi tuzildi: har bir yangi qator `push_back` bilan qo‘shildi. 11-mavzuning 7.6-bo‘limidagi bilan solishtiring: u yerda `n + 1` ta `new` va shuncha `delete[]` kerak edi, bu yerda esa birortasi ham yo‘q.

**Diqqat:** `vector<vector<int>>` 11-mavzudagi `int**` kabi qatorlarni alohida bloklarda saqlaydi. Shuning uchun u 7.4-bo‘limda ko‘rilgan bitta blokli matritsadan kesh nuqtai nazaridan sekinroq. Katta matritsalar bilan tez ishlash kerak bo‘lsa, `vector<int> m(q * u);` va `m[i * u + j]` usuli afzal.

**Diqqat: keng tarqalgan xatolar**

- Faqat o‘qiydigan funksiyaga vektorni qiymat bo‘yicha uzatish. Dastur to‘g‘ri ishlaydi, lekin har chaqiruvda butun vektor nusxalanadi.
- Vektorni o‘zgartirishi kerak bo‘lgan funksiyaga qiymat bo‘yicha uzatish. O‘zgarishlar nusxada qoladi va yo‘qoladi.
- Funksiyadan lokal vektorga havola qaytarish: `vector<int>& f() { vector<int> v; return v; }`. Funksiya tugaganda `v` yo‘qoladi. Vektorni **qiymat** bo‘yicha qaytaring.
- `vector<vector<int>> m(q);` deb, keyin `m[i][j]` ga yozish. Qatorlar bo‘sh, ularga avval o‘lcham berish kerak.
- Diapazonli `for` da ichki vektorni nusxa sifatida olish: `for (vector<int> qator : m)`. Har bir qator nusxalanadi, `const&` kerak.

### Bob bo‘yicha xulosa

Vektor funksiyaga uch usulda uzatiladi. Qiymat bo‘yicha uzatishda butun vektor, jumladan uyumdagi barcha elementlar nusxalanadi va bu katta vektorlarda juda qimmat. Havola bo‘yicha uzatishda funksiya asl vektor bilan ishlaydi va uni o‘zgartira oladi. `const` havola bo‘yicha uzatishda asl vektor faqat o‘qiladi va bu eng ko‘p ishlatiladigan usul. Funksiyadan vektorni bemalol qiymat bo‘yicha qaytarish mumkin: kompilyator nusxani tashlab ketadi yoki vektorni arzon ko‘chiradi, egalik va bo‘shatish muammosi esa umuman yo‘qoladi. `vector<vector<int>>` dinamik matritsani xavfsiz tasvirlaydi va qatorlari turli uzunlikda bo‘lishi mumkin.

### Nazorat savollari

1. Vektorni funksiyaga uzatishning uchta usulini sanang va har biri qachon ishlatilishini ayting.
2. Qiymat bo‘yicha uzatishda xotirada nima sodir bo‘ladi? Nega bu 2-misolda shunchalik sekin ishladi?
3. Nega `const vector<int>&` parametr vektor o‘lchamidan qat’i nazar bir xil narxga ega?
4. 11-mavzudagi funksiyadan `int*` qaytarish bilan vektor qaytarishni egalik nuqtai nazaridan solishtiring.
5. Funksiyadan lokal vektorga havola qaytarish nega xato?
6. `vector<vector<int>> m(3, vector<int>(4));` qanday tuzilma yaratadi? U xotirada `int**` ga qanday o‘xshaydi?

### Amaliy topshiriqlar

**1-topshiriq.** `void toldir(vector<int>& v, int n)` va `void chiqar(const vector<int>& v)` funksiyalarini yozing. `toldir` vektorni 1 dan `n` gacha sonlar bilan to‘ldirsin.

**2-topshiriq.** `vector<int> birlashtir(const vector<int>& a, const vector<int>& b)` funksiyasini yozing. U ikkala vektor elementlaridan iborat yangi vektor qaytarsin.

**3-topshiriq.** `double ortacha(const vector<double>& v)` va `vector<double> ortachadan_katta(const vector<double>& v)` funksiyalarini yozing. Ikkinchisi birinchisidan foydalansin. Bo‘sh vektor holatini tekshiring.

**4-topshiriq.** 2-misolni 10 000, 100 000 va 1 000 000 elementli vektorlar bilan ishga tushirib, qiymat bo‘yicha uzatish vaqtini jadvalga yozing. Vaqt vektor o‘lchamiga qanday bog‘liq?

**5-topshiriq.** `vector<vector<int>>` yordamida foydalanuvchi kiritgan `q × u` matritsani transponirlovchi `vector<vector<int>> transponirla(const vector<vector<int>>& m)` funksiyasini yozing. 11-mavzuning 7.5-bo‘limidagi yechim bilan solishtiring.

**6-topshiriq.** Guruh jurnalini `vector<vector<int>>` ko‘rinishida tuzing: har bir talabaning baholari soni har xil bo‘lishi mumkin. Har bir talabaning o‘rtacha bahosini hisoblaydigan funksiya yozing va natijalarni `vector<double>` sifatida qaytaring.

## 7-bob. Vektor va oddiy massivning qiyosi

### Bobning maqsadi

Ushbu bobda uchta usul — statik massiv, `new[]` bilan qo‘lda boshqariladigan dinamik massiv va `vector` — bir joyda taqqoslanadi. Bitta masala uch xil usulda yechiladi, tezlik o‘lchanadi va har bir usul qachon o‘rinli ekani aniqlanadi.

Bob yakunida talaba uchala usulni kamida oltita belgi bo‘yicha taqqoslay olishi, bitta masalani massiv va vektor bilan yechib, ikki yechimni solishtira olishi, “vektor massivdan sekin” degan fikr qanchalik to‘g‘ri ekanini o‘lchov asosida baholay olishi hamda o‘z masalasi uchun to‘g‘ri tanlov qila olishi kerak.

### 7.1. Uch usulni taqqoslash jadvali

| Belgi                     | Statik massiv `int a[N]`                                | `new int[n]`                        | `vector<int>`                     |
| ------------------------- | ------------------------------------------------------- | ----------------------------------- | --------------------------------- |
| O‘lcham qachon ma’lum     | kompilyatsiya vaqtida                                   | ish vaqtida                         | ish vaqtida                       |
| O‘lchamni o‘zgartirish    | mumkin emas                                             | qo‘lda (yangi blok, nusxalash)      | avtomatik (`push_back`, `resize`) |
| Xotira qayerda            | stek yoki statik soha                                   | uyum                                | obyekt stekda, elementlar uyumda  |
| Bo‘shatish                | avtomatik                                               | qo‘lda `delete[]`                   | avtomatik                         |
| O‘lchamni bilish          | `sizeof(a) / sizeof(a[0])` (faqat e’lon qilingan joyda) | alohida o‘zgaruvchida saqlash kerak | `v.size()`                        |
| Nusxalash (`=`)           | mumkin emas                                             | faqat manzil nusxalanadi            | to‘liq nusxa                      |
| Funksiyaga uzatish        | manzil + o‘lcham                                        | manzil + o‘lcham                    | `const&` yoki `&`                 |
| Funksiyadan qaytarish     | mumkin emas                                             | mumkin, lekin egalik muammosi       | oddiy qiymat kabi                 |
| Chegarani tekshirish      | yo‘q                                                    | yo‘q                                | `at()` bilan bor                  |
| Asosiy xavf               | chegaradan chiqish, stek to‘lishi                       | sizish, osilib qolgan ko‘rsatkich   | yaroqsiz bo‘lgan iterator         |
| Element murojaati tezligi | bir xil                                                 | bir xil                             | bir xil                           |

### 7.2. Bitta masala — uch yechim

Masala: foydalanuvchi 0 kiritguncha sonlarni o‘qing va o‘rtacha qiymatdan katta sonlarni chiqaring. Sonlar soni oldindan noma’lum.

**1-misol. Statik massiv,** **`new[]`** **va** **`vector`**

```cpp
#include <iostream>
#include <vector>
using namespace std;

// Masala: 0 kiritilguncha sonlarni o'qing, o'rtachadan katta sonlarni chiqaring.

// 1-yechim: statik massiv. Sonlar soni MAX dan oshmasligi kerak.
void statik_yechim() {
    const int MAX = 100;
    int a[MAX];
    int n = 0, x;
    while (cin >> x && x != 0) {
        if (n == MAX) { cout << "Joy tugadi!" << endl; break; }
        a[n++] = x;
    }
    double s = 0;
    for (int i = 0; i < n; i++) s += a[i];
    double o = (n > 0) ? s / n : 0;
    cout << "Statik:   ";
    for (int i = 0; i < n; i++) if (a[i] > o) cout << a[i] << " ";
    cout << endl;
}

// 2-yechim: new[] va qo'lda kattalashtirish (11-mavzu)
void dinamik_yechim() {
    int sigim = 2, n = 0, x;
    int* a = new int[sigim];
    while (cin >> x && x != 0) {
        if (n == sigim) {
            int* yangi = new int[sigim * 2];
            for (int i = 0; i < n; i++) yangi[i] = a[i];
            delete[] a;
            a = yangi;
            sigim *= 2;
        }
        a[n++] = x;
    }
    double s = 0;
    for (int i = 0; i < n; i++) s += a[i];
    double o = (n > 0) ? s / n : 0;
    cout << "new[]:    ";
    for (int i = 0; i < n; i++) if (a[i] > o) cout << a[i] << " ";
    cout << endl;
    delete[] a;
}

// 3-yechim: vector
void vektor_yechim() {
    vector<int> a;
    int x;
    while (cin >> x && x != 0)
        a.push_back(x);
    double s = 0;
    for (int v : a) s += v;
    double o = a.empty() ? 0 : s / a.size();
    cout << "vector:   ";
    for (int v : a) if (v > o) cout << v << " ";
    cout << endl;
}

int main() {
    statik_yechim();
    dinamik_yechim();
    vektor_yechim();
    return 0;
}
```

Natija (har bir yechim uchun `4 9 2 7 0` kiritildi):

```text
4 9 2 7 0
Statik:   9 7 
4 9 2 7 0
new[]:    9 7 
4 9 2 7 0
vector:   9 7
```

**Tahlil:** uchala yechim bir xil natija berdi (o‘rtacha 5,5). Farq kodning o‘zida:

- **Statik massiv** eng sodda, lekin `MAX = 100` chegarasi bor. 101-sonda dastur “Joy tugadi!” deydi. Chegarani katta qilsak, stekda behuda joy egallanadi (11-mavzu, 3.3-bo‘lim).
- **`new[]`** yechimi har qanday miqdorni qabul qiladi, lekin uning yarmidan ko‘pi xotira boshqaruvi: sig‘im, kattalashtirish, `delete[]`. Har bir qator potensial xato manbai.
- **`vector`** yechimi eng qisqa va xavfsiz: chegara yo‘q, xotira boshqaruvi kodi yo‘q, `delete[]` yo‘q. Bo‘sh holat `empty()` bilan aniq tekshirildi.

Barcha uch yechim AddressSanitizer bilan sinovdan xatosiz o‘tdi.

### 7.3. Tezlikni o‘lchash: vektor sekinmi?

Ko‘pincha “vektor massivdan sekin” degan fikrni eshitish mumkin. Buni tekshiramiz: 10 million elementni 10 marta qo‘shib chiqamiz.

**2-misol.** **`new[]`****,** **`vector []`** **va** **`vector at()`**

```cpp
#include <iostream>
#include <vector>
#include <chrono>
using namespace std;
using namespace std::chrono;

int main() {
    const int N = 10000000;
    int* a = new int[N];
    vector<int> v(N);
    for (int i = 0; i < N; i++) { a[i] = i % 7; v[i] = i % 7; }

    long long s1 = 0, s2 = 0, s3 = 0;
    auto t0 = steady_clock::now();
    for (int k = 0; k < 10; k++) for (int i = 0; i < N; i++) s1 += a[i];
    auto t1 = steady_clock::now();
    for (int k = 0; k < 10; k++) for (int i = 0; i < N; i++) s2 += v[i];
    auto t2 = steady_clock::now();
    for (int k = 0; k < 10; k++) for (int i = 0; i < N; i++) s3 += v.at(i);
    auto t3 = steady_clock::now();

    cout << "new[] massiv: " << duration_cast<milliseconds>(t1 - t0).count() << " ms" << endl;
    cout << "vector []:    " << duration_cast<milliseconds>(t2 - t1).count() << " ms" << endl;
    cout << "vector at():  " << duration_cast<milliseconds>(t3 - t2).count() << " ms" << endl;
    cout << "(" << s1 << " " << s2 << " " << s3 << ")" << endl;
    delete[] a;
    return 0;
}
```

Natija (`-O2` bilan, ikki ishga tushirish):

```text
new[] massiv: 68 ms
vector []:    90 ms
vector at():  81 ms

new[] massiv: 70 ms
vector []:    59 ms
vector at():  55 ms
```

Natija (`-O0`, optimallashtirishsiz):

```text
new[] massiv: 269 ms
vector []:    330 ms
vector at():  841 ms
```

**Tahlil:** `-O2` bilan uchala usul bir xil tezlikda ishladi: ishga tushirishlar orasidagi farq (68 va 70, 90 va 59) usullar orasidagi farqdan katta. Bu tasodifiy tebranish: kompyuterda boshqa jarayonlar ham ishlaydi. Optimallashtirilgan kodda `v[i]` massivdagi `a[i]` bilan aynan bir xil mashina buyrug‘iga aylanadi (11-mavzu, 1.3-bo‘lim). `at()` dagi tekshiruv ham 3.1-bo‘limda aytilgandek amalda bepul.

`-O0` da esa rasm boshqacha: `at()` uch barobar sekin. Optimallashtirishsiz kompilyator har bir `v[i]` va `v.at(i)` uchun haqiqiy funksiya chaqiruvini yaratadi. Shuning uchun tezlikni hech qachon `-O0` (Debug rejim) da o‘lchamang.

**Muhim:** vektor elementiga murojaat oddiy massivdagi kabi tez. Vektorning haqiqiy qo‘shimcha narxi faqat ikki joyda: qayta ajratishlar (2-bob, `reserve` bilan kamaytiriladi) va keraksiz nusxalashlar (6-bob, `const&` bilan yo‘qotiladi).

### 7.4. Qaysi holatda nimani tanlash kerak?

1. **Odatiy holat —** **`vector`****.** O‘lcham ish vaqtida aniqlanadigan yoki o‘zgaradigan har qanday to‘plam uchun.
2. **Kichik, o‘lchami aniq va o‘zgarmas to‘plam — statik massiv.** Masalan, hafta kunlari nomlari (7 ta) yoki 3 × 3 matritsa. C++11 dagi `std::array` ham shu maqsadga xizmat qiladi (keyingi kurslarda).
3. **`new[]`** **/** **`delete[]`** **— faqat o‘quv maqsadida** yoki maxsus kutubxonalarni yozishda. Zamonaviy C++ kodida dinamik massivni qo‘lda boshqarish deyarli uchramaydi, ammo vektor ichida aynan shu mexanizm ishlashini tushunish muhim.

**Diqqat: keng tarqalgan xatolar**

- Tezlikni optimallashtirishsiz (`-O0`, Debug) o‘lchab, vektor sekin degan xulosaga kelish.
- Bitta ishga tushirish natijasiga ishonish. Vaqt o‘lchovlari har safar biroz farq qiladi, bir necha marta takrorlash kerak.
- O‘lchami oldindan noma’lum ma’lumot uchun “yetarlicha katta” statik massiv olish (`int a[100000];`).
- Vektor o‘rniga `new[]` ishlatib, “tezroq bo‘ladi” deb hisoblash. Tezlik bir xil, xavf esa ancha katta.

### Bob bo‘yicha xulosa

Statik massiv, `new[]` va `vector` elementlarni xotirada bir xil — uzluksiz blokda saqlaydi, shuning uchun elementga murojaat tezligi ham bir xil. Farq boshqaruvda. Statik massivning o‘lchami qat’iy. `new[]` moslashuvchan, lekin sizish va osilib qolgan ko‘rsatkich xavfi bilan keladi. `vector` esa moslashuvchanlik va xavfsizlikni birlashtiradi: o‘lchamini o‘zi biladi, o‘zi kengayadi, o‘zi bo‘shatiladi, nusxalanadi va funksiyadan qaytariladi. Optimallashtirilgan kodda `v[i]` va hatto `v.at(i)` oddiy massiv kabi tez. Shuning uchun C++ da dinamik to‘plam uchun odatiy tanlov — `vector`.

### Nazorat savollari

1. Statik massiv, `new[]` va `vector` ni o‘lcham, xotira sohasi va bo‘shatish bo‘yicha taqqoslang.
2. 1-misoldagi uchta yechimning har birida qaysi qatorlar xotira boshqaruviga tegishli?
3. Nega `-O2` bilan `v[i]` va `a[i]` bir xil tezlikda ishlaydi?
4. Nega tezlikni `-O0` rejimida o‘lchash noto‘g‘ri xulosaga olib keladi?
5. Vektorning qo‘shimcha narxi qaysi ikki joyda paydo bo‘ladi va uni qanday kamaytirish mumkin?
6. Qaysi holatlarda vektor o‘rniga statik massiv tanlash o‘rinli?

### Amaliy topshiriqlar

**1-topshiriq.** 1-misoldagi masalaga “eng ko‘p uchragan sonni chiqarish” talabini qo‘shing va uchala yechimni yangilang. Har bir yechimga necha qator qo‘shilganini solishtiring.

**2-topshiriq.** 1-misoldagi statik yechimni `MAX = 3` bilan sinab ko‘ring va 5 ta son kiriting. Qaysi sonlar yo‘qoldi? Natija to‘g‘rimi?

**3-topshiriq.** 2-misolni o‘z kompyuteringizda `-O0`, `-O1` va `-O2` bilan uch martadan ishga tushiring. Natijalarni jadvalga yozing va xulosa chiqaring.

**4-topshiriq.** 2-misolga yana bir variant qo‘shing: diapazonli `for` bilan vektor yig‘indisi. Uning tezligi indeksli sikldan farq qiladimi?

**5-topshiriq.** 8-mavzudagi biror saralash dasturini (masalan, pufaksimon saralash) statik massivdan vektorga o‘tkazing. Funksiya parametrlari qanday o‘zgardi?

**6-topshiriq.** Quyidagi vazifalar uchun qaysi usulni tanlaysiz va nega: (a) 12 oyning nomlari; (b) foydalanuvchi kiritgan noma’lum sondagi xaridlar; (c) 1000 × 1000 matritsa; (d) fayldan o‘qiladigan so‘zlar ro‘yxati; (e) shaxmat taxtasi.

## 8-bob. Kompleks amaliy loyiha: “Talabalar reytingi”

### Bobning maqsadi

Ushbu bobda mavzuning asosiy g‘oyalari bitta konsol dasturida birlashtiriladi: vektorga element qo‘shish va o‘chirish, vektorni funksiyalarga to‘g‘ri uzatish, iterator orqali qidirish, hajm va sig‘imni kuzatish. Dastur guruh talabalarining reyting ballarini saqlaydi va ular ustida asosiy amallarni bajaradi.

Bob yakunida talaba bir-biriga bog‘liq ikki vektor (parallel vektorlar) bilan ishlay olishi, har bir funksiya uchun parametr turini (`&` yoki `const&`) asoslab tanlay olishi, asl ma’lumotni buzmasdan reyting tuza olishi hamda vektor bilan bog‘liq mantiqiy xatolarni topib tuzata olishi kerak.

### 8.1. Loyiha masalasi va talablar

O‘qituvchi uchun “Talabalar reytingi” dasturini yozish kerak. Menyu orqali quyidagi amallar bajariladi:

1. **Qo‘shish** — talaba ismi va bali (0 dan 100 gacha) kiritiladi. Noto‘g‘ri ball qabul qilinmaydi.
2. **Ro‘yxat** — talabalar kiritilgan tartibda chiqariladi.
3. **Reyting** — talabalar ball bo‘yicha kamayish tartibida chiqariladi. Asl ro‘yxat tartibi o‘zgarmasligi kerak.
4. **Qidirish** — ism bo‘yicha talabani topish.
5. **O‘chirish** — ism bo‘yicha talabani o‘chirish.
6. **Statistika** — o‘rtacha, eng yuqori va eng past ball, a’lochilar (86 va undan yuqori) soni.
7. **Xotira** — vektorlarning hajmi va sig‘imi.
**0 — Chiqish**: dastur ishini tugatadi.

Texnik talablar: talabalar soni cheklanmagan, `new` / `delete` ishlatilmaydi, global o‘zgaruvchilar yo‘q, ma’lumotlar `main` da saqlanadi va funksiyalarga parametr sifatida uzatiladi.

### 8.2. Ma’lumotlarni tashkil qilish: parallel vektorlar

Har bir talaba uchun ikkita ma’lumot bor: ism (`string`) va ball (`int`). Ularni ikkita vektorda saqlaymiz:

```text
 indeks:     0          1          2         3
 ismlar:  [ "Ali" | "Dilnoza" | "Jasur" | "Madina" ]
 ballar:  [   78  |     95    |    64   |    88    ]
```

Bir xil indeksdagi elementlar bitta talabaga tegishli. Bunday tuzilma **parallel vektorlar** deyiladi. Uning asosiy qoidasi: **ikkala vektor doim bir xil o‘lchamda bo‘lishi va bir xil tartibda o‘zgarishi kerak**. Qo‘shishda ham, o‘chirishda ham ikkalasi birga o‘zgartiriladi. Agar bu qoida buzilsa, ismlar va ballar “siljib” qoladi. Buni 8.7-bo‘limda ko‘ramiz.

**Eslatma:** bir-biriga bog‘liq ma’lumotlarni bitta tuzilmaga birlashtirishning qulayroq usuli — `struct` (tuzilma). U keyingi kurslarda o‘rganiladi va 8.8-bo‘limda takomillashtirish yo‘nalishi sifatida ko‘rsatilgan.

### 8.3. Funksiyalarni loyihalash

Har bir funksiya uchun parametr turi uning vazifasidan kelib chiqib tanlandi (6-bob):

| Funksiya       | Parametrlar                                   | Nega aynan shunday                     |
| -------------- | --------------------------------------------- | -------------------------------------- |
| `talaba_qosh`  | `vector<string>&`, `vector<int>&`             | ikkala vektorga element qo‘shadi       |
| `royxat`       | `const vector<string>&`, `const vector<int>&` | faqat o‘qiydi                          |
| `reyting`      | `const vector<string>&`, `const vector<int>&` | faqat o‘qiydi, tartibni o‘zgartirmaydi |
| `qidir`        | `const vector<string>&`, `const string&`      | faqat o‘qiydi, indeks qaytaradi        |
| `talaba_ochir` | `vector<string>&`, `vector<int>&`             | ikkala vektordan o‘chiradi             |
| `statistika`   | `const vector<int>&`                          | faqat ballar kerak                     |
| `xotira`       | `const vector<string>&`, `const vector<int>&` | faqat o‘qiydi                          |

Faqat ikkita funksiya ma’lumotni o‘zgartiradi va faqat ular `&` oladi. Qolgan beshtasi `const&` oladi: kompilyator ularning ma’lumotni tasodifan buzishiga yo‘l qo‘ymaydi.

### 8.4. Eng nozik joylar

**Reyting: indekslarni saralash.** Talab: asl ro‘yxat tartibi o‘zgarmasin. Shuning uchun ballarning o‘zini emas, ularning **indekslarini** saralaymiz. `tartib` vektori `{0, 1, 2, 3}` bilan boshlanadi va 8-mavzudagi tanlash usulida `ballar[tartib[j]]` qiymati bo‘yicha saralanadi. Natijada `tartib` `{1, 3, 0, 2}` ga aylanadi: avval 1-talaba (Dilnoza, 95), keyin 3-talaba (Madina, 88) va hokazo. `ismlar` va `ballar` esa umuman o‘zgarmaydi, shuning uchun funksiya ularni `const&` bilan oladi.

**Qidirish:** **`find`** **va “topilmadi” belgisi.** `qidir` funksiyasi 5-bobdagi `find` dan foydalanadi va iteratorni `it - ismlar.begin()` orqali indeksga aylantiradi. Topilmasa, −1 qaytariladi. Chaqiruvchi har doim −1 ni tekshirishi shart: aks holda u `ballar[-1]` ga murojaat qiladi.

**O‘chirish: ikkala vektordan bir xil o‘rin.** `talaba_ochir` avval `qidir` bilan indeksni topadi, keyin `erase` ni ikkala vektorga bir xil `begin() + k` bilan qo‘llaydi.

### 8.5. Loyihaning to‘liq kodi

```cpp
#include <iostream>
#include <iomanip>
#include <string>
#include <vector>
#include <algorithm>    // find
using namespace std;

// ---------- Ma'lumotlar: ikkita parallel vektor ----------
// ismlar[i] va ballar[i] bitta talabaga tegishli

void talaba_qosh(vector<string>& ismlar, vector<int>& ballar) {
    string ism;
    int ball;
    cout << "Ism: ";
    cin >> ism;
    cout << "Ball (0-100): ";
    cin >> ball;
    if (ball < 0 || ball > 100) {
        cout << "Ball noto'g'ri, talaba qo'shilmadi" << endl;
        return;
    }
    ismlar.push_back(ism);
    ballar.push_back(ball);
}

void royxat(const vector<string>& ismlar, const vector<int>& ballar) {
    if (ismlar.empty()) { cout << "Ro'yxat bo'sh" << endl; return; }
    for (size_t i = 0; i < ismlar.size(); i++)
        cout << setw(3) << i + 1 << ". " << left << setw(12) << ismlar[i]
             << right << setw(4) << ballar[i] << endl;
}

// Reyting: asl vektorlar o'zgarmaydi, faqat indekslar saralanadi
void reyting(const vector<string>& ismlar, const vector<int>& ballar) {
    vector<size_t> tartib;
    for (size_t i = 0; i < ballar.size(); i++)
        tartib.push_back(i);

    // Tanlash usulida saralash (8-mavzu), ball bo'yicha kamayish tartibida
    for (size_t i = 0; i + 1 < tartib.size(); i++) {
        size_t eng = i;
        for (size_t j = i + 1; j < tartib.size(); j++)
            if (ballar[tartib[j]] > ballar[tartib[eng]])
                eng = j;
        swap(tartib[i], tartib[eng]);
    }

    for (size_t o = 0; o < tartib.size(); o++)
        cout << o + 1 << "-o'rin: " << ismlar[tartib[o]]
             << " (" << ballar[tartib[o]] << ")" << endl;
}

// Ism bo'yicha indeksni topadi; topilmasa -1
int qidir(const vector<string>& ismlar, const string& ism) {
    auto it = find(ismlar.begin(), ismlar.end(), ism);
    if (it == ismlar.end())
        return -1;
    return it - ismlar.begin();
}

void talaba_ochir(vector<string>& ismlar, vector<int>& ballar) {
    string ism;
    cout << "O'chiriladigan ism: ";
    cin >> ism;
    int k = qidir(ismlar, ism);
    if (k == -1) { cout << "Topilmadi" << endl; return; }
    ismlar.erase(ismlar.begin() + k);   // ikkala vektordan bir xil o'rin
    ballar.erase(ballar.begin() + k);
    cout << ism << " o'chirildi" << endl;
}

void statistika(const vector<int>& ballar) {
    if (ballar.empty()) { cout << "Ro'yxat bo'sh" << endl; return; }
    int s = 0, mx = ballar[0], mn = ballar[0], alo = 0;
    for (int b : ballar) {
        s += b;
        if (b > mx) mx = b;
        if (b < mn) mn = b;
        if (b >= 86) alo++;
    }
    cout << fixed << setprecision(2)
         << "O'rtacha: " << (double)s / ballar.size()
         << ", eng yuqori: " << mx << ", eng past: " << mn
         << ", a'lochilar (86+): " << alo << endl;
}

void xotira(const vector<string>& ismlar, const vector<int>& ballar) {
    cout << "ismlar: size = " << ismlar.size() << ", capacity = " << ismlar.capacity() << endl;
    cout << "ballar: size = " << ballar.size() << ", capacity = " << ballar.capacity() << endl;
}

int main() {
    vector<string> ismlar;
    vector<int> ballar;

    int tanlov;
    do {
        cout << "\n1-Qo'shish 2-Ro'yxat 3-Reyting 4-Qidirish 5-O'chirish "
                "6-Statistika 7-Xotira 0-Chiqish: ";
        cin >> tanlov;
        switch (tanlov) {
            case 1: talaba_qosh(ismlar, ballar); break;
            case 2: royxat(ismlar, ballar); break;
            case 3: reyting(ismlar, ballar); break;
            case 4: {
                string ism;
                cout << "Ism: ";
                cin >> ism;
                int k = qidir(ismlar, ism);
                if (k == -1) cout << "Topilmadi" << endl;
                else cout << "Ro'yxatda " << k + 1 << "-raqam, ball: " << ballar[k] << endl;
                break;
            }
            case 5: talaba_ochir(ismlar, ballar); break;
            case 6: statistika(ballar); break;
            case 7: xotira(ismlar, ballar); break;
            case 0: break;
            default: cout << "Noto'g'ri tanlov" << endl;
        }
    } while (tanlov != 0);

    cout << "Xayr!" << endl;
    return 0;
}
```

### 8.6. Dasturni sinash va natijalar

Dastur `-Wall -Wextra -fsanitize=address` bayroqlari bilan kompilyatsiya qilindi va ogohlantirishlarsiz, xatolarsiz ishladi. Sinov ssenariysi: to‘rtta talaba qo‘shildi, noto‘g‘ri balli beshinchi talaba rad etildi, ro‘yxat va reyting chiqarildi, Madina qidirildi, Jasur o‘chirildi, statistika va xotira holati ko‘rildi.

Natija (menyu qatori har safar takrorlanadi, bu yerda qisqartirilgan):

```text
Menyu: 1
Ism: Ali
Ball (0-100): 78
Menyu: 1
Ism: Dilnoza
Ball (0-100): 95
Menyu: 1
Ism: Jasur
Ball (0-100): 64
Menyu: 1
Ism: Madina
Ball (0-100): 88
Menyu: 1
Ism: Sardor
Ball (0-100): 120
Ball noto'g'ri, talaba qo'shilmadi
Menyu: 2
  1. Ali           78
  2. Dilnoza       95
  3. Jasur         64
  4. Madina        88
Menyu: 3
1-o'rin: Dilnoza (95)
2-o'rin: Madina (88)
3-o'rin: Ali (78)
4-o'rin: Jasur (64)
Menyu: 4
Ism: Madina
Ro'yxatda 4-raqam, ball: 88
Menyu: 5
O'chiriladigan ism: Jasur
Jasur o'chirildi
Menyu: 6
O'rtacha: 87.00, eng yuqori: 95, eng past: 78, a'lochilar (86+): 2
Menyu: 7
ismlar: size = 3, capacity = 4
ballar: size = 3, capacity = 4
Menyu: 0
Xayr!
```

**Tahlil:** 120 balli Sardor qabul qilinmadi va ro‘yxatga kirmadi. Reyting to‘g‘ri tartiblandi, asl ro‘yxat esa kiritilgan tartibda qoldi. Jasur o‘chirilgandan keyin statistika uchta talaba bo‘yicha hisoblandi: `(78 + 95 + 88) / 3 = 87`. Xotira hisobotida `size = 3`, `capacity = 4`: to‘rtinchi talaba qo‘shilganda sig‘im 4 ga yetgan edi, `erase` esa sig‘imni kamaytirmadi (2-bob).

### 8.7. Xatolarni qasddan chaqirib ko‘rish va ularni topish

Har bir tajribada asl koddan bitta o‘zgartirish qilinadi. Bu safar xatolarning ko‘pchiligi dasturni to‘xtatmaydi, balki **noto‘g‘ri natija** beradi. Vektor xotira xatolarini kamaytiradi, lekin mantiqiy xatolardan himoya qilmaydi.

**1-tajriba. Parallel vektorlardan faqat bittasidan o‘chirish**

`talaba_ochir` funksiyasidan `ballar.erase(ballar.begin() + k);` qatori olib tashlandi. To‘rtta talaba qo‘shilib, Dilnoza o‘chirildi va ro‘yxat chiqarildi:

```text
Dilnoza o'chirildi
  1. Ali           78
  2. Jasur         95
  3. Madina        64
```

**Tahlil:** dastur to‘xtamadi, AddressSanitizer ham hech narsa demadi. Lekin natija noto‘g‘ri: Jasur Dilnozaning 95 balini, Madina esa Jasurning 64 balini oldi. Ismlar vektoridan bitta element o‘chdi va qolganlari chapga surildi, ballar esa joyida qoldi. Endi ikki vektor o‘lchami ham farq qiladi: `ismlar.size() == 3`, `ballar.size() == 4`. Bu parallel vektorlarning asosiy qoidasi buzilganda yuz beradigan tipik xato.

**2-tajriba. Qidirish natijasini tekshirmaslik**

Menyuning 4-bandida `if (k == -1)` tekshiruvi olib tashlandi va ball `ballar.at(k)` orqali o‘qildi. Ro‘yxatda yo‘q “Bobur” qidirildi:

```text
Ism: terminate called after throwing an instance of 'std::out_of_range'
  what():  vector::_M_range_check: __n (which is 18446744073709551615) >= this->size() (which is 4)
Aborted
```

**Tahlil:** `qidir` −1 qaytardi. `at()` parametri `size_t` turida bo‘lgani uchun −1 ishorasiz songa o‘girildi va $2^{64} - 1$ ga aylandi (3.3-bo‘lim). `at()` indeksni tekshirdi va istisno chiqardi. Istisno ushlanmagani uchun dastur to‘xtatildi. Agar `at()` o‘rniga `ballar[k]` yozilganda, dastur blokdan oldingi xotirani o‘qib, tasodifiy son chiqargan bo‘lardi. Bu holatda `at()` xatoni yashirmadi, aksincha darhol va aniq ko‘rsatdi.

**3-tajriba. Vektorni qiymat bo‘yicha uzatish**

Menyuga “8-Bonus” bandi qo‘shildi. U har bir talabaga 5 ball qo‘shishi kerak:

```cpp
void bonus(vector<int> ballar) {        // XATO: nusxa olinadi
    for (int& b : ballar)
        b = min(b + 5, 100);
    cout << "Hammaga 5 ball qo'shildi" << endl;
}
```

Bonusdan keyin ro‘yxat:

```text
Hammaga 5 ball qo'shildi
  1. Ali           78
  2. Dilnoza       95
  3. Jasur         64
  4. Madina        88
```

**Tahlil:** funksiya “qo‘shildi” deb xabar berdi, lekin ballar o‘zgarmadi. Sikl ichida `int& b` havola to‘g‘ri yozilgan, ammo u **nusxadagi** elementlarga havola. Parametr `vector<int> ballar` qiymat bo‘yicha olingani uchun funksiya `main` dagi vektorning to‘liq nusxasi bilan ishladi va funksiya tugaganda nusxa yo‘qoldi. Tuzatish — bitta belgi: `vector<int>& ballar`. Kompilyator bu xatoni sezmaydi, chunki kod sintaktik jihatdan to‘g‘ri.

### 8.8. Loyihani takomillashtirish yo‘nalishlari

- **Bitta tuzilma.** Keyingi kurslarda `struct Talaba { string ism; int ball; };` va `vector<Talaba>` ishlatiladi. Shunda parallel vektorlar sinxronligi muammosi o‘z-o‘zidan yo‘qoladi.
- **Tez saralash.** Reytingda tanlash usuli o‘rniga `sort` dan foydalanish. Buning uchun taqqoslash funksiyasi kerak bo‘ladi, u ham keyingi kurslarda o‘rganiladi.
- **Takrorlanuvchi ismlar.** Hozir bir xil ismli ikki talaba qo‘shilsa, `qidir` faqat birinchisini topadi. Familiya qo‘shish yoki takrorlanishni tekshirish.
- **Faylga saqlash.** 14-mavzudan keyin ro‘yxatni faylga yozib, keyingi ishga tushirishda qayta yuklash.
- **Istisnolar bilan ishlash.** 13-mavzudan keyin noto‘g‘ri kiritishlarni (masalan, ball o‘rniga harf) istisno orqali qayta ishlash.

### 8.9. Mustaqil kompleks topshiriqlar

**1-topshiriq. Ballni yangilash**

Menyuga “Ballni o‘zgartirish” bandini qo‘shing. Foydalanuvchi ism va yangi ballni kiritadi. `qidir` funksiyasidan foydalaning va ballni 0–100 oralig‘ida tekshiring. Sinov: Ali bali 78 dan 90 ga o‘zgartirilsa, reytingda Ali 2-o‘ringa ko‘tarilishi kerak.

**2-topshiriq. To‘g‘ri bonus**

8.7-bo‘limdagi `bonus` funksiyasini tuzating va bonus miqdorini parametr qilib bering: `void bonus(vector<int>& ballar, int miqdor)`. Ball 100 dan oshmasin. Funksiya nechta talabaning bali 100 ga yetib cheklanganini qaytarsin.

**3-topshiriq. Guruhni ikkiga ajratish**

`void ajrat(const vector<string>& ismlar, const vector<int>& ballar, vector<string>& otganlar, vector<string>& qolganlar)` funksiyasini yozing: 56 va undan yuqori ball olganlar bir vektorga, qolganlar ikkinchisiga tushsin. Natijani chiqaring.

**4-topshiriq. Takrorlanishni taqiqlash**

`talaba_qosh` funksiyasini o‘zgartiring: ro‘yxatda shu ismli talaba bo‘lsa, yangi talaba qo‘shilmasin va xabar chiqsin. Tekshirish uchun `find` dan foydalaning.

**5-topshiriq. Bir nechta talabani o‘chirish**

Berilgan balldan past barcha talabalarni o‘chiradigan `int pastlarni_ochir(vector<string>& ismlar, vector<int>& ballar, int chegara)` funksiyasini yozing. 4.5-bo‘limdagi to‘g‘ri o‘chirish usulini qo‘llang va ikkala vektor sinxron qolishiga e’tibor bering. Funksiya o‘chirilganlar sonini qaytarsin.

**6-topshiriq. Massiv versiyasi**

Loyihani statik massivlar bilan qayta yozing (`string ismlar[50]; int ballar[50]; int soni;`). Ikkala versiyani solishtiring: qaysi funksiyalar murakkablashdi, qanday yangi tekshiruvlar kerak bo‘ldi, 51-talaba qo‘shilsa nima bo‘ladi?

### 8.10. Yakuniy nazorat savollari

1. Nega `reyting` funksiyasi ballarning o‘zini emas, indekslarni saralaydi? Bu funksiya parametrlarining turiga qanday ta’sir qiladi?
2. Parallel vektorlarning asosiy qoidasi nima? 1-tajribada u qanday buzildi va natijada nima bo‘ldi?
3. 2-tajribada nega −1 indeksi $2^{64} - 1$ ga aylandi? `at()` o‘rniga `[]` ishlatilganda nima bo‘lardi?
4. 3-tajribadagi xatoni kompilyator nega sezmadi? Uni qanday tuzatish mumkin?
5. Sinov oxirida nega `capacity()` 4 ga teng bo‘lib qoldi, holbuki talabalar 3 ta?
6. Loyihada qaysi funksiyalar `&`, qaysilari `const&` oladi? Agar `royxat` funksiyasi parametrlarni qiymat bo‘yicha olsa, natija o‘zgaradimi? Nima o‘zgaradi?

### Bob bo‘yicha xulosa

“Talabalar reytingi” loyihasida vektor bilan ishlashning barcha asosiy usullari birgalikda qo‘llandi. Talabalar soni cheklanmadi va dasturda birorta ham `new` yoki `delete` bo‘lmadi: xotirani vektorlar o‘zi boshqardi. Ma’lumotni o‘zgartiradigan funksiyalar vektorlarni havola orqali, faqat o‘qiydiganlari esa `const` havola orqali oldi. Reyting asl tartibni buzmaslik uchun indekslar vektorini saraladi, qidirish `find` va iterator arifmetikasi bilan bajarildi, o‘chirish esa ikkala vektorga bir xil o‘rinda qo‘llandi.

Qasddan kiritilgan xatolar muhim xulosani ko‘rsatdi: vektor xotira xatolarining katta qismini yo‘qotadi, lekin mantiqiy xatolardan himoya qilmaydi. Parallel vektorlar sinxronligining buzilishi va vektorni qiymat bo‘yicha uzatish dasturni to‘xtatmaydi, faqat noto‘g‘ri natija beradi. Tekshirilmagan indeks bilan `at()` esa xatoni darhol va aniq ko‘rsatdi. Shuning uchun parametr turlarini ongli tanlash, funksiya natijalarini tekshirish va ma’lumotlar yaxlitligini saqlash vektor bilan ishlashning asosiy qoidalaridir.
