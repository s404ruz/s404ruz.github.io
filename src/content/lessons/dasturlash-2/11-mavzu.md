---
title: "Assotsiativ konteynerlar"
subtitle: "std::map, std::set, std::pair. Qidiruv va saralash algoritmlari"
course: "dasturlash-2"
kind: "mavzu"
number: 11
slug: "11-mavzu"
notionId: "349bf1d8-d31f-813a-bb6e-f8b4d4841a48"
updated: "2026-12-16T12:37:00.000Z"
---

C++ standart kutubxonasida **assotsiativ konteynerlar** — bu ma'lumotlarni **kalit (key)** asosida tartiblab saqlaydigan va juda tez qidirish imkonini beradigan ma'lumotlar tuzilmalaridir. Ketma-ket konteynerlardan (`vector`, `list`) farqli o'laroq, assotsiativ konteynerlarda elementlar qo'shilish tartibida emas, balki **kalit bo'yicha avtomatik tartiblangan** holda saqlanadi. Ushbu qo'llanmada biz `std::pair`, `std::set`, `std::map` konteynerlarini hamda `std::sort`, `std::find` kabi qidiruv va saralash algoritmlarini batafsil ko'rib chiqamiz.

---

## 1-bob. Assotsiativ konteynerlarga kirish

### 1.1. Ketma-ket va assotsiativ konteynerlar farqi

Avvalgi qo'llanmada biz ketma-ket konteynerlar (`vector`, `list`, `deque`) bilan tanishdik. Ularda elementlar **dasturchi qo'shgan tartibda** saqlanadi. Agar siz avval 30, keyin 10, keyin 20 qo'shsangiz, ular xuddi shu tartibda turadi: `{30, 10, 20}`.

Assotsiativ konteynerlarda esa holatlar butunlay boshqacha. Elementlar **kalit qiymati bo'yicha avtomatik tartiblanadi**. Xuddi shu sonlarni `set` ga qo'shsangiz, ular `{10, 20, 30}` tartibda saqlanadi — qo'shish ketma-ketligidan qat'i nazar.

Buni hayotiy misolga o'xshatish mumkin: ketma-ket konteyner — bu siz kitoblarni javonga qo'ygan tartibda saqlaydigan javon. Assotsiativ konteyner esa — kutubxona katalogi: kitoblar muallif ismi yoki mavzu bo'yicha avtomatik tartiblanadi va kerakli kitobni topish juda tez.

### 1.2. Assotsiativ konteynerlar tasnifi

C++ da assotsiativ konteynerlar ikki guruhga bo'linadi:

**Tartiblangan (Ordered) konteynerlar** — ichki tuzilishi **Red-Black Tree** (o'z-o'zini muvozanatlashtiruvchi ikkilik daraxt):

- `std::set` — takrorlanmas elementlar to'plami
- `std::map` — kalit-qiymat juftliklari lug'ati
- `std::multiset` — takroriy elementlarga ruxsat beruvchi to'plam
- `std::multimap` — bir kalit — ko'p qiymat

**Tartiblanmagan (Unordered) konteynerlar** — ichki tuzilishi **Hash Table** (xesh-jadval):

- `std::unordered_set`, `std::unordered_map`
- `std::unordered_multiset`, `std::unordered_multimap`

### 1.3. Ichki tuzilishi: Red-Black Tree

Tartiblangan assotsiativ konteynerlar (`set`, `map`) ichki tuzilishi sifatida **Red-Black Tree** (Qizil-Qora daraxt) ma'lumotlar tuzilmasidan foydalanadi. Bu — o'z-o'zini muvozanatlashtiruvchi ikkilik qidiruv daraxtidir.

Bu daraxtning eng muhim xususiyati shundaki, u doim **muvozanatlangan** holatda qoladi — ya'ni eng uzun shox eng qisqa shoxdan ikki baravardan ko'p farq qilmaydi. Shu sababli barcha asosiy operatsiyalar (qo'shish, o'chirish, qidirish) **O(log n)** vaqt murakkabligiga ega bo'ladi.

Boshlovchi dasturchi sifatida Red-Black Tree ning ichki ishlashini tushunish shart emas. Muhimi — uning **natijasini** bilish: barcha operatsiyalar O(log n) va elementlar har doim tartiblangan holda saqlanadi.

### 1.4. Qachon qaysi konteyner ishlatiladi?

Umumiy ko'rsatma:

- **Takrorlanmas elementlar to'plami kerak bo'lsa** → `set`
- **Kalit bo'yicha qiymat saqlash kerak bo'lsa** → `map`
- **Tartib muhim emas, faqat tezlik kerak bo'lsa** → `unordered_set` yoki `unordered_map`
- **Bir kalitga bir nechta qiymat bog'lash kerak bo'lsa** → `multimap`

---

## 2-bob. `std::pair` — Juftlik tuzilmasi

### 2.1. `pair` nima?

