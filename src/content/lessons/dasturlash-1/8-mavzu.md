---
title: "Ko‘p o‘lchovli massivlar, saralash algoritmlari va algoritmlar samaradorligi"
course: "dasturlash-1"
kind: "mavzu"
number: 8
slug: "8-mavzu"
notionId: "413bf1d8-d31f-81a2-8d9b-fa9d60742e74"
updated: "2026-12-16T12:35:00.000Z"
---

### Mundarija

1. C++ tilida massivlar va ko‘p o‘lchovli massivlar — massiv tushunchasi va uning xotirada joylashishi, bir o‘lchovli massivlarni takrorlash, ikki o‘lchovli massivni e’lon qilish, indeks orqali murojaat, ichma-ich sikllar yordamida qayta ishlash.
2. Matritsalar va ular ustida amallar — matritsani ikki o‘lchovli massiv bilan ifodalash, kiritish va chiqarish, qo‘shish va ayirish, songa ko‘paytirish, matritsalarni ko‘paytirish, diagonal elementlar va transponirlash.
3. Algoritmlar samaradorligi va O notatsiyasi — kirish hajmi, vaqt va xotira murakkabligi, O notatsiyasining mazmuni, $O(1)$, $O(n)$, $O(n^2)$ va boshqa murakkabliklar, eng yaxshi, o‘rtacha va eng yomon holatlar.
4. Saralash algoritmlari va tanlash orqali saralash — saralash tushunchasi, baholash mezonlari, Selection Sort algoritmi va uning C++ realizatsiyasi, taqqoslashlar va o‘rin almashtirishlar sonini hisoblash.
5. Qo‘yish va pufakcha saralash algoritmlari — Insertion Sort va Bubble Sort algoritmlari, ularning C++ realizatsiyasi, turli kirish ma’lumotlarida ishlash xususiyatlari.
6. Saralash algoritmlarining samaradorligini taqqoslash va amaliy mashg‘ulotlar — amallar sonining qiyosiy tahlili, uchta algoritmni C++ dasturida tajriba orqali taqqoslash, kompleks amaliy topshiriq, mustaqil kompleks topshiriqlar va yakuniy nazorat savollari.

---

## 1-bob. C++ tilida massivlar va ko‘p o‘lchovli massivlar

### Bobning maqsadi

Ushbu bobda C++ dasturlash tilida massiv tushunchasi, massiv elementlarining xotirada joylashishi va ikki o‘lchovli massivlar bilan ishlash asoslari o‘rganiladi. Bir o‘lchovli massivlar haqidagi bilimlar takrorlanib, ikki o‘lchovli massivni e’lon qilish, boshlang‘ich qiymat berish, indekslar orqali elementlarga murojaat qilish hamda ichma-ich sikllar yordamida massivni qayta ishlash ko‘rib chiqiladi.

Bob yakunida talaba ikki o‘lchovli massivni C++ tilida e’lon qila olishi, uning elementlarini kiritish va chiqarish, satr va ustunlar bo‘yicha qayta ishlash hamda oddiy masalalarni mustaqil dasturlash ko‘nikmasiga ega bo‘lishi kerak.

### 1.1. Massiv tushunchasi va uning xotirada joylashishi

**Massiv (array)** — bir xil ma’lumot turiga mansub bir nechta qiymatlarni yagona nom ostida saqlash uchun mo‘ljallangan ma’lumotlar tuzilmasidir. Massivdagi har bir qiymat _element_ deb ataladi. Elementga uning tartib raqamini bildiruvchi _indeks_ orqali murojaat qilinadi.

Masalan, beshta talabaning baholarini alohida o‘zgaruvchilarda saqlash o‘rniga bitta massivdan foydalanish mumkin:

```cpp
int baholar[5] = {5, 4, 5, 3, 4};
```

Bu yerda:

- `int` — massiv elementlarining ma’lumot turi;
- `baholar` — massiv nomi;
- `[5]` — massivda 5 ta element borligini bildiradi;
- jingalak qavs ichidagi qiymatlar — boshlang‘ich elementlar.

C++ tilida oddiy massiv indekslari **0 dan boshlanadi**. Shuning uchun `baholar` massivining indekslari 0, 1, 2, 3 va 4 bo‘ladi. Birinchi element `baholar[0]`, oxirgi element esa `baholar[4]` orqali olinadi.

**1-misol. Massiv elementlariga murojaat qilish**

```cpp
#include <iostream>
using namespace std;

int main() {
    int baholar[5] = {5, 4, 5, 3, 4};

    cout << "Birinchi baho: " << baholar[0] << '\\n';
    cout << "Uchinchi baho: " << baholar[2] << '\\n';
    cout << "Oxirgi baho: " << baholar[4] << '\\n';

    return 0;
}
```

Natija:

```text
Birinchi baho: 5
Uchinchi baho: 5
Oxirgi baho: 4
```

Massiv elementlari xotirada ketma-ket joylashadi. Agar `int` turi 4 bayt joy egallasa, beshta elementdan iborat massiv 20 bayt xotira egallaydi. Aniq hajmni platforma va kompilyatorga bog‘liq holda `sizeof` operatori bilan aniqlash mumkin.

**2-misol. Massivning xotiradagi hajmini aniqlash**

```cpp
#include <iostream>
using namespace std;

int main() {
    int sonlar[5] = {10, 20, 30, 40, 50};

    cout << "Massiv hajmi (bayt): " << sizeof(sonlar) << '\\n';
    cout << "Bitta element hajmi: " << sizeof(sonlar[0]) << '\\n';
    cout << "Elementlar soni: "
         << sizeof(sonlar) / sizeof(sonlar[0]) << '\\n';

    return 0;
}
```

Bu usul massiv o‘lchamini aniqlash uchun aynan massivning o‘zi mavjud bo‘lgan doirada qo‘llanadi. Massiv funksiyaga oddiy parametr sifatida uzatilganda u ko‘pincha ko‘rsatkichga aylanishi sababli, ushbu `sizeof` nisbatidan parametr ichida elementlar sonini aniqlash uchun foydalanib bo‘lmaydi.

C++ tilidagi oddiy statik massiv e’lonida o‘lcham kompilyatsiya vaqtida ma’lum bo‘lishi kerak. Masalan, quyidagi yozuv standart C++ da o‘zgaruvchi qiymatiga qarab massiv o‘lchamini belgilashning ko‘chma usuli emas:

```cpp
int n;
cin >> n;
// int a[n]; // Standart C++ da o‘zgaruvchan uzunlikdagi massiv emas
```

O‘lchami bajarilish vaqtida aniqlanadigan massivlar uchun keyingi mavzularda `vector` konteyneridan foydalanish mumkin. Ushbu qo‘llanmaning asosiy misollarida esa o‘lchami oldindan belgilangan oddiy massivlar qo‘llanadi.

### 1.2. Bir o‘lchovli massivlar bilan ishlashni takrorlash

Bir o‘lchovli massiv elementlari bitta indeks bilan aniqlanadi. Massiv ustida amallar bajarishda ko‘pincha `for` siklidan foydalaniladi. Sikl hisoblagichi element indekslarini ketma-ket qabul qiladi.

**3-misol. Massiv elementlarini foydalanuvchidan kiritish va chiqarish**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int N = 5;
    int a[N];

    for (int i = 0; i < N; i++) {
        cout << i + 1 << "-elementni kiriting: ";
        cin >> a[i];
    }

    cout << "Massiv elementlari: ";
    for (int i = 0; i < N; i++) {
        cout << a[i] << " ";
    }
    cout << '\\n';

    return 0;
}
```

Bu dasturda `N` massiv elementlari sonini belgilaydi. Birinchi sikl qiymatlarni kiritadi, ikkinchi sikl esa ularni chiqaradi. `i < N` sharti indeksning 0 dan `N - 1` gacha bo‘lishini ta’minlaydi.

**4-misol. Massiv elementlari yig‘indisi va o‘rtacha qiymatini hisoblash**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int N = 5;
    int a[N] = {4, 7, 2, 9, 8};
    int summa = 0;

    for (int i = 0; i < N; i++) {
        summa += a[i];
    }

    double ortacha = static_cast<double>(summa) / N;

    cout << "Yig‘indi: " << summa << '\\n';
    cout << "O‘rtacha qiymat: " << ortacha << '\\n';

    return 0;
}
```

Natija:

```text
Yig‘indi: 30
O‘rtacha qiymat: 6
```

`static_cast<double>` amali bo‘lishni haqiqiy sonlar ustida bajarishga imkon beradi. Aks holda ikkita butun sonning bo‘linishida kasr qismi yo‘qolishi mumkin.

Bir o‘lchovli massivlarni qayta ishlash tajribasi ikki o‘lchovli massivlarni tushunish uchun asos bo‘ladi. Ikki o‘lchovli massivda elementni aniqlash uchun esa ikkita indeks — satr va ustun indeksi ishlatiladi.

### 1.3. Ikki o‘lchovli massivni e’lon qilish va boshlang‘ich qiymat berish

**Ikki o‘lchovli massiv** — elementlari satr va ustunlar ko‘rinishida tashkil etilgan, har bir elementi ikkita indeks bilan aniqlanadigan massivdir. U jadval ko‘rinishidagi ma’lumotlarni, masalan, talabalar baholari, matritsalar, o‘yin maydoni yoki o‘lchov natijalarini saqlashda qulay.

C++ tilida ikki o‘lchovli oddiy massiv quyidagi shaklda e’lon qilinadi:

```cpp
ma'lumot_turi massiv_nomi[satr_soni][ustun_soni];
```

Masalan:

```cpp
int a[3][4];
```

Bu e’lon 3 ta satr va 4 ta ustundan iborat, jami 12 ta butun son saqlay oladigan massivni bildiradi.

Massivga boshlang‘ich qiymatlarni berish mumkin:

**5-misol. Ikki o‘lchovli massivni boshlang‘ich qiymatlar bilan e’lon qilish**

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };

    cout << a[0][0] << " " << a[0][1] << " " << a[0][2] << '\\n';
    cout << a[1][0] << " " << a[1][1] << " " << a[1][2] << '\\n';

    return 0;
}
```

Natija:

```text
1 2 3
4 5 6
```

Boshlang‘ich qiymatlar satrlar bo‘yicha guruhlanadi. Birinchi ichki qavs birinchi satrni, ikkinchi ichki qavs ikkinchi satrni ifodalaydi.

Ayrim hollarda qiymatlarning faqat bir qismi berilishi mumkin. Qolgan elementlar qiymat bilan initsializatsiya qilinadi:

```cpp
int a[2][3] = {
    {1, 2},
    {4}
};
```

Bu massivda birinchi satrning uchinchi elementi, shuningdek ikkinchi satrning ikkinchi va uchinchi elementlari nolga teng bo‘ladi. Agar massiv global doirada yoki `static` sifatida e’lon qilinsa, boshlang‘ich qiymat berilmagan elementlar ham nol bilan initsializatsiya qilinadi. Oddiy lokal massivni boshlang‘ich qiymatsiz e’lon qilish esa uning elementlariga avtomatik ravishda nol qiymat berilishini anglatmaydi.

### 1.4. Ikki o‘lchovli massiv elementlariga indeks orqali murojaat qilish

Ikki o‘lchovli massiv elementi quyidagi ko‘rinishda yoziladi:

```cpp
massiv_nomi[satr_indeksi][ustun_indeksi]
```

Har ikkala indeks ham 0 dan boshlanadi. Masalan, `a[2][3]` massivida satr indekslari 0, 1, 2; ustun indekslari esa 0, 1, 2, 3 bo‘ladi.

Quyidagi jadvalda `a[2][3]` massiv elementlarining indekslari ko‘rsatilgan:

|        | Ustun 0 | Ustun 1 | Ustun 2 |
| ------ | ------- | ------- | ------- |
| Satr 0 | a[0][0] | a[0][1] | a[0][2] |
| Satr 1 | a[1][0] | a[1][1] | a[1][2] |

**6-misol. Muayyan elementni o‘zgartirish va chiqarish**

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[2][3] = {
        {10, 20, 30},
        {40, 50, 60}
    };

    a[1][2] = 99;

    cout << "Ikkinchi satr, uchinchi ustun elementi: "
         << a[1][2] << '\\n';

    return 0;
}
```

Natija:

```text
Ikkinchi satr, uchinchi ustun elementi: 99
```

Bu misolda `a[1][2]` elementi 60 qiymatidan 99 qiymatiga o‘zgartirildi.

**Diqqat:** indekslarning chegarasidan chiqmaslik juda muhim. Masalan, `int a[2][3]` massivida `a[2][0]` yoki `a[0][3]` kabi murojaatlar noto‘g‘ri, chunki indekslar mos ravishda 0–1 va 0–2 oralig‘ida bo‘lishi kerak. Oddiy C++ massivlari indeks chegarasini avtomatik tekshirmaydi; chegaradan tashqariga murojaat qilish aniqlanmagan xatti-harakatga (undefined behavior) olib keladi.

### 1.5. Ichma-ich sikllar yordamida massivlarni qayta ishlash

Ikki o‘lchovli massivning barcha elementlarini ko‘rib chiqish uchun odatda ikkita ichma-ich `for` sikli ishlatiladi. Tashqi sikl satr indeksini, ichki sikl esa ustun indeksini boshqaradi.

Umumiy ko‘rinishi:

```cpp
for (int i = 0; i < satr_soni; i++) {
    for (int j = 0; j < ustun_soni; j++) {
        // a[i][j] elementi bilan ishlash
    }
}
```

**7-misol. Ikki o‘lchovli massivni kiritish va jadval ko‘rinishida chiqarish**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int QATOR = 2;
    const int USTUN = 3;
    int a[QATOR][USTUN];

    cout << "Massiv elementlarini kiriting:\\n";
    for (int i = 0; i < QATOR; i++) {
        for (int j = 0; j < USTUN; j++) {
            cout << "a[" << i << "][" << j << "] = ";
            cin >> a[i][j];
        }
    }

    cout << "Massiv ko‘rinishi:\\n";
    for (int i = 0; i < QATOR; i++) {
        for (int j = 0; j < USTUN; j++) {
            cout << a[i][j] << "\\t";
        }
        cout << '\\n';
    }

    return 0;
}
```

Masalan, quyidagi qiymatlar kiritilsa:

```text
1 2 3
4 5 6
```

Ekranga quyidagicha chiqariladi:

```text
1   2   3
4   5   6
```

Bu yerda `\\t` tabulyatsiya belgisi bo‘lib, ustunlar orasidagi masofani tartibga soladi.

**8-misol. Ikki o‘lchovli massiv elementlari yig‘indisini hisoblash**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int M = 2;
    const int N = 3;

    int a[M][N] = {
        {1, 2, 3},
        {4, 5, 6}
    };

    int summa = 0;

    for (int i = 0; i < M; i++) {
        for (int j = 0; j < N; j++) {
            summa += a[i][j];
        }
    }

    cout << "Barcha elementlar yig‘indisi: " << summa << '\\n';

    return 0;
}
```

