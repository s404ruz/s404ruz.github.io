---
title: "Bir o‘lchovli massivlar"
subtitle: "e’lon qilish, iteratsiya, massiv operatorlari. Chiziqli va binar qidiruv"
course: "dasturlash-1"
kind: "mavzu"
number: 7
slug: "7-mavzu"
notionId: "277bf1d8-d31f-80ea-9ba6-cce072c508ef"
updated: "2026-12-16T12:35:00.000Z"
---

## **Massiv (Array) o'zi nima?**

Bu bir xil turdagi ma'lumotlarni operativ xotiraning (RAM) qat'iy ketma-ket, uzluksiz (contiguous) joylashgan yacheykalarida bitta umumiy nom ostida saqlaydigan xotira bloki.

Mexanizm jihatidan, CPU (protsessor) va xotira kontrolleri massiv bilan ishlaganda alohida elementlarni izlab o'tirmaydi. Siz dasturda massiv e'lon qilganingizda (masalan, 5 ta butun son uchun), operatsion tizim xotiradan yoyilib ketgan emas, balki aynan ketma-ket keladigan 20 bayt (5 * 4 bayt) ajratadi.

Massivning nomi aslida xotiradagi eng birinchi element joylashgan yacheykaning boshlang'ich manzilini ko'rsatuvchi o'zgarmas ko'rsatkich (pointer) hisoblanadi. Siz massivning biror elementiga indeks orqali (masalan, `massiv[2]`) murojaat qilganingizda, CPU'ning arifmetik-mantiqiy qurilmasi (ALU) quyidagi apparat formulasini ishga tushiradi:

**Qidirilayotgan Manzil = Boshlang'ich manzil + (Indeks * Ma'lumot tipining hajmi)**

Ya'ni, indeks bu shunchaki boshlang'ich nuqtadan necha qadam (bayt) siljish kerakligini ko'rsatuvchi raqamdir. Agar boshlang'ich manzil 1000 bo'lsa va siz 3-indeksdagi 4 baytli `int` ni xohlasangiz, CPU to'g'ridan-to'g'ri `1000 + (3 * 4) = 1012`-manzilga sakraydi. Shu qat'iy matematik hisob-kitob tufayli CPU istalgan elementga o'ta yuqori tezlikda, doimiy bir xil vaqtda (O(1)) yetib boradi. Shuningdek, xotiraning ketma-ket yotishi protsessorning L1/L2 kesh xotirasi (Cache prefetching) ishlashi uchun eng ideal va tejamkor sharoitni yaratadi.

**C++ kod namunasi:**

```cpp
#include <iostream>

int main() {
    // Xotiradan 4 ta butun son uchun ketma-ket 16 bayt (4 * 4) joy ajratiladi
    int raqamlar[4] = {10, 20, 30, 40};

    // massiv nomi xotiraning boshlang'ich manzili ekanligini ko'rish
    std::cout << "Massivning boshlang'ich manzili: " << raqamlar << "\n\n";

    // CPU matematik formula orqali xotira manzillarini qanday hisoblashini ko'rish
    for (int i = 0; i < 4; i++) {
        // '&' belgisi yordamida har bir elementning RAM dagi aniq manzilini olamiz
        std::cout << i << "-indeksdagi qiymat: " << raqamlar[i] 
                  << " | RAM manzili: " << &raqamlar[i] << "\n";
    }

    return 0; // Ajratilgan 16 bayt blok operatsion tizimga qaytariladi
}
```

**Kod natijasi:**

```cpp
Massivning boshlang'ich manzili: 0x7ffd5a8b4a10

0-indeksdagi qiymat: 10 | RAM manzili: 0x7ffd5a8b4a10
1-indeksdagi qiymat: 20 | RAM manzili: 0x7ffd5a8b4a14
2-indeksdagi qiymat: 30 | RAM manzili: 0x7ffd5a8b4a18
3-indeksdagi qiymat: 40 | RAM manzili: 0x7ffd5a8b4a1c
```

Massivlarni yozish va ulardan foydalanishda C++ kompilyatori quyidagi 4 ta asosiy til qoidasiga tayanadi:

