---
title: "Ko‘rsatkich va massivlar"
subtitle: "Dinamik xotira boshqaruvi (new va delete). Dinamik massivlar bilan ishlash"
course: "dasturlash-1"
kind: "mavzu"
number: 11
slug: "11-mavzu"
notionId: "3d1bf1d8-d31f-80ab-a821-ecbd0765f6bd"
updated: "2026-11-25T15:56:00.000Z"
---

### Mundarija

1. Massiv va ko‘rsatkich: xotiradagi bog‘liqlik — massivning xotirada uzluksiz joylashuvi, massiv nomining birinchi element manziliga aylanishi, `a[i]` va `*(a + i)` tengligi, manzilni hisoblash formulasi, massivni funksiyaga uzatish.
2. Ko‘rsatkich arifmetikasi — `p + 1` qadami, `++` va `--`, ko‘rsatkichlar ayirmasi va `ptrdiff_t`, taqqoslash, `[begin, end)` oralig‘i, `const int*` bilan ko‘rib chiqish, chegaradan chiqish xavfi.
3. Xotira sohalari: statik xotira, stek va uyum — dastur xotirasi xaritasi, virtual xotira, stek ramkasi va stek to‘lishi, global va `static` o‘zgaruvchilar, uyum (heap), statik va dinamik xotira ajratishning farqi.
4. `new` va `delete` operatorlari — bitta obyekt uchun xotira ajratish, ish vaqtida massiv yaratish (`new[]`) va uni bo‘shatish (`delete[]`), boshlang‘ich qiymat berish, xotira yetmaganda (`bad_alloc`, `nothrow`), allokator ichida nima bo‘ladi.
5. Dinamik massivlar bilan ishlash — foydalanuvchi kiritgan o‘lchamdagi massiv, funksiyalarga uzatish, funksiyadan dinamik massiv qaytarish va egalik, massivni kattalashtirish va qisqartirish.
6. Xotira sizib chiqishi va uning oqibatlari — xotira sizishi, osilib qolgan ko‘rsatkich, ikki marta bo‘shatish, `delete` va `delete[]` ni adashtirish, AddressSanitizer bilan xatolarni topish, xavfsiz ishlash qoidalari.
7. Dinamik ikki o‘lchovli massiv — qatorlarga ko‘rsatkichlar massivi (`int**`), bitta uzluksiz blok va `i * ustun + j` formulasi, kesh nuqtai nazaridan taqqoslash, notekis massiv, matritsa bilan amallar.
8. Kompleks amaliy loyiha: “Baholar jurnali” — dinamik o‘sadigan talabalar ro‘yxati va baholar matritsasi, to‘liq kod, sinash, mustaqil kompleks topshiriqlar va yakuniy nazorat savollari.

---

## 1-bob. Massiv va ko‘rsatkich: xotiradagi bog‘liqlik

### Bobning maqsadi

Ushbu bobda massivning xotirada qanday joylashishi, massiv nomi bilan ko‘rsatkich o‘rtasidagi bog‘liqlik hamda kompilyator `a[i]` yozuvini qanday tushunishi o‘rganiladi. 10-mavzuda biz ko‘rsatkichni bitta o‘zgaruvchining manzilini saqlovchi o‘zgaruvchi sifatida ko‘rdik. Endi bu bilimni massivlarga qo‘llaymiz.

Bob yakunida talaba massiv elementlari xotirada ketma-ket joylashishini manzillar orqali ko‘rsata olishi, massiv nomi birinchi element manziliga aylanishini tushuntira olishi, `a[i]` va `*(a + i)` yozuvlarining bir xil ekanini isbotlay olishi hamda massivni funksiyaga uzatganda nima uzatilishini aniq bilishi kerak.

### 1.1. Massiv xotirada qanday joylashadi?

10-mavzuda xotirani uzun ko‘cha deb tasavvur qilgan edik: har bir bayt — bitta uy, uning raqami — manzil. Oddiy `int` o‘zgaruvchi shu ko‘chadagi ketma-ket 4 ta uyni egallaydi.

Massiv e’lon qilinganda kompilyator unga **bitta uzluksiz blok** ajratadi. `int a[5];` uchun bu 5 · 4 = 20 bayt. Elementlar orasida bo‘sh joy qolmaydi: `a[1]` aynan `a[0]` tugagan joydan boshlanadi.

**1-misol. Massiv elementlarining manzillari**

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[5] = {10, 20, 30, 40, 50};

    for (int i = 0; i < 5; i++) {
        cout << "a[" << i << "] = " << a[i]
             << "   manzili: " << &a[i] << endl;
    }

    cout << "sizeof(int) = " << sizeof(int) << " bayt" << endl;
    cout << "sizeof(a)   = " << sizeof(a) << " bayt" << endl;
    return 0;
}
```

Natija (namunaviy; manzillar har ishga tushirishda boshqacha bo‘ladi):

```text
a[0] = 10   manzili: 0x7ffd9b131610
a[1] = 20   manzili: 0x7ffd9b131614
a[2] = 30   manzili: 0x7ffd9b131618
a[3] = 40   manzili: 0x7ffd9b13161c
a[4] = 50   manzili: 0x7ffd9b131620
sizeof(int) = 4 bayt
sizeof(a)   = 20 bayt
```

**Tahlil:** manzillar o‘n oltilik sanoq tizimida chiqarilgan. Oxirgi raqamlarga qarang: `...610`, `...614`, `...618`, `...61c`, `...620`. Har bir keyingi manzil oldingisidan aynan 4 ga katta, ya’ni `sizeof(int)` ga. O‘n oltilik tizimda `c` — 12, demak `0x618 + 4 = 0x61c`, `0x61c + 4 = 0x620`. Massiv xotirada mana bunday ko‘rinishda turibdi:

| Manzil  | ...610 | ...614 | ...618 | ...61c | ...620 |
| ------- | ------ | ------ | ------ | ------ | ------ |
| Element | `a[0]` | `a[1]` | `a[2]` | `a[3]` | `a[4]` |
| Qiymat  | 10     | 20     | 30     | 40     | 50     |

**Apparat darajasida: nega uzluksizlik muhim?**

Protsessor operativ xotiradan ma’lumotni bittalab bayt qilib emas, **64 baytlik bo‘laklar** bilan o‘qiydi. Bu bo‘lak **kesh liniyasi** (cache line) deyiladi. Protsessor ichida kichik, lekin juda tez xotira bor, uni **kesh** deyiladi. Taxminiy tezliklar quyidagicha:

| Qayerdan o‘qiladi             | Taxminiy vaqt | Taqqoslash uchun     |
| ----------------------------- | ------------- | -------------------- |
| Registr (protsessorning o‘zi) | ~0,3 ns       | qo‘lingizdagi daftar |
| L1 kesh                       | ~1 ns         | stol ustidagi kitob  |
| L2/L3 kesh                    | ~4–15 ns      | xonadagi javon       |
| Operativ xotira (RAM)         | ~60–100 ns    | shahar kutubxonasi   |

Siz `a[0]` ni o‘qiganingizda protsessor uning atrofidagi 64 baytni birdaniga keshga olib keladi. 64 baytga 16 ta `int` sig‘adi. Demak, keyingi 15 ta elementni o‘qish uchun kutubxonaga borish shart emas, ular allaqachon “stol ustida”. Massiv elementlarini ketma-ket ko‘rib chiqish shuning uchun juda tez ishlaydi. Bu fakt 7-bobda ikki o‘lchovli massivlarni taqqoslaganda yana kerak bo‘ladi.

### 1.2. Massiv nomi — birinchi element manzili

Massiv nomini ifodada ishlatganimizda u deyarli har doim **birinchi elementga ko‘rsatkichga** aylanadi. Bu jarayon inglizcha _array-to-pointer decay_ (massivning ko‘rsatkichga “aylanishi”) deyiladi. Shuning uchun quyidagi yozuv to‘g‘ri:

```cpp
int a[5] = {10, 20, 30, 40, 50};
int* p = a;     // &a[0] yozish shart emas
```

**2-misol.** **`a`****,** **`&a[0]`** **va** **`p`**

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[5] = {10, 20, 30, 40, 50};
    int* p = a;              // a -> &a[0] ga aylanadi

    cout << "a     = " << a << endl;
    cout << "&a[0] = " << &a[0] << endl;
    cout << "p     = " << p << endl;
    cout << "*p    = " << *p << endl;

    cout << "sizeof(a) = " << sizeof(a) << endl;   // butun massiv
    cout << "sizeof(p) = " << sizeof(p) << endl;   // faqat manzil
    cout << "Elementlar soni: " << sizeof(a) / sizeof(a[0]) << endl;
    return 0;
}
```

Natija (namunaviy):

```text
a     = 0x7ffe85afe990
&a[0] = 0x7ffe85afe990
p     = 0x7ffe85afe990
*p    = 10
sizeof(a) = 20
sizeof(p) = 8
Elementlar soni: 5
```

**Tahlil:** uchta qator bir xil manzilni chiqardi: `a`, `&a[0]` va `p` xotiraning aynan bir joyini bildiradi. `*p` esa shu joydagi qiymatni, ya’ni `a[0]` ni beradi.

Lekin `sizeof` natijalari farq qildi. `sizeof(a)` — butun massiv hajmi (20 bayt). `sizeof(p)` — ko‘rsatkichning o‘z hajmi. 64 bitli tizimda har qanday manzil 8 baytni egallaydi, shuning uchun ko‘rsatkich nechta elementni ko‘rsatishidan qat’i nazar 8 ga teng.

**Muhim:** massiv ko‘rsatkich **emas**. Massiv — elementlar saqlanadigan xotira bloki, ko‘rsatkich esa manzil saqlanadigan alohida o‘zgaruvchi. Massiv nomi faqat ifodada ishlatilganda manzilga aylanadi. Ikkita istisno bor: `sizeof(a)` va `&a`. Bu ikki holatda `a` butun massiv sifatida qaraladi.

Bu farqning yana bir natijasi: massiv nomiga yangi qiymat berib bo‘lmaydi.

```cpp
int a[5], b[5];
int* p = a;
p = b;      // to‘g‘ri: ko‘rsatkich boshqa joyni ko‘rsata oladi
a = b;      // kompilyatsiya xatosi: massiv nomini qayta yo‘naltirib bo‘lmaydi
a++;        // kompilyatsiya xatosi
```

### 1.3. `a[i]` va `*(a + i)`: kompilyator indeksni qanday tushunadi

C++ standartida `a[i]` yozuvi qisqartma sifatida ta’riflangan. Kompilyator uni quyidagicha o‘qiydi:

```cpp
a[i]   ≡   *(a + i)
```

Ya’ni: “`a` manzilidan `i` ta element oldinga o‘t va o‘sha joydagi qiymatni ol”. Bu yerda `a + i` baytlarda emas, **elementlarda** hisoblanadi. Mashina darajasida hisoblanadigan haqiqiy manzil:

$\text{manzil}(a[i]) = \text{manzil}(a) + i \cdot \text{sizeof}(T)$

bu yerda `T` — element turi. Masalan, `a` ning manzili `0x610` bo‘lsa, `a[3]` ning manzili `0x610 + 3 · 4 = 0x61c`. 1-misoldagi natija aynan shuni ko‘rsatdi.

**Apparat darajasida:** x86-64 protsessorida bu formula bitta buyruq ichida hisoblanadi. Kompilyator `a[i]` uchun taxminan quyidagi mashina buyrug‘ini yaratadi:

```text
mov eax, DWORD PTR [rdi + rsi*4]
```

Bu yerda `rdi` registrida massiv boshi, `rsi` da `i` turibdi, `*4` esa `sizeof(int)`. Protsessorning manzil hisoblash qurilmasi “boshlanish + indeks · qadam” ni bir vaqtda hisoblaydi. Shuning uchun massiv elementiga murojaat juda arzon amal: `a[0]` ga ham, `a[999999]` ga ham bir xil vaqtda yetib boriladi.

**3-misol. To‘rt xil yozuv — bitta natija**

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[4] = {5, 15, 25, 35};
    int* p = a;

    for (int i = 0; i < 4; i++) {
        cout << a[i] << "  " << *(a + i) << "  "
             << p[i] << "  " << *(p + i) << endl;
    }
    return 0;
}
```

Natija:

```text
5  5  5  5
15  15  15  15
25  25  25  25
35  35  35  35
```

**Tahlil:** `a[i]`, `*(a + i)`, `p[i]` va `*(p + i)` — to‘rttasi ham bitta elementni o‘qiydi. Ko‘rsatkichga ham `[]` operatorini qo‘llash mumkin, chunki `p[i]` ham `*(p + i)` ning qisqartmasi.

**Eslatma:** `a[i] ≡ *(a + i)` va qo‘shish o‘rin almashtirish xossasiga ega bo‘lgani uchun `i[a]` yozuvi ham kompilyatsiya qilinadi va `a[i]` bilan bir xil ishlaydi. Bu qiziq fakt, ammo hech qachon bunday yozmang: kodni o‘qish qiyinlashadi.

### 1.4. Massivni funksiyaga uzatish

Massivni funksiyaga uzatganda butun massiv nusxalanmaydi. Massiv nomi birinchi element manziliga aylanadi va funksiyaga **faqat shu manzil** (8 bayt) uzatiladi. Shuning uchun quyidagi uchta e’lon kompilyator uchun mutlaqo bir xil:

```cpp
void f(int arr[10]);   // 10 soni e’tiborga olinmaydi
void f(int arr[]);
void f(int* arr);
```

Funksiya faqat manzilni oladi va massivda nechta element borligini bilmaydi. Shu sababli o‘lcham har doim **alohida parametr** sifatida uzatiladi.

**4-misol. Funksiya ichida** **`sizeof`** **va asl massivni o‘zgartirish**

```cpp
#include <iostream>
using namespace std;

// int arr[] yozuvi aslida int* arr bilan bir xil
void chiqar(int arr[], int n) {
    cout << "Funksiya ichida sizeof(arr) = " << sizeof(arr) << endl;
    for (int i = 0; i < n; i++)
        cout << arr[i] << " ";
    cout << endl;
}

void ikkilantir(int* arr, int n) {
    for (int i = 0; i < n; i++)
        arr[i] *= 2;          // asl massiv o'zgaradi
}

int main() {
    int sonlar[6] = {1, 2, 3, 4, 5, 6};
    cout << "main ichida sizeof(sonlar) = " << sizeof(sonlar) << endl;

    chiqar(sonlar, 6);
    ikkilantir(sonlar, 6);
    chiqar(sonlar, 6);
    return 0;
}
```

Natija:

```text
main ichida sizeof(sonlar) = 24
Funksiya ichida sizeof(arr) = 8
1 2 3 4 5 6 
Funksiya ichida sizeof(arr) = 8
2 4 6 8 10 12
```

**Tahlil:** `main` ichida `sizeof(sonlar)` 24 ga teng (6 · 4). Funksiya ichida esa `sizeof(arr)` 8 ga teng, chunki `arr` aslida `int*`. Kompilyator buni sezib, ogohlantirish ham beradi:

```text
warning: 'sizeof' on array function parameter 'arr' will return size of 'int*'
```

`ikkilantir` funksiyasi esa asl massivni o‘zgartirdi. Sabab — funksiya nusxa bilan emas, asl elementlar turgan manzil bilan ishladi. Bu 10-mavzudagi “ko‘rsatkich orqali asl qiymatni o‘zgartirish” g‘oyasining aynan o‘zi.

**Muhim:** agar funksiya massivni faqat o‘qisa, parametrni `const int* arr` deb e’lon qiling. Shunda funksiya ichida massivni tasodifan o‘zgartirishga urinish kompilyatsiya xatosiga olib keladi.

**Diqqat: keng tarqalgan xatolar**

- Funksiya ichida `sizeof(arr) / sizeof(arr[0])` bilan elementlar sonini topishga urinish. Natija 64 bitli tizimda `int` uchun doim 2 bo‘ladi (8 / 4), massiv o‘lchami emas.
- Massiv nomiga qiymat berishga urinish: `a = b;` yoki `a++;`. Massivni nusxalash uchun elementlarni sikl bilan bittalab ko‘chirish kerak.
- Funksiya massivni nusxalaydi deb o‘ylash. Funksiya ichidagi o‘zgarishlar asl massivga ta’sir qiladi.
- O‘lchamni uzatishni unutish. Funksiya massiv qayerda tugashini o‘zi bila olmaydi.

### Bob bo‘yicha xulosa

Massiv xotirada uzluksiz blok sifatida saqlanadi: har bir keyingi element oldingisidan `sizeof(T)` bayt keyin turadi. Bu uzluksizlik protsessor keshidan samarali foydalanish imkonini beradi. Massiv nomi ifodada birinchi element manziliga aylanadi, lekin massivning o‘zi ko‘rsatkich emas: `sizeof(a)` butun massiv hajmini beradi va massiv nomini qayta yo‘naltirib bo‘lmaydi. Kompilyator `a[i]` ni `*(a + i)` deb tushunadi va manzilni `a + i · sizeof(T)` formulasi bilan hisoblaydi. Massivni funksiyaga uzatganda faqat manzil uzatiladi, shuning uchun o‘lcham alohida beriladi va funksiya asl elementlarni o‘zgartira oladi.

### Nazorat savollari

1. `double d[10];` massivi xotirada necha bayt joy egallaydi? `d[0]` manzili `0x1000` bo‘lsa, `d[7]` manzili qanday bo‘ladi?
2. “Massiv nomi ko‘rsatkichga aylanadi” degani nimani anglatadi? Qaysi ikki holatda bu aylanish sodir bo‘lmaydi?
3. Nega `int* p = a;` to‘g‘ri, `a = p;` esa xato?
4. `a[i]` va `*(a + i)` yozuvlarining tengligini manzil formulasi orqali tushuntiring.
5. Funksiya ichida `sizeof(arr)` nega massiv hajmini bermaydi? Bu muammo qanday hal qilinadi?
6. Kesh liniyasi nima va u massivni ketma-ket ko‘rib chiqishni qanday tezlashtiradi?

### Amaliy topshiriqlar

**1-topshiriq.** `double` turidagi 6 elementli massiv yarating va har bir elementning manzilini chiqaring. Qo‘shni manzillar orasidagi farq 8 ekanini natijada ko‘rsating.

**2-topshiriq.** `short`, `int` va `long long` turlarida 3 elementli massivlar yarating. Har biri uchun `sizeof` va `&arr[1] - &arr[0]` ni emas, `(char*)&arr[1] - (char*)&arr[0]` ni chiqaring va natijani tushuntiring.

**3-topshiriq.** 5 elementli massivni faqat `*(a + i)` yozuvidan foydalanib (kvadrat qavslarsiz) klaviaturadan to‘ldiring va teskari tartibda chiqaring.

**4-topshiriq.** `int eng_kichik(const int* arr, int n)` funksiyasini yozing. Funksiya massivdagi eng kichik elementni qaytarsin. `main` da 8 elementli massiv bilan sinab ko‘ring.

**5-topshiriq.** `void nusxala(const int* manba, int* maqsad, int n)` funksiyasini yozing. U bir massiv elementlarini ikkinchisiga ko‘chirsin. Nega `maqsad = manba;` yozish bu vazifani bajarmasligini izohda tushuntiring.

**6-topshiriq.** 4-misoldagi `chiqar` funksiyasiga `int arr[100]` parametrini yozib, unga 6 elementli massiv uzating. Dastur kompilyatsiya bo‘ladimi? Natijadan kelib chiqib, parametrdagi `[100]` nimani anglatishini (aniqrog‘i, nimani anglatmasligini) tushuntiring.

## 2-bob. Ko‘rsatkich arifmetikasi

### Bobning maqsadi

Ushbu bobda ko‘rsatkich ustida bajariladigan arifmetik amallar o‘rganiladi: songa qo‘shish va ayirish, `++` va `--`, ikki ko‘rsatkich ayirmasi hamda taqqoslash. Bu amallar massivni indekssiz, faqat ko‘rsatkich yordamida ko‘rib chiqish imkonini beradi.

Bob yakunida talaba `p + 1` nega baytlarda emas, elementlarda hisoblanishini tushuntira olishi, massivni `[begin, end)` oralig‘i bilan ko‘rib chiqa olishi, ikki ko‘rsatkich ayirmasidan indeks topa olishi hamda chegaradan chiqish qanday oqibatlarga olib kelishini bilishi kerak.

### 2.1. `p + 1` bir baytga emas, bitta elementga suradi

Ko‘rsatkichga butun son qo‘shilganda manzil `n · sizeof(T)` baytga suriladi, bu yerda `T` — ko‘rsatkich ko‘rsatayotgan tur. Ko‘rsatkich turi kompilyatorga ikki narsani aytadi: manzildan nechta bayt o‘qish kerakligi va bir qadam necha bayt ekani.

**1-misol. Turli turdagi ko‘rsatkichlar qadami**

```cpp
#include <iostream>
using namespace std;

