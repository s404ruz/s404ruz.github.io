---
title: "Built-in va user defined funksiyalar"
subtitle: "Funksiyalar asoslari: e’lon qilish, parametrlar va return"
course: "dasturlash-1"
kind: "mavzu"
number: 5
slug: "5-mavzu"
notionId: "277bf1d8-d31f-806b-a410-f035d73fecff"
updated: "2026-12-16T12:35:00.000Z"
---

## **Funksiya o'zi nima?**

Bu operativ xotiraning (RAM) kod segmentida aniq bir xotira manziliga ega bo'lgan, guruhlangan mashina ko'rsatmalari (instruksiyalari) bloki.

Mexanizm jihatidan olib qarasak, kompyuter dasturi bu protsessor (CPU) bajarishi kerak bo'lgan buyruqlar ketma-ketligidir. CPU kodni doim chiziqli (tepadan pastga qarab) o'qiydi. Dastur kodida funksiya yaratganingizda, siz kompyuterga ma'lum bir operatsiyalar guruhini xotiraning alohida bir burchagiga saqlab qo'yishni buyurasiz.

Qachonki dastur asosiy oqimida ushbu funksiya chaqirilsa, quyidagi apparat darajasidagi jarayonlar yuz beradi:

1. CPU chiziqli o'qishni to'xtatadi.
2. O'zi to'xtagan joy manzilini (Return Address) vaqtinchalik xotiraga (Call Stack) yozib qoldiradi.
3. Protsessorning Instruction Pointer (joriy buyruq ko'rsatkichi) registri to'g'ridan-to'g'ri sizning funksiyangiz joylashgan xotira manziliga o'zgartiriladi (sakrash yuz beradi).
4. Funksiyaga kerakli parametrlar protsessor registrlari (masalan, rox, rbx) yoki Stack orqali uzatiladi va funksiya ichidagi buyruqlar bajariladi.
5. Funksiya o'z ishini tugatgach, natijani maxsus registrga (ko'pincha EAX/RAX) yozadi va xotiraga saqlangan dastlabki manzilga qaytish (RET) buyrug'ini bajaradi. Shundan so'ng dastur asosiy oqimi to'xtagan joyidan davom etadi.

## Built-in (oldindan kiritilgan) funksiya o'zi nima?

Bu C++ standart kutubxonasiga kiritilgan, oldindan mashina kodiga o'girilib (kompilyatsiya qilinib), tizimga biriktirilgan ko'rsatmalar to'plami.

Mexanizm jihatidan, siz built-in funksiyani (masalan, `std::sqrt` yoki `std::pow`) chaqirganingizda, kompilyator kodingiz ichiga bu funksiyaning tanasini qaytadan yozmaydi. Buning o'rniga, operatsion tizim va kompyuter arxitekturasiga moslashtirilgan, o'ta optimallashtirilgan binar fayllardan iborat kutubxona manzillariga ko'rsatkich (pointer) qoldiradi. Dastur ishlash vaqtida CPU to'g'ridan-to'g'ri xotiradagi o'sha tayyor binar ko'rsatmalar manziliga "sakraydi" (jump instruction). Bu funksiyalarning ishlash mantig'i joriy fayldan tashqarida yotadi va ular protsessorning matematik soprotsessor (FPU) buyruqlari kabi quyi darajadagi apparat imkoniyatlaridan to'g'ridan-to'g'ri foydalanishi mumkin.

**Sarlavha fayllari (****`#include`****) o'zi nima va u built-in funksiyalarga qanday bog'langan?**

Bu kompilyatorga tayyor binar ko'rsatmalar xotiraning qayerida joylashgani va qanday parametrlar qabul qilishini ko'rsatuvchi "xarita" (signature). Mexanizm jihatidan, dastur boshiga `#include <cmath>` yoki `#include <algorithm>` yozganingizda, kompilyator kod ichiga tayyor funksiyaning ishlash mantig'ini ko'chirib o'tkazmaydi. Buning o'rniga, CPU ga ma'lum bir funksiya chaqirilganda registrlar orqali qanday turdagi o'zgaruvchilar yuborilishi kerakligi (chaqiruv konvensiyasi) haqidagi qoidalarni tanitadi xolos.