- **Kompilyatsiya vaqtidagi o'lcham (Compile-time size):**
C++ sintaksisida statik massiv e'lon qilinayotganda `tur nom[o'lcham];` ko'rinishidan foydalaniladi. Til qoidasiga ko'ra, qavs ichidagi `o'lcham` o'zgaruvchi emas, balki qat'iy o'zgarmas (const/constexpr) yoki oddiy son literali bo'lishi shart. Sababi, kompilyator dastur ishga tushmasidan avval xotiraning Stack qismidan aynan qancha bayt ajratish kerakligini bilishi zarur.
- **Avtomatik nolga to'ldirish (Zero-initialization):**
Agar massiv e'lon qilinish vaqtida jingalak qavslar `{}` orqali qisman qiymatlantirilsa (masalan, 5 talik massivga 2 ta son berilsa), qoidaga asosan kompilyator qolgan bo'sh yacheykalarni avtomatik ravishda `0` bilan to'ldiradi. Agar jingalak qavslar umuman ishlatilmasa, xotira tozalanmaydi va ichida avvaldan qolgan tasodifiy "axlat" (garbage) qiymatlar saqlanib qoladi.
- **Chegarani tekshirmaslik (No bounds checking):**
C++ sintaksisining eng nozik qoidalaridan biri — massiv indekslari chegaradan chiqib ketishini (masalan, 5 talik massivning 100-indeksini o'qishni) kompilyator tekshirmaydi va dastur ishlash vaqtida ham avtomatik to'xtatmaydi. Kompilyator shunchaki matematik sakrash formulasini bajarib qo'yaveradi. Bu xotiraning tegishli bo'lmagan qismlarini o'qishga yoki o'zgartirishga olib keladi va til qoidalarida bu holat **Undefined Behavior** (Aniqlanmagan xulq-atvor) deb ataladi.
- **Ko'rsatkichga aylanish (Array Decay):**
Sintaksis qoidalariga ko'ra, massiv funksiyaga parametr sifatida uzatilganda, u o'zining uzunligi va o'lchami haqidagi barcha ma'lumotlarni yo'qotadi va shunchaki birinchi elementning xotira manziliga (pointer) aylanadi. Shuning uchun C++ da massiv funksiyaga yuborilganda, doim uning uzunligini alohida parametr sifatida uzatish talab qilinadi.

---

## Massivlar (Arrays) nima?

Massiv - bu **bir xil turdagi** (masalan, faqat `int` yoki faqat `double`) ma'lumot elementlarining ketma-ket joylashgan to'plami. Ular xotirada yonma-yon joylashadi, bu esa ularga tez kirish imkonini beradi.

> C++ **massiv (array)** tushunchasi — bu **bir xil turdagi ma’lumotlarni ketma-ket, tartibli va bitta nom ostida saqlovchi ma’lumotlar tuzilmasi**.

### **Nima uchun massiv kerak?**

Professional dasturchi massivdan quyidagi hollarda foydalanadi:

- Bir xil tipdagi elementlarni bir joyda saqlash uchun. Masalan, 100 talaba ballari, 30 kunlik haroratlar, 50 sensor o‘qishlari.
- Indeks orqali tez murojaat qilish uchun. Massiv O(1) — **doimiy vaqt**da elementga murojaat qilish imkonini beradi.
- Xotirani ixcham va tartibli boshqarish uchun. Elementlar ketma-ket joylashgani tufayli kesh (CPU cache) bilan yaxshi ishlaydi. Bu tezlikni oshiradi.

### **Massiv xotirada qanday saqlanadi?**

Massiv **dastlabki element manzili** bilan boshlanadi va barcha elementlar shu manzilga nisbatan joylashadi.

Agar:

```cpp
int a[5] = {10, 20, 30, 40, 50};
```

xotirada taxminan shunday bo‘ladi:

| Manzil | Qiymat |
| ------ | ------ |
| 0x1000 | 10     |
| 0x1004 | 20     |
| 0x1008 | 30     |
| 0x100C | 40     |
| 0x1010 | 50     |

C++ da massivning eng katta kuchi — **ketma-ket xotira**. 
Formulaga ko‘ra:

`address = base_address + index * sizeof(element)`

Shuning uchun indekslash juda tez.

### **Massivning kamchiliklari**

Professional dasturchilar quyidagi cheklovlarni yaxshi bilishadi:

- O‘lcham qat'iy (fixed size). Programma ish vaqtida o‘lchamni o‘zgartira olmaysiz.
- Ortiqcha elementlar uchun joy bo‘shalmaydi. Masalan, 100 o‘rnatilgan o‘lchamli massivga 101-element qo‘shib bo‘lmaydi.
- Dastlabki qiymatlar bilan chegaralangan. Dinamika yo‘q.

## Massivni e'lon qilish (Declaration)

Massivni e'lon qilishda uning turi, nomi va elementlar soni (o'lchami) ko'rsatiladi:

```cpp
tip nom[o'lcham];
```

**Hajm bilan deklaratsiya**

- **Tavsif:** Massiv e'lon qilinadi, lekin dastlabki qiymatlar berilmaydi. Elementlar aniqlanmagan ("chiqindi") qiymatlarga ega bo'ladi.
- **Misol (C++):** `int numbers[5];`

**Hajm va to'liq initsializatsiya**

- **Tavsif:** Massivning hajmi aniq ko'rsatiladi va har bir element uchun qiymat beriladi.
- **Misol (C++):** `int numbers[5] = {10, 20, 30, 40, 50};`

**Hajm va qisman initsializatsiya**

- **Tavsif:** Hajmi ko'rsatiladi, lekin elementlar sonidan kamroq qiymatlar beriladi. Qolgan elementlar avtomatik ravishda **nolga** initsializatsiyalanadi.
- **Misol (C++):** `int numbers[5] = {10, 20};` (Natija: `{10, 20, 0, 0, 0}`)

**Hajm va nolga initsializatsiya**

- **Tavsif:** Massiv hajmi ko'rsatiladi, faqat bo'sh jingalak qavslar ishlatiladi. Barcha elementlar **nolga** initsializatsiyalanadi.
- **Misol (C++):** `int numbers[5] = {};` yoki `int numbers[5] {};` (Natija: `{0, 0, 0, 0, 0}`)

**Hajmni avtomatik aniqlash**

- **Tavsif:** Massivning hajmi ko'rsatilmaydi, u jingalak qavslar ichidagi qiymatlar soniga qarab **avtomatik** aniqlanadi.
- **Misol (C++):** `int numbers[] = {10, 20, 30};` (Natija: 3 elementli massiv)

> **Eslatma:** Massiv o'lchami **doimiy butun son** bo'lishi kerak (yoki dastur ishga tushishidan oldin aniqlangan).

C++ da **massivlar ustida bajariladigan amallar** juda ko‘p va ular dasturchidan massiv mohiyatini chuqur tushunishni talab qiladi. Quyida **eng muhim**, **eng ko‘p qo‘llaniladigan** amallar tushuntirib berilgan.

**1. Elementlarni o‘qish (read) va yozish (write)**

Massivning eng oddiy, ammo asosiy amali — elementlarga indeks orqali murojaat qilish.

```cpp
a[0] = 10;        // yozish
cout << a[0];     // o‘qish
```

**2. Massivni to‘ldirish**

    Qo‘lda to‘ldirish:

    ```c++
    int a[5];
    for(int i = 0; i < 5; i++) cin >> a[i];
    ```

    Dastlabki qiymat bilan to‘ldirish:

    ```c++
    int a[5] = {1, 2, 3, 4, 5};
    ```

    Barcha elementlarni bir xil qiymatga o‘rnatish:

    ```c++
    for (int i = 0; i < 5; i++) a[i] = 0;
    ```

**3. Massivni ekranga chiqarish**

```cpp
for (int i = 0; i < n; i++) cout << a[i] << " ";
```

**4. Elementlar yig‘indisini hisoblash**

Eng ko‘p qo‘llaniladigan amallardan biri:

```cpp
int sum = 0;
for(int i = 0; i < n; i++) sum += a[i];
```

**5. Eng katta yoki eng kichik elementni topish**

```cpp
int mn = a[0], mx = a[0];
for (int i = 1; i < n; i++) {
    if(a[i] < mn) mn = a[i];
    if(a[i] > mx) mx = a[i];
}
```

**6. Qidiruv (search)**

```cpp
int find = 7;
bool found = false;
for(int i = 0; i < n; i++){
    if(a[i] == find){
        found = true;
        break;
    }
}
```

---

### Chiziqli qidiruv

Chiziqli qidiruv - bu massiv ichidan kerakli qiymatni topishning eng sodda algoritmik usuli bo'lib, elementlarni massivning boshidan oxirigacha bittalab, ketma-ket tekshirib chiqishga asoslangan.

**Ishlash prinsipi va sintaksis qoidalari:**