int main() {
    char   c[3];
    int    n[3];
    double d[3];

    char*   pc = c;
    int*    pn = n;
    double* pd = d;

    // char* ni cout matn deb tushunmasligi uchun (void*) ga o'giramiz
    cout << "char*  : " << (void*)pc << " -> " << (void*)(pc + 1) << endl;
    cout << "int*   : " << pn << " -> " << pn + 1 << endl;
    cout << "double*: " << pd << " -> " << pd + 1 << endl;

    cout << "Baytlarda farq: "
         << (char*)(pc + 1) - (char*)pc << ", "
         << (char*)(pn + 1) - (char*)pn << ", "
         << (char*)(pd + 1) - (char*)pd << endl;
    return 0;
}
```

Natija (namunaviy):

```text
char*  : 0x7ffc8be097e5 -> 0x7ffc8be097e6
int*   : 0x7ffc8be097b4 -> 0x7ffc8be097b8
double*: 0x7ffc8be097c0 -> 0x7ffc8be097c8
Baytlarda farq: 1, 4, 8
```

**Tahlil:** bitta amal (`+ 1`) uch xil natija berdi: `char*` 1 baytga, `int*` 4 baytga, `double*` 8 baytga surildi. Kompilyator mashina kodini yaratishda qo‘shilayotgan sonni `sizeof(T)` ga avtomatik ko‘paytiradi.

Baytlardagi farqni ko‘rish uchun ikkala ko‘rsatkichni `char*` ga o‘girdik. `char` bir bayt bo‘lgani uchun `char*` ayirmasi to‘g‘ridan-to‘g‘ri baytlar sonini beradi. `char*` ni `cout` ga berishdan oldin `(void*)` ga o‘girdik. Aks holda `cout` uni matn (C-satr) deb o‘qishga urinadi.

Ko‘rsatkich bilan quyidagi arifmetik amallarni bajarish mumkin:

| Amal                        | Ma’nosi                            | Natija turi             |
| --------------------------- | ---------------------------------- | ----------------------- |
| `p + n`, `p - n`            | `n` ta element oldinga yoki orqaga | ko‘rsatkich             |
| `p++`, `++p`, `p--`, `--p`  | bitta elementga surish             | ko‘rsatkich             |
| `p += n`, `p -= n`          | `p` ning o‘zini surish             | ko‘rsatkich             |
| `q - p`                     | ular orasidagi elementlar soni     | `ptrdiff_t` (butun son) |
| `p < q`, `p == q` va hokazo | qaysi biri oldinda                 | `bool`                  |

Ikkita ko‘rsatkichni **qo‘shib**, ko‘paytirib yoki bo‘lib bo‘lmaydi: `p + q` kompilyatsiya xatosi beradi. Ikki uy raqamini qo‘shishdan ma’noli manzil chiqmaydi, lekin ayirmasi ular orasida nechta uy borligini bildiradi.

### 2.2. Massivni ko‘rsatkich bilan ko‘rib chiqish: `[begin, end)`

C++ da massiv oralig‘ini ikki ko‘rsatkich bilan berish keng tarqalgan:

- `begin` — birinchi element manzili (`a`);
- `end` — **oxirgi elementdan keyingi** joy manzili (`a + n`).

Bu oraliq `[begin, end)` ko‘rinishida yoziladi: chap chegara kiradi, o‘ng chegara kirmaydi. `end` massivdan tashqarini ko‘rsatadi, shuning uchun `*end` ni o‘qish mumkin emas. Ammo `end` manzilining o‘zini hisoblash va u bilan taqqoslash standart bo‘yicha ruxsat etilgan.

Bu usulning qulayligi: elementlar soni `end - begin` ga teng, bo‘sh oraliqda esa `begin == end`. 12-mavzuda o‘rganiladigan vektor va uning iteratorlari ham aynan shu qoida asosida ishlaydi.

**2-misol. To‘g‘ri va teskari tartibda ko‘rib chiqish**

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[5] = {3, 8, 1, 9, 4};
    int* p = a;              // boshlanish
    int* end = a + 5;        // oxirgi elementdan keyingi joy

    cout << "To'g'ri tartibda: ";
    while (p != end) {
        cout << *p << " ";
        p++;                 // keyingi elementga o'tish
    }
    cout << endl;

    cout << "Teskari tartibda: ";
    for (int* q = end - 1; q >= a; q--)
        cout << *q << " ";
    cout << endl;
    return 0;
}
```

Natija:

```text
To'g'ri tartibda: 3 8 1 9 4 
Teskari tartibda: 4 9 1 8 3
```

**Tahlil:** birinchi siklda `p` massiv boshidan boshlab har qadamda bitta elementga suriladi va `end` ga yetganda to‘xtaydi. `*p` har safar navbatdagi elementni beradi. Ikkinchi siklda `q` oxirgi elementdan (`end - 1`) boshlanib orqaga yuradi.

**Diqqat:** teskari siklda `q >= a` sharti chegaraviy holatda xavfli. Oxirgi qadamda `q` `a` dan ham oldinga, ya’ni `a - 1` ga suriladi. Standart massiv boshidan oldingi manzilni hisoblashga ruxsat bermaydi, oddiy kompyuterlarda bu odatda ishlasa ham. Xavfsizroq yozuv:

```cpp
for (int* q = end; q != a; ) {
    --q;               // avval suramiz, keyin o‘qiymiz
    cout << *q << " ";
}
```

Bu variantda `q` hech qachon `a` dan oldinga chiqmaydi.

### 2.3. Ko‘rsatkichlar ayirmasi va taqqoslash

Bir massiv ichidagi ikki ko‘rsatkichning ayirmasi ular orasidagi **elementlar soni**ni beradi (baytlar sonini emas). Natija turi — `ptrdiff_t`. Bu `<cstddef>` sarlavhasida e’lon qilingan, ishorali butun son turi. 64 bitli tizimda u 8 baytli, shuning uchun juda katta massivlarda ham to‘g‘ri ishlaydi.

**3-misol. Eng katta elementning indeksini ko‘rsatkich orqali topish**

```cpp
#include <iostream>
#include <cstddef>      // ptrdiff_t
using namespace std;

int main() {
    int a[8] = {4, 7, 2, 9, 5, 9, 1, 6};
    int* begin = a;
    int* end = a + 8;

    // Eng katta elementni qidiramiz
    int* maxp = begin;
    for (int* p = begin + 1; p < end; p++)
        if (*p > *maxp)
            maxp = p;

    ptrdiff_t indeks = maxp - begin;   // ko'rsatkichlar ayirmasi
    cout << "Eng katta qiymat: " << *maxp << endl;
    cout << "Uning indeksi: " << indeks << endl;
    cout << "Massivdagi elementlar soni: " << end - begin << endl;
    return 0;
}
```

Natija:

```text
Eng katta qiymat: 9
Uning indeksi: 3
Massivdagi elementlar soni: 8
```

**Tahlil:** `maxp` eng katta element turgan joyni ko‘rsatadi. Indeksni alohida saqlamadik: `maxp - begin` uni o‘zi hisoblab berdi. Shart `*p > *maxp` qat’iy bo‘lgani uchun ikkita 9 dan birinchisi (indeks 3) tanlandi.

`p < end` kabi taqqoslash faqat bitta massiv ichidagi ko‘rsatkichlar uchun ma’noga ega. Ikki xil massivga tegishli ko‘rsatkichlarni `<` bilan taqqoslash yoki ayirish aniqlanmagan xatti-harakat hisoblanadi. `==` va `!=` esa istalgan ikki ko‘rsatkich uchun to‘g‘ri ishlaydi.

### 2.4. `const int*` bilan xavfsiz ko‘rib chiqish

10-mavzuda `const int*` — “o‘zgarmasga ko‘rsatkich” ekanini ko‘rdik: ko‘rsatkichning o‘zi surilishi mumkin, lekin u orqali qiymatni o‘zgartirib bo‘lmaydi. Massivni faqat o‘qiydigan funksiyalar uchun bu ideal tanlov.

**4-misol.** **`[begin, end)`** **oralig‘idagi yig‘indi**

```cpp
#include <iostream>
using namespace std;

// [begin, end) oralig'idagi elementlar yig'indisi
int yigindi(const int* begin, const int* end) {
    int s = 0;
    for (const int* p = begin; p != end; p++)
        s += *p;
    // *begin = 0;  // xato: const int* orqali qiymatni o'zgartirib bo'lmaydi
    return s;
}

int main() {
    int a[6] = {2, 4, 6, 8, 10, 12};

    cout << "Hammasi:        " << yigindi(a, a + 6) << endl;
    cout << "Birinchi uchta: " << yigindi(a, a + 3) << endl;
    cout << "a[2]..a[4]:     " << yigindi(a + 2, a + 5) << endl;
    cout << "Bo'sh oraliq:   " << yigindi(a + 3, a + 3) << endl;
    return 0;
}
```

Natija:

```text
Hammasi:        42
Birinchi uchta: 12
a[2]..a[4]:     24
Bo'sh oraliq:   0
```

**Tahlil:** bitta funksiya massivning istalgan qismi bilan ishlay oldi: butun massiv, boshidagi uch element, o‘rtadagi qism va bo‘sh oraliq. Funksiya massiv nima ekanini ham, uning o‘lchamini ham bilmaydi, unga faqat “qayerdan boshlab, qayergacha” degan ma’lumot kerak. Izohdagi `*begin = 0;` qatori ochilsa, kompilyator “assignment of read-only location” xatosini beradi.

### 2.5. Chegaradan chiqish va aniqlanmagan xatti-harakat

C++ massiv chegarasini **tekshirmaydi**. `a[i]` faqat manzilni hisoblaydi va o‘sha joyga murojaat qiladi. `i` massiv ichidami yoki yo‘qmi, buni hech kim tekshirmaydi. Sabab — tezlik: har bir murojaatda qo‘shimcha tekshiruv dasturni sekinlashtirardi.

Chegaradan tashqaridagi elementga murojaat **aniqlanmagan xatti-harakat** (inglizcha _undefined behavior_, qisqacha UB) hisoblanadi. Bu “dastur xato beradi” degani emas. Bu “standart nima bo‘lishini kafolatlamaydi” degani: dastur ishlashi, noto‘g‘ri natija berishi, boshqa o‘zgaruvchini buzishi yoki to‘xtab qolishi mumkin.

**5-misol. Bitta ortiqcha qadam**

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[3] = {1, 2, 3};
    int maxfiy = 777;          // stekda a ga yaqin joylashgan

    for (int i = 0; i <= 3; i++)   // xato: i == 3 da chegaradan chiqiladi
        cout << "a[" << i << "] = " << a[i] << endl;

    cout << "maxfiy = " << maxfiy << endl;
    return 0;
}
```

Natija (bitta ishga tushirishdan namuna):

```text
a[0] = 1
a[1] = 2
a[2] = 3
a[3] = -1782902272
maxfiy = 777
```

**Tahlil:** `i <= 3` sharti tufayli sikl to‘rtinchi marta ham ishladi va `a[3]` o‘qildi. Massivda bunday element yo‘q, lekin dastur xato bermadi. U shunchaki `a` dan keyingi 4 baytni o‘qidi va u yerda tasodifiy qiymat chiqdi. Boshqa kompyuterda, boshqa kompilyatsiya sozlamalarida natija butunlay boshqacha bo‘lishi mumkin. Agar biz o‘qish emas, **yozish** qilganimizda (`a[3] = 0;`), qo‘shni o‘zgaruvchi yoki funksiyaning qaytish manzili buzilishi mumkin edi.

Bunday xatolarni topish uchun GCC va Clang kompilyatorlarida **AddressSanitizer** vositasi bor. Dasturni `-fsanitize=address` bayrog‘i bilan kompilyatsiya qilsak:

```text
g++ -g -fsanitize=address e09.cpp -o e09
```

xato yuz bergan zahoti dastur to‘xtaydi va aniq hisobot chiqaradi:

```text
a[0] = 1
a[1] = 2
a[2] = 3
==368==ERROR: AddressSanitizer: stack-buffer-overflow on address 0x7f039910002c
READ of size 4 at 0x7f039910002c thread T0
    #0 0x55af43f6746e in main e09.cpp:9
```

Hisobotda xato turi (stekdagi massivdan chiqish), amal (4 baytni o‘qish) va aniq qator (9-qator) ko‘rsatilgan. 6-bobda bu vositadan dinamik xotira xatolarini topishda keng foydalanamiz.

**Diqqat: keng tarqalgan xatolar**

- Sikl shartida `<` o‘rniga `<=` yozish (`i <= n`). Massivning oxirgi indeksi `n - 1`.
- `*end` ni o‘qish. `end` oxirgi elementdan keyingi joyni ko‘rsatadi, u yerda element yo‘q.
- Ko‘rsatkichni baytlarda suriladi deb o‘ylab, `p + 4` yozish. `int*` uchun bu 4 ta element, ya’ni 16 bayt.
- `*p++` ni noto‘g‘ri tushunish. Bu `*(p++)` degani: avval `*p` o‘qiladi, keyin ko‘rsatkich suriladi. Qiymatni oshirish kerak bo‘lsa, `(*p)++` yoziladi.
- Turli massivlarga tegishli ko‘rsatkichlarni ayirish yoki `<` bilan taqqoslash.

### Bob bo‘yicha xulosa

Ko‘rsatkichga butun son qo‘shish uni `n · sizeof(T)` baytga suradi, shuning uchun ko‘rsatkich turi qadam o‘lchamini belgilaydi. Ko‘rsatkichni surish, ikkita ko‘rsatkichni ayirish va taqqoslash mumkin, lekin ularni qo‘shib bo‘lmaydi. Massiv oralig‘ini `[begin, end)` ko‘rinishida berish qulay: elementlar soni `end - begin`, bo‘sh oraliq `begin == end`. Faqat o‘qiydigan funksiyalarda `const int*` ishlatiladi. C++ massiv chegarasini tekshirmaydi: chegaradan chiqish aniqlanmagan xatti-harakat bo‘lib, u xato bermasdan jim o‘tib ketishi mumkin. Bunday xatolarni AddressSanitizer yordamida topish mumkin.

### Nazorat savollari

1. `int* p` ning qiymati `0x2000` bo‘lsa, `p + 3` qanday manzilni beradi? `double*` uchun-chi?
2. Nega ikki ko‘rsatkichni ayirish mumkin, lekin qo‘shib bo‘lmaydi? Ayirma natijasi qaysi turga ega?
3. `[begin, end)` yozuvida `end` nimani ko‘rsatadi? Nega `*end` ni o‘qish mumkin emas?
4. `*p++`, `(*p)++` va `*++p` ifodalarining farqini tushuntiring.
5. “Aniqlanmagan xatti-harakat” nima? Nega chegaradan chiqish har doim ham dasturni to‘xtatmaydi?
6. Massivni faqat o‘qiydigan funksiya parametrini nega `const int*` deb e’lon qilish tavsiya etiladi?

### Amaliy topshiriqlar

**1-topshiriq.** `int sanash(const int* begin, const int* end, int x)` funksiyasini yozing. U oraliqda `x` qiymati necha marta uchrashini qaytarsin. Funksiya ichida indeks ishlatmang.

**2-topshiriq.** `const int* top(const int* begin, const int* end, int x)` funksiyasini yozing. U `x` ga teng birinchi element manzilini, topilmasa esa `end` ni qaytarsin. `main` da natija manzilidan foydalanib element indeksini chiqaring.

**3-topshiriq.** Ikki ko‘rsatkich (`chap` massiv boshida, `ong` oxirida) yordamida massivni joyida teskari tartibga keltiring. Ko‘rsatkichlar uchrashganda sikl to‘xtasin.

**4-topshiriq.** 10 elementli massivdagi juft indeksli elementlarni (`a[0]`, `a[2]`, ...) faqat `p += 2` qadami bilan chiqaring. Sikl sharti massivdan tashqariga chiqmasligini tekshiring.

**5-topshiriq.** 5-misoldagi dasturni `-fsanitize=address` bilan kompilyatsiya qiling, hisobotni o‘qing va xatoni tuzating. Keyin o‘qish o‘rniga `a[3] = 0;` deb yozuv qilib ko‘ring va AddressSanitizer xabaridagi farqni (READ va WRITE) yozib qo‘ying.

**6-topshiriq.** `bool tartiblanganmi(const int* begin, const int* end)` funksiyasini yozing. Massiv o‘sish tartibida bo‘lsa `true` qaytarsin. Bo‘sh oraliq va bitta elementli oraliq uchun natija nima bo‘lishi kerakligini o‘ylab ko‘ring va sinab ko‘ring.

## 3-bob. Xotira sohalari: statik xotira, stek va uyum

### Bobning maqsadi

Ushbu bobda ishlayotgan dastur xotirasi qanday sohalarga bo‘linishi, har bir soha qanday maqsadda ishlatilishi va unda o‘zgaruvchilar qancha vaqt yashashi o‘rganiladi. `new` va `delete` ni to‘g‘ri tushunish uchun avval xotira qayerdan kelishini bilish kerak.

Bob yakunida talaba statik xotira, stek va uyum (heap) sohalarini farqlay olishi, lokal, global, `static` va dinamik o‘zgaruvchilarning yashash muddatini ayta olishi, stek ramkasi va stek to‘lishi tushunchalarini tushuntira olishi hamda statik va dinamik xotira ajratishning farqini bilishi kerak.

### 3.1. Dastur xotirasi xaritasi

Dastur ishga tushganda operatsion tizim unga alohida **manzillar maydoni** beradi. Bu maydon bir nechta sohaga bo‘lingan. Linux tizimidagi soddalashtirilgan ko‘rinish (yuqorida katta manzillar, pastda kichik manzillar):

```text
 Katta manzillar
 ┌──────────────────────────┐
 │          Stek            │  lokal o‘zgaruvchilar, funksiya parametrlari
 │            ↓             │  (pastga qarab o‘sadi)
 │                          │
 │     (bo‘sh maydon)       │
 │                          │
 │            ↑             │
 │      Uyum (heap)         │  new bilan ajratilgan xotira
 ├──────────────────────────┤  (yuqoriga qarab o‘sadi)
 │  .bss                    │  qiymat berilmagan global va static (0 bilan)
 │  .data                   │  qiymat berilgan global va static
 ├──────────────────────────┤
 │  .text (kod)             │  dastur buyruqlari, faqat o‘qish uchun
 └──────────────────────────┘
 Kichik manzillar
```

Har bir sohaning vazifasi:

| Soha                     | Nima saqlanadi                                     | Kim boshqaradi          | Yashash muddati               |
| ------------------------ | -------------------------------------------------- | ----------------------- | ----------------------------- |
| Kod (`.text`)            | mashina buyruqlari                                 | operatsion tizim        | butun dastur davomida         |
| Statik (`.data`, `.bss`) | global va `static` o‘zgaruvchilar                  | kompilyator             | butun dastur davomida         |
| Stek                     | lokal o‘zgaruvchilar, parametrlar, qaytish manzili | kompilyator (avtomatik) | funksiya ishlab turgan vaqtda |
| Uyum (heap)              | `new` bilan ajratilgan ma’lumot                    | dasturchi               | `delete` chaqirilgunicha      |

**1-misol. Har bir sohadan bittadan o‘zgaruvchi**

```cpp
#include <iostream>
using namespace std;

int global_son = 1;              // statik soha (.data)
int global_nol;                  // statik soha (.bss), avtomatik 0