`std::pair` — bu ikki xil turdagi qiymatni bitta ob'yektda saqlash uchun mo'ljallangan oddiy shablon tuzilmadir. U `<utility>` header faylida joylashgan (lekin `<map>` yoki `<algorithm>` qo'shilsa ham avtomatik keladi).

`pair` o'z-o'zicha konteyner emas, lekin u assotsiativ konteynerlarning **asosiy qurilish bloki** hisoblanadi — `map` ning har bir elementi aslida `pair<const Key, Value>` dir.

```cpp
#include <utility>
using namespace std;

pair<string, int> talaba;         // (string, int) juftligi
pair<int, double> koordinata;     // (int, double) juftligi
```

### 2.2. `pair` yaratish usullari

```cpp
// 1. To'g'ridan-to'g'ri
pair<string, int> p1("Ali", 20);

// 2. make_pair() funksiyasi bilan
auto p2 = make_pair("Vali", 22);

// 3. Ro'yxat bilan initsializatsiya (C++11)
pair<string, int> p3 = {"Sami", 19};

// 4. CTAD — Class Template Argument Deduction (C++17)
pair p4("Nodira", 21);  // Turlar avtomatik aniqlanadi
```

Amaliyotda `make_pair()` yoki ro'yxat bilan initsializatsiya eng ko'p ishlatiladi.

### 2.3. `first` va `second` a'zolariga murojaat

`pair` ning ikki a'zosi bor: `first` (birinchi qiymat) va `second` (ikkinchi qiymat):

```cpp
pair<string, int> talaba("Ali", 20);

cout << talaba.first << endl;    // Ali
cout << talaba.second << endl;   // 20

// Qiymatlarni o'zgartirish mumkin
talaba.second = 21;
cout << talaba.first << " yoshi: " << talaba.second << endl;  // Ali yoshi: 21
```

### 2.4. `pair` ni taqqoslash

`pair` ob'yektlari **leksikografik tartibda** taqqoslanadi — avval `first` solishtriladi, agar teng bo'lsa, `second` solishtriladi:

```cpp
pair<int, int> a(1, 5);
pair<int, int> b(1, 3);
pair<int, int> c(2, 1);

// a vs b: first teng (1 == 1), second bo'yicha: 5 > 3, demak a > b
// a vs c: first bo'yicha: 1 < 2, demak a < c

cout << (a > b) << endl;   // 1 (true)
cout << (a < c) << endl;   // 1 (true)
```

Bu xususiyat `pair` larni `set` yoki `vector` ichida saralashda juda foydali.

### 2.5. `pair` va `map` bog'liqligi

`map` konteynerining har bir elementi aslida `pair<const Key, Value>` sifatida saqlanadi. Shuning uchun `map` dan elementni olib, `first` (kalit) va `second` (qiymat) orqali murojaat qilinadi. Bu haqda 4-bobda batafsil to'xtalamiz.

### 2.6. Strukturali bog'lash (Structured Bindings, C++17)

C++17 dan boshlab `pair` qiymatlarini alohida o'zgaruvchilarga qulay tarzda "yoyib" olish mumkin:

```cpp
pair<string, int> talaba("Ali", 20);

// C++17: Structured Bindings
auto [ism, yosh] = talaba;
cout << ism << " — " << yosh << endl;  // Ali — 20
```

Bu sintaksis ayniqsa `map` bo'ylab iteratsiya qilishda juda qulay bo'ladi.

### 2.7. Amaliy misol

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<pair<string, int>> talabalar = {
        {"Ali", 85},
        {"Vali", 92},
        {"Sami", 78},
        {"Nodira", 96}
    };

    // Baho bo'yicha saralash (second bo'yicha)
    sort(talabalar.begin(), talabalar.end(),
         [](const pair<string,int> &a, const pair<string,int> &b) {
             return a.second > b.second;  // Kamayish tartibida
         });

    cout << "Reyting:" << endl;
    int tartib = 1;
    for (const auto &[ism, baho] : talabalar) {
        cout << tartib++ << ". " << ism << " — " << baho << endl;
    }

    return 0;
}
```

**Natija:**

```javascript
Reyting:
1. Nodira — 96
2. Vali — 92
3. Ali — 85
4. Sami — 78
```

---

## 3-bob. `std::set` — Takrorlanmas elementlar to'plami

### 3.1. `set` nima?

`std::set` — bu elementlarni **tartiblangan va takrorlanmas** holda saqlaydigan assotsiativ konteynerdir. Uning ikki asosiy xususiyati bor:

1. **Avtomatik tartiblash:** Elementlar qo'shilgan zahoti o'z joyiga joylashadi (standart holatda o'sish tartibida).
2. **Takrorlanmaslik:** Bir xil element ikki marta qo'shilmaydi. Agar mavjud element qayta qo'shilsa, u shunchaki e'tiborga olinmaydi.

Ishlatish uchun `<set>` header faylini qo'shish kerak:

```cpp
#include <set>
using namespace std;

set<int> sonlar;                         // Bo'sh set
set<string> mevalar = {"olma", "banan", "olma", "anor"};  
// Natija: {"anor", "banan", "olma"} — tartiblangan, takrorlarsiz
```

### 3.2. Ichki tuzilishi: Red-Black Tree

`set` ichki tuzilishi Red-Black Tree bo'lgani uchun, elementlar har doim tartiblangan holda saqlanadi. Yangi element qo'shilganda, daraxt o'zini qayta muvozanatlaydi. Bu barcha asosiy operatsiyalarning O(log n) bo'lishini kafolatlaydi.

### 3.3. Elementlarni qo'shish

```cpp
set<int> s;

// insert() — element qo'shish
s.insert(30);  // {30}
s.insert(10);  // {10, 30} — avtomatik tartiblangan!
s.insert(20);  // {10, 20, 30}
s.insert(10);  // {10, 20, 30} — takroriy element e'tiborga olinmadi

// insert() natijasi — pair<iterator, bool>
auto natija = s.insert(25);
if (natija.second) {
    cout << *natija.first << " qo'shildi" << endl;  // 25 qo'shildi
} else {
    cout << "Element allaqachon mavjud" << endl;
}

// emplace() — joyida yaratish (C++11)
s.emplace(15);  // {10, 15, 20, 25, 30}
```

`insert()` metodi `pair<iterator, bool>` qaytaradi: `bool` qiymati element muvaffaqiyatli qo'shilganmi yoki takroriy ekanligini bildiradi. Bu juda foydali xususiyat.

### 3.4. Elementlarni o'chirish

```cpp
set<int> s = {10, 20, 30, 40, 50};

// Qiymat bo'yicha o'chirish
s.erase(30);  // {10, 20, 40, 50} — 30 o'chirildi

// Iterator bo'yicha o'chirish
auto it = s.find(20);
if (it != s.end()) {
    s.erase(it);  // {10, 40, 50}
}

// Diapazon bo'yicha o'chirish
s.erase(s.begin(), s.find(50));  // {50}
```

### 3.5. Elementni qidirish

`set` da qidirish — uning eng kuchli tomoni. Barcha qidiruv operatsiyalari **O(log n)** vaqtda bajariladi:

```cpp
set<int> s = {10, 20, 30, 40, 50};

// find() — element topilsa iterator, topilmasa end() qaytaradi
auto it = s.find(30);
if (it != s.end()) {
    cout << "Topildi: " << *it << endl;  // Topildi: 30
}

// count() — element mavjudligini tekshirish (0 yoki 1)
if (s.count(25) == 0) {
    cout << "25 topilmadi" << endl;  // 25 topilmadi
}

// contains() — C++20 da qo'shilgan, eng qulay usul
// if (s.contains(30)) { cout << "Bor!"; }
```

### 3.6. Chegaraviy qidirish

`set` da ma'lum bir qiymatdan katta yoki kichik elementlarni topish uchun maxsus metodlar mavjud:

```cpp
set<int> s = {10, 20, 30, 40, 50};

// lower_bound() — berilgan qiymatdan katta yoki TENG bo'lgan birinchi element
auto lb = s.lower_bound(25);  // 30 ga ishora qiladi
cout << *lb << endl;          // 30

// upper_bound() — berilgan qiymatdan QATIY KATTA bo'lgan birinchi element
auto ub = s.upper_bound(30);  // 40 ga ishora qiladi
cout << *ub << endl;          // 40