- **Oldindan qo'yiladigan talab yo'q:** Chiziqli qidiruv ishlashi uchun massiv elementlari tartiblangan (o'sish yoki kamayish tartibida) bo'lishi shart emas. U tasodifiy sochilgan ma'lumotlar bilan ham ishlayveradi.
- **Sintaksis:** C++ da u ko'pincha `for` yoki `while` tsikli orqali yoziladi. Tsikl `0` indeksdan boshlab to massiv oxirigacha aylanadi. Har bir qadamda `if (massiv[i] == qidirilayotganQiymat)` sharti tekshiriladi.
- **Qaytaruvchi qoida:** Element topilsa, darhol tsikl ichidan uning indeksi `return` qilinadi. Agar tsikl oxirigacha ishlab bo'lib, hech narsa topa olmasa, funksiya odatda `1` qiymatini qaytaradi (chunki massivda -1 degan indeks yo'q, bu xatolik yoki "topilmadi" signalidir).

### **Binar qidiruv**

Bu qidirilayotgan qiymatni massivning o'rtadagi elementi bilan taqqoslash va har qadamda qidiruv maydonini teng ikkiga bo'lib qisqartirib borish orqali ishlovchi o'ta tezkor algoritmdir.

**Ishlash prinsipi va sintaksis qoidalari:**

- **Qat'iy qoida (Precondition):** Binar qidiruvdan foydalanish uchun massiv **albatta tartiblangan bo'lishi shart** (masalan, kichikdan kattaga qarab). Agar tartib buzilgan bo'lsa, algoritm mantiqiy xato natija beradi.
- **Sintaksis va Chegaralar:** Algoritm uchta indeks o'zgaruvchisiga tayanadi: `chap` (boshlanish), `ong` (oxiri) va `orta`. Qidiruv asosan `while (chap <= ong)` ko'rinishidagi tsikl ichida yoziladi.
- **Mantiqiy qadamlar:**
    1. O'rta indeks topiladi: `orta = chap + (ong - chap) / 2`.
    2. Agar o'rtadagi element biz qidirayotgan songa teng bo'lsa, indeks qaytariladi.
    3. Agar o'rtadagi element biz qidirayotgan sondan kichik bo'lsa (`massiv[orta] < son`), demak, biz izlayotgan son massivning o'ng yarmida. `chap` chegara o'rtadan bitta o'ngga suriladi: `chap = orta + 1`.
    4. Aks holda, `ong` chegara bitta chapga suriladi: `ong = orta - 1`.

**C++ kos namunasi:**

```cpp
#include <iostream>
#include <algorithm> // std::sort uchun

// Chiziqli qidiruv funksiyasi
int chiziqliQidiruv(int arr[], int uzunlik, int qidirilayotganSon) {
    for (int i = 0; i < uzunlik; i++) {
        if (arr[i] == qidirilayotganSon) {
            return i; // Son topilsa, darhol indeksini qaytaradi
        }
    }
    return -1; // Topilmasa -1 qaytaradi
}

// Binar qidiruv funksiyasi
int binarQidiruv(int arr[], int uzunlik, int qidirilayotganSon) {
    int chap = 0;
    int ong = uzunlik - 1;

    // Chap chegara o'ng chegaradan o'tib ketmaguncha davom etadi
    while (chap <= ong) {
        int orta = chap + (ong - chap) / 2;

        if (arr[orta] == qidirilayotganSon) {
            return orta; // Topildi
        }
        
        if (arr[orta] < qidirilayotganSon) {
            chap = orta + 1; // O'ng yarmiga o'tish
        } else {
            ong = orta - 1;  // Chap yarmiga o'tish
        }
    }
    return -1; // Topilmasa -1 qaytaradi
}

int main() {
    int tartibsizMassiv[] = {45, 12, 89, 23, 67, 4, 33};
    int uzunlik = 7;
    int maqsad = 23;

    // Chiziqli qidiruvni tartibsiz massivda ishlatish (Muammosiz ishlaydi)
    int chiziqliNatija = chiziqliQidiruv(tartibsizMassiv, uzunlik, maqsad);
    std::cout << "Chiziqli qidiruv natijasi (indeks): " << chiziqliNatija << "\n";

    // Binar qidiruv ishlatishdan oldin massiv qat'iy TARTIBLANISHI SHART!
    std::sort(tartibsizMassiv, tartibsizMassiv + uzunlik);
    
    // Tartiblangach massiv quyidagi ko'rinishga keladi: {4, 12, 23, 33, 45, 67, 89}
    int binarNatija = binarQidiruv(tartibsizMassiv, uzunlik, maqsad);
    std::cout << "Binar qidiruv natijasi (yangi tartiblangan indeks): " << binarNatija << "\n";

    return 0;
}
```