**Bog'lanish (Linking) jarayoni built-in funksiyalarda qanday ishlaydi?**

Bu oldindan kompilyatsiya qilingan standart kutubxona fayllarini sizning bajariluvchi kodiy oqimingiz bilan birlashtirish jarayoni. Siz kodingizda `std::sqrt()` ni ishlatganingizda, kompilyatsiya vaqtida CPU bu funksiyaning tana qismini topa olmaydi, u faqat "sakrash kerak bo'lgan manzil borligini" biladi. Dastur yig'ilishining yakuniy bosqichida "Linker" (bog'lovchi) operatsion tizimdagi tayyor kutubxona binar fayllarini topib, ularning xotiradagi manzillarini sizning dasturingizdagi chaqiruv nuqtalariga aniq qilib "tikib" chiqadi.

**`std::`** **nomlar fazosi o'zi nima va nima uchun built-in funksiyalar oldidan yoziladi?**

Bu xotiradagi nomlar to'qnashuvining (Name collision) oldini oluvchi izolyatsiya mexanizmi. Dastur xotiraga yuklanganda har bir funksiya yagona xotira manziliga (simvolga) ega bo'lishi shart. Agar siz o'z kodingizda `max` nomli user-defined funksiya yaratsangiz va standart kutubxonada ham `max` funksiyasi bo'lsa, CPU qaysi manzilga sakrashni bilmay chalkashadi. `std::` prefiksi C++ dagi barcha oldindan yozilgan funksiya manzillarini `std` nomli alohida ko'rsatkichlar jadvaliga o'raydi. Siz `std::max()` deganingizda, CPU to'g'ridan-to'g'ri standart kutubxonaga tegishli bo'lgan ajratilgan xotira hududiga murojaat qiladi.

**Nega built-in funksiyalar tezroq va xavfsizroq ishlaydi?**

Ular to'g'ridan-to'g'ri quyi darajadagi apparat arxitekturasiga (CPU va uning L1/L2 kesh xotirasiga) optimallashtirilgan mashina ko'rsatmalaridan iborat. C++ standart kutubxonasini yozgan muhandislar saralash, izlash yoki matematik amallarni CPU'ning vektor buyruqlari (SIMD - bitta ko'rsatma bilan bir nechta ma'lumotni qayta ishlash) kabi apparat imkoniyatlaridan to'liq foydalanadigan qilib, oldindan binar tilga o'girib qo'ygan. Shuning uchun standart built-in algoritm xuddi shu vazifani bajaruvchi user-defined funksiyadan ko'ra kamroq CPU sikllarini sarflaydi.

```cpp
#include <iostream>
#include <algorithm> // sort, max kabi tayyor algoritm funksiyalari uchun "xarita"
#include <vector>

int main() {
    // RAM xotirasida ketma-ket joylashuvchi dinamik massiv yaratiladi
    std::vector<int> raqamlar = {45, 12, 89, 23, 67};

    // std::max - Linker orqali bog'langan built-in funksiya
    // CPU 'std' jadvalida ro'yxatga olingan manzilga sakrab, ikki sonni taqqoslaydi
    int engKatta = std::max(raqamlar[0], raqamlar[2]);

    // std::sort - Xotira blokini to'g'ridan-to'g'ri o'zgartiruvchi optimallashtirilgan funksiya
    // CPU xotiradagi elementlar manzilini (begin va end) qabul qilib, o'rinlarini tezkor almashtiradi
    std::sort(raqamlar.begin(), raqamlar.end());

    std::cout << "std::max orqali topilgan katta son: " << engKatta << "\n";
    std::cout << "std::sort orqali tartiblangan eng kichik son: " << raqamlar[0] << "\n";
    std::cout << "std::sort orqali tartiblangan eng katta son: " << raqamlar[4] << "\n";

    return 0; // Barcha manzillar va Call Stack tozalanadi
}
```

### Barcha dasturlash tillarida built-in funksiyalar bir xil mexanizmda ishlaydimi?

