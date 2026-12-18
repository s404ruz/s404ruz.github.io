---
title: "IDE o‘rnatish, “Hello World” dasturi, C++ sintaksisi"
course: "dasturlash-1"
kind: "mavzu"
number: 1
slug: "1-mavzu"
notionId: "26abf1d8-d31f-80c0-a6e7-c36b59030e3a"
updated: "2026-12-16T12:35:00.000Z"
---

---

> ### 💡 Bu kursning maqsadi — sizlarga nafaqat qaysidir bir dasturlash tilini o'rgatish, balki barcha tillar uchun asos bo'lib xizmat qiladigan fundamental printsiplar, konsepsiyalar va yondashuvlar bilan tanishish.

> **Dasturlash** - bu shunchaki kod yozish emas. Bu - muammoni tushunish, uni qismlarga bo'lish, mantiqiy yechim yaratish va shu yechimni kompyuter tushunadigan tilga o'girish san'atidir.

---

#### Amaliy mashg'ulot (80 daqiqa) — asosiy qismi ataylab xato qildirish

| Vaqt  | Faoliyat                                                                   |
| ----- | -------------------------------------------------------------------------- |
| 0–10  | O'rnatishni tekshirish, loyiha yaratish                                    |
| 10–25 | "Hello World" ni **qo'lda terish** (nusxa ko'chirish qat'iyan man etiladi) |
| 25–55 | Boshqariladigan xatolar seriyasi                                           |
| 55–70 | Mustaqil o'zgartirish: o'z ismini chiqarish, bir necha satr                |
| 70–80 | Loyiha papkasini ochib ko'rish, `.exe` faylni topish                       |

---

![](/notion/3debf1d8d31f8022a69ef882ac4b8c11.webp)

![](/notion/3debf1d8d31f805b8e22c39fb5ff2a47.webp)

![](/notion/3debf1d8d31f8025a69af3e4f660b07a.webp)

---

Integrated Development Environment - bu nima?

Dasturiy ta'minot yaratish jarayoni faqat dastur kodini yozishdan iborat emas. Dasturchi kod yozadi, uni mashina tiliga o'giradi, xatolarni qidiradi, natijani sinovdan o'tkazadi, kod matnini qayta tahrirlaydi va bularning barchasini o'nlab, ba'zan yuzlab fayllar doirasida bajaradi. Ushbu amallarning har biri uchun alohida dastur (utilita) mavjud bo'lib, ularni ketma-ket va alohida ishlatish qiyinchilikka aylanadi.

**Integratsiyalashgan dasturlash muhiti** (ing. _Integrated Development Environment_, qisqartma — **IDE**) — dasturiy ta'minotni ishlab chiqishning barcha asosiy bosqichlarini qo'llab-quvvatlovchi vositalarni yagona, izchil foydalanuvchi interfeysi ostida birlashtiruvchi dasturiy tizimdir.

IDE yangi funksional imkoniyat yaratmaydi; u allaqachon mavjud bo'lgan mustaqil vositalarni (matn muharriri, kompilyator, bog'lovchi, nosozliklarni bartaraf etish vositasi) o'zaro bog'laydi va ular orasidagi ma'lumot almashinuvini avtomatlashtiradi.

#### Kompilyator va bog'lovchi bilan integratsiya

IDE kompilyatorni o'zida saqlamaydi, balki unga _murojaat qiladi_. C++ misolida dastur matnining bajariluvchi faylga aylanish zanjiri quyidagicha:

![](/notion/3d1bf1d8d31f80c9acf8f78e2d9f7c79.webp)

Foydalanuvchi "**Build**" tugmasini bosganida IDE mana shu bosqichlarni tegishli parametrlar bilan ketma-ket ishga tushiradi, kompilyatorning matnli xabarlarini tahlil qiladi va har bir xatoni manba fayldagi aniq satrga bog'laydi.

**1. Dastlabki kod (Source Code)**

```cpp
int a = 2;
int b = 3;
int c = a + b;
```

**2. Assambleya kodi (Assembly Code)**

```cpp
LOAD R1, [Manzil_A]  // a (2) ni R1 registriga yuklash
LOAD R2, [Manzil_B]  // b (3) ni R2 registriga yuklash
ADD R1, R2           // R1 va R2 ni qo'shish
STORE [Manzil_C], R1 // Natijani c ning manziliga saqlash
```

**3. Mashina kodi (Machine Code)**

```cpp
10010001 00000010  (LOAD buyrug'i)
10010010 00000011  (LOAD buyrug'i)
01010001 00000010  (ADD buyrug'i)
11000011 00000001  (STORE buyrug'i)
```

#### Qo'shimcha komponentlar

