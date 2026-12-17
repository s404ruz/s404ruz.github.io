---
title: "Ketma-ket konteynerlar"
subtitle: "std::vector, std::list, std::deque"
course: "dasturlash-2"
kind: "mavzu"
number: 10
slug: "10-mavzu"
notionId: "348bf1d8-d31f-81db-98a3-dd0b64a42073"
updated: "2026-12-16T12:37:00.000Z"
---

C++ standart kutubxonasining eng muhim qismlaridan biri — **STL (Standard Template Library)** konteynerlaridir. Konteynerlar ma'lumotlarni xotirada saqlash va boshqarish uchun mo'ljallangan shablon sinflaridir. Ushbu qo'llanmada biz uchta asosiy **ketma-ket konteyner** — `std::vector`, `std::list` va `std::deque` ning ichki tuzilishini, xotiradagi joylashuvini va ishlash tezligi farqlarini batafsil ko'rib chiqamiz.

---

## 1-bob. Ketma-ket konteynerlarga kirish

### 1.1. Konteyner nima?

Dasturlashda **konteyner** — bu bir nechta ma'lumotlarni bitta ob'yekt ichida tartibli saqlash imkonini beradigan ma'lumotlar tuzilmasidir. C++ standart kutubxonasida konteynerlar uchta asosiy guruhga bo'linadi:

- **Ketma-ket konteynerlar (Sequence containers):** Elementlar qo'shilgan tartibda saqlanadi. Har bir elementning aniq o'rni (pozitsiyasi) bor. Bunga `vector`, `list`, `deque`, `array`, `forward_list` kiradi.
- **Assotsiativ konteynerlar (Associative containers):** Elementlar kalit bo'yicha tartiblangan holda saqlanadi. Bunga `set`, `map`, `multiset`, `multimap` kiradi.
- **Konteyner adaptorlar (Container adapters):** Mavjud konteynerlar ustiga qurilgan maxsus interfeyslar. Bunga `stack`, `queue`, `priority_queue` kiradi.

Bu qo'llanmada biz faqat birinchi guruh — **ketma-ket konteynerlar** bilan ishlaymiz.

### 1.2. Ketma-ket konteynerlar nima uchun kerak?

Dastur yozish jarayonida ma'lumotlarni tartibli saqlash zarurati doimo paydo bo'ladi: talabalar ro'yxati, buyurtmalar ketma-ketligi, musiqa playlisti, brauzer tab'lari va boshqalar. Bu kabi holatlarda elementlarning **qo'shilish tartibi saqlanishi** muhim bo'ladi.

Ketma-ket konteynerlar aynan shu ehtiyojni qondiradi — ular elementlarni dasturchi belgilagan tartibda saqlaydi va bu tartibni o'zgartirmaydi (agar dasturchi o'zi maxsus tartiblashtirmasa).

### 1.3. Uchta asosiy ketma-ket konteyner

C++ standart kutubxonasi bir nechta ketma-ket konteynerlarni taqdim etsa-da, amaliyotda eng ko'p ishlatiladigan uchtasi quyidagilar:

| **Konteyner** | **Ichki tuzilishi**               | **Asosiy xususiyati**                 |
| ------------- | --------------------------------- | ------------------------------------- |
| `std::vector` | Dinamik massiv                    | Tez murojaat, oxirga tez qo'shish     |
| `std::list`   | Ikki tomonlama bog'langan ro'yxat | Istalgan joyga tez qo'shish/o'chirish |
| `std::deque`  | Blokli dinamik massiv             | Ikkala uchdan tez qo'shish            |

### 1.4. Qaysi konteyner qachon ishlatiladi?

Umumiy ko'rsatma sifatida quyidagi oddiy qoidaga amal qilish mumkin:

- **Odatdagi holatlarda** → `vector` (90% hollarda eng to'g'ri tanlov).
- **Elementlarni o'rtaga tez-tez qo'shish/o'chirish kerak bo'lsa** → `list`.
- **Ikkala uchdan (boshi va oxiridan) tez qo'shish kerak bo'lsa** → `deque`.

Bu qoidaning ortidagi sabablarni keyingi boblarda batafsil ko'rib chiqamiz.

---

## 2-bob. `std::vector` — Dinamik massiv

### 2.1. `vector` nima?

`std::vector` — bu C++ standart kutubxonasidagi eng ko'p ishlatiladigan konteynerdir. U aslida **dinamik massiv** bo'lib, oddiy C-massivdan farqli o'laroq, hajmini dastur ishlash vaqtida avtomatik o'zgartira oladi. Yangi element qo'shilsa — o'zi kengayadi, element o'chirilsa — hajmi kamayadi.

Ishlatish uchun `<vector>` header faylini qo'shish kerak:

```cpp
#include <vector>
using namespace std;

vector<int> sonlar;           // Bo'sh vektor
vector<string> ismlar = {"Ali", "Vali", "Sami"};  // Boshlang'ich qiymatlar
vector<double> baholar(5, 0.0);  // 5 ta element, hammasi 0.0
```

### 2.2. Xotirada joylashuvi: uzluksiz xotira bloki

`vector` ning eng muhim xususiyati shundaki, uning barcha elementlari xotirada **uzluksiz (contiguous)** joylashadi — ya'ni bir-birining yonida, ketma-ket tartibda. Bu xuddi oddiy C-massivdek ishlaydi.

Tasavvur qiling, xotira — bu uzun javon. `vector` elementlari shu javonda yonma-yon qo'yilgan kitoblarga o'xshaydi. Ularni topish uchun faqat birinchisining joyini va tartib raqamini bilish kifoya.

Bu xususiyat ikki muhim afzallik beradi:

- **Tez murojaat:** Istalgan elementga bir zumda (O(1)) murojaat qilish mumkin — chunki manzilni hisoblash juda oddiy: `boshlanish_manzili + index * element_hajmi`.
- **Kesh samadorligi (cache-friendliness):** Protsessor keshi ketma-ket joylashgan ma'lumotlarni bir yo'la yuklay oladi, bu esa `vector` ni eng tez konteynerga aylantiradi.

### 2.3. `size()` va `capacity()` farqi

`vector` da ikkita muhim tushuncha bor — **hajm** va **sig'im**:

- **`size()`** — vektor ichida **hozirda mavjud** elementlar soni.
- **`capacity()`** — vektorga **qo'shimcha xotira ajratmasdan** sig'adigan elementlar soni.