// Diapazon: [20, 40) orasidagi elementlar
for (auto it = s.lower_bound(20); it != s.upper_bound(40); ++it) {
    cout << *it << " ";  // 20 30 40
}
```

Bu metodlar ayniqsa **diapazon bo'yicha qidirish** kerak bo'lganda juda foydali.

### 3.7. Elementlarga murojaat

`set` da elementlarga **faqat iterator** orqali murojaat qilish mumkin. `operator[]` yoki `at()` yo'q. Bundan tashqari, `set` elementlarini **o'zgartirish mumkin emas** — chunki elementning qiymati uning kaliti ham hisoblanadi. Qiymat o'zgartirilsa, tartib buziladi.

```cpp
set<int> s = {10, 20, 30};

// To'g'ri: iterator bilan o'qish
for (auto it = s.begin(); it != s.end(); ++it) {
    cout << *it << " ";  // 10 20 30
}

// NOTO'G'RI: elementni o'zgartirish
// *it = 100;  // Kompilyatsiya xatosi!
```

Elementni "o'zgartirish" uchun eski qiymatni o'chirib, yangisini qo'shish kerak.

### 3.8. `std::multiset`

`multiset` — bu `set` ning takroriy elementlarga ruxsat beradigan versiyasi:

```cpp
#include <set>

multiset<int> ms = {30, 10, 20, 10, 30, 10};
// Natija: {10, 10, 10, 20, 30, 30} — tartiblangan, takrorlar saqlangan

cout << ms.count(10) << endl;  // 3 (10 uch marta bor)
```

### 3.9. Ishlash tezligi (Big-O)

| **Operatsiya**                | **Murakkablik** | **Izoh**                           |
| ----------------------------- | --------------- | ---------------------------------- |
| Qo'shish (`insert`)           | **O(log n)**    | Daraxtga joylash + muvozanatlash   |
| O'chirish (`erase`)           | **O(log n)**    | Topish + o'chirish + muvozanatlash |
| Qidirish (`find`)             | **O(log n)**    | Ikkilik qidiruv daraxti bo'ylab    |
| `lower_bound` / `upper_bound` | **O(log n)**    | Chegaraviy qidirish                |
| Iteratsiya                    | **O(n)**        | Barcha elementlarni ko'rib chiqish |

### 3.10. Maxsus taqqoslash funksiyasi (Custom Comparator)

Standart holatda `set` elementlarni **o'sish tartibida** saqlaydi. Buni o'zgartirish uchun maxsus taqqoslash funksiyasi berish mumkin:

```cpp
// Kamayish tartibida
set<int, greater<int>> kamayuvchi = {30, 10, 50, 20};
// Natija: {50, 30, 20, 10}

// Lambda bilan (struct kerak)
struct IsmBoʻyicha {
    bool operator()(const string &a, const string &b) const {
        return a.length() < b.length();  // Uzunlik bo'yicha
    }
};

set<string, IsmBoʻyicha> ismlar = {"Ali", "Sardorbek", "Vali", "No"};
// Natija: {"No", "Ali", "Vali", "Sardorbek"}
```

### 3.11. Amaliy kod misoli

```cpp
#include <iostream>
#include <set>
#include <string>
using namespace std;

int main() {
    set<string> kurslar;

    // Kurslarni qo'shish
    kurslar.insert("Matematika");
    kurslar.insert("Fizika");
    kurslar.insert("Dasturlash");
    kurslar.insert("Matematika");  // Takroriy — e'tiborga olinmaydi
    kurslar.insert("Kimyo");

    // Chiqarish — avtomatik tartiblangan!
    cout << "Noyob kurslar (" << kurslar.size() << " ta):" << endl;
    for (const string &kurs : kurslar) {
        cout << "  - " << kurs << endl;
    }

    // Qidirish
    string qidirilgan = "Fizika";
    if (kurslar.count(qidirilgan)) {
        cout << "\n" << qidirilgan << " mavjud!" << endl;
    }

    // O'chirish
    kurslar.erase("Kimyo");
    cout << "\nKimyo o'chirilgandan keyin: " << kurslar.size() << " ta kurs" << endl;

    return 0;
}
```

**Natija:**

```javascript
Noyob kurslar (4 ta):
  - Dasturlash
  - Fizika
  - Kimyo
  - Matematika

Fizika mavjud!

Kimyo o'chirilgandan keyin: 3 ta kurs
```

---

## 4-bob. `std::map` — Kalit-qiymat juftliklari lug'ati

### 4.1. `map` nima?

`std::map` — bu ma'lumotlarni **kalit-qiymat juftliklari** sifatida saqlaydigan assotsiativ konteynerdir. U real hayotdagi lug'atga o'xshaydi: har bir so'z (kalit) o'ziga tegishli ta'rif (qiymat) bilan bog'langan.

`map` ning asosiy xususiyatlari:

1. **Kalit bo'yicha tartiblangan:** Elementlar kalit bo'yicha avtomatik o'sish tartibida saqlanadi.
2. **Kalit takrorlanmas:** Har bir kalit faqat bir marta bo'lishi mumkin.
3. **Tez qidirish:** Kalit bo'yicha O(log n) da qidirish.

```cpp
#include <map>
using namespace std;

map<string, int> yoshlar;  // kalit: string, qiymat: int
map<int, string> kodlar = {{404, "Topilmadi"}, {200, "OK"}, {500, "Server xatosi"}};
```

### 4.2. Ichki tuzilishi

`map` ham `set` kabi **Red-Black Tree** asosida qurilgan. Lekin `set` da faqat qiymat (u ham kalit) saqlanadi, `map` da esa har bir tugun **kalit-qiymat juftligini** (`pair<const Key, Value>`) saqlaydi. Daraxt **kalit** bo'yicha tartiblangan.

### 4.3. Element qo'shish

`map` ga element qo'shishning bir nechta usuli bor:

```cpp
map<string, int> yoshlar;

// 1. insert() — pair yordamida
yoshlar.insert(pair<string,int>("Ali", 20));
yoshlar.insert(make_pair("Vali", 22));
yoshlar.insert({"Sami", 19});  // C++11 initializer list

// 2. operator[] — eng qulay usul
yoshlar["Nodira"] = 21;
yoshlar["Sardor"] = 23;

// 3. emplace() — joyida yaratish (C++11)
yoshlar.emplace("Aziza", 20);

// 4. insert_or_assign() — mavjud bo'lsa yangilaydi (C++17)
yoshlar.insert_or_assign("Ali", 25);  // Ali ning yoshi 25 ga o'zgardi
```

### 4.4. `operator[]` va `at()` farqi

Bu ikki murojaat usuli o'rtasida juda muhim farq bor:

```cpp
map<string, int> yoshlar = {{"Ali", 20}, {"Vali", 22}};