Dasturlash tillarining kodni mashina tiliga o'girish arxitekturasiga qarab, built-in funksiyalarni chaqirish va xotirada boshqarish mexanizmlari uch xil asosiy toifaga bo'linadi: kompilyatsiya qilinadigan (C, C++, Rust), interpretatsiya qilinadigan (Python, JavaScript) va JIT-kompilyatsiya asosidagi VM tillari (Java, C#). C++ dagi bevosita xotira manzillariga sakrash mexanizmi faqat birinchi toifaga xosdir.

**Interpretatsiya qilinadigan tillarda (Python, JavaScript) built-in funksiyalar qanday ishlaydi?**

Bu tillarda kodingiz bevosita CPU tomonidan emas, balki interpretator deb ataluvchi (odatda C yoki C++ da yozilgan) dastur tomonidan bajariladi. Siz Pythonda `max()` yoki `len()` built-in funksiyasini chaqirganingizda, CPU sizning kodingizdan operatsion tizim kutubxonasiga sakramaydi (jump).

Mexanizm jihatidan quyidagi jarayon yuz beradi:

1. Interpretator siz yozgan skriptni oraliq baytkodga (bytecode) o'giradi.
2. Interpretatorning asosiy ishchi oqimi (evaluation loop) xotiradagi joriy baytkod `CALL_FUNCTION` ekanligini ko'rgach, izlash jadvalidan o'sha built-in nomni izlaydi.
3. Built-in topilganda, u aslida Python kodi emas, balki interpretatorning o'zagida C tilida yozilgan va allaqachon binar kodga aylanib ulgurgan funksiyaga yo'naltiruvchi ko'rsatkich (function pointer) bo'lib chiqadi.
4. Interpretator Call Stack qoidalariga ko'ra C tilidagi o'sha yashirin funksiyaga parametrlarni uzatadi, CPU C binar kodni bajaradi, natija interpretatorga qaytadi va u keyingi baytkodni o'qishda davom etadi. Yozilgan kod faqatgina tarjimonni ishga tushiruvchi signal rolini o'ynaydi.

**JIT va Virtual Mashina (VM) tillarida (Java, C#) built-in funksiyalar qanday ishlaydi?**

Bu tillar dastur ishlash vaqtida (runtime) RAM ichida joylashgan JIT (Just-In-Time) kompilyatori orqali baytkodni real vaqtda haqiqiy mashina kodiga aylantirib boradi.

Mexanizm jihatidan JIT kompilyatori ma'lum bir built-in funksiyalarga (masalan, `Math.max` yoki `Math.sqrt`) duch kelganda, "Intrinsics" (ichki apparat almashuvi) deb ataluvchi texnologiyani qo'llaydi. U xotiradagi biror manzilga CPU ni yo'naltirmaydi va Call Stack'da joy band qilmaydi. Buning o'rniga, JIT kompilyator bu funksiya chaqiruvini olib tashlab, uning o'rniga to'g'ridan-to'g'ri protsessorning arxitekturasiga xos bo'lgan maxsus apparat buyruqlarini (masalan, x86 CPU dagi FPU registrlarining `MAXSD` yoki `SQRTSD` ko'rsatmalarini) yozib yuboradi. Bu funksiya chaqiruvi qatlamlarini butunlay yo'q qilib, CPU darajasidagi maksimal tezlikni ta'minlaydi.

## **User-defined (foydalanuvchi yaratgan) funksiya nima?**

Bu dasturchi tomonidan kodning yozilish vaqtida xotiraning kod (Text/Code segment) qismiga aniq bir mantiqiy blok sifatida joylashtiriladigan va e'lon qilinadigan ko'rsatmalar to'plami.

Mexanizm jihatidan, user-defined funksiya chaqirilganda quyidagi jarayonlar yuz beradi:

1. Protsessor joriy ish holatini (Instruction Pointer va mahalliy o'zgaruvchilarni) xotiraning "Call Stack" deb ataluvchi qismiga saqlaydi (push qiladi).
2. Funksiyaga berilayotgan argumentlar protsessor registrlari orqali yoki to'g'ridan-to'g'ri Stack'ga yoziladi.
3. CPU dasturchi yozgan ko'rsatmalar blokining boshlang'ich xotira manziliga sakraydi va operatsiyalarni bajaradi.
4. Funksiya o'z ishini tugatib, `return` buyrug'iga kelganda, xotira steki tozalanadi, CPU "Call Stack" dan dastlabki saqlangan manzilni qayta o'qiydi (pop qiladi) va dasturning asosiy oqimiga qaytadi.

![](/notion/3d5bf1d8d31f80a3b146d40e6dc4d860.webp)

### C++ da funksiya e'loni (declaration / prototype) nima?

Bu kompilyatorga funksiyaning xotira identifikatori (nomi), parametrlar uchun kerak bo'ladigan xotira hajmi (tiplari) va CPU oqimga qaytaradigan javob tipi haqida oldindan ma'lumot beruvchi, ammo o'z ichida aniq mashina ko'rsatmalarini (tanasini) saqlamaydigan interfeys.

Mexanizm jihatidan C++ kompilyatori kodni yuqoridan pastga qarab chiziqli tartibda, faqat bir marta (single-pass) o'qiydi. Agar dasturning asosiy oqimida (masalan, `main` ichida) xotirada hali uchramagan funksiya chaqirilsa, kompilyator CPU registrlariga qanday o'lchamdagi ma'lumotlarni yozishni, "Call Stack" xotirasida qancha joy ajratishni va funksiyadan qanday hajmda javob kutishni bilmaydi va jarayonni xatolik bilan to'xtatadi.

Siz dastur boshida funksiyani e'lon qilganingizda (tana qismisiz yozganingizda), quyidagi quyi darajadagi amallar yuz beradi:

1. Kompilyator xotiradagi maxsus "Symbol Table" (Simvollar jadvali) tuzilmasiga yangi yozuv kiritadi. Bu yozuvda funksiyaning xotiradagi nomi va uning ma'lumotlar turlari haqida ma'lumot bo'ladi.
2. Dastur shu funksiyani chaqirganda, kompilyator Symbol Table'dagi ma'lumotlarga qarab, kerakli "Stack Frame" ni to'g'ri shakllantiradi va CPU parametrlarini to'g'ri registrlarga (masalan, 32-bitli butun sonlar bo'lsa) joylashtirish bo'yicha mashina kodini tayyorlaydi.
3. Lekin bu vaqtda sakrash (Jump) amali uchun aniq xotira manzili hali noma'lum bo'ladi. Kompilyator bu manzil o'rnini vaqtincha bo'sh qoldiradi.
4. Kod to'liq o'qilib, ob'yekt fayli (.obj) yaratilgandan so'ng, "Linker" (Bog'lovchi) dasturi ishga tushadi. U kodning pastki qismida yoki boshqa faylda joylashgan funksiya tanasining asl xotira manzilini topadi va boyagi vaqtincha bo'sh qoldirilgan chaqiruv nuqtalariga o'sha aniq CPU sakrashi kerak bo'lgan manzilni "tikib" (resolve qilib) chiqadi.

### **Funksiya parametrlari nima?**

Bu dasturning asosiy oqimidan (chaqiruvchi nuqtadan) chaqirilayotgan funksiyaning izolyatsiya qilingan xotira hududiga (Call Stack) ma'lumotlarni uzatish uchun ishlatiladigan vositachi o'zgaruvchilar.

Mexanizm jihatidan, CPU (protsessor) funksiya joylashgan xotira manziliga sakrashdan (jump) oldin, o'sha funksiyaga kerak bo'ladigan xomashyo ma'lumotlarni tayyorlab berishi kerak. Operatsion tizimning chaqiruv konvensiyasiga (Calling convention) qarab, bu ma'lumotlar yo to'g'ridan-to'g'ri CPU'ning o'ta tezkor registrlariga (masalan, RDI, RSI) yoziladi, yoki xotiraning vaqtinchalik "Stack" qismiga joylashtiriladi. Yangi funksiya ishga tushganda, u o'ziga kerakli qiymatlarni aynan shu registrlar yoki Stack xotiradan o'qib oladi.

### **Funksiyaning qaytaruvchi qiymati (****`return`****)  nima?**

Bu funksiya o'z ishini yakunlagach, xotiradagi (Call Stack) izolyatsiya qilingan hududi tozalanmasidan darhol oldin, hisob-kitob natijasini chaqiruvchi asosiy dastur oqimiga uzatib berish apparat mexanizmidir. Dasturiy ta'minot muhandisligi talabalariga C++ arxitekturasini o'rgatishda bu jarayonni bevosita protsessor registrlari darajasida tushuntirish eng aniq yondashuv hisoblanadi.

Mexanizm jihatidan, qachonki CPU funksiya ichidagi `return` buyrug'iga kelsa, mashina darajasida quyidagi to'rtta bosqich yuz beradi:

- **Natijani yuklash:** CPU hisoblangan yakuniy qiymatni xotiraning Stack qismidan (yoki arifmetik qurilmadan) olib, to'g'ridan-to'g'ri protsessorning o'ta tezkor maxsus registrlariga yozadi. Masalan, x86 arxitekturasida butun sonlar odatda `EAX` (32-bit) yoki `RAX` (64-bit) registriga, haqiqiy sonlar esa `XMM0` registriga saqlanadi.
- **Xotirani tozalash (Stack Unwinding):** CPU joriy funksiya uchun ajratilgan "Stack Frame" hududini yo'q qiladi. Ya'ni, Stack Pointer (SP) ko'rsatkichi funksiya chaqirilishidan oldingi holatiga qaytariladi va u yerdagi barcha mahalliy o'zgaruvchilar xotirasi operatsion tizim tomonidan bo'shatiladi.
- **Orqaga sakrash (RET instruction):** CPU Stack'da dastlab saqlab qo'yilgan chaqiruvchi nuqtaning xotira manzilini o'qiydi (pop) va asosiy kod oqimidagi o'sha manzilga qat'iy sakraydi.
- **Natijani o'qish:** Asosiy oqim to'xtagan joyidan ishlashni davom ettiradi. O'zlashtirish operatori (`=`) ishlaganda, CPU bevosita boyagi `EAX/RAX` registridan tayyor qiymatni olib, uni asosiy oqimdagi yangi o'zgaruvchiga yozib qo'yadi.

Agar funksiya e'lonida `void` (bo'sh) tipi ko'rsatilgan bo'lsa, yuqoridagi mexanizmning faqat xotira tozalash va orqaga sakrash qismlari bajariladi. Maxsus registrlarga asosiy dastur uchun hech qanday uzatiluvchi qiymat yozilmaydi.

```cpp
#include <iostream>

// int qaytaruvchi funksiya: Natija CPU ning RAX (yoki EAX) registriga yoziladi
int kubniHisobla(int son) {
    int natija = son * son * son;
    return natija; // CPU bu yerdagi qiymatni registrga yuklab, so'ngra RET buyrug'ini beradi
}

// void qaytaruvchi funksiya: Registrga hech narsa yozilmaydi, faqat sakrash yuz beradi
void ekrangaChiqar(int qiymat) {
    std::cout << "Xotiradan o'qilgan yakuniy javob: " << qiymat << "\n";
    return; // Majburiy emas, lekin funksiya ishlashini to'xtatib darhol orqaga qaytaradi
}

int main() {
    int tayanchSon = 4;

    // 1. CPU kubniHisobla xotira manziliga sakraydi. 
    // 2. Qaytib kelgach, asosiy oqim tayyor natijani to'g'ridan-to'g'ri RAX registridan o'qib, 'xotiraJavobi' ga yozadi.
    int xotiraJavobi = kubniHisobla(tayanchSon); 

    // 3. CPU ekrangaChiqar manziliga sakraydi va u yerdan hech qanday ma'lumot yuklamasdan qaytadi.
    ekrangaChiqar(xotiraJavobi);

    return 0;
}
```

---

## Amaliy qism

**Funksiya nima va u nima uchun kerak?**

C++ dasturlash tilida **funksiya** — bu ma'lum bir vazifani bajarish uchun mo'ljallangan, bir-biriga bog'liq bo'lgan bayonotlar (kod qatorlari) to'plamidir. Uni katta mexanizmdagi alohida ishlaydigan kichik qism deb tasavvur qilish mumkin.

**Funksiyaning afzalliklari:**

- **Kod qayta ishlatilishi**: Bir marta yozib, ko'p marta ishlatish
- **Modullik**: Dasturni mantiqiy qismlarga ajratish
- **Oson debug qilish**: Xatolarni topish va tuzatish osonlashadi
- **O'qish qulayligi**: Kod tushunarli va tartibli bo'ladi

**Umumiy sintaksis:**

```cpp
qaytaruvchi_turi funksiya_nomi(parametrlar) {
    // Funksiya tanasi 
    // Kod
    return qiymat; // agar kerak bo'lsa
}
```

### **Funksiyaning qismlari:**

1. **Qaytish turi**: Funksiya qaytaradigan ma'lumot turi (`int`, `double`, `void` va h.k.)
2. **Funksiya nomi**: Funksiyani identifikatsiya qiluvchi nom
3. **Parametrlar**: Funksiyaga uzatiladigan ma'lumotlar (ixtiyoriy)
4. **Funksiya tanasi**: Bajariladigan kod
5. **return**: Qaytariladigan qiymat (agar qaytish turi `void` bo'lmasa)

Birinchi qator funksiyaning sarlavhasini ifodalaydi. Avval funksiyaning qaytaradigan turi ko‘rsatiladi. Agar funksiya hech qanday qiymat qaytarmasa, **void** turi ishlatiladi.

Keyin funksiyaning nomi yoziladi, bu ixtiyoriy identifikatordir. Funksiya nomlash qoidalari o‘zgaruvchilarni nomlash qoidalariga o‘xshaydi.

Funksiya nomidan keyin qavslar ichida parametrlar ro‘yxati beriladi. Funksiya parametrga ega bo‘lmasligi ham mumkin, bu holda bo‘sh qavslar qo‘yiladi.

Funksiya sarlavhasidan keyin figurali qavslar ichida funksiyaning tanasi joylashadi, u bajariladigan ko‘rsatmalarni o‘z ichiga oladi.

Natijani qaytarish uchun funksiya **return** operatoridan foydalanadi. Agar funksiya qaytariladigan turi sifatida **void**dan boshqa biror turga ega bo‘lsa, u holda **return** operatori yordamida albatta biror qiymatni qaytarishi kerak.

### Funksiyani bajarish

C++ tilida dastur ishga tushirilganda **main** funksiyasi ishga tushadi. Dasturda aniqlangan boshqa funksiyalar esa avtomatik ravishda bajarilmaydi. Funksiyani bajarish uchun uni chaqirish kerak bo‘ladi. Funksiya chaqiruvining shakli quyidagicha:

```bash
funksiya_nomi(argumentlar);
```

Funksiya nomidan keyin qavslar yoziladi, ularning ichida funksiyaga yuboriladigan parametr qiymatlari – **argumentlar** ko‘rsatiladi.

Masalan, eng oddiy funksiyani aniqlab, uni bajaramiz:

```cpp
#include <iostream>
 
void hello()
{
    std::cout << "hello" << std::endl;
}
 
int main()
{
    hello();
    hello();
}
```

Bu yerda **hello** nomli funksiya aniqlangan va u **main** funksiyasi ichida ikki marta chaqirilgan. Funksiyalarning asosiy afzalligi shundaki, biz ayrim umumiy amallarni alohida funksiya ko‘rinishida yozib qo‘yishimiz va ularni turli joylarda qayta-qayta chaqirishimiz mumkin.

Natijada dastur ikkita satr chiqaradi:

```bash
hello
hello
```

### Funksiyani e’lon qilish

Funksiyalardan foydalanishda shuni yodda tutish kerakki, **kompilyator funksiya haqida uni chaqirishdan oldin bilishi kerak**. Shu sababli, funksiya chaqiruvi uning ta’rifidan keyin yozilishi lozim (yuqoridagi misoldagidek).

Ba’zi dasturlash tillarida bu muhim emas, ammo C++ tilida katta ahamiyatga ega. Masalan, agar biz avval funksiyani chaqirib, keyin uni ta’riflasak, kompilyatsiya vaqtida xatolik yuz beradi:

```cpp
#include <iostream>
 
int main()
{
    hello();
    hello();
}
 
void hello()
{
    std::cout << "hello" << std::endl;
}
```

Bunday holda, funksiya chaqirilishidan oldin uni **qo‘shimcha ravishda e’lon qilish** zarur. Funksiyani e’lon qilish ba’zan **prototip** deb ham ataladi.

## Nega prototip kerak?

🔹 **Funksiya e’loni (prototipi)** – bu kompilyatorga “bunday funksiya mavjud, keyinroq uning tanasi (kod qismi) yoziladi” deb oldindan xabar berish.
 **Formal ko‘rinishi quyidagicha:**

```bash
<qaytariladigan_tur> funksiya_nomi(parametrlar_turlari);
```

Aslida bu funksiyaning sarlavhasidir. Masalan, **hello** funksiyasi uchun e’lon quyidagicha bo‘ladi:

```cpp
void hello();
```

**Masalan:**

```cpp
#include <iostream>
 
void hello();   // funksiya e’loni
 
int main()
{
    hello();
    hello();
}
 
void hello()    // funksiyaning ta’rifi
{
    std::cout << "hello" << std::endl;
}
```

Bu holda, funksiya ta’rifi chaqiruvdan keyin yozilgan bo‘lsa ham, u oldin e’lon qilingani sababli kompilyator **hello** funksiyasi haqida xabardor bo‘ladi va dastur muammosiz ishlaydi.

### Prototip va funksiyani aniqlashdagi farq

- **Prototip** – faqat **turi va parametrlari** yoziladi, tanasi `{ }` bo‘lmaydi.
- **Aniqlash** – funksiyaning **to‘liq kodi** yoziladi.

**Masalan:**

```cpp
double power(double, int);   // prototip

double power(double base, int exp) {   // aniqlash
    double result = 1;
    for(int i = 0; i < exp; i++)
        result *= base;
    return result;
}
```

### Funksiya parametrlari

Parametrlar yordamida funksiyaga turli qiymatlar uzatish mumkin. Parametrlar funksiyaning nomidan keyin qavs ichida vergul orqali sanab o‘tiladi:

```cpp
(tur_parametr1 nom_parametr1, tur_parametr2 nom_parametr2, ... tur_parametrN nom_parametrN)
```

Har bir parametr uchun uning turi va nomi ko‘rsatiladi.

**Misol: ism va yoshni chiqaruvchi funksiya**

```cpp
#include <iostream>
  
void print(std::string name, unsigned age)
{
    std::cout << "Name: " << name << "\tAge: " << age << std::endl;
}
  
int main()
{
    print("Tom", 38);    // Name: Tom    Age: 38
}
```

Dastur ishga tushirilganda konsolda quyidagicha natija chiqadi:

```bash
Name: Tom    Age: 38
```

`print()` funksiyasi ikkita parametr qabul qiladi va ularning qiymatlarini konsolga chiqaradi.

- Birinchi parametr — `name`, turi `std::string`.
- Ikkinchi parametr — `age`, turi `unsigned int`.

Funksiya chaqirilganda bu parametrlarga qiymatlar uzatilishi kerak:

```cpp
print("Tom", 38);
```

### Argumentlar va parametrlar

Funksiya chaqirilganda parametrga berilgan qiymatlar **argumentlar** deb ataladi. Yuqoridagi misolda argument sifatida satr literal (`"Tom"`) va butun son (`38`) uzatilmoqda.

Argumentlar **tartib bo‘yicha** uzatiladi:

- 1-argument (`"Tom"`) → 1-parametr (`name`)
- 2-argument (`38`) → 2-parametr (`age`)

Argumentlarning turi parametr turiga mos bo‘lishi yoki unga bevosita aylantirilishi (konvertatsiya qilinishi) kerak. Masalan, `"Tom"` satri avtomatik ravishda `std::string` tipiga aylantiriladi.

**O‘zgaruvchilar va konstantalarni argument sifatida uzatish**

```cpp
#include <iostream>
  
void print(std::string name, unsigned age)
{
    std::cout << "Name: " << name << "\tAge: " << age << std::endl;
}
  
int main()
{
    const std::string userName {"Bob"};
    unsigned userAge {42};
    print(userName, userAge);    // Name: Bob    Age: 42 
}
```

Bu yerda:

- `name` parametri `userName` konstantasining qiymatini oladi,
- `age` parametri esa `userAge` o‘zgaruvchisining qiymatini oladi.

### Funksiya prototipi va parametrlari

Agar funksiya **prototipi** ishlatilsa, unda funksiya nomidan keyin qavs ichida parametrlar turlari ko‘rsatilishi shart:

```cpp
#include <iostream>
  
void print(std::string, unsigned);  // print funksiyasining prototipi
  
int main()
{
    print("Sam", 28);    // Name: Sam    Age: 28
}
 
void print(std::string name, unsigned age)
{
    std::cout << "Name: " << name << "\tAge: " << age << std::endl;
}
```

Ixtiyoriy ravishda prototipda parametrlarning nomlarini ham ko‘rsatish mumkin:

```cpp
void print(std::string name, unsigned age);  // funksiya prototipi
```

### Standart (default) argumentlar

Funksiya **standart argumentlarni** qabul qilishi mumkin, ya’ni chaqirilganda ba’zi parametrlar uchun qiymat uzatilmasa, u holda funksiyada oldindan belgilangan qiymatlar ishlatiladi:

```cpp
#include <iostream>
 
void print(std::string name, unsigned age = 18)
{
    std::cout << "Name: " << name << "\tAge: " << age << std::endl;
}
  
int main()
{
    print("Sam");       // Name: Sam    Age: 18
    print("Tom", 22);   // Name: Tom    Age: 22
}
```

Bu yerda `unsigned age = 18` yozuvi parametr uchun **standart qiymat** o‘rnatadi. Agar ikkinchi parametrga qiymat berilmasa, u avtomatik ravishda `18` qiymatini oladi. Konsoldagi natija quyidagicha bo‘ladi:

```cpp
Name: Sam       Age: 18
Name: Tom       Age: 22
```

### Standart qiymatlarni prototipda belgilash

Agar funksiya prototipida parametr uchun standart qiymat berilgan bo‘lsa, uni funksiyaning o‘zida takrorlash shart emas. Qiymat prototipdan olinadi:

```cpp
#include <iostream>
  
void print(std::string, unsigned = 18);  // prototip
  
int main()
{
    print("Sam");       // Name: Sam    Age: 18
    print("Tom", 23);   // Name: Tom    Age: 23
}
 
void print(std::string name, unsigned age)
{
    std::cout << "Name: " << name << "\tAge: " << age << std::endl;
}
```

### Muhim qoida

> **Ixtiyoriy (standart qiymatli) parametrlar faqat majburiy parametr(lar)dan keyin yozilishi kerak.** 

Masalan, agar `name` parametri ham sukut bo‘yicha qiymatga ega bo‘lsa, undan keyin keladigan `age` parametri ham standart qiymat olishi zarur:

```cpp
#include <iostream>
  
void print(std::string = "Undefined", unsigned = 18);  // prototip
  
int main()
{
    print();            // Name: Undefined  Age: 18
    print("Sam");       // Name: Sam    Age: 18
    print("Tom", 23);   // Name: Tom    Age: 23
}
 
void print(std::string name, unsigned age)
{
    std::cout << "Name: " << name << "\tAge: " << age << std::endl;
}
```

Bu yerda `name` parametri ham ixtiyoriy bo‘lgani uchun undan keyin kelgan `age` ham sukut bo‘yicha qiymatga ega bo‘lishi kerak.

### **`void`** **va** **`return`** **ning alohida holati**

Agar funksiya `void` bo‘lsa, `return` yozish shart emas. Lekin agar xohlasak, funksiyani muddatidan oldin to‘xtatish uchun `return;` dan foydalanish mumkin.

```cpp
void tekshir(int son) {
    if (son < 0) {
        cout << "Manfiy son kiritildi. Chiqish..." << endl;
        return; // Funksiyani shu yerda tugat (keyingi qatorga o'tmaydi)
    }
    cout << "Siz kiritgan son: " << son << endl;
}
```

Agar `son` manfiy bo‘lsa, funksiya `return;` ga kelib, darhol tugaydi va `cout << "Siz kiritgan son..."` qatori bajarilmaydi.