Natija:

```text
Barcha elementlar yig‘indisi: 21
```

**9-misol. Har bir satr elementlari yig‘indisini hisoblash**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int M = 3;
    const int N = 3;

    int a[M][N] = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };

    for (int i = 0; i < M; i++) {
        int summa = 0;

        for (int j = 0; j < N; j++) {
            summa += a[i][j];
        }

        cout << i + 1 << "-satr yig‘indisi: " << summa << '\\n';
    }

    return 0;
}
```

Natija:

```text
1-satr yig‘indisi: 6
2-satr yig‘indisi: 15
3-satr yig‘indisi: 24
```

Har bir satr uchun `summa` o‘zgaruvchisi tashqi sikl ichida qayta nolga tenglanadi. Shu sababli satrlar yig‘indisi bir-biriga qo‘shilib ketmaydi.

**10-misol. Har bir ustun elementlari yig‘indisini hisoblash**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int M = 2;
    const int N = 3;

    int a[M][N] = {
        {1, 2, 3},
        {4, 5, 6}
    };

    for (int j = 0; j < N; j++) {
        int summa = 0;

        for (int i = 0; i < M; i++) {
            summa += a[i][j];
        }

        cout << j + 1 << "-ustun yig‘indisi: " << summa << '\\n';
    }

    return 0;
}
```

Natija:

```text
1-ustun yig‘indisi: 5
2-ustun yig‘indisi: 7
3-ustun yig‘indisi: 9
```

Satrlar bo‘yicha hisoblashda tashqi sikl `i`, ichki sikl `j` indeksini boshqaradi. Ustunlar bo‘yicha hisoblashda esa indekslarning vazifasi almashadi.

**Ikki o‘lchovli massivlarning xotirada joylashishi**

C++ tilidagi oddiy ikki o‘lchovli massiv xotirada satrlar ketma-ketligi bo‘yicha joylashadi. Bu tartib _row-major order_ deb ataladi. Masalan:

```cpp
int a[2][3] = {
    {1, 2, 3},
    {4, 5, 6}
};
```

Xotirada elementlar quyidagi ketma-ketlikda joylashadi:

```text
a[0][0] → a[0][1] → a[0][2] → a[1][0] → a[1][1] → a[1][2]
    1          2          3          4          5          6
```

Shuning uchun barcha elementlarni satrlar bo‘yicha ketma-ket ko‘rib chiqish xotira joylashuviga mos keladi. Bu yondashuv katta massivlarda keshdan foydalanish samaradorligiga ijobiy ta’sir ko‘rsatishi mumkin.

### Bob bo‘yicha xulosa

Massiv bir xil turdagi elementlarni yagona nom ostida saqlash imkonini beradi. Bir o‘lchovli massiv elementlari bitta indeks, ikki o‘lchovli massiv elementlari esa satr va ustunni bildiruvchi ikkita indeks bilan aniqlanadi. C++ tilida indekslar 0 dan boshlanadi.

Ikki o‘lchovli massivlar jadval ko‘rinishidagi ma’lumotlarni ifodalash uchun qulay. Ularni qayta ishlashda ichma-ich sikllardan foydalaniladi: tashqi sikl satrlarni, ichki sikl ustunlarni ko‘rib chiqadi. Massiv elementlariga murojaat qilganda indeks chegaralariga rioya qilish shart.

Oddiy ikki o‘lchovli C++ massivlari xotirada satrlar ketma-ketligi bo‘yicha joylashadi. Ushbu bobda olingan bilimlar keyingi bobda matritsalar ustida amallar bajarish uchun asos bo‘ladi.

### Nazorat savollari

1. Massiv nima va undan qanday maqsadda foydalaniladi?
2. C++ tilida massiv indekslari qaysi qiymatdan boshlanadi?
3. Ikki o‘lchovli massiv nima?
4. `int a[3][4]` massivida nechta element mavjud?
5. Ikki o‘lchovli massiv elementlarini kiritish uchun nima sababdan ichma-ich sikllardan foydalaniladi?
6. Massiv indeksining chegaradan chiqishi qanday oqibatga olib kelishi mumkin?

### Amaliy topshiriqlar

**1-topshiriq.** 10 ta butun sondan iborat bir o‘lchovli massiv yarating. Elementlarni foydalanuvchidan qabul qiling va ularni teskari tartibda ekranga chiqaring.

**2-topshiriq.** 3 × 3 o‘lchamli ikki o‘lchovli massiv yarating. Uning barcha elementlarini foydalanuvchidan kiriting va jadval ko‘rinishida chiqaring.

**3-topshiriq.** 3 × 4 o‘lchamli massivning har bir satri bo‘yicha elementlar yig‘indisini alohida hisoblang.

**4-topshiriq.** 4 × 3 o‘lchamli massivning har bir ustunidagi eng katta elementni toping.

**5-topshiriq.** 4 × 4 o‘lchamli massivning asosiy diagonali elementlarini ekranga chiqaring va ularning yig‘indisini hisoblang.

**6-topshiriq.** Talabalar baholarini saqlash uchun 5 × 4 o‘lchamli massivdan foydalaning. Har bir talabaning o‘rtacha bahosini hisoblang.

## 2-bob. Matritsalar va ular ustida amallar

### Bobning maqsadi

Ushbu bobda matritsa tushunchasi, matritsaning ikki o‘lchovli massiv yordamida ifodalanishi va ular ustida bajariladigan asosiy amallar o‘rganiladi. Matritsani kiritish va chiqarish, qo‘shish, ayirish, songa ko‘paytirish, matritsalarni ko‘paytirish hamda transponirlash masalalari C++ dasturlash tilida ko‘rib chiqiladi.

Bob yakunida talaba matritsa o‘lchamlarini to‘g‘ri aniqlashi, amallarni bajarish shartlarini tekshirishi va matritsalar ustida amallarni C++ tilida dasturlay olishi kerak.

### 2.1. Matritsa tushunchasi va uning ikki o‘lchovli massiv bilan ifodalanishi

**Matritsa** — satr va ustunlardan tashkil topgan, elementlari jadval shaklida joylashtirilgan matematik obyekt. Agar matritsada $m$ ta satr va $n$ ta ustun bo‘lsa, uning o‘lchami $m \times n$ ko‘rinishida yoziladi.

Masalan, quyidagi matritsa 2 ta satr va 3 ta ustundan iborat:

```text
1  2  3
4  5  6
```

Matritsa elementlari odatda $a_{ij}$ bilan belgilanadi. Bu yerda $i$ — satr, $j$ — ustun raqami. C++ tilida indekslar 0 dan boshlangani uchun matematik yozuvdagi $a_{ij}$ elementi dasturda `a[i-1][j-1]` ko‘rinishida murojaat qilinadi, agar matematik indekslar 1 dan boshlangan bo‘lsa.

Matritsani C++ tilida ikki o‘lchovli massiv yordamida ifodalash mumkin:

```cpp
const int M = 2;
const int N = 3;

int A[M][N] = {
    {1, 2, 3},
    {4, 5, 6}
};
```

Bu yerda `M` satrlar, `N` esa ustunlar sonini bildiradi. Matritsaning o‘lchami amallarni bajarishda muhim ahamiyatga ega: qo‘shish va ayirishda ikkala matritsaning o‘lchamlari teng bo‘lishi, ko‘paytirishda esa birinchi matritsaning ustunlari soni ikkinchi matritsaning satrlari soniga teng bo‘lishi kerak.

Matritsaning ayrim maxsus ko‘rinishlari:

- **Kvadrat matritsa** — satrlar soni ustunlar soniga teng matritsa.
- **Nol matritsa** — barcha elementlari nolga teng matritsa.
- **Diagonal matritsa** — bosh diagonalidan tashqaridagi barcha elementlari nol bo‘lgan kvadrat matritsa.
- **Birlik matritsa** — bosh diagonal elementlari 1, qolgan elementlari 0 bo‘lgan kvadrat matritsa.

### 2.2. Matritsani kiritish va ekranga chiqarish

Matritsa elementlarini foydalanuvchidan qabul qilish uchun ichma-ich sikllardan foydalaniladi. Tashqi sikl satrlar bo‘yicha, ichki sikl ustunlar bo‘yicha harakatlanadi.

**1-misol. Matritsani kiritish va chiqarish**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int M = 2;
    const int N = 3;
    int A[M][N];

    cout << "Matritsa elementlarini kiriting:\\n";

    for (int i = 0; i < M; i++) {
        for (int j = 0; j < N; j++) {
            cout << "A[" << i << "][" << j << "] = ";
            cin >> A[i][j];
        }
    }

    cout << "Kiritilgan matritsa:\\n";
    for (int i = 0; i < M; i++) {
        for (int j = 0; j < N; j++) {
            cout << A[i][j] << "\\t";
        }
        cout << '\\n';
    }

    return 0;
}
```

Agar quyidagi qiymatlar kiritilsa:

```text
1 2 3
4 5 6
```

Dastur matritsani quyidagicha chiqaradi:

```text
1   2   3
4   5   6
```

Matritsani ekranga chiqarishda `\\t` belgisi ustunlar orasida masofa hosil qiladi. Katta qiymatlar bilan ishlaganda ustunlarni tekis ko‘rsatish uchun `iomanip` kutubxonasidagi `setw()` funksiyasidan ham foydalanish mumkin.

**2-misol. Matritsani tartibli ko‘rinishda chiqarish**

```cpp
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    const int M = 3;
    const int N = 3;

    int A[M][N] = {
        {12, 3, 145},
        {7, 28, 9},
        {100, 6, 42}
    };

    for (int i = 0; i < M; i++) {
        for (int j = 0; j < N; j++) {
            cout << setw(5) << A[i][j];
        }
        cout << '\\n';
    }

    return 0;
}
```

`setw(5)` keyingi chiqariladigan qiymat uchun 5 ta belgilik maydon ajratadi. Bu jadval ustunlarini bir tekis ko‘rsatishga yordam beradi.

### 2.3. Matritsalar ustida qo‘shish va ayirish amallari

Bir xil o‘lchamdagi ikki matritsani qo‘shish yoki ayirish mumkin. Natija matritsasining har bir elementi mos pozitsiyadagi elementlar ustida amal bajarish orqali topiladi.

Agar $A$ va $B$ matritsalarining o‘lchami $m \times n$ bo‘lsa, ularning yig‘indisi $C=A+B$ quyidagicha aniqlanadi:

$$
c_{ij}=a_{ij}+b_{ij}
$$

Ayirma esa:

$$
c_{ij}=a_{ij}-b_{ij}
$$

**3-misol. Ikki matritsani qo‘shish**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int M = 2;
    const int N = 3;

    int A[M][N] = {
        {1, 2, 3},
        {4, 5, 6}
    };

    int B[M][N] = {
        {6, 5, 4},
        {3, 2, 1}
    };

    int C[M][N];

    for (int i = 0; i < M; i++) {
        for (int j = 0; j < N; j++) {
            C[i][j] = A[i][j] + B[i][j];
        }
    }

    cout << "A + B matritsasi:\\n";
    for (int i = 0; i < M; i++) {
        for (int j = 0; j < N; j++) {
            cout << C[i][j] << "\\t";
        }
        cout << '\\n';
    }

    return 0;
}
```

Natija:

```text
7   7   7
7   7   7
```

Bu misolda har bir element mos indeksdagi elementlar yig‘indisidan hosil bo‘ladi.

**4-misol. Ikki matritsaning ayirmasini hisoblash**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int M = 2;
    const int N = 2;

    int A[M][N] = {
        {9, 8},
        {7, 6}
    };

    int B[M][N] = {
        {1, 2},
        {3, 4}
    };

    int C[M][N];

    for (int i = 0; i < M; i++) {
        for (int j = 0; j < N; j++) {
            C[i][j] = A[i][j] - B[i][j];
        }
    }

    for (int i = 0; i < M; i++) {
        for (int j = 0; j < N; j++) {
            cout << C[i][j] << " ";
        }
        cout << '\\n';
    }

    return 0;
}
```

Natija:

```text
8 6
4 2
```

Qo‘shish va ayirish amallarida matritsalar o‘lchamlari teng bo‘lishi shart. Agar o‘lchamlar turlicha bo‘lsa, mos elementlar juftligini to‘liq aniqlab bo‘lmaydi va standart matritsa amali bajarilmaydi.

### 2.4. Matritsani songa ko‘paytirish

Matritsani songa ko‘paytirishda uning har bir elementi shu songa ko‘paytiriladi. Agar $A$ matritsa $k$ soniga ko‘paytirilsa, natija $C=kA$ bo‘ladi:

$$
c_{ij}=k\cdot a_{ij}
$$

**5-misol. Matritsani songa ko‘paytirish**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int M = 2;
    const int N = 3;

    int A[M][N] = {
        {1, 2, 3},
        {4, 5, 6}
    };

    int C[M][N];
    int k = 3;

    for (int i = 0; i < M; i++) {
        for (int j = 0; j < N; j++) {
            C[i][j] = k * A[i][j];
        }
    }

    cout << "Natija matritsasi:\\n";
    for (int i = 0; i < M; i++) {
        for (int j = 0; j < N; j++) {
            cout << C[i][j] << "\\t";
        }
        cout << '\\n';
    }

    return 0;
}
```

Natija:

```text
3   6   9
12  15  18
```

Bu amal matritsaning o‘lchamini o‘zgartirmaydi. Faqat har bir elementning qiymati berilgan songa ko‘payadi.

### 2.5. Matritsalarni ko‘paytirish

Matritsalarni ko‘paytirish qo‘shish va ayirishdan farq qiladi. Birinchi $A$ matritsaning ustunlari soni ikkinchi $B$ matritsaning satrlari soniga teng bo‘lishi kerak.