- **versiyalarni nazorat qilish tizimi bilan integratsiya** (Git);
- **avtomatik testlarni** ishga tushirish vositalari;
- **refaktoring** vositalari - kod tuzilishini uning xulq-atvorini o'zgartirmasdan qayta qurish (masalan, o'zgaruvchi nomini butun loyiha bo'ylab bir vaqtda almashtirish);
- **statik tahlilchilar** - dasturni bajarmasdan turib potensial xatolarni aniqlash.

#### IDE larning tasnifi

**Qo'llab-quvvatlanadigan tillar soni bo'yicha:**

- _ixtisoslashgan_ — bitta til yoki platformaga mo'ljallangan (Xcode, **CLion**);
- _universal_ — plaginlar orqali ko'plab tillarni qo'llab-quvvatlaydi (Eclipse, VS Code).

**Ishlash muhiti bo'yicha:**

- _lokal_ — foydalanuvchi kompyuteriga o'rnatiladi;
- _bulutli_ — brauzer orqali ishlaydi, hisoblash serverda bajariladi (Replit, GitHub Codespaces, onlayn kompilyatorlar).

#### C++ tili uchun keng tarqalgan muhitlar

| Muhit         | Platforma             | Xususiyati                                                    |
| ------------- | --------------------- | ------------------------------------------------------------- |
| Code::Blocks  | Windows, Linux, macOS | Yengil, bepul, o'quv maqsadlariga mos                         |
| Visual Studio | Windows               | Kuchli debugger, MSVC kompilyatori                            |
| **CLion**     | Kroos-platforma       | CMake bilan chuqur integratsiya, talabalarga bepul litsenziya |
| Qt Creator    | Kroos-platforma       | Grafik interfeysli ilovalar uchun                             |
| VS Code       | Kroos-platforma       | Kengaytmalar orqali sozlanadi                                 |

### **CLion ni o’rnatish**

CLion — JetBrains kompaniyasining tijorat mahsuloti, ammo 2025-yildan boshlab **notijorat maqsadlarda bepul** foydalanish mumkin. O'qish, mustaqil ta'lim va havaskorlik loyihalari shu toifaga kiradi, ya'ni talaba uchun qo'shimcha xarajat talab qilinmaydi.

#### Windows tizimida o'rnatish

`jetbrains.com/clion/download` sahifasidan Windows uchun `.exe` faylini yuklab oling.
O'rnatuvchini ishga tushiring va bosqichlarni ketma-ket bajaring. Sozlash oynasida quyidagi bandlarni belgilash tavsiya etiladi:

- **Create Desktop Shortcut** — ish stolida yorliq yaratish;
- **Add "bin" folder to the PATH** — buyruqlar satridan chaqirish imkoniyati;
- **.c / .cpp / .h** — mos fayl kengaytmalarini CLion bilan bog'lash.

Windows uchun CLion tarkibida **MinGW** to'plami (kompilyator, bog'lovchi, debugger) tayyor holda keladi va o'rnatishdan so'ng avtomatik aniqlanadi.

Agar boshqa to'plamdan foydalanish zarur bo'lsa (Visual Studio ning MSVC kompilyatori, Cygwin yoki WSL), uni `Settings → Build, Execution, Deployment → Toolchains` bo'limida qo'lda ulash mumkin. Boshlang'ich bosqichda bunga ehtiyoj yo'q.

#### Linux tizimida o'rnatish (Ubuntu/Debian misolida)

#### Avval kompilyatorni o'rnating

Linuxda CLion kompilyator bilan birga kelmaydi. Terminalda:

```bash
sudo apt update
sudo apt install build-essential gdb cmake
```

Bu buyruq `gcc`, `g++`, `make` (build-essential tarkibida), debugger (`gdb`) va yig'ish tizimini (`cmake`) o'rnatadi.
**Tekshirish:**

```bash
g++ --version
gdb --version
cmake --version
```

Uchala buyruq ham versiya raqamini qaytarsa, muhit tayyor.

**CLion** ni o'rnatish arxivdan. Rasmiy saytdan `.tar.gz` arxivini yuklab oling, so'ng:

```bash
sudo tar xzf CLion-*.tar.gz -C /opt/
sh /opt/clion-*/bin/clion.sh
```

Ish stoli menyusida yorliq hosil qilish uchun dastur ichida: **Tools → Create Desktop Entry**.

---

### Run va Debug

Ko‘plab yangi boshlovchilar CLion, VSCode yoki boshqa IDE’da Run va Debug tugmalari orasidagi farqni chalkashtirib yuborishadi.

1. **Run — oddiy ishga tushirish**
Dastur kompilyatsiya qilinadi va ishlatiladi.
Dastur qanday yozilgan bo‘lsa, shunday bajariladi.
Agar xatolik (bug) chiqsa, faqatgina xato xabari (error) yoki chiqarilgan natijani ko‘rasiz.
2. **Debug — xatoni izlash rejimi**
Dastur ham kompilyatsiya qilinadi, lekin maxsus debug ma’lumotlari qo‘shiladi.