// operator[] — kalit mavjud bo'lmasa YANGI ELEMENT YARATADI!
cout << yoshlar["Ali"] << endl;     // 20 — mavjud element
cout << yoshlar["Sami"] << endl;    // 0 — DIQQAT: "Sami" yangi element yaratildi!
cout << yoshlar.size() << endl;     // 3 (2 emas!)

// at() — kalit mavjud bo'lmasa OUT_OF_RANGE xatosi otadi
try {
    cout << yoshlar.at("Vali") << endl;    // 22 — to'g'ri
    cout << yoshlar.at("Nodira") << endl;  // XATO! out_of_range
}
catch (const out_of_range &e) {
    cout << "Topilmadi!" << endl;
}
```

> ⚠️ Muhim: `operator[]` kalit mavjud bo'lmasa **yangi element yaratadi** va unga default qiymat beradi (int uchun 0, string uchun ""). Bu ko'p boshlovchilarni chalkashtiradigan xususiyatdir. Agar faqat tekshirish kerak bo'lsa, `find()` yoki `count()` ishlating.

### 4.5. Element o'chirish

```cpp
map<string, int> yoshlar = {{"Ali", 20}, {"Vali", 22}, {"Sami", 19}};

// Kalit bo'yicha o'chirish
yoshlar.erase("Vali");  // Vali o'chirildi

// Iterator bo'yicha o'chirish
auto it = yoshlar.find("Ali");
if (it != yoshlar.end()) {
    yoshlar.erase(it);  // Ali o'chirildi
}

// Barcha elementlarni o'chirish
yoshlar.clear();
```

### 4.6. Element qidirish

```cpp
map<string, int> yoshlar = {{"Ali", 20}, {"Vali", 22}, {"Sami", 19}};

// find() — kalit bo'yicha qidirish, O(log n)
auto it = yoshlar.find("Vali");
if (it != yoshlar.end()) {
    cout << it->first << ": " << it->second << endl;  // Vali: 22
}

// count() — kalit mavjudligini tekshirish (0 yoki 1)
if (yoshlar.count("Ali") > 0) {
    cout << "Ali topildi!" << endl;
}
```

### 4.7. Chegaraviy qidirish

`set` kabi `map` da ham `lower_bound()` va `upper_bound()` metodlari mavjud:

```cpp
map<int, string> talabalar = {
    {101, "Ali"}, {105, "Vali"}, {110, "Sami"}, {115, "Nodira"}
};

// 105 dan katta yoki teng bo'lgan birinchi element
auto lb = talabalar.lower_bound(105);
cout << lb->first << ": " << lb->second << endl;  // 105: Vali

// 110 dan qat'iy katta bo'lgan birinchi element
auto ub = talabalar.upper_bound(110);
cout << ub->first << ": " << ub->second << endl;  // 115: Nodira
```

### 4.8. Iteratsiya: Structured Bindings bilan

`map` bo'ylab iteratsiya qilishning eng qulay usuli C++17 dagi Structured Bindings:

```cpp
map<string, int> yoshlar = {{"Ali", 20}, {"Vali", 22}, {"Sami", 19}};

// C++17: Structured Bindings — eng qulay
for (const auto &[ism, yosh] : yoshlar) {
    cout << ism << " — " << yosh << " yosh" << endl;
}

// C++11: auto bilan
for (const auto &juftlik : yoshlar) {
    cout << juftlik.first << " — " << juftlik.second << endl;
}

// Klassik usul
for (map<string,int>::iterator it = yoshlar.begin(); it != yoshlar.end(); ++it) {
    cout << it->first << " — " << it->second << endl;
}
```

**Natija (barchasi bir xil):**

```javascript
Ali — 20 yosh
Sami — 19 yosh
Vali — 22 yosh
```

E'tibor bering: `map` elementlarni **kalit bo'yicha tartiblangan** holda chiqardi (Ali, Sami, Vali — alifbo tartibida).

### 4.9. `std::multimap`

`multimap` — bitta kalitga **bir nechta qiymat** bog'lash imkonini beradi:

```cpp
#include <map>

multimap<string, string> fanlar;
fanlar.insert({"Ali", "Matematika"});
fanlar.insert({"Ali", "Fizika"});      // Bir xil kalit — ruxsat etilgan!
fanlar.insert({"Ali", "Dasturlash"});
fanlar.insert({"Vali", "Kimyo"});

// Ali ning barcha fanlari
auto diapazon = fanlar.equal_range("Ali");
for (auto it = diapazon.first; it != diapazon.second; ++it) {
    cout << it->first << ": " << it->second << endl;
}
```

> 💡 Muhim: `multimap` da `operator[]` yo'q, chunki bitta kalitga bir nechta qiymat to'g'ri kelishi mumkin — qaysi birini qaytarish kerakligi noaniq.

### 4.10. Ishlash tezligi (Big-O)

| **Operatsiya**            | **Murakkablik** | **Izoh**                        |
| ------------------------- | --------------- | ------------------------------- |
| Qo'shish (`insert`, `[]`) | **O(log n)**    | Daraxtga joylash                |
| O'chirish (`erase`)       | **O(log n)**    | Topish + o'chirish              |
| Qidirish (`find`, `at`)   | **O(log n)**    | Kalit bo'yicha                  |
| `operator[]`              | **O(log n)**    | Mavjud bo'lmasa yangi yaratadi! |
| Iteratsiya                | **O(n)**        | Barcha juftliklarni ko'rish     |

### 4.11. Amaliy kod misoli

```cpp
#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    map<string, string> telefonlar;

    // Kontaktlar qo'shish
    telefonlar["Ali"] = "+998901234567";
    telefonlar["Vali"] = "+998907654321";
    telefonlar["Sami"] = "+998901112233";
    telefonlar["Nodira"] = "+998909998877";

    // Barcha kontaktlar (kalit bo'yicha tartiblangan)
    cout << "Telefon daftarchasi:" << endl;
    for (const auto &[ism, raqam] : telefonlar) {
        cout << "  " << ism << ": " << raqam << endl;
    }

    // Qidirish
    string qidiruv = "Vali";
    auto it = telefonlar.find(qidiruv);
    if (it != telefonlar.end()) {
        cout << "\n" << qidiruv << " ning raqami: " << it->second << endl;
    } else {
        cout << "\n" << qidiruv << " topilmadi!" << endl;
    }

    // Yangilash
    telefonlar["Ali"] = "+998901111111";
    cout << "\nAli ning yangi raqami: " << telefonlar["Ali"] << endl;

    // O'chirish
    telefonlar.erase("Sami");
    cout << "\nSami o'chirildi. Qoldi: " << telefonlar.size() << " ta kontakt" << endl;

    return 0;
}
```

**Natija:**

```javascript
Telefon daftarchasi:
  Ali: +998901234567
  Nodira: +998909998877
  Sami: +998901112233
  Vali: +998907654321