Agar $A$ matritsa $m \times n$, $B$ matritsa esa $n \times p$ o‘lchamga ega bo‘lsa, $C=A\cdot B$ natija matritsasi $m \times p$ o‘lchamli bo‘ladi.

Natija elementlari quyidagi formula bilan hisoblanadi:

$$
c_{ij}=\sum_{k=0}^{n-1}a_{ik}b_{kj}
$$

Ya’ni natija matritsasining har bir elementi birinchi matritsaning tegishli satri va ikkinchi matritsaning tegishli ustuni elementlarini juftlab ko‘paytirish va hosilalarni qo‘shish orqali topiladi.

**6-misol. Ikki matritsani ko‘paytirish**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int M = 2;
    const int N = 3;
    const int P = 2;

    int A[M][N] = {
        {1, 2, 3},
        {4, 5, 6}
    };

    int B[N][P] = {
        {7, 8},
        {9, 10},
        {11, 12}
    };

    int C[M][P] = {};

    for (int i = 0; i < M; i++) {
        for (int j = 0; j < P; j++) {
            for (int k = 0; k < N; k++) {
                C[i][j] += A[i][k] * B[k][j];
            }
        }
    }

    cout << "A * B natijasi:\\n";
    for (int i = 0; i < M; i++) {
        for (int j = 0; j < P; j++) {
            cout << C[i][j] << "\\t";
        }
        cout << '\\n';
    }

    return 0;
}
```

Natija:

```text
58  64
139 154
```

Masalan, birinchi satr va birinchi ustun kesishmasidagi element quyidagicha hisoblanadi:

$$
c_{00}=1\cdot7+2\cdot9+3\cdot11=58
$$

Uchinchi sikl (`k`) ko‘paytiriladigan elementlar bo‘yicha yuradi.

**Diqqat:** `C` natija massivi dastlab nol qiymatlar bilan initsializatsiya qilingan, chunki har bir natija elementiga ko‘paytmalar yig‘indisi qo‘shib boriladi.

Matritsalarni ko‘paytirishda uchta ichma-ich sikl ishlatiladi. Agar $A$ o‘lchami $m \times n$, $B$ o‘lchami $n \times p$ bo‘lsa, oddiy algoritmning bajariladigan ko‘paytirish-qo‘shish amallari soni tartib jihatidan $mnp$ ga bog‘liq.

### 2.6. Diagonal elementlar, transponirlash va boshqa sodda amallar

Kvadrat matritsada satrlar va ustunlar soni teng bo‘ladi. Uning asosiy diagonali `i == j` shartini qanoatlantiruvchi elementlardan tashkil topadi. Ikkinchi diagonal elementlari esa kvadrat matritsa uchun `i + j == N - 1` shartiga mos keladi.

**7-misol. Asosiy diagonal elementlari yig‘indisi**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int N = 3;

    int A[N][N] = {
        {2, 4, 6},
        {1, 5, 7},
        {3, 8, 9}
    };

    int summa = 0;

    for (int i = 0; i < N; i++) {
        summa += A[i][i];
    }

    cout << "Asosiy diagonal yig‘indisi: " << summa << '\\n';

    return 0;
}
```

Natija:

```text
Asosiy diagonal yig‘indisi: 16
```

Asosiy diagonal elementlari 2, 5 va 9 bo‘lib, ularning yig‘indisi 16 ga teng.

**8-misol. Ikkinchi diagonal elementlari yig‘indisi**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int N = 3;

    int A[N][N] = {
        {2, 4, 6},
        {1, 5, 7},
        {3, 8, 9}
    };

    int summa = 0;

    for (int i = 0; i < N; i++) {
        summa += A[i][N - 1 - i];
    }

    cout << "Ikkinchi diagonal yig‘indisi: " << summa << '\\n';

    return 0;
}
```

Natija:

```text
Ikkinchi diagonal yig‘indisi: 14
```

Ikkinchi diagonal elementlari 6, 5 va 3 ga teng.

**Matritsani transponirlash** — uning satrlarini ustunlarga, ustunlarini esa satrlarga almashtirish amalidir. $A$ matritsaning transponirlangan ko‘rinishi $A^T$ bilan belgilanadi:

$$
(A^T)_{ij}=A_{ji}
$$

Agar boshlang‘ich matritsa $m \times n$ o‘lchamli bo‘lsa, transponirlangan matritsa $n \times m$ o‘lchamli bo‘ladi.

**9-misol. Matritsani transponirlash**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int M = 2;
    const int N = 3;

    int A[M][N] = {
        {1, 2, 3},
        {4, 5, 6}
    };

    int T[N][M];

    for (int i = 0; i < M; i++) {
        for (int j = 0; j < N; j++) {
            T[j][i] = A[i][j];
        }
    }

    cout << "Transponirlangan matritsa:\\n";
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < M; j++) {
            cout << T[i][j] << " ";
        }
        cout << '\\n';
    }

    return 0;
}
```

Natija:

```text
1 4
2 5
3 6
```

Bu misolda boshlang‘ich matritsa 2 × 3, transponirlangan matritsa esa 3 × 2 o‘lchamga ega. Shu sababli natija uchun `T[N][M]` o‘lchamli alohida massiv ajratilgan.

**10-misol. Matritsadagi eng katta elementni topish**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int M = 2;
    const int N = 3;

    int A[M][N] = {
        {12, 4, 18},
        {7, 25, 9}
    };

    int maksimum = A[0][0];

    for (int i = 0; i < M; i++) {
        for (int j = 0; j < N; j++) {
            if (A[i][j] > maksimum) {
                maksimum = A[i][j];
            }
        }
    }

    cout << "Eng katta element: " << maksimum << '\\n';

    return 0;
}
```

Natija:

```text
Eng katta element: 25
```

Maksimum qiymatni topishda dastlabki element boshlang‘ich qiymat sifatida olinadi. Bu usul massiv elementlari manfiy bo‘lishi mumkin bo‘lgan holatlarda ham to‘g‘ri ishlaydi.

### Bob bo‘yicha xulosa

Matritsa satr va ustunlardan tashkil topgan ma’lumotlar tuzilmasi bo‘lib, C++ tilida uni ikki o‘lchovli massiv orqali ifodalash mumkin. Matritsa ustida amal bajarishdan oldin uning o‘lchamlarini tekshirish zarur.

Bir xil o‘lchamli matritsalar qo‘shiladi va ayiriladi. Matritsani songa ko‘paytirishda barcha elementlar shu songa ko‘paytiriladi. Ikki matritsani ko‘paytirish uchun birinchi matritsaning ustunlari soni ikkinchi matritsaning satrlari soniga teng bo‘lishi kerak; natija matritsasining o‘lchami birinchi matritsaning satrlari va ikkinchi matritsaning ustunlari sonidan tashkil topadi.

Kvadrat matritsada asosiy va ikkinchi diagonal elementlarini indekslar orqali ajratish mumkin. Transponirlashda satr va ustun indekslari o‘rin almashadi. Ushbu amallarni dasturlashda ichma-ich sikllar asosiy vosita hisoblanadi.

### Nazorat savollari

1. Matritsa nima va uning o‘lchami qanday ifodalanadi?
2. Ikki matritsani qo‘shish uchun qanday shart bajarilishi kerak?
3. Ikki matritsani ko‘paytirish uchun qanday o‘lcham sharti bajarilishi kerak?
4. $m \times n$ o‘lchamli matritsa $n \times p$ o‘lchamli matritsaga ko‘paytirilsa, natijaning o‘lchami qanday bo‘ladi?
5. Matritsaning asosiy diagonali elementlari qanday indeks sharti bilan aniqlanadi?
6. Matritsani transponirlash nima?

### Amaliy topshiriqlar

**1-topshiriq.** Foydalanuvchidan 3 × 3 o‘lchamli matritsa elementlarini qabul qiling va matritsani ekranga chiqaring.

**2-topshiriq.** Bir xil o‘lchamli ikkita 3 × 3 matritsani qo‘shadigan dastur tuzing. Natija matritsasini alohida massivda saqlang.

**3-topshiriq.** 2 × 3 va 3 × 2 o‘lchamli matritsalarni ko‘paytiring. Natija 2 × 2 o‘lchamli bo‘lishini tekshiring.

**4-topshiriq.** 4 × 4 o‘lchamli kvadrat matritsaning asosiy va ikkinchi diagonal elementlari yig‘indisini alohida hisoblang.

**5-topshiriq.** 3 × 5 o‘lchamli matritsani transponirlang va natijani 5 × 3 o‘lchamli massivda saqlang.

**6-topshiriq.** Matritsani ko‘paytirish dasturini tuzing. Dasturda ko‘paytirishdan oldin mos o‘lcham shartini tekshiring va mos bo‘lmagan holatda amal bajarilmasligini ta’minlang.

## 3-bob. Algoritmlar samaradorligi va O notatsiyasi

### Bobning maqsadi

Ushbu bobda algoritm samaradorligi, kirish ma’lumotlari hajmi va algoritm bajarilishiga sarflanadigan resurslar o‘rganiladi. Vaqt murakkabligi va xotira murakkabligi tushunchalari, O notatsiyasining mazmuni, keng tarqalgan murakkablik sinflari hamda eng yaxshi, o‘rtacha va eng yomon holatlarni tahlil qilish ko‘rib chiqiladi.

Bob yakunida talaba algoritm samaradorligini kirish hajmi orqali baholay olishi, sodda C++ kodlaridagi amallar sonini tahlil qilishi va algoritmning vaqt murakkabligini O notatsiyasi yordamida ifodalashi kerak.

### 3.1. Algoritm samaradorligi tushunchasi

**Algoritm** — muayyan masalani yechish uchun aniq tartibda bajariladigan chekli amallar ketma-ketligi. Bir masalani yechish uchun bir nechta algoritm tuzish mumkin. Ular bir xil natijani bersa ham, bajarilish tezligi va foydalanadigan xotira miqdori jihatidan farq qilishi mumkin.

**Algoritm samaradorligi** algoritm masalani yechish uchun qancha hisoblash resursi sarflashini ifodalaydi. Odatda ikkita asosiy mezon ko‘rib chiqiladi:

- **Vaqt samaradorligi** — algoritm bajarilishi davomida bajariladigan amallar miqdori yoki sarflanadigan vaqt.
- **Xotira samaradorligi** — algoritm ishlashi uchun talab qilinadigan qo‘shimcha xotira miqdori.

Algoritm samaradorligini faqat kompyuterda sekundomer yordamida o‘lchash bilan baholash yetarli emas. Chunki real bajarilish vaqti protsessor tezligi, operatsion tizim, kompilyator, dastur sozlamalari va boshqa jarayonlarga bog‘liq. Shu sababli algoritmlarni nazariy tahlil qilishda kirish hajmi ortishi bilan bajariladigan amallar soni qanday o‘zgarishi o‘rganiladi.

Masalan, massivdagi eng katta elementni topish uchun barcha elementlarni bir marta ko‘rib chiqish kifoya. Massivda elementlar soni ikki baravar oshsa, tekshiriladigan elementlar soni ham taxminan ikki baravar oshadi. Bunday algoritm chiziqli o‘sishga ega.

### 3.2. Kirish ma’lumotlari hajmi va algoritm bajarilish vaqti

Algoritmning samaradorligini baholashda **kirish hajmi** muhim ahamiyatga ega. Kirish hajmi masalaga berilgan ma’lumotlar miqdorini ifodalaydi. U ko‘pincha $n$ harfi bilan belgilanadi.

Kirish hajmi masala turiga qarab turlicha aniqlanishi mumkin:

- massiv uchun — massiv elementlari soni;
- matritsa uchun — satrlar va ustunlar soni yoki jami elementlar soni;
- matn uchun — belgilar soni;
- sonlar bilan bog‘liq masalada — sonni ifodalash uchun zarur bo‘lgan bitlar soni.

**1-misol. Massiv elementlarini bir marta ko‘rib chiqish**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int N = 5;
    int a[N] = {7, 2, 9, 4, 6};

    int summa = 0;

    for (int i = 0; i < N; i++) {
        summa += a[i];
    }

    cout << "Yig‘indi: " << summa << '\\n';
    return 0;
}
```

Natija:

```text
Yig‘indi: 28
```

Bu algoritmda sikl $n$ marta bajariladi. Har bir takrorlanishda massivning bitta elementi yig‘indiga qo‘shiladi. Demak, bajariladigan asosiy amallar soni massiv elementlari soniga mutanosib ravishda ortadi.

Agar $n=5$ bo‘lsa, 5 ta element tekshiriladi. $n=100$ bo‘lsa, 100 ta element tekshiriladi. Kirish hajmi 20 baravar oshganda, sikl takrorlanishlari soni ham 20 baravar oshadi.