int main() {
    static int st = 2;           // statik soha
    int lokal = 3;               // stek
    int* dinamik = new int(4);   // uyum (heap)

    cout << "Kod (main funksiyasi): " << (void*)&main << endl;
    cout << "global_son:            " << &global_son << endl;
    cout << "global_nol:            " << &global_nol << endl;
    cout << "static st:             " << &st << endl;
    cout << "Uyumdagi int:          " << dinamik << endl;
    cout << "Stekdagi lokal:        " << &lokal << endl;

    delete dinamik;
    return 0;
}
```

Natija (namunaviy):

```text
Kod (main funksiyasi): 0x5589080731e9
global_son:            0x558908076010
global_nol:            0x558908076154
static st:             0x558908076014
Uyumdagi int:          0x5589193352b0
Stekdagi lokal:        0x7ffe68310ebc
```

**Tahlil:** manzillarni o‘sish tartibida joylashtirsak, xaritaning o‘zi chiqadi. Eng kichik manzil — kod (`...0731e9`). Undan keyin statik soha: `global_son` va `st` yonma-yon (`...6010`, `...6014`), chunki ikkalasi ham qiymat bilan boshlangan va `.data` da turibdi. `global_nol` biroz keyinroqda, `.bss` da. Uyum ancha yuqorida (`0x5589193...`), stek esa butunlay boshqa hududda (`0x7ffe...`), manzillar maydonining eng yuqori qismida.

**Eslatma:** zamonaviy tizimlar xavfsizlik uchun har ishga tushirishda sohalarni tasodifiy siljitadi (ASLR). Shuning uchun manzillarning o‘zi har safar o‘zgaradi, lekin sohalar tartibi saqlanadi.

### 3.2. Virtual xotira: dastur ko‘radigan manzillar

Yuqoridagi `0x7ffe68310ebc` kabi manzillar operativ xotiradagi haqiqiy joy emas. Ular **virtual manzillar**. 64 bitli Linux tizimida har bir dastur o‘zini taxminan 128 TB lik xotiraga ega deb “ko‘radi”, holbuki kompyuterda bor-yo‘g‘i 8 yoki 16 GB RAM bo‘lishi mumkin.

Virtual manzilni haqiqiy (fizik) manzilga protsessor ichidagi maxsus qurilma — **MMU** (Memory Management Unit, xotirani boshqarish bloki) o‘giradi. U xotirani odatda 4 KB lik **sahifalar** bilan boshqaradi:

- operatsion tizim har bir dastur uchun “sahifalar jadvali” yuritadi: qaysi virtual sahifa qaysi fizik sahifaga mos keladi;
- dastur birorta manzilga murojaat qilganda MMU bu jadvaldan haqiqiy joyni topadi;
- agar sahifa dasturga berilmagan bo‘lsa, MMU signal beradi va operatsion tizim dasturni to‘xtatadi. Ekranda `Segmentation fault` xabari chiqadi.

Bu tizim ikki muhim natija beradi. Birinchidan, har bir dastur faqat o‘z xotirasini ko‘radi, boshqa dastur ma’lumotlarini buza olmaydi. Ikkinchidan, xotira **talab qilinganda** beriladi: dastur 1 GB so‘rasa ham, operatsion tizim fizik sahifalarni faqat ularga birinchi marta yozilganda ajratadi.

### 3.3. Stek: funksiyalar xotirasi

**Stek** (inglizcha _stack_ — taxlam) — funksiyalar ishlashi uchun ajratilgan soha. Uni bir-birining ustiga qo‘yilgan likopchalar deb tasavvur qiling: oxirgi qo‘yilgan likopcha birinchi bo‘lib olinadi.

Har bir funksiya chaqirilganda stekda unga **stek ramkasi** (stack frame) ajratiladi. Ramkada funksiyaning lokal o‘zgaruvchilari, parametrlari va funksiya tugagach qaytiladigan joy (qaytish manzili) saqlanadi. Funksiya tugaganda ramka butunlay olib tashlanadi va undagi barcha lokal o‘zgaruvchilar yo‘qoladi.

**Apparat darajasida:** protsessorda `rsp` (stack pointer) nomli registr bor, u stekning hozirgi “tepasi”ni ko‘rsatadi. Funksiya ramka uchun 48 bayt kerak bo‘lsa, kompilyator bitta buyruq yozadi:

```text
sub rsp, 48      ; stekdan 48 bayt "ajratish"
...
add rsp, 48      ; funksiya oxirida "bo‘shatish"
```

Bor-yo‘g‘i bitta ayirish va bitta qo‘shish. Hech qanday qidiruv yoki hisob-kitob yo‘q. Shuning uchun stekda xotira ajratish juda tez, deyarli bepul amal. Stek pastga qarab o‘sadi: yangi ramka oldingisidan kichikroq manzillarda joylashadi.

**2-misol. Rekursiyada stek ramkalari**

```cpp
#include <iostream>
using namespace std;

void chuqurlash(int daraja) {
    int x = daraja;                       // har chaqiruvda yangi x
    cout << "daraja " << daraja << ": &x = " << &x << endl;
    if (daraja < 4)
        chuqurlash(daraja + 1);
}

int main() {
    chuqurlash(1);
    return 0;
}
```

Natija (namunaviy):

```text
daraja 1: &x = 0x7ffc062b0064
daraja 2: &x = 0x7ffc062b0034
daraja 3: &x = 0x7ffc062b0004
daraja 4: &x = 0x7ffc062affd4
```

**Tahlil:** har bir chaqiruvda `x` yangi joyda yaratildi va manzil har safar **kamaydi**. Bu stek pastga o‘sishining isboti. Qo‘shni manzillar farqi `0x30`, ya’ni 48 bayt: bu bitta `chuqurlash` ramkasining hajmi (lokal o‘zgaruvchi, parametr, qaytish manzili va tekislash uchun bo‘sh joy).

Stekning hajmi cheklangan. Linuxda odatda 8 MB, Windowsda 1 MB. Rekursiya to‘xtamasa yoki stekda juda katta massiv e’lon qilinsa, stek tugaydi. Bu holat **stek to‘lishi** (stack overflow) deyiladi va dastur `Segmentation fault` bilan to‘xtaydi:

```cpp
int main() {
    int katta[10000000];   // 40 MB — stekka sig‘maydi
    katta[0] = 1;
}
```

Bunday hajmdagi massiv uchun uyumdan foydalanish kerak. Buni 4-bobda ko‘ramiz.

**Diqqat:** funksiya tugagach uning ramkasi yo‘qoladi. Shuning uchun lokal o‘zgaruvchining manzilini qaytarish xato (10-mavzuda bu haqda gapirilgan edi):

```cpp
#include <iostream>
using namespace std;

int* yomon() {
    int lokal = 42;
    return &lokal;          // xato: funksiya tugaganda lokal yo'qoladi
}

int main() {
    int* p = yomon();
    cout << *p << endl;     // aniqlanmagan xatti-harakat
    return 0;
}
```

Kompilyator ogohlantiradi: `warning: address of local variable 'lokal' returned`. Ishga tushirganda esa (GCC 13, Linux):

```text
Segmentation fault
```

GCC bu holatda xatoni tezroq ko‘rsatish uchun qaytariladigan manzil o‘rniga `nullptr` qaytaradi. Boshqa kompilyatorda dastur `42` ni ham, tasodifiy sonni ham chiqarishi mumkin. Har qanday holatda bu aniqlanmagan xatti-harakat.

### 3.4. Statik soha: global va `static` o‘zgaruvchilar

Global o‘zgaruvchilar va `static` kalit so‘zi bilan e’lon qilingan lokal o‘zgaruvchilar statik sohada saqlanadi. Ularning joyi dastur ishga tushishidan oldin, kompilyatsiya vaqtida belgilanadi va dastur tugaguncha o‘zgarmaydi.

- `.data` — boshlang‘ich qiymat berilgan o‘zgaruvchilar. Ularning qiymati bajariladigan faylning o‘zida yozilgan.
- `.bss` — qiymat berilmagan o‘zgaruvchilar. Ular avtomatik 0 bilan to‘ldiriladi va faylda joy egallamaydi, faqat hajmi yoziladi.

**3-misol. Oddiy va** **`static`** **lokal o‘zgaruvchi**

```cpp
#include <iostream>
using namespace std;

void hisobla() {
    int oddiy = 0;          // har chaqiruvda stekda qaytadan yaratiladi
    static int doimiy = 0;  // bir marta yaratiladi, dastur oxirigacha yashaydi
    oddiy++;
    doimiy++;
    cout << "oddiy = " << oddiy << ", doimiy = " << doimiy << endl;
}

int main() {
    for (int i = 0; i < 3; i++)
        hisobla();
    return 0;
}
```

Natija:

```text
oddiy = 1, doimiy = 1
oddiy = 1, doimiy = 2
oddiy = 1, doimiy = 3
```

**Tahlil:** `oddiy` stekda yashaydi: har chaqiruvda yangi ramka bilan qaytadan yaratiladi va 0 dan boshlanadi. `doimiy` esa statik sohada yashaydi: u faqat bir marta, birinchi chaqiruvda 0 bilan boshlanadi va keyingi chaqiruvlarda oldingi qiymatini saqlab qoladi. Ko‘rinish sohasi bo‘yicha `doimiy` lokal (faqat `hisobla` ichida ko‘rinadi), yashash muddati bo‘yicha esa global.

### 3.5. Uyum (heap): dasturchi boshqaradigan xotira

**Uyum** (inglizcha _heap_) — dastur ish vaqtida istalgan hajmda xotira so‘rab olishi mumkin bo‘lgan soha. Stekdan farqli ravishda:

- uyumdan olingan xotira funksiya tugagach o‘z-o‘zidan yo‘qolmaydi, u dasturchi bo‘shatmaguncha yashaydi;
- uning hajmi kompilyatsiya vaqtida ma’lum bo‘lishi shart emas, ish vaqtida hisoblangan istalgan `n` uchun so‘rash mumkin;
- hajmi amalda kompyuterdagi xotira bilan cheklanadi (gigabaytlar), stekdagi kabi megabaytlar bilan emas.

Bu erkinlikning narxi bor. Birinchidan, xotirani **bo‘shatish dasturchining vazifasi**. Bo‘shatishni unutish 6-bobda ko‘riladigan xotira sizishiga olib keladi. Ikkinchidan, uyumdan xotira ajratish stekka qaraganda sekinroq: maxsus dastur — **allokator** mos bo‘sh joy qidirishi kerak. 4-bobda bu jarayonni batafsil ko‘ramiz.

### 3.6. Statik va dinamik xotira ajratishning farqi

**Statik xotira ajratish** deganda o‘lchami kompilyatsiya vaqtida ma’lum bo‘lgan xotira tushuniladi: global va `static` o‘zgaruvchilar hamda stekdagi oddiy massivlar (`int a[100];`). Kompilyator ularning hajmini oldindan biladi va joyini o‘zi tayyorlaydi.

**Dinamik xotira ajratish** deganda dastur ish vaqtida `new` orqali uyumdan so‘rab oladigan xotira tushuniladi.

| Xususiyat                  | Statik (stek, statik soha)  | Dinamik (uyum)                            |
| -------------------------- | --------------------------- | ----------------------------------------- |
| O‘lcham qachon ma’lum      | kompilyatsiya vaqtida       | ish vaqtida                               |
| Kim ajratadi va bo‘shatadi | kompilyator, avtomatik      | dasturchi (`new` / `delete`)              |
| Yashash muddati            | blok yoki dastur oxirigacha | `delete` gacha                            |
| Ajratish tezligi           | juda tez (`rsp` ni surish)  | sekinroq (allokator ishlaydi)             |
| Hajm chegarasi             | stek: bir necha MB          | butun mavjud xotira                       |
| Asosiy xavf                | stek to‘lishi               | xotira sizishi, osilib qolgan ko‘rsatkich |

**Muhim:** C++ standartida `int a[n];` (bu yerda `n` — o‘zgaruvchi) yozuvi **ruxsat etilmagan**. Massiv o‘lchami kompilyatsiya vaqtida ma’lum bo‘lgan o‘zgarmas bo‘lishi kerak. GCC bu yozuvni o‘z kengaytmasi sifatida qabul qiladi, ammo boshqa kompilyatorlar (masalan, Microsoft Visual C++) xato beradi. `-pedantic` bayrog‘i bilan GCC ham ogohlantiradi: `ISO C++ forbids variable length array`. Ish vaqtida o‘lchami aniqlanadigan massiv uchun to‘g‘ri yo‘l — `new int[n]`.

**Diqqat: keng tarqalgan xatolar**

- Stekda juda katta massiv e’lon qilish (`int a[10000000];`). Natija — stek to‘lishi.
- Lokal o‘zgaruvchining manzilini funksiyadan qaytarish. Funksiya tugagach bu manzil yaroqsiz bo‘ladi.
- `static` lokal o‘zgaruvchi har chaqiruvda qaytadan boshlang‘ich qiymat oladi deb o‘ylash. U faqat bir marta boshlanadi.
- `int a[n];` ni standart C++ deb hisoblash.
- Uyumdagi xotira funksiya tugagach o‘zi bo‘shaydi deb o‘ylash. Uyumdagi xotira faqat `delete` bilan bo‘shaydi.

### Bob bo‘yicha xulosa

Dastur xotirasi to‘rt asosiy sohaga bo‘linadi: kod, statik soha, stek va uyum. Statik sohadagi o‘zgaruvchilar butun dastur davomida yashaydi. Stek funksiya chaqiruvlari uchun ishlatiladi: har bir chaqiruv ramka oladi, funksiya tugaganda ramka yo‘qoladi, ajratish esa `rsp` registrini surish orqali bir zumda bajariladi. Stek hajmi kichik va cheklangan. Uyum dasturchi boshqaradigan katta soha: undan ish vaqtida istalgan hajmda xotira olish mumkin, lekin uni bo‘shatish ham dasturchining zimmasida. Dastur ko‘radigan barcha manzillar virtual bo‘lib, ularni MMU sahifalar orqali fizik xotiraga bog‘laydi. Ruxsat berilmagan sahifaga murojaat `Segmentation fault` ga olib keladi.

### Nazorat savollari

1. Dastur xotirasining to‘rtta asosiy sohasini sanang va har birida nima saqlanishini ayting.
2. Stek ramkasi nima? Unda nimalar saqlanadi va u qachon yo‘qoladi?
3. Nega stekda xotira ajratish uyumga qaraganda ancha tez?
4. `static` lokal o‘zgaruvchi oddiy lokal o‘zgaruvchidan nimasi bilan farq qiladi? Ko‘rinish sohasi va yashash muddati tushunchalarini ajratib tushuntiring.
5. Virtual manzil nima? `Segmentation fault` xabari apparat darajasida qanday paydo bo‘ladi?
6. Statik va dinamik xotira ajratishni kamida to‘rtta belgi bo‘yicha taqqoslang.

### Amaliy topshiriqlar

**1-topshiriq.** 1-misolga yana ikkita global o‘zgaruvchi, ikkita lokal o‘zgaruvchi va ikkita `new` bilan ajratilgan `int` qo‘shing. Barcha manzillarni chiqarib, ularni sohalar bo‘yicha guruhlang va xotira xaritasi bilan solishtiring.

**2-topshiriq.** Funksiya necha marta chaqirilganini `static` o‘zgaruvchi yordamida hisoblaydigan `int chaqiruvlar_soni()` funksiyasini yozing. Uni sikl ichida 5 marta chaqiring va har safar natijani chiqaring.

**3-topshiriq.** 2-misoldagi `chuqurlash` funksiyasiga `int bufer[100];` lokal massivini qo‘shing. Qo‘shni ramkalar manzillari orasidagi farq qanchaga o‘zgardi? Natijani hisoblab tushuntiring.

**4-topshiriq.** To‘xtash sharti bo‘lmagan rekursiv funksiya yozing. U har chaqiruvda chuqurlik raqamini chiqarsin. Dastur qaysi chuqurlikda to‘xtadi? Shu sonni bitta ramka hajmiga ko‘paytirib, stek hajmini taxminan baholang.

**5-topshiriq.** `int a[n];` (`n` klaviaturadan kiritiladi) yozilgan dasturni avval oddiy, keyin `-pedantic-errors` bayrog‘i bilan kompilyatsiya qiling. Kompilyator xabarini yozib oling va 4-bobdan keyin dasturni `new int[n]` bilan qayta yozing.

**6-topshiriq.** Quyidagi o‘zgaruvchilarning har biri qaysi sohada saqlanishini va qachon yo‘qolishini jadval ko‘rinishida yozing: global `int g;`, `main` ichidagi `int x;`, funksiya parametri `int y`, funksiya ichidagi `static int s;`, `new int[5]` bilan ajratilgan blok va shu blok manzilini saqlovchi `int* p`.

## 4-bob. `new` va `delete` operatorlari

### Bobning maqsadi

Ushbu bobda uyumdan xotira ajratuvchi `new` va uni qaytaruvchi `delete` operatorlari o‘rganiladi. Bitta obyekt uchun ham, butun massiv uchun ham xotira ajratish, unga boshlang‘ich qiymat berish, xotira yetmagan holatni qayta ishlash ko‘riladi. Bundan tashqari, `new` chaqirilganda “parda ortida” nima sodir bo‘lishi soddalashtirilgan holda tushuntiriladi.

Bob yakunida talaba `new` / `delete` va `new[]` / `delete[]` juftliklarini to‘g‘ri ishlata olishi, foydalanuvchi kiritgan o‘lchamdagi massivni ish vaqtida yarata olishi va bo‘shata olishi, `bad_alloc` va `nothrow` farqini bilishi hamda ajratilgan blok atrofida allokator qanday qo‘shimcha ma’lumot saqlashini tushuntira olishi kerak.

### 4.1. Bitta obyekt uchun `new` va `delete`

`new` operatori uyumdan berilgan tur uchun yetarli joy ajratadi va shu joyning manzilini qaytaradi. Manzil ko‘rsatkichda saqlanadi:

```cpp
int* p = new int;        // 4 bayt ajratildi, qiymati noaniq
int* q = new int(25);    // ajratildi va 25 yozildi
int* r = new int{25};    // xuddi shunday, figurali qavs bilan
int* z = new int();      // ajratildi va 0 yozildi
```

Ishimiz tugagach, xotira `delete` bilan operatsion tizimga emas, allokatorga qaytariladi va u keyingi `new` lar uchun qayta ishlatiladi:

```cpp
delete p;
```

`delete` ko‘rsatkichning o‘zini o‘chirmaydi. U faqat ko‘rsatkich ko‘rsatayotgan blokni bo‘shatadi. Ko‘rsatkich o‘zgaruvchisi o‘z joyida qoladi va eski manzilni saqlashda davom etadi.

**1-misol. Uyumda bitta o‘zgaruvchi**

```cpp
#include <iostream>
using namespace std;

int main() {
    int* p = new int;          // qiymati noaniq
    int* q = new int(25);      // 25 bilan boshlang'ich qiymat
    double* d = new double{3.14};

    *p = 10;
    cout << "*p = " << *p << ", *q = " << *q << ", *d = " << *d << endl;
    cout << "p manzili (uyumda): " << p << endl;
    cout << "p ning o'zi (stekda): " << &p << endl;

    delete p;
    delete q;
    delete d;
    return 0;
}
```

Natija (namunaviy):

```text
*p = 10, *q = 25, *d = 3.14
p manzili (uyumda): 0x55c1c91ed2b0
p ning o'zi (stekda): 0x7ffcc550b2a0
```

**Tahlil:** bu misolda ikki xil xotira ishtirok etmoqda. Ko‘rsatkich `p` — oddiy lokal o‘zgaruvchi, u **stekda** (`0x7ffc...`) turibdi. Uning qiymati esa **uyumdagi** (`0x55c1...`) blok manzili. `main` tugaganda `p` stek bilan birga yo‘qoladi, uyumdagi blok esa yo‘q. Agar `delete p;` yozilmasa, blok egasiz qoladi.

```text
     Stek                              Uyum
 ┌──────────────┐               ┌──────────────┐
 │ p: 0x...2b0 ─┼──────────────►│      10      │  0x55c1c91ed2b0
 └──────────────┘               └──────────────┘
  0x7ffcc550b2a0