**Debugger** - dasturni nazorat ostida bajarish imkonini beruvchi vosita. Uning asosiy imkoniyatlari:

- **to'xtash nuqtalari** (breakpoints) qo'yish;
- dasturni **qadamba-qadam bajarish** (step over, step into);
- ixtiyoriy momentda **o'zgaruvchilar qiymatini kuzatish**;
- **chaqiruvlar stekini** (call stack) ko'rish.

---

## C++ sintaksisi

Har qanday tabiiy tilda bo'lgani kabi, dasturlash tilida ham ikki qatlamli qoidalar tizimi amal qiladi:

- **Sintaksis** — matn qanday yozilishi kerakligini belgilaydi (harflar, so'zlar, tinish belgilarining joylashuvi);
- **Semantika** — yozilgan matn qanday ma'no anglatishini belgilaydi.

Sintaktik jihatdan xato bo'lgan dastur umuman kompilyatsiya qilinmaydi. Sintaktik jihatdan to'g'ri, ammo semantik jihatdan noto'g'ri dastur esa muvaffaqiyatli kompilyatsiya qilinadi va noto'g'ri natija beradi. O'zbek tilida "Kitob meni o'qidi" jumlasi grammatik jihatdan to'g'ri, lekin ma'nosiz bo'lganidek, dasturda ham shunday holat yuzaga kelishi mumkin.

Kompilyator faqat sintaksisni nazorat qiladi. Semantika uchun mas'uliyat butunlay dasturchi zimmasida qoladi. Ushbu qoidani boshidanoq o'zlashtirish zarur: 

> 🕵️ **kompilyatorning jim turishi dasturning to'g'riligini anglatmaydi**.

#### Eng sodda dasturning tuzilishi:

```cpp
#include <iostream>

int main() {
    std::cout << "Assalomu alaykum!" << std::endl;
    return 0;
}
```

Ushbu olti satr C++ dasturining minimal, ammo to'liq namunasidir. Uni tarkibiy qismlarga ajratamiz.

`#include <iostream>`

`#` belgisi bilan boshlanuvchi satr — **preprotsessor direktivasi**. Preprotsessor kompilyatsiyadan oldin ishga tushuvchi dastur bo'lib, u manba matnni tayyorlaydi.

`include` – bu **preprotsessor direktivasi** hisoblanadi. Har bir preprotsessor direktivasi bitta qatorga yoziladi. Oddiy C++ instruksiyalaridan farqli o'laroq, ular nuqtali vergul (`;`) bilan tugamaydi; direktivaning tugashi yangi qatorga o'tish bilan belgilanadi. Bundan tashqari, direktiva **panjara belgisi (****`#`****)** bilan boshlanishi shart. `include` direktivasi dastur kodining aynan shu joyiga qaysi fayl va kutubxonalarni ulash kerakligini aniqlaydi.

`<iostream>` — standart kiritish-chiqarish oqimlarini e'lon qiluvchi sarlavha fayl. Aynan shu fayl tufayli dasturda `std::cout` va `std::cin` obyektlaridan foydalanish mumkin bo'ladi.

Ikki xil yozuv shakli mavjud:

| Yozuv                        | Qayerdan qidiriladi               |
| ---------------------------- | --------------------------------- |
| `#include <iostream>`        | Standart kutubxona kataloglaridan |
| `#include "mening_faylim.h"` | Avval joriy loyiha katalogidan    |

#### Bosh funksiya: `int main() { ... }`

`main` — dasturning **kirish nuqtasi**. Operatsion tizim dasturni ishga tushirganda aynan shu funksiyani qidiradi va bajarishni undan boshlaydi. Har bir bajariluvchi C++ dasturida `main` funksiyasi aynan bitta bo'lishi shart. Uning `main` nomi qat'iy belgilangan va barcha C++ dasturlari uchun bir xil bo'ladi.
Yozuvni qismlarga ajratamiz:

- `int` — funksiya qaytaradigan qiymat turi (butun son);
- `main` — funksiya nomi (o'zgartirib bo'lmaydi);
- `()` — parametrlar ro'yxati (bu holda bo'sh);
- `{ ... }` — funksiya **tanasi**, ya'ni bajariladigan amallar to'plami.

#### using namespace std;