**2-misol. Ikki o‘lchovli massiv elementlarini ko‘rib chiqish**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int M = 3;
    const int N = 4;
    int a[M][N] = {};

    int summa = 0;

    for (int i = 0; i < M; i++) {
        for (int j = 0; j < N; j++) {
            summa += a[i][j];
        }
    }

    cout << "Yig‘indi: " << summa << '\\n';
    return 0;
}
```

Natija:

```text
Yig‘indi: 0
```

Massiv `{}` yordamida nol qiymatlar bilan to‘ldirilgani uchun yig‘indi 0 ga teng. Bu misolda natijadan ko‘ra sikllar necha marta bajarilishi muhim.

Bu yerda ichki amal jami $M\cdot N$ ta element uchun bajariladi. Agar matritsa kvadrat bo‘lib, har bir tomoni $n$ ta elementdan iborat bo‘lsa, jami elementlar soni $n^2$ ga teng bo‘ladi.

Shuning uchun matritsaning barcha elementlarini ko‘rib chiqish algoritmi $O(MN)$, kvadrat matritsa uchun esa $O(n^2)$ vaqt murakkabligiga ega.

### 3.3. Vaqt murakkabligi va xotira murakkabligi

**Vaqt murakkabligi (Time Complexity)** — kirish ma’lumotlari hajmi ortishi bilan algoritm bajaradigan asosiy amallar soni qanday o‘zgarishini ifodalaydi. U algoritmning bajarilish vaqti o‘sishini nazariy baholash uchun ishlatiladi.

**Xotira murakkabligi (Space Complexity)** — kirish hajmiga bog‘liq ravishda algoritm ishlashi uchun talab qilinadigan xotira miqdorini ifodalaydi. Tahlilda ba’zan butun foydalanilgan xotira, ba’zan esa kirish ma’lumotlarini saqlash uchun ajratilgan xotiradan tashqari qo‘shimcha xotira alohida ko‘riladi. Qaysi mezon ishlatilayotgani aniq ko‘rsatilishi kerak.

**3-misol. O‘zgarmas miqdordagi xotiradan foydalanish**

```cpp
int a = 10;
int b = 20;
int summa = a + b;
```

Bu kodda kirish hajmidan qat’i nazar, o‘zgaruvchilar soni o‘zgarmaydi. Shu sababli qo‘shimcha xotira talabi $O(1)$ deb baholanadi.

**4-misol. Kirish hajmiga bog‘liq massiv yaratish**

```cpp
const int N = 100;
int a[N];
```

Bu massivda $N$ ta element saqlanadi. Element turi bir xil va har biri doimiy hajm egallasa, massiv uchun ajratiladigan xotira $N$ ga mutanosib bo‘ladi. Demak, xotira murakkabligi $O(n)$.

**5-misol. Ikki o‘lchovli massiv uchun xotira**

```cpp
const int M = 10;
const int N = 20;
int a[M][N];
```

Bu massiv jami $M\cdot N$ ta element saqlaydi. Shuning uchun uning xotira talabi $O(MN)$ ga mutanosib. Kvadrat matritsada bu $O(n^2)$ bo‘ladi.

Vaqt va xotira murakkabliklari bir-biridan farq qiladi. Algoritm tez ishlashi mumkin, lekin ko‘p qo‘shimcha xotira talab qilishi mumkin. Boshqa algoritm esa kam xotira ishlatadi, lekin ko‘proq amallar bajarishi mumkin. Amaliy masala uchun qaysi mezon muhimligi talab va cheklovlarga bog‘liq.

### 3.4. O notatsiyasining mazmuni va qo‘llanilishi

**O notatsiyasi (Big O notation)** algoritm samaradorligining kirish hajmi ortishi bilan qanday o‘sishini yuqori chegaraviy baholash uchun ishlatiladi.

**Eslatma:** O notatsiyasi algoritmning aniq sekundlarda bajarilish vaqtini emas, balki kirish hajmi ortganda amallar soni qanday o‘sishini ifodalaydi.

Agar algoritm bajaradigan amallar soni $f(n)$ bo‘lsa, katta O notatsiyasida doimiy ko‘paytuvchilar va past darajali hadlar e’tiborga olinmaydi. Masalan:

$$
f(n)=3n^2+5n+10
$$

Kirish hajmi katta bo‘lganda $n^2$ hadi qolgan hadlarga nisbatan ustun bo‘ladi. Shuning uchun ushbu funksiya $O(n^2)$ deb baholanadi.

O notatsiyasini aniqlashda quyidagi qoidalardan foydalaniladi:

1. Doimiy ko‘paytuvchilar hisobga olinmaydi: $O(5n)=O(n)$.
2. Past darajali hadlar tashlab yuboriladi: $O(n^2+3n+7)=O(n^2)$.
3. Ketma-ket bajariladigan qismlar yig‘indisida eng tez o‘suvchi had asosiy bo‘ladi.
4. Ichma-ich sikllarda takrorlanishlar soni ko‘paytiriladi, agar sikllar mustaqil ravishda ko‘rsatilgan chegaralarda ishlasa.

**6-misol. Chiziqli ifoda**

```cpp
for (int i = 0; i < n; i++) {
    cout << i << " ";
}
```

Sikl $n$ marta bajariladi. Demak, vaqt murakkabligi $O(n)$.

**7-misol. Kvadratik ifoda**

```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        cout << i << " " << j << '\\n';
    }
}
```

Tashqi sikl $n$ marta, har bir tashqi takrorlanishda ichki sikl ham $n$ marta bajariladi. Jami takrorlanishlar soni $n\cdot n=n^2$. Vaqt murakkabligi $O(n^2)$.

**8-misol. Ketma-ket sikllar**

```cpp
for (int i = 0; i < n; i++) {
    cout << i << " ";
}

for (int j = 0; j < n; j++) {
    cout << j << " ";
}
```

Birinchi sikl $n$, ikkinchisi ham $n$ marta bajariladi. Jami $2n$ ta takrorlanish bo‘ladi. Doimiy ko‘paytuvchi olib tashlanganda murakkablik $O(n)$ bo‘ladi. Bu misol ketma-ket sikllarning murakkabligi avtomatik ravishda $O(n^2)$ bo‘lmasligini ko‘rsatadi.

### 3.5. O(1), O(n), O(n²) va boshqa keng tarqalgan murakkabliklar

Algoritmlarda quyidagi murakkablik sinflari ko‘p uchraydi.

| Murakkablik  | Nomi                | Tavsifi                                                   |
| ------------ | ------------------- | --------------------------------------------------------- |
| $O(1)$       | O‘zgarmas           | Kirish hajmi o‘zgarsa ham asosiy amallar soni o‘zgarmaydi |
| $O(\log n)$  | Logarifmik          | Har bosqichda masala hajmi ma’lum nisbatda kamayadi       |
| $O(n)$       | Chiziqli            | Amallar soni kirish hajmiga mutanosib                     |
| $O(n\log n)$ | Chiziqli-logarifmik | Ko‘plab samarali saralash algoritmlarida uchraydi         |
| $O(n^2)$     | Kvadratik           | Odatda ikki ichma-ich chiziqli siklda uchraydi            |
| $O(n^3)$     | Kubik               | Odatda uch ichma-ich chiziqli siklda uchraydi             |
| $O(2^n)$     | Eksponensial        | Kirish hajmi oshganda amallar soni juda tez o‘sadi        |

**O(1) — o‘zgarmas murakkablik.**

```cpp
int birinchi = a[0];
```

Massivning birinchi elementiga indeks orqali murojaat qilish massivdagi elementlar sonidan qat’i nazar bitta asosiy murojaatni talab qiladi. Shu sababli bu amal $O(1)$.

**O(n) — chiziqli murakkablik.**

```cpp
int maksimum = a[0];

for (int i = 1; i < n; i++) {
    if (a[i] > maksimum) {
        maksimum = a[i];
    }
}
```

Massivning barcha elementlari tekshiriladi. Shuning uchun vaqt murakkabligi $O(n)$.

**O(n²) — kvadratik murakkablik.**

```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        // Juftlik ustida amal
    }
}
```

Har bir element uchun barcha elementlar bo‘yicha ikkinchi sikl bajariladi. Takrorlanishlar soni $n^2$, demak murakkablik $O(n^2)$.

**O(log n) — logarifmik murakkablik.**

Masalan, tartiblangan massivdan ikkilik qidiruvda har bir bosqichda qidiruv oralig‘i taxminan ikki baravar kamayadi. Shu sababli kerakli bosqichlar soni $O(\log n)$ bo‘ladi. Ikkilik qidiruvning to‘liq ishlashi uchun massiv oldindan tartiblangan bo‘lishi kerak.

**O(n log n) — chiziqli-logarifmik murakkablik.**

Bu murakkablik ko‘plab samarali saralash algoritmlarida uchraydi. Ushbu qo‘llanmada o‘rganiladigan uchta sodda saralash algoritmi esa odatda $O(n^2)$ vaqt murakkabligiga ega bo‘ladi.

Murakkablik sinflarini solishtirganda, $n$ juda katta bo‘lganda $O(n^2)$ algoritm $O(n\log n)$ algoritmga nisbatan ko‘proq amallar bajarishi mumkin. Shu sababli katta hajmdagi ma’lumotlar uchun algoritm tanlashda murakkablik muhim mezon hisoblanadi.

### 3.6. Eng yaxshi, o‘rtacha va eng yomon holatlarni tahlil qilish

Bir algoritmning bajarilish amallari soni faqat kirish hajmiga emas, balki kirish ma’lumotlarining qanday tartibda berilganiga ham bog‘liq bo‘lishi mumkin. Shu sababli algoritm samaradorligi uch xil holatda o‘rganiladi:

- **Eng yaxshi holat (Best case)** — algoritm uchun eng qulay kirish ma’lumotlari berilgandagi amallar soni.
- **O‘rtacha holat (Average case)** — mumkin bo‘lgan kirish holatlari bo‘yicha kutiladigan o‘rtacha amallar soni.
- **Eng yomon holat (Worst case)** — algoritm uchun eng noqulay kirish ma’lumotlari berilgandagi amallar soni.

**9-misol. Massivdan qiymat qidirish**

```cpp
int qidir(int a[], int n, int x) {
    for (int i = 0; i < n; i++) {
        if (a[i] == x) {
            return i;
        }
    }
    return -1;
}
```

Bu chiziqli qidiruv algoritmida:

- eng yaxshi holatda $x$ birinchi elementda bo‘ladi va bitta taqqoslash bajariladi — $O(1)$;
- eng yomon holatda $x$ oxirgi elementda bo‘ladi yoki massivda umuman mavjud bo‘lmaydi va $n$ ta element tekshiriladi — $O(n)$;
- o‘rtacha holatda qidirilayotgan elementning joylashuviga bog‘liq ravishda taxminan $n/2$ ta element tekshirilishi mumkin; bu ham $O(n)$ tartibiga ega.

O‘rtacha holatni aniq hisoblash uchun kirish holatlari qanday taqsimlanganini bilish kerak. $n/2$ ta tekshiruv haqidagi baho elementlar joylashuvi teng ehtimolli bo‘lgan sodda vaziyatga tegishli.

**10-misol. Massiv yig‘indisini hisoblash**

```cpp
int summa = 0;

for (int i = 0; i < n; i++) {
    summa += a[i];
}
```

Bu algoritm barcha elementlarni tekshirishi shart. Massiv elementlari qanday tartibda joylashganidan qat’i nazar, sikl $n$ marta bajariladi. Shuning uchun uning eng yaxshi, o‘rtacha va eng yomon holatlardagi vaqt murakkabligi $O(n)$ bo‘ladi.

**Kirish hajmi ortganda murakkablikning o‘sishi**

Quyidagi jadval turli murakkablik funksiyalarining kirish hajmi oshganda qanday o‘sishini ko‘rsatadi. Jadvaldagi qiymatlar aniq bajarilish vaqti emas, balki murakkablik funksiyalarining qiymatlaridir.

| $n$   | $1$ | $n$   | $n^2$     | $n^3$         |
| ----- | --- | ----- | --------- | ------------- |
| 10    | 1   | 10    | 100       | 1 000         |
| 100   | 1   | 100   | 10 000    | 1 000 000     |
| 1 000 | 1   | 1 000 | 1 000 000 | 1 000 000 000 |

Jadvaldan ko‘rinadiki, kirish hajmi 10 dan 100 ga oshganda chiziqli funksiya 10 baravar, kvadratik funksiya esa 100 baravar ortadi. Kubik funksiya bundan ham tez o‘sadi.

Shu sababli algoritm tanlashda faqat kichik test ma’lumotlarida ishlash tezligiga qarab xulosa chiqarish to‘g‘ri emas. Algoritmning katta kirish hajmlarida qanday o‘sishi ham baholanishi kerak.

### Bob bo‘yicha xulosa

Algoritm samaradorligi uning bajarilishi uchun talab qilinadigan vaqt va xotira resurslari bilan baholanadi. Nazariy tahlilda kirish ma’lumotlari hajmi asosiy omil hisoblanadi. Kirish hajmi massiv uchun elementlar soni, matritsa uchun esa satr va ustunlar soni yoki jami elementlar miqdori bo‘lishi mumkin.

Vaqt murakkabligi algoritm bajaradigan amallar sonining, xotira murakkabligi esa xotira talabining kirish hajmiga bog‘liq o‘sishini ifodalaydi. O notatsiyasi o‘sish tartibini baholashga yordam beradi: doimiy ko‘paytuvchilar va past darajali hadlar hisobga olinmaydi.

Eng ko‘p uchraydigan murakkabliklar $O(1)$, $O(\log n)$, $O(n)$, $O(n\log n)$, $O(n^2)$ va $O(n^3)$ ko‘rinishlaridir. Algoritmning eng yaxshi, o‘rtacha va eng yomon holatlari esa kirish ma’lumotlarining xususiyatiga bog‘liq bo‘lishi mumkin. Ushbu tushunchalar keyingi boblarda saralash algoritmlarining samaradorligini tahlil qilish uchun asos bo‘ladi.

### Nazorat savollari

1. Algoritm samaradorligi deganda nima tushuniladi?
2. Vaqt murakkabligi nimani ifodalaydi?
3. O notatsiyasining vazifasi nimadan iborat?
4. Nima sababdan O notatsiyasida doimiy ko‘paytuvchilar tashlab yuboriladi?
5. Ikkita ichma-ich chiziqli siklning vaqt murakkabligi qanday aniqlanadi?
6. Eng yaxshi, o‘rtacha va eng yomon holatlar qanday tushuntiriladi?

### Amaliy topshiriqlar

**1-topshiriq.** Bir o‘lchovli massivdagi barcha elementlar yig‘indisini hisoblaydigan dastur tuzing. Kirish hajmini $n$ deb belgilang va algoritmning vaqt murakkabligini aniqlang.

**2-topshiriq.** Ikki o‘lchovli $m \times n$ massivning barcha elementlari yig‘indisini hisoblang. Algoritmning vaqt murakkabligini $m$ va $n$ orqali ifodalang.

**3-topshiriq.** Quyidagi kodning vaqt murakkabligini aniqlang va jami takrorlanishlar sonini yozing:

```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        cout << i + j << '\\n';
    }
}
```

**4-topshiriq.** Quyidagi ketma-ket sikllar uchun murakkablikni aniqlang. Nima sababdan natija $O(n^2)$ emasligini tushuntiring:

```cpp
for (int i = 0; i < n; i++) {
    // Birinchi amal
}