```

**Eslatma:** bitta `int` ni uyumda saqlashning amaliy foydasi kam: oddiy lokal o‘zgaruvchi tezroq va xavfsizroq. Bu misol faqat mexanizmni ko‘rsatish uchun. `new` ning haqiqiy kuchi massivlar va keyingi mavzularda o‘rganiladigan obyektlar bilan ishlaganda namoyon bo‘ladi.

### 4.2. Ish vaqtida massiv yaratish: `new[]` va `delete[]`

Massiv uchun xotira kvadrat qavsli shakl bilan ajratiladi. Eng muhim farq — o‘lcham **ish vaqtida** hisoblangan istalgan qiymat bo‘lishi mumkin:

```cpp
int n;
cin >> n;
int* a = new int[n];     // n ta int uchun uzluksiz blok
...
delete[] a;              // massivni bo‘shatish
```

`new int[n]` natijasi — birinchi element manzili. Shuning uchun undan keyin `a` oddiy massiv kabi ishlatiladi: `a[i]`, `*(a + i)`, ko‘rsatkich arifmetikasi. 1- va 2-boblarda o‘rganilgan barcha qoidalar bu yerda ham amal qiladi. Bitta farq bor: `sizeof(a)` massiv hajmini emas, ko‘rsatkich hajmini (8) beradi. O‘lchamni `n` da o‘zimiz saqlab borishimiz kerak.

**2-misol. Foydalanuvchi kiritgan o‘lchamdagi massiv**

```cpp
#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "Nechta son kiritasiz? ";
    cin >> n;

    int* a = new int[n];          // o'lcham ish vaqtida aniqlanadi

    for (int i = 0; i < n; i++) {
        cout << i + 1 << "-son: ";
        cin >> a[i];
    }

    int s = 0;
    for (int i = 0; i < n; i++)
        s += a[i];
    cout << "Yig'indi: " << s << endl;
    cout << "O'rtacha: " << (double)s / n << endl;

    delete[] a;                   // new[] ga delete[] mos keladi
    a = nullptr;
    return 0;
}
```

Natija (foydalanuvchi 4 ta son kiritdi):

```text
Nechta son kiritasiz? 4
1-son: 12
2-son: 7
3-son: 30
4-son: 3
Yig'indi: 52
O'rtacha: 13
```

**Tahlil:** dastur yozilayotganda massiv necha elementli bo‘lishini bilmas edik. Xotira aynan kerakli hajmda — `n · 4` bayt ajratildi. Ish tugagach `delete[] a;` butun blokni qaytardi, `a = nullptr;` esa ko‘rsatkichni yaroqsiz manzildan tozaladi.

**Muhim: juftlik qoidasi**

| Ajratish   | Bo‘shatish   |
| ---------- | ------------ |
| `new T`    | `delete p`   |
| `new T[n]` | `delete[] p` |

Juftlikni aralashtirish (`new[]` dan keyin `delete` yoki aksincha) aniqlanmagan xatti-harakat. 6-bobda bu xato qanday namoyon bo‘lishini ko‘ramiz.

**Eslatma:** `new int[0]` ham to‘g‘ri yozuv. U nol elementli massiv uchun yaroqli manzil qaytaradi. Bu manzildan element o‘qib bo‘lmaydi, ammo uni `delete[]` bilan bo‘shatish shart.

### 4.3. Dinamik massivga boshlang‘ich qiymat berish

`new int[n]` ajratgan xotirada avvalgi ma’lumotlardan qolgan tasodifiy baytlar bo‘lishi mumkin. Qiymat berish uchun quyidagi shakllar ishlatiladi:

**3-misol. Boshlang‘ich qiymat berish usullari**

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 5;
    int* a = new int[n];          // qiymatlar noaniq
    int* b = new int[n]();        // hammasi 0
    int* c = new int[n]{7, 8, 9}; // 7 8 9 0 0

    cout << "b: ";
    for (int i = 0; i < n; i++) cout << b[i] << " ";
    cout << endl << "c: ";
    for (int i = 0; i < n; i++) cout << c[i] << " ";
    cout << endl;

    delete[] a;
    delete[] b;
    delete[] c;
    return 0;
}
```

Natija:

```text
b: 0 0 0 0 0 
c: 7 8 9 0 0
```

**Tahlil:** `new int[n]()` — bo‘sh qavslar barcha elementlarni 0 bilan to‘ldiradi. `new int[n]{7, 8, 9}` — ro‘yxatdagi qiymatlar birinchi elementlarga yoziladi, qolganlari 0 bo‘ladi. Oddiy `new int[n]` da esa qiymatlar noaniq. Shuning uchun `a` ni chiqarmadik: noaniq qiymatni o‘qishning o‘zi xato. Agar ro‘yxatdagi qiymatlar soni `n` dan ko‘p bo‘lsa, ish vaqtida `bad_array_new_length` istisnosi yuzaga keladi.

### 4.4. Xotira yetmaganda: `bad_alloc` va `nothrow`

Uyum katta, lekin cheksiz emas. Allokator so‘ralgan hajmni bera olmasa, `new` **istisno** (exception) yuzaga keltiradi. Istisno turi — `std::bad_alloc`. Istisnolar 13-mavzuda batafsil o‘rganiladi, hozircha `try` / `catch` konstruksiyasining eng sodda shaklini ko‘ramiz. Ikkinchi yo‘l — `new (nothrow)`. Bu shakl istisno o‘rniga `nullptr` qaytaradi.

**4-misol. Juda katta hajm so‘rash**

```cpp
#include <iostream>
#include <new>          // bad_alloc, nothrow
using namespace std;

int main() {
    size_t juda_katta = 1000000000000ULL;   // 10^12 ta int, ya'ni ~4 TB

    // 1-usul: istisno (exception) orqali
    try {
        int* a = new int[juda_katta];
        a[0] = 1;
        delete[] a;
    } catch (const bad_alloc& e) {
        cout << "1-usul: xotira yetmadi (" << e.what() << ")" << endl;
    }

    // 2-usul: nothrow, muvaffaqiyatsizlikda nullptr qaytadi
    int* b = new (nothrow) int[juda_katta];
    if (b == nullptr)
        cout << "2-usul: new nullptr qaytardi" << endl;
    else
        delete[] b;
    return 0;
}
```

Natija:

```text
1-usul: xotira yetmadi (std::bad_alloc)
2-usul: new nullptr qaytardi
```

**Tahlil:** 10¹² ta `int` taxminan 4 TB xotira talab qiladi. Bunday hajmni operatsion tizim bera olmadi. Birinchi usulda `new` istisno chiqardi, boshqaruv `catch` blokiga o‘tdi va dastur to‘xtab qolmadi. Ikkinchi usulda `new (nothrow)` shunchaki `nullptr` qaytardi va biz uni oddiy `if` bilan tekshirdik.

**Eslatma:** Linuxda `new` deyarli har doim muvaffaqiyatli tugaydi, hatto RAM dan biroz ko‘proq so‘ralganda ham. Buning sababi 3.2-bo‘limda aytilgan “talab qilinganda berish” tamoyili: fizik sahifalar faqat yozilganda ajratiladi. Shuning uchun haqiqiy xotira tanqisligi ba’zan `new` paytida emas, keyinroq, xotiraga yozish paytida ma’lum bo‘ladi. Bunda operatsion tizim dasturni majburan to‘xtatadi.

### 4.5. Parda ortida: allokator qanday ishlaydi?

`new int[n]` yozganimizda quyidagi zanjir ishga tushadi:

1. Kompilyator kerakli baytlar sonini hisoblaydi: `n · sizeof(int)`.
2. `operator new[]` funksiyasi chaqiriladi. U standart kutubxonadagi **allokator**ga murojaat qiladi (Linuxda bu `glibc` tarkibidagi `malloc`).
3. Allokator o‘zidagi bo‘sh bloklar ro‘yxatidan mos keladiganini qidiradi.
4. Mos blok bo‘lmasa, allokator operatsion tizimdan yangi xotira so‘raydi (`brk` yoki `mmap` tizim chaqiruvlari orqali). Bu eng qimmat qadam.
5. Topilgan blokning oldiga **xizmat ma’lumoti** (sarlavha) yoziladi: blok hajmi va holati. Foydalanuvchiga sarlavhadan keyingi manzil qaytariladi.

`delete[]` chaqirilganda allokator ko‘rsatkichdan biroz orqaga qarab sarlavhani o‘qiydi, blok hajmini biladi va uni bo‘sh bloklar ro‘yxatiga qaytaradi. Shuning uchun `delete[]` ga o‘lcham berilmaydi, allokator uni o‘zi eslab qoladi.

**5-misol. Ketma-ket ajratilgan bloklar orasidagi masofa**

```cpp
#include <iostream>
#include <cstdlib>
using namespace std;

int main() {
    // Ketma-ket ajratilgan bloklar manzillari
    int* a = new int[4];
    int* b = new int[4];
    int* c = new int[100];
    int* d = new int[4];

    cout << "a = " << a << endl;
    cout << "b = " << b << "  (a dan " << (char*)b - (char*)a << " bayt keyin)" << endl;
    cout << "c = " << c << "  (b dan " << (char*)c - (char*)b << " bayt keyin)" << endl;
    cout << "d = " << d << "  (c dan " << (char*)d - (char*)c << " bayt keyin)" << endl;

    delete[] a; delete[] b; delete[] c; delete[] d;
    return 0;
}
```

Natija (namunaviy, Linux, glibc):

```text
a = 0x557be51382b0
b = 0x557be51382d0  (a dan 32 bayt keyin)
c = 0x557be51382f0  (b dan 32 bayt keyin)
d = 0x557be5138490  (c dan 416 bayt keyin)
```

**Tahlil:** biz `a` uchun 16 bayt (4 · 4) so‘radik, lekin `b` undan 32 bayt keyin boshlandi. Ortiqcha 16 bayt — allokatorning xizmat ma’lumoti va tekislash. glibc har bir blok oldiga 8 baytlik hajm maydonini yozadi va bloklarni 16 ning karralisiga yaxlitlaydi. `c` uchun 400 bayt so‘ralgan edi, masofa 416 bayt: yana 16 bayt qo‘shimcha.

Bundan ikkita amaliy xulosa kelib chiqadi:

- Ko‘p sonli mayda bloklar xotirani isrof qiladi: 4 baytlik `new int` amalda 32 bayt joy egallashi mumkin.
- Blokdan tashqariga yozish (masalan, `a[4] = 0;`) keyingi blokning sarlavhasini buzadi. Allokator buni keyinroq, butunlay boshqa joydagi `delete` paytida sezadi va dastur tushunarsiz xato bilan to‘xtaydi. Uyum xatolarini topish qiyinligining sababi shu.

**Diqqat: keng tarqalgan xatolar**

- `new int[n]` dan keyin `delete a;` yozish (`[]` unutilgan).
- `int* a = new int(n);` ni `n` elementli massiv deb o‘ylash. Bu bitta `int`, qiymati `n`. Massiv uchun kvadrat qavs kerak: `new int[n]`.
- Dinamik massiv elementlariga qiymat bermasdan o‘qish. `new int[n]` elementlarni 0 bilan to‘ldirmaydi.
- `sizeof(a)` bilan dinamik massiv o‘lchamini aniqlashga urinish. Natija har doim 8 (ko‘rsatkich hajmi).
- `delete` dan keyin ko‘rsatkichni ishlatishda davom etish. Har bir `delete` dan keyin ko‘rsatkichga `nullptr` berish yaxshi odat.
- `n` ni tekshirmasdan ishlatish. Manfiy `n` bilan `new int[n]` istisno chiqaradi, shuning uchun foydalanuvchi kiritgan qiymat avval tekshiriladi.

### Bob bo‘yicha xulosa

`new` uyumdan xotira ajratib, uning manzilini qaytaradi, `delete` esa bu xotirani allokatorga qaytaradi. Bitta obyekt uchun `new T` / `delete p`, massiv uchun `new T[n]` / `delete[] p` juftligi ishlatiladi va ular hech qachon aralashtirilmaydi. Dinamik massivning o‘lchami ish vaqtida aniqlanadi, ammo uni dasturchi o‘zi saqlab borishi kerak. Boshlang‘ich qiymat `()` yoki `{...}` bilan beriladi. Xotira yetmaganda `new` `bad_alloc` istisnosini chiqaradi, `new (nothrow)` esa `nullptr` qaytaradi. Parda ortida allokator bo‘sh blok qidiradi, kerak bo‘lsa operatsion tizimdan xotira so‘raydi va har bir blok oldiga xizmat ma’lumotini yozadi. Shuning uchun `delete[]` ga o‘lcham kerak emas.

### Nazorat savollari

1. `new int(5)` va `new int[5]` o‘rtasida qanday farq bor? Har birini qanday bo‘shatish kerak?
2. `delete p;` bajarilgandan keyin `p` ning o‘zi bilan nima sodir bo‘ladi? Nega undan keyin `p = nullptr;` yozish tavsiya etiladi?
3. `new int[n]`, `new int[n]()` va `new int[n]{1, 2}` yozuvlari elementlarga qanday qiymat beradi?
4. `bad_alloc` va `new (nothrow)` yondashuvlarining farqini tushuntiring.
5. `delete[]` massiv o‘lchamini qayerdan biladi?
6. Nega 4 baytlik `new int` amalda ko‘proq xotira egallaydi? Ko‘p sonli mayda bloklar ajratishning qanday kamchiligi bor?

### Amaliy topshiriqlar

**1-topshiriq.** Foydalanuvchidan `n` ni so‘rang va `n` ta `double` dan iborat dinamik massiv yarating. Massivni `1.0, 1.5, 2.0, ...` qiymatlari bilan to‘ldirib chiqaring va bo‘shating. `n <= 0` bo‘lsa, xabar chiqarib dasturni tugating.

**2-topshiriq.** Klaviaturadan `n` ta butun son kiriting va ularni dinamik massivda saqlang. Musbat, manfiy va nol elementlar sonini chiqaring.

**3-topshiriq.** `new int[n]()` yordamida 0 bilan to‘ldirilgan massiv yarating va uni 0 dan 9 gacha bo‘lgan raqamlar chastotasini sanash uchun ishlating: foydalanuvchi kiritgan uzun butun sonning har bir raqami necha marta uchrashini chiqaring.

**4-topshiriq.** 4-misolni o‘zgartiring: `juda_katta` ni klaviaturadan kiriting va `new (nothrow)` bilan ajratishga urining. 1 000, 1 000 000 va 1 000 000 000 000 qiymatlarini sinab, natijalarni yozib qo‘ying.

**5-topshiriq.** 5-misolni `new int[1]`, `new int[2]`, ..., `new int[10]` bloklari bilan takrorlang. Har bir blok va keyingisi orasidagi masofani chiqaring va masofa qaysi qoidaga ko‘ra o‘zgarishini aniqlang.

**6-topshiriq.** Quyidagi kodda to‘rtta xato bor. Ularni toping va tuzating:

```cpp
int main() {
    int n;
    cin >> n;
    int* a = new int(n);
    for (int i = 0; i <= n; i++)
        a[i] = i;
    cout << sizeof(a) / sizeof(a[0]) << endl;
    delete a;
}
```

## 5-bob. Dinamik massivlar bilan ishlash

### Bobning maqsadi

Ushbu bobda dinamik massiv bilan bajariladigan asosiy amallar funksiyalar ko‘rinishida tashkil qilinadi: to‘ldirish, chiqarish, hisoblash, funksiyadan yangi massiv qaytarish, massivni kattalashtirish va qisqartirish. Bobning markaziy tushunchasi — **egalik**: dinamik blokni kim bo‘shatishi kerakligi.

Bob yakunida talaba dinamik massivni funksiyalarga to‘g‘ri uzata olishi, funksiyadan dinamik massiv qaytarganda egalik kimga o‘tishini aniq ayta olishi, “yangi blok ajratish, nusxalash, eskisini bo‘shatish” algoritmi bilan massiv o‘lchamini o‘zgartira olishi hamda sig‘imni ikki barobar oshirish nega samarali ekanini tushuntira olishi kerak.

### 5.1. Dinamik massivni funksiyalarga uzatish

Dinamik massiv ham oddiy massiv kabi funksiyaga ko‘rsatkich va o‘lcham ko‘rinishida uzatiladi. Funksiya uchun massiv stekdami yoki uyumdami — farqi yo‘q, u faqat manzil bilan ishlaydi.

**1-misol. To‘ldirish, chiqarish va o‘rtacha qiymat**

```cpp
#include <iostream>
using namespace std;

void toldir(int* a, int n) {
    for (int i = 0; i < n; i++)
        a[i] = (i + 1) * (i + 1);      // kvadratlar
}

void chiqar(const int* a, int n) {
    for (int i = 0; i < n; i++)
        cout << a[i] << " ";
    cout << endl;
}

double ortacha(const int* a, int n) {
    if (n == 0) return 0;
    long long s = 0;
    for (int i = 0; i < n; i++)
        s += a[i];
    return (double)s / n;
}

int main() {
    int n = 7;
    int* a = new int[n];

    toldir(a, n);
    chiqar(a, n);
    cout << "O'rtacha: " << ortacha(a, n) << endl;

    delete[] a;
    return 0;
}
```

Natija:

```text
1 4 9 16 25 36 49 
O'rtacha: 20
```

**Tahlil:** uchta funksiya bitta blok ustida ishladi. `toldir` massivni o‘zgartiradi, shuning uchun uning parametri `int*`. `chiqar` va `ortacha` faqat o‘qiydi, shuning uchun `const int*`. Yig‘indi `long long` da hisoblandi: katta massivlarda `int` to‘lib qolishi mumkin. Funksiyalarning hech biri `delete[]` chaqirmadi: blokni `main` yaratdi, demak u bo‘shatadi.

### 5.2. Funksiyadan dinamik massiv qaytarish va egalik

Stekdagi lokal massivni funksiyadan qaytarib bo‘lmaydi (3-bob). Uyumdagi blok esa funksiya tugaganidan keyin ham yashaydi, shuning uchun uning manzilini qaytarish to‘g‘ri. Ammo bunda savol tug‘iladi: bu blokni kim bo‘shatadi?

Bu savolga javob **egalik** (ownership) tushunchasi bilan beriladi. Blokning **egasi** — uni oxir-oqibat `delete[]` qilishi shart bo‘lgan kod qismi. Har bir dinamik blokning aniq bitta egasi bo‘lishi kerak. Funksiya yangi blok yaratib qaytarsa, egalik chaqiruvchiga o‘tadi va bu funksiya izohida aniq yozib qo‘yiladi.

**2-misol. Juft sonlardan yangi massiv yasash**

```cpp
#include <iostream>
using namespace std;

// Funksiya yangi massiv yaratadi va manzilini qaytaradi.
// Egalik chaqiruvchiga o'tadi: u delete[] qilishi SHART.
int* juftlarni_ajrat(const int* a, int n, int& m) {
    m = 0;
    for (int i = 0; i < n; i++)
        if (a[i] % 2 == 0) m++;

    int* natija = new int[m];
    int k = 0;
    for (int i = 0; i < n; i++)
        if (a[i] % 2 == 0)
            natija[k++] = a[i];
    return natija;
}

int main() {
    int a[10] = {5, 8, 13, 2, 7, 10, 4, 1, 6, 9};
    int m;
    int* juft = juftlarni_ajrat(a, 10, m);

    cout << "Juft sonlar (" << m << " ta): ";
    for (int i = 0; i < m; i++)
        cout << juft[i] << " ";
    cout << endl;

    delete[] juft;     // egalik bizda edi, demak bo'shatish ham bizning vazifa
    return 0;
}
```

Natija:

```text
Juft sonlar (5 ta): 8 2 10 4 6
```

**Tahlil:** funksiya ikki marta o‘tdi. Birinchi o‘tishda juft sonlar sanaldi, shunda aniq kerakli hajmdagi massiv ajratish mumkin bo‘ldi. Ikkinchi o‘tishda massiv to‘ldirildi. Natija ikki yo‘l bilan qaytdi: manzil — qaytariladigan qiymat orqali, o‘lcham — `int& m` havola parametri orqali. `main` egalikni qabul qildi va ish oxirida `delete[] juft;` ni chaqirdi.