Vali ning raqami: +998907654321

Ali ning yangi raqami: +998901111111

Sami o'chirildi. Qoldi: 3 ta kontakt
```

---

## 5-bob. Tartiblanmagan konteynerlar

### 5.1. Xesh-jadval asosidagi tuzilma

`unordered_set` va `unordered_map` ichki tuzilishi **xesh-jadval (hash table)** dir. Har bir element qo'shilayotganda, uning kalitidan maxsus **xesh funksiyasi** orqali raqamli indeks hisoblanadi va element shu indeksga mos "chelak"ga (bucket) joylashtiriladi.

Bu yondashuvning afzalligi — **o'rtacha holda O(1)** vaqt murakkabligi. Lekin eng yomon holatda (ko'p xesh to'qnashuvlar bo'lganda) O(n) ga tushishi mumkin.

### 5.2. `unordered_set`

```cpp
#include <unordered_set>

unordered_set<int> s = {30, 10, 50, 20, 40};

s.insert(25);           // O(1) o'rtacha
s.erase(10);            // O(1) o'rtacha
bool bor = s.count(30); // O(1) o'rtacha

// DIQQAT: elementlar tartiblangan EMAS!
for (int x : s) cout << x << " ";  // Tartib kafolatlanmaydi
```

### 5.3. `unordered_map`

```cpp
#include <unordered_map>

unordered_map<string, int> yoshlar;
yoshlar["Ali"] = 20;    // O(1) o'rtacha
yoshlar["Vali"] = 22;   // O(1) o'rtacha

auto it = yoshlar.find("Ali");  // O(1) o'rtacha
```

### 5.4. Ishlash tezligi

| **Operatsiya** | **`map`** **/** **`set`**     | **`unordered_map`** **/** **`unordered_set`** |
| -------------- | ----------------------------- | --------------------------------------------- |
| Qo'shish       | O(log n)                      | **O(1)** o'rtacha, O(n) eng yomon             |
| Qidirish       | O(log n)                      | **O(1)** o'rtacha, O(n) eng yomon             |
| O'chirish      | O(log n)                      | **O(1)** o'rtacha, O(n) eng yomon             |
| Tartib         | ✅ Kalit bo'yicha tartiblangan | ❌ Tartiblanmagan                              |

### 5.5. Qachon `unordered` konteyner tanlash kerak?

- **Tartib kerak emas va faqat tezlik muhim bo'lsa** → `unordered_map` / `unordered_set`
- **Tartib kerak bo'lsa yoki** **`lower_bound`****/****`upper_bound`** **ishlatish kerak bo'lsa** → `map` / `set`

---

## 6-bob. Qidiruv algoritmlari

### 6.1. `std::find()` — Ketma-ket qidirish

`std::find()` — konteynerda elementni **boshidan oxirigacha ketma-ket** qidiradigan algoritm. U har qanday konteyner bilan ishlaydi, lekin **O(n)** vaqt murakkabligiga ega:

```cpp
#include <algorithm>
#include <vector>

vector<int> v = {10, 20, 30, 40, 50};

auto it = find(v.begin(), v.end(), 30);
if (it != v.end()) {
    cout << "Topildi: " << *it << endl;          // Topildi: 30
    cout << "Indeks: " << (it - v.begin()) << endl; // Indeks: 2
} else {
    cout << "Topilmadi" << endl;
}
```

### 6.2. `std::find_if()` — Shart bo'yicha qidirish

`find_if()` — berilgan shartga mos keladigan **birinchi** elementni topadi:

```cpp
vector<int> v = {3, 7, 12, 5, 18, 9};

// Birinchi juft sonni topish
auto it = find_if(v.begin(), v.end(), [](int x) {
    return x % 2 == 0;
});

if (it != v.end()) {
    cout << "Birinchi juft son: " << *it << endl;  // 12
}

// Birinchi 10 dan katta sonni topish
auto it2 = find_if(v.begin(), v.end(), [](int x) {
    return x > 10;
});
cout << "10 dan katta birinchi: " << *it2 << endl;  // 12
```

### 6.3. `std::binary_search()` — Ikkilik qidirish

`binary_search()` — **tartiblangan** konteynerlarda ishlaydi va element mavjud yoki yo'qligini **O(log n)** da aniqlaydi:

```cpp
vector<int> v = {10, 20, 30, 40, 50};  // Tartiblangan bo'lishi SHART!

bool bor = binary_search(v.begin(), v.end(), 30);
cout << (bor ? "Topildi" : "Topilmadi") << endl;  // Topildi

bool bor2 = binary_search(v.begin(), v.end(), 25);
cout << (bor2 ? "Topildi" : "Topilmadi") << endl;  // Topilmadi
```

> ⚠️ Muhim: `binary_search()` faqat `true` yoki `false` qaytaradi — elementning o'zini yoki pozitsiyasini bermaydi. Pozitsiya kerak bo'lsa, `lower_bound()` ishlating.

### 6.4. `std::lower_bound()` va `std::upper_bound()`

Bu algoritmlar **tartiblangan** konteynerlarda ishlaydi va element pozitsiyasini O(log n) da topadi:

```cpp
vector<int> v = {10, 20, 30, 30, 40, 50};

// lower_bound — berilgan qiymatdan >= bo'lgan birinchi element
auto lb = lower_bound(v.begin(), v.end(), 30);
cout << "lower_bound(30): indeks " << (lb - v.begin()) << endl;  // indeks 2

// upper_bound — berilgan qiymatdan > bo'lgan birinchi element
auto ub = upper_bound(v.begin(), v.end(), 30);
cout << "upper_bound(30): indeks " << (ub - v.begin()) << endl;  // indeks 4

// 30 necha marta bor?
cout << "30 soni: " << (ub - lb) << " marta" << endl;  // 2 marta
```

### 6.5. `std::count()` va `std::count_if()`

```cpp
vector<int> v = {1, 2, 3, 2, 5, 2, 7};

// count — aniq qiymatni sanash
int soni = count(v.begin(), v.end(), 2);
cout << "2 soni: " << soni << endl;  // 3