C++ tilida standart kutubxonadagi barcha elementlar (masalan, `cout`, `cin`, `string`, `vector` va boshqalar) `std` (standard so'zining qisqartmasi) nomlar fazosi (namespace) ichida joylashgan. Nomlar fazosi - bu o'zgaruvchilar, funksiyalar va klasslar nomlarini guruhlash uchun ishlatiladigan mexanizm. Bu nomlarning boshqa kutubxonalar yoki siz yozgan koddagi nomlar bilan to'qnashib ketishining oldini oladi.
Agar siz `std` nomlar fazosidagi biror elementdan foydalanmoqchi bo'lsangiz, uning oldiga `std::` prefiksini qo'yishingiz kerak bo'ladi. Masalan:

```cpp
#include <iostream>

int main() {
	std::cout << "Salom, dunyo!" << std::endl;
	return 0;
}
```

`using namespace std;` buyrug'i esa kompilyatorga "men `std` nomlar fazosidagi barcha elementlardan to'g'ridan-to'g'ri, `std::` prefiksisiz foydalanmoqchiman" deb aytadi. Bu buyruqdan so'ng yuqoridagi kodni quyidagicha yozish mumkin:

```cpp
#include <iostream>
using namespace std;
int main() {
cout << "Salom, dunyo!" << endl;
return 0;
}
```

#### Ishlatishning afzalliklari:

- **Kodning qisqaligi:** `std::` prefiksini har safar yozish shart bo'lmagani uchun kod hajmi kamayadi.
- **O'rganish jarayonida qulaylik:** C++ ni yangi o'rganayotganlar uchun kodni soddaroq va tushunarliroq qiladi. Kichik va oddiy dasturlar uchun bu juda qulay.

#### Ishlatishning kamchiliklari:

- **Nomlar to'qnashuvi (Name Collision):** Bu eng katta va eng jiddiy muammo. `std` nomlar fazosi yuzlab nomlarni o'z ichiga oladi. Agar siz o'z kodingizda yoki boshqa bir kutubxonada `std` dagi nom bilan bir xil nomga ega o'zgaruvchi, funksiya yoki klass yaratsangiz, kompilyator qaysi birini ishlatishni bilmay, xatolik beradi.

#### Ishlatmasak nima bo’ladi:

Agar `using namespace std;` ni ishlatmasangiz, standart kutubxonadagi har bir elementni chaqirishdan oldin `std::` prefiksini qo'yib yozishingizga to'g'ri keladi. Bu biroz ko'proq yozishni talab qilsa-da, yuqorida aytilgan nomlar to'qnashuvi va tushunarsizlik kabi jiddiy muammolarning oldini oladi.

> **Sintaksis** — bu kompilyator (dasturimizni kompyuter tushunadigan tilga o'girib beruvchi tarjimon) sizni "tushunishi" uchun amal qilishingiz kerak bo'lgan qat'iy qoidalar to'plamidir. Agar biror qoidani buzsangiz, kompilyator xato beradi va dasturingiz ishlamaydi.  
> 

---

#### **Instruksiyalar(buyruqlar)**

C++ dasturi **ko‘rsatmalar** (instructions) to’plamidan tashkil topadi. Har bir ko‘rsatma (statement) ma’lum bir amalni bajaradi. C++ tilida ko‘rsatma oxirida nuqta-vergul (`;`) belgisi qo‘yiladi. Ushbu belgi kompilyatorga ko‘rsatma tugaganini bildiradi.

**Masalan:**

```cpp
std::cout << "Hello World!";
```

Bu qator konsolga `"Hello World!"` matnini chiqaradi. Shu sababli u ko‘rsatma(buyruq) hisoblanadi va oxirida nuqta-vergul bilan yakunlanadi. 

Uning tarkibi:

- `std::cout` — standart chiqish oqimi obyekti (_character output_);
- `<<` — chiqarish operatori; ma'lumot oqim **tomon** yo'naltirilishini bildiradi;
- `"Assalomu alaykum!"` — satrli o'zgarmas (string literal);
- `std::endl` — kursorni yangi satrga o'tkazadi va buferni tozalaydi;
- `;` — operatorning tugaganini bildiradi.

#### `return`  buyrug’i

Funksiya oxirida `return` instruksiyasi keladi:

```cpp
return 0;
```

Bu instruksiya funksiya bajarilishini yakunlaydi va boshqaruvni funksiya chaqirilgan joyga qaytaradi. `main` funksiyasi holatida boshqaruv **operatsion tizimga** uzatiladi.

`return` operatoridan keyingi **`0`** **soni** operatsion tizimga funksiya **muvaffaqiyatli, xatolarsiz** yakunlanganini bildiradi.

Shuni ham ta'kidlash joizki, `main` funksiyasida `return 0;` instruksiyasini yozmaslik ham mumkin. Bu holda kompilyator uni avtomatik tarzda o'zi qo'shib qo'yadi.

#### Izohlar (Kommentariylar)

Dastur kodi **izohlar**ni o'z ichiga olishi mumkin. Izohlar dasturning ma'nosini, uning u yoki bu qismi nima qilishini tushunishga yordam beradi. Kompilyatsiya vaqtida izohlar e'tiborga olinmaydi va dasturning ishlashiga yoki hajmiga hech qanday ta'sir ko'rsatmaydi.

C++ tilida izohlarning ikki turi mavjud: **bir qatorli** va **ko'p qatorli**.

**Bir qatorli izoh** ikkita slash (`//`) belgisidan keyin bitta qatorda joylashadi:

```cpp
// Bu bir qatorli izoh
std::cout << "Hello World!";   // Bu ham instruksiya yonidagi izoh
```

**Ko'p qatorli izoh** `/*` va `*/` belgilari orasiga yoziladi. U bir nechta qatorni egallashi mumkin. Masalan:

```cpp
/*
    Bu ko'p qatorli izoh.
    U dasturning bir necha qatorini
    tushuntirish uchun ishlatilishi mumkin.
*/
int main()
{
    // ...
}
```

Yaxshi izoh yozish – bu dasturchining madaniyati va mahoratining bir qismidir. Izohlar kod nima qilayotganini emas, balki **nega** shunday qilayotganini tushuntirishi kerak. Bu kelajakda o'zingiz yoki boshqa hamkasblaringiz kodingizni o'qiganda juda katta yordam beradi!

> 🕵️ Sintaksis — bu mashq talab qiladigan narsa. Dastlab xatolarga yo'l qo'yishingiz tabiiy hol. Eng muhimi — kompilyatorning xabarlarini diqqat bilan o'qishni o'rganish. U sizning eng yaqin yordamchingiz bo'lib, "Siz 5-qatorda nuqtali vergulni unutdingiz" kabi xatolaringizni ko'rsatib turadi.

#### Dasturning umumiy tarkibiy sxemasi

Hajmi kattaroq dasturlar odatda quyidagi tartibda tuziladi:

```cpp
// 1. Preprotsessor direktivalari
#include <iostream>
#include <string>

// 2. Nomlar fazosi bilan ishlash (ixtiyoriy)

// 3. Global o'zgarmaslar va turlar e'loni
const double PI = 3.14159;

// 4. Funksiyalar prototipi (e'loni)
int kvadrat(int son);

// 5. Bosh funksiya
int main() {
    std::cout << kvadrat(5) << std::endl;
    return 0;
}

// 6. Funksiyalar ta'rifi
int kvadrat(int son) {
    return son * son;
}
```

Ushbu tartib majburiy emas, ammo umumqabul qilingan. Uning asosida bitta muhim qoida yotadi: **C++ da har qanday nom ishlatilishidan oldin e'lon qilingan bo'lishi kerak.** Kompilyator manba faylni yuqoridan pastga qarab bir marta o'qiydi; hali uchratmagan nomni u tanimaydi.

### Sintaksisning asosiy qoidalari

Qoida 1. Har bir operator nuqtali vergul bilan tugaydi

```cpp
int a = 5;
std::cout << a;
```

Nuqtali vergul — operatorning tugaganini bildiruvchi belgi, xuddi gapdagi nuqta kabi. U unutilganda kompilyator xatoni odatda **keyingi** satrda ko'rsatadi, chunki u ikki operatorni bitta deb o'qiydi. Shu bois `expected ';' before ...` xabarini ko'rganda, ko'rsatilgan satrdan bir qator yuqoriga qarash lozim.

Qoida 2. Katta va kichik harflar farqlanadi

`son`, `Son` va `SON` — uchta turli identifikator. `main` o'rniga `Main` yozilsa, kompilyator xato bermaydi, ammo bog'lovchi `undefined reference to 'main'` xabarini beradi: sintaksis to'g'ri, lekin dasturning kirish nuqtasi topilmadi.

Qoida 3. Format erkin

Kompilyator uchun bo'sh joylar, tabulyatsiya va satr ko'chirishlar ahamiyatsiz. Quyidagi ikki yozuv kompilyator nuqtai nazaridan aynan bir xil:

```cpp
int main(){std::cout<<"Salom";return 0;}
```

```cpp
int main() {
    std::cout << "Salom";
    return 0;
}
```

Qoida 4. Qavslar juftligi saqlanadi

Har bir ochilgan `{`, `(`, `[` mos yopiluvchi juftga ega bo'lishi shart. Yopuvchi qavs unutilganda kompilyator `expected '}' at end of input` xabarini beradi va xato o'rnini aniq ko'rsata olmaydi — chunki u faylning oxirigacha o'qib chiqadi.

---

### Kiritish va chiqarish. 

Dastur foydali bo'lishi uchun tashqi dunyo bilan aloqada bo'lishi kerak: foydalanuvchidan ma'lumot qabul qilishi va natijani unga yetkazishi lozim. C++ da bu vazifa **oqim** (ing. _stream_) tushunchasi orqali hal etiladi.

#### Chiqarish:

```cpp
int yosh = 20;
std::cout << "Yosh: " << yosh << std::endl;
```

`<<` — **chiqarish operatori** (ing. _insertion operator_). U o'ng tomonidagi qiymatni chap tomonidagi oqimga joylashtiradi. Belgining shakli yo'nalishni bildiradi: ma'lumot `cout` **tomon** harakat qilmoqda.

`<<` operatorini ketma-ket ishlatish mumkin. E'tibor bering: qo'shtirnoq ichidagi matn o'zgarishsiz chiqariladi, qo'shtirnoqsiz nom esa o'zgaruvchining **qiymati** bilan almashtiriladi.

```cpp
std::cout << "yosh";    // ekranda: yosh
std::cout << yosh;      // ekranda: 20
```

Yangi satrga o'tishning ikki usuli mavjud: `std::endl` va `"\n"`. Ikkinchisi tezroq ishlaydi, chunki buferni tozalamaydi.

#### Kiritish:

`>>` — **kiritish operatori** (ing. _extraction operator_). U oqimdan ma'lumot ajratib olib, o'ng tomonidagi o'zgaruvchiga joylashtiradi. Yo'nalish yana belgi shaklida aks etgan: ma'lumot `cin` dan o'zgaruvchi **tomon** ketmoqda.

```cpp
int son;
std::cout << "Son kiriting: ";
std::cin >> son;
```

`>>` — kiritish operatori; ma'lumot oqimdan o'zgaruvchi **tomon** yo'naladi. Operator yo'nalishini eslab qolish uchun oddiy qoida: strelkalar har doim ma'lumot harakat qilayotgan tomonga qaragan bo'ladi.

Foydalanuvchi qiymatlarni bo'sh joy orqali (`10 20`) yoki har birini alohida satrda kiritishi mumkin — natija bir xil bo'ladi.

```cpp
int a, b;
std::cout << "Ikkita son kiriting: ";
std::cin >> a >> b;
```

#### Satrga o'tish va boshqaruv ketma-ketliklari

Yangi satrga o'tishning ikki usuli mavjud:

```cpp
std::cout << "Birinchi satr" << std::endl;
std::cout << "Ikkinchi satr\n";
```

Ular natijasi bo'yicha bir xil ko'rinadi, ammo ichki mexanizmi farq qiladi:

Chiqariladigan ma'lumot avval **buferga** — vaqtinchalik xotira sohasiga to'planadi, so'ngra bir yo'la ekranga uzatiladi. `std::endl` bu uzatishni majburan amalga oshiradi. Ko'p sonli chiqarishlarda `std::endl` dan doimiy foydalanish dasturni sekinlashtiradi, shu bois amaliyotda ko'pincha `"\n"` afzal ko'riladi.
**Boshqaruv ketma-ketliklari:**

| Ketma-ketlik | Ma'nosi                         |
| ------------ | ------------------------------- |
| `\n`         | Yangi satr                      |
| `\t`         | Gorizontal tabulyatsiya         |
| `\\`         | Teskari chiziq belgisining o'zi |
| `\"`         | Qo'shtirnoq                     |
| `\'`         | Apostrof                        |

### Kod yozish uslubi

Uslub qoidalari kompilyator tomonidan tekshirilmaydi, ammo kodning o'qilishini ta'minlaydi.

1. **Tab(otstup).** Har bir ichki blok 4 ta bo'sh joyga surib yoziladi. CLion da `Ctrl+Alt+L` (Windows/Linux) tugmalari kodni avtomatik formatlaydi.
2. **Mazmunli nomlar.** `a`, `b`, `x1` o'rniga `talabaSoni`, `ortachaBaho`.
3. **Bitta satrda — bitta operator.**
4. **Bo'sh satrlar** mantiqiy bloklarni ajratish uchun ishlatiladi.
5. **Nomlash uslubi izchil bo'lsin:** `talaba_soni` yoki `talabaSoni` — ikkalasi ham to'g'ri, lekin butun loyiha bo'ylab bittasi tanlanadi.

### Xatolarning tasnifi

Boshlang'ich bosqichda xato turlarini farqlash ko'nikmasi alohida ahamiyatga ega.

| Turi                     | Qachon aniqlanadi     | Namunasi                 | Xabar namunasi                       |
| ------------------------ | --------------------- | ------------------------ | ------------------------------------ |
| **Sintaktik**            | Kompilyatsiya vaqtida | `;` tushib qolgan        | `expected ';' before ...`            |
| **Semantik**             | Kompilyatsiya vaqtida | E'lon qilinmagan nom     | `'x' was not declared in this scope` |
| **Bog'lash**             | Bog'lash bosqichida   | `main` topilmadi         | `undefined reference to 'main'`      |
| **Bajarilish vaqtidagi** | Dastur ishlayotganda  | Nolga bo'lish            | Dastur to'xtaydi                     |
| **Mantiqiy**             | Umuman aniqlanmaydi   | `+` o'rniga `-` yozilgan | Xabar yo'q, natija noto'g'ri         |

Oxirgi ikki turini kompilyator topa olmaydi. Ular sinov (testlash) va nosozliklarni bartaraf etish (debugging) orqali aniqlanadi.

### Nazorat savollari

1. Sintaksis va semantika o'rtasidagi farq nimada? Har biriga misol keltiring.
2. `#include <iostream>` direktivasi qanday vazifani bajaradi? U nima uchun nuqtali vergul bilan tugamaydi?
3. `main` funksiyasining vazifasi nima? Nima uchun dasturda u aynan bitta bo'lishi shart?
4. `return 0;` operatori kimga va nima maqsadda qiymat qaytaradi?
5. Identifikatorga qo'yiladigan beshta talabni sanab bering.
6. `'A'` va `"A"` yozuvlari o'rtasidagi farqni tushuntiring.
7. Nuqtali vergul unutilganda kompilyator nima uchun ko'pincha keyingi satrni ko'rsatadi?
8. `std::` prefiksi nimani anglatadi? `using namespace std;` yozuvining afzalligi va kamchiligi nimada?
9. `<<` va `>>` operatorlarining vazifasi va yo'nalishini izohlang.
10. Kompilyator aniqlay olmaydigan xato turlarini nomlang va ular qanday topiladi.

---

## Amaliy topshiriqlar

**1-topshiriq.** Quyidagi dasturda beshta xato mavjud. Ularni toping, tuzating va har biri qaysi turga (sintaktik, semantik, bog'lash) mansubligini yozing.

```cpp
#include <iostream>

int Main() {
    int 1son = 10;
    int ikkinchi = 20
    std::cout << "Yigindi: " << son1 + ikkinchi << std::endl;
    return 0;
}
```

**2-topshiriq.** Foydalanuvchidan ism va yoshni so'rab olib, quyidagi ko'rinishda javob qaytaruvchi dastur yozing:

> Salom, Aziz! Siz 20 yoshdasiz.

**3-topshiriq.** 2-topshiriqdagi dasturni barcha bo'sh joy va satr ko'chirishlarni olib tashlab, bitta satrda qayta yozing. Dastur ishlayaptimi? Bu nimani isbotlaydi? Qaysi joylarda bo'sh joyni olib tashlab bo'lmadi va nima uchun?

**4-topshiriq.** O'z dasturingizga bir satrli va ko'p satrli izohlar qo'shing. Izohni kompilyator o'qimasligini qanday amaliy usul bilan isbotlash mumkin?

## Git bilan ishlash (qo’shimcha)

---

**Git** - bu versiyalarni boshqarish tizimi bo'lib, dasturiy ta'minot loyihalarining o'zgarishlarini kuzatish va ularni boshqarish uchun ishlatiladi.

#### **Asosiy tushunchalar:**

- **Repository (Repo)**: Loyihaning barcha fayl va versiya tarixini saqlaydigan ombor
- **Commit**: Loyihadagi o'zgarishlarni saqlash
- **Branch**: Mustaqil ishlash uchun ajratilgan loyiha nusxasi
- **Merge**: Ikki branchni birlashtirish

#### **Git ni o’rnatish ketma ketligi:**

- **Windows uchun:** [git-scm.com/download/win](https://git-scm.com/download/win) saytiga kirib, Git Bash dasturini yuklab oling. Oʻrnatish jarayonida standart sozlamalarni qoldirsangiz boʻladi.
- **macOS uchun:** Terminalni oching va `git --version` buyrugʻini kiriting. Agar Git oʻrnatilmagan boʻlsa, tizim oʻrnatishni taklif qiladi. Shuningdek, [Homebrew](https://brew.sh/) orqali ham `brew install git` buyrugʻi bilan oʻrnatish mumkin.
- **Linux uchun:** Terminalda quyidagi buyruqlarni kiriting:
    - Ubuntu/Debian: `sudo apt-get install git`
    - Fedora: `sudo dnf install git`

Oʻrnatishdan soʻng, terminalni qayta ishga tushirib `git --version` buyrugʻi bilan Git'ning muvaffaqiyatli oʻrnatilganini tekshiring.

#### **SSH kalitini yaratish**

SSH kaliti sizning kompyuteringiz va GitHub oʻrtasida xavfsiz aloqani oʻrnatish uchun ishlatiladi. Parol terish oʻrniga, bu kalitlar avtomatik autentifikatsiyani ta'minlaydi.

- **Git Bash** (Windows'da) yoki **Terminal** (macOS/Linux'da) dasturini oching.
- Quyidagi buyruqni kiritib, SSH kalitini yarating. Elektron pochta manzilingizni oʻzgartirishni unutmang:

```bash
ssh-keygen -t ed25519 -C "sizning-email-adresingiz@example.com"
```

Buyruq sizdan kalitni saqlash joyini soʻraydi. Enter tugmasini bosing, shu bilan standart joyda (masalan, `~/.ssh/id_ed25519`) saqlanadi.
Keyingi savolda parolni kiritishni taklif qiladi. Boʻsh qoldirib, Enter tugmasini ikki marta bosing. Bu shuni anglatadiki, siz har safar kalitdan foydalanganda parol soʻramaydi.

Endi sizning kompyuteringizda **ikki kalit** paydo boʻldi:

- **`id_ed25519`** - bu sizning **shaxsiy (private)** kalitingiz. Uni hech kimga bermang.
- **`id_ed25519.pub`** - bu sizning **ochiq (public)** kalitingiz. Bu kalitni GitHub'ga qoʻshasiz.

#### **Ochiq kalitni GitHub'ga qoʻshish**

- Terminalda ochiq kalitning ichidagi ma'lumotni nusxalash uchun quyidagi buyruqni bering:
    - **macOS/Linux uchun:** `cat ~/.ssh/id_ed25519.pub`
    - **Windows uchun:** `cat ~/.ssh/id_ed25519.pub` (Git Bash'da ishlaydi)
- Natijada, "ssh-ed25519 ..." bilan boshlanadigan matn chiqadi. Barcha matnni nusxalab oling.
- GitHub.com saytiga kiring va sozlamalaringizga oʻting: **Settings -> SSH and GPG keys**.
- **"New SSH key"** (Yangi SSH kaliti) tugmasini bosing.
- **Title** (Sarlavha) maydoniga kalit uchun nom bering (masalan, "Mening shaxsiy kompyuterim").
- **Key** (Kalit) maydoniga nusxalangan matnni joylashtiring.
- **"Add SSH key"** (SSH kalitini qoʻshish) tugmasini bosing.

Dasturchi uchun eng muhim va tez-tez ishlatiladigan 10 ta Git buyruqlarining roʻyxatini quyida keltiraman. Ushbu buyruqlar dasturiy loyihalarda versiya boshqaruvi bilan ishlashda asosiy hisoblanadi:

- **git init**
    - Repozitoriy yaratish uchun ishlatiladi. Loyihangiz jildida yangi Git repozitoriysini boshlaydi.
    - Misol: `git init`
- **git clone [url]**
    - Masofaviy repozitoriydan (masalan, GitHub, GitLab) loyihani mahalliy kompyuterga koʻchirib olish.
    - Misol: `git clone https://github.com/username/repo.git`
- **git add [file]**
    - Oʻzgartirilgan fayllarni indeksga (staging area) qoʻshish.
    - Misol: `git add .` (barcha oʻzgartirilgan fayllarni qoʻshish)
    - Misol: `git add index.html` (faqat bitta faylni qoʻshish)
- **git commit -m "xabar"**
    - Indeksga qoʻshilgan oʻzgarishlarni mahalliy repozitoriyga yozish (commit qilish).
    - Misol: `git commit -m "Added new feature"`
- **git push [remote] [branch]**
    - Mahalliy repozitoriyda qilingan oʻzgarishlarni masofaviy repozitoriyga yuborish.
    - Misol: `git push origin main`
- **git pull [remote] [branch]**
    - Masofaviy repozitoriyda yangilangan maʼlumotlarni mahalliy repozitoriyga tortib olish va birlashtirish.
    - Misol: `git pull origin main`
- **git branch**
    - Mavjud branchlarni koʻrish yoki yangi branch yaratish uchun ishlatiladi.
    - Misol: `git branch` (branchlarni roʻyxatini koʻrish)
    - Misol: `git branch new-feature` (yangi branch yaratish)
- **git checkout [branch]**
    - Branchlar oʻrtasida almashish yoki muayyan commitga oʻtish.
    - Misol: `git checkout new-feature` (new-feature branchiga oʻtish)
    - Misol: `git checkout -b new-branch` (yangi branch yaratib, unga oʻtish)
- **git merge [branch]**
    - Bir branchdagi oʻzgarishlarni joriy branchga birlashtirish.
    - Misol: `git merge new-feature` (new-feature branchini joriy branchga birlashtirish)
- **git status**
    - Joriy repozitoriy holatini koʻrish: qaysi fayllar oʻzgartirilgan, indeksga qoʻshilgan yoki commit qilinmaganligini bilish.
    - Misol: `git status`