**Muhim:** funksiya yangi blok qaytarsa, buni uning nomi yoki izohida ko‘rsating. Chaqiruvchi natijani e’tiborsiz qoldirsa (masalan, `juftlarni_ajrat(a, 10, m);` deb, natijani saqlamasdan chaqirsa), blok darhol egasiz qoladi va xotira sizadi.

### 5.3. Massivni kattalashtirish: yangi blok, nusxalash, bo‘shatish

Uyumdan ajratilgan blokni “joyida” kattalashtirib bo‘lmaydi: uning ortidagi xotira boshqa blok tomonidan band bo‘lishi mumkin (4.5-bo‘limdagi manzillarni eslang). Shuning uchun massiv o‘lchamini o‘zgartirish to‘rt qadamda bajariladi:

1. Yangi, kattaroq blok ajratish.
2. Eski elementlarni yangi blokka nusxalash.
3. Eski blokni bo‘shatish.
4. Ko‘rsatkichni yangi blokka yo‘naltirish.

Qadamlar tartibi muhim. Agar avval eski blok bo‘shatilsa, nusxalash uchun ma’lumot qolmaydi. Agar 3-qadam unutilsa, eski blok sizib chiqadi.

Bunda ikki xil hajmni farqlash kerak:

- **soni** (size) — massivda hozir nechta element bor;
- **sig‘im** (capacity) — ajratilgan blokka nechta element sig‘adi.

Element qo‘shilganda avval `soni < sig‘im` tekshiriladi. Joy bo‘lsa, element shunchaki yoziladi. Joy tugagan bo‘lsa, massiv kattalashtiriladi.

**3-misol. O‘z-o‘zidan kattalashadigan massiv**

```cpp
#include <iostream>
using namespace std;

// Massiv sig'imini ikki barobar oshiradi
void kattalashtir(int*& a, int& sigim, int soni) {
    int yangi_sigim = sigim * 2;
    int* yangi = new int[yangi_sigim];      // 1) yangi blok
    for (int i = 0; i < soni; i++)          // 2) eski qiymatlarni ko'chirish
        yangi[i] = a[i];
    delete[] a;                             // 3) eski blokni bo'shatish
    a = yangi;                              // 4) ko'rsatkichni yangilash
    sigim = yangi_sigim;
}

int main() {
    int sigim = 2;
    int soni = 0;
    int* a = new int[sigim];

    int x;
    cout << "Sonlarni kiriting (0 - tugatish):" << endl;
    while (cin >> x && x != 0) {
        if (soni == sigim) {
            kattalashtir(a, sigim, soni);
            cout << "  [sig'im " << sigim << " ga oshirildi]" << endl;
        }
        a[soni++] = x;
    }

    cout << "Kiritilgan " << soni << " ta son: ";
    for (int i = 0; i < soni; i++)
        cout << a[i] << " ";
    cout << endl;

    delete[] a;
    return 0;
}
```

Natija (foydalanuvchi `5 3 8 1 9 4 0` kiritdi):

```text
Sonlarni kiriting (0 - tugatish):
5 3 8 1 9 4 0
  [sig'im 4 ga oshirildi]
  [sig'im 8 ga oshirildi]
Kiritilgan 6 ta son: 5 3 8 1 9 4
```

**Tahlil:** massiv 2 elementlik sig‘im bilan boshlandi. Uchinchi son kelganda joy tugadi va sig‘im 4 ga oshirildi. Beshinchi son kelganda sig‘im yana 8 ga oshirildi. Foydalanuvchi qancha son kiritishini dastur oldindan bilmadi, lekin hammasini sig‘dira oldi.

`kattalashtir` funksiyasining parametri `int*& a` — **ko‘rsatkichga havola**. Funksiya ko‘rsatkichning o‘zini o‘zgartirishi (yangi blokka yo‘naltirishi) kerak. Agar parametr oddiy `int* a` bo‘lganda, funksiya ko‘rsatkichning nusxasini o‘zgartirgan bo‘lardi. `main` dagi `a` esa allaqachon bo‘shatilgan eski blokni ko‘rsatib qolardi.

**Nega sig‘im ikki barobar oshiriladi?**

Har safar faqat bitta joy qo‘shsak, `n` ta element qo‘shish uchun `1 + 2 + 3 + ... + n ≈ n²/2` ta nusxalash kerak bo‘ladi. 100 000 element uchun bu 5 milliard amal. Sig‘imni ikki barobar oshirganda esa nusxalashlar soni `1 + 2 + 4 + ... + n < 2n` bo‘ladi, ya’ni 100 000 element uchun 200 000 dan kam. O‘rtacha olganda har bir element qo‘shish o‘zgarmas vaqt oladi. Bu yondashuv 12-mavzuda o‘rganiladigan `vector` ning ichki ishlash tamoyili: uning `size()` va `capacity()` metodlari aynan shu ikki hajmni beradi.

### 5.4. Massivni qisqartirish: elementni o‘chirish

Element o‘chirishning ikki usuli bor. Birinchi usulda keyingi elementlar bir pog‘ona chapga suriladi va `soni` bittaga kamaytiriladi, sig‘im esa o‘zgarmaydi. Bu tez usul. Ikkinchi usulda kichikroq yangi blok ajratiladi. Bu usul xotirani tejaydi, lekin har safar nusxalash talab qiladi. Quyidagi misolda ikkinchi usul ko‘rsatilgan, chunki u kattalashtirish algoritmini takrorlaydi.

**4-misol. Berilgan o‘rindagi elementni o‘chirish**

```cpp
#include <iostream>
using namespace std;

// pos o'rnidagi elementni o'chiradi: massiv bir elementga qisqaradi
void ochir(int*& a, int& n, int pos) {
    int* yangi = new int[n - 1];
    for (int i = 0, k = 0; i < n; i++)
        if (i != pos)
            yangi[k++] = a[i];
    delete[] a;
    a = yangi;
    n--;
}

void chiqar(const int* a, int n) {
    for (int i = 0; i < n; i++) cout << a[i] << " ";
    cout << "(n = " << n << ")" << endl;
}

int main() {
    int n = 6;
    int* a = new int[n]{11, 22, 33, 44, 55, 66};
    chiqar(a, n);
    ochir(a, n, 2);   // 33 o'chadi
    chiqar(a, n);
    ochir(a, n, 0);   // 11 o'chadi
    chiqar(a, n);
    delete[] a;
    return 0;
}
```

Natija:

```text
11 22 33 44 55 66 (n = 6)
11 22 44 55 66 (n = 5)
22 44 55 66 (n = 4)
```

**Tahlil:** `ochir` funksiyasi o‘chirilayotgan o‘rindan tashqari barcha elementlarni yangi blokka ko‘chirdi. Bunda ikki indeks ishlatildi: `i` eski massiv bo‘ylab, `k` yangi massiv bo‘ylab yuradi. Keyin eski blok bo‘shatildi. Ko‘rsatkich ham, o‘lcham ham havola orqali o‘zgartirildi.

**Diqqat: keng tarqalgan xatolar**

- Massivni o‘zgartiradigan funksiyada `int*&` o‘rniga `int*` ishlatish. Funksiya tugagach chaqiruvchidagi ko‘rsatkich eski, bo‘shatilgan blokni ko‘rsatib qoladi.
- Kattalashtirishda eski blokni bo‘shatishni unutish. Har bir kattalashtirish xotira sizishiga olib keladi.
- Nusxalashdan oldin eski blokni bo‘shatish. Ma’lumot yo‘qoladi.
- Sig‘im va elementlar sonini aralashtirish. Chiqarish va hisoblash `sig‘im` gacha emas, `soni` gacha bajariladi.
- Funksiya qaytargan dinamik massivni saqlamaslik yoki bo‘shatmaslik.
- Ikkita joyda bir blokning egasi bor deb hisoblash. Ikkalasi ham `delete[]` chaqirsa, blok ikki marta bo‘shatiladi.

### Bob bo‘yicha xulosa

Dinamik massiv funksiyaga oddiy massiv kabi ko‘rsatkich va o‘lcham bilan uzatiladi. O‘qiydigan funksiyalar `const int*` oladi. Funksiya yangi blok yaratib qaytarsa, egalik chaqiruvchiga o‘tadi va u blokni bo‘shatishi shart. Har bir blokning aniq bitta egasi bo‘lishi kerak. Massiv o‘lchamini o‘zgartirish uchun yangi blok ajratiladi, elementlar nusxalanadi, eski blok bo‘shatiladi va ko‘rsatkich yangilanadi. Ko‘rsatkichning o‘zini o‘zgartiradigan funksiya `int*&` parametrini oladi. Elementlar soni va sig‘im alohida saqlanadi, sig‘imni ikki barobar oshirish esa element qo‘shishni o‘rtacha o‘zgarmas vaqtli amalga aylantiradi. Bu `vector` ning ichki ishlash asosidir.

### Nazorat savollari

1. Nega dinamik massiv bilan ishlaydigan funksiyaga o‘lcham alohida uzatiladi?
2. Dinamik blokning “egasi” deganda nima tushuniladi? Funksiya yangi massiv qaytarganda egalik kimga o‘tadi?
3. Uyumdagi blokni joyida kattalashtirib bo‘lmasligining sababi nima?
4. Massivni kattalashtirishning to‘rt qadamini tartib bilan ayting. Qadamlar tartibi buzilsa nima bo‘ladi?
5. `void f(int* a)` va `void f(int*& a)` parametrlari o‘rtasidagi farqni tushuntiring. Qaysi holatda ikkinchisi zarur?
6. Elementlar soni va sig‘im nima? Nega sig‘imni bittaga emas, ikki barobar oshirish samaraliroq?

### Amaliy topshiriqlar

**1-topshiriq.** `int* teskari_nusxa(const int* a, int n)` funksiyasini yozing. U yangi dinamik massiv yaratsin va unga `a` elementlarini teskari tartibda yozib qaytarsin. `main` da natijani chiqaring va bo‘shating.

**2-topshiriq.** `int* birlashtir(const int* a, int n, const int* b, int m)` funksiyasini yozing. U `n + m` elementli yangi massivga avval `a`, keyin `b` elementlarini ko‘chirsin.

**3-topshiriq.** 3-misolga sig‘im o‘zgargan har safar eski va yangi blok manzillarini chiqarishni qo‘shing. Manzillar o‘zgarishini kuzating va nega ko‘rsatkich har safar yangilanishi kerakligini tushuntiring.

**4-topshiriq.** `void qosh(int*& a, int& n, int pos, int x)` funksiyasini yozing. U `pos` o‘rniga `x` ni qo‘shsin, keyingi elementlar o‘ngga surilsin va massiv bitta elementga kattalashsin. Boshiga, o‘rtasiga va oxiriga qo‘shishni sinab ko‘ring.

**5-topshiriq.** 4-misoldagi `ochir` funksiyasini birinchi usulda qayta yozing: yangi blok ajratmasdan, elementlarni chapga surib, faqat `n` ni kamaytiring. Ikki usulning afzallik va kamchiliklarini izohda yozing.

**6-topshiriq.** Kattalashtirish strategiyalarini taqqoslang: sig‘im har safar 1 ga oshirilganda va 2 barobar oshirilganda 100 000 ta element qo‘shish uchun jami nechta element nusxalanganini hisoblaydigan dastur yozing. Natijalarni chiqaring.

## 6-bob. Xotira sizib chiqishi va uning oqibatlari

### Bobning maqsadi

Ushbu bobda dinamik xotira bilan bog‘liq eng ko‘p uchraydigan xatolar o‘rganiladi: xotira sizishi, osilib qolgan ko‘rsatkich, ikki marta bo‘shatish va `delete` / `delete[]` ni adashtirish. Har bir xato real dasturda ishga tushirilib, uning oqibati va AddressSanitizer hisoboti ko‘rsatiladi.

Bob yakunida talaba xotira sizishi nima ekanini va u dasturga qanday ta’sir qilishini tushuntira olishi, dinamik xotira xatolarining to‘rt turini farqlay olishi, AddressSanitizer hisobotini o‘qib xato joyini topa olishi hamda dinamik xotira bilan xavfsiz ishlash qoidalariga amal qila olishi kerak.

### 6.1. Xotira sizishi nima?

**Xotira sizishi** (memory leak) — uyumdan ajratilgan blokning manzili yo‘qotilib, u hech qachon bo‘shatilmasligi. Blok band bo‘lib turaveradi, lekin dastur unga murojaat ham qila olmaydi, uni qaytara ham olmaydi.

Sizish odatda uch holatda yuz beradi:

1. `delete` shunchaki unutilgan.
2. Ko‘rsatkichga yangi qiymat berilgan va eski manzil yo‘qolgan: `p = new int[10]; p = new int[20];`. Birinchi blok sizdi.
3. Funksiya `delete` ga yetmasdan tugagan, masalan, o‘rtadagi `return` tufayli.

**1-misol. Funksiyada unutilgan** **`delete[]`**

```cpp
#include <iostream>
using namespace std;

void hisobot_tayyorla() {
    int* bufer = new int[1000];    // 4000 bayt
    bufer[0] = 1;
    // ... ish bajariladi ...
    // delete[] bufer;  <- unutildi!
}

int main() {
    for (int i = 0; i < 3; i++)
        hisobot_tayyorla();
    cout << "Dastur tugadi" << endl;
    return 0;
}
```

Oddiy kompilyatsiyada dastur hech qanday xato bermaydi:

```text
Dastur tugadi
```

Endi dasturni AddressSanitizer bilan kompilyatsiya qilamiz:

```text
g++ -g -fsanitize=address e23.cpp -o e23
```

Natija:

```text
Dastur tugadi

=================================================================
==510==ERROR: LeakSanitizer: detected memory leaks

Direct leak of 12000 byte(s) in 3 object(s) allocated from:
    #0 0x7facffefe6c8 in operator new[](unsigned long)
    #1 0x5603962b423e in hisobot_tayyorla() e23.cpp:5
    #2 0x5603962b42a0 in main e23.cpp:13

SUMMARY: AddressSanitizer: 12000 byte(s) leaked in 3 allocation(s).
```

**Tahlil:** hisobot uch narsani aytdi. Qancha xotira sizdi: 3 ta blok, jami 12 000 bayt (3 · 4000). Blok qayerda ajratilgan: `e23.cpp` ning 5-qatorida, `hisobot_tayyorla` funksiyasida. Bu funksiya qayerdan chaqirilgan: 13-qatordan. Bu ma’lumot yetarli: 5-qatorda ajratilgan blok uchun mos `delete[]` yo‘q. Hisobotdagi `#0`, `#1`, `#2` qatorlari **chaqiruvlar steki**: eng ichki funksiyadan tashqi funksiyaga qarab tartiblangan.

**Eslatma:** AddressSanitizer GCC va Clang kompilyatorlarida Linux va macOS da ishlaydi. Visual Studio 2019 va undan yangi versiyalarida ham bor (`/fsanitize=address`). U dasturni 2–3 barobar sekinlashtiradi, shuning uchun faqat sinov va xato qidirish paytida yoqiladi.

### 6.2. Sizishning oqibatlari

Dastur tugaganda operatsion tizim uning barcha xotirasini, jumladan sizgan bloklarni ham qaytarib oladi. Shuning uchun bir marta ishlab tugaydigan kichik dasturda sizish sezilmaydi. Muammo uzoq ishlaydigan dasturlarda yuz beradi: serverlar, o‘yinlar, brauzerlar, operatsion tizim xizmatlari. Ular kunlab, oylab to‘xtamay ishlaydi va har bir sizish xotirada to‘planib boradi.

**2-misol. Sizish xotirani qanday “yeydi”**

Quyidagi dastur Linuxdagi `/proc/self/status` faylidan jarayon egallagan haqiqiy fizik xotirani (RSS) o‘qiydi. Fayllar bilan ishlash 14-mavzuda o‘rganiladi, hozircha `rss_kb` funksiyasining ichki ishiga e’tibor bermasangiz ham bo‘ladi.

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

// Linuxda jarayon egallagan haqiqiy xotira (RSS) ni o'qiydi
long rss_kb() {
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
    cout << "Boshida:       " << rss_kb() << " KB" << endl;
    for (int qadam = 1; qadam <= 5; qadam++) {
        for (int i = 0; i < 1000; i++) {
            int* p = new int[1000];       // 4000 bayt
            for (int j = 0; j < 1000; j++) p[j] = j;
            // delete[] p;  <- unutildi
        }
        cout << qadam << "000 ta sizishdan keyin: " << rss_kb() << " KB" << endl;
    }
    return 0;
}
```

Natija (namunaviy, Linux):

```text
Boshida:       3368 KB
1000 ta sizishdan keyin: 7352 KB
2000 ta sizishdan keyin: 11276 KB
3000 ta sizishdan keyin: 15196 KB
4000 ta sizishdan keyin: 19120 KB
5000 ta sizishdan keyin: 23040 KB
```

**Tahlil:** har 1000 ta sizish taxminan 3 900 KB, ya’ni ~4 MB qo‘shdi. Bu 1000 · 4000 baytga, ya’ni sizgan ma’lumotning o‘ziga mos keladi. Xotira chiziqli o‘sib boryapti va hech qachon kamaymaydi. Endi tasavvur qiling: shu funksiya serverda har bir so‘rovda chaqiriladi va server sekundiga 1000 ta so‘rovga javob beradi. Har sekundda 4 MB, har soatda 14 GB. Bir necha soatdan keyin quyidagi oqibatlar yuz beradi:

1. Operativ xotira tugaydi va operatsion tizim sahifalarni diskka (swap) chiqara boshlaydi. Disk RAM dan minglab marta sekin, shuning uchun butun kompyuter “qotib” qoladi.
2. Swap ham tugaganda Linux yadrosidagi **OOM killer** (Out Of Memory — “xotira tugadi” qotili) eng ko‘p xotira egallagan jarayonni majburan to‘xtatadi.
3. Server to‘xtaydi va foydalanuvchilar xizmatdan foydalana olmaydi.

**Muhim:** sizish kompilyatsiya xatosi ham, ish vaqti xatosi ham bermaydi. Dastur to‘g‘ri natija chiqaraveradi. Shuning uchun sizishlar ko‘pincha dastur uzoq vaqt ishlagandan keyin, ba’zan haftalar o‘tib aniqlanadi.

### 6.3. Osilib qolgan ko‘rsatkich

**Osilib qolgan ko‘rsatkich** (dangling pointer) — allaqachon bo‘shatilgan blokni ko‘rsatib turgan ko‘rsatkich. 10-mavzuda bu tushuncha stek uchun ko‘rilgan edi (lokal o‘zgaruvchi manzili). Uyumda bu xato yanada xavfli, chunki bo‘shatilgan blok tezda boshqa `new` ga berilishi mumkin. Shunda eski ko‘rsatkich orqali yozish butunlay boshqa ma’lumotni buzadi.

Bu xato ko‘pincha bir blokni ikki ko‘rsatkich ko‘rsatganda yuz beradi: biri orqali blok bo‘shatiladi, ikkinchisi esa eski manzilni saqlab qoladi.

**3-misol. Bo‘shatilgan blokdan o‘qish**

```cpp
#include <iostream>
using namespace std;

int main() {
    int* p = new int[3]{1, 2, 3};
    int* q = p;          // ikkalasi bitta blokni ko'rsatadi

    delete[] p;          // blok bo'shatildi
    cout << q[0] << endl;   // xato: osilib qolgan ko'rsatkich
    return 0;
}
```

AddressSanitizer bilan natija (qisqartirilgan):

```text
==524==ERROR: AddressSanitizer: heap-use-after-free on address 0x502000000010
READ of size 4 at 0x502000000010 thread T0
    #0 0x55c59ab2239c in main e25.cpp:9

0x502000000010 is located 0 bytes inside of 12-byte region
freed by thread T0 here:
    #0 0x7fd0f26ff1f8 in operator delete[](void*)
    #1 0x55c59ab22365 in main e25.cpp:8

previously allocated by thread T0 here:
    #0 0x7fd0f26fe6c8 in operator new[](unsigned long)
    #1 0x55c59ab2227e in main e25.cpp:5