// count_if — shart bo'yicha sanash
int juftlar = count_if(v.begin(), v.end(), [](int x) {
    return x % 2 == 0;
});
cout << "Juft sonlar: " << juftlar << endl;  // 3
```

### 6.6. Konteynerning `find()` metodi vs STL `std::find()`

`set` va `map` ning **o'z** **`find()`** **metodi** bor va u STL ning `std::find()` algoritmidan **ancha tezroq**:

- **`set::find()`** — O(log n) — Red-Black Tree bo'ylab qidiradi.
- **`std::find()`** — O(n) — elementlarni boshidan oxirigacha ketma-ket ko'rib chiqadi.

Shuning uchun `set` va `map` bilan ishlashda **har doim konteynerning o'z** **`find()`** **metodini** ishlating:

```cpp
set<int> s = {10, 20, 30, 40, 50};

// TO'G'RI — O(log n)
auto it1 = s.find(30);

// NOTO'G'RI — O(n), sekinroq!
auto it2 = find(s.begin(), s.end(), 30);
```

### 6.7. Amaliy misol: talabalarni turli usullarda qidirish

```cpp
#include <iostream>
#include <vector>
#include <set>
#include <map>
#include <algorithm>
using namespace std;

int main() {
    // 1. vector da find bilan qidirish — O(n)
    vector<string> vTalabalar = {"Ali", "Vali", "Sami", "Nodira"};
    auto it = find(vTalabalar.begin(), vTalabalar.end(), "Sami");
    if (it != vTalabalar.end())
        cout << "vector: " << *it << " topildi" << endl;

    // 2. set da find bilan qidirish — O(log n)
    set<string> sTalabalar(vTalabalar.begin(), vTalabalar.end());
    auto it2 = sTalabalar.find("Sami");
    if (it2 != sTalabalar.end())
        cout << "set: " << *it2 << " topildi" << endl;

    // 3. map da find bilan qidirish — O(log n)
    map<string, int> mTalabalar = {{"Ali", 85}, {"Sami", 92}};
    auto it3 = mTalabalar.find("Sami");
    if (it3 != mTalabalar.end())
        cout << "map: " << it3->first << " = " << it3->second << endl;

    return 0;
}
```

---

## 7-bob. Saralash algoritmlari

### 7.1. `std::sort()` — Asosiy saralash

`std::sort()` — C++ standart kutubxonasidagi eng ko'p ishlatiladigan saralash algoritmidir. U **IntroSort** (Quicksort + Heapsort + Insertion sort aralashmasi) algoritmini ishlatadi va **O(n log n)** vaqt murakkabligiga ega.

```cpp
#include <algorithm>
#include <vector>

vector<int> v = {50, 30, 10, 40, 20};

// O'sish tartibida saralash (standart)
sort(v.begin(), v.end());
// Natija: {10, 20, 30, 40, 50}

// Kamayish tartibida saralash
sort(v.begin(), v.end(), greater<int>());
// Natija: {50, 40, 30, 20, 10}
```

> ⚠️ Muhim: `std::sort()` faqat **Random Access Iterator** ni qo'llab-quvvatlaydigan konteynerlar bilan ishlaydi: `vector`, `deque`, `array` va oddiy massivlar. `list` va `set`/`map` bilan ishlamaydi!

### 7.2. Maxsus taqqoslash funksiyasi (Custom Comparator)

Murakkab ob'yektlarni saralash uchun maxsus taqqoslash funksiyasi (lambda yoki funksiya) berish mumkin:

```cpp
struct Talaba {
    string ism;
    int baho;
    double gpa;
};

vector<Talaba> talabalar = {
    {"Ali", 85, 3.8},
    {"Vali", 92, 3.5},
    {"Sami", 78, 4.0},
    {"Nodira", 92, 3.9}
};

// Baho bo'yicha kamayish tartibida
sort(talabalar.begin(), talabalar.end(),
     [](const Talaba &a, const Talaba &b) {
         return a.baho > b.baho;
     });

// Ism bo'yicha alifbo tartibida
sort(talabalar.begin(), talabalar.end(),
     [](const Talaba &a, const Talaba &b) {
         return a.ism < b.ism;
     });

// Murakkab saralash: avval baho (kamayish), teng bo'lsa GPA (kamayish)
sort(talabalar.begin(), talabalar.end(),
     [](const Talaba &a, const Talaba &b) {
         if (a.baho != b.baho) return a.baho > b.baho;
         return a.gpa > b.gpa;
     });
```

### 7.3. `std::stable_sort()` — Barqaror saralash

`stable_sort()` — teng qiymatli elementlarning **asl tartibini saqlab qoladigan** saralash algoritmi:

```cpp
vector<Talaba> talabalar = {
    {"Ali", 85, 3.8},
    {"Vali", 92, 3.5},
    {"Sami", 92, 4.0},   // Vali va Sami bahosi teng
    {"Nodira", 78, 3.9}
};

// stable_sort: teng baholi talabalar asl tartibda qoladi
stable_sort(talabalar.begin(), talabalar.end(),
            [](const Talaba &a, const Talaba &b) {
                return a.baho > b.baho;
            });
// Natija: Vali(92), Sami(92), Ali(85), Nodira(78)
// Vali Sami dan oldin — asl tartib saqlandi!
```

`std::sort()` da esa Vali va Sami o'rinlari almashib qolishi mumkin — bu kafolatlanmaydi.

### 7.4. `std::partial_sort()` — Qisman saralash

Agar sizga faqat **eng katta (yoki eng kichik) k ta element** kerak bo'lsa, butun massivni saralash shart emas:

```cpp
vector<int> v = {50, 30, 10, 40, 20, 80, 60, 70};

// Faqat eng kichik 3 ta elementni saralash
partial_sort(v.begin(), v.begin() + 3, v.end());
// Natija: {10, 20, 30, ...qolganlari tartibsiz...}

cout << "Top 3 kichik: ";
for (int i = 0; i < 3; i++) cout << v[i] << " ";  // 10 20 30
```

Bu `sort()` dan tezroq ishlaydi — O(n log k) vs O(n log n).

### 7.5. `std::nth_element()` — N-chi elementni topish

Butun massivni saralamay, **n-chi eng kichik (yoki katta) elementni** topish uchun ishlatiladi. Masalan, medianni topish:

```cpp
vector<int> v = {50, 30, 10, 40, 20};

// 2-indeksdagi element (median) to'g'ri joyga qo'yiladi
nth_element(v.begin(), v.begin() + 2, v.end());
cout << "Median: " << v[2] << endl;  // 30
// v[2] dan oldingilar kichikroq, keyingilar kattaroq (lekin tartibsiz)
```

Vaqt murakkabligi **O(n)** — bu `sort()` ning O(n log n) dan ancha tez.

### 7.6. `std::is_sorted()` — Tartiblangan yoki yo'q?

```cpp
vector<int> v1 = {10, 20, 30, 40, 50};
vector<int> v2 = {50, 30, 10, 40, 20};