for (int j = 0; j < n; j++) {
    // Ikkinchi amal
}
```

**5-topshiriq.** Bir xil masalani yechuvchi ikkita algoritm uchun amallar soni mos ravishda $4n+10$ va $2n^2+3n$ deb berilgan. Ularning O notatsiyasidagi murakkabligini aniqlang va katta $n$ uchun qaysi biri samaraliroq ekanini izohlang.

**6-topshiriq.** Uchta algoritmning vaqt murakkabligi mos ravishda $O(n)$, $O(n^2)$ va $O(n^3)$. $n=10$ va $n=100$ uchun ularning o‘sish qiymatlarini hisoblab, taqqoslang.

## 4-bob. Saralash algoritmlari va tanlash orqali saralash

### Bobning maqsadi

Ushbu bobda saralash tushunchasi, saralash algoritmlarini baholash mezonlari va tanlash orqali saralash (Selection Sort) algoritmi o‘rganiladi. Algoritmning ishlash bosqichlari, C++ tilidagi dasturiy realizatsiyasi, taqqoslashlar va o‘rin almashtirishlar soni tahlil qilinadi.

Bob yakunida talaba massivni o‘sish yoki kamayish tartibida saralay olishi, Selection Sort algoritmining ishlash prinsipini tushuntirishi hamda uning vaqt va xotira murakkabligini aniqlashi kerak.

### 4.1. Saralash tushunchasi va uning vazifasi

**Saralash (sorting)** — ma’lumotlar elementlarini ma’lum bir tartib bo‘yicha joylashtirish jarayonidir. Odatda sonlar o‘sish yoki kamayish tartibida, matnlar esa alifbo tartibida saralanadi.

Masalan, quyidagi massiv o‘sish tartibida saralanmagan:

```text
8  3  6  1  9  2
```

O‘sish tartibida saralangandan keyin:

```text
1  2  3  6  8  9
```

Kamayish tartibida saralanganda esa:

```text
9  8  6  3  2  1
```

Saralash quyidagi vazifalarni bajarishda muhim:

- ma’lumotlarni tartibli ko‘rinishda taqdim etish;
- kerakli elementni qidirishni qulaylashtirish;
- eng kichik yoki eng katta qiymatlarni aniqlash;
- statistik va tahliliy ma’lumotlarni qayta ishlash;
- keyingi algoritmlarning ishlashi uchun ma’lumotlarni tayyorlash.

Saralashda elementlarning qiymati o‘zgarmaydi, faqat ularning massivdagi joylashish tartibi o‘zgaradi. Masalan, `{4, 1, 3}` massivini saralash natijasida `{1, 3, 4}` hosil bo‘ladi; elementlar yo‘qolmaydi va yangilari qo‘shilmaydi.

Saralash mezoni oldindan belgilanadi. Ushbu bobdagi asosiy misollarda butun sonlar o‘sish tartibida saralanadi. Kamayish tartibiga o‘tish uchun taqqoslash shartini mos ravishda o‘zgartirish kifoya.

### 4.2. Saralash algoritmlarini baholash mezonlari

Saralash algoritmlarini taqqoslashda bir nechta mezon hisobga olinadi.

**1. Vaqt murakkabligi.** Algoritm kirish ma’lumotlari hajmi ortganda qancha amal bajarishini ifodalaydi. U odatda O notatsiyasi bilan baholanadi.

**2. Xotira murakkabligi.** Saralash uchun dastlabki massivdan tashqari qancha qo‘shimcha xotira talab qilinishini ko‘rsatadi.

**3. Taqqoslashlar soni.** Algoritm elementlarning qiymatlarini bir-biri bilan necha marta solishtirishini bildiradi.

**4. O‘rin almashtirishlar soni.** Massivdagi ikki elementning joyi necha marta almashtirilishini ifodalaydi. Ayrim algoritmlarda elementni siljitish amallari ham alohida hisoblanadi.

**5. Barqarorlik (stability).** Qiymati teng bo‘lgan elementlarning dastlabki o‘zaro tartibi saralashdan keyin ham saqlansa, algoritm barqaror deyiladi. Masalan, bir xil bahoga ega ikki talaba yozuvi dastlab qaysi tartibda turgan bo‘lsa, saralashdan keyin ham shu tartibda qolishi barqarorlikni anglatadi.

**6. Joyida saralash (in-place sorting).** Algoritm elementlarni asosan dastlabki massivning o‘zida tartibga keltirsa va katta qo‘shimcha massiv talab qilmasa, u joyida saralash deb ataladi.

Ushbu mezonlar algoritmning turli sharoitlarda qanchalik qulay ekanini aniqlashga yordam beradi. Faqat vaqt murakkabligiga qarab xulosa chiqarish yetarli emas: xotira talabi, barqarorlik va amaliy maqsad ham muhim bo‘lishi mumkin.

### 4.3. Tanlash orqali saralash (Selection Sort) algoritmi

**Selection Sort** — massivning saralanmagan qismidan eng kichik elementni topib, uni shu qismning birinchi elementi bilan almashtirish orqali ishlaydigan saralash algoritmidir.

Algoritm massivni shartli ravishda ikki qismga ajratadi:

- chap tomondagi saralangan qism;
- o‘ng tomondagi hali saralanmagan qism.

Dastlab saralangan qism bo‘sh bo‘ladi. Har bir bosqichda saralanmagan qismdagi eng kichik element topiladi va uning o‘rni joriy chegaradagi element bilan almashtiriladi. Natijada saralangan qism bitta elementga kengayadi.

**Ishlash bosqichlari**

Quyidagi massivni ko‘rib chiqamiz:

```text
29  10  14  37  13
```

1-bosqich. Butun massivdan eng kichik qiymat — 10 topiladi. U birinchi element 29 bilan almashtiriladi:

```text
10  29  14  37  13
```

2-bosqich. Birinchi element endi saralangan. Qolgan qismdan eng kichik qiymat — 13 topiladi va 29 bilan almashtiriladi:

```text
10  13  14  37  29
```

3-bosqich. Qolgan qism `14  37  29`. Eng kichik qiymat 14 bo‘lib, u allaqachon o‘z joyida:

```text
10  13  14  37  29
```

4-bosqich. Oxirgi saralanmagan qism `37  29`. Eng kichik qiymat 29 topilib, 37 bilan almashtiriladi:

```text
10  13  14  29  37
```

Natijada massiv o‘sish tartibida saralandi.

**Algoritmning umumiy qadamlari**

1. Massivning birinchi elementini saralanmagan qismning boshlanishi deb belgilang.
2. Shu elementdan boshlab massiv oxirigacha eng kichik element indeksini toping.
3. Topilgan eng kichik elementni saralanmagan qismning birinchi elementi bilan almashtiring.
4. Saralangan qism chegarasini bir pozitsiyaga o‘ngga suring.
5. Saralanmagan qismda bitta element qolguncha jarayonni takrorlang.

Psevdokod:

```text
i = 0 dan n - 2 gacha:
    minIndex = i
    j = i + 1 dan n - 1 gacha:
        agar a[j] < a[minIndex] bo‘lsa:
            minIndex = j
    a[i] va a[minIndex] o‘rnini almashtir
```

Bu algoritmda `minIndex` eng kichik elementning indeksini saqlaydi. Har bir tashqi sikl bosqichida ichki sikl saralanmagan qismni to‘liq tekshiradi.

### 4.4. Selection Sort algoritmining C++ dasturiy realizatsiyasi

Quyidagi dastur foydalanuvchidan massiv elementlarini qabul qiladi, Selection Sort yordamida o‘sish tartibida saralaydi va natijani ekranga chiqaradi.

**1-misol. Selection Sort algoritmi**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int N = 5;
    int a[N];

    cout << "5 ta son kiriting:\n";
    for (int i = 0; i < N; i++) {
        cin >> a[i];
    }

    for (int i = 0; i < N - 1; i++) {
        int minIndex = i;

        for (int j = i + 1; j < N; j++) {
            if (a[j] < a[minIndex]) {
                minIndex = j;
            }
        }

        if (minIndex != i) {
            int temp = a[i];
            a[i] = a[minIndex];
            a[minIndex] = temp;
        }
    }

    cout << "Saralangan massiv: ";
    for (int i = 0; i < N; i++) {
        cout << a[i] << " ";
    }
    cout << '\n';

    return 0;
}
```

Kiritish:

```text
29 10 14 37 13
```

Natija:

```text
Saralangan massiv: 10 13 14 29 37
```

**Dastur izohi**

- `N` massivdagi elementlar sonini belgilaydi.
- Birinchi `for` sikli massiv elementlarini kiritadi.
- Tashqi sikldagi `i` saralanmagan qismning boshlanish indeksini bildiradi.
- `minIndex` dastlab `i` ga teng bo‘ladi; ichki sikl undan keyingi elementlarni tekshiradi.
- Agar `a[j] < a[minIndex]` bo‘lsa, eng kichik elementning yangi indeksi saqlanadi.
- Ichki sikl tugagach, eng kichik element `a[i]` bilan almashtiriladi.
- Oxirgi sikl saralangan massivni chiqaradi.

O‘rin almashtirish uchun `temp` vaqtinchalik o‘zgaruvchisidan foydalaniladi. Avval `a[i]` qiymati saqlanadi, keyin `a[minIndex]` qiymati `a[i]` ga yoziladi va saqlangan qiymat ikkinchi elementga beriladi.

C++ tilida `std::swap(a[i], a[minIndex])` funksiyasidan ham foydalanish mumkin. Ushbu misolda esa o‘rin almashtirish jarayoni tushunarli bo‘lishi uchun alohida ko‘rsatilgan.

**2-misol. Kamayish tartibida saralash**

Selection Sort algoritmini kamayish tartibida ishlatish uchun eng kichik element o‘rniga eng katta element indeksini qidirish kerak. Buning uchun taqqoslash sharti `>` bo‘ladi:

```cpp
if (a[j] > a[maxIndex]) {
    maxIndex = j;
}
```

Bu holatda `maxIndex` o‘zgaruvchisi eng katta element indeksini saqlaydi. Sikllarning qolgan tuzilishi o‘zgarmaydi.

### 4.5. Taqqoslashlar va o‘rin almashtirishlar sonini hisoblash

Selection Sort algoritmining muhim xususiyati — taqqoslashlar soni massiv elementlarining dastlabki tartibiga bog‘liq emas. Har bir bosqichda saralanmagan qism to‘liq tekshiriladi.

Agar massivda `n` ta element bo‘lsa, taqqoslashlar soni quyidagicha aniqlanadi:

- birinchi bosqichda: `n - 1` ta taqqoslash;
- ikkinchi bosqichda: `n - 2` ta taqqoslash;
- uchinchi bosqichda: `n - 3` ta taqqoslash;
- oxirgi bosqichda: 1 ta taqqoslash.

Jami taqqoslashlar soni:

```text
C(n) = (n - 1) + (n - 2) + ... + 2 + 1
C(n) = n * (n - 1) / 2
```

Demak, taqqoslashlar soni kvadratik tartibda o‘sadi va algoritmning vaqt murakkabligi eng yaxshi, o‘rtacha hamda eng yomon holatlarda ham **O(n²)** bo‘ladi.

Masalan, `n = 5` bo‘lsa:

```text
C(5) = 4 + 3 + 2 + 1 = 10
```

Demak, 5 ta elementli massivda Selection Sort 10 ta element taqqoslashini bajaradi.

**O‘rin almashtirishlar soni**

Har bir tashqi sikl bosqichida ko‘pi bilan bitta o‘rin almashtirish bajariladi. Tashqi sikl `n - 1` marta ishlagani sababli haqiqiy o‘rin almashtirishlar soni ko‘pi bilan `n - 1` ta bo‘ladi.

Agar eng kichik element joriy pozitsiyada turgan bo‘lsa, almashtirish shart emas. Shu sababli yuqoridagi dasturda `minIndex != i` tekshiruvi ishlatilgan. Ushbu tekshiruv keraksiz o‘z-o‘zini almashtirish amallarini oldini oladi.

**3-misol. Taqqoslashlar va almashtirishlar sonini hisoblash**

Quyidagi dastur Selection Sort jarayonida bajarilgan taqqoslashlar va haqiqiy o‘rin almashtirishlar sonini hisoblaydi:

```cpp
#include <iostream>
using namespace std;

int main() {
    const int N = 5;
    int a[N] = {29, 10, 14, 37, 13};

    int comparisons = 0;
    int swaps = 0;

    for (int i = 0; i < N - 1; i++) {
        int minIndex = i;

        for (int j = i + 1; j < N; j++) {
            comparisons++;

            if (a[j] < a[minIndex]) {
                minIndex = j;
            }
        }

        if (minIndex != i) {
            int temp = a[i];
            a[i] = a[minIndex];
            a[minIndex] = temp;
            swaps++;
        }
    }

    cout << "Taqqoslashlar soni: " << comparisons << '\n';
    cout << "O'rin almashtirishlar soni: " << swaps << '\n';

    cout << "Natija: ";
    for (int i = 0; i < N; i++) {
        cout << a[i] << " ";
    }
    cout << '\n';

    return 0;
}
```

Natija:

```text
Taqqoslashlar soni: 10
O'rin almashtirishlar soni: 3
Natija: 10 13 14 29 37
```

Taqqoslashlar soni 10 ga teng bo‘lishi `n(n - 1)/2` formulasi bilan mos keladi. O‘rin almashtirishlar soni esa aynan ushbu kirish ketma-ketligi uchun 3 ta bo‘ldi; boshqa boshlang‘ich tartibda bu son o‘zgarishi mumkin.

**Selection Sort algoritmining murakkabligi**

| Ko‘rsatkich                            | Qiymat yoki xususiyat                 |
| -------------------------------------- | ------------------------------------- |
| Eng yaxshi holatdagi vaqt murakkabligi | O(n²)                                 |
| O‘rtacha holatdagi vaqt murakkabligi   | O(n²)                                 |
| Eng yomon holatdagi vaqt murakkabligi  | O(n²)                                 |
| Taqqoslashlar soni                     | n(n - 1) / 2                          |
| O‘rin almashtirishlar soni             | Ko‘pi bilan n - 1                     |
| Qo‘shimcha xotira murakkabligi         | O(1)                                  |
| Barqarorlik                            | Odatdagi realizatsiyasi barqaror emas |
| Saralash turi                          | Joyida saralash                       |

Selection Sort massiv allaqachon saralangan bo‘lsa ham saralanmagan qismlarni tekshirishda davom etadi. Shuning uchun uning eng yaxshi holatdagi vaqt murakkabligi ham O(n²) bo‘lib qoladi.

Algoritmning qo‘shimcha xotira talabi O(1), chunki u massivdan tashqari faqat `i`, `j`, `minIndex` va `temp` kabi doimiy sondagi o‘zgaruvchilardan foydalanadi.

Odatdagi Selection Sort realizatsiyasi barqaror emas. Sababi, uzoqdagi eng kichik elementni joriy element bilan almashtirish teng qiymatli elementlarning dastlabki tartibini o‘zgartirib yuborishi mumkin.