```

**Tahlil:** `heap-use-after-free` — “uyumdagi blokdan bo‘shatilgandan keyin foydalanish”. Hisobot xatoning butun tarixini beradi: blok 5-qatorda ajratilgan, 8-qatorda bo‘shatilgan, 9-qatorda esa unga murojaat qilingan. Blok 12 baytlik (3 ta `int`) va biz uning boshidan (0 bayt ichkarida) 4 bayt o‘qishga uringanmiz.

**Apparat darajasida:** nega AddressSanitizersiz bu dastur odatda xato bermaydi? `delete[]` blokni operatsion tizimga emas, allokatorga qaytaradi. Virtual xotira sahifasi dasturga tegishli bo‘lib qolaveradi va MMU murojaatni to‘xtatmaydi. Allokator esa bo‘shatilgan blokning birinchi baytlariga o‘zining xizmat ma’lumotini (keyingi bo‘sh blok manzilini) yozadi. Shuning uchun `q[0]` ko‘pincha 1 ni emas, tushunarsiz sonni chiqaradi. AddressSanitizer esa har bir baytning holatini alohida “soya xotira”da kuzatib boradi va bo‘shatilgan baytga har qanday murojaatni darhol ushlaydi.

### 6.4. Ikki marta bo‘shatish va `delete` / `delete[]` ni adashtirish

**Ikki marta bo‘shatish** (double free) — bir blok uchun `delete` ni ikki marta chaqirish. Allokator bitta blokni bo‘sh bloklar ro‘yxatiga ikki marta qo‘shadi. Natijada keyingi ikkita `new` bir xil manzilni qaytarishi mumkin: ikki xil ma’lumot bitta joyga yozila boshlaydi.

**4-misol. Ikki marta** **`delete`**

```cpp
#include <iostream>
using namespace std;

int main() {
    int* p = new int(5);
    delete p;
    delete p;            // xato: ikki marta bo'shatish
    return 0;
}
```

Oddiy kompilyatsiyada (Linux, glibc) natija:

```text
free(): double free detected in tcache 2
Aborted
```

AddressSanitizer bilan:

```text
==538==ERROR: AddressSanitizer: attempting double-free on 0x502000000010 in thread T0:
    #0 0x7f1db1cff5e8 in operator delete(void*, unsigned long)
    #1 0x55af51cda28b in main e26.cpp:7
```

**Tahlil:** bu safar glibc allokatorining o‘zi xatoni sezdi, chunki zamonaviy glibc oddiy ikki marta bo‘shatishni tekshiradi. U dasturni majburan to‘xtatdi (`Aborted`). Ammo bu tekshiruv faqat eng sodda holatlarni ushlaydi: agar ikki `delete` orasida boshqa bloklar ajratilib bo‘shatilsa, allokator xatoni sezmasligi mumkin.

**5-misol.** **`new[]`** **dan keyin** **`delete`**

```cpp
#include <iostream>
using namespace std;

int main() {
    int* a = new int[10];
    delete a;            // xato: new[] ga delete[] kerak edi
    return 0;
}
```

Kompilyator ogohlantiradi:

```text
warning: 'void operator delete(void*, std::size_t)' called on pointer returned
from a mismatched allocation function [-Wmismatched-new-delete]
```

Oddiy ishga tushirishda dastur jim tugaydi. AddressSanitizer esa xatoni ushlaydi:

```text
==552==ERROR: AddressSanitizer: alloc-dealloc-mismatch (operator new [] vs operator delete) on 0x504000000010
    #0 0x7f3e554ff5e8 in operator delete(void*, unsigned long)
    #1 0x565543b51218 in main e27.cpp:6
```

**Tahlil:** `int` massivi uchun bu xato amalda ko‘pincha jim o‘tadi. Buni “demak, xavfsiz” deb tushunmang. Keyingi kurslarda o‘rganiladigan sinf obyektlari massivida `new[]` har bir element uchun maxsus funksiya (konstruktor) chaqiradi va elementlar sonini blok oldida saqlaydi. `delete` esa faqat bitta element uchun ishlaydi va noto‘g‘ri manzilni allokatorga beradi. Bu holatda dastur buziladi. Standart nuqtai nazaridan har ikki holat ham aniqlanmagan xatti-harakat.

Dinamik xotira xatolarining umumiy jadvali:

| Xato                      | Nima bo‘ladi                          | Odatiy belgisi                                | AddressSanitizer xabari  |
| ------------------------- | ------------------------------------- | --------------------------------------------- | ------------------------ |
| Xotira sizishi            | blok hech qachon bo‘shatilmaydi       | xotira asta-sekin o‘sadi                      | `detected memory leaks`  |
| Osilib qolgan ko‘rsatkich | bo‘shatilgan blokdan foydalaniladi    | tasodifiy qiymatlar, boshqa ma’lumot buziladi | `heap-use-after-free`    |
| Ikki marta bo‘shatish     | blok ikki marta qaytariladi           | `Aborted` yoki keyinroq tushunarsiz xatolar   | `attempting double-free` |
| Juftlikni adashtirish     | `new[]` / `delete` aralashtirilgan    | ko‘pincha jim, ba’zan buzilish                | `alloc-dealloc-mismatch` |
| Blokdan chiqish           | blok chegarasidan tashqariga yoziladi | allokator keyinroq to‘xtaydi                  | `heap-buffer-overflow`   |

### 6.5. Xavfsiz ishlash qoidalari

Bu xatolarning barchasidan bir nechta oddiy qoida bilan saqlanish mumkin.

**6-misol.** **`delete`** **dan keyin** **`nullptr`**

```cpp
#include <iostream>
using namespace std;

int main() {
    int* p = new int[3]{1, 2, 3};
    delete[] p;
    p = nullptr;         // ko'rsatkichni "zararsizlantiramiz"

    delete[] p;          // nullptr ni o'chirish xavfsiz, hech narsa qilmaydi
    if (p != nullptr)
        cout << p[0] << endl;
    else
        cout << "p bo'sh, foydalanilmaydi" << endl;
    return 0;
}
```

Natija:

```text
p bo'sh, foydalanilmaydi
```

**Tahlil:** `delete[]` dan keyin `p = nullptr;` yozildi. Endi ikkinchi `delete[] p;` zararsiz: standart bo‘yicha `nullptr` ni o‘chirish hech narsa qilmaydi. Foydalanishdan oldin `p != nullptr` tekshiruvi esa osilib qolgan murojaatning oldini oldi. Bu usul bitta ko‘rsatkichni himoya qiladi. Agar blokni ikkinchi ko‘rsatkich ham ko‘rsatsa (3-misoldagi `q` kabi), u baribir osilib qoladi.

**Dinamik xotira bilan ishlashning asosiy qoidalari**

1. Har bir `new` uchun aniq bitta `delete`, har bir `new[]` uchun aniq bitta `delete[]` bo‘lsin.
2. `new` yozgan zahotingiz mos `delete` qayerda bo‘lishini aniqlang va uni darhol yozib qo‘ying.
3. Har bir blokning aniq bitta egasi bo‘lsin. Qolgan ko‘rsatkichlar faqat “foydalanuvchi” hisoblanadi va `delete` chaqirmaydi.
4. `delete` dan keyin ko‘rsatkichga `nullptr` bering.
5. Ko‘rsatkichga yangi blok berishdan oldin eskisini bo‘shating.
6. Funksiyada bir nechta `return` bo‘lsa, har biridan oldin xotira bo‘shatilganini tekshiring.
7. Sinov paytida dasturni `-fsanitize=address` bilan kompilyatsiya qiling.

**Eslatma:** zamonaviy C++ da bu qoidalarning ko‘pini kompilyator va kutubxona o‘zi bajaradi. 12-mavzuda o‘rganiladigan `vector` o‘z xotirasini avtomatik bo‘shatadi. Keyingi kurslarda o‘rganiladigan aqlli ko‘rsatkichlar (`unique_ptr`, `shared_ptr`) ham shu maqsadga xizmat qiladi. Ammo ular qanday ishlashini tushunish uchun avval `new` va `delete` ni qo‘lda boshqarib ko‘rish kerak.

**Diqqat: keng tarqalgan xatolar**

- Dastur to‘g‘ri natija berayapti, demak xotira bilan ham hammasi joyida deb o‘ylash. Sizish va osilib qolgan ko‘rsatkich ko‘pincha jim turadi.
- Bir blokni ko‘rsatayotgan ikkita ko‘rsatkichning ikkalasi uchun ham `delete` chaqirish.
- `delete p;` dan keyin `p` ni yana ishlatish.
- Ko‘rsatkichni qayta ishlatishdan oldin eski blokni bo‘shatmaslik: `p = new int[20];`.
- AddressSanitizer xabarini o‘qimasdan yopib yuborish. Xabardagi birinchi `#` qatorlar xato joyini aniq ko‘rsatadi.

### Bob bo‘yicha xulosa

Xotira sizishi — manzili yo‘qotilgan va hech qachon bo‘shatilmaydigan blok. U xato bermaydi, lekin uzoq ishlaydigan dasturlarda xotirani asta-sekin tugatib, butun tizimni sekinlashtiradi va oxir-oqibat dasturning majburan to‘xtatilishiga olib keladi. Osilib qolgan ko‘rsatkich, ikki marta bo‘shatish va `delete` / `delete[]` ni adashtirish aniqlanmagan xatti-harakat bo‘lib, ular ko‘pincha xato joyidan uzoqda, kutilmagan paytda namoyon bo‘ladi. AddressSanitizer bu xatolarni aniq qator raqami bilan ko‘rsatadi. Xavfsiz ishlash uchun har bir `new` ga bitta mos `delete`, har bir blokka bitta ega, `delete` dan keyin `nullptr` qoidalariga amal qilinadi.

### Nazorat savollari

1. Xotira sizishi nima? U yuz beradigan uchta odatiy holatni ayting.
2. Nega xotira sizishi kichik o‘quv dasturlarida sezilmaydi, serverlarda esa jiddiy muammo?
3. Osilib qolgan ko‘rsatkich qanday paydo bo‘ladi? Nega u odatda darhol xato bermaydi?
4. Ikki marta bo‘shatish allokator ichida qanday muammoga olib keladi?
5. AddressSanitizer hisobotidagi `heap-use-after-free`, `freed by thread T0 here` va `previously allocated by thread T0 here` qismlari nimani bildiradi?
6. `delete` dan keyin ko‘rsatkichga `nullptr` berish qaysi xatolardan himoya qiladi va qaysilaridan himoya qilmaydi?

### Amaliy topshiriqlar

**1-topshiriq.** 1-misoldagi dasturni tuzating va AddressSanitizer bilan qayta ishga tushirib, sizish yo‘qolganini ko‘rsating.

**2-topshiriq.** Quyidagi kodda nechta blok sizadi? Avval qo‘lda hisoblang, keyin AddressSanitizer bilan tekshiring va tuzating:

```cpp
int main() {
    int* p = new int[10];
    p = new int[20];
    for (int i = 0; i < 3; i++) {
        int* q = new int[5];
        if (i == 1) continue;
        delete[] q;
    }
    delete[] p;
}
```

**3-topshiriq.** 2-misoldagi dasturga `delete[] p;` ni qo‘shing va natijani solishtiring. RSS endi qanday o‘zgaryapti? Natijani tushuntiring.

**4-topshiriq.** Bir blokni `a` va `b` ko‘rsatkichlari ko‘rsatadigan dastur yozing. `a` orqali blokni bo‘shatib, `a = nullptr;` qiling. `b` ning holati qanday? `b` orqali yozishga urinib, AddressSanitizer xabarini yozib oling.

**5-topshiriq.** 5-bobdagi 3-misol (kattalashadigan massiv) dan `delete[] a;` qatorini `kattalashtir` funksiyasidan olib tashlang. 20 ta son kiritib, AddressSanitizer necha bayt sizganini ko‘rsatishini aniqlang va bu sonni qo‘lda hisoblab tekshiring.

**6-topshiriq.** 3-misolni AddressSanitizersiz bir necha marta ishga tushiring. `q[0]` qanday qiymat chiqaryapti? Dasturda `delete[] p;` dan keyin `int* r = new int[3]{100, 200, 300};` qatorini qo‘shing va `q[0]` ni qayta chiqaring. Natijani 4.5-bo‘limdagi allokator ishi bilan bog‘lab tushuntiring.

## 7-bob. Dinamik ikki o‘lchovli massiv

### Bobning maqsadi

Ushbu bobda o‘lchamlari ish vaqtida aniqlanadigan ikki o‘lchovli massiv (matritsa) yaratishning ikki usuli o‘rganiladi: qatorlarga ko‘rsatkichlar massivi va bitta uzluksiz blok. Har ikki usulning xotiradagi ko‘rinishi, afzalliklari va kamchiliklari, shuningdek, ular protsessor keshi bilan qanday ishlashi ko‘riladi.

Bob yakunida talaba `int**` orqali dinamik matritsa yarata olishi va uni to‘g‘ri tartibda bo‘shata olishi, matritsani bitta blokda saqlab `i * ustun + j` formulasi bilan murojaat qila olishi, qatorlari turli uzunlikdagi (notekis) massiv tuza olishi hamda matritsani qator bo‘yicha aylanib chiqish nega tezroq ekanini tushuntira olishi kerak.

### 7.1. Statik ikki o‘lchovli massiv xotirada qanday turadi?

`int m[3][4];` e’lon qilinganda kompilyator 12 ta `int` uchun **bitta uzluksiz blok** ajratadi. Qatorlar xotirada ketma-ket joylashadi: avval 0-qatorning 4 ta elementi, keyin 1-qatorning 4 ta elementi va hokazo. Bu tartib **qatorlar bo‘yicha joylashuv** (row-major order) deyiladi.

```text
 m[0][0] m[0][1] m[0][2] m[0][3] m[1][0] m[1][1] ... m[2][3]
 └────── 0-qator ──────┘ └────── 1-qator ──── ...  ───┘
```

`m[i][j]` elementining manzilini kompilyator quyidagicha hisoblaydi:

$\text{manzil}(m[i][j]) = \text{manzil}(m) + (i \cdot \text{ustun} + j) \cdot \text{sizeof}(T)$

Bu formulani hisoblash uchun kompilyator ustunlar sonini **kompilyatsiya vaqtida** bilishi kerak. Shuning uchun `int m[q][u];` ni o‘zgaruvchi o‘lchamlar bilan yozib bo‘lmaydi va `new int[q][u]` ham ishlamaydi (`u` o‘zgarmas bo‘lmasa). Ish vaqtida aniqlanadigan matritsa uchun quyidagi ikki usuldan biri tanlanadi.

### 7.2. 1-usul: qatorlarga ko‘rsatkichlar massivi (`int**`)

G‘oya: matritsa — qatorlar massivi, har bir qator — alohida dinamik `int` massivi. Demak, bizga qator manzillarini saqlaydigan massiv kerak. Uning har bir elementi `int*`, shuning uchun massivning o‘zi `new int*[qator]` bilan yaratiladi va uning manzili `int**` (ko‘rsatkichga ko‘rsatkich) turida saqlanadi.

```text
   m (int**)
   ┌───────┐       ┌──────┬──────┬──────┬──────┐
   │ m[0] ─┼──────►│  0   │  1   │  2   │  3   │   0-qator (alohida blok)
   ├───────┤       └──────┴──────┴──────┴──────┘
   │ m[1] ─┼──────►┌──────┬──────┬──────┬──────┐
   ├───────┤       │  10  │  11  │  12  │  13  │   1-qator (alohida blok)
   │ m[2] ─┼──┐    └──────┴──────┴──────┴──────┘
   └───────┘  └───►┌──────┬──────┬──────┬──────┐
                   │  20  │  21  │  22  │  23  │   2-qator (alohida blok)
                   └──────┴──────┴──────┴──────┘
```

`m[i][j]` yozuvi bu yerda ikki bosqichda ishlaydi: avval `m[i]` — `i`-qator manzili o‘qiladi, keyin shu manzildan `j`-element olinadi. Yozuv statik massivdagi bilan bir xil, lekin ichki mexanizm boshqacha.

**1-misol.** **`int**`** **bilan 3 × 4 matritsa**

```cpp
#include <iostream>
using namespace std;

int main() {
    int qator = 3, ustun = 4;

    // 1) Qatorlarga ko'rsatkichlar massivi
    int** m = new int*[qator];
    // 2) Har bir qator uchun alohida blok
    for (int i = 0; i < qator; i++)
        m[i] = new int[ustun];

    for (int i = 0; i < qator; i++)
        for (int j = 0; j < ustun; j++)
            m[i][j] = i * 10 + j;

    for (int i = 0; i < qator; i++) {
        for (int j = 0; j < ustun; j++)
            cout << m[i][j] << "\t";
        cout << "  <- qator manzili: " << m[i] << endl;
    }

    // Bo'shatish teskari tartibda: avval qatorlar, keyin ko'rsatkichlar massivi
    for (int i = 0; i < qator; i++)
        delete[] m[i];
    delete[] m;
    return 0;
}
```

Natija (namunaviy):

```text
0	1	2	3	  <- qator manzili: 0x559b60a592d0
10	11	12	13	  <- qator manzili: 0x559b60a592f0
20	21	22	23	  <- qator manzili: 0x559b60a59310
```

**Tahlil:** qator manzillari orasidagi farq 32 bayt (`0x20`): 16 bayt ma’lumot (4 · 4) va 16 bayt allokator xizmat ma’lumoti (4.5-bo‘lim). Ya’ni qatorlar xotirada yonma-yon turgandek ko‘rinsa ham, ular aslida alohida bloklar va ular orasida “begona” baytlar bor. Bu misolda qatorlar bir-biriga yaqin tushdi, chunki ular ketma-ket ajratildi. Katta dasturda ular uyumning turli chekkalarida bo‘lishi mumkin.

**Bo‘shatish tartibi.** Bo‘shatish yaratishga teskari tartibda bajariladi: avval har bir qator, keyin ko‘rsatkichlar massivi. Agar avval `delete[] m;` qilinsa, qatorlar manzillari yo‘qoladi va `qator` ta blok sizib chiqadi. Jami `new` lar soni `qator + 1` ta, demak `delete[]` lar soni ham `qator + 1` ta bo‘lishi kerak.

### 7.3. 2-usul: bitta uzluksiz blok va `i * ustun + j`

G‘oya: kompilyator statik massiv uchun nima qilsa, biz ham shuni qo‘lda qilamiz. `qator · ustun` ta elementli bitta oddiy dinamik massiv ajratamiz va `(i, j)` juftligini `i * ustun + j` indeksiga aylantiramiz.

**2-misol. Bitta blokdagi matritsa**

```cpp
#include <iostream>
using namespace std;

int main() {
    int qator = 3, ustun = 4;
    int* m = new int[qator * ustun];      // bitta uzluksiz blok

    for (int i = 0; i < qator; i++)
        for (int j = 0; j < ustun; j++)
            m[i * ustun + j] = i * 10 + j;   // (i, j) -> i*ustun + j

    for (int i = 0; i < qator; i++) {
        for (int j = 0; j < ustun; j++)
            cout << m[i * ustun + j] << "\t";
        cout << endl;
    }

    cout << "Xotirada ketma-ket: ";
    for (int k = 0; k < qator * ustun; k++)
        cout << m[k] << " ";
    cout << endl;

    delete[] m;                           // bitta delete[] yetarli
    return 0;
}
```

Natija:

```text
0	1	2	3	
10	11	12	13	
20	21	22	23	
Xotirada ketma-ket: 0 1 2 3 10 11 12 13 20 21 22 23
```

**Tahlil:** matritsa ko‘rinishi 1-misoldagi bilan bir xil. Oxirgi qator esa elementlar xotirada qanday turganini ko‘rsatadi: qatorlar bir-biriga yopishgan holda, oralarida hech qanday bo‘sh joy yo‘q. Masalan, `(2, 1)` elementi `2 · 4 + 1 = 9`-o‘rinda turibdi va uning qiymati 21. Bo‘shatish uchun bitta `delete[]` yetarli.

### 7.4. Ikki usulni taqqoslash va kesh