cout << is_sorted(v1.begin(), v1.end()) << endl;  // 1 (true)
cout << is_sorted(v2.begin(), v2.end()) << endl;  // 0 (false)
```

### 7.7. Qaysi konteynerlarni `std::sort()` bilan saralash mumkin?

`std::sort()` faqat **Random Access Iterator** ni qo'llab-quvvatlaydigan konteynerlar bilan ishlaydi:

- `vector` ✅
- `deque` ✅
- `array` ✅
- Oddiy C-massiv ✅
- `list` ❌ (o'zining `list::sort()` metodi bor)
- `set` / `map` ❌ (allaqachon tartiblangan, saralash kerak emas va mumkin emas)

### 7.8. Amaliy misol: talabalarni turli mezonlar bo'yicha saralash

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Talaba {
    string ism;
    int baho;
};

void chiqar(const vector<Talaba> &t, const string &sarlavha) {
    cout << "\n" << sarlavha << ":" << endl;
    for (const auto &tal : t) {
        cout << "  " << tal.ism << " — " << tal.baho << endl;
    }
}

int main() {
    vector<Talaba> talabalar = {
        {"Ali", 85}, {"Vali", 92}, {"Sami", 78},
        {"Nodira", 96}, {"Sardor", 88}
    };

    // 1. Baho bo'yicha (o'sish)
    sort(talabalar.begin(), talabalar.end(),
         [](const Talaba &a, const Talaba &b) { return a.baho < b.baho; });
    chiqar(talabalar, "Baho bo'yicha (o'sish)");

    // 2. Baho bo'yicha (kamayish) — reyting
    sort(talabalar.begin(), talabalar.end(),
         [](const Talaba &a, const Talaba &b) { return a.baho > b.baho; });
    chiqar(talabalar, "Reyting (kamayish)");

    // 3. Ism bo'yicha (alifbo)
    sort(talabalar.begin(), talabalar.end(),
         [](const Talaba &a, const Talaba &b) { return a.ism < b.ism; });
    chiqar(talabalar, "Ism bo'yicha (alifbo)");

    // 4. Top 3 ni topish (partial_sort)
    sort(talabalar.begin(), talabalar.end(),
         [](const Talaba &a, const Talaba &b) { return a.baho > b.baho; });
    cout << "\nTop 3:" << endl;
    for (int i = 0; i < 3 && i < talabalar.size(); i++) {
        cout << "  " << (i+1) << ". " << talabalar[i].ism
             << " — " << talabalar[i].baho << endl;
    }

    return 0;
}
```

**Natija:**

```javascript
Baho bo'yicha (o'sish):
  Sami — 78
  Ali — 85
  Sardor — 88
  Vali — 92
  Nodira — 96

Reyting (kamayish):
  Nodira — 96
  Vali — 92
  Sardor — 88
  Ali — 85
  Sami — 78

Ism bo'yicha (alifbo):
  Ali — 85
  Nodira — 96
  Sami — 78
  Sardor — 88
  Vali — 92

Top 3:
  1. Nodira — 96
  2. Vali — 92
  3. Sardor — 88
```

---

## 8-bob. Amaliy loyiha — Telefon daftarchasi va talabalar reytingi

```cpp
#include <iostream>
#include <map>
#include <set>
#include <vector>
#include <algorithm>
#include <string>
using namespace std;

// ========== 1. TELEFON DAFTARCHASI (map) ==========
class TelefonDaftarchasi {
    map<string, string> kontaktlar;
public:
    void qoshish(const string &ism, const string &raqam) {
        kontaktlar[ism] = raqam;
        cout << "\u2705 " << ism << " qo'shildi" << endl;
    }

    void qidirish(const string &ism) const {
        auto it = kontaktlar.find(ism);
        if (it != kontaktlar.end()) {
            cout << "\ud83d\udcde " << it->first << ": " << it->second << endl;
        } else {
            cout << "\u274c " << ism << " topilmadi" << endl;
        }
    }

    void ochirish(const string &ism) {
        if (kontaktlar.erase(ism)) {
            cout << "\ud83d\uddd1\ufe0f " << ism << " o'chirildi" << endl;
        } else {
            cout << "\u274c " << ism << " topilmadi" << endl;
        }
    }

    void hammasiniKorsat() const {
        cout << "\n\ud83d\udcd6 Telefon daftarchasi (" << kontaktlar.size() << " ta):" << endl;
        for (const auto &[ism, raqam] : kontaktlar) {
            cout << "  " << ism << ": " << raqam << endl;
        }
    }
};

// ========== 2. NOYOB KURSLAR (set) ==========
class KurslarRoyxati {
    set<string> kurslar;
public:
    void qoshish(const string &kurs) {
        auto [it, kiritildi] = kurslar.insert(kurs);
        if (kiritildi)
            cout << "\u2705 " << kurs << " qo'shildi" << endl;
        else
            cout << "\u26a0\ufe0f " << kurs << " allaqachon mavjud" << endl;
    }

    void hammasiniKorsat() const {
        cout << "\n\ud83d\udcda Noyob kurslar (" << kurslar.size() << " ta):" << endl;
        for (const string &k : kurslar) {
            cout << "  - " << k << endl;
        }
    }
};

// ========== 3. TALABALAR REYTINGI (vector + sort + find) ==========
struct Talaba {
    string ism;
    int baho;
};

int main() {
    // --- Telefon daftarchasi ---
    cout << "=== TELEFON DAFTARCHASI ===" << endl;
    TelefonDaftarchasi daftar;
    daftar.qoshish("Ali", "+998901234567");
    daftar.qoshish("Vali", "+998907654321");
    daftar.qoshish("Sami", "+998901112233");
    daftar.qoshish("Nodira", "+998909998877");
    daftar.hammasiniKorsat();
    daftar.qidirish("Vali");
    daftar.ochirish("Sami");
    daftar.hammasiniKorsat();

    // --- Noyob kurslar ---
    cout << "\n=== NOYOB KURSLAR ===" << endl;
    KurslarRoyxati kurslar;
    kurslar.qoshish("Dasturlash");
    kurslar.qoshish("Matematika");
    kurslar.qoshish("Fizika");
    kurslar.qoshish("Dasturlash");  // Takroriy!
    kurslar.qoshish("Kimyo");
    kurslar.hammasiniKorsat();

    // --- Talabalar reytingi ---
    cout << "\n=== TALABALAR REYTINGI ===" << endl;
    vector<Talaba> talabalar = {
        {"Ali", 85}, {"Vali", 92}, {"Sami", 78},
        {"Nodira", 96}, {"Sardor", 88}
    };

    // Reyting bo'yicha saralash
    sort(talabalar.begin(), talabalar.end(),
         [](const Talaba &a, const Talaba &b) {
             return a.baho > b.baho;
         });

    cout << "\n\ud83c\udfc6 Reyting:" << endl;
    int tartib = 1;
    for (const auto &t : talabalar) {
        cout << "  " << tartib++ << ". " << t.ism << " — " << t.baho << endl;
    }

    // Talabani qidirish
    string qidiruv = "Sardor";
    auto it = find_if(talabalar.begin(), talabalar.end(),
                      [&qidiruv](const Talaba &t) { return t.ism == qidiruv; });
    if (it != talabalar.end()) {
        int pozitsiya = (it - talabalar.begin()) + 1;
        cout << "\n\ud83d\udd0d " << it->ism << " reytingda "
             << pozitsiya << "-o'rinda (" << it->baho << " ball)" << endl;
    }

    return 0;
}
```