### Bob bo‘yicha xulosa

Saralash ma’lumotlarni belgilangan tartibda joylashtirish jarayonidir. Saralash algoritmlari vaqt va xotira murakkabligi, taqqoslashlar soni, o‘rin almashtirishlar soni, barqarorlik va joyida ishlash kabi mezonlar asosida baholanadi.

Selection Sort algoritmi har bir bosqichda saralanmagan qismdagi eng kichik elementni topib, uni shu qismning birinchi elementi bilan almashtiradi. C++ tilida bu jarayon ichma-ich sikllar, indeks o‘zgaruvchisi va vaqtinchalik o‘zgaruvchi yordamida amalga oshiriladi.

Agar massivda `n` ta element bo‘lsa, Selection Sort bajaradigan taqqoslashlar soni `n(n - 1)/2` ga teng. Shu sababli uning vaqt murakkabligi barcha holatlarda O(n²), qo‘shimcha xotira murakkabligi esa O(1) bo‘ladi. Algoritm ko‘pi bilan `n - 1` ta haqiqiy o‘rin almashtirish bajaradi.

### Nazorat savollari

1. Saralash deganda nima tushuniladi?
2. Saralash algoritmlarini baholashda qaysi mezonlar hisobga olinadi?
3. Selection Sort algoritmining asosiy ishlash prinsipi nimadan iborat?
4. `n` ta element uchun taqqoslashlar soni qanday formula bilan aniqlanadi?
5. Selection Sort algoritmining eng yaxshi va eng yomon holatlardagi vaqt murakkabligi qanday?
6. Odatdagi Selection Sort realizatsiyasi nima sababdan barqaror hisoblanmaydi?

### Amaliy topshiriqlar

**1-topshiriq.** 8 ta butun son qabul qiladigan va ularni Selection Sort yordamida o‘sish tartibida saralaydigan dastur tuzing.

**2-topshiriq.** 10 ta butun sonni kamayish tartibida saralovchi Selection Sort dasturini yozing. Taqqoslash shartida qanday o‘zgarish qilganingizni izohlang.

**3-topshiriq.** `{12, 5, 8, 3, 15, 1}` massivini Selection Sort yordamida saralang. Har bir bosqichdan keyingi massiv holatini yozing.

**4-topshiriq.** `n = 6`, `n = 10` va `n = 20` qiymatlari uchun Selection Sort taqqoslashlar sonini `n(n - 1)/2` formulasi yordamida hisoblang.

**5-topshiriq.** 3-misol dasturini o‘zgartiring: taqqoslashlar soni, o‘rin almashtirishlar soni va saralangan massivni alohida chiqaring.

**6-topshiriq.** Odatdagi Selection Sort algoritmida teng qiymatli elementlarning dastlabki tartibi o‘zgarishi mumkin bo‘lgan misol tuzing. Bu holat barqarorlik tushunchasi bilan qanday bog‘liqligini izohlang.

## 5-bob. Qo‘yish va pufakcha saralash algoritmlari

### Bobning maqsadi

Ushbu bobda qo‘yish orqali saralash (Insertion Sort) va pufakcha saralash (Bubble Sort) algoritmlarining ishlash prinsiplari, C++ tilidagi realizatsiyasi hamda turli boshlang‘ich tartibdagi massivlarda ishlash xususiyatlari o‘rganiladi.

Bob yakunida talaba ikkala algoritmni mustaqil dasturlay olishi, ularning taqqoslash va siljitish amallarini izohlashi, vaqt va qo‘shimcha xotira murakkabligini aniqlashi hamda Selection Sort bilan dastlabki taqqoslashni amalga oshirishi kerak.

### 5.1. Qo‘yish orqali saralash (Insertion Sort) algoritmi

**Insertion Sort** — massiv elementlarini bittadan ko‘rib chiqib, har bir yangi elementni undan oldin joylashgan saralangan qismdagi mos o‘rniga joylashtirish orqali ishlaydigan algoritmdir.

U kundalik hayotdagi tartiblash jarayoniga o‘xshaydi: masalan, qo‘ldagi kartalarni qiymati bo‘yicha tartiblayotganda yangi kartani oldingi kartalar orasidagi mos joyga qo‘yamiz.

Algoritm massivni ikki qism sifatida qaraydi:

- chap tomondagi saralangan qism;
- o‘ng tomondagi hali ko‘rib chiqilmagan qism.

Dastlab birinchi elementning o‘zi saralangan qism hisoblanadi. Keyin ikkinchi element olinadi va chap tomondagi qismga joylashtiriladi. Jarayon massiv oxirigacha davom etadi.

**Ishlash bosqichlari**

Quyidagi massivni o‘sish tartibida saralaymiz:

```text
5  2  4  6  1  3
```

1-bosqich. Birinchi element 5 saralangan qismni tashkil etadi. Keyingi element 2 olinadi. 5 undan katta bo‘lgani uchun o‘ngga siljitiladi va 2 boshiga joylashtiriladi:

```text
2  5  4  6  1  3
```

2-bosqich. Keyingi element 4 olinadi. 5 o‘ngga siljitiladi, 4 esa 2 dan keyin joylashadi:

```text
2  4  5  6  1  3
```

3-bosqich. 6 soni saralangan qismning oxirida turishi kerak. Hech qanday siljitish talab qilinmaydi:

```text
2  4  5  6  1  3
```

4-bosqich. 1 olinadi. 6, 5, 4 va 2 o‘ngga siljitilib, 1 boshiga qo‘yiladi:

```text
1  2  4  5  6  3
```

5-bosqich. 3 olinadi. 6, 5 va 4 o‘ngga siljitiladi, 3 esa 2 dan keyin joylashtiriladi:

```text
1  2  3  4  5  6
```

Natijada massiv o‘sish tartibida saralandi.

**Algoritmning umumiy qadamlari**

1. Ikkinchi elementdan boshlab har bir elementni navbat bilan tanlang.
2. Tanlangan qiymatni vaqtincha `key` o‘zgaruvchisida saqlang.
3. Uning chap tomonidagi elementlarni tekshiring.
4. `key` dan katta elementlarni bir pozitsiyaga o‘ngga siljiting.
5. Bo‘shagan mos pozitsiyaga `key` qiymatini joylashtiring.
6. Massiv oxirigacha davom eting.

Psevdokod:

```text
i = 1 dan n - 1 gacha:
    key = a[i]
    j = i - 1

    j >= 0 va a[j] > key bo‘lganda:
        a[j + 1] = a[j]
        j = j - 1

    a[j + 1] = key
```

Bu algoritmda elementlar o‘zaro bevosita almashtirilmaydi; katta elementlar o‘ngga siljitiladi va tanlangan qiymat bo‘shagan joyga yoziladi.

### 5.2. Insertion Sort algoritmining C++ dasturiy realizatsiyasi

**1-misol. Insertion Sort yordamida massivni saralash**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int N = 6;
    int a[N] = {5, 2, 4, 6, 1, 3};

    for (int i = 1; i < N; i++) {
        int key = a[i];
        int j = i - 1;

        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }

        a[j + 1] = key;
    }

    cout << "Saralangan massiv: ";
    for (int i = 0; i < N; i++) {
        cout << a[i] << " ";
    }
    cout << '\n';

    return 0;
}
```

Natija:

```text
Saralangan massiv: 1 2 3 4 5 6
```

**Dastur izohi**

- Tashqi sikl `i = 1` dan boshlanadi, chunki bitta elementli qism saralangan deb olinadi.
- `key` joriy joylashtirilayotgan qiymatni saqlaydi.
- `j` saralangan qismning oxirgi indeksidan boshlab chapga qarab yuradi.
- `a[j] > key` bo‘lsa, katta element `a[j + 1]` joyiga siljitiladi.
- Sikl tugagach, `key` qiymati `a[j + 1]` pozitsiyasiga yoziladi.

**Muhim:** `while` shartida avval `j >= 0` tekshirilishi kerak. C++ tilida `&&` operatori chapdan o‘ngga qisqa tutashuv bilan ishlaydi: agar `j >= 0` yolg‘on bo‘lsa, `a[j]` ifodasi hisoblanmaydi. Bu massiv chegarasidan tashqariga murojaat qilishning oldini oladi.

**2-misol. Foydalanuvchi kiritgan sonlarni saralash**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int N = 5;
    int a[N];

    cout << "5 ta son kiriting:\n";
    for (int i = 0; i < N; i++) {
        cin >> a[i];
    }

    for (int i = 1; i < N; i++) {
        int key = a[i];
        int j = i - 1;

        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }

        a[j + 1] = key;
    }

    cout << "O'sish tartibida: ";
    for (int i = 0; i < N; i++) {
        cout << a[i] << " ";
    }
    cout << '\n';

    return 0;
}
```

Masalan, kiritish `9 4 7 1 5` bo‘lsa, natija quyidagicha bo‘ladi:

```text
O'sish tartibida: 1 4 5 7 9
```

Kamayish tartibida saralash uchun `a[j] > key` shartini `a[j] < key` ko‘rinishiga almashtirish mumkin. Bunda `key` dan kichik elementlar o‘ngga siljitiladi.

**Insertion Sort murakkabligi**

| Ko‘rsatkich                            | Qiymat yoki xususiyat |
| -------------------------------------- | --------------------- |
| Eng yaxshi holatdagi vaqt murakkabligi | O(n)                  |
| O‘rtacha holatdagi vaqt murakkabligi   | O(n²)                 |
| Eng yomon holatdagi vaqt murakkabligi  | O(n²)                 |
| Qo‘shimcha xotira murakkabligi         | O(1)                  |
| Barqarorlik                            | Barqaror              |
| Saralash turi                          | Joyida saralash       |

Eng yaxshi holat massiv avvaldan o‘sish tartibida bo‘lganda yuz beradi. Har bir `key` uchun `while` sharti bir marta tekshiriladi va siljitish bajarilmaydi. Shu sababli bajarilish vaqti O(n) bo‘ladi.

Eng yomon holat massiv kamayish tartibida bo‘lganda yuz beradi. Har bir yangi element oldingi barcha elementlardan kichik bo‘lib, ularning barchasini siljitish talab etiladi. Siljitishlar soni taxminan `n(n - 1)/2` ga teng bo‘ladi va vaqt murakkabligi O(n²) bo‘ladi.

Insertion Sort barqaror, chunki kodda faqat `a[j] > key` sharti ishlatilgan. Qiymatlar teng bo‘lsa, oldingi element o‘ngga siljitilmaydi va teng qiymatli elementlarning o‘zaro dastlabki tartibi saqlanadi.

### 5.3. Pufakcha saralash (Bubble Sort) algoritmi

**Bubble Sort** — massivdagi yonma-yon turgan elementlarni taqqoslab, tartib buzilgan bo‘lsa ularning o‘rnini almashtirish orqali ishlaydigan saralash algoritmidir.

O‘sish tartibida saralashda agar chapdagi element o‘ngdagidan katta bo‘lsa, ular almashtiriladi. Har bir to‘liq o‘tishda katta qiymatlardan biri massivning o‘ng chetiga siljib boradi. Shu sababli algoritm “pufakcha” saralash deb ataladi.

**Ishlash bosqichlari**

Quyidagi massivni ko‘rib chiqamiz:

```text
5  1  4  2  8
```

1-o‘tish:

- 5 va 1 taqqoslanadi, almashtiriladi: `1 5 4 2 8`
- 5 va 4 taqqoslanadi, almashtiriladi: `1 4 5 2 8`
- 5 va 2 taqqoslanadi, almashtiriladi: `1 4 2 5 8`
- 5 va 8 taqqoslanadi, almashtirish kerak emas: `1 4 2 5 8`

Birinchi o‘tishdan keyin eng katta element 8 oxirgi pozitsiyada turadi.

2-o‘tish:

- 1 va 4 tartibda, almashtirish yo‘q.
- 4 va 2 almashtiriladi: `1 2 4 5 8`
- 4 va 5 tartibda, almashtirish yo‘q.

3-o‘tishda ham tartib buzilishi topilmaydi. Agar algoritm hech qanday almashtirish bo‘lmagan o‘tishni aniqlasa, massiv saralanganini bilib, ishni erta yakunlashi mumkin.

**Algoritmning umumiy qadamlari**

1. Massiv boshidan yonma-yon elementlarni taqqoslang.
2. Chapdagi element o‘ngdagidan katta bo‘lsa, ularning o‘rnini almashtiring.
3. Birinchi o‘tish tugagach, eng katta element oxirgi pozitsiyaga joylashadi.
4. Keyingi o‘tishlarda oxirgi saralangan pozitsiyani qayta tekshirmang.
5. Almashtirish bo‘lmagan o‘tish yuz bersa, algoritmni to‘xtating.

### 5.4. Bubble Sort algoritmining C++ dasturiy realizatsiyasi

**3-misol. Erta to‘xtash imkoniyatiga ega Bubble Sort**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int N = 5;
    int a[N] = {5, 1, 4, 2, 8};

    for (int i = 0; i < N - 1; i++) {
        bool swapped = false;

        for (int j = 0; j < N - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp;

                swapped = true;
            }
        }

        if (!swapped) {
            break;
        }
    }

    cout << "Saralangan massiv: ";
    for (int i = 0; i < N; i++) {
        cout << a[i] << " ";
    }
    cout << '\n';

    return 0;
}
```

Natija:

```text
Saralangan massiv: 1 2 4 5 8
```

**Dastur izohi**

- Tashqi sikl saralash o‘tishlarini boshqaradi.
- Ichki sikl yonma-yon elementlarni taqqoslaydi.
- `a[j] > a[j + 1]` bo‘lsa, elementlar o‘rni almashtiriladi.
- Har bir o‘tish boshida `swapped = false` qilib belgilanadi.
- Kamida bitta almashtirish bajarilsa, `swapped = true` bo‘ladi.
- Agar o‘tish davomida almashtirish bo‘lmasa, `break` orqali sikl to‘xtatiladi.

**Muhim:** ichki sikl chegarasidagi `N - 1 - i` ifodasiga e’tibor bering. Har bir o‘tishdan keyin massivning oxirida yana bitta element o‘zining yakuniy joyiga keladi. Shu sababli keyingi o‘tishda bu qismni qayta tekshirish shart emas.

**4-misol. Bubble Sort uchun taqqoslash va almashtirishlarni sanash**

```cpp
#include <iostream>
using namespace std;