| Xususiyat                  | `int**` (qatorlar massivi)                 | Bitta blok (`i * ustun + j`)          |
| -------------------------- | ------------------------------------------ | ------------------------------------- |
| `new` lar soni             | `qator + 1`                                | 1                                     |
| Murojaat yozuvi            | `m[i][j]` (qulay)                          | `m[i * ustun + j]`                    |
| Xotiradagi joylashuv       | qatorlar alohida, tarqoq                   | to‘liq uzluksiz                       |
| Qo‘shimcha xotira          | qator manzillari + har bir blok sarlavhasi | yo‘q                                  |
| Murojaat narxi             | ikki marta xotiradan o‘qish                | bitta o‘qish                          |
| Qatorlarni almashtirish    | tez: faqat ikki manzil almashtiriladi      | sekin: barcha elementlar ko‘chiriladi |
| Turli uzunlikdagi qatorlar | mumkin                                     | mumkin emas                           |
| Xatolik ehtimoli           | yuqori (bo‘shatish tartibi)                | past                                  |

Amaliy tavsiya: matritsa to‘g‘ri to‘rtburchak bo‘lsa va tezlik muhim bo‘lsa, bitta blok usulini tanlang. Qatorlar turli uzunlikda bo‘lsa yoki qatorlarni tez-tez almashtirish kerak bo‘lsa, `int**` usuli qulayroq.

**Apparat darajasida: qator bo‘yicha va ustun bo‘yicha aylanish**

1.1-bo‘limda protsessor xotirani 64 baytlik kesh liniyalari bilan o‘qishini aytgan edik. Matritsani aylanib chiqish tartibi bu yerda katta ahamiyatga ega.

**3-misol. Aylanish tartibi va tezlik**

```cpp
#include <iostream>
#include <chrono>
using namespace std;
using namespace std::chrono;

int main() {
    const int N = 4000;
    int* m = new int[N * N];
    for (int k = 0; k < N * N; k++) m[k] = 1;

    long long s = 0;
    auto t1 = steady_clock::now();
    for (int i = 0; i < N; i++)          // qator bo'yicha: ketma-ket manzillar
        for (int j = 0; j < N; j++)
            s += m[i * N + j];
    auto t2 = steady_clock::now();
    for (int j = 0; j < N; j++)          // ustun bo'yicha: har safar N*4 bayt sakrash
        for (int i = 0; i < N; i++)
            s += m[i * N + j];
    auto t3 = steady_clock::now();

    cout << "Qator bo'yicha: " << duration_cast<milliseconds>(t2 - t1).count() << " ms" << endl;
    cout << "Ustun bo'yicha: " << duration_cast<milliseconds>(t3 - t2).count() << " ms" << endl;
    cout << "(s = " << s << ")" << endl;
    delete[] m;
    return 0;
}
```

Natija (namunaviy; vaqt kompyuterga qarab farq qiladi):

```text
Qator bo'yicha: 14 ms
Ustun bo'yicha: 125 ms
(s = 32000000)
```

**Tahlil:** ikki sikl aynan bir xil 16 million elementni qo‘shdi, lekin ikkinchisi taxminan 9 barobar sekinroq ishladi. Sabab — keshdan foydalanish:

- **Qator bo‘yicha** aylanganda ketma-ket murojaatlar qo‘shni manzillarga tushadi. Bitta kesh liniyasi o‘qilganda 16 ta element birdaniga keladi va keyingi 15 tasi keshdan olinadi. Bundan tashqari, protsessor ketma-ket murojaatni sezib, keyingi liniyalarni oldindan yuklab qo‘yadi.
- **Ustun bo‘yicha** aylanganda har bir keyingi murojaat `4000 · 4 = 16 000` bayt uzoqda. Har bir murojaat yangi kesh liniyasini talab qiladi, undan esa faqat 4 bayt ishlatiladi. Ustunning oxiriga yetganda dastlabki liniyalar keshdan chiqarib yuborilgan bo‘ladi va keyingi ustun uchun ularni yana RAM dan o‘qishga to‘g‘ri keladi.

Bu misolda biz bitta blok usulini ishlatdik. `int**` usulida qatorlar tarqoq joylashgani uchun qator ichida ham keshdan foydalanish biroz yomonlashadi, ustun bo‘yicha aylanish esa yanada sekinlashadi.

**Muhim:** C++ da ikki o‘lchovli massivni qayta ishlaganda tashqi sikl qatorlar bo‘yicha (`i`), ichki sikl ustunlar bo‘yicha (`j`) bo‘lishi kerak. Bu qoida ham statik, ham dinamik matritsalarga tegishli.

### 7.5. Matritsa bilan funksiyalar: yaratish, bo‘shatish, transponirlash

`int**` usulini qulay ishlatish uchun yaratish va bo‘shatishni alohida funksiyalarga ajratamiz. Shunda bo‘shatish tartibi bir joyda yoziladi va unutilmaydi.

**4-misol. Foydalanuvchi kiritgan matritsani transponirlash**

```cpp
#include <iostream>
using namespace std;

int** yarat(int q, int u) {
    int** m = new int*[q];
    for (int i = 0; i < q; i++)
        m[i] = new int[u]();          // 0 bilan to'ldirilgan
    return m;
}

void ochir(int** m, int q) {
    for (int i = 0; i < q; i++)
        delete[] m[i];
    delete[] m;
}

void chiqar(int** m, int q, int u) {
    for (int i = 0; i < q; i++) {
        for (int j = 0; j < u; j++)
            cout << m[i][j] << "\t";
        cout << endl;
    }
}

int main() {
    int q, u;
    cout << "Qatorlar va ustunlar soni: ";
    cin >> q >> u;

    int** a = yarat(q, u);
    cout << "Matritsa elementlari:" << endl;
    for (int i = 0; i < q; i++)
        for (int j = 0; j < u; j++)
            cin >> a[i][j];

    int** t = yarat(u, q);             // transponirlangan: u x q
    for (int i = 0; i < q; i++)
        for (int j = 0; j < u; j++)
            t[j][i] = a[i][j];

    cout << "Transponirlangan matritsa:" << endl;
    chiqar(t, u, q);

    ochir(a, q);
    ochir(t, u);
    return 0;
}
```

Natija (foydalanuvchi 2 × 3 matritsa kiritdi):

```text
Qatorlar va ustunlar soni: 2 3
Matritsa elementlari:
1 2 3
4 5 6
Transponirlangan matritsa:
1	4	
2	5	
3	6
```

**Tahlil:** `yarat` funksiyasi `int**` qaytaradi va egalik `main` ga o‘tadi. Transponirlangan matritsa o‘lchami teskari: `u × q`, shuning uchun `yarat(u, q)` chaqirildi va `t[j][i] = a[i][j]` yozildi. Eng nozik joy — bo‘shatish: `ochir` ga qatorlar soni to‘g‘ri berilishi kerak. `a` da 2 ta qator, `t` da 3 ta qator bor. Agar `ochir(t, q)` deb yozilsa, `t` ning bitta qatori sizib chiqadi.

### 7.6. Notekis massiv: qatorlari turli uzunlikda

`int**` usulining o‘ziga xos imkoniyati — har bir qator uchun alohida uzunlik tanlash. Bunday massiv **notekis massiv** (jagged array) deyiladi. U uchburchak shakldagi ma’lumotlar uchun qulay va to‘g‘ri to‘rtburchakli matritsaga qaraganda xotirani tejaydi.

**5-misol. Paskal uchburchagi**

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 6;
    int** p = new int*[n];

    for (int i = 0; i < n; i++) {
        p[i] = new int[i + 1];        // i-qatorda i+1 ta element
        p[i][0] = p[i][i] = 1;
        for (int j = 1; j < i; j++)
            p[i][j] = p[i - 1][j - 1] + p[i - 1][j];
    }

    for (int i = 0; i < n; i++) {
        for (int j = 0; j <= i; j++)
            cout << p[i][j] << " ";
        cout << endl;
    }

    for (int i = 0; i < n; i++)
        delete[] p[i];
    delete[] p;
    return 0;
}
```

Natija:

```text
1 
1 1 
1 2 1 
1 3 3 1 
1 4 6 4 1 
1 5 10 10 5 1
```

**Tahlil:** `i`-qatorga aniq `i + 1` ta element ajratildi. 6 qatorli uchburchak 21 ta element egalladi, 6 × 6 kvadrat matritsa esa 36 ta element talab qilgan bo‘lardi. Har bir ichki element yuqoridagi qatorning ikki qo‘shni elementi yig‘indisiga teng: `p[i][j] = p[i - 1][j - 1] + p[i - 1][j]`. Bu formula faqat oldingi qator allaqachon to‘ldirilgani uchun ishlaydi.

**Diqqat: keng tarqalgan xatolar**

- `int** m = new int[q][u];` deb yozish. Bu kompilyatsiya qilinmaydi. Avval `new int*[q]`, keyin har bir qator uchun `new int[u]` kerak.
- Ko‘rsatkichlar massivini qatorlardan oldin bo‘shatish. Qatorlarning manzillari yo‘qoladi.
- Faqat `delete[] m;` yozib, qatorlarni bo‘shatishni unutish. `q` ta blok sizadi.
- Bitta blok usulida `i * ustun + j` o‘rniga `i * qator + j` yozish. Kvadrat bo‘lmagan matritsada elementlar aralashib ketadi.
- Bo‘shatish funksiyasiga noto‘g‘ri qatorlar sonini berish (ayniqsa transponirlangan matritsada).
- Tashqi siklni ustunlar bo‘yicha yozish. Dastur to‘g‘ri ishlaydi, lekin bir necha barobar sekinlashadi.

### Bob bo‘yicha xulosa

Statik ikki o‘lchovli massiv xotirada qatorlar bo‘yicha uzluksiz joylashadi va kompilyator `m[i][j]` manzilini `i · ustun + j` formulasi bilan hisoblaydi. O‘lchamlari ish vaqtida aniqlanadigan matritsa ikki usulda yaratiladi. Birinchi usulda `int**` qator manzillari massivini ko‘rsatadi va har bir qator alohida blok bo‘ladi: yozuv qulay, qatorlar turli uzunlikda bo‘lishi mumkin, ammo `qator + 1` ta `new` va to‘g‘ri tartibdagi bo‘shatish talab qilinadi. Ikkinchi usulda butun matritsa bitta blokda saqlanadi va indeks qo‘lda hisoblanadi: bu tezroq va xavfsizroq. Ikki o‘lchovli massivni qatorlar bo‘yicha aylanib chiqish protsessor keshidan to‘liq foydalanadi va ustunlar bo‘yicha aylanishga qaraganda ko‘p barobar tez ishlaydi.

### Nazorat savollari

1. `int m[3][4];` massivi xotirada qanday tartibda joylashadi? `m[2][1]` elementi blok boshidan nechanchi o‘rinda turadi?
2. Nega `new int[q][u]` yozuvi `u` o‘zgaruvchi bo‘lganda kompilyatsiya qilinmaydi?
3. `int**` usulida matritsa yaratish va bo‘shatish qadamlarini tartib bilan ayting. Nega bo‘shatish teskari tartibda bajariladi?
4. Bitta blok usulida `(i, j)` elementining indeksi qanday hisoblanadi? Bu usulning `int**` ga nisbatan afzalliklarini sanang.
5. Nega matritsani qatorlar bo‘yicha aylanib chiqish ustunlar bo‘yichadan tezroq? Javobni kesh liniyasi tushunchasi bilan tushuntiring.
6. Notekis massiv nima? U qaysi masalalarda foydali?

### Amaliy topshiriqlar

**1-topshiriq.** Foydalanuvchi kiritgan `q × u` o‘lchamli matritsa uchun har bir qator yig‘indisini va har bir ustun yig‘indisini chiqaruvchi dastur yozing. `int**` usulidan foydalaning.

**2-topshiriq.** 1-topshiriqni bitta blok usuli bilan qayta yozing. Matritsani yaratuvchi `int* yarat(int q, int u)` va elementga murojaat qiluvchi `int& el(int* m, int u, int i, int j)` funksiyalarini yozing.

**3-topshiriq.** `int**` matritsada ikki qatorni almashtiruvchi `void qator_almashtir(int** m, int i, int k)` funksiyasini yozing. Funksiya elementlarni ko‘chirmasdan, faqat qator manzillarini almashtirsin. Nega bu bitta blok usulida ishlamasligini izohda yozing.

**4-topshiriq.** Ikki matritsani ko‘paytiradigan dastur yozing: `A` (`n × m`) va `B` (`m × k`) klaviaturadan kiritiladi, natija `C` (`n × k`) dinamik yaratiladi. Barcha uchta matritsani to‘g‘ri bo‘shating va dasturni AddressSanitizer bilan tekshiring.

**5-topshiriq.** 3-misolni `int**` usuliga o‘tkazing va vaqtlarni bitta blok usuli bilan solishtiring. Natijalarni jadvalga yozing.

**6-topshiriq.** Notekis massiv yordamida guruh jurnalini tuzing: foydalanuvchi talabalar sonini, keyin har bir talaba uchun baholar sonini va baholarni kiritadi. Har bir talabaning o‘rtacha bahosini chiqaring va barcha xotirani bo‘shating.

## 8-bob. Kompleks amaliy loyiha: “Baholar jurnali”

### Bobning maqsadi

Ushbu bobda mavzuning barcha asosiy g‘oyalari bitta konsol dasturida birlashtiriladi: dinamik massiv, ish vaqtida o‘lchamni o‘zgartirish, dinamik ikki o‘lchovli massiv, egalik va xotirani to‘liq bo‘shatish. Dastur guruh talabalarining baholarini saqlaydi: talabalar soni oldindan noma’lum va ish davomida o‘zgaradi.

Bob yakunida talaba dinamik ma’lumotlar tuzilmasini oldindan loyihalay olishi, kattalashtirish va o‘chirish paytida qaysi bloklar ko‘chirilishi, qaysilari bo‘shatilishi kerakligini aniq ayta olishi, dasturni AddressSanitizer bilan tekshira olishi hamda qasddan kiritilgan xotira xatolarini hisobot bo‘yicha topa olishi kerak.

### 8.1. Loyiha masalasi va talablar

O‘qituvchi uchun “Baholar jurnali” konsol dasturini yozish kerak. Dastur boshida fanlar soni kiritiladi, keyin menyu orqali quyidagi amallar bajariladi:

1. **Talaba qo‘shish** — ism va har bir fan bo‘yicha baho kiritiladi.
2. **Jurnalni chiqarish** — barcha talabalar, ularning baholari va o‘rtacha bahosi jadval ko‘rinishida chiqariladi.
3. **Statistika** — eng yuqori o‘rtacha bahoga ega talaba va har bir fan bo‘yicha guruhning o‘rtacha bahosi.
4. **Talabani o‘chirish** — tartib raqami bo‘yicha.
5. **Chiqish** — barcha xotira bo‘shatiladi.

Texnik talablar:

- talabalar soni cheklanmagan: dastur oldindan qat’iy o‘lchamli massiv ishlatmaydi;
- sig‘im tugaganda massivlar ikki barobar kattalashtiriladi;
- baholar dinamik ikki o‘lchovli massivda saqlanadi: har bir talabaga bitta qator;
- dastur tugaganda AddressSanitizer bitta ham sizish yoki xato ko‘rsatmasligi kerak.

### 8.2. Ma’lumotlarni xotirada tashkil qilish

Jurnal beshta global o‘zgaruvchi bilan tasvirlanadi:

| O‘zgaruvchi | Turi      | Vazifasi                                                            |
| ----------- | --------- | ------------------------------------------------------------------- |
| `ismlar`    | `string*` | talabalar ismlari saqlanadigan dinamik massiv                       |
| `baholar`   | `int**`   | qatorlar manzillari massivi, `baholar[i]` — `i`-talabaning baholari |
| `soni`      | `int`     | hozirgi talabalar soni                                              |
| `sigim`     | `int`     | `ismlar` va `baholar` massivlariga nechta talaba sig‘adi            |
| `fanlar`    | `int`     | har bir qatordagi baholar soni                                      |

Uchta talaba kiritilgandan keyin xotira quyidagi ko‘rinishda bo‘ladi (sig‘im 4):

```text
 ismlar ──► [ "Ali" | "Dilnoza" | "Jasur" |  (bo‘sh) ]

 baholar ─► [  ●    |    ●      |    ●    |  (bo‘sh) ]
               │         │           │
               ▼         ▼           ▼
            [5 4 5]   [5 5 5]     [3 4 4]      har biri alohida new int[fanlar]

 soni = 3, sigim = 4, fanlar = 3
```

Bu tuzilmada ikki xil egalik bor. `ismlar` va `baholar` massivlarining egasi — jurnal (global o‘zgaruvchilar). Har bir baholar qatorining egasi — shu qatorni ko‘rsatib turgan `baholar[i]` elementi. Shuning uchun dasturda jami `soni + 2` ta dinamik blok bor va ularning barchasi oxirida bo‘shatilishi kerak.

**Eslatma:** `string` massivi ham `new string[n]` bilan yaratiladi va `delete[]` bilan bo‘shatiladi. Har bir `string` o‘z matnini o‘zi boshqaradi, bizning vazifamiz faqat massivning o‘zini bo‘shatish.

**Eslatma:** global o‘zgaruvchilar kodni soddalashtirish uchun tanlandi: funksiyalarga beshta parametr uzatish shart bo‘lmaydi. Katta dasturlarda bu yondashuv tavsiya etilmaydi. 8.8-bo‘limda uni yaxshilash yo‘li ko‘rsatilgan.

### 8.3. Funksiyalarni loyihalash

| Funksiya              | Vazifasi                                      | Qaysi bloklar bilan ishlaydi                                  |
| --------------------- | --------------------------------------------- | ------------------------------------------------------------- |
| `kattalashtir()`      | sig‘imni ikki barobar oshiradi                | yangi `ismlar` va `baholar` ajratadi, eskilarini bo‘shatadi   |
| `talaba_qosh()`       | yangi talaba qo‘shadi                         | kerak bo‘lsa kattalashtiradi, yangi baholar qatorini ajratadi |
| `ortacha(const int*)` | bitta qatorning o‘rtacha qiymati              | faqat o‘qiydi                                                 |
| `jurnalni_chiqar()`   | jadvalni chiqaradi                            | faqat o‘qiydi                                                 |
| `statistika()`        | eng yaxshi talaba va fanlar bo‘yicha o‘rtacha | faqat o‘qiydi                                                 |
| `talaba_ochir()`      | talabani o‘chiradi                            | bitta qatorni bo‘shatadi, manzillarni suradi                  |
| `hammasini_bosh()`    | dastur oxirida tozalaydi                      | barcha qatorlarni va ikkala massivni bo‘shatadi               |

Xotirani o‘zgartiradigan funksiyalar faqat uchta: `kattalashtir`, `talaba_qosh` va `talaba_ochir` (va oxirida `hammasini_bosh`). Qolganlari faqat o‘qiydi. Xato izlaganda birinchi navbatda shu to‘rt funksiyaga qaraladi.

### 8.4. Eng nozik joylar: kattalashtirish va o‘chirish

**Kattalashtirishda faqat manzillar ko‘chiriladi.** 5-bobdagi kattalashtirish algoritmini eslang: yangi blok, nusxalash, eski blokni bo‘shatish. Bu yerda `baholar` massivining elementlari — butun sonlar emas, qatorlar **manzillari**. Kattalashtirishda biz baholarning o‘zini emas, faqat qator manzillarini yangi massivga ko‘chiramiz:

```cpp
yangi_baho[i] = baholar[i];   // 8 baytlik manzil ko‘chiriladi
...
delete[] baholar;             // faqat manzillar massivi bo‘shatiladi
```

Qatorlarning o‘zi joyida qoladi va endi ularni yangi massiv ko‘rsatadi. Shuning uchun eski `baholar` ni bo‘shatishdan oldin `delete[] baholar[i]` ni chaqirish **xato** bo‘lardi: biz yangi massiv hali ham ishlatayotgan qatorlarni yo‘q qilgan bo‘lardik. Bu xatoning natijasini 8.7-bo‘limda ko‘ramiz.

Bu usul tez ishlaydi: 1000 ta talaba va 20 ta fanda kattalashtirish 20 000 ta baho o‘rniga atigi 1000 ta manzilni ko‘chiradi. Bu 7.4-bo‘limdagi jadvalda `int**` usulining afzalligi sifatida ko‘rsatilgan edi.

**O‘chirishda tartib muhim.** `k`-talabani o‘chirish uchun:

1. Avval `delete[] baholar[k];` — shu talabaning qatori bo‘shatiladi. Manzil hali qo‘limizda, chunki `baholar[k]` hali o‘zgartirilmagan.
2. Keyin `k + 1` dan boshlab barcha ismlar va qator manzillari bir pog‘ona chapga suriladi.
3. `soni` bittaga kamaytiriladi.

Agar 1-qadam 2-qadamdan keyin bajarilsa, `baholar[k]` da endi keyingi talabaning qatori turadi: noto‘g‘ri qator bo‘shatiladi, o‘chirilgan talabaning qatori esa sizib chiqadi.

### 8.5. Loyihaning to‘liq kodi

```cpp
#include <iostream>
#include <iomanip>
#include <string>
using namespace std;

