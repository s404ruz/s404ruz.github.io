---
title: "Call by value/reference, funksiyalarni qayta yuklash, rekursiv funksiyalar"
course: "dasturlash-1"
kind: "mavzu"
number: 6
slug: "6-mavzu"
notionId: "3d1bf1d8-d31f-8013-9af6-c992e0e4a61b"
updated: "2026-12-16T12:35:00.000Z"
---

---

C++ tilida parametrlarni xotirada boshqarishning ikkita asosiy apparat mexanizmi mavjud:

**Qiymat orqali uzatish (Pass by Value)**
Bu usulda CPU asl o'zgaruvchining xotiradagi qiymatini o'qiydi va uning to'liq baytma-bayt nusxasini funksiyaning yangi Stack hududiga (yoki registrga) yozadi. Funksiya ichida bu parametr bilan qilingan har qanday o'zgarish faqat shu vaqtinchalik nusxaga ta'sir qiladi. Asl xotira bloki o'zgarishsiz qoladi. Funksiya ishi yakunlangach (return), nusxa saqlangan Stack tozalanib ketadi.

**Havola orqali uzatish (Pass by Reference -** **`&`****)**
Agar funksiyaga megabaytlab hajmdagi ma'lumot uzatilishi kerak bo'lsa, uni to'liq nusxalash CPU va RAM uchun o'ta og'ir operatsiya bo'ladi. Havola orqali uzatishda CPU ma'lumotning o'zini emas, balki u joylashgan asl xotira manzilini (64-bitli tizimlarda atigi 8 baytlik ko'rsatkichni) registrga yozib uzatadi. Funksiya ichida parametr ustida amal bajarilganda, CPU shu manzil bo'ylab orqaga qaytadi (dereference) va bevosita dastlabki xotira blokidagi asl baytlarni o'zgartiradi. Bunda hech qanday nusxa o'linmaydi.

![](/notion/3d5bf1d8d31f80649ee8c80a21eecc47.webp)

**C++ kodi misoli va uning natijasi:**

```cpp
#include <iostream>

// Qiymat orqali uzatish: CPU 'son' o'zgaruvchisi uchun Stack'da alohida 4 bayt joy ajratadi va nusxa oladi.
void nusxaOlibOzgartir(int son) {
    son = son + 10; // Faqat nusxa o'zgaradi
    std::cout << "1. Qiymatli funksiya ichida: " << son 
              << " (RAM manzili: " << &son << ")\n";
}

// Havola orqali uzatish: '&' belgisi CPU ga nusxa olmaslikni, balki asl manzil bilan ishlashni buyuradi.
void manzilOlibOzgartir(int& son) {
    son = son + 10; // To'g'ridan-to'g'ri asl xotira blokidagi baytlar o'zgaradi
    std::cout << "2. Havolali funksiya ichida: " << son 
              << " (RAM manzili: " << &son << ")\n";
}

int main() {
    int asosiySon = 50;
    
    std::cout << "Asosiy o'zgaruvchi boshida: " << asosiySon 
              << " (RAM manzili: " << &asosiySon << ")\n\n";

    // 1-chaqiruv: CPU 50 qiymatini nusxalab funksiyaga beradi
    nusxaOlibOzgartir(asosiySon);
    std::cout << "Qiymatli funksiyadan keyin asosiy o'zgaruvchi: " << asosiySon << "\n\n";

    // 2-chaqiruv: CPU 'asosiySon' ning xotira manzilini funksiyaga beradi
    manzilOlibOzgartir(asosiySon);
    std::cout << "Havolali funksiyadan keyin asosiy o'zgaruvchi: " << asosiySon << "\n";

    return 0; // Dastur tugadi, barcha xotira bloklari operatsion tizimga qaytarildi
}
```

---

## **Funksiyalarni qayta yuklash (Function Overloading) o'zi nima?**

Bu dasturlash tilida aynan bir xil nom (identifikator) ostida, lekin turli xil tipli yoki turli sondagi parametrlarni qabul qiluvchi bir nechta alohida funksiyalarni e'lon qilish mexanizmidir.

**Mexanizm jihatidan bu qanday ishlaydi?**

CPU (protsessor) va apparat darajasida "qayta yuklash" degan tushuncha umuman yo'q. Protsessor uchun xotirada faqat o'zining yagona manziligacha (ko'rsatkichiga) ega bo'lgan mustaqil ko'rsatmalar bloki mavjud. Bir xil nomli funksiyalarni CPU adashtirib yubormasligi "Name Mangling" (nomlarni qorishtirish/bezash) deb ataluvchi kompilyator texnologiyasi orqali ta'minlanadi.

Siz C++ kodida uchta bir xil nomli funksiya yozganingizda, kompilyator ularni xotiraning "Symbol Table" (Simvollar jadvali) ga bir xil nom bilan kiritmaydi. U har bir funksiyaning nomiga uning parametr tiplarini bildiruvchi yashirin belgilarni qo'shib yozadi. Masalan, siz `hisobla(int a)` va `hisobla(double a)` yozsangiz, kompilyator ob'yekt faylda ularni `_Z7hisoblai` (i = int) va `_Z7hisoblad` (d = double) degan umuman boshqa-boshqa xotira manzillariga ega bo'lgan funksiyalarga aylantirib yuboradi. Dastur ishlash vaqtida (runtime) hech qanday izlash yoki taqqoslash yuz bermaydi, CPU shunchaki Linker tikib bergan ikkita alohida manzilga sakraydi.

**Sintaksis va til qoidalari**

C++ tilida kompilyator "Name Mangling" ni to'g'ri amalga oshirishi va qaysi funksiya chaqirilayotganini (Resolution) aniq bilishi uchun quyidagi sintaksis qoidalariga qat'iy rioya qilinishi shart. Qayta yuklangan funksiyalar kamida bitta xususiyati bilan farq qilishi kerak:

1. **Parametrlar soni farq qilishi kerak:** `yigindi(int a)` va `yigindi(int a, int b)`.
2. **Parametrlar tipi farq qilishi kerak:** `chopEtish(int a)` va `chopEtish(double a)`.
3. **Parametrlarning ketma-ketligi farq qilishi kerak:** `malumot(int a, double b)` va `malumot(double a, int b)`.

**Eng qat'iy cheklov:** Faqatgina qaytaruvchi qiymatining turi (return type) bilan farq qiladigan funksiyalarni qayta yuklab bo'lmaydi. Masalan, `int topish()` va `double topish()` deb yozish xato beradi. Sababi, dastur asosiy oqimida bu funksiya shunchaki `topish();` deb (natijani hech qayerga yozmay) chaqirilganda, kompilyator aynan qaysi manzilga sakrash kerakligini parametrlar yo'qligi uchun hal qila olmaydi (Ambiguity error).

 **Misol:**

```cpp
#include <iostream>

// 1-versiya: Bitta int qabul qiladi
// Kompilyator buni xotirada taxminan chopEtish_int deb ro'yxatga oladi
void chopEtish(int son) {
    std::cout << "Butun son uchun maxsus blok ishladi: " << son << "\n";
}

// 2-versiya: Bitta double qabul qiladi (Parametr tipi bilan farq qiladi)
// Kompilyator buni chopEtish_double deb ro'yxatga oladi
void chopEtish(double son) {
    std::cout << "Haqiqiy son uchun maxsus blok ishladi: " << son << "\n";
}

// 3-versiya: Ikkita parametr qabul qiladi (Parametr soni bilan farq qiladi)
void chopEtish(int son1, double son2) {
    std::cout << "Aralash sonlar uchun blok ishladi: " << son1 << " va " << son2 << "\n";
}

int main() {
    int butun = 42;
    double haqiqiy = 3.14;

    // Kompilyator qavs ichidagi ma'lumot tipiga qarab 
    // to'g'ri keluvchi funksiya xotira manziliga sakrashni buyuradi

    chopEtish(butun);           // 1-versiya chaqiriladi
    chopEtish(haqiqiy);         // 2-versiya chaqiriladi
    chopEtish(butun, haqiqiy);  // 3-versiya chaqiriladi

    return 0;
}
```

## Obyektlarning ko‘rinish sohasi (scope)

Barcha o‘zgaruvchilar ma’lum bir **umr davomiyligi** (lifetime) va **ko‘rinish sohasi** (scope) ga ega bo‘ladi. O‘zgaruvchining umr davomiyligi uning e’lon qilingan paytidan boshlanadi va yo‘q qilinishi bilan tugaydi. Ko‘rinish sohasi esa – bu dastur kodi ichida ma'lum bir o'zgaruvchi yoki funksiya nomini (identifikatorni) chaqirish, o'qish va o'zgartirish qonuniy ruxsat etilgan chegaralangan kod hududidir.

Ishlash mexanizmi jihatidan, ko'rinish sohasi to'g'ridan-to'g'ri operativ xotirani (RAM) boshqarish qoidalariga bog'langan:

- **Global ko'rinish (Global Scope):** Funksiyalardan tashqarida yaratilgan ob'yektlar RAM'ning maxsus "Data Segment" (yoki BSS) qismiga joylashadi. Kompilyator ularga statik xotira manzillarini biriktiradi. Bu ob'yektlar dastur ishga tushgandan to yakunlanguncha xotirada qoladi va ularning manzilini istalgan funksiya o'qiy oladi.
- **Lokal/Mahalliy ko'rinish (Local Scope):** Funksiya e'lonida yoki uning ichida yaratilgan ob'yektlar protsessorning vaqtinchalik "Call Stack" xotirasida yashaydi. Kompilyator qavs yopilayotgan nuqtani `}` ko'rganda, protsessorning Stack Pointer (SP) registrini orqaga suruvchi ko'rsatmani kiritadi. Natijada u yerdagi xotira ajratmasi (Stack Frame) buziladi va ob'yekt jismonan yo'q qilinadi. Shu sababli, bir funksiya ichidagi lokal o'zgaruvchining xotira manziliga boshqa funksiya to'g'ridan-to'g'ri yeta olmaydi.

**Sintaksis va til qoidalari**

C++ kompilyatori nomlarni va ularning yashash vaqtini tahlil qilishda (Name Resolution) quyidagi qat'iy sintaksis qoidalariga tayanadi:

- **Blok qoidasi (Block Scope):** C++ da har qanday jingalak qavslar `{ ... }` juftligi (bu xoh `if`, xoh `for` tsikli, xoh shunchaki bo'sh qavslar bo'lsin) yangi va mustaqil ko'rinish sohasini yaratadi. Til qoidasiga ko'ra, ichki blok tashqi blokdagi barcha o'zgaruvchilarni ko'ra oladi va ishlata oladi. Ammo tashqi blok ichkarida e'lon qilingan o'zgaruvchilarni umuman ko'ra olmaydi (kompilyatsiya xatoligi beradi).
- **Nomlarni soyalash (Name Shadowing):** Agar ichki blokda tashqi blokdagi o'zgaruvchi bilan aynan bir xil nomdagi yangi o'zgaruvchi e'lon qilinsa, kompilyator xatolik bermaydi. U ichki blok uchun Stack'da yangi joy ajratadi va eski nomni vaqtincha "soyalaydi" (yashiradi). Ichki blok ichida bu nom yozilsa, faqat yangi xotira manziliga murojaat qilinadi. Ichki blok tugagach (qavs yopilgach), eski o'zgaruvchi yana o'z faoliyatini davom ettiradi.
- **Global sohani ko'rsatish operatori (****`::`****):** Agar lokal o'zgaruvchi global o'zgaruvchini soyalab qo'ygan bo'lsa, C++ sintaksisida global xotira manziliga aniq murojaat qilish uchun o'zgaruvchi nomidan oldin ikkita nuqta (`::`) yoziladi. Bu kompilyatorga "Call Stack'dan emas, Data Segment'dan qidir" degan qat'iy buyruqdir.

**C++ kodi:**

```cpp
#include <iostream>

// Global ko'rinish sohasi (Data Segment xotirasida yotadi)
int qiymat = 100; 

void scopeTest() {
    // Lokal ko'rinish sohasi (Call Stack'da yotadi)
    // Bu o'zgaruvchi global 'qiymat'ni SOYALAYDI
    int qiymat = 50; 
    
    std::cout << "1. Funksiya ichidagi lokal qiymat: " << qiymat << "\n";
    
    // '::' operatori orqali yashiringan global manzilga to'g'ridan-to'g'ri murojaat
    std::cout << "2. Global (::) qiymat: " << ::qiymat << "\n\n";
    
    { 
        // Yangi BLOK boshlandi (Yangi ichki ko'rinish sohasi)
        // Bu ham tashqi lokalni, ham globalni soyalaydi
        int qiymat = 10; 
        
        std::cout << "3. Ichki blokdagi eng ichki qiymat: " << qiymat << "\n";
        // :: orqali baribir eng tashqi globalni o'qish mumkin
        std::cout << "4. Blok ichidan global (::) qiymatni o'qish: " << ::qiymat << "\n";
        
    } // Blok tugadi: qiymat = 10 bo'lgan xotira qismi (Stack) tozalandi

    // Blokdan chiqqach, avvalgi lokal 'qiymat' yana o'z kuchiga qaytdi
    std::cout << "\n5. Blok tugagach qolgan lokal qiymat: " << qiymat << "\n";
}

int main() {
    scopeTest();
    return 0; // Dastur tugagandagina global 'qiymat' xotiradan tozalanadi
}
```

---

## Global obyektlar

**Global o‘zgaruvchilar** dastur faylida funksiya yoki kod blokidan tashqarida e’lon qilinadi va ular istalgan funksiya tomonidan ishlatilishi mumkin. Global o‘zgaruvchilar dastur ishining butun davri mobaynida mavjud bo‘ladi va faqat dastur tugagach yo‘q qilinadi.

Agar global o‘zgaruvchilar e’lon qilinganda qiymat berilmagan bo‘lsa, ular avtomatik ravishda **nol qiymat** oladi.

Masalan, global o‘zgaruvchini e’lon qilib, undan foydalanamiz:

```cpp
#include <iostream>
 
int n{5};   // global o‘zgaruvchi
 
void print()
{
    n++;
    std::cout << "n=" << n << std::endl;
}
  
int main()
{
    print();                        // n=6
    n++;
    std::cout << "n=" << n << std::endl;   // n=7
}
```

Bu yerda `n` o‘zgaruvchisi **global** bo‘lib, istalgan funksiyadan unga murojaat qilish mumkin. Shu bilan birga, har qanday funksiya uning qiymatini o‘zgartirishi ham mumkin.

### Lokal obyektlar

Kod bloki ichida (funksiya yoki sikl kabi konstruktsiya bo‘lishi mumkin) yaratiladigan obyektlar **lokal obyektlar** deyiladi. Bunday obyektlar faqat ular aniqlangan kod blokida mavjud bo‘ladi va undan tashqarida ishlatib bo‘lmaydi.

O‘z blokida faqat vaqtinchalik yashaydigan lokal obyektlar **avtomatik obyektlar** hisoblanadi.

Blokka kirilganda bunday o‘zgaruvchilar uchun xotira ajratiladi, blok tugagach esa ajratilgan xotira bo‘shatiladi va obyektlar yo‘q qilinadi.

```cpp
#include <iostream>
 
void print()
{
    int n {5};  // faqat print funksiyasi ichida mavjud bo‘lgan lokal o‘zgaruvchi
    std::cout << "n=" << n << std::endl;
    // quyidagi satr xato bo‘ladi, chunki m faqat main funksiyasida aniqlangan
    // std::cout << "m=" << m << std::endl;
}
 
int main()
{
    int m {2};  // faqat main funksiyasi ichida mavjud bo‘lgan lokal o‘zgaruvchi
    std::cout << "m=" << m << std::endl;
    // quyidagi satr xato bo‘ladi, chunki n faqat print funksiyasida aniqlangan
    // std::cout << "n=" << n << std::endl;
}
```

Bu misolda `print` funksiyasida `n` nomli lokal o‘zgaruvchi e’lon qilingan. `main` funksiyasida esa `m` nomli avtomatik o‘zgaruvchi aniqlangan. Ularning har biri faqat o‘z funksiyasi doirasida mavjud bo‘lib, boshqa joyda ishlatib bo‘lmaydi.

Masalan, `n` o‘zgaruvchisidan `main` funksiyasida foydalana olmaymiz, chunki u faqat `print` funksiyasiga tegishli. Xuddi shuningdek, `m` o‘zgaruvchisidan `print` funksiyasida foydalana olmaymiz, chunki u faqat `main` ichida mavjud.

### Obyektlarni yashirish (shadowing)

Bir kontekst ichida aniqlangan **lokal obyektlar** tashqi kontekstdagi xuddi shu nomga ega obyektlarni yashirib qo‘yishi mumkin:

```cpp
#include <iostream>
 
int n {5};
 
int main()
{
    int n {10};
    std::cout << "n=" << n << std::endl;  // n=10
     
    {
        int n {20};
        std::cout << "n=" << n << std::endl; // n=20
    }
}
```

Bu yerda `n` nomli uchta o‘zgaruvchi aniqlangan:

- **Global o‘zgaruvchi**: `int n = 5;`
- **Funksiya darajasidagi o‘zgaruvchi**: `int n = 10;` → bu global `n` ni yashiradi.
- **Blok darajasidagi o‘zgaruvchi**: `int n = 20;` → bu esa `main` funksiyasidagi `n` ni yashiradi.

Shunday qilib, ichki kontekstdagi o‘zgaruvchi tashqi kontekstdagi o‘zgaruvchining nomini yopib qo‘yadi.

### Global o‘zgaruvchiga murojaat qilish

Ba’zida bizga global o‘zgaruvchidan foydalanish kerak bo‘ladi. Bunday hollarda o‘zgaruvchi nomidan oldin **ikkita nuqta (****`::`****) operatori** qo‘yiladi. Bu operator global ko‘rinish sohasini bildiradi.

```cpp
#include <iostream>
 
int n {5};
 
int main()
{
    int n {10};
    std::cout << "n=" << ::n << std::endl;    // n=5
     
    {
        int n {20};
        std::cout << "n=" << ::n << std::endl; // n=5
    }
}
```

Bu misolda, garchi `main` va ichki bloklarda `n` o‘zgaruvchilari mavjud bo‘lsa ham, `::n` yozilishi orqali global `n` qiymati (`5`) chaqirilmoqda.

### Statik obyektlar

Avtomatik obyektlardan tashqari, **lokal statik obyektlar** ham mavjud. Ular funksiyalar darajasida **`static`** kalit so‘zi yordamida aniqlanadi.

- Agar avtomatik o‘zgaruvchilar har safar funksiya chaqirilganda qaytadan yaratilsa va initsializatsiya qilinsa,
- Statik o‘zgaruvchilar **faqat bir marta** initsializatsiya qilinadi va keyingi funksiya chaqiruvlarida ularning eski qiymati saqlanib qoladi.

Ya’ni, **avtomatik** va **statik lokal o‘zgaruvchilar** orasidagi asosiy farq ularning **umr davomiyligida**:

- avtomatik o‘zgaruvchi kod bloki tugaguncha yashaydi,
- statik o‘zgaruvchi esa butun dastur tugaguncha mavjud bo‘ladi.

```cpp
#include <iostream>
 
void print()
{
    int n {1};
    std::cout << "n=" << n << std::endl;
    n++;
}
  
int main()
{
    print();
    print();
    print();
}
```

`print` funksiyasi uch marta chaqiriladi. Har safar `n` uchun yangi xotira ajratiladi, funksiya tugagach esa bu xotira bo‘shatiladi. Shuning uchun har safar `n` qiymati 1 dan boshlanadi:

```bash
n=1
n=1
n=1
```

**Misol: statik o‘zgaruvchi bilan**

```cpp
#include <iostream>
 
void print()
{
    static int n {1};
    std::cout << "n=" << n << std::endl;
    n++;
}
  
int main()
{
    print();
    print();
    print();
}
```

Bu yerda `n` o‘zgaruvchisi **static** kalit so‘zi bilan e’lon qilingan. Shuning uchun funksiya tugaganda u yo‘q qilinmaydi, balki xotirada saqlanib qoladi. Keyingi chaqiruvlarda `n` eski qiymatidan davom etadi. Natija esa quyidagicha bo‘ladi:

```cpp
n=1
n=2
n=3
```

## Rekursiyaga oid misollar, rekursiv funksiya bilan ishlash

## 1. Rekursiya nima?

**Rekursiya** (inglizcha: _Recursion_) - bu funksiyaning o'z tanasidan turib o'zini-o'zi chaqirish jarayonidir. Xuddi oyna oldida turganingizda, o'zingizning cheksiz aksingizni ko'rishingizga o'xshaydi, lekin dasturlashda bu cheksiz bo'lmasligi kerak!

Oddiy qilib aytganda, katta muammoni kichikroq, xuddi shunday muammolarga bo'lib, har bir kichik muammoni o'sha funksiyaning o'zi yordamida hal qilish usulidir.

## 2. Rekursiv funksiyaning asosiy komponentlari

Har bir muvaffaqiyatli rekursiv funksiya ikkita asosiy qismdan iborat bo'lishi kerak:

1. **Bazaviy holat (base case):** Rekursiyani to'xtatuvchi shart. Bu shart bajarilganda, funksiya o'zini qayta chaqirmaydi va jarayon tugaydi. **Bu eng muhim qism!** Agar baza holati bo'lmasa, funksiya cheksiz chaqirilaveradi (cheksiz rekursiya) va dasturingiz xatolik bilan to'xtaydi (**Stack Overflow** xatosi).
2. **Rekursiv chaqiruv (recursive call):** Funksiyaning o'zini kichikroq muammo bilan chaqiradigan qism. Har safar chaqirilganda, muammo baza holatiga yaqinlashishi kerak.

## 3. Misol: Oddiy Sanash (Teskari sanash)

Keling, oddiy misoldan boshlaymiz: Berilgan sondan boshlab 1 gacha sanash.

```cpp
#include <iostream>

using namespace std;

// Teskari sanash uchun rekursiv funksiya
void teskari_sana(int n) {
    // 1. Baza Holati: Sanashni to'xtatish sharti (n 0 dan kichik bo'lsa)
    if (n <= 0) {
        cout << "Sanash tugadi!" << endl;
        return; // Funksiyadan chiqish
    }

    // Rekursiya paytida bajariladigan ish
    cout << "Hozirgi son: " << n << endl;

    // 2. Rekursiv Holat: Funksiyani kichikroq (n-1) qiymat bilan qayta chaqirish
    teskari_sana(n - 1);
}

int main() {
    int boshlangich_son = 5;
    cout << boshlangich_son << " dan 1 gacha sanashni boshlaymiz:" << endl;
    teskari_sana(boshlangich_son);

    return 0;
}
```

### KOD NATIJASI

`5 dan 1 gacha sanashni boshlaymiz:
Hozirgi son: 5
Hozirgi son: 4
Hozirgi son: 3
Hozirgi son: 2
Hozirgi son: 1
Sanash tugadi!`

**Tushuntirish:**

1. `teskari_sana(5)` chaqiriladi.
2. `cout` 5 ni chiqaradi.
3. `teskari_sana(4)` chaqiriladi.
4. ... jarayon 1 gacha davom etadi.
5. `teskari_sana(1)` chaqiriladi, 1 chiqariladi.
6. `teskari_sana(0)` chaqiriladi.
7. `if (n <= 0)` sharti to'g'ri bo'ladi (**Baza Holati**). "Sanash tugadi!" chiqadi va funksiya qaytib keladi (rekursiya to'xtaydi).

## 4. Muhim misol: Faktoriyalni hisoblash

Faktoriyal (`n!`) - bu rekursiyaning klassik misoli. 5!=5×4×3×2×1.

Faktoriyaning matematik qoidasi:

- n!=n×(n−1)!
- 0!=1 (Bu baza holatidir)

```cpp
#include <iostream>

using namespace std;

// Faktoriyani rekursiv hisoblovchi funksiya
long long faktorial(int n) {
    // 1. Baza Holati: n=0 yoki n=1 bo'lsa, natija 1
    if (n == 0 || n == 1) {
        // cout << "Baza Holati: " << n << "! = 1" << endl; // Tushunish uchun
        return 1;
    }

    // 2. Rekursiv Holat: n! = n * (n-1)!
    long long natija = n * faktorial(n - 1);
    // cout << "Jarayon: " << n << " * faktorial(" << n-1 << ") = " << natija << endl; // Tushunish uchun
    return natija;
}

int main() {
    int son = 4;
    cout << son << " sonining faktoriyali: " << faktorial(son) << endl;

    int son2 = 6;
    cout << son2 << " sonining faktoriyali: " << faktorial(son2) << endl;

    return 0;
}
```

### KOD NATIJASI

`4 sonining faktoriyali: 24
6 sonining faktoriyali: 720`

### 4! uchun Jarayon (Ichki ko'rinish)

1. `faktorial(4)` chaqiriladi. →4×faktorial(3) ni kutadi.
2. `faktorial(3)` chaqiriladi. →3×faktorial(2) ni kutadi.
3. `faktorial(2)` chaqiriladi. →2×faktorial(1) ni kutadi.
4. `faktorial(1)` chaqiriladi. → **Baza Holati** bajariladi. **1** ni qaytaradi.
5. `faktorial(2)` qaytib kelgan **1** ni oladi: 2×1=2. **2** ni qaytaradi.
6. `faktorial(3)` qaytib kelgan **2** ni oladi: 3×2=6. **6** ni qaytaradi.
7. `faktorial(4)` qaytib kelgan **6** ni oladi: 4×6=24. **24** ni qaytaradi (yakuniy natija).

## 5. Rekursiyadan qachon foydalanish kerak?

Ba'zi muammolar rekursiv yechim bilan juda **chiroyli va o'qilishi oson** bo'ladi.

- **Faktoriya** va **Fibonachchi ketma-ketligi** kabi matematik qoidalar.
- **Daraxt (Tree)** va **Graf (Graph)** tuzilmalarida ishlash.
- "Bo'lib tashla va hukmronlik qil" (Divide and Conquer) algoritmlari, masalan, **QuickSort**.

## 6. Eslatma: Rekursiya va Iteratsiya (Sikllar)

> Deyarli har bir rekursiv funksiyani **iteratsiya** (masalan, `for` yoki `while` sikllari) yordamida ham yozish mumkin.

- **Afzalligi:** Rekursiya ko'pincha kodni o'qishni va tushunishni osonlashtiradi, ayniqsa yuqorida aytilgan murakkab tuzilmalarda.
- **Kamchiligi:** Rekursiya funksiyani har chaqirganda tizim xotirasida (Stack) qo'shimcha joy talab qiladi. Shuning uchun, juda ko'p chuqur rekursiya (masalan, 100 000 marta) **Stack Overflow** xatosiga olib kelishi mumkin, iteratsiya esa bu muammoga duch kelmaydi.

| Xususiyat        | Rekursiya                        | Iteratsiya                   |
| ---------------- | -------------------------------- | ---------------------------- |
| Asosiy mexanizm  | Funksiya o‘zini chaqiradi        | Sikl (for/while) ishlatiladi |
| To‘xtash sharti  | Bazaviy holat                    | Shart (loop condition)       |
| Tezlik           | Sekinroq (stackdan foydalanadi)  | Tezroq                       |
| O‘qish qulayligi | Murakkab muammolar uchun osonroq | Oddiy muammolar uchun qulay  |