int main() {
    const int N = 5;
    int a[N] = {5, 1, 4, 2, 8};

    int comparisons = 0;
    int swaps = 0;

    for (int i = 0; i < N - 1; i++) {
        bool swapped = false;

        for (int j = 0; j < N - 1 - i; j++) {
            comparisons++;

            if (a[j] > a[j + 1]) {
                int temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp;

                swaps++;
                swapped = true;
            }
        }

        if (!swapped) {
            break;
        }
    }

    cout << "Taqqoslashlar soni: " << comparisons << '\n';
    cout << "Almashtirishlar soni: " << swaps << '\n';

    cout << "Natija: ";
    for (int i = 0; i < N; i++) {
        cout << a[i] << " ";
    }
    cout << '\n';

    return 0;
}
```

Natija:

```text
Taqqoslashlar soni: 9
Almashtirishlar soni: 4
Natija: 1 2 4 5 8
```

Bu misolda 1-o‘tishda 4 ta, 2-o‘tishda 3 ta, 3-o‘tishda 2 ta taqqoslash bajariladi. Uchinchi o‘tishda almashtirish bo‘lmagani uchun algoritm to‘xtaydi. Jami taqqoslashlar soni 4 + 3 + 2 = 9 ta.

Agar erta to‘xtash tekshiruvi bo‘lmaganida, standart optimallashtirilmagan variant barcha o‘tishlarni bajarib, `n(n - 1)/2` ta taqqoslash amalga oshirgan bo‘lardi.

**Bubble Sort murakkabligi**

| Ko‘rsatkich                                                  | Qiymat yoki xususiyat |
| ------------------------------------------------------------ | --------------------- |
| Eng yaxshi holatdagi vaqt murakkabligi (erta to‘xtash bilan) | O(n)                  |
| O‘rtacha holatdagi vaqt murakkabligi                         | O(n²)                 |
| Eng yomon holatdagi vaqt murakkabligi                        | O(n²)                 |
| Qo‘shimcha xotira murakkabligi                               | O(1)                  |
| Barqarorlik                                                  | Barqaror              |
| Saralash turi                                                | Joyida saralash       |

Eng yaxshi holatda massiv avvaldan saralangan bo‘ladi. Birinchi o‘tishda `n - 1` ta taqqoslash bajariladi, almashtirish bo‘lmaydi va algoritm to‘xtaydi. Shu sababli vaqt murakkabligi O(n).

Eng yomon holatda, masalan, massiv kamayish tartibida berilganda, ko‘p sonli taqqoslash va almashtirishlar talab qilinadi. Vaqt murakkabligi O(n²) bo‘ladi.

Bubble Sort barqaror hisoblanadi, chunki teng qiymatli elementlar `a[j] > a[j + 1]` sharti bilan almashtirilmaydi. Demak, teng elementlarning dastlabki nisbiy tartibi saqlanadi.

### 5.5. Algoritmlarning turli kirish ma’lumotlaridagi ishlash xususiyatlari

Saralash algoritmlarining ishlash tezligi massivning boshlang‘ich tartibiga bog‘liq bo‘lishi mumkin. Insertion Sort va erta to‘xtashli Bubble Sort deyarli saralangan massivlarda samarali ishlaydi. Selection Sort esa massivning boshlang‘ich tartibidan qat’i nazar, saralanmagan qismni to‘liq tekshiradi.

Quyidagi jadvalda uchta algoritmning umumiy xususiyatlari taqqoslangan:

| Mezon             | Selection Sort          | Insertion Sort         | Bubble Sort                         |
| ----------------- | ----------------------- | ---------------------- | ----------------------------------- |
| Eng yaxshi vaqt   | O(n²)                   | O(n)                   | O(n), erta to‘xtash bilan           |
| O‘rtacha vaqt     | O(n²)                   | O(n²)                  | O(n²)                               |
| Eng yomon vaqt    | O(n²)                   | O(n²)                  | O(n²)                               |
| Qo‘shimcha xotira | O(1)                    | O(1)                   | O(1)                                |
| Barqarorlik       | Odatdagi variantda yo‘q | Bor                    | Bor                                 |
| Asosiy amal       | Minimumni tanlash       | Elementlarni siljitish | Yonma-yon elementlarni almashtirish |

**Boshlang‘ich tartibning ta’siri**

1. **Massiv avvaldan o‘sish tartibida bo‘lsa.** Insertion Sort har bir elementni bir marta tekshiradi va siljitish bajarmaydi. Erta to‘xtashli Bubble Sort ham birinchi o‘tishdayoq almashtirish bo‘lmaganini aniqlaydi. Selection Sort esa baribir barcha rejalashtirilgan taqqoslashlarni bajaradi.
2. **Massiv kamayish tartibida bo‘lsa.** Insertion Sort yangi elementni saralangan qismning boshiga joylashtirish uchun ko‘p elementlarni siljitadi. Bubble Sort ko‘p yonma-yon almashtirishlarni bajaradi. Selection Sort esa har doimgidek bir xil miqdordagi taqqoslashlarni bajaradi.
3. **Massiv tasodifiy tartibda bo‘lsa.** Insertion Sort va Bubble Sort uchun taqqoslash va siljitish yoki almashtirish amallari soni odatda kvadratik tartibda o‘sadi. Selection Sort taqqoslashlari esa boshlang‘ich tartibga bog‘liq emas.

**5-misol. Uch algoritm uchun boshlang‘ich holatni tahlil qilish**

Quyidagi uchta massivni ko‘rib chiqing:

```text
A: 1 2 3 4 5   (o‘sish tartibida)
B: 5 4 3 2 1   (kamayish tartibida)
C: 3 1 5 2 4   (aralash tartibda)
```

Har bir massivni uchta algoritm yordamida saralang. Bajarilgan taqqoslashlar, siljitishlar va o‘rin almashtirishlar sonini alohida hisoblang. Natijalarni quyidagi jadvalga yozing:

| Massiv | Algoritm       | Taqqoslashlar | Siljitishlar yoki almashtirishlar |
| ------ | -------------- | ------------- | --------------------------------- |
| A      | Insertion Sort |               |                                   |
| A      | Bubble Sort    |               |                                   |
| A      | Selection Sort |               |                                   |
| B      | Insertion Sort |               |                                   |
| B      | Bubble Sort    |               |                                   |
| B      | Selection Sort |               |                                   |
| C      | Insertion Sort |               |                                   |
| C      | Bubble Sort    |               |                                   |
| C      | Selection Sort |               |                                   |

Ushbu tajriba algoritmlarning nazariy murakkabligini amaliy kuzatish bilan bog‘lashga yordam beradi. Tajriba natijalari massiv hajmi, dastur realizatsiyasi va hisoblanayotgan amal turiga bog‘liq ekanini unutmang.

### Bob bo‘yicha xulosa

Insertion Sort algoritmi elementlarni bittadan tanlab, saralangan qismdagi mos joyiga joylashtiradi. Bunda undan katta elementlar o‘ngga siljitiladi. Algoritm avvaldan saralangan yoki deyarli saralangan massivlarda samarali ishlashi mumkin. Uning eng yaxshi vaqt murakkabligi O(n), o‘rtacha va eng yomon holatdagi murakkabligi O(n²) dir.

Bubble Sort algoritmi yonma-yon elementlarni taqqoslaydi va tartib buzilgan bo‘lsa ularning o‘rnini almashtiradi. Har bir o‘tishdan keyin katta qiymatlardan biri massivning oxiriga joylashadi. Almashtirish bo‘lmagan o‘tishda algoritmni to‘xtatish orqali eng yaxshi holatdagi murakkablik O(n) ga tushadi. O‘rtacha va eng yomon holatlarda murakkablik O(n²) bo‘ladi.

Insertion Sort ham, Bubble Sort ham qo‘shimcha O(1) xotiradan foydalanadi va odatdagi realizatsiyalarida barqaror hisoblanadi. Ularning ishlash xususiyatlarini Selection Sort bilan taqqoslash keyingi bobdagi samaradorlik tahlili uchun asos bo‘ladi.

### Nazorat savollari

1. Insertion Sort algoritmining asosiy ishlash prinsipi nimadan iborat?
2. `key` o‘zgaruvchisi qanday vazifani bajaradi?
3. Insertion Sort ning eng yomon holatdagi vaqt murakkabligi qanday?
4. Bubble Sort algoritmi qanday ishlaydi?
5. `swapped` o‘zgaruvchisi nima uchun kerak?
6. Qaysi algoritm avvaldan saralangan massivda kamroq amal bajaradi: Selection Sort, Insertion Sort yoki erta to‘xtashli Bubble Sort?

### Amaliy topshiriqlar

**1-topshiriq.** 10 ta butun sonni qabul qilib, Insertion Sort yordamida o‘sish tartibida saralaydigan dastur tuzing.

**2-topshiriq.** `{7, 3, 5, 2, 9, 1}` massivini Insertion Sort yordamida saralang. Har bir tashqi sikl yakunida massiv holatini yozing.

**3-topshiriq.** Insertion Sort dasturiga taqqoslashlar va siljitishlar sonini hisoblash imkoniyatini qo‘shing. Avvaldan saralangan va kamayish tartibidagi massivlar uchun natijalarni taqqoslang.

**4-topshiriq.** `{6, 2, 8, 4, 1}` massivini Bubble Sort yordamida saralang. Har bir o‘tishdan keyingi massiv holatini yozing.

**5-topshiriq.** Bubble Sort dasturida `swapped` o‘zgaruvchisini olib tashlang. Avvaldan saralangan massivda ikki variant bajaradigan taqqoslashlar sonini aniqlang va farqini izohlang.

**6-topshiriq.** Uchta massiv tayyorlang: avvaldan saralangan, teskari tartiblangan va tasodifiy tartibdagi massiv. Har birini Insertion Sort va Bubble Sort yordamida saralang. Amal hisoblagichlari natijalarini jadvalda ko‘rsating.

## 6-bob. Saralash algoritmlarining samaradorligini taqqoslash va amaliy mashg‘ulotlar

### Bobning maqsadi

Ushbu bobda Selection Sort, Insertion Sort va Bubble Sort algoritmlarining samaradorligi yagona mezonlar asosida taqqoslanadi. Taqqoslashlar, o‘rin almashtirishlar va siljitishlar soni hisoblanadi. Kirish ma’lumotlari hajmi ortishining algoritm bajaradigan amallar soniga ta’siri o‘rganiladi hamda uchta algoritmni C++ dasturida tajriba orqali tekshirish ko‘rib chiqiladi.

Bob yakunida talaba uchta saralash algoritmini mustaqil dasturlay olishi, ularning amallar sonini hisoblay olishi, natijalarni jadval va xulosa ko‘rinishida tahlil qilishi hamda algoritm tanlashni asoslay olishi kerak.

### 6.1. Uchta saralash algoritmining amallar soni bo‘yicha qiyosiy tahlili

Saralash algoritmlarining samaradorligi ikki asosiy ko‘rsatkich bilan baholanadi: element qiymatlarini taqqoslashlar soni va elementlar joyini o‘zgartirish amallari, ya’ni o‘rin almashtirish yoki siljitishlar soni. 4- va 5-boblarda bu ko‘rsatkichlar har bir algoritm uchun alohida hisoblandi. Quyidagi jadval ularni umumlashtiradi:

| Ko‘rsatkich                      | Selection Sort                          | Insertion Sort                   | Bubble Sort (erta to‘xtash bilan)           |
| -------------------------------- | --------------------------------------- | -------------------------------- | ------------------------------------------- |
| Taqqoslashlar, eng yaxshi holat  | $n(n-1)/2$                              | $n-1$                            | $n-1$                                       |
| Taqqoslashlar, eng yomon holat   | $n(n-1)/2$                              | $n(n-1)/2$                       | $n(n-1)/2$                                  |
| Joy o‘zgartirish amallari        | ko‘pi bilan $n-1$ ta o‘rin almashtirish | 0 dan $n(n-1)/2$ gacha siljitish | inversiyalar soniga teng o‘rin almashtirish |
| Eng yaxshi holatdagi murakkablik | $O(n^2)$                                | $O(n)$                           | $O(n)$                                      |
| O‘rtacha va eng yomon holat      | $O(n^2)$                                | $O(n^2)$                         | $O(n^2)$                                    |
| Qo‘shimcha xotira                | $O(1)$                                  | $O(1)$                           | $O(1)$                                      |
| Barqarorlik                      | barqaror emas                           | barqaror                         | barqaror                                    |

Masalan, `n = 6` bo‘lsa, Selection Sort har doim $6 \cdot 5 / 2 = 15$ ta taqqoslash bajaradi. Insertion Sort va erta to‘xtashli Bubble Sort esa avvaldan saralangan massivda atigi 5 ta taqqoslash bilan ishni yakunlaydi.

**Inversiya** — massivda chaproqda turgan element qiymati o‘ngroqda turgan element qiymatidan katta bo‘lgan juftlik. Masalan, `3 1 2` massivida ikkita inversiya bor: `(3, 1)` va `(3, 2)`. Shuning uchun Bubble Sort bu massivni 2 ta o‘rin almashtirish bilan saralaydi. Teng elementlar inversiya hisoblanmaydi.

**Muhim:** taqqoslash hisoblagichini yozishda qaysi amal sanalayotganini oldindan belgilash kerak. Masalan, Insertion Sort dagi `j >= 0` indeks chegarasi tekshiruvi element qiymatlarini taqqoslash sifatida hisoblanmaydi. Shu sababli jadvaldagi sonlar hisoblagich kodda qayerga qo‘yilganiga qarab biroz farq qilishi mumkin.

**Kirish hajmi ortishining ta’siri**

$O(n)$ murakkablikda kirish hajmi ikki baravar oshsa, amallar soni ham taxminan ikki baravar oshadi. $O(n^2)$ murakkablikda esa amallar soni taxminan to‘rt baravar oshadi:

| $n$ | $n^2$ | $n(n-1)/2$ |
| --- | ----- | ---------- |
| 10  | 100   | 45         |
| 20  | 400   | 190        |
| 50  | 2500  | 1225       |
| 100 | 10000 | 4950       |
| 200 | 40000 | 19900      |

Oxirgi ustun Selection Sort kabi barcha juftliklarni taqqoslaydigan sikllardagi aniq taqqoslashlar sonini ko‘rsatadi. Jadvaldan ko‘rinadiki, kichik massivlarda o‘xshash ishlaydigan algoritmlar katta hajmdagi ma’lumotlarda sezilarli farq qiladi.

Nazariy murakkablik real bajarilish vaqtining aynan necha soniya bo‘lishini bildirmaydi. Amaliy vaqt protsessor, kompilyator, dastur realizatsiyasi, xotira va sinov ma’lumotlariga ham bog‘liq.

### 6.2. Uchta saralash algoritmini C++ dasturida tajriba orqali taqqoslash

Algoritmlarni adolatli taqqoslash uchun ularning har biriga bir xil boshlang‘ich massiv nusxasi berilishi kerak. Aks holda birinchi algoritm massivni saralab qo‘yadi va keyingi algoritmlar saralangan massivda sinovdan o‘tadi.

Quyidagi dastur uchta algoritmni alohida funksiyalar sifatida amalga oshiradi. Har bir funksiya taqqoslashlar soni va elementlarni o‘zgartirish amallarini hisoblaydi.

Hisoblash qoidasi:

- Selection Sort da `a[j] < a[minIndex]` qiymat taqqoslashlari va haqiqiy almashtirishlar sanaladi.
- Insertion Sort da `a[j] > key` qiymat taqqoslashlari va o‘ngga siljitishlar sanaladi. `j >= 0` indeks tekshiruvi qiymat taqqoslashiga kiritilmaydi.
- Bubble Sort da yonma-yon elementlarning qiymat taqqoslashlari va haqiqiy almashtirishlar sanaladi.

**1-misol. Uchta algoritmning amallar sonini taqqoslash**

```cpp
#include <iostream>
#include <vector>
using namespace std;