**Natija:**

```javascript
=== TELEFON DAFTARCHASI ===
\u2705 Ali qo'shildi
\u2705 Vali qo'shildi
\u2705 Sami qo'shildi
\u2705 Nodira qo'shildi

\ud83d\udcd6 Telefon daftarchasi (4 ta):
  Ali: +998901234567
  Nodira: +998909998877
  Sami: +998901112233
  Vali: +998907654321

\ud83d\udcde Vali: +998907654321
\ud83d\uddd1\ufe0f Sami o'chirildi

\ud83d\udcd6 Telefon daftarchasi (3 ta):
  Ali: +998901234567
  Nodira: +998909998877
  Vali: +998907654321

=== NOYOB KURSLAR ===
\u2705 Dasturlash qo'shildi
\u2705 Matematika qo'shildi
\u2705 Fizika qo'shildi
\u26a0\ufe0f Dasturlash allaqachon mavjud
\u2705 Kimyo qo'shildi

\ud83d\udcda Noyob kurslar (4 ta):
  - Dasturlash
  - Fizika
  - Kimyo
  - Matematika

=== TALABALAR REYTINGI ===

\ud83c\udfc6 Reyting:
  1. Nodira — 96
  2. Vali — 92
  3. Sardor — 88
  4. Ali — 85
  5. Sami — 78

\ud83d\udd0d Sardor reytingda 3-o'rinda (88 ball)
```

---

## 9-bob. Xulosa va tavsiyalar

### 9.1. Assotsiativ konteynerlar qiyosiy jadvali

| **Xususiyat**        | **`set`**                   | **`map`**            | **`unordered_set`**   | **`unordered_map`** |
| -------------------- | --------------------------- | -------------------- | --------------------- | ------------------- |
| **Ichki tuzilishi**  | Red-Black Tree              | Red-Black Tree       | Hash Table            | Hash Table          |
| **Tartib**           | u2705 Tartiblangan          | u2705 Tartiblangan   | u274c Tartibsiz       | u274c Tartibsiz     |
| **Qidirish**         | O(log n)                    | O(log n)             | O(1) o'rtacha         | O(1) o'rtacha       |
| **Qo'shish**         | O(log n)                    | O(log n)             | O(1) o'rtacha         | O(1) o'rtacha       |
| **Takroriy kalit**   | u274c                       | u274c                | u274c                 | u274c               |
| **Qachon ishlatish** | Noyob to'plam, tartib kerak | Lug'at, tartib kerak | Noyob to'plam, tezlik | Lug'at, tezlik      |

### 9.2. Qidiruv va saralash algoritmlari qiyosiy jadvali

| **Algoritm**           | **Murakkablik** | **Talab**              | **Qaytaradi** |
| ---------------------- | --------------- | ---------------------- | ------------- |
| `std::find()`          | O(n)            | Har qanday konteyner   | Iterator      |
| `std::find_if()`       | O(n)            | Har qanday konteyner   | Iterator      |
| `std::binary_search()` | O(log n)        | Tartiblangan konteyner | bool          |
| `std::lower_bound()`   | O(log n)        | Tartiblangan konteyner | Iterator      |
| `std::sort()`          | O(n log n)      | Random Access Iterator | void          |
| `std::stable_sort()`   | O(n log n)      | Random Access Iterator | void          |
| `std::partial_sort()`  | O(n log k)      | Random Access Iterator | void          |
| `std::nth_element()`   | O(n)            | Random Access Iterator | void          |

### 9.3. Eng ko'p yo'l qo'yiladigan xatolar

1. **`map`** **da** **`operator[]`** **bilan tekshirish** — `yoshlar["Sami"]` yozsangiz va Sami mavjud bo'lmasa, yangi element yaratiladi. Tekshirish uchun `find()` yoki `count()` ishlating.
2. **`set`** **elementini o'zgartirishga urinish** — `set` elementlari `const` hisoblanadi. O'zgartirish uchun eski qiymatni `erase` qilib, yangisini `insert` qiling.
3. **`set`****/****`map`** **da** **`std::find()`** **ishlatish** — bu O(n). O'rniga konteynerning o'z `find()` metodini ishlating — u O(log n).
4. **Tartiblanmagan konteynerlarda** **`binary_search()`** **ishlatish** — `binary_search()` faqat tartiblangan konteynerda to'g'ri ishlaydi. Tartiblanmagan konteynerlarda noto'g'ri natija beradi.
5. **`list`** **da** **`std::sort()`** **ishlatish** — `std::sort()` faqat Random Access Iterator bilan ishlaydi. `list` uchun o'zining `list::sort()` metodini ishlating.

### 9.4. Mustaqil mashqlar

**1-mashq (oson):** `set<int>` yarating, 10 ta son qo'shing (ba'zilari takroriy bo'lsin). Noyob elementlar sonini, eng kichik va eng katta elementni chiqaring.

**2-mashq (o'rta):** `map<string, vector<int>>` yordamida talabalar va ularning baholarini saqlang. Har bir talabaning o'rtacha bahosini hisoblang va GPA bo'yicha saralang.

**3-mashq (murakkab):** Matn faylidan so'zlarni o'qib, har bir so'z necha marta takrorlanganini `map<string, int>` yordamida hisoblang. Natijani takrorlanish soni bo'yicha kamayish tartibida chiqaring.

**4-mashq (qo'shimcha):** `set` va `unordered_set` ga 100 000 ta element qo'shib, qidirish tezligini solishtiring. `chrono` kutubxonasi yordamida vaqtni o'lchang va natijalarni jadvalda solishtiring.