// ---------- Jurnal ma'lumotlari ----------
string* ismlar = nullptr;   // talabalar ismlari (dinamik massiv)
int** baholar = nullptr;    // baholar[i][j]: i-talabaning j-fandan bahosi
int soni = 0;               // hozirgi talabalar soni
int sigim = 0;              // ajratilgan joy (talabalar uchun)
int fanlar = 0;             // fanlar soni (dastur boshida kiritiladi)

// Sig'im tugaganda ikkala massivni ham kattalashtiradi
void kattalashtir() {
    int yangi_sigim = (sigim == 0) ? 2 : sigim * 2;
    string* yangi_ism = new string[yangi_sigim];
    int** yangi_baho = new int*[yangi_sigim];

    for (int i = 0; i < soni; i++) {
        yangi_ism[i] = ismlar[i];
        yangi_baho[i] = baholar[i];   // faqat qator MANZILI ko'chiriladi
    }
    delete[] ismlar;
    delete[] baholar;                 // qatorlarning o'zi o'chirilmaydi!
    ismlar = yangi_ism;
    baholar = yangi_baho;
    sigim = yangi_sigim;
    cout << "  [sig'im " << sigim << " ga oshirildi]" << endl;
}

void talaba_qosh() {
    if (soni == sigim)
        kattalashtir();
    cout << "Ism: ";
    cin >> ismlar[soni];
    baholar[soni] = new int[fanlar];
    cout << fanlar << " ta baho: ";
    for (int j = 0; j < fanlar; j++)
        cin >> baholar[soni][j];
    soni++;
}

double ortacha(const int* qator) {
    int s = 0;
    for (const int* p = qator; p != qator + fanlar; p++)
        s += *p;
    return (double)s / fanlar;
}

void jurnalni_chiqar() {
    if (soni == 0) { cout << "Jurnal bo'sh" << endl; return; }
    cout << left << setw(4) << "#" << setw(12) << "Ism";
    for (int j = 0; j < fanlar; j++)
        cout << "F" << setw(4) << j + 1;
    cout << "O'rtacha" << endl;

    for (int i = 0; i < soni; i++) {
        cout << setw(4) << i + 1 << setw(12) << ismlar[i];
        for (int j = 0; j < fanlar; j++)
            cout << setw(5) << baholar[i][j];
        cout << fixed << setprecision(2) << ortacha(baholar[i]) << endl;
    }
}

void statistika() {
    if (soni == 0) { cout << "Jurnal bo'sh" << endl; return; }
    int eng = 0;
    for (int i = 1; i < soni; i++)
        if (ortacha(baholar[i]) > ortacha(baholar[eng]))
            eng = i;
    cout << "Eng yuqori o'rtacha: " << ismlar[eng] << " ("
         << fixed << setprecision(2) << ortacha(baholar[eng]) << ")" << endl;

    cout << "Fanlar bo'yicha o'rtacha:";
    for (int j = 0; j < fanlar; j++) {
        int s = 0;
        for (int i = 0; i < soni; i++)
            s += baholar[i][j];
        cout << " F" << j + 1 << "=" << fixed << setprecision(2) << (double)s / soni;
    }
    cout << endl;
}

void talaba_ochir() {
    int k;
    cout << "O'chiriladigan talaba raqami: ";
    cin >> k;
    if (k < 1 || k > soni) { cout << "Bunday raqam yo'q" << endl; return; }
    k--;
    delete[] baholar[k];              // shu talabaning baholar qatori
    for (int i = k; i < soni - 1; i++) {
        ismlar[i] = ismlar[i + 1];
        baholar[i] = baholar[i + 1];  // manzillar bir pog'ona chapga suriladi
    }
    soni--;
    cout << "O'chirildi" << endl;
}

void hammasini_bosh() {
    for (int i = 0; i < soni; i++)
        delete[] baholar[i];
    delete[] baholar;
    delete[] ismlar;
    baholar = nullptr;
    ismlar = nullptr;
    soni = sigim = 0;
}

int main() {
    cout << "Fanlar soni: ";
    cin >> fanlar;

    int tanlov;
    do {
        cout << "\n1-Qo'shish 2-Jurnal 3-Statistika 4-O'chirish 0-Chiqish: ";
        cin >> tanlov;
        switch (tanlov) {
            case 1: talaba_qosh(); break;
            case 2: jurnalni_chiqar(); break;
            case 3: statistika(); break;
            case 4: talaba_ochir(); break;
            case 0: break;
            default: cout << "Noto'g'ri tanlov" << endl;
        }
    } while (tanlov != 0);

    hammasini_bosh();
    cout << "Xotira bo'shatildi. Xayr!" << endl;
    return 0;
}
```

### 8.6. Dasturni sinash va natijalar

Dasturni AddressSanitizer bilan kompilyatsiya qilamiz:

```text
g++ -std=c++17 -Wall -Wextra -g -fsanitize=address jurnal.cpp -o jurnal
```

Quyidagi sinov ssenariysi bajarildi: 3 ta fan, uchta talaba qo‘shildi, jurnal va statistika chiqarildi, birinchi talaba o‘chirildi va jurnal qayta chiqarildi.

Natija (foydalanuvchi kiritgan qiymatlar bilan):

```text
Fanlar soni: 3

1-Qo'shish 2-Jurnal 3-Statistika 4-O'chirish 0-Chiqish: 1
  [sig'im 2 ga oshirildi]
Ism: Ali
3 ta baho: 5 4 5

1-Qo'shish 2-Jurnal 3-Statistika 4-O'chirish 0-Chiqish: 1
Ism: Dilnoza
3 ta baho: 5 5 5

1-Qo'shish 2-Jurnal 3-Statistika 4-O'chirish 0-Chiqish: 1
  [sig'im 4 ga oshirildi]
Ism: Jasur
3 ta baho: 3 4 4

1-Qo'shish 2-Jurnal 3-Statistika 4-O'chirish 0-Chiqish: 2
#   Ism         F1   F2   F3   O'rtacha
1   Ali         5    4    5    4.67
2   Dilnoza     5    5    5    5.00
3   Jasur       3    4    4    3.67

1-Qo'shish 2-Jurnal 3-Statistika 4-O'chirish 0-Chiqish: 3
Eng yuqori o'rtacha: Dilnoza (5.00)
Fanlar bo'yicha o'rtacha: F1=4.33 F2=4.33 F3=4.67

1-Qo'shish 2-Jurnal 3-Statistika 4-O'chirish 0-Chiqish: 4
O'chiriladigan talaba raqami: 1
O'chirildi

1-Qo'shish 2-Jurnal 3-Statistika 4-O'chirish 0-Chiqish: 2
#   Ism         F1   F2   F3   O'rtacha
1   Dilnoza     5    5    5    5.00
2   Jasur       3    4    4    3.67

1-Qo'shish 2-Jurnal 3-Statistika 4-O'chirish 0-Chiqish: 0
Xotira bo'shatildi. Xayr!
```

**Tahlil:** sig‘im ikki marta oshdi: birinchi talabadan oldin 0 dan 2 ga, uchinchi talabadan oldin 2 dan 4 ga. Ali o‘chirilgandan keyin Dilnoza va Jasur bir pog‘ona yuqoriga ko‘tarildi va ularning baholari to‘g‘ri saqlandi. Bu qatorlar ko‘chirilmaganini, faqat ularning manzillari surilganini ko‘rsatadi. Dastur tugaganda AddressSanitizer hech qanday xabar chiqarmadi: barcha bloklar to‘g‘ri bo‘shatilgan.

Hisob-kitobni tekshiramiz: F1 ustuni bo‘yicha o‘rtacha `(5 + 5 + 3) / 3 = 4.33`, Ali uchun `(5 + 4 + 5) / 3 = 4.67`. Natijalar to‘g‘ri.

### 8.7. Xatolarni qasddan chaqirib ko‘rish va ularni topish

Dinamik xotira xatolari qanday ko‘rinishini o‘rganishning eng yaxshi yo‘li — ularni ataylab kiritib, AddressSanitizer hisobotini o‘qish. Har bir tajribada asl koddan bitta o‘zgartirish qilinadi va 8.6-bo‘limdagi ssenariy qayta bajariladi.

**1-tajriba. O‘chirishda qatorni bo‘shatishni unutish**

`talaba_ochir` funksiyasida `delete[] baholar[k];` qatori izohga olindi. Dastur tashqaridan bir xil ishlaydi, lekin oxirida:

```text
==870==ERROR: LeakSanitizer: detected memory leaks

Direct leak of 12 byte(s) in 1 object(s) allocated from:
    #0 0x7f727f2fe6c8 in operator new[](unsigned long)
    #1 0x556cf7dd4836 in talaba_qosh() jurnal.cpp:36
    #2 0x556cf7dd563d in main jurnal.cpp:118
```

**Tahlil:** 12 bayt — bitta talabaning 3 ta bahosi (3 · 4). Hisobot blok `talaba_qosh` da ajratilganini ko‘rsatadi, ammo xato aslida u yerda emas. Sizish hisoboti blok **qayerda ajratilganini** aytadi, qayerda bo‘shatilishi kerak bo‘lganini emas. Dasturchi o‘zi “bu blokning egasi qayerda yo‘qoldi?” deb so‘rashi kerak. Javob — `talaba_ochir` dagi surish: `baholar[k]` ning ustiga keyingi manzil yozildi va eski manzil yo‘qoldi.

**2-tajriba. Kattalashtirishda qatorlarni ham o‘chirish**

`kattalashtir` funksiyasida `delete[] baholar;` dan oldin quyidagi “ehtiyotkor” sikl qo‘shildi:

```cpp
for (int i = 0; i < soni; i++)
    delete[] baholar[i];          // XATO: qatorlar ham o‘chirildi
```

Natija (jurnalni chiqarish paytida):

```text
==883==ERROR: AddressSanitizer: heap-use-after-free on address 0x502000000030
READ of size 4 at 0x502000000030 thread T0
    #0 0x55d507602caa in jurnalni_chiqar() jurnal.cpp:62
    #1 0x55d50760377e in main jurnal.cpp:121

0x502000000030 is located 0 bytes inside of 12-byte region
freed by thread T0 here:
    #0 0x7f56fa2ff1f8 in operator delete[](void*)
    #1 0x55d5076026cf in kattalashtir() jurnal.cpp:24
    #2 0x55d507602850 in talaba_qosh() jurnal.cpp:35
```

**Tahlil:** xato jurnalni chiqarish paytida, ya’ni kattalashtirishdan ancha keyin aniqlandi. Hisobotning “freed by” qismi blok `kattalashtir` ichida bo‘shatilganini aniq ko‘rsatdi. Yangi `baholar` massivi eski manzillarni ko‘chirib olgan edi, lekin bu manzillardagi bloklar allaqachon bo‘shatilgan. Demak, yangi massiv osilib qolgan ko‘rsatkichlar bilan to‘lgan. AddressSanitizersiz bu dastur noto‘g‘ri baholarni chiqarishi yoki keyingi `new` da xotirani buzishi mumkin edi.

**3-tajriba. Yakuniy tozalashda qatorlarni unutish**

`hammasini_bosh` funksiyasidan qatorlarni bo‘shatuvchi sikl olib tashlandi, faqat `delete[] baholar;` va `delete[] ismlar;` qoldi:

```text
==894==ERROR: LeakSanitizer: detected memory leaks

Direct leak of 24 byte(s) in 2 object(s) allocated from:
    #0 0x7fa39fefe6c8 in operator new[](unsigned long)
    #1 0x56388104d836 in talaba_qosh() jurnal.cpp:36

SUMMARY: AddressSanitizer: 24 byte(s) leaked in 2 allocation(s).
```

**Tahlil:** chiqishda jurnalda 2 ta talaba qolgan edi, shuning uchun 2 ta qator (2 · 12 = 24 bayt) sizdi. Bu 7.2-bo‘limdagi qoidaning amaliy isboti: `int**` matritsani bo‘shatish uchun `soni + 1` ta `delete[]` kerak, bitta emas.

**4-tajriba. O‘chirishda raqamni tekshirmaslik**

`talaba_ochir` dan `if (k < 1 || k > soni)` tekshiruvi olib tashlandi. Bitta talaba bor jurnalda 3-talabani o‘chirishga urinildi:

```text
==906==ERROR: AddressSanitizer: heap-buffer-overflow on address 0x502000000020
READ of size 8 at 0x502000000020 thread T0
    #0 0x561f071d819e in talaba_ochir() jurnal.cpp:89
```

**Tahlil:** `heap-buffer-overflow` — uyumdagi blok chegarasidan chiqish. 8 baytlik o‘qish — bu `int*` manzilni o‘qish: dastur `baholar[2]` ni olishga urindi, holbuki `baholar` massivida atigi 2 ta joy bor. Tekshiruvsiz dastur tasodifiy manzilni `delete[]` ga uzatgan bo‘lardi. Foydalanuvchi kiritgan har qanday indeks massivga murojaatdan oldin tekshirilishi shart.

### 8.8. Loyihani takomillashtirish yo‘nalishlari

- **Global o‘zgaruvchilardan voz kechish.** Jurnal ma’lumotlarini `main` ichida saqlab, funksiyalarga ko‘rsatkich va havola orqali uzatish. Masalan: `void talaba_qosh(string*& ismlar, int**& baholar, int& soni, int& sigim, int fanlar)`. Parametrlar ko‘p bo‘ladi, lekin har bir funksiya nimani o‘zgartirishi aniq ko‘rinadi.
- **Bitta blokli baholar.** `int**` o‘rniga bitta `int*` blok va `i * fanlar + j` indeksidan foydalanish. Bunda kattalashtirishda barcha baholarni ko‘chirishga to‘g‘ri keladi. Bu ikki usulni taqqoslash uchun yaxshi mashq.
- **Kiritishni tekshirish.** Baholar 2 dan 5 gacha bo‘lishini, fanlar soni musbat ekanini tekshirish.
- **Sig‘imni kamaytirish.** Talabalar soni sig‘imning to‘rtdan biridan kamayganda massivlarni ikki barobar qisqartirish.
- **Faylga saqlash.** 14-mavzudan keyin jurnalni faylga yozib, keyingi ishga tushirishda qayta yuklash.
- **Standart kutubxona.** 12-mavzudan keyin `string*` va `int**` o‘rniga `vector<string>` va `vector<vector<int>>` dan foydalanish. Shunda `kattalashtir` va `hammasini_bosh` funksiyalari umuman kerak bo‘lmaydi.

### 8.9. Mustaqil kompleks topshiriqlar

**1-topshiriq. Bahoni tahrirlash**

Menyuga “5-Bahoni o‘zgartirish” bandini qo‘shing. Foydalanuvchi talaba raqami, fan raqami va yangi bahoni kiritadi. Ikkala raqam ham tekshirilsin. Sinov: Dilnozaning 2-fandan bahosi 5 dan 3 ga o‘zgartirilsa, uning o‘rtachasi 4.33 ga tushishi kerak.

**2-topshiriq. Fan qo‘shish**

Menyuga “6-Yangi fan qo‘shish” bandini qo‘shing. Har bir talabaning baholar qatori bitta elementga kattalashtirilsin (yangi blok, nusxalash, eskisini bo‘shatish) va yangi fan bo‘yicha baho so‘ralsin. `fanlar` o‘zgaruvchisini yangilashni unutmang. Dasturni AddressSanitizer bilan tekshiring.

**3-topshiriq. Saralangan jurnal**

Jurnalni o‘rtacha baho bo‘yicha kamayish tartibida chiqaradigan band qo‘shing. Saralashda baholarni emas, faqat `ismlar[i]` va `baholar[i]` manzillarini almashtiring. Nega bu usul tez ishlashini izohda tushuntiring.

**4-topshiriq. Qarzdorlar ro‘yxati**

Kamida bitta fandan 2 bahosi bor talabalarni topuvchi funksiya yozing. Funksiya ularning tartib raqamlaridan iborat **yangi dinamik massiv** qaytarsin, sonini esa havola parametri orqali bersin. Egalik qoidasiga amal qiling: massivni `main` chiqargandan keyin bo‘shatsin.

**5-topshiriq. Xotira hisoboti**

Menyuga “7-Xotira hisoboti” bandini qo‘shing. U jurnal hozir nechta dinamik blok ishlatayotganini va ular jami necha bayt ma’lumot saqlayotganini chiqarsin (`sizeof(string)`, `sizeof(int*)` va `sizeof(int)` dan foydalaning). Allokator sarlavhalari hisobga olinmasin. Talaba qo‘shish va o‘chirishdan keyin qiymatlar to‘g‘ri o‘zgarishini tekshiring.

**6-topshiriq. Bitta blokli versiya**

Loyihani 8.8-bo‘limdagi ikkinchi yo‘nalish bo‘yicha qayta yozing: baholar bitta `int*` blokda saqlansin. `kattalashtir` va `talaba_ochir` funksiyalarini shunga moslang. 1000 ta talabani avtomatik (tasodifiy baholar bilan) qo‘shib, ikkala versiya uchun kattalashtirishda ko‘chirilgan baytlar sonini hisoblang va solishtiring.

### 8.10. Yakuniy nazorat savollari

1. Loyihada jami nechta dinamik blok bor (`soni` orqali ifodalang)? Ularning har biri qayerda ajratiladi va qayerda bo‘shatiladi?
2. Nega `kattalashtir` funksiyasida baholar qatorlari bo‘shatilmaydi? Agar bo‘shatilsa, xato qachon va qanday ko‘rinishda aniqlanadi?
3. `talaba_ochir` da `delete[] baholar[k];` nega surishdan **oldin** bajariladi? Tartib almashsa nima bo‘ladi?
4. Sizish hisobotida ko‘rsatilgan qator (blok ajratilgan joy) bilan xatoning haqiqiy joyi o‘rtasida qanday farq bor? 1-tajriba misolida tushuntiring.
5. `baholar` ni `int**` o‘rniga bitta `int*` blokda saqlash kattalashtirish va o‘chirish amallariga qanday ta’sir qiladi?
6. Loyihadagi qaysi funksiyalar `const` ko‘rsatkich bilan ishlashi mumkin? Nega `ortacha` parametri `const int*`?

### Bob bo‘yicha xulosa

“Baholar jurnali” loyihasida mavzuning barcha asosiy g‘oyalari birgalikda ishladi. Talabalar ro‘yxati sig‘imi ikki barobar oshadigan dinamik massivda saqlandi, shuning uchun dastur oldindan talabalar sonini bilishi shart bo‘lmadi. Baholar `int**` ko‘rinishidagi dinamik ikki o‘lchovli massivda saqlandi: kattalashtirish va o‘chirishda faqat qator manzillari ko‘chirildi, baholarning o‘zi joyida qoldi. Har bir blokning egasi aniq belgilandi va dastur oxirida `soni + 2` ta blokning barchasi bo‘shatildi.

Qasddan kiritilgan to‘rtta xato dinamik xotira xatolarining asosiy turlarini ko‘rsatdi: sizish, bo‘shatilgan blokdan foydalanish va blok chegarasidan chiqish. Ularning hech biri kompilyatsiya bosqichida aniqlanmadi va ko‘pchiligi oddiy ishga tushirishda sezilmas edi. AddressSanitizer esa har birini aniq funksiya va qator bilan ko‘rsatdi. Bu mavzuning asosiy xulosasi: dinamik xotira katta imkoniyat beradi, lekin har bir `new` ning aniq egasi va mos `delete` si bo‘lishi kerak. 12-mavzuda o‘rganiladigan `vector` aynan shu ishni avtomatik bajaradi va bu loyihadagi `kattalashtir` va `hammasini_bosh` funksiyalarini ortiqcha qiladi.