```cpp
vector<int> v;
cout << "Hajm: " << v.size() << endl;      // 0
cout << "Sig'im: " << v.capacity() << endl;  // 0

v.push_back(10);
v.push_back(20);
v.push_back(30);

cout << "Hajm: " << v.size() << endl;      // 3
cout << "Sig'im: " << v.capacity() << endl;  // 4 (yoki undan ko'p)
```

`capacity()` har doim `size()` ga teng yoki undan katta bo'ladi. Kompilyator kelajakda element qo'shilishi mumkinligini hisobga olib, qo'shimcha joy ajratib qo'yadi.

### 2.4. Elementlarni qo'shish va o'chirish

```cpp
vector<int> v = {10, 20, 30};

// Oxirga qo'shish — O(1) amortizatsiyalangan
v.push_back(40);          // {10, 20, 30, 40}

// Oxirgisini o'chirish — O(1)
v.pop_back();             // {10, 20, 30}

// O'rtaga qo'shish — O(n) chunki elementlar suriladi
v.insert(v.begin() + 1, 15);  // {10, 15, 20, 30}

// O'rtadan o'chirish — O(n) chunki elementlar suriladi
v.erase(v.begin() + 2);       // {10, 15, 30}

// Oxirga yangi element yaratib qo'shish (C++11)
v.emplace_back(50);           // {10, 15, 30, 50}
```

Oxirga qo'shish (`push_back`) va oxirgini o'chirish (`pop_back`) juda tez (O(1)) bo'ladi. Lekin o'rtaga yoki boshiga qo'shish/o'chirish **sekin** (O(n)), chunki qolgan barcha elementlarni surish kerak bo'ladi.

### 2.5. Sig'im kengayishi mexanizmi (Reallocation)

Qachonki `size()` miqdori `capacity()` ga teng bo'lib qolsa va yangi element qo'shilsa, vektor quyidagi ishlarni bajaradi:

1. Yangi, kattaroq xotira bloki ajratiladi (odatda hozirgi sig'imning **2 baravar**i).
2. Barcha mavjud elementlar eski blokdan **yangi blokga ko'chiriladi**.
3. Eski xotira bloki **bo'shatiladi**.

Bu jarayon **reallocation** (qayta ajratish) deb ataladi. U qimmatbaho operatsiya bo'lgani uchun, `vector` sig'imni har safar kattaroq oshiradi — shunda qayta ajratish kamroq sodir bo'ladi.

Shuning uchun `push_back` ning vaqt murakkabligi **amortizatsiyalangan O(1)** deb ataladi — ko'p hollarda O(1), lekin vaqti-vaqti bilan reallocation sodir bo'lganda O(n).

### 2.6. `reserve()` va `shrink_to_fit()`

Agar oldindan qancha element bo'lishini bilsangiz, `reserve()` yordamida sig'imni oldindan belgilash mumkin. Bu reallocation sonini kamaytiradi va dasturni tezlashtiradi:

```cpp
vector<int> v;
v.reserve(1000);  // 1000 ta element uchun joy ajratildi
// Endi 1000 ta push_back qilguncha reallocation bo'lmaydi

cout << "Hajm: " << v.size() << endl;      // 0 (element hali yo'q)
cout << "Sig'im: " << v.capacity() << endl;  // 1000
```

`shrink_to_fit()` esa ortiqcha ajratilgan xotirani bo'shatadi:

```cpp
v.shrink_to_fit();  // capacity() ni size() ga teng qilishga harakat qiladi
```

### 2.7. Elementlarga murojaat

`vector` da elementlarga bir nechta usulda murojaat qilish mumkin:

```cpp
vector<int> v = {10, 20, 30, 40, 50};

// 1. operator[] — tez, lekin chegarani tekshirmaydi
cout << v[2] << endl;        // 30

// 2. at() — chegarani tekshiradi, xato bo'lsa out_of_range otadi
cout << v.at(2) << endl;     // 30
// v.at(100);                // out_of_range xatosi!

// 3. front() va back() — birinchi va oxirgi element
cout << v.front() << endl;   // 10
cout << v.back() << endl;    // 50

// 4. data() — ichki massivga ko'rsatkich (C-massiv kabi)
int* ptr = v.data();
cout << ptr[0] << endl;      // 10
```

`operator[]` tezroq ishlaydi, lekin xavfli — chegaradan chiqsa ham xato bermaydi (undefined behavior). `at()` esa xavfsizroq — chegaradan chiqsa `out_of_range` istisnosi otadi.

### 2.8. Iterator invalidation

`vector` bilan ishlashda eng ko'p xato qilinadigan jihat — **iteratorlarning yaroqsiz bo'lishi (iterator invalidation)**. Quyidagi holatlarda vektor iteratorlari yaroqsiz bo'ladi:

- **Reallocation sodir bo'lganda** — barcha iteratorlar yaroqsiz bo'ladi (chunki elementlar yangi manzilga ko'chadi).
- **Element qo'shilganda (insert)** — qo'shilgan nuqtadan keyingi barcha iteratorlar yaroqsiz bo'ladi.
- **Element o'chirilganda (erase)** — o'chirilgan nuqtadan keyingi barcha iteratorlar yaroqsiz bo'ladi.

```cpp
vector<int> v = {10, 20, 30};
auto it = v.begin() + 1;  // 20 ga ishora qiladi

v.push_back(40);  // Reallocation bo'lishi mumkin!
// Endi 'it' YAROQSIZ — uni ishlatish xavfli!
```

### 2.9. Ishlash tezligi (Big-O)

| **Operatsiya**                  | **Murakkablik**              | **Izoh**                    |
| ------------------------------- | ---------------------------- | --------------------------- |
| Elementga murojaat (`v[i]`)     | **O(1)**                     | Indeks orqali tez murojaat  |
| Oxirga qo'shish (`push_back`)   | **O(1)** amortizatsiyalangan | Reallocation paytida O(n)   |
| Oxirgini o'chirish (`pop_back`) | **O(1)**                     | Doim tez                    |
| Boshiga qo'shish                | **O(n)**                     | Barcha elementlar suriladi  |
| O'rtaga qo'shish/o'chirish      | **O(n)**                     | Keyingi elementlar suriladi |
| Qidirish                        | **O(n)**                     | Ketma-ket ko'rib chiqish    |

### 2.10. Amaliy kod misoli

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> baholar;

    // Elementlarni qo'shish
    baholar.push_back(85);
    baholar.push_back(92);
    baholar.push_back(78);
    baholar.push_back(96);
    baholar.push_back(88);

    // Saralash
    sort(baholar.begin(), baholar.end());

    // Chiqarish
    cout << "Saralangan baholar: ";
    for (int b : baholar) {
        cout << b << " ";
    }
    cout << endl;

    // O'rtacha hisoblash
    double yigindi = 0;
    for (int b : baholar) yigindi += b;
    cout << "O'rtacha: " << yigindi / baholar.size() << endl;

    // Eng katta va eng kichik
    cout << "Eng past: " << baholar.front() << endl;
    cout << "Eng yuqori: " << baholar.back() << endl;

    // Ma'lumot
    cout << "Soni: " << baholar.size() << endl;
    cout << "Sig'im: " << baholar.capacity() << endl;

    return 0;
}
```

**Natija:**

```javascript
Saralangan baholar: 78 85 88 92 96
O'rtacha: 87.8
Eng past: 78
Eng yuqori: 96
Soni: 5
Sig'im: 8
```

---

## 3-bob. `std::list` — Ikki tomonlama bog'langan ro'yxat

### 3.1. `list` nima?

`std::list` — bu **ikki tomonlama bog'langan ro'yxat (doubly linked list)** asosida qurilgan konteynerdir. `vector` dan butunlay boshqacha tuzilishga ega — elementlar xotirada bir-biridan alohida joylarda saqlanadi va ular **ko'rsatkichlar** orqali bir-biriga bog'langan.

Ishlatish uchun `<list>` header faylini qo'shish kerak:

```cpp
#include <list>
using namespace std;

list<int> sonlar;                           // Bo'sh ro'yxat
list<string> ismlar = {"Ali", "Vali", "Sami"}; // Boshlang'ich qiymatlar
```

### 3.2. Xotirada joylashuvi: tarqoq tugunlar

`vector` dan farqli o'laroq, `list` elementlari xotirada **tarqoq (non-contiguous)** holda joylashadi. Har bir element alohida xotira blokida (tugun — node) saqlanadi va tugunlar bir-biriga ko'rsatkichlar orqali bog'langan.

Buni hayotiy misolga o'xshatish mumkin: `vector` — bu bitta uzun javondagi kitoblar (yonma-yon turadi). `list` esa turli xonalarga tarqalib ketgan kitoblar bo'lib, har bir kitobda "keyingi kitob falonchi xonada" degan yozuv bor.

### 3.3. Tugun (Node) tuzilishi

Har bir tugun uchta qismdan iborat:

```javascript
+------+------+------+
| prev | data | next |
+------+------+------+
```

- **`prev`** — oldingi tugunga ko'rsatkich.
- **`data`** — elementning o'zi (qiymati).
- **`next`** — keyingi tugunga ko'rsatkich.

Birinchi tugunning `prev` ko'rsatkichi va oxirgi tugunning `next` ko'rsatkichi `nullptr` ga ishora qiladi (yoki sentinel node ga, kompilyatorga qarab).

### 3.4. Elementlarni qo'shish va o'chirish

`list` ning eng kuchli tomoni — istalgan joyga element qo'shish yoki o'chirish **O(1)** vaqtda bajariladi (agar iteratoringiz shu joyda turgan bo'lsa):

```cpp
list<int> l = {10, 20, 30};

// Oxirga qo'shish — O(1)
l.push_back(40);            // {10, 20, 30, 40}

// Boshiga qo'shish — O(1)
l.push_front(5);            // {5, 10, 20, 30, 40}

// Oxirgini o'chirish — O(1)
l.pop_back();               // {5, 10, 20, 30}

// Birinchini o'chirish — O(1)
l.pop_front();              // {10, 20, 30}

// O'rtaga qo'shish — O(1) (iterator bo'lsa)
auto it = l.begin();
advance(it, 1);             // 20 ga ishora qiladi
l.insert(it, 15);           // {10, 15, 20, 30}

// O'rtadan o'chirish — O(1) (iterator bo'lsa)
it = l.begin();
advance(it, 2);             // 20 ga ishora qiladi
l.erase(it);                // {10, 15, 30}
```

`list` da qo'shish/o'chirish paytida boshqa elementlar **surilmaydi** — faqat ko'rsatkichlar o'zgartiriladi. Bu juda muhim afzallik.

### 3.5. `splice()` — elementlarni bir ro'yxatdan boshqasiga ko'chirish

`list` ning o'ziga xos va juda kuchli metodi — `splice()`. U elementlarni bir ro'yxatdan boshqasiga **nusxa ko'chirmasdan, shunchaki ko'rsatkichlarni qayta bog'lash** orqali ko'chiradi. Bu O(1) vaqtda bajariladi:

```cpp
list<int> l1 = {1, 2, 3};
list<int> l2 = {10, 20, 30};

// l2 ning barcha elementlarini l1 ning boshiga ko'chirish
l1.splice(l1.begin(), l2);
// l1: {10, 20, 30, 1, 2, 3}
// l2: {} (bo'sh qoladi)
```

### 3.6. `list` ga xos maxsus metodlar

`list` boshqa konteynerlardan farqli o'laroq, o'zining **ichki** `sort()`, `merge()`, `unique()`, `reverse()` va `remove()` metodlariga ega:

```cpp
list<int> l = {30, 10, 50, 20, 10, 40, 10};

// Tartiblash (list ning o'z sort metodi — merge sort ishlatadi)
l.sort();                  // {10, 10, 10, 20, 30, 40, 50}

// Ketma-ket takroriy elementlarni o'chirish
l.unique();                // {10, 20, 30, 40, 50}

// Muayyan qiymatni o'chirish
l.remove(30);              // {10, 20, 40, 50}

// Teskari tartib
l.reverse();               // {50, 40, 20, 10}
```

> 💡 Nima uchun `list` da o'zining `sort()` metodi bor? Chunki STL ning `std::sort()` algoritmi **Random Access Iterator** talab qiladi. `list` iteratorlari esa faqat **Bidirectional** — ya'ni faqat oldinga va orqaga yura oladi, tasodifiy sakrash mumkin emas. Shu sababli `list` o'z ichki saralash algoritmi (merge sort) ni ishlatadi.

### 3.7. Elementlarga murojaat

`list` da **tasodifiy murojaat (random access) yo'q!** Ya'ni `l[3]` yoki `l.at(3)` deb yozib bo'lmaydi. Faqat birinchi va oxirgi elementga tez murojaat qilish mumkin:

```cpp
list<int> l = {10, 20, 30, 40, 50};

cout << l.front() << endl;   // 10 — O(1)
cout << l.back() << endl;    // 50 — O(1)

// 3-elementga kirish uchun — iterator bilan yurish kerak
auto it = l.begin();
advance(it, 2);  // 2 ta qadam — O(n)
cout << *it << endl;  // 30
```

Bu `list` ning eng katta kamchiligidir — istalgan elementga kirishda ro'yxatni boshidan (yoki oxiridan) bosqichma-bosqich yurish kerak.

### 3.8. Iterator invalidation

`list` da iterator invalidation xavfi **juda kam**. Faqat o'chirilgan element iteratori yaroqsiz bo'ladi. Qolgan barcha iteratorlar amal qilishda davom etadi — chunki boshqa elementlarning xotiradagi manzili o'zgarmaydi:

```cpp
list<int> l = {10, 20, 30};
auto it = l.begin();  // 10 ga ishora qiladi

l.push_back(40);      // ✅ it hali ham yaroqli
l.push_front(5);      // ✅ it hali ham yaroqli
```

Bu `vector` dan muhim afzallik — `vector` da har qanday qo'shish/o'chirish iteratorlarni buzishi mumkin.

### 3.9. Ishlash tezligi (Big-O)

| **Operatsiya**             | **Murakkablik** | **Izoh**                               |
| -------------------------- | --------------- | -------------------------------------- |
| Elementga murojaat         | **O(n)**        | Boshidan yurish kerak                  |
| Boshiga qo'shish/o'chirish | **O(1)**        | Faqat ko'rsatkichlar o'zgaradi         |
| Oxirga qo'shish/o'chirish  | **O(1)**        | Faqat ko'rsatkichlar o'zgaradi         |
| O'rtaga qo'shish/o'chirish | **O(1)**        | Iterator bo'lsa — faqat ko'rsatkichlar |
| Qidirish                   | **O(n)**        | Ketma-ket ko'rib chiqish               |

### 3.10. `std::forward_list` haqida qisqacha

C++11 da `std::forward_list` — **bir tomonlama bog'langan ro'yxat (singly linked list)** ham kiritilgan. U `list` ga o'xshash, lekin har bir tugunda faqat `next` ko'rsatkich bor (`prev` yo'q). Bu kamroq xotira sarflaydi, lekin faqat oldinga yurish mumkin.

### 3.11. Amaliy kod misoli

```cpp
#include <iostream>
#include <list>
using namespace std;

int main() {
    list<string> playlist;

    // Qo'shiqlar qo'shish
    playlist.push_back("Bahor keldi");
    playlist.push_back("Onam");
    playlist.push_front("Vatan");
    playlist.push_back("Salom");

    // Ro'yxatni chiqarish
    cout << "Playlist:" << endl;
    int tartib = 1;
    for (const string &qoshiq : playlist) {
        cout << tartib++ << ". " << qoshiq << endl;
    }

    // Birinchi va oxirgi
    cout << "\nBirinchi: " << playlist.front() << endl;
    cout << "Oxirgi: " << playlist.back() << endl;

    // Teskari tartib
    playlist.reverse();
    cout << "\nTeskari playlist:" << endl;
    for (const string &qoshiq : playlist) {
        cout << "- " << qoshiq << endl;
    }

    cout << "\nUmumiy: " << playlist.size() << " ta qo'shiq" << endl;

    return 0;
}
```

**Natija:**

```javascript
Playlist:
1. Vatan
2. Bahor keldi
3. Onam
4. Salom

Birinchi: Vatan
Oxirgi: Salom

Teskari playlist:
- Salom
- Onam
- Bahor keldi
- Vatan

Umumiy: 4 ta qo'shiq
```

---

## 4-bob. `std::deque` — Ikki tomonlama navbat

### 4.1. `deque` nima?

`std::deque` ("deck" deb o'qiladi, Double-Ended Queue) — bu **ikkala uchidan tez qo'shish va o'chirish** imkonini beradigan konteynerdir. U `vector` va `list` ning eng yaxshi xususiyatlarini birlashtirgan o'ziga xos tuzilmaga ega.

Ishlatish uchun `<deque>` header faylini qo'shish kerak:

```cpp
#include <deque>
using namespace std;

deque<int> d;                           // Bo'sh deque
deque<string> buyruqlar = {"ochish", "yopish"};  // Boshlang'ich qiymatlar
```

### 4.2. Xotirada joylashuvi: blokli tuzilma

`deque` xotirada **bir nechta alohida bloklar (chunks)** shaklida saqlanadi. Bu bloklar o'z navbatida **markaziy xarita (map)** deb ataladigan ko'rsatkichlar massivi orqali boshqariladi.

Tasavvur qiling, `vector` — bu bitta uzun javon, `list` — turli xonalardagi kitoblar. `deque` esa **bir nechta kichik javonlar** bo'lib, ular markaziy katalog orqali boshqariladi.

Bu tuzilmaning afzalliklari:

- Boshiga element qo'shish uchun butun massivni surish shart emas — yangi blok qo'shiladi.
- Oxiriga element qo'shish ham yangi blok qo'shish bilan hal bo'ladi.
- Tasodifiy murojaat ham mumkin — chunki markaziy xarita orqali kerakli blok va undagi indeks hisoblanadi.

### 4.3. Ikki tomondan tez qo'shish

`deque` ning boshqa konteynerlardan asosiy farqi — **ikkala uchdan** O(1) vaqtda qo'shish/o'chirish:

```cpp
deque<int> d = {20, 30};

// Oxirga qo'shish — O(1)
d.push_back(40);          // {20, 30, 40}

// Boshiga qo'shish — O(1)  (vector da bu O(n)!)
d.push_front(10);         // {10, 20, 30, 40}

// Oxirgini o'chirish — O(1)
d.pop_back();             // {10, 20, 30}

// Birinchini o'chirish — O(1)  (vector da bu O(n)!)
d.pop_front();            // {20, 30}
```

Bu `vector` dan muhim afzallik — `vector` da boshiga qo'shish/o'chirish O(n) bo'ladi, chunki barcha elementlarni surish kerak. `deque` da esa bu O(1).

### 4.4. O'rtaga qo'shish va o'chirish

```cpp
deque<int> d = {10, 20, 30, 40};

// O'rtaga qo'shish — O(n)
d.insert(d.begin() + 2, 25);   // {10, 20, 25, 30, 40}

// O'rtadan o'chirish — O(n)
d.erase(d.begin() + 1);        // {10, 25, 30, 40}
```

O'rtaga qo'shish/o'chirish `vector` kabi O(n) bo'ladi — chunki elementlarni surish kerak.

### 4.5. Elementlarga murojaat

`deque` da `vector` kabi **tasodifiy murojaat (random access)** mavjud:

```cpp
deque<int> d = {10, 20, 30, 40, 50};

cout << d[2] << endl;        // 30 — O(1)
cout << d.at(3) << endl;     // 40 — O(1), chegarani tekshiradi
cout << d.front() << endl;   // 10 — O(1)
cout << d.back() << endl;    // 50 — O(1)
```

Lekin `deque` da `data()` metodi yo'q — chunki elementlar xotirada uzluksiz emas.

### 4.6. Iterator invalidation

`deque` da iterator invalidation `vector` ga o'xshash, lekin ba'zi farqlari bor:

- **Boshiga yoki oxirga qo'shishda** — barcha iteratorlar yaroqsiz bo'lishi mumkin, lekin **referenslar yaroqli qoladi**.
- **O'rtaga qo'shish/o'chirishda** — barcha iteratorlar va referenslar yaroqsiz bo'ladi.

### 4.7. Ishlash tezligi (Big-O)

| **Operatsiya**              | **Murakkablik** | **Izoh**                 |
| --------------------------- | --------------- | ------------------------ |
| Elementga murojaat (`d[i]`) | **O(1)**        | Indeks orqali murojaat   |
| Oxirga qo'shish/o'chirish   | **O(1)**        | Yangi blok qo'shiladi    |
| Boshiga qo'shish/o'chirish  | **O(1)**        | Yangi blok qo'shiladi    |
| O'rtaga qo'shish/o'chirish  | **O(n)**        | Elementlar suriladi      |
| Qidirish                    | **O(n)**        | Ketma-ket ko'rib chiqish |

### 4.8. Amaliy kod misoli

```cpp
#include <iostream>
#include <deque>
using namespace std;

int main() {
    deque<string> brauzerTablar;

    // Tab'larni qo'shish
    brauzerTablar.push_back("Google");
    brauzerTablar.push_back("YouTube");
    brauzerTablar.push_back("GitHub");
    brauzerTablar.push_front("Gmail");  // Boshiga qo'shish — tez!

    // Tab'larni chiqarish
    cout << "Brauzer tab'lari:" << endl;
    for (int i = 0; i < brauzerTablar.size(); i++) {
        cout << "  Tab " << i + 1 << ": " << brauzerTablar[i] << endl;
    }

    // Birinchi tabni yopish
    cout << "\nYopildi: " << brauzerTablar.front() << endl;
    brauzerTablar.pop_front();

    // Oxirgi tabni yopish
    cout << "Yopildi: " << brauzerTablar.back() << endl;
    brauzerTablar.pop_back();

    cout << "\nQolgan tab'lar: ";
    for (const string &tab : brauzerTablar) {
        cout << tab << " ";
    }
    cout << endl;

    return 0;
}
```

**Natija:**

```javascript
Brauzer tab'lari:
  Tab 1: Gmail
  Tab 2: Google
  Tab 3: YouTube
  Tab 4: GitHub

Yopildi: Gmail
Yopildi: GitHub

Qolgan tab'lar: Google YouTube
```

---

## 5-bob. Xotirada joylashuv farqlari

### 5.1. `vector` xotira modeli

```javascript
  Uzluksiz xotira bloki
  ┌────┬────┬────┬────┬────┬────┬────┐
  │ 10 │ 20 │ 30 │ 40 │ 50 │    │    │
  └────┴────┴────┴────┴────┴────┴────┘
  ↑                        ↑         ↑
begin()                  size=5   capacity=7
```

Barcha elementlar **bitta uzluksiz xotira bloki**da joylashadi. `size` — hozirgi elementlar soni, `capacity` — ajratilgan umumiy joy.

### 5.2. `list` xotira modeli

```javascript
┌─────────┐    ┌─────────┐    ┌─────────┐
│ prev: ∅ │    │ prev: ──┼───→│ prev: ──┼───→
│ data: 10│←───┼─next    │←───┼─next    │
│ next: ──┼───→│ data: 20│    │ data: 30│
└─────────┘    └─────────┘    └─────────┘
 (0x1A00)       (0x2F40)       (0x8B20)
  Tarqoq manzillar!
```

Har bir element **alohida tugun**da, xotiraning turli joylarida saqlanadi. Tugunlar `prev` va `next` ko'rsatkichlar orqali bog'langan.

### 5.3. `deque` xotira modeli

```javascript
Markaziy xarita (Map)
┌─────┬─────┬─────┐
│ ptr │ ptr │ ptr │
└──┼──┴──┼──┴──┼──┘
   ↓     ↓     ↓
┌────┐ ┌────┐ ┌────┐
│ 10 │ │ 30 │ │ 50 │
│ 20 │ │ 40 │ │    │
└────┘ └────┘ └────┘
Blok1   Blok2   Blok3
```

Elementlar **bir nechta kichik bloklarda** saqlanadi. Bloklar o'z ichida uzluksiz, lekin bloklar bir-biridan alohida joylashgan. Markaziy xarita bloklarning manzillarini saqlaydi.

### 5.4. Cache-friendliness (Kesh samadorligi)

Zamonaviy protsessorlar xotiradan ma'lumot o'qiganda, faqat so'ralgan baytni emas, balki uning atrofidagi butun bir blokni (cache line — odatda 64 bayt) kesh xotirasiga yuklaydi. Shuning uchun **ketma-ket joylashgan** ma'lumotlar bilan ishlash **tarqoq** joylashgan ma'lumotlarga qaraganda ancha tezroq.

- **`vector`** — eng yaxshi kesh samadorligi. Barcha elementlar ketma-ket joylashgan, shuning uchun protsessor keshi ularni bir yo'la yuklaydi.
- **`deque`** — o'rtacha kesh samadorligi. Blok ichidagi elementlar ketma-ket, lekin bloklar o'rtasida sakrash bo'ladi.
- **`list`** — eng yomon kesh samadorligi. Har bir element xotiraning boshqa joyida, shuning uchun har bir murojaat kesh xatosiga (cache miss) olib kelishi mumkin.

### 5.5. Element boshiga qo'shimcha xotira sarfi

| **Konteyner** | **Element boshiga qo'shimcha xotira** | **Izoh**                        |
| ------------- | ------------------------------------- | ------------------------------- |
| `vector`      | 0 bayt (+ ortiqcha sig'im)            | Faqat element o'zi saqlanadi    |
| `list`        | 16 bayt (2 ta ko'rsatkich)            | Har bir tugunga prev + next     |
| `deque`       | ~0 bayt (+ xarita va blok sarfi)      | Blok ichida qo'shimcha sarf kam |

`list` eng ko'p xotira sarflaydi — har bir element uchun 16 bayt qo'shimcha (64-bitli tizimda). Agar element o'zi 4 bayt (`int`) bo'lsa, `list` har bir element uchun **jami 20+ bayt** sarflaydi — ya'ni foydali ma'lumotdan 4 baravar ko'p!

---

## 6-bob. Ishlash tezligi farqlari — Amaliy taqqoslash

### 6.1. Umumiy Big-O murakkablik jadvali

| **Operatsiya**           | **vector**       | **list**        | **deque**  |
| ------------------------ | ---------------- | --------------- | ---------- |
| Tasodifiy murojaat `[i]` | **O(1)** ✅       | **O(n)** ❌      | **O(1)** ✅ |
| Oxirga qo'shish          | **O(1)**  • ✅    | **O(1)** ✅      | **O(1)** ✅ |
| Boshiga qo'shish         | **O(n)** ❌       | **O(1)** ✅      | **O(1)** ✅ |
| O'rtaga qo'shish         | **O(n)**         | **O(1)**† ✅     | **O(n)**   |
| O'rtadan o'chirish       | **O(n)**         | **O(1)**† ✅     | **O(n)**   |
| Qidirish                 | **O(n)**         | **O(n)**        | **O(n)**   |
| Kesh samadorligi         | **Eng yaxshi** ✅ | **Eng yomon** ❌ | **Yaxshi** |

_\_ amortizatsiyalangan — reallocation paytida O(n)*

_† iterator allaqachon shu pozitsiyada turgan bo'lsa_

### 6.2. Oxiriga element qo'shish tezligi

Uchala konteyner ham oxiriga element qo'shishni O(1) da bajaradi. Lekin amaliyotda `vector` biroz tezroq ishlaydi — chunki kesh samadorligi yuqori va elementlar ketma-ket joylashgan.

### 6.3. Boshiga element qo'shish tezligi

Bu operatsiyada `vector` aniq yutqazadi:

- **`vector`** — barcha elementlarni bitta o'ringa surish kerak → O(n).
- **`list`** — faqat bitta tugun yaratib, ko'rsatkichlarni o'zgartirish → O(1).
- **`deque`** — blok boshida joy bo'lsa, shunchaki element yoziladi → O(1).

### 6.4. O'rtaga element qo'shish/o'chirish tezligi

- **`list`** — bu operatsiyada eng tez. Faqat ko'rsatkichlarni qayta bog'lash → O(1). Lekin qo'shish joyigacha yetib borish O(n) vaqt oladi.
- **`vector`** va **`deque`** — elementlarni surish kerak → O(n).

> ⚠️ Muhim nuance: `list` da o'rtaga qo'shish O(1) deyiladi, lekin bu — **agar iterator allaqachon shu pozitsiyada turgan bo'lsa**. Kerakli pozitsiyaga yetib borish uchun O(n) vaqt ketadi. Shuning uchun umumiy holda `list` da o'rtaga qo'shish **O(n) qidirish + O(1) qo'shish** = O(n) bo'ladi.

### 6.5. Elementga tasodifiy murojaat tezligi

- **`vector`** — eng tez. Manzil = boshlanish + index × hajm → O(1).
- **`deque`** — tez. Markaziy xarita orqali blok topiladi → O(1), lekin `vector` dan biroz sekinroq.
- **`list`** — eng sekin. Boshidan ketma-ket yurish kerak → O(n).

### 6.6. Iteratsiya tezligi — Cache ta'siri

Barcha elementlarni ko'rib chiqish (iteratsiya) nazariy jihatdan har uchala konteynerda O(n). Lekin amaliyotda kesh samadorligi tufayli tezlik **sezilarli darajada** farq qiladi:

- **`vector`** — eng tez iteratsiya. Elementlar ketma-ket joylashgan, protsessor keshi ularni samarali yuklaydi.
- **`deque`** — `vector` dan biroz sekinroq. Bloklar orasida sakrash bo'ladi.
- **`list`** — eng sekin iteratsiya. Har bir tugun xotiraning boshqa joyida, kesh xatolari ko'p.

Real testlarda `list` bo'ylab iteratsiya `vector` ga nisbatan **5-10 marta sekinroq** bo'lishi mumkin — faqat kesh samaradorligi tufayli.

---

## 7-bob. Umumiy metodlar va iteratorlar

### 7.1. Barcha konteynerlarga umumiy metodlar

Uchala konteyner ham STL standartiga muvofiq bir xil interfeysdagi metodlarga ega:

```cpp
// Umumiy metodlar
v.size();       // Elementlar soni
v.empty();      // Bo'sh yoki yo'qligini tekshirish
v.clear();      // Barcha elementlarni o'chirish
v.begin();      // Birinchi elementga iterator
v.end();        // Oxirgi elementdan keyingi pozitsiyaga iterator
v.rbegin();     // Teskari iterator (oxiridan boshlab)
v.rend();       // Teskari iteratorning oxiri
v.front();      // Birinchi element
v.back();       // Oxirgi element
v.swap(v2);     // Ikki konteynerni almashtirish
```

### 7.2. Iterator turlari

```cpp
vector<int> v = {10, 20, 30};

// Oddiy iterator
vector<int>::iterator it = v.begin();

// Const iterator — elementni o'zgartirish taqiqlangan
vector<int>::const_iterator cit = v.cbegin();

// Reverse iterator — teskari tartibda yurish
vector<int>::reverse_iterator rit = v.rbegin();

// C++11 — auto bilan soddalashtirish
auto it2 = v.begin();  // Kompilyator turni o'zi aniqlaydi
```

### 7.3. Range-based for loop

C++11 dan boshlab barcha konteynerlar bilan `range-based for` ishlatish mumkin:

```cpp
vector<int> v = {10, 20, 30};
list<string> l = {"Ali", "Vali"};
deque<double> d = {1.1, 2.2, 3.3};

for (int x : v)            cout << x << " ";       // 10 20 30
for (const string &s : l)  cout << s << " ";       // Ali Vali
for (double x : d)         cout << x << " ";       // 1.1 2.2 3.3
```

### 7.4. STL algoritmlari bilan ishlash

```cpp
#include <algorithm>

vector<int> v = {30, 10, 50, 20, 40};

// sort — faqat vector va deque uchun ishlaydi
sort(v.begin(), v.end());    // {10, 20, 30, 40, 50}

// find — barcha konteynerlar uchun
auto it = find(v.begin(), v.end(), 30);
if (it != v.end()) cout << "Topildi: " << *it << endl;

// count — elementni sanash
int soni = count(v.begin(), v.end(), 10);  // 1

// list uchun o'z sort metodi
list<int> l = {30, 10, 20};
l.sort();  // {10, 20, 30} — list ning ichki metodi
```

### 7.5. Nima uchun `list` da `std::sort()` ishlamaydi?

`std::sort()` algoritmi **Random Access Iterator** talab qiladi — ya'ni iterator istalgan pozitsiyaga O(1) da sakray olishi kerak (`it + 5`, `it - 3` kabi). `vector` va `deque` iteratorlari buni qo'llab-quvvatlaydi.

`list` iteratorlari esa faqat **Bidirectional Iterator** — faqat `++it` (oldinga) va `--it` (orqaga) amallari ishlaydi. Shu sababli `list` o'zining ichki `sort()` metodiga ega — u **merge sort** algoritmini ishlatadi va bog'langan ro'yxat tuzilmasiga optimallashtirilgan.

---

## 8-bob. Qaysi konteyner qachon ishlatiladi?

### 8.1. Qaror qabul qilish algoritmi

Quyidagi savollarga javob berib, to'g'ri konteynerni tanlash mumkin:

1. **Elementlarga indeks orqali tez murojaat kerakmi?**
    - Ha → `vector` yoki `deque`
    - Yo'q → keyingi savolga o'ting
2. **Elementlar ro'yxatning o'rtasiga tez-tez qo'shiladimi yoki o'chiriladimi?**
    - Ha → `list`
    - Yo'q → keyingi savolga o'ting
3. **Ro'yxatning boshiga tez-tez element qo'shiladimi?**
    - Ha → `deque`
    - Yo'q → `vector`

### 8.2. `vector` tanlash kerak bo'lgan holatlar

`vector` — **standart tanlov**. Agar qaysi konteynerni ishlatishni bilmasangiz, `vector` dan boshlang. U quyidagi holatlarda eng yaxshi ishlaydi:

- Ma'lumotlar ko'pincha oxirga qo'shiladi va kamdan-kam o'chiriladi.
- Elementlarga indeks orqali tez-tez murojaat qilinadi.
- Ma'lumotlar ustida saralash, qidirish kabi algoritmlar ishlatiladi.
- Xotira tejamkorligi muhim.

**Real misol:** Talabalar baholar jadvali, harid ro'yxati, sensor ma'lumotlari.

### 8.3. `list` tanlash kerak bo'lgan holatlar

`list` quyidagi holatlarda `vector` dan ustun turadi:

- Elementlar ro'yxatning **o'rtasiga tez-tez** qo'shiladi yoki o'chiriladi.
- Elementlarni bir ro'yxatdan boshqasiga **ko'chirish** (`splice`) kerak.
- **Iterator barqarorligi** muhim — ya'ni element qo'shilganda/o'chirilganda boshqa iteratorlar buzilmasligi kerak.

**Real misol:** Musiqa playlisti (qo'shiqlarni o'rtaga qo'yish/olib tashlash), matn muharriri (satrlarni qo'shish/o'chirish).

### 8.4. `deque` tanlash kerak bo'lgan holatlar

`deque` quyidagi holatlarda eng mos tanlov:

- Elementlar **ikkala uchdan** — ham boshidan, ham oxiridan — tez-tez qo'shiladi/o'chiriladi.
- `vector` kabi tasodifiy murojaat kerak, lekin boshiga ham tez qo'shish kerak.

**Real misol:** Brauzer tab'lari (birinchi va oxirgi tabni tez yopish), Undo/Redo tarixchasi, sliding window algoritmlari.

### 8.5. Xulosa: real loyihalardagi tanlov

| **Loyiha**              | **Eng mos konteyner** | **Sababi**                                         |
| ----------------------- | --------------------- | -------------------------------------------------- |
| Talabalar jadvali       | `vector`              | Indeks murojaat, saralash, kamdan-kam o'zgartirish |
| Musiqa playlisti        | `list`                | O'rtaga tez qo'shish/o'chirish, splice             |
| Brauzer tab'lari        | `deque`               | Ikkala uchdan tez ochish/yopish                    |
| Sensor ma'lumotlari     | `vector`              | Oxirga qo'shish, kesh samadorligi                  |
| Matn muharriri satrlari | `list`                | O'rtaga tez qo'shish, iterator barqarorligi        |
| Undo/Redo tarixchasi    | `deque`               | Ikkala uchdan boshqarish                           |

---

## 9-bob. Amaliy loyiha — Talabalar ro'yxatini boshqarish

Keling, uchala konteynerni bitta vazifada solishtiramiz. Har birining afzalliklari va kamchiliklarini amalda ko'ramiz:

```cpp
#include <iostream>
#include <vector>
#include <list>
#include <deque>
#include <string>
#include <algorithm>
#include <chrono>
using namespace std;
using namespace std::chrono;

struct Talaba {
    string ism;
    double gpa;
};

// Chiqarish funksiyasi (shablon — har uchala konteyner uchun ishlaydi)
template <typename Container>
void chiqar(const Container &c, const string &nomi) {
    cout << "\n=== " << nomi << " (" << c.size() << " ta) ===" << endl;
    for (const Talaba &t : c) {
        cout << "  " << t.ism << " — GPA: " << t.gpa << endl;
    }
}

int main() {
    // ============ VECTOR ============
    vector<Talaba> vTalabalar;
    vTalabalar.push_back({"Ali", 3.8});
    vTalabalar.push_back({"Vali", 3.5});
    vTalabalar.push_back({"Sami", 4.0});
    vTalabalar.push_back({"Nodira", 3.9});

    // Saralash (vector da oson!)
    sort(vTalabalar.begin(), vTalabalar.end(),
         [](const Talaba &a, const Talaba &b) {
             return a.gpa > b.gpa;  // GPA bo'yicha kamayish tartibida
         });

    chiqar(vTalabalar, "VECTOR — GPA bo'yicha saralangan");

    // Indeks orqali murojaat
    cout << "\nBirinchi: " << vTalabalar[0].ism << endl;
    cout << "Uchinchi: " << vTalabalar[2].ism << endl;

    // ============ LIST ============
    list<Talaba> lTalabalar;
    lTalabalar.push_back({"Ali", 3.8});
    lTalabalar.push_back({"Vali", 3.5});
    lTalabalar.push_back({"Sami", 4.0});

    // O'rtaga qo'shish (list da tez!)
    auto it = lTalabalar.begin();
    advance(it, 1);  // 2-pozitsiyaga
    lTalabalar.insert(it, {"Nodira", 3.9});  // O(1)

    // Saralash (list ning o'z metodi)
    lTalabalar.sort([](const Talaba &a, const Talaba &b) {
        return a.ism < b.ism;  // Ism bo'yicha alifbo tartibida
    });

    chiqar(lTalabalar, "LIST — Ism bo'yicha saralangan");

    // ============ DEQUE ============
    deque<Talaba> dTalabalar;
    dTalabalar.push_back({"Ali", 3.8});
    dTalabalar.push_back({"Vali", 3.5});
    dTalabalar.push_front({"Sardor", 3.7});   // Boshiga — tez!
    dTalabalar.push_back({"Sami", 4.0});
    dTalabalar.push_front({"Nodira", 3.9});   // Boshiga — tez!

    chiqar(dTalabalar, "DEQUE — Qo'shilish tartibi");

    // Indeks orqali murojaat
    cout << "\nBirinchi: " << dTalabalar[0].ism << endl;
    cout << "Oxirgi: " << dTalabalar.back().ism << endl;

    return 0;
}
```

**Natija:**

```javascript
=== VECTOR — GPA bo'yicha saralangan (4 ta) ===
  Sami — GPA: 4
  Nodira — GPA: 3.9
  Ali — GPA: 3.8
  Vali — GPA: 3.5

Birinchi: Sami
Uchinchi: Ali

=== LIST — Ism bo'yicha saralangan (4 ta) ===
  Ali — GPA: 3.8
  Nodira — GPA: 3.9
  Sami — GPA: 4
  Vali — GPA: 3.5

=== DEQUE — Qo'shilish tartibi (5 ta) ===
  Nodira — GPA: 3.9
  Sardor — GPA: 3.7
  Ali — GPA: 3.8
  Vali — GPA: 3.5
  Sami — GPA: 4

Birinchi: Nodira
Oxirgi: Sami
```

---

## 10-bob. Xulosa va tavsiyalar

### 10.1. Uchta konteyner — umumiy qiyosiy jadval

| **Xususiyat**          | **`vector`**                 | **`list`**                         | **`deque`**                |
| ---------------------- | ---------------------------- | ---------------------------------- | -------------------------- |
| **Ichki tuzilishi**    | Dinamik massiv               | Ikki tomonlama bog'langan ro'yxat  | Blokli massiv              |
| **Xotira joylashuvi**  | Uzluksiz                     | Tarqoq                             | Bloklar ichida uzluksiz    |
| **Tasodifiy murojaat** | ✅ O(1)                       | ❌ O(n)                             | ✅ O(1)                     |
| **Oxirga qo'shish**    | ✅ O(1)*                      | ✅ O(1)                             | ✅ O(1)                     |
| **Boshiga qo'shish**   | ❌ O(n)                       | ✅ O(1)                             | ✅ O(1)                     |
| **O'rtaga qo'shish**   | ❌ O(n)                       | ✅ O(1)†                            | ❌ O(n)                     |
| **Kesh samadorligi**   | Eng yaxshi                   | Eng yomon                          | Yaxshi                     |
| **Xotira sarfi**       | Kam                          | Yuqori (+16 bayt/element)          | O'rtacha                   |
| **Qachon tanlash**     | 90% hollarda standart tanlov | O'rtaga tez-tez qo'shish/o'chirish | Ikkala uchdan tez qo'shish |

### 10.2. Eng ko'p yo'l qo'yiladigan xatolar

1. **`list`** **da** **`operator[]`** **ishlatishga urinish** — `list` da tasodifiy murojaat yo'q. `at()` yoki `[]` ishlamaydi. Faqat iterator bilan yurish mumkin.
2. **`vector`** **da boshiga tez-tez element qo'shish** — bu O(n) operatsiya. Agar boshiga tez-tez qo'shish kerak bo'lsa, `deque` yoki `list` ishlating.
3. **Iterator invalidation ni e'tiborsiz qoldirish** — `vector` da element qo'shilgandan keyin eski iteratorlarni ishlatish **undefined behavior** ga olib keladi.
4. **`list`** **ni har doim** **`vector`** **dan tez deb o'ylash** — nazariy Big-O tahlili `list` ni afzal ko'rsatsa ham, amaliyotda kesh samadorligi tufayli `vector` ko'p hollarda tezroq ishlaydi.
5. **`reserve()`** **ni unutish** — agar oldindan qancha element bo'lishini bilsangiz, `vector` da `reserve()` ishlatish dasturni sezilarli darajada tezlashtiradi.

### 10.3. Mustaqil mashqlar

**1-mashq (oson):** `vector<int>` yarating, 10 ta son qo'shing, saralang va teskari tartibda chiqaring.

**2-mashq (o'rta):** `list<string>` yordamida oddiy "matn muharriri" yarating. Funksiyalar: satr qo'shish (boshiga, oxiriga, o'rtaga), satr o'chirish, barcha satrlarni chiqarish.

**3-mashq (murakkab):** `deque<int>` yordamida **Sliding Window Maximum** masalasini yeching: berilgan massiv va k o'lchamdagi oyna uchun har bir oyna pozitsiyasidagi maksimal qiymatni toping.

**4-mashq (qo'shimcha):** Uchala konteynerga 100 000 ta element qo'shib, boshiga qo'shish, oxiriga qo'shish va iteratsiya tezligini o'lchang. Natijalarni jadvalda solishtiring.