struct Natija {
    long long taqqoslash = 0;
    long long ozgartirish = 0;
};

Natija selectionSort(vector<int>& a) {
    Natija r;
    int n = static_cast<int>(a.size());

    for (int i = 0; i < n - 1; i++) {
        int minIndex = i;

        for (int j = i + 1; j < n; j++) {
            r.taqqoslash++;

            if (a[j] < a[minIndex]) {
                minIndex = j;
            }
        }

        if (minIndex != i) {
            int temp = a[i];
            a[i] = a[minIndex];
            a[minIndex] = temp;
            r.ozgartirish++;
        }
    }

    return r;
}

Natija insertionSort(vector<int>& a) {
    Natija r;
    int n = static_cast<int>(a.size());

    for (int i = 1; i < n; i++) {
        int key = a[i];
        int j = i - 1;

        while (j >= 0) {
            r.taqqoslash++;

            if (a[j] > key) {
                a[j + 1] = a[j];
                r.ozgartirish++;
                j--;
            } else {
                break;
            }
        }

        a[j + 1] = key;
    }

    return r;
}

Natija bubbleSort(vector<int>& a) {
    Natija r;
    int n = static_cast<int>(a.size());

    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;

        for (int j = 0; j < n - 1 - i; j++) {
            r.taqqoslash++;

            if (a[j] > a[j + 1]) {
                int temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp;

                r.ozgartirish++;
                swapped = true;
            }
        }

        if (!swapped) {
            break;
        }
    }

    return r;
}

void chiqar(const vector<int>& a) {
    for (int x : a) {
        cout << x << " ";
    }
    cout << '\n';
}

int main() {
    vector<int> boshlangich = {5, 1, 4, 2, 8};

    vector<int> a = boshlangich;
    vector<int> b = boshlangich;
    vector<int> c = boshlangich;

    Natija s = selectionSort(a);
    Natija i = insertionSort(b);
    Natija p = bubbleSort(c);

    cout << "Selection Sort: ";
    chiqar(a);
    cout << "Taqqoslash: " << s.taqqoslash
         << ", o'zgartirish: " << s.ozgartirish << '\n';

    cout << "Insertion Sort: ";
    chiqar(b);
    cout << "Taqqoslash: " << i.taqqoslash
         << ", siljitish: " << i.ozgartirish << '\n';

    cout << "Bubble Sort: ";
    chiqar(c);
    cout << "Taqqoslash: " << p.taqqoslash
         << ", almashtirish: " << p.ozgartirish << '\n';

    return 0;
}
```

Natija:

```text
Selection Sort: 1 2 4 5 8
Taqqoslash: 10, o'zgartirish: 2
Insertion Sort: 1 2 4 5 8
Taqqoslash: 8, siljitish: 4
Bubble Sort: 1 2 4 5 8
Taqqoslash: 9, almashtirish: 4
```

**Natijani tahlil qilish**

- Uchala algoritm ham bir xil saralangan natijani berdi.
- Selection Sort 10 ta qiymat taqqoslashini bajardi. Bu `5 × 4 / 2 = 10` formula bilan mos.
- Insertion Sort 8 ta qiymat taqqoslashini va 4 ta siljitishni bajardi.
- Bubble Sort 9 ta qiymat taqqoslashini va 4 ta o‘rin almashtirishni bajardi.

Bu sonlar aynan berilgan `{5, 1, 4, 2, 8}` massivi va yuqorida ko‘rsatilgan hisoblash qoidalari uchun olingan. Boshqa massivda natijalar o‘zgaradi. Insertion Sort dagi yakuniy `key` yozuvi ushbu dasturda siljitish hisoblagichiga kiritilmagan.

**Tajriba metodikasi**

Algoritmlarning bajarilish vaqtini ham o‘lchash mumkin. Bunda quyidagi qoidalarga rioya qilish kerak:

1. Har bir algoritmga bir xil boshlang‘ich massiv nusxasini bering.
2. Bir xil ma’lumot turi va bir xil kompilyatsiya sozlamalaridan foydalaning.
3. Kichik massivlarda vaqt o‘lchovi juda qisqa bo‘lishi mumkin; shu sababli bir necha marta takroriy sinov o‘tkazing.
4. Natijalarni saralashdan oldin va keyin tekshiring.
5. Faqat vaqtni emas, taqqoslashlar va o‘zgartirishlar sonini ham qayd eting.
6. Sinov natijalarini nazariy murakkablik bilan solishtiring.

C++ da vaqtni o‘lchash uchun `<chrono>` kutubxonasidan foydalanish mumkin. Biroq juda kichik massivlarda sekundomer natijasi algoritmlar orasidagi farqni ishonchli ko‘rsatmasligi mumkin.

### 6.3. Kompleks amaliy topshiriq

**Masala: Saralash algoritmlarini laboratoriya sharoitida taqqoslash**

Talab etiladi: Selection Sort, Insertion Sort va Bubble Sort algoritmlarini bitta C++ dasturida amalga oshirish va ularning samaradorligini turli kirish ma’lumotlarida taqqoslash.

**1-qadam. Ma’lumotlar to‘plamini tayyorlash**

Kamida uchta massiv tayyorlang:

- o‘sish tartibida joylashgan massiv;
- kamayish tartibida joylashgan massiv;
- aralash tartibdagi massiv.

Har bir to‘plam uchun kamida 10, 100 va 500 ta elementli variantlardan foydalaning. Katta massivlarni yaratishda tasodifiy sonlardan foydalanish mumkin; tasodifiylikni takrorlash mumkin bo‘lishi uchun boshlang‘ich generator qiymatini belgilang.

**2-qadam. Algoritmlarni ishga tushirish**

Har bir boshlang‘ich massivning uchta nusxasini yarating. Birinchi nusxani Selection Sort, ikkinchisini Insertion Sort, uchinchisini Bubble Sort ga bering.

**3-qadam. Amallar sonini qayd etish**

Har bir sinov uchun quyidagilarni yozib boring:

- element qiymatlarini taqqoslashlar soni;
- o‘rin almashtirishlar soni;
- siljitishlar soni;
- saralash natijasi to‘g‘ri yoki noto‘g‘ri ekanligi.

**4-qadam. Natijalarni jadvalga joylashtirish**

| Kirish turi | n   | Algoritm       | Taqqoslashlar | O‘zgartirishlar | Natija to‘g‘rimi? |
| ----------- | --- | -------------- | ------------- | --------------- | ----------------- |
| Saralangan  | 10  | Selection Sort |               |                 |                   |
| Saralangan  | 10  | Insertion Sort |               |                 |                   |
| Saralangan  | 10  | Bubble Sort    |               |                 |                   |
| Teskari     | 10  | Selection Sort |               |                 |                   |
| Teskari     | 10  | Insertion Sort |               |                 |                   |
| Teskari     | 10  | Bubble Sort    |               |                 |                   |
| Aralash     | 100 | Selection Sort |               |                 |                   |
| Aralash     | 100 | Insertion Sort |               |                 |                   |
| Aralash     | 100 | Bubble Sort    |               |                 |                   |

Jadvalni boshqa kirish hajmlari va to‘plamlar bilan kengaytiring.

**5-qadam. Tahliliy xulosa yozish**

Quyidagi savollarga natijalar asosida javob bering:

- Qaysi algoritm avvaldan saralangan massivda eng kam amal bajardi?
- Teskari tartibdagi massivda qaysi algoritmda siljitish yoki almashtirishlar ko‘paydi?
- Selection Sort taqqoslashlar soni nima sababdan kirish tartibidan qat’i nazar o‘zgarmadi?
- Kirish hajmi 10 dan 100 ga oshganda taqqoslashlar soni qanday o‘zgardi?
- Qaysi algoritm deyarli saralangan ma’lumotlar uchun ma’qulroq bo‘ldi?
- Tajriba natijalari nazariy O notatsiyasi bilan mos keldimi?

### 6.4. Mustaqil kompleks topshiriqlar

Quyidagi topshiriqlar ushbu mavzuda o‘rganilgan massivlar, matritsalar, saralash algoritmlari va samaradorlik tahlilini birgalikda qo‘llashga mo‘ljallangan.

**1-topshiriq. Taqqoslashlar sonini hisoblash**

Dastur:

- foydalanuvchidan elementlar soni `n` ni qabul qilsin;
- Selection Sort bajaradigan taqqoslashlar sonini $n(n-1)/2$ formulasi bo‘yicha hisoblasin;
- `n = 8`, `n = 16` va `n = 32` uchun natijalarni jadval ko‘rinishida chiqarsin;
- `n` ikki baravar oshganda taqqoslashlar soni necha baravar ortishini izohlasin.

**2-topshiriq. Insertion Sort hisoblagichlari**

Insertion Sort algoritmini o‘zgartiring. Dastur:

- taqqoslashlar, siljitishlar va `key` ni yakuniy joyga yozish amallarini alohida sanasin;
- avvaldan saralangan, teskari tartibdagi va aralash massivlarda ishga tushirilsin;
- uchala holat natijalarini jadvalda chiqarsin.

**3-topshiriq. Bubble Sort ning ikki varianti**

Dastur:

- erta to‘xtashli va erta to‘xtashsiz Bubble Sort variantlarini alohida funksiyalarda amalga oshirsin;
- avvaldan saralangan massivda ikkala variantning taqqoslashlar sonini chiqarsin;
- natijalar farqini O notatsiyasi orqali izohlasin.

**4-topshiriq. Inversiyalar va o‘rin almashtirishlar**

Dastur:

- massivdagi inversiyalar sonini ichma-ich sikl yordamida hisoblasin;
- shu massivni Bubble Sort bilan saralab, o‘rin almashtirishlar sonini sanasin;
- ikkala son teng chiqishini tekshirsin.

**5-topshiriq. Barqarorlikni tekshirish**

Ikkita massiv berilsin: talabalarning tartib raqamlari va baholari. Dastur:

- bir xil bahoga ega bir nechta talabani o‘z ichiga olgan ma’lumotlar bilan ishlasin;
- yozuvlarni baho bo‘yicha Selection Sort, Insertion Sort va Bubble Sort yordamida alohida saralasin;
- teng baholi talabalarning dastlabki tartibi qaysi algoritmda saqlanganini ko‘rsatsin.

**6-topshiriq. Matritsa satrlarini saralash**

Dastur:

- 4 × 5 o‘lchamli matritsa elementlarini foydalanuvchidan qabul qilsin;
- har bir satrni Insertion Sort yordamida o‘sish tartibida saralasin;
- natija matritsasini jadval ko‘rinishida chiqarsin;
- barcha satrlar uchun bajarilgan taqqoslashlar umumiy sonini ko‘rsatsin.

### 6.5. Yakuniy nazorat savollari

1. C++ tilida ikki o‘lchovli massiv xotirada qanday tartibda joylashadi va bu ichma-ich sikllar tartibini tanlashga qanday ta’sir qiladi?
2. Ikki matritsani ko‘paytirish uchun qanday o‘lcham sharti bajarilishi kerak va natija matritsasining o‘lchami qanday bo‘ladi?
3. O notatsiyasida nima sababdan doimiy ko‘paytuvchilar va past darajali hadlar tashlab yuboriladi?
4. Selection Sort taqqoslashlar soni nima sababdan massivning boshlang‘ich tartibiga bog‘liq emas?
5. Insertion Sort va erta to‘xtashli Bubble Sort qaysi holatda $O(n)$ vaqtda ishlaydi?
6. Algoritmlarni tajriba orqali taqqoslashda nima sababdan bir xil boshlang‘ich massiv nusxalaridan foydalanish kerak?

### Bob bo‘yicha xulosa

Ushbu bobda Selection Sort, Insertion Sort va Bubble Sort algoritmlarining samaradorligi taqqoslandi. Selection Sort taqqoslashlar soni kirish tartibiga bog‘liq emas va `n(n - 1)/2` ga teng. Insertion Sort avvaldan saralangan massivda O(n) vaqt bilan ishlaydi, ammo teskari tartibdagi massivda O(n²) amallar bajaradi. Erta to‘xtash mexanizmiga ega Bubble Sort ham avvaldan saralangan massivda O(n) vaqt murakkabligiga ega.

Algoritmlarni amaliy taqqoslashda bir xil boshlang‘ich ma’lumotlardan foydalanish, taqqoslash va o‘zgartirish amallarini aniq belgilangan qoida asosida hisoblash zarur. Tajriba natijalari nazariy murakkablikni tushunishga yordam beradi, biroq bajarilish vaqti apparat va dasturiy muhitga ham bog‘liq.

Qo‘llanmaning ushbu qismi yakunida talaba massivlar va matritsalar bilan ishlash, uchta sodda saralash algoritmini dasturlash hamda ularning samaradorligini O notatsiyasi va amaliy hisoblashlar orqali tahlil qilish bo‘yicha bilim va ko‘nikmalarga ega bo‘lishi kerak.
