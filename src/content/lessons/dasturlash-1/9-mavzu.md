---
title: "Satrlar (Strings) bilan ishlash"
course: "dasturlash-1"
kind: "mavzu"
number: 9
slug: "9-mavzu"
notionId: "41cbf1d8-d31f-81c2-a1f5-d22fee3e8c8e"
updated: "2026-12-16T12:35:00.000Z"
---

### Mundarija

1. Satrlar haqida asosiy tushunchalar — satr va belgi farqi, `string` sinfi, satr e’lon qilish va boshlang‘ich qiymat berish, `cin` va `getline()` orqali kiritish, `length()`, `size()` va `empty()`.
2. Satr belgilariga murojaat qilish va ularni qayta ishlash — indekslash, `[]`, `at()`, `front()` va `back()`, sikl va iteratorlar bilan ko‘rib chiqish, belgilarni tekshirish, `toupper()` va `tolower()`, satrni teskari o‘girish va palindromni tekshirish.
3. Satrlarni birlashtirish va taqqoslash — `+`, `+=` va `append()`, taqqoslash operatorlari, `compare()`, leksikografik tartib va registr ta’siri, ismlarni solishtirish va tartiblash.
4. Satrlarni o‘zgartirish va tahrirlash — `assign()`, `insert()`, `erase()`, `replace()`, `push_back()`, `pop_back()`, `clear()`, `resize()`, sig‘im va `reserve()`, matnni tahrirlash dasturlari.
5. Satr ichidan ma’lumot qidirish va ajratib olish — `find()`, `rfind()`, `find_first_of()` va `find_last_of()` oilasi, `npos`, `substr()`, so‘z va iboralarni qidirish.
6. Satrlar bilan ishlovchi funksiyalar yaratish — qiymat, `const string&` va havola orqali uzatish, funksiyadan satr qaytarish, modulli dasturlash.
7. C uslubidagi satrlar va `string` bilan ishlash — `char` massivlari, nol-belgi, `strlen()`, `strcmp()` va boshqa C funksiyalari, `c_str()` va `data()`, bufer xavfsizligi, `string_view` haqida qisqacha.
8. Satrlar va sonli qiymatlar bilan ishlash — `to_string()`, `stoi()` va `stod()` oilasi, noto‘g‘ri kiritish va istisnolar, `stringstream`, raqamli matnlarni tekshirish.
9. Satrlar ustida standart algoritmlar va matnni tahlil qilish — `count()`, `find_if()`, `transform()`, erase-remove idiomasi, bo‘sh joylarni tozalash, registr va UTF-8 cheklovlari.
10. Kompleks amaliy loyiha: Matn tahlilchisi dasturi — loyiha talablari va arxitekturasi, statistikani hisoblash, qidirish va almashtirish, to‘liq dastur kodi, sinash, mustaqil kompleks topshiriqlar va yakuniy nazorat savollari.

---

## 1-bob. Satrlar haqida asosiy tushunchalar

### Bobning maqsadi

Ushbu bobning maqsadi C++ tilida satr nima ekanini, satrlarni qanday e’lon qilish va boshlang‘ich qiymat berishni, ularni konsolga chiqarish hamda foydalanuvchidan qabul qilishni o‘rgatishdir. Bob yakunida talaba **string** obyektini mustaqil yaratishi, **cin** va **getline()** orqali matn kiritishi, satr uzunligini aniqlashi va bo‘sh satrni tekshirishi kerak.

### 1.1. Satr tushunchasi va dasturlashda uning vazifasi

Dasturlashda ma’lumotlar turli ko‘rinishlarda uchraydi: butun son, haqiqiy son, mantiqiy qiymat va matn. Matnli ma’lumotlar ism, familiya, manzil, mahsulot nomi, xabar, fayl yo‘li yoki foydalanuvchi kiritadigan boshqa yozuvlardan iborat bo‘lishi mumkin.

**Satr (string)** — belgilar ketma-ketligidan tashkil topgan matnli ma’lumotdir. Masalan, "Salom", "C++ dasturlash" va "Ali Karimov" satr hisoblanadi.

Satr tarkibida harflar, raqamlar, bo‘sh joylar, tinish belgilari va maxsus belgilar bo‘lishi mumkin. Satr faqat so‘zdan iborat bo‘lishi shart emas: "Toshkent, 100000" ham satrdir.

C++ dasturlarida satrlar, asosan, standart kutubxonadagi **string** sinfi yordamida qayta ishlanadi. Bu sinf satr uzunligini boshqarish, matnni saqlash va uning ustida amallar bajarishni yengillashtiradi. **string** oddiy ma’lumot turi emas, balki C++ standart kutubxonasidagi sinfdir.

Satrlar quyidagi vazifalarda qo‘llanadi:

- foydalanuvchidan ism, familiya yoki boshqa ma’lumotlarni qabul qilish;
- menyu, xabar va hisobotlarni shakllantirish;
- matnli fayllar bilan ishlash;
- qidiruv tizimlarida so‘z yoki iboralarni izlash;
- ma’lumotlarni tekshirish va tahlil qilish;
- dastur buyruqlari va konfiguratsiya qiymatlarini saqlash.

### 1.2. Belgi (char) va satr (string) o‘rtasidagi farq

**Belgi** - bitta belgi qiymatini ifodalovchi ma’lumot. C++ tilida odatiy tor belgilar uchun **char** turi ishlatiladi. Bitta belgi bir tirnoq bilan yoziladi:

```cpp
using namespace std;
char harf = 'A';
```

**Satr** esa bir yoki bir nechta belgidan, hatto hech qanday belgidan iborat bo‘lmagan bo‘sh ketma-ketlikdan tashkil topishi mumkin. Satr literali qo‘shtirnoq bilan yoziladi:

```cpp
using namespace std;
string soz = "A";
string ism = "Ali";
string bosh = "";
```

Farqni quyidagicha umumlashtirish mumkin:

| Xususiyat    | char                                            | string                        |
| ------------ | ----------------------------------------------- | ----------------------------- |
| Vazifasi     | Bitta belgi qiymati                             | Belgilar ketma-ketligi        |
| Yozilishi    | 'A'                                             | "Ali"                         |
| Bo‘sh qiymat | Bitta char obyekti baribir qiymatga ega bo‘ladi | Bo‘sh satr "" bo‘lishi mumkin |
| Uzunligi     | Bitta char elementi                             | O‘zgaruvchan uzunlik          |
| Qo‘llanishi  | Belgini saqlash                                 | So‘z, jumla va matnni saqlash |

Muhim: **'A'** va **"A"** bir xil yozuv emas. Birinchisi belgi literali, ikkinchisi esa satr literali. Ularni o‘zaro almashtirib ishlatish mumkin deb hisoblamang.

### 1.3. C++ tilida string sinfi

**string** - C++ standart kutubxonasining satrlar bilan ishlash uchun mo‘ljallangan sinfidir. Undan foydalanish uchun **<string>** sarlavha fayli qo‘shiladi.

```cpp
#include <string>
using namespace std;
```

Satr obyektini yaratish:

```cpp
#include <string>
using namespace std;

int main() {
    string message = "Salom";
}
```

Bu yerda:

- **std** — C++ standart kutubxonasi nomlar fazosi;
- **string** — satr sinfining nomi;
- **message** — dasturchi tanlagan obyekt nomi;
- **"Salom"** — satrning boshlang‘ich qiymati.

**string** satrning xotirasini boshqarishni dasturchi zimmasidan ancha yengillashtiradi. Masalan, matn uzayganda yoki qisqarganda, odatda, satr obyektining o‘zi zarur xotirani boshqaradi. Bu xususiyat **char** massivlari bilan qo‘lda ishlashga qaraganda qulayroq.

**string** dan foydalanishda **using namespace std;** yozish mumkin, lekin o‘quv qo‘llanmada nomlar qayerdan kelayotganini aniq ko‘rsatish uchun **string**, **cout** kabi to‘liq nomlardan foydalanamiz.

### 1.4. <string> kutubxonasi, satr e’lon qilish va boshlang‘ich qiymat berish

Satrni e’lon qilishning bir nechta ko‘rinishi bor.

```cpp
using namespace std;
string first;                    // Bo‘sh satr
string second = "Dasturlash";    // Qiymat berib yaratish
string third("C++");             // Qavs yordamida yaratish
string fourth(4, '*');            // To‘rtta * belgisidan iborat satr
string fifth = second;            // Boshqa satrdan nusxa olish
```

Yuqoridagi e’lonlarda:

- **first** — dastlab bo‘sh satr;
- **second** — Dasturlash qiymatiga ega;
- **third** — C++ qiymatiga ega;
- **fourth** — **** qiymatiga ega;
- **fifth** — **second** satrining nusxasi.

Satr e’lon qilingandan keyin unga yangi qiymat berish ham mumkin:

```cpp
using namespace std;
string city;
city = "Toshkent";
```

Bu amal **qiymat o‘zlashtirish (assignment)** deyiladi. Satrni yaratish paytida boshlang‘ich qiymat berish va keyinroq unga qiymat o‘zlashtirish ikki xil holatdir.

**1-misol. Turli usullarda satr yaratish**

**Vazifa:** bo‘sh satr, oddiy satr, qavs orqali yaratilgan satr, takrorlanuvchi belgilar satri va nusxa satrini yaratib, ekranga chiqarish.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string emptyText;
    string greeting = "Salom";
    string course("C++ dasturlash");
    string repeated(3, '!');
    string copied = greeting;

    cout << "emptyText: [" << emptyText << "]\n";
    cout << "greeting: " << greeting << '\n';
    cout << "course: " << course << '\n';
    cout << "repeated: " << repeated << '\n';
    cout << "copied: " << copied << '\n';

    return 0;
}
```

Natija:

```text
emptyText: []
greeting: Salom
course: C++ dasturlash
repeated: !!!
copied: Salom
```

**Tahlil:** **emptyText** satri bo‘sh bo‘lgani uchun kvadrat qavslar orasida hech qanday matn ko‘rinmaydi. **string(3, '!')** ifodasi uchta undov belgisidan tashkil topgan satr hosil qiladi. **copied** esa **greeting** satrining nusxasini oladi.

**Satrlarni yaratish, boshlang‘ich qiymat berish va o‘zlashtirish**

Satr e’lon qilishdan keyin uning qiymatini o‘zgartirish mumkin. Masalan:

```cpp
using namespace std;
string subject = "Matematika";
subject = "Informatika";
```

Birinchi qatorda **subject** obyektiga Matematika qiymati beriladi. Ikkinchi qatorda uning oldingi qiymati Informatika bilan almashtiriladi.

Satr obyektini boshqa satrga nusxalash mumkin:

```cpp
using namespace std;
string original = "C++";
string copy = original;
```

Bu misolda ikkita alohida **string** obyekti mavjud. **copy** dastlab **original** bilan bir xil matnga ega bo‘ladi, biroq ular bir obyekt emas.

Boshlang‘ich bosqichda quyidagi shakllarni farqlay olish muhim:

| Yozilishi           | Mazmuni                            |
| ------------------- | ---------------------------------- |
| string s;           | Bo‘sh satr yaratadi                |
| string s = "Salom"; | Qiymat berib yaratadi              |
| string s("Salom");  | Qavs yordamida yaratadi            |
| s = "Xayr";         | Mavjud satr qiymatini almashtiradi |
| string t = s;       | s qiymatidan nusxa yaratadi        |

### 1.5. Satrlarni ekranga chiqarish va konsoldan kiritish: cin va getline()

Satrni ekranga chiqarish uchun odatda **cout** dan foydalaniladi:

```cpp
using namespace std;
string message = "C++ tilida satrlar";
cout << message << '\n';
```

Foydalanuvchidan satr kiritishning keng tarqalgan ikki usuli bor: **cin >>** va **getline()**.

**cin >> yordamida kiritish**

```cpp
using namespace std;
string name;
cin >> name;
```

Bu usul oqimdan navbatdagi bo‘sh joy bilan ajratilgan so‘zni o‘qiydi. Bo‘sh joy, tab yoki yangi qator belgisi uchraganda o‘qish to‘xtaydi.

Masalan, foydalanuvchi **Ali Valiyev** deb kiritsa, **name** o‘zgaruvchisiga faqat **Ali** yoziladi. Familiya oqimda qoladi.

**getline() yordamida kiritish**

```cpp
using namespace std;
string fullName;
getline(cin, fullName);
```

**getline()** satrni yangi qator belgisigacha o‘qiydi. Shu sababli unda bo‘sh joylar ham saqlanadi. Masalan, **Ali Valiyev** to‘liq satr sifatida qabul qilinadi. Yangi qator belgisi satr qiymatiga qo‘shilmaydi.

| Usul            | O‘qish xususiyati       | Misol kiritish | O‘zgaruvchiga yoziladigan qiymat |
| --------------- | ----------------------- | -------------- | -------------------------------- |
| cin >> s        | Birinchi bo‘sh joygacha | Ali Valiyev    | Ali                              |
| getline(cin, s) | Qator oxirigacha        | Ali Valiyev    | Ali Valiyev                      |

**2-misol. Bitta so‘z va to‘liq ismni kiritish**

**Vazifa:** avval foydalanuvchidan bitta so‘zni, keyin ism-familiyasini to‘liq satr ko‘rinishida qabul qilish.

```cpp
#include <iostream>
#include <limits>
#include <string>
using namespace std;

int main() {
    string firstName;
    string fullName;

    cout << "Ismingizni kiriting: ";
    cin >> firstName;
    cout << "Kiritilgan so'z: " << firstName << '\n';

    cin.ignore(
        numeric_limits<streamsize>::max(), '\n'
    );

    cout << "Ism-familiyangizni kiriting: ";
    getline(cin, fullName);
    cout << "To'liq ism: " << fullName << '\n';

    return 0;
}
```

**Sinov uchun kiritish:**

```text
Shohruz
Shohruz Karimov
```

Natija:

```text
Ismingizni kiriting: Shohruz
Kiritilgan so'z: Shohruz
Ism-familiyangizni kiriting: Shohruz Karimov
To'liq ism: Shohruz Karimov
```

**Tahlil:** **cin >> firstName** birinchi so‘zni o‘qiydi. Kiritish tugagach, oqimda Enter tugmasi sababli qolgan yangi qator belgisi mavjud bo‘ladi. **getline()** shu belgini ko‘rsa, bo‘sh satr o‘qib tugashi mumkin. Shu sababli **cin.ignore()** yordamida joriy qatorning qolgan qismi, jumladan yangi qator belgisi, tashlab yuboriladi. **numeric_limits<streamsize>::max()** esa tashlab yuboriladigan belgilar sonini oqim sig‘imi chegarasigacha belgilaydi.

**Muhim qoida:** **cin >>** dan keyin **getline()** chaqirilsa, ko‘pincha avval qolgan yangi qator belgisini tozalash kerak bo‘ladi. Biroq ketma-ket **getline()** ishlatilayotgan bo‘lsa, qo‘shimcha **ignore()** chaqirish kerak emas.

**cin va getline() funksiyalarining farqi**

Bu ikki usulning farqini to‘g‘ri tushunish foydalanuvchi kiritgan matnning to‘liq yoki qisman o‘qilishini belgilaydi.

Quyidagi kodda muammo mavjud:

```cpp
using namespace std;
string name;
cout << "Ism-familiya: ";
cin >> name;
cout << name << '\n';
```

Agar foydalanuvchi **Ali Valiyev** kiritsa, dastur faqat **Ali** ni chiqaradi. Chunki **operator>>** bo‘sh joyda o‘qishni to‘xtatadi.

To‘liq qator kerak bo‘lsa, quyidagidan foydalaniladi:

```cpp
using namespace std;
string name;
cout << "Ism-familiya: ";
getline(cin, name);
cout << name << '\n';
```

Kiritish usulini vazifaga qarab tanlash kerak: bitta so‘z uchun **cin >>**, bo‘sh joylarni ham o‘z ichiga olgan satr uchun **getline()**.

### 1.6. Satr uzunligini aniqlash: length(), size() va empty()

Satr bilan ishlashda uning nechta elementdan iborat ekanini bilish zarur bo‘ladi. **string** sinfida buning uchun **length()** va **size()** metodlari mavjud.

```cpp
using namespace std;
string language = "C++";

cout << language.length() << '\n';
cout << language.size() << '\n';
```

Har ikkala metod ham satr tarkibidagi **char** elementlari sonini qaytaradi. **string** uchun **length()** va **size()** bir xil natija beradi.

Satr bo‘sh yoki bo‘sh emasligini tekshirish uchun **empty()** metodi ishlatiladi:

```cpp
using namespace std;
string first;
string second = "Matn";

cout << first.empty() << '\n';   // 1, ya'ni true
cout << second.empty() << '\n';  // 0, ya'ni false
```

**empty()** mantiqiy qiymat qaytaradi: satr bo‘sh bo‘lsa **true**, aks holda **false**. Natijani **true** va **false** so‘zlari bilan chiqarish uchun **boolalpha** manipulyatoridan foydalanish mumkin.

**3-misol. Satr uzunligi va bo‘shligini tekshirish**

**Vazifa:** ikki satrning uzunligini aniqlash va ulardan qaysi biri bo‘shligini tekshirish.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text1 = "C++";
    string text2;

    cout << "text1 length: " << text1.length() << '\n';
    cout << "text1 size: " << text1.size() << '\n';
    cout << "text1 empty: " << boolalpha
              << text1.empty() << '\n';
    cout << "text2 empty: " << text2.empty() << '\n';

    text2 = "Matn";
    cout << "text2 length after assignment: "
              << text2.length() << '\n';

    return 0;
}
```

Natija:

```text
text1 length: 3
text1 size: 3
text1 empty: false
text2 empty: true
text2 length after assignment: 4
```

**Tahlil:** **text1** uchta elementdan (C, +, +) iborat. **text2** dastlab bo‘sh bo‘lgani uchun **empty()** metodi **true** qaytaradi. Unga "Matn" qiymati berilgach, uzunligi 4 ga teng bo‘ladi.

> 💡 **Uzunlik va kodlash haqida muhim eslatma**  
> **std:****:string:****:size()** va **length()** matnni odam ko‘radigan harflar yoki grafik belgilar soni sifatida emas, satrda saqlangan **char** elementlari soni sifatida hisoblaydi. UTF-8 kodlashida ayrim belgilar bir nechta bayt bilan ifodalanadi. Shuning uchun o‘zbekcha matndagi tipografik apostrof, kirill yoki boshqa alifbolarga oid ayrim belgilar uchun **length()** ko‘rsatkichi ko‘rinadigan belgilar sonidan katta bo‘lishi mumkin. Bu masala 10-bobda batafsil ko‘rib chiqiladi.

**Diqqat: keng tarqalgan xatolar**

**1. char va string ni aralashtirish**

Noto‘g‘ri:

```cpp
using namespace std;
char name = "Ali";
```

Sababi: **char** bitta belgi uchun mo‘ljallangan, **"Ali"** esa satr literali.

To‘g‘ri:

```cpp
using namespace std;
char letter = 'A';
string name = "Ali";
```

**2. Satr uchun <string> kutubxonasini qo‘shmaslik**

**string** dan foydalaniladigan dasturda **#include <string>** bo‘lishi kerak. **cin** va **cout** uchun esa **#include <iostream>** talab qilinadi.

**3.** **`cin`** **bir qatorni to‘liq o‘qiydi deb o‘ylash**

**`cin >> s`** bo‘sh joygacha o‘qiydi. To‘liq qator uchun **getline()** dan foydalaning.

**4. getline() oldidan qolgan yangi qator belgisini hisobga olmaslik**

Avval **cin >>** ishlatilgan bo‘lsa, keyingi **getline()** bo‘sh satr o‘qishi mumkin. Zarur holatda **ignore()** bilan qolgan qatorni tozalang.

**5. length() va size() ni turli natija beradi deb hisoblash**

**string** uchun bu ikki metod bir xil qiymat qaytaradi.

**6. UTF-8 matn uzunligini ko‘rinadigan harflar soni bilan tenglashtirish**

**string** baytlar ketma-ketligini saqlaydi. Ko‘p baytli belgilar mavjud bo‘lsa, **length()** qiymati ko‘rinadigan belgilar soniga teng bo‘lmasligi mumkin.

**7. empty() natijasini satr sifatida qabul qilish**

**empty()** matn qaytarmaydi; u **bool** turidagi **true** yoki **false** qiymatini qaytaradi.

### Bob bo‘yicha xulosa

Ushbu bobda C++ tilida satr tushunchasi va uning dasturlashdagi vazifasi o‘rganildi. **char** bitta belgi qiymatini, **string** esa belgilar ketma-ketligini ifodalashi ko‘rib chiqildi. Satr yaratish, unga qiymat berish va undan nusxa olish usullari amaliy misollar bilan mustahkamlandi.

Konsol bilan ishlashda **cin >>** birinchi bo‘sh joygacha o‘qishi, **getline()** esa butun qatorni qabul qilishi tushuntirildi. Shuningdek, **length()**, **size()** va **empty()** metodlari o‘rganildi. UTF-8 matnida satr uzunligi baytlar soni bilan bog‘liq bo‘lishi mumkinligi qayd etildi.

Keyingi bobda satrning alohida belgilariga indeks, metod va sikllar yordamida murojaat qilish o‘rganiladi.

### Nazorat savollari

1. Satr nima va u dasturlashda qaysi vazifalarni bajaradi?
2. char va string o‘rtasidagi asosiy farq nimada?
3. string dan foydalanish uchun qaysi sarlavha fayli qo‘shiladi?
4. cin >> va getline() qanday farqlanadi?
5. length() va size() metodlarining natijasi qanday farqlanadi?
6. UTF-8 kodlashida length() qiymati nima sababdan ko‘rinadigan belgilar soniga teng bo‘lmasligi mumkin?

### Amaliy topshiriqlar

**1-topshiriq.** Foydalanuvchidan bitta so‘z qabul qiling. Uni ekranga chiqaring va uzunligini aniqlang.

**2-topshiriq.** Foydalanuvchidan ism-familiyasini to‘liq qator ko‘rinishida qabul qiladigan dastur tuzing. Kiritilgan satrni va uning uzunligini chiqaring.

**3-topshiriq.** Bo‘sh string yarating. **empty()** yordamida uning bo‘shligini tekshiring. Keyin unga qiymat bering va tekshiruvni takrorlang.

**4-topshiriq.** Bitta **char** o‘zgaruvchi va bitta **string** o‘zgaruvchi yarating. Ularning qiymatini chiqarib, ma’lumot turlari va vazifalarini izohlang.

**5-topshiriq.** Foydalanuvchidan avval yoshini butun son sifatida, keyin to‘liq ismini satr sifatida qabul qiling. **cin >>** dan keyin **getline()** to‘g‘ri ishlashi uchun oqimdagi qolgan yangi qator belgisini tozalang.

**6-topshiriq.** Dasturda kamida beshta turli satr yaratib, ularning **length()**, **size()** va **empty()** natijalarini taqqoslab chiqaring.

**Topshiriqlarni bajarish talabi:** har bir dastur to‘liq **#include** direktivalari va **main()** funksiyasiga ega bo‘lsin. Natijalarni kamida ikki xil kiritish holatida sinab ko‘ring; ayniqsa bo‘sh satr va bo‘sh joy qatnashgan matn bilan ishlashni tekshiring.

## 2-bob. Satr belgilariga murojaat qilish va ularni qayta ishlash

### Bobning maqsadi

Ushbu bobning maqsadi C++ tilidagi string obyektida saqlangan alohida belgilarga murojaat qilish, satr bo‘ylab takrorlash va belgilarni tahlil qilish usullarini o‘rgatishdir. Talaba indekslashning noldan boshlanishini tushunishi, [] va at() operatorlari farqini bilishi, bo‘sh satrda front() hamda back() metodlarini ishlatish shartlarini hisobga olishi, sikllar va iteratorlar yordamida satrni qayta ishlashi kerak.

### 2.1. Indeks tushunchasi va indekslash tartibi

**Indeks** — satrdagi belgining joylashuvini ko‘rsatuvchi tartib raqamidir. C++ da satr indekslari 0 dan boshlanadi. Demak, birinchi belgi 0-indeksda, ikkinchi belgi 1-indeksda joylashadi.

Masalan, Dastur satrining indekslari quyidagicha:

| Indeks | 0 | 1 | 2 | 3 | 4 | 5 |
| ------ | - | - | - | - | - | - |
| Belgi  | D | a | s | t | u | r |

Agar satr uzunligi n bo‘lsa, undagi haqiqiy belgilar indekslari 0 dan n − 1 gacha bo‘ladi. Bo‘sh satrda (n = 0) haqiqiy belgi indeksi mavjud emas.

Indeks bilan ishlashda quyidagi qoida doimo yodda tutiladi:

- Birinchi belgi indeksi — 0.
- Oxirgi belgi indeksi — size() − 1 (satr bo‘sh bo‘lmagandagina).
- Haqiqiy belgi indekslari diapazoni — 0 ≤ i < size().
- Indeks satr chegarasidan chiqmasligi kerak.

Satr uzunligini n deb olsak, odatiy murojaat uchun to‘g‘ri indeks sharti: 0 ≤ i < n.

Ushbu shart sikllarda ham, foydalanuvchi kiritgan indekslarni tekshirishda ham qo‘llanadi.

### 2.2. [] operatori orqali belgiga murojaat qilish

string obyektining alohida belgisini olish yoki o‘zgartirish uchun kvadrat qavs operatoridan foydalaniladi.

Umumiy sintaksis:

```cpp
using namespace std;
satr[indeks]
```

Misol:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string word = "Dastur";

    cout << word[0] << '\n';  // D
    cout << word[2] << '\n';  // s

    word[0] = 'd';
    cout << word << '\n';     // dastur

    return 0;
}
```

word[0] birinchi belgiga murojaat qiladi. Chap tomonda qo‘llansa, belgi qiymatini o‘zgartirish ham mumkin.

**Chegara xavfi:** operator[] orqali size() dan katta indeksga murojaat qilish xatti-harakatni aniqlanmagan holatga (undefined behavior) olib keladi. Bunday dastur noto‘g‘ri natija chiqarishi, kutilmagan tarzda ishlashi yoki nosozlikka uchrashi mumkin. Shu sababli indeksni ishlatishdan avval uning chegarasini tekshirish kerak.

Quyidagi ko‘rinish xavfsizroq:

```cpp
using namespace std;
if (index < text.size()) {
    cout << text[index] << '\n';
} else {
    cout << "Indeks satr chegarasidan tashqarida.\n";
}
```

Bu yerda indeksning turi sifatida std::string::size_type yoki size_t ishlatilishi mumkin. Ular satr uzunligi va indekslar bilan ishlashga mos, ishorasiz butun son turlaridir.

### 2.3. at(), front() va back() metodlari

**at() metodi**

`at(index)` berilgan indeksdagi belgiga murojaat qiladi, lekin `operator[]` dan muhim farqi bor: agar indeks satrdagi mavjud belgilar chegarasidan tashqarida bo‘lsa, out_of_range istisnosi yuzaga keladi.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string city = "Buxoro";

    cout << city.at(0) << '\n';  // B
    cout << city.at(3) << '\n';  // o

    return 0;
}
```

at() chegaradan chiqish holatini aniqlash imkonini beradi. Istisnoni try-catch yordamida ushlash mumkin:

```cpp
using namespace std;
try {
    cout << city.at(20) << '\n';
} catch (const out_of_range& error) {
    cout << "Noto'g'ri indeks kiritildi.\n";
}
```

Amaliy dasturlarda indeksni avval tekshirish ham, at() istisnosini ushlash ham mumkin. Qaysi usul tanlanishi dastur talabiga bog‘liq.

**front() va back() metodlari**

- front() — satrning birinchi belgisiga murojaat qiladi.
- back() — satrning oxirgi belgisiga murojaat qiladi.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string language = "C++";

    cout << language.front() << '\n'; // C
    cout << language.back() << '\n';  // +

    return 0;
}
```

**Muhim shart:** front() va back() metodlarini bo‘sh satrda chaqirish mumkin emas. Avval empty() orqali satr bo‘sh emasligini tekshirish kerak:

```cpp
using namespace std;
if (!language.empty()) {
    cout << language.front() << '\n';
    cout << language.back() << '\n';
}
```

front() va back() orqali olingan belgi havolasi satrni o‘zgartirish uchun ham ishlatilishi mumkin. Biroq bu metodlarga murojaat qilinayotgan paytda satr bo‘sh bo‘lmasligi shart.

**1-misol. Indeks va metodlar yordamida belgilarga murojaat**

**Vazifa:** satrning birinchi, ikkinchi, oxirgi va berilgan indeksdagi belgilarini chiqarish. Noto‘g‘ri indeks holatida istisnoni ushlash.

```cpp
#include <cstddef>
#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

int main() {
    string word = "Dastur";
    const size_t index = 3;

    cout << "Birinchi belgi: " << word[0] << '\n';
    cout << "Ikkinchi belgi: " << word.at(1) << '\n';

    if (!word.empty()) {
        cout << "Boshidagi belgi: " << word.front() << '\n';
        cout << "Oxiridagi belgi: " << word.back() << '\n';
    }

    if (index < word.size()) {
        cout << "Indeks " << index << " dagi belgi: "
                  << word.at(index) << '\n';
    }

    try {
        cout << word.at(100) << '\n';
    } catch (const out_of_range& error) {
        cout << "Xatolik ushlandi: indeks satr chegarasidan tashqarida.\n";
    }

    return 0;
}
```

Natija:

```text
Birinchi belgi: D
Ikkinchi belgi: a
Boshidagi belgi: D
Oxiridagi belgi: r
Indeks 3 dagi belgi: t
Xatolik ushlandi: indeks satr chegarasidan tashqarida.
```

**Tahlil:** word[0] satrning birinchi belgisini, word.at(1) ikkinchi belgisini oladi. front() va back() mos ravishda birinchi va oxirgi belgilarni qaytaradi. index qiymati avval word.size() bilan solishtiriladi. So‘ng at(100) chaqiruvida indeks chegaradan chiqadi va out_of_range istisnosi catch blokida ushlanadi. Bu usul xatoni dastur boshqaruvidan chiqarmasdan qayta ishlash imkonini beradi.

### 2.4. for sikli yordamida satrni ko‘rib chiqish

Satrda ko‘p belgilar bo‘lganda har bir belgiga alohida murojaat yozish samarasiz. Bunday vaziyatda sikllar yordam beradi. Eng ko‘p qo‘llanadigan usullardan biri indeksli for siklidir.

Umumiy sintaksis:

```cpp
using namespace std;
for (size_t i = 0; i < text.size(); ++i) {
    // text[i] bilan ishlash
}
```

Bu siklda:

1. i = 0 — boshlang‘ich indeks belgilanadi.
2. i < text.size() — takrorlash sharti tekshiriladi.
3. Sikl tanasida text[i] orqali navbatdagi belgi olinadi.
4. ++i indeksni bittaga oshiradi.
5. Shart yolg‘on bo‘lganda sikl tugaydi.

Misol:

```cpp
#include <cstddef>
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "Kitob";

    for (size_t i = 0; i < text.size(); ++i) {
        cout << i << " -> " << text[i] << '\n';
    }

    return 0;
}
```

Natija:

```text
0 -> K
1 -> i
2 -> t
3 -> o
4 -> b
```

Indeksli sikl belgining tartib raqami ham kerak bo‘lganda, muayyan indeksdan boshlash yoki indeks bo‘yicha shart qo‘yish zarur bo‘lganda ayniqsa qulay.

**Keng tarqalgan xato:** shartda i <= text.size() yozish. Bunda sikl i == text.size() holatida ham bajariladi va haqiqiy belgilar chegarasidan tashqariga chiqadi. Odatda to‘g‘ri shart i < text.size() bo‘ladi.

### 2.5. range-based for va iteratorlar

**range-based for sikli**

C++11 dan boshlab mavjud bo‘lgan range-based for sikli satrdagi elementlarni birma-bir ko‘rib chiqishni osonlashtiradi. Indeks kerak bo‘lmagan holatlarda bu usul kodni soddalashtiradi.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "Salom";

    for (char ch : text) {
        cout << ch << ' ';
    }

    return 0;
}
```

Natija:

```text
S a l o m
```

Bu misolda ch satrdagi har bir belgining nusxasini oladi. Agar belgining o‘zini o‘zgartirish kerak bo‘lsa, havoladan (char&) foydalaniladi:

```cpp
using namespace std;
for (char& ch : text) {
    // ch o'zgartirilsa, text dagi tegishli belgi ham o'zgaradi
}
```

Farq:

| Yozilishi                   | Xususiyati                                                      |
| --------------------------- | --------------------------------------------------------------- |
| for (char ch : text)        | Belgining nusxasi olinadi; o‘zgarish asl satrga ta’sir qilmaydi |
| for (char& ch : text)       | Belgiga havola olinadi; o‘zgarish asl satrga ta’sir qiladi      |
| for (const char& ch : text) | Belgiga o‘zgartirmaydigan havola olinadi                        |

**Iteratorlar**

**Iterator** — konteyner ichidagi elementga murojaat qilish va konteyner bo‘ylab harakatlanish imkonini beruvchi obyekt. string iteratorlari belgilar ketma-ketligini boshidan oxirigacha ko‘rib chiqish uchun ishlatiladi.

- begin() — birinchi elementga iterator qaytaradi.
- end() — oxirgi elementdan keyingi pozitsiyani bildiruvchi iterator qaytaradi.
- cbegin() va cend() — o‘zgartirishga ruxsat bermaydigan iteratorlar qaytaradi.

end() iteratori haqiqiy belgi emas. Uni dereferensiyalash, ya’ni *text.end() deb murojaat qilish mumkin emas.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "Kod";

    for (auto it = text.begin(); it != text.end(); ++it) {
        cout << *it;
    }

    return 0;
}
```

Natija:

```text
Kod
```

Bu yerda auto kompilyatorga iterator turini o‘zi aniqlash imkonini beradi, *it esa iterator ko‘rsatib turgan belgiga murojaat qiladi.

**2-misol. Indeks, range-based for va iterator bilan ko‘rib chiqish**

**Vazifa:** bitta satrdagi belgilarni uch xil usulda chiqarish va indeks-belgi juftliklarini ko‘rsatish.

```cpp
#include <cstddef>
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "C++17";

    cout << "Indeks orqali: ";
    for (size_t i = 0; i < text.size(); ++i) {
        cout << text[i];
    }
    cout << '\n';

    cout << "Indekslar: ";
    for (size_t i = 0; i < text.size(); ++i) {
        cout << i << ':' << text[i];
        if (i + 1 < text.size()) {
            cout << ' ';
        }
    }
    cout << '\n';

    cout << "Range-based for: ";
    for (char ch : text) {
        cout << ch << ' ';
    }
    cout << '\n';

    cout << "Iterator: ";
    for (auto it = text.begin(); it != text.end(); ++it) {
        cout << *it;
    }
    cout << '\n';

    return 0;
}
```

Natija:

```text
Indeks orqali: C++17
Indekslar: 0:C 1:+ 2:+ 3:1 4:7
Range-based for: C + + 1 7 
Iterator: C++17
```

**Tahlil:** uchala yondashuv ham bir xil belgilar ketma-ketligini ko‘rib chiqadi, lekin qo‘llanish qulayligi farq qiladi. Indeksli sikl joylashuv raqami kerak bo‘lganda, range-based for faqat belgilar bilan ishlanganda, iteratorlar esa standart algoritmlar va iteratorga asoslangan amallar bilan ishlanganda qulay.

### 2.6. Belgilarni tekshirish: harf, raqam, bo‘sh joy va tinish belgisi

C++ standart kutubxonasida belgilarni tekshirish uchun `cctype` sarlavha fayli mavjud. Uning funksiyalari bitta belgi qiymatini tekshiradi.

| Funksiya    | Vazifasi                                                      |
| ----------- | ------------------------------------------------------------- |
| isalpha(ch) | Belgi harf ekanini tekshiradi                                 |
| isdigit(ch) | Belgi raqam (0–9) ekanini tekshiradi                          |
| isalnum(ch) | Belgi harf yoki raqam ekanini tekshiradi                      |
| isspace(ch) | Belgi bo‘sh joy, tab yoki qator ajratgichi ekanini tekshiradi |
| ispunct(ch) | Belgi tinish belgisi ekanini tekshiradi                       |
| islower(ch) | Kichik harf ekanini tekshiradi                                |
| isupper(ch) | Katta harf ekanini tekshiradi                                 |

Bu funksiyalar mantiqiy shartlarda ishlatiladi. Masalan:

```cpp
#include <cctype>
#include <iostream>
using namespace std;

int main() {
    char ch = '7';

    if (isdigit(static_cast<unsigned char>(ch))) {
        cout << "Bu raqam.\n";
    }

    return 0;
}
```

**Muhim texnik qoida:** cctype funksiyalariga argument sifatida EOF yoki unsigned char diapazonida ifodalanadigan qiymat uzatilishi kerak. Oddiy char ayrim platformalarda ishorali bo‘lishi mumkin. UTF-8 matnidan olingan bayt manfiy qiymatga aylansa, uni bevosita isalpha(ch) ga berish aniqlanmagan xatti-harakatga olib kelishi mumkin.

Shu sababli quyidagi ko‘rinish xavfsizroq:

```cpp
using namespace std;
for (char ch : text) {
    unsigned char value = static_cast<unsigned char>(ch);

    if (isalpha(value)) {
        // Harf bilan bog'liq amal
    }
}
```

Bu o‘zgartirish argumentni to‘g‘ri diapazonga keltiradi, lekin cctype funksiyalarini Unicode yoki UTF-8 matnni to‘liq tahlil qiladigan vositaga aylantirmaydi. Ularning natijasi C lokal sozlamasiga bog‘liq va ko‘p baytli UTF-8 belgilarni alohida Unicode harf sifatida tanimaydi. Bu cheklovga 9- va 10-boblarda yana qaytiladi.

**3-misol. Matndagi harf, raqam, bo‘sh joy va boshqa belgilarni sanash**

**Vazifa:** berilgan matnda nechta harf, raqam, bo‘sh joy va boshqa belgi borligini aniqlash.

```cpp
#include <cctype>
#include <iostream>
#include <string>
using namespace std;

int main() {
    const string text = "C++17 dasturlash";
    int letters = 0;
    int digits = 0;
    int spaces = 0;
    int other = 0;

    for (unsigned char ch : text) {
        if (isalpha(ch)) {
            ++letters;
        } else if (isdigit(ch)) {
            ++digits;
        } else if (isspace(ch)) {
            ++spaces;
        } else {
            ++other;
        }
    }

    cout << "Matn: " << text << '\n';
    cout << "Harflar: " << letters << '\n';
    cout << "Raqamlar: " << digits << '\n';
    cout << "Bo'sh joylar: " << spaces << '\n';
    cout << "Boshqa belgilar: " << other << '\n';

    return 0;
}
```

Natija:

```text
Matn: C++17 dasturlash
Harflar: 11
Raqamlar: 2
Bo'sh joylar: 1
Boshqa belgilar: 2
```

**Tahlil:** matndagi C va dasturlash so‘zining 10 ta harfi jami 11 ta harfni tashkil qiladi. 17 — 2 ta raqam. So‘zlar orasida bitta bo‘sh joy bor. Ikkita + belgisi yuqoridagi guruhlarga kirmagani sababli other hisoblagichiga qo‘shiladi.

### 2.7. toupper() va tolower() funksiyalari

cctype kutubxonasidagi yana ikki funksiya belgining registrini o‘zgartirish uchun ishlatiladi:

- toupper(ch) — kichik harfni katta harfga o‘tkazadi;
- tolower(ch) — katta harfni kichik harfga o‘tkazadi.

Bu funksiyalar har bir belgiga alohida qo‘llanadi. Ular satrni to‘liq o‘zgartirmaydi; kerak bo‘lsa, satr bo‘ylab sikl tashkil etiladi.

```cpp
#include <cctype>
#include <iostream>
using namespace std;

int main() {
    char ch = 'a';
    ch = static_cast<char>(
        toupper(static_cast<unsigned char>(ch))
    );
    cout << ch << '\n'; // A

    return 0;
}
```

Funksiya argumentini unsigned char ga aylantirish yuqorida tushuntirilgan xavfsizlik talabiga mos keladi. Natija int turida qaytariladi, shu sababli natija char turiga aniq aylantirildi.

**4-misol. Satrni katta va kichik harflarga o‘tkazish**

**Vazifa:** boshlang‘ich matn asosida uning katta harfli va kichik harfli nusxalarini hosil qilish. Asl matnni o‘zgartirmasdan qoldirish.

```cpp
#include <cctype>
#include <iostream>
#include <string>
using namespace std;

int main() {
    const string original = "Salom C++17!";
    string upper = original;
    string lower = original;

    for (char& ch : upper) {
        const unsigned char value = static_cast<unsigned char>(ch);
        ch = static_cast<char>(toupper(value));
    }

    for (char& ch : lower) {
        const unsigned char value = static_cast<unsigned char>(ch);
        ch = static_cast<char>(tolower(value));
    }

    cout << "Asl matn: " << original << '\n';
    cout << "Katta harflar: " << upper << '\n';
    cout << "Kichik harflar: " << lower << '\n';

    return 0;
}
```

Natija:

```text
Asl matn: Salom C++17!
Katta harflar: SALOM C++17!
Kichik harflar: salom c++17!
```

**Tahlil:** upper va lower satrlari dastlab original nusxasi sifatida yaratiladi. char& ch orqali sikl asl nusxadagi belgilarni o‘zgartiradi. Harflar registri o‘zgaradi, raqamlar, bo‘sh joy va tinish belgilari esa o‘z holicha qoladi.

**UTF-8 bo‘yicha eslatma:** ushbu misol oddiy lotin harflari bilan ishlaydi. O‘zbek tilidagi o‘, g‘ yoki sh kabi yozuvlar tarkibidagi maxsus Unicode belgilarni to‘g‘ri registrga o‘tkazish uchun oddiy toupper() va tolower() yetarli bo‘lmasligi mumkin. Bunday vazifalarda Unicode bilan ishlaydigan maxsus kutubxona yoki mos matn qayta ishlash vositasi zarur.

**Belgilar bo‘yicha tahlil qilish dasturlari va amaliy yondashuvlar**

Satr belgilarini ko‘rib chiqish ko‘plab matnli masalalarning asosi hisoblanadi. Masalan, parolda raqam borligini tekshirish, matnda nechta unli harf qatnashganini hisoblash, tinish belgilarini sanash yoki barcha lotin harflarini katta harfga aylantirish mumkin.

Bunday masalalarni yechishda quyidagi umumiy algoritmdan foydalaniladi:

1. Tahlil qilinadigan satrni tayyorlash yoki foydalanuvchidan qabul qilish.
2. Kerakli hisoblagichlarni boshlang‘ich qiymat bilan yaratish.
3. Satr belgilarini sikl orqali birma-bir ko‘rib chiqish.
4. Har bir belgi uchun tegishli shartlarni tekshirish.
5. Shartga mos hisoblagichni oshirish yoki kerakli amalni bajarish.
6. Yakuniy natijalarni chiqarish.

**Masala yechishda tanlov:** indeks kerak bo‘lsa indeksli for; faqat belgilar kerak bo‘lsa range-based for; belgilar ketma-ketligini iteratorga asoslangan algoritm bilan qayta ishlash kerak bo‘lsa iteratorlardan foydalanish maqsadga muvofiq.

### 2.8. Amaliy masalalar: satrni teskari o‘girish va palindromni tekshirish

Satr belgilariga indeks orqali murojaat qilish va satrni sikl yordamida ko‘rib chiqish ko‘plab amaliy masalalarning asosi hisoblanadi. Quyida ikki klassik masala ko‘rib chiqiladi.

**5-misol. Satrni teskari o‘girish**

**Vazifa:** foydalanuvchi kiritgan satrni oxirgi belgidan boshlab o‘qib, teskari tartibdagi yangi satr hosil qilish.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text;
    getline(cin, text);

    string reversed;
    for (int i = static_cast<int>(text.size()) - 1; i >= 0; --i) {
        reversed += text[i];
    }

    cout << "Teskari ko'rinish: " << reversed << '\n';
    return 0;
}
```

Kiritish:

```text
Dasturlash
```

Natija:

```text
Teskari ko'rinish: hsalrutsaD
```

**Tahlil:** sikl oxirgi belgi joylashgan `text.size() - 1` indeksidan boshlanadi va 0 gacha kamayadi. `size()` ishorasiz tur qaytargani uchun qiymat `int` ga o‘tkazilgan: aks holda bo‘sh satrda `0 - 1` ifodasi juda katta musbat songa aylanib qoladi. Xuddi shu natijani `string reversed(text.rbegin(), text.rend());` yozuvi bilan ham olish mumkin.

**Diqqat:** belgilar bo‘yicha teskari o‘girish ASCII matn uchun to‘g‘ri ishlaydi. UTF-8 dagi `o‘`, `g‘` kabi ko‘p baytli belgilar baytma-bayt teskari o‘girilsa, buzilib qolishi mumkin.

**6-misol. Palindromni tekshirish**

**Vazifa:** kiritilgan so‘z yoki ibora palindrom ekanini aniqlash. Palindrom — chapdan o‘ngga va o‘ngdan chapga bir xil o‘qiladigan so‘z yoki ibora, masalan `radar`, `level` yoki `12321`. Harflar registri, bo‘sh joylar va tinish belgilari hisobga olinmaydi.

```cpp
#include <cctype>
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text;
    getline(cin, text);

    string cleaned;
    for (unsigned char ch : text) {
        if (isalnum(ch)) {
            cleaned += static_cast<char>(tolower(ch));
        }
    }

    bool palindrome = true;
    int left = 0;
    int right = static_cast<int>(cleaned.size()) - 1;

    while (left < right) {
        if (cleaned[left] != cleaned[right]) {
            palindrome = false;
            break;
        }
        ++left;
        --right;
    }

    if (palindrome) {
        cout << text << " - palindrom" << '\n';
    } else {
        cout << text << " - palindrom emas" << '\n';
    }
    return 0;
}
```

Kiritish:

```text
Top spot
```

Natija:

```text
Top spot - palindrom
```

**Tahlil:** avval matndan faqat harf va raqamlar ajratib olinadi hamda kichik harfga o‘tkaziladi: `"Top spot"` satridan `"topspot"` hosil bo‘ladi. So‘ng `left` va `right` indekslari satrning ikki chetidan markazga qarab harakatlanadi. Birorta juftlik mos kelmasa, sikl to‘xtatiladi. Bu usulda satr nusxasini teskari o‘girish shart emas va har bir belgi ko‘pi bilan bir marta tekshiriladi.

**Diqqat: keng tarqalgan xatolar**

1. **Indeksni 1 dan boshlash.** C++ da satr indekslari 0 dan boshlanadi. Birinchi belgi text[0] orqali olinadi.
2. **Sikl chegarasida <= ishlatish.** i <= text.size() sharti oxirida satr uzunligiga teng indeksni ham qamrab oladi. Odatda i < text.size() yozilishi kerak.
3. **[] operatori bilan chegaradan chiqish.** Indeksni ishlatishdan oldin index < text.size() shartini tekshiring yoki at() orqali istisnoni boshqaring.
4. **Bo‘sh satrda front() yoki back() chaqirish.** Avval empty() orqali tekshirish kerak.
5. **end() iteratorini haqiqiy element deb hisoblash.** end() oxirgi elementdan keyingi pozitsiyani bildiradi; uni dereferensiyalash mumkin emas.
6. **char nusxasini o‘zgartirib, asl satr ham o‘zgaradi deb o‘ylash.** for (char ch : text) nusxa bilan ishlaydi. Asl satrni o‘zgartirish uchun char& ishlatiladi.
7. **cctype funksiyalariga manfiy char uzatish.** Avval static_cast<unsigned char>(ch) bajarish kerak.
8. **toupper() va tolower() barcha Unicode belgilarni qayta ishlaydi deb hisoblash.** Bu funksiyalar UTF-8 matn uchun to‘liq Unicode registr o‘zgartirish vositasi emas.
9. **Indeks turini noto‘g‘ri tanlash.** size() qaytaradigan ishorasiz turga mos ravishda size_t yoki std::string::size_type dan foydalanish maqsadga muvofiq.
10. **Satrni sikl davomida o‘zgartirib, indekslar o‘zgarmaydi deb hisoblash.** Satr uzunligi yoki tarkibi o‘zgartirilsa, keyingi indekslar va iteratorlarning haqiqiyligi qayta ko‘rib chiqilishi kerak.

### Bob bo‘yicha xulosa

Ushbu bobda string tarkibidagi alohida belgilarga murojaat qilish va ularni qayta ishlash usullari o‘rganildi. C++ da indekslash 0 dan boshlanishi, [] va at() operatorlari o‘rtasidagi xavfsizlik farqi, front() hamda back() metodlarining bo‘sh bo‘lmagan satr uchun qo‘llanishi tushuntirildi.

Satr bo‘ylab yurish uchun indeksli for, range-based for va iteratorlardan foydalanish ko‘rib chiqildi. cctype kutubxonasi yordamida harf, raqam, bo‘sh joy va tinish belgilarini aniqlash, shuningdek toupper() va tolower() bilan registrni o‘zgartirish misollar orqali mustahkamlandi. UTF-8 matnni oddiy baytli belgilar funksiyalari bilan to‘liq tahlil qilib bo‘lmasligi alohida ta’kidlandi.

Keyingi bobda satrlarni birlashtirish, taqqoslash va leksikografik tartiblash qoidalari o‘rganiladi.

### Nazorat savollari

1. Satr indekslari C++ tilida nechadan boshlanadi?
2. operator[] va at() o‘rtasidagi asosiy farq nimada?
3. at() noto‘g‘ri indeks qabul qilsa, qanday istisno yuzaga keladi?
4. Nima sababdan i < text.size() sharti i <= text.size() dan afzal?
5. range-based for siklida char ch va char& ch orasidagi farq nima?
6. cctype kutubxonasidagi isalpha(), isdigit() va isspace() funksiyalari nima qiladi?

### Amaliy topshiriqlar

**1-topshiriq.** Foydalanuvchidan satr qabul qiling. Uning birinchi, ikkinchi va oxirgi belgilarini chiqaring. Satr uzunligi yetarli bo‘lmasa, murojaatni bajarmasdan tushunarli xabar chiqaring.

**2-topshiriq.** Foydalanuvchidan satr va indeks qabul qiling. Indeks satr chegarasida ekanini tekshiring. To‘g‘ri bo‘lsa, shu indeksdagi belgini at() orqali chiqaring; aks holda xabar bering.

**3-topshiriq.** Berilgan satrdagi belgilarni indekslari bilan birga alohida qatorda chiqaring.

**4-topshiriq.** Foydalanuvchi kiritgan matndagi harflar, raqamlar, bo‘sh joylar va boshqa belgilar sonini alohida hisoblang. cctype funksiyalariga uzatishdan avval belgilarni unsigned char ga aylantiring.

**5-topshiriq.** Foydalanuvchi kiritgan satrni teskari tartibda chiqaradigan dastur tuzing. Masalani avval indeksli `for` sikli, so‘ng `rbegin()` va `rend()` iteratorlari yordamida yeching.

**6-topshiriq.** Foydalanuvchi kiritgan so‘z yoki ibora palindrom ekanini tekshiring. Harflar registri, bo‘sh joylar va tinish belgilari hisobga olinmasin. `radar`, `Top spot` va `Kitob` bilan sinab ko‘ring.

**Topshiriqlarni bajarish talabi:** har bir dastur to‘liq include direktivalari va main() funksiyasiga ega bo‘lsin. Chegaraviy holatlarni ham sinang: bo‘sh satr, bitta belgili satr, indeks 0, oxirgi to‘g‘ri indeks va satr uzunligidan katta indeks. UTF-8 belgilar uchun cctype funksiyalari barcha harflarni to‘g‘ri aniqlaydi deb taxmin qilmang.

## 3-bob. Satrlarni birlashtirish va taqqoslash

### Bobning maqsadi

Ushbu bobda C++ tilidagi string obyektlarini birlashtirish, satr qiymatlarini tenglik va tartib bo‘yicha taqqoslash o‘rganiladi. Talaba +, += va append() vositalarini qo‘llay olishi, taqqoslash operatorlari hamda compare() metodining natijasini to‘g‘ri talqin qilishi, leksikografik tartiblashning qanday ishlashini tushunishi kerak.

### 3.1. Satrlarni birlashtirish va + operatori

**Satrlarni birlashtirish (concatenation)** — ikki yoki undan ortiq satrni ketma-ket ulab, yangi satr hosil qilish amalidir. Masalan, "C++" va " dasturlash" satrlari birlashtirilganda "C++ dasturlash" hosil bo‘ladi.

Birlashtirishda satrlar orasiga bo‘sh joy o‘z-o‘zidan qo‘shilmaydi. Kerakli bo‘sh joyni dasturchi satrning o‘zida ko‘rsatishi kerak:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string first = "Ali";
    string last = "Valiyev";

    string fullName = first + " " + last;
    cout << fullName << '\n';

    return 0;
}
```

Natija:

```text
Ali Valiyev
```

Birlashtirish amali matnni qismlarga bo‘lib shakllantirish, foydalanuvchiga xabar tayyorlash, ism-familiyani qo‘shish, fayl yo‘lini tuzish va hisobot hosil qilishda keng qo‘llanadi.

**+ operatori orqali birlashtirish**

`+` operatori satrlarni birlashtirib, natijada yangi string qiymatini hosil qiladi.

Umumiy sintaksis:

```cpp
using namespace std;
string result = first + second;
```

Bu yerda first va second satrlarining tarkibi ketma-ket ulanadi. string ni satr literali bilan birlashtirish mumkin:

```cpp
using namespace std;
string name = "Aziza";
string greeting = "Salom, " + name + "!";

cout << greeting << '\n';
```

Natija:

```text
Salom, Aziza!
```

**Eslatma:** ikkita satr literali orasida + ishlatish odatiy string birlashtirish amali emas. Masalan, "C++" + " dasturlash" ifodasi to‘g‘ri satr birlashtirish usuli hisoblanmaydi. Avval ulardan birini string obyektiga aylantirish yoki string("C++") + " dasturlash" ko‘rinishidan foydalanish kerak.

### 3.2. += operatori va append() metodi

**+= operatori**

+= operatori mavjud satrning oxiriga boshqa satr yoki matn qismini qo‘shadi. U natijani ayni obyektga o‘zlashtiradi.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string message = "Salom";
    message += ", talabalar";
    message += "!";

    cout << message << '\n';
    return 0;
}
```

Natija:

```text
Salom, talabalar!
```

`+` bilan `+=` o‘rtasidagi asosiy farq: `+` birlashtirilgan qiymat hosil qiladi, `+=` esa chap tomondagi mavjud satrni kengaytiradi.

**append() metodi**

append() ham satr oxiriga belgilar yoki boshqa satrning bir qismini qo‘shish uchun ishlatiladi.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "Dastur";
    text.append("lash");
    text.append(2, '!');

    cout << text << '\n';
    return 0;
}
```

Natija:

```text
Dasturlash!!
```

Ko‘p ishlatiladigan shakllar:

| Sintaksis              | Vazifasi                               |
| ---------------------- | -------------------------------------- |
| text.append(other)     | Boshqa satrni oxiriga qo‘shadi         |
| text.append("matn")    | C uslubidagi satrni oxiriga qo‘shadi   |
| text.append(count, ch) | Belgini ko‘rsatilgan miqdorda qo‘shadi |
| text += other          | Boshqa satrni mavjud satrga qo‘shadi   |

**1-misol. Bir nechta satrni birlashtirish**

**Vazifa:** turli birlashtirish vositalaridan foydalanib, bitta yakuniy matn hosil qilish.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string first = "C++";
    string second = " dasturlash";

    string combined = first + second;
    combined += " asoslari";
    combined.append(" va amaliyot");

    cout << "Birinchi satr: " << first << '\n';
    cout << "Ikkinchi satr: " << second << '\n';
    cout << "Yakuniy satr: " << combined << '\n';

    return 0;
}
```

Natija:

```text
Birinchi satr: C++
Ikkinchi satr:  dasturlash
Yakuniy satr: C++ dasturlash asoslari va amaliyot
```

**Tahlil:** avval first + second yordamida yangi combined satri yaratiladi. Keyingi += va append() chaqiruvlari shu satrning oxiriga yangi qismlarni qo‘shadi. first va second satrlarining qiymatlari o‘zgarmaydi. second satri boshidagi bo‘sh joy ataylab kiritilgan, chunki birlashtirish operatori o‘zi bo‘sh joy qo‘shmaydi.

### 3.3. Satrlarni taqqoslash operatorlari

Ikki satrning aynan bir xil qiymatga ega yoki ega emasligini tekshirish uchun quyidagi operatorlar ishlatiladi:

- `==` — satrlar teng bo‘lsa true;
- `!=` — satrlar teng bo‘lmasa true.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string a = "Kitob";
    string b = "Kitob";
    string c = "kitob";

    cout << boolalpha;
    cout << (a == b) << '\n';
    cout << (a == c) << '\n';
    cout << (a != c) << '\n';

    return 0;
}
```

Natija:

```text
true
false
true
```

Taqqoslashda harflarning katta-kichikligi hisobga olinadi. Shu sababli "Kitob" va "kitob" odatiy string taqqoslashida teng emas.

**Taqqoslash operatorlarining ishlashi**

Satrlar nafaqat tenglikka, balki leksikografik tartibga ko‘ra ham taqqoslanadi:

- `&lt;` — chap satr o‘ng satrdan oldin kelishini tekshiradi.
- `&gt;` — chap satr o‘ng satrdan keyin kelishini tekshiradi.
- `&lt;=` — chap satr oldin kelishi yoki unga teng bo‘lishini tekshiradi.
- `&gt;=` — chap satr keyin kelishi yoki unga teng bo‘lishini tekshiradi.

Misol:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string a = "Anor";
    string b = "Olma";

    cout << boolalpha;
    cout << (a < b) << '\n';
    cout << (a > b) << '\n';

    return 0;
}
```

Natija:

```text
true
false
```

ASCII belgilar ketma-ketligi bo‘yicha ushbu misolda "Anor" satri "Olma" dan oldin keladi. Lekin bu operatorlar o‘zbek tilining lug‘aviy yoki imlo lug‘atidagi tartibini avtomatik qo‘llamaydi. Ular string uchun belgilangan leksikografik taqqoslash qoidalaridan foydalanadi.

**2-misol. Satrlarni tenglik va tartib bo‘yicha taqqoslash**

**Vazifa:** katta-kichik harflar farqini, aynan teng satrlarni va bir satr ikkinchisining boshlang‘ich qismi bo‘lgan holatni tekshirish.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    const string first = "Olma";
    const string second = "olma";
    const string third = "Olma";
    const string shortWord = "Ali";
    const string longWord = "Alisher";

    cout << boolalpha;
    cout << "first == third: " << (first == third) << '\n';
    cout << "first == second: " << (first == second) << '\n';
    cout << "first < second: " << (first < second) << '\n';
    cout << "Ali < Alisher: " << (shortWord < longWord) << '\n';

    return 0;
}
```

Natija:

```text
first == third: true
first == second: false
first < second: true
Ali < Alisher: true
```

**Tahlil:** first va third satrlarining barcha belgilari bir xil, shuning uchun ular teng. second satrining birinchi harfi kichik o, first satrining birinchi harfi esa katta O; ular farqli qiymat hisoblanadi. Ushbu ASCII muhitidagi tartibda katta O kichik o dan oldin keladi. Ali va Alisher satrlarining umumiy boshlang‘ich qismi bir xil; qisqaroq satr birinchi farq bo‘lmagan holatda oldin keladi.

### 3.4. compare() metodi

string sinfida satrlarni taqqoslash uchun compare() metodi mavjud.

Umumiy sintaksis:

```cpp
using namespace std;
int result = first.compare(second);
```

Metod natijasi quyidagicha talqin qilinadi:

| Natija sharti | Ma’nosi                                  |
| ------------- | ---------------------------------------- |
| result < 0    | Birinchi satr ikkinchisidan oldin keladi |
| result == 0   | Satrlar teng                             |
| result > 0    | Birinchi satr ikkinchisidan keyin keladi |

**Muhim:** compare() aynan -1, 0 yoki 1 qaytaradi deb taxmin qilmang. Standart bo‘yicha uning natijasining ishorasi muhim: manfiy, nol yoki musbat bo‘lishi. Shuning uchun result == -1 kabi shart o‘rniga result < 0 ishlatiladi.

compare() metodining ayrim qo‘shimcha ko‘rinishlari satrning ma’lum qismidan taqqoslash imkonini beradi. Ushbu bobda asosiy e’tibor ikki to‘liq satrni taqqoslashga qaratiladi.

**3-misol. compare() natijasini to‘g‘ri talqin qilish**

**Vazifa:** uch juft satrni compare() yordamida tekshirib, ularning tartibini tushunarli xabar bilan chiqarish.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    const string first = "Kitob";
    const string second = "Kitobcha";
    const string third = "Kitob";

    const int result1 = first.compare(second);
    const int result2 = second.compare(first);
    const int result3 = first.compare(third);

    cout << "first va second: ";
    if (result1 < 0) {
        cout << "birinchi satr oldin keladi\n";
    } else if (result1 > 0) {
        cout << "birinchi satr keyin keladi\n";
    } else {
        cout << "satrlar teng\n";
    }

    cout << "second va first: ";
    if (result2 < 0) {
        cout << "birinchi satr oldin keladi\n";
    } else if (result2 > 0) {
        cout << "birinchi satr keyin keladi\n";
    } else {
        cout << "satrlar teng\n";
    }

    cout << "first va third: ";
    if (result3 == 0) {
        cout << "satrlar teng\n";
    }

    return 0;
}
```

Natija:

```text
first va second: birinchi satr oldin keladi
second va first: birinchi satr keyin keladi
first va third: satrlar teng
```

**Tahlil:** "Kitob" va "Kitobcha" satrlarining boshidagi belgilar bir xil. Birinchi satr qisqaroq bo‘lgani uchun u leksikografik tartibda oldin keladi. Teskari taqqoslashda natijaning ishorasi o‘zgaradi. Bir xil qiymatga ega ikki satr uchun compare() nol qaytaradi.

### 3.5. Leksikografik taqqoslash va harflar registrining ta’siri

**Leksikografik taqqoslash** — ikki belgilar ketma-ketligini chapdan o‘ngga qarab, birinchi farqli element topilguncha solishtirish tamoyilidir. Agar mos pozitsiyadagi belgilar farqli bo‘lsa, ularning tartibi butun satrlar tartibini belgilaydi. Agar bir satr ikkinchisining to‘liq boshlang‘ich qismi bo‘lsa, qisqaroq satr oldin keladi.

Misollar:

| Birinchi satr | Ikkinchi satr | Taqqoslash sababi                                           |
| ------------- | ------------- | ----------------------------------------------------------- |
| "anor"        | "olma"        | Birinchi harflar farq qiladi                                |
| "Ali"         | "Alisher"     | Birinchi satr ikkinchisining boshlang‘ich qismi va qisqaroq |
| "kitob"       | "Kitob"       | Kichik va katta harf farq qiladi                            |
| "abc"         | "abc"         | Barcha belgilar bir xil                                     |

Leksikografik taqqoslashni oddiy lug‘at tartibi bilan aralashtirmaslik kerak. Standart string taqqoslash operatorlari tilning imlo qoidalari, o‘zbek alifbosining maxsus tartibi yoki inson uchun tabiiy saralashni avtomatik hisobga olmaydi.

**Katta-kichik harflarning taqqoslashga ta’siri**

Odatiy string taqqoslashida katta va kichik harflar turli belgilar sifatida qaraladi. Masalan, "Salom" va "salom" teng emas.

ASCII belgilariga asoslangan keng tarqalgan muhitda katta lotin harflari kichik lotin harflaridan oldin tartiblanadi. Biroq bu xususiyatni barcha tillar uchun inson kutadigan lug‘aviy tartib deb qabul qilmaslik kerak.

Agar katta-kichik harflarni hisobga olmasdan taqqoslash talab qilinsa, oddiy lotin matni uchun avval nusxalarning registrini bir xil holatga keltirish mumkin. Masalan, har ikki satrni kichik harfga o‘tkazib, keyin taqqoslash. Bunda asl matnni saqlash uchun nusxa ustida ishlash maqsadga muvofiq.

**Cheklov:** ASCII ga mo‘ljallangan tolower() yoki toupper() yondashuvi o‘z-o‘zidan Unicode registr qoidalarini to‘liq bajarmaydi. UTF-8 matnida o‘zbek, turk, rus va boshqa tillarning maxsus harflari qatnashsa, tegishli Unicode kutubxonasi va lokal sozlamalariga mos yechim zarur bo‘lishi mumkin.

### 3.6. Amaliy masalalar: ism-familiyalarni solishtirish va tartiblash

Satrlarni taqqoslash quyidagi amaliy vazifalarda ishlatiladi:

- ikki foydalanuvchi nomi bir xil ekanini aniqlash;
- kiritilgan parolni saqlangan matn bilan solishtirish (haqiqiy autentifikatsiya tizimida parolni ochiq satr ko‘rinishida saqlash tavsiya etilmaydi);
- mahsulot yoki shahar nomlarini tartiblash;
- matnli ro‘yxatni alifbo tartibiga yaqin leksikografik tartibda chiqarish;
- qidiruvdan oldin qiymatlarning tengligini tekshirish.

C++ da sort() algoritmi satrlar ro‘yxatini o‘sish tartibida saralashi mumkin. U < operatoriga asoslangan tartibdan foydalanadi.

**4-misol. Ismlarni leksikografik tartibda saralash**

**Vazifa:** ismlar ro‘yxatini dastlabki va saralangan holatda chiqarish.

```cpp
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> names = {
        "Vali", "Ali", "Aziza", "ali", "Bahrom"
    };

    cout << "Saralashdan oldin:\n";
    for (const string& name : names) {
        cout << name << '\n';
    }

    sort(names.begin(), names.end());

    cout << "Saralashdan keyin:\n";
    for (const string& name : names) {
        cout << name << '\n';
    }

    return 0;
}
```

Natija:

```text
Saralashdan oldin:
Vali
Ali
Aziza
ali
Bahrom
Saralashdan keyin:
Ali
Aziza
Bahrom
Vali
ali
```

**Tahlil:** dasturda ismlar `std::vector<std::string>` konteynerida saqlanadi. sort() names.begin() dan names.end() gacha bo‘lgan elementlarni leksikografik tartibda joylashtiradi. Natijada ASCII tartibida katta harf bilan boshlanuvchi nomlar kichik harf bilan boshlanuvchi ali dan oldin joylashadi.

**Eslatma:** sort() odatiy leksikografik tartibni qo‘llaydi. O‘zbek tilidagi alifbo tartibini, harflarning mahalliy qoidalarini yoki registrni e’tiborsiz qoldiradigan tartibni olish uchun maxsus taqqoslash funksiyasi (comparator) kerak bo‘ladi. sort() barqaror saralashni kafolatlamaydi; teng elementlarning dastlabki nisbiy tartibi saqlanishi talab qilinsa, stable_sort() ko‘rib chiqiladi.

**Diqqat: keng tarqalgan xatolar**

1. **Birlashtirishda bo‘sh joy avtomatik qo‘shiladi deb o‘ylash.** Kerakli bo‘sh joyni satr literalining ichida alohida yozish kerak.
2. **Faqat ikki satr literaliga + qo‘llash.** Kamida bir operand string bo‘lishi kerak; ikki literalni bevosita qo‘shish to‘g‘ri satr birlashtirish usuli emas.
3. **+ va += ni bir xil deb hisoblash.** + natija hosil qiladi, += esa chap tomondagi mavjud obyektga qo‘shadi.
4. **append() satr boshiga qo‘shadi deb o‘ylash.** append() satr oxiriga qo‘shadi; satrning o‘rtasiga qo‘shish boshqa metod, masalan insert() mavzusidir.
5. **Taqqoslash faqat uzunlik bo‘yicha amalga oshadi deb hisoblash.** Leksikografik taqqoslash avval mos pozitsiyalardagi belgilarni solishtiradi; uzunlik faqat boshlang‘ich qism to‘liq teng bo‘lgandagina hal qiluvchi bo‘ladi.
6. **Katta-kichik harflar e’tiborga olinmaydi deb o‘ylash.** Odatiy taqqoslash registrga sezgir.
7. **compare() faqat -1, 0 yoki 1 qaytaradi deb taxmin qilish.** Faqat natijaning manfiy, nol yoki musbat ekanini tekshiring.
8. **C++ satr tartibini o‘zbek alifbosi tartibi bilan tenglashtirish.** Standart taqqoslash lokal tilning lug‘aviy qoidalarini avtomatik bajarmaydi.
9. **UTF-8 matnni oddiy ASCII registr o‘zgartirish bilan to‘liq qayta ishlash.** Unicode uchun maxsus matn qayta ishlash vositalari talab qilinishi mumkin.
10. **Saralash natijasini inson uchun tabiiy tartib deb qabul qilish.** sort() standart taqqoslashni qo‘llaydi; kerakli biznes qoidasi bo‘lsa, comparator yozish lozim.

### Bob bo‘yicha xulosa

Ushbu bobda satrlarni birlashtirish uchun +, += va append() vositalari o‘rganildi. Mavjud satrga qo‘shimcha matn qo‘shish, kerakli bo‘sh joyni aniq ko‘rsatish va yangi satr hosil qilish amaliy dasturlar bilan mustahkamlandi.

Satrlarni tenglik bo‘yicha tekshirishda == va !=, tartib bo‘yicha taqqoslashda esa <, >, <= va >= operatorlaridan foydalanish ko‘rib chiqildi. compare() metodining natijasi manfiy, nol yoki musbat qiymatga ko‘ra talqin qilinishi tushuntirildi. Leksikografik tartib, prefiks holati va katta-kichik harflarning ta’siri misollar bilan yoritildi.

Shuningdek, sort() yordamida satrlar ro‘yxatini tartiblash ko‘rsatildi. Standart taqqoslash o‘zbek alifbosining maxsus lug‘aviy tartibini yoki Unicode registr qoidalarini avtomatik bajarmasligi qayd etildi.

Keyingi bobda satr qiymatini yangilash, satr ichiga matn qo‘shish, belgilarni o‘chirish va mavjud qismni almashtirish metodlari o‘rganiladi.

### Nazorat savollari

1. Satrlarni birlashtirish nima?
2. `+` operatori yordamida ikkita string obyektidan qanday yangi satr hosil qilinadi?
3. `+` va `+=` operatorlarining farqi nimada?
4. append() metodi qanday vazifani bajaradi?
5. < va > operatorlari satrlarni qaysi tamoyil asosida taqqoslaydi?
6. compare() metodi natijasidagi manfiy, nol va musbat qiymatlar nimani anglatadi?

### Amaliy topshiriqlar

**1-topshiriq.** Foydalanuvchidan ism va familiyasini alohida satr sifatida qabul qiling. Ularni bitta bo‘sh joy bilan birlashtirib, to‘liq ismni chiqaring.

**2-topshiriq.** Uchta satr yarating: fan nomi, guruh nomi va semestr. +, += hamda append() dan foydalanib, bitta tavsif matnini hosil qiling.

**3-topshiriq.** Foydalanuvchidan ikkita satr qabul qiling. Ularning teng yoki teng emasligini == va != bilan tekshiring.

**4-topshiriq.** compare() yordamida ikki satrni taqqoslang. Natijani faqat result < 0, result == 0 va result > 0 shartlari bilan talqin qiling.

**5-topshiriq.** Kamida yettita ismni `std::vector<std::string>` ichida saqlang. sort() yordamida saralab, oldingi va keyingi holatni chiqaring.

**6-topshiriq.** Foydalanuvchi kiritgan ikki satrni birlashtirib, natijani chiqaring. Bo‘sh satr, faqat bo‘sh joydan iborat satr va oddiy matn kiritilgan holatlarni alohida sinang.

**Topshiriqlarni bajarish talabi:** har bir dastur to‘liq include direktivalari va main() funksiyasiga ega bo‘lsin. Taqqoslash dasturlarida teng satrlar, birinchi belgisi farqli satrlar, registri farqli satrlar va biri ikkinchisining prefiksi bo‘lgan satrlar bilan sinov o‘tkazing. Natijalarni kompilyator bajarilishidan olingan chiqish bilan solishtiring.

## 4-bob. Satrlarni o‘zgartirish va tahrirlash

### Bobning maqsadi

Ushbu bobning maqsadi C++ tilidagi string obyektining tarkibini o‘zgartirish, satrga yangi belgi yoki matn qo‘shish, belgilarni o‘chirish, mavjud qismni almashtirish va xotira sig‘imini boshqarish usullarini o‘rgatishdir. Talaba assign(), insert(), erase(), replace(), push_back(), pop_back(), clear(), resize(), capacity() va reserve() metodlaridan to‘g‘ri foydalana olishi, pozitsiya chegaralarini tekshirishi hamda satr o‘zgarganidan keyin iterator va havolalar bilan ehtiyotkor ishlashi kerak.

### 4.1. Satr qiymatini yangilash va assign() metodi

Satr qiymatini o‘zgartirishning eng sodda usuli — unga yangi qiymat o‘zlashtirish:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string message = "Salom";
    message = "Assalomu alaykum";

    cout << message << '\n';
    return 0;
}
```

`assign()` metodi ham satrga yangi qiymat beradi. U mavjud satr tarkibini berilgan matn bilan almashtiradi.

Umumiy sintaksis:

```cpp
using namespace std;
text.assign(other);
text.assign("yangi matn");
text.assign(count, ch);
```

Bu shakllarning ma’nosi:

- assign(other) — boshqa satr qiymatini nusxalaydi.
- assign("yangi matn") — C uslubidagi satr mazmunini o‘zlashtiradi.
- assign(count, ch) — ch belgisidan count marta takrorlangan satr hosil qiladi.

Misol:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "Eski qiymat";

    text.assign("Yangi matn");
    cout << text << '\n';

    text.assign(5, '*');
    cout << text << '\n';

    return 0;
}
```

Natija:

```text
Yangi matn
*****
```

assign() va = operatori ko‘p holatlarda bir xil maqsadda ishlatiladi. Oddiy qiymat o‘zlashtirishda = ko‘proq o‘qiladigan va ixcham yozuv hisoblanadi. assign() esa turli shakllarda qiymat berish imkonini beradi.

### 4.2. insert() orqali satrga yangi qism qo‘shish

insert() metodi mavjud satrning ko‘rsatilgan pozitsiyasiga yangi belgi yoki matn qismini joylashtiradi. U append() dan farqli ravishda faqat satr oxiriga emas, o‘rtasiga yoki boshiga ham qo‘shish imkonini beradi.

Umumiy sintaksis:

```cpp
using namespace std;
text.insert(position, other);
text.insert(position, "matn");
text.insert(position, count, ch);
```

Bu yerda position — yangi qism kiritiladigan indeks. Pozitsiya 0 dan text.size() gacha bo‘lishi mumkin. position == text.size() bo‘lsa, matn satr oxiriga qo‘shiladi. position > text.size() bo‘lsa, out_of_range istisnosi yuzaga keladi.

Misol:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "C++ satrlari";

    text.insert(4, "yangi ");
    cout << text << '\n';

    text.insert(0, 2, '*');
    cout << text << '\n';

    return 0;
}
```

Natija:

```text
C++ yangi satrlari
**C++ yangi satrlari
```

Birinchi amalda yangi qismi 4-indeksga, ya’ni C++ dan keyin joylashtiriladi. Ikkinchi amalda satr boshiga ikkita * belgisi qo‘shiladi.

**Muhim:** insert() bajarilgach satr uzunligi o‘zgaradi. Qo‘shilgan qismdan keyin turgan belgilar indekslari siljiydi. Oldin olingan indekslar keyingi amalda avvalgi belgini ko‘rsatmasligi mumkin.

### 4.3. erase() orqali belgilarni o‘chirish

erase() metodi satrdan belgi yoki belgilar ketma-ketligini olib tashlaydi.

Eng ko‘p ishlatiladigan sintaksislar:

```cpp
using namespace std;
text.erase(position, count);
text.erase(position);
```

- erase(position, count) — position indeksidan boshlab count ta belgini o‘chiradi.
- erase(position) — ko‘rsatilgan pozitsiyadan satr oxirigacha o‘chiradi.
- Pozitsiya satr uzunligidan katta bo‘lsa, out_of_range yuzaga keladi.
- count qolgan belgilar sonidan katta bo‘lsa, satr oxirigacha mavjud belgilar o‘chiriladi.

Misol:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "Dasturlash tili";

    text.erase(10, 5);
    cout << text << '\n';

    text.erase(4);
    cout << text << '\n';

    return 0;
}
```

Natija:

```text
Dasturlash
Dast
```

Birinchi chaqiruv 10-indeksdan boshlab 5 ta belgini o‘chiradi va " tili" qismi yo‘qoladi. Ikkinchi chaqiruv 4-indeksdan boshlab satr oxirigacha bo‘lgan qismini o‘chiradi.

erase() ning iterator qabul qiladigan shakllari ham mavjud:

```cpp
using namespace std;
text.erase(text.begin());                    // Birinchi belgini o‘chiradi
text.erase(text.begin(), text.begin() + 2);   // Dastlabki ikki belgini o‘chiradi
```

Iterator bilan ishlaganda u tegishli satrga tegishli bo‘lishi va amalda yaroqli diapazonni ko‘rsatishi kerak.

### 4.4. replace() orqali satr qismini almashtirish

replace() metodi satrning ma’lum qismini boshqa belgi yoki matn bilan almashtiradi.

Asosiy sintaksis:

```cpp
using namespace std;
text.replace(position, count, replacement);
```

- position — almashtirish boshlanadigan indeks;
- count — almashtiriladigan belgilar soni;
- replacement — yangi matn.

Agar position satr uzunligidan katta bo‘lsa, out_of_range yuzaga keladi. count qolgan belgilar sonidan oshib ketsa, satr oxirigacha bo‘lgan qism almashtiriladi.

Misol:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "Men C++ ni o'rganaman";

    text.replace(4, 3, "Python");
    cout << text << '\n';

    return 0;
}
```

Natija:

```text
Men Python ni o'rganaman
```

Bu misolda 4-indeksdan boshlab uchta belgi (C++) Python bilan almashtirildi. Natijada satr uzunligi ham o‘zgardi, chunki almashtirilgan matnning uzunligi avvalgi qism uzunligidan farq qiladi.

**1-misol. assign(), insert(), erase() va replace() metodlari**

**Vazifa:** satr qiymatini yangilash, unga qism qo‘shish, keraksiz belgilarni o‘chirish va qismni almashtirish.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "Eski matn";

    text.assign("C++ satrlari");
    cout << "assign: " << text << '\n';

    text.insert(4, "dastur ");
    cout << "insert: " << text << '\n';

    text.erase(4, 7);
    cout << "erase: " << text << '\n';

    text.replace(4, 8, "matnlar");
    cout << "replace: " << text << '\n';

    return 0;
}
```

Natija:

```text
assign: C++ satrlari
insert: C++ dastur satrlari
erase: C++ satrlari
replace: C++ matnlar
```

**Tahlil:** dastlab assign() satrning avvalgi qiymatini yangilaydi. insert(4, "dastur ") yangi qismni C++ dan keyin joylashtiradi. erase(4, 7) aynan qo‘shilgan dastur qismini olib tashlaydi. So‘ng replace(4, 8, "matnlar") shu pozitsiyadagi sakkiz belgini matnlar so‘zi bilan almashtiradi.

### 4.5. push_back(), pop_back(), clear() va resize() metodlari

Bu ikki metod satrning oxirgi qismi bilan ishlaydi:

- push_back(ch) — satr oxiriga bitta belgi qo‘shadi.
- pop_back() — satrning oxirgi belgisini o‘chiradi.

Misol:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "Kod";

    text.push_back('!');
    text.push_back('!');

    cout << text << '\n';

    text.pop_back();
    cout << text << '\n';

    return 0;
}
```

Natija:

```text
Kod!!
Kod!
```

**Muhim shart:** pop_back() ni bo‘sh satrda chaqirish mumkin emas. Chaqirishdan oldin empty() orqali tekshirish kerak:

```cpp
using namespace std;
if (!text.empty()) {
    text.pop_back();
}
```

push_back() faqat bitta char elementini qo‘shadi. Bir nechta belgi yoki to‘liq satr qo‘shish uchun += yoki append() maqsadga muvofiq.

**clear() metodi**

clear() satrning barcha belgilarini o‘chiradi va uning uzunligini nolga teng qiladi.

```cpp
using namespace std;
string text = "Salom";
text.clear();

cout << text.empty() << '\n';
```

Natija:

```text
1
```

Bu yerda 1 — true qiymatining odatiy raqamli ko‘rinishi. clear() satrni bo‘sh qiladi, lekin xotira sig‘imini (capacity) albatta kamaytiradi degani emas.

**resize() metodi**

resize() satr uzunligini berilgan qiymatga o‘zgartiradi.

```cpp
using namespace std;
text.resize(newSize);
text.resize(newSize, ch);
```

Agar yangi uzunlik hozirgi uzunlikdan kichik bo‘lsa, ortiqcha belgilar o‘chiriladi. Agar katta bo‘lsa:

- resize(newSize) qolgan o‘rinlarni char() qiymati bilan to‘ldiradi. char() qiymati '\0' nol-belgidir.
- resize(newSize, ch) qolgan o‘rinlarni ko‘rsatilgan ch belgisi bilan to‘ldiradi.

Misol:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "Kod";

    text.resize(6, '.');
    cout << text << '\n';

    text.resize(2);
    cout << text << '\n';

    return 0;
}
```

Natija:

```text
Kod...
Ko
```

**Muhim farq:** resize(6) bilan resize(6, '.') bir xil emas. Birinchi shaklda yangi elementlar nol-belgi ('\0') bo‘ladi; ikkinchisida esa nuqta belgisi bilan to‘ldiriladi. Nol-belgi string ichida oddiy element sifatida saqlanishi mumkin, lekin konsolga chiqarish yoki C uslubidagi funksiyalar bilan ishlashda kutilmagan ko‘rinishga olib kelishi mumkin. Ko‘rinadigan to‘ldirish kerak bo‘lsa, ikkinchi shakl qulayroq.

### 4.6. capacity(), reserve() va xotira sig‘imi

string satr mazmunini saqlash bilan birga, unga ajratilgan xotiraning sig‘imini ham boshqaradi.

Ikki tushuncha farqlanadi:

- size() — satrda ayni paytda nechta element borligini bildiradi.
- capacity() — qayta xotira ajratmasdan saqlash mumkin bo‘lgan elementlar sig‘imini bildiradi.

Masalan, satr uzunligi 5 bo‘lib, sig‘imi 20 bo‘lishi mumkin. Bu 20 ta belgi hozir saqlangan degani emas; faqat joriy ajratilgan xotira kamida shu miqdordagi elementni sig‘dira olishini bildiradi.

reserve(n) satrning sig‘imini kamida n ta elementni saqlashga yetadigan darajaga oshirishni so‘raydi. U satr uzunligini o‘zgartirmaydi.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "C++";
    text.reserve(100);

    cout << text.size() << '\n';
    cout << (text.capacity() >= 100) << '\n';

    return 0;
}
```

Natija:

```text
3
1
```

Bu yerda 1 sig‘im 100 yoki undan katta ekanini anglatadi. capacity() ning aniq qiymati kompilyator va standart kutubxona implementatsiyasiga bog‘liq. Shu sababli reserve(100) dan keyin sig‘im aynan 100 bo‘ladi deb kafolat berilmaydi; u kamida 100 bo‘lishi kerak.

reserve() katta hajmdagi matnni oldindan yig‘ish rejalashtirilganda qayta xotira ajratishlar sonini kamaytirishi mumkin. Biroq uni har bir kichik satr uchun qo‘llash shart emas.

**2-misol. push_back(), pop_back(), resize() va clear()**

**Vazifa:** satrga belgi qo‘shish, oxirgi belgini olib tashlash, uzunlikni oshirish va kamaytirish hamda satrni tozalash.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "Kod";

    text.push_back('!');
    text.push_back('!');
    cout << "push_back: " << text << '\n';

    if (!text.empty()) {
        text.pop_back();
    }
    cout << "pop_back: " << text << '\n';

    text.resize(6, '.');
    cout << "resize(6, '.'): " << text << '\n';

    text.resize(3);
    cout << "resize(3): " << text << '\n';

    text.clear();
    cout << "clear, empty=" << boolalpha
              << text.empty() << '\n';

    return 0;
}
```

Natija:

```text
push_back: Kod!!
pop_back: Kod!
resize(6, '.'): Kod!..
resize(3): Kod
clear, empty=true
```

**Tahlil:** avval ikkita undov belgisi qo‘shiladi. Keyin oxirgi belgi olib tashlanadi. resize(6, '.') satrni olti elementga yetkazish uchun nuqtalar qo‘shadi; resize(3) esa satrni dastlabki uchta belgigacha qisqartiradi. clear() barcha belgilarni o‘chirib, empty() uchun true natijasini hosil qiladi.

### 4.7. Satr o‘zgarganda indeks va iteratorlar bilan ishlash

Satrga belgilar qo‘shish yoki o‘chirish natijasida uning uzunligi va xotiradagi joylashuvi o‘zgarishi mumkin. Shu sababli oldin olingan indeks, iterator, ko‘rsatkich yoki havolalarni keyingi amallarda ishlatish xavfli bo‘lishi mumkin.

Misol:

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "Salom";
    auto oldIt = text.begin();
    (void)oldIt; // insert() dan keyin eski iterator ishlatilmaydi.

    text.insert(0, "Assalomu ");

    auto newIt = text.begin();
    cout << *newIt << '\n';

    return 0;
}
```

Natija:

```text
A
```

insert(), erase(), replace(), append(), push_back(), pop_back(), resize() va boshqa tarkibni o‘zgartiruvchi amallardan keyin oldingi iterator yoki havolalardan foydalanishdan ehtiyot bo‘lish lozim. Ayrim amallar xotirani qayta ajratib, avvalgi manzillarni yaroqsiz qilishi mumkin. Ayrimlarida esa faqat o‘chirilgan yoki siljigan qismga tegishli murojaatlar yaroqsiz bo‘ladi.

**Talaba uchun xavfsiz amaliy qoida:** satrning hajmi yoki tarkibini o‘zgartiruvchi amal bajarilgandan keyin avval olingan iterator va havolalarni ishlatmaslik, zarur bo‘lsa begin(), end() yoki indeksni qaytadan hisoblash kerak.

Indekslarning o‘zi iterator emas. Biroq insert() oldidan ma’lum belgiga mos bo‘lgan indeks, kiritishdan keyin boshqa belgiga mos kelishi mumkin, chunki belgilar siljiydi. erase() dan keyin ham keyingi belgilar chap tomonga siljiydi.

### 4.8. Matnni tahrirlashga oid amaliy dasturlar

Satrni tahrirlashning umumiy algoritmi quyidagicha:

1. Boshlang‘ich satrni yaratish yoki foydalanuvchidan qabul qilish.
2. Qaysi pozitsiyada amal bajarilishini aniqlash.
3. Pozitsiya va uzunlik qiymatlari satr chegarasiga mosligini tekshirish.
4. Kerakli metodni (insert(), erase(), replace() va boshqalar) chaqirish.
5. O‘zgargan satrni chiqarish.
6. Zarur bo‘lsa, yangi uzunlikni va sig‘imni tekshirish.

**3-misol. Foydalanuvchi tanlagan qismni xavfsiz almashtirish**

**Vazifa:** berilgan satrda foydalanuvchi ko‘rsatgan pozitsiyadan boshlab ma’lum miqdordagi belgini yangi matn bilan almashtirish. Pozitsiya noto‘g‘ri bo‘lsa, satrni o‘zgartirmaslik.

```cpp
#include <cstddef>
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "Bugun C++ darsi";
    const size_t position = 6;
    const size_t count = 3;
    const string replacement = "Python";

    if (position <= text.size()) {
        text.replace(position, count, replacement);
        cout << "Yangi matn: " << text << '\n';
    } else {
        cout << "Xato: pozitsiya satr chegarasidan tashqarida.\n";
    }

    cout << "Yangi uzunlik: " << text.size() << '\n';
    return 0;
}
```

Natija:

```text
Yangi matn: Bugun Python darsi
Yangi uzunlik: 18
```

**Tahlil:** position 6 ga teng va satr uzunligidan katta emas. Shu sababli almashtirish bajariladi. count 3 bo‘lgani uchun C++ qismi Python bilan almashtiriladi. Yangi matnning uzunligi 18 ta char elementiga teng.

**4-misol. reserve() va capacity() bilan ishlash**

**Vazifa:** satrning uzunligi va xotira sig‘imi o‘rtasidagi farqni kuzatish, oldindan sig‘im ajratish va satrni kengaytirish.

```cpp
#include <cstddef>
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "C++";

    cout << "Boshlang'ich size: " << text.size() << '\n';

    text.reserve(50);

    cout << "reserve dan keyingi size: "
              << text.size() << '\n';
    cout << "capacity kamida 50: "
              << boolalpha << (text.capacity() >= 50) << '\n';

    const size_t oldCapacity = text.capacity();
    text += " dasturlash asoslari";

    cout << "Matn: " << text << '\n';
    cout << "Oldingi capacity: " << oldCapacity << '\n';
    cout << "Yangi capacity: " << text.capacity() << '\n';

    return 0;
}
```

**GCC 14.2, C++17 muhitida bajarilish natijasi:**

```text
Boshlang'ich size: 3
reserve dan keyingi size: 3
capacity kamida 50: true
Matn: C++ dasturlash asoslari
Oldingi capacity: 50
Yangi capacity: 50
```

**Tahlil:** reserve(50) satr uzunligini o‘zgartirmadi; size() 3 bo‘lib qoldi. Sig‘im kamida 50 ga yetkazildi. Keyinchalik matn qo‘shilganda sig‘im mavjud joy yetarli bo‘lgani sababli ushbu GCC 14.2 bajarilishida o‘zgarmadi. Boshqa standart kutubxonalarda capacity() ning aniq qiymati farq qilishi mumkin; asosiy kafolat — reserve(50) dan so‘ng sig‘im kamida 50 bo‘lishidir.

**Diqqat: keng tarqalgan xatolar**

1. **insert() pozitsiyasini tekshirmaslik.** Pozitsiya size() dan katta bo‘lsa, out_of_range istisnosi yuzaga keladi. Oxiriga qo‘shish uchun position == size() qonuniy.
2. **erase() va replace() dagi indekslarni chalkashtirish.** Birinchi argument boshlanish pozitsiyasi, ikkinchisi esa ishlov beriladigan belgilar soni.
3. **erase(position, count) da count barcha holatda to‘liq o‘chadi deb hisoblash.** Agar count satr oxirigacha qolgan belgilar sonidan katta bo‘lsa, mavjud qolgan qism o‘chiriladi.
4. **replace() satr uzunligini o‘zgartirmaydi deb o‘ylash.** Yangi qism eski qismdan uzun yoki qisqa bo‘lishi mumkin; natijada size() o‘zgaradi.
5. **Bo‘sh satrda pop_back() chaqirish.** Avval empty() bilan tekshirish kerak.
6. **resize(n) yangi belgilarni oddiy bo‘sh joy bilan to‘ldiradi deb o‘ylash.** Bir argumentli shaklda yangi elementlar '\0' qiymati bilan to‘ldiriladi. Ko‘rinadigan belgi kerak bo‘lsa, resize(n, ch) dan foydalaning.
7. **clear() sig‘imni ham albatta nolga tushiradi deb hisoblash.** clear() uzunlikni nolga tushiradi, lekin ajratilgan sig‘im saqlanib qolishi mumkin.
8. **reserve() satr uzunligini oshiradi deb o‘ylash.** reserve() sig‘imni boshqaradi, size() ni emas.
9. **capacity() doim bir xil aniq son qaytaradi deb taxmin qilish.** Sig‘imning aniq qiymati implementatsiyaga bog‘liq; kerakli kafolatni capacity() >= n orqali tekshiring.
10. **Satr o‘zgarganidan keyin eski iteratorni ishlatish.** Tarkibni o‘zgartiruvchi amaldan so‘ng iterator va havolalarni qayta oling.
11. **UTF-8 belgilarini bitta char deb qabul qilish.** string baytlar ketma-ketligini saqlaydi; ko‘p baytli belgini erase() yoki replace() bilan noto‘g‘ri bayt oralig‘ida kesish UTF-8 matnni buzishi mumkin.

### Bob bo‘yicha xulosa

Ushbu bobda string satrining qiymati va tarkibini tahrirlashning asosiy usullari o‘rganildi. assign() satr qiymatini yangilashi, insert() ko‘rsatilgan pozitsiyaga matn qo‘shishi, erase() belgilarni o‘chirishi va replace() tanlangan qismni almashtirishi amaliy misollar bilan ko‘rsatildi.

push_back() va pop_back() satr oxiridagi bitta belgi bilan ishlashga, clear() satrni bo‘shatishga, resize() esa satr uzunligini o‘zgartirishga xizmat qilishi tushuntirildi. resize() ning yangi elementlarni '\0' bilan to‘ldirishi va clear() sig‘imni albatta bo‘shatmasligi kabi muhim jihatlar alohida yoritildi.

size() va capacity() farqi, reserve() ning xotira sig‘imini oldindan tayyorlashdagi vazifasi ko‘rib chiqildi. Satr tarkibi o‘zgarganda indekslar siljishi, iterator va havolalar yaroqsiz bo‘lishi mumkinligi sababli ulardan ehtiyotkor foydalanish zarurligi qayd etildi.

Keyingi bobda satr ichidan belgi, so‘z va iboralarni qidirish, qidiruv natijasini tekshirish va satrning ma’lum qismini ajratib olish o‘rganiladi.

### Nazorat savollari

1. assign() metodi qanday vazifani bajaradi?
2. insert() metodining birinchi argumenti nimani bildiradi?
3. erase(position, count) qanday ishlaydi?
4. replace(position, count, replacement) metodida count nimani bildiradi?
5. push_back() va pop_back() qanday farqlanadi?
6. size() va capacity() o‘rtasidagi farq nimada?

### Amaliy topshiriqlar

**1-topshiriq.** Bo‘sh satr yarating va unga assign() orqali fan nomini o‘zlashtiring. Keyin boshqa qiymat bilan yangilang va har ikki natijani chiqaring.

**2-topshiriq.** string satrini yarating. insert() yordamida uning boshiga, o‘rtasiga va oxiriga matn qo‘shing. Har bir amaldan keyin satrni chiqaring.

**3-topshiriq.** Foydalanuvchidan satr qabul qiling. Undan berilgan pozitsiyadan boshlab belgilangan miqdordagi belgilarni erase() bilan o‘chiring. Pozitsiyaning yaroqliligini oldindan tekshiring.

**4-topshiriq.** "Men dasturlashni o‘rganaman" satrida dasturlashni so‘zini C++ ni bilan replace() yordamida almashtiring.

**5-topshiriq.** Satrni clear() bilan tozalang. Tozalashdan oldin va keyin size(), capacity() va empty() qiymatlarini chiqaring.

**6-topshiriq.** Matn muharririning soddalashtirilgan ko‘rinishini yarating: foydalanuvchi matn kiritadi, so‘ng menyudan qo‘shish, o‘chirish yoki almashtirish amalini tanlaydi. Har bir operatsiyadan keyin yangilangan matn chiqarilsin. Noto‘g‘ri pozitsiya va bo‘sh satr holatlari tekshirilsin.

**Topshiriqlarni bajarish talabi:** har bir dastur to‘liq include direktivalari va main() funksiyasiga ega bo‘lsin. insert(), erase() va replace() uchun satr boshi, o‘rtasi, oxiri va chegaradan tashqaridagi pozitsiyalarni sinang. pop_back() dan oldin satr bo‘sh emasligini tekshiring. reserve() natijasida size() o‘zgarmasligini alohida ko‘rsating.

## 5-bob. Satr ichidan ma’lumot qidirish va ajratib olish

### Bobning maqsadi

Ushbu bobning maqsadi C++ tilida string satri tarkibidan belgi, so‘z yoki iborani qidirish, topilgan joy indeksini aniqlash va kerakli matn qismini ajratib olishni o‘rgatishdir. Talaba qidiruv metodlarining farqini tushunishi, topilmagan natijani xavfsiz tekshirishi, satrning oxiridan qidiruv bajarishi va substr() yordamida yangi satr hosil qilishi kerak.

Bob yakunida talaba matn ichidan kerakli so‘zni topadigan, uning uchrashuvlari sonini hisoblaydigan hamda fayl yo‘li yoki boshqa matndan kerakli qismlarni ajratadigan dasturlarni mustaqil tuza oladi.

**Asosiy atamalar**

- **Qidiruv (search)** — satr ichidan berilgan belgi yoki belgilar ketma-ketligining joylashuvini aniqlash amali.
- **Moslik (match)** — qidirilayotgan belgi yoki iboraning satr tarkibida topilgan ko‘rinishi.
- **Indeks (index)** — satr elementining noldan boshlanadigan tartib raqami.
- **Belgilar to‘plami (character set)** — qidiruvda alohida satr sifatida emas, balki tarkibidagi istalgan bitta belgi bo‘yicha tekshiriladigan belgilar guruhi.
- **Qidiruv natijasi** — topilgan elementning indeksi yoki topilmaganini bildiruvchi std::string::npos qiymati.
- **Satr bo‘lagi (substring)** — boshlang‘ich satrning ma’lum pozitsiyadan olingan qismi.

### 5.1. Qidirish amallarining mohiyati

Matn bilan ishlaydigan dasturlarda kerakli so‘zni topish, fayl nomidan kengaytmani ajratish, manzildagi oxirgi katalogni aniqlash yoki matnda ibora necha marta uchrashini hisoblash kabi vazifalar tez-tez uchraydi.

string sinfi bunday amallar uchun bir nechta qidiruv metodlarini taqdim etadi. Ularning aksariyati topilgan moslikning boshlanish indeksini qaytaradi. Indekslash 0 dan boshlanadi.

Masalan:

```cpp
using namespace std;
string text = "C++ dasturlash";
```

Ushbu satrda C belgisi 0-indeksda, birinchi bo‘sh joy 3-indeksda, d belgisi esa 4-indeksda joylashgan. Shuning uchun qidiruv natijasini talqin qilayotganda indeks 1 dan emas, 0 dan boshlanishini hisobga olish kerak.

Qidiruv metodlari odatda katta-kichik harflarni farqlaydi. Masalan, "Matn" va "matn" bir xil ketma-ketlik hisoblanmaydi. Oddiy find() metodi avtomatik ravishda harflar registrini tenglashtirmaydi.

Quyidagi metodlarning vazifasi bir-biridan farq qiladi:

| Metod               | Vazifasi                                                            |
| ------------------- | ------------------------------------------------------------------- |
| find()              | Berilgan belgi yoki ketma-ketlikning birinchi uchrashuvini qidiradi |
| rfind()             | Berilgan belgi yoki ketma-ketlikning oxirgi mosligini qidiradi      |
| find_first_of()     | Berilgan belgilar to‘plamidan istalgan birinchi belgini qidiradi    |
| find_first_not_of() | Berilgan belgilar to‘plamiga kirmaydigan birinchi belgini qidiradi  |
| find_last_of()      | Belgilar to‘plamiga kiruvchi oxirgi belgini qidiradi                |
| find_last_not_of()  | Belgilar to‘plamiga kirmaydigan oxirgi belgini qidiradi             |
| substr()            | Satrning ko‘rsatilgan qismini yangi satr sifatida ajratadi          |

Qidiruv metodlari boshlang‘ich satrni o‘zgartirmaydi. Ular indeks yoki npos qiymatini qaytaradi. substr() esa yangi string obyektini hosil qiladi; boshlang‘ich satr saqlanib qoladi.

### 5.2. find() metodi va qidiruv natijasi

find() satr ichidan berilgan belgi yoki belgilar ketma-ketligining birinchi uchrashuvini qidiradi.

Asosiy sintaksislar:

```cpp
using namespace std;
text.find(searchText);
text.find(searchChar);
text.find(searchText, startPosition);
text.find(searchChar, startPosition);
```

Bu yerda:

- searchText — qidirilayotgan satr yoki ibora;
- searchChar — qidirilayotgan bitta belgi;
- startPosition — qidiruv boshlanadigan indeks.

Agar boshlang‘ich pozitsiya berilmasa, qidiruv 0-indeksdan boshlanadi. startPosition berilganda qidiruv aynan shu pozitsiyadan boshlab davom etadi.

Misol:

```cpp
using namespace std;
string text = "C++ satrlar bilan ishlash";

size_t position = text.find("satrlar");
```

Ushbu kodda "satrlar" ketma-ketligi 4-indeksdan boshlanadi. Demak, position qiymati 4 bo‘ladi.

Agar qidirilayotgan matn topilmasa, find() 0 yoki boshqa oddiy indeksni emas, std::string::npos qiymatini qaytaradi. Bu holatni albatta tekshirish kerak.

**1-misol. Satr ichidan so‘z va belgi qidirish**

**Vazifa:** berilgan satr ichidan "satrlar" so‘zini, mavjud bo‘lmagan "Java" so‘zini va birinchi 'a' belgisini qidirish.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    const string text = "C++ satrlar bilan ishlash";

    const string::size_type found = text.find("satrlar");
    if (found != string::npos) {
        cout << "satrlar indeksi: " << found << '\n';
    } else {
        cout << "satrlar topilmadi\n";
    }

    const string::size_type missing = text.find("Java");
    cout << "Java topildi: " << boolalpha
              << (missing != string::npos) << '\n';

    const string::size_type firstA = text.find('a');
    cout << "Birinchi 'a' indeksi: " << firstA << '\n';

    return 0;
}
```

Natija:

```text
satrlar indeksi: 4
Java topildi: false
Birinchi 'a' indeksi: 5
```

**Tahlil:** "satrlar" so‘zi 4-indeksdan boshlanadi. "Java" matnda mavjud emas, shu sababli uning qidiruv natijasi npos bo‘ladi va taqqoslash false qaytaradi. Birinchi 'a' belgisi 5-indeksda joylashgan.

find() ning ikkinchi argumenti qidiruv uchun boshlang‘ich pozitsiyani belgilaydi:

```cpp
using namespace std;
string text = "olma, anor, olcha";

size_t first = text.find("ol");
size_t next = text.find("ol", first + 1);
```

Birinchi qidiruv birinchi "ol" qismini topadi. Keyingi qidiruv birinchi topilgan joydan keyingi pozitsiyadan boshlanadi. Shu usul yordamida satrdagi takroriy uchrashuvlarni ketma-ket qidirish mumkin. Qidiruv natijasini keyingi qidiruv pozitsiyasi sifatida ishlatishdan oldin uning npos emasligini tekshirish zarur.

**std::string::npos tushunchasi**

Qidiruv metodlari kerakli belgini yoki matnni topa olmasa, std::string::npos qiymatini qaytaradi.

npos — string sinfining maxsus statik qiymati. U satrning haqiqiy indeksi emas, balki "moslik topilmadi" holatini bildirish uchun ishlatiladi. U std::string::size_type turining maxsus qiymati bo‘lib, odatda shu turdagi eng katta qiymatga teng.

Qidiruv natijasini xavfsiz tekshirishning asosiy shakli:

```cpp
using namespace std;
const string::size_type position = text.find("C++");

if (position != string::npos) {
    cout << "Topildi. Indeks: " << position << '\n';
} else {
    cout << "Matn topilmadi.\n";
}
```

Nima uchun npos bilan tekshirish zarur?

1. Qidiruv natijasi 0 bo‘lishi ham mumkin. 0 topilmaganini emas, moslik satr boshida boshlanganini bildiradi.
2. Qidiruv natijasi npos bo‘lsa, uni odatiy indeks sifatida ishlatish mumkin emas.
3. Natijani tekshirmasdan substr() ga uzatish out_of_range istisnosiga olib kelishi mumkin.
4. Qidiruv natijasini keyingi qidiruv pozitsiyasi sifatida ishlatishdan oldin ham npos emasligini tekshirish kerak.

Quyidagi yozuv xavfsiz emas:

```cpp
using namespace std;
size_t position = text.find("Python");
string part = text.substr(position, 6);
```

Agar "Python" topilmasa, position npos bo‘ladi. substr() ga satr uzunligidan katta pozitsiya uzatilgani uchun out_of_range istisnosi yuzaga keladi.

To‘g‘ri yondashuv — avval npos bilan solishtirish, faqat topilgan holatda indeksdan foydalanish.

### 5.3. rfind() orqali oxiridan qidirish

rfind() satr ichidan berilgan belgi yoki ketma-ketlikning oxirgi mosligini qidiradi. Bu metod fayl kengaytmasini, oxirgi ajratkichni yoki satrning eng oxirgi takrorlangan qismini aniqlashda foydali.

Asosiy sintaksis:

```cpp
using namespace std;
text.rfind(searchText);
text.rfind(searchChar);
text.rfind(searchText, position);
text.rfind(searchChar, position);
```

Argument berilmasa, qidiruv satr oxiridan boshlanadi. Ikkinchi argument berilsa, u qidiruvda moslik boshlanishi mumkin bo‘lgan eng katta indeksni bildiradi. Bu qiymat qidiruvning yuqori chegarasi sifatida qaraladi.

find() va rfind() farqi:

- find() chapdan o‘ngga qarab birinchi moslikni izlaydi;
- rfind() o‘ngdan chapga qarab oxirgi moslikni izlaydi.

Masalan, "banana" satrida "ana" qismi ikki joyda uchraydi: 1-indeksda va 3-indeksda. find() 1 ni, rfind() esa 3 ni qaytaradi.

**2-misol. Takrorlangan iboraning oxirgi uchrashuvini topish**

**Vazifa:** "banana" satrida "ana" iborasining birinchi va oxirgi uchrashuvini aniqlash, shuningdek, rfind() ning pozitsiya argumenti ta’sirini ko‘rsatish.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    const string text = "banana";

    cout << "find(\"ana\"): " << text.find("ana") << '\n';
    cout << "rfind(\"ana\"): " << text.rfind("ana") << '\n';
    cout << "rfind(\"ana\", 2): " << text.rfind("ana", 2) << '\n';

    return 0;
}
```

Natija:

```text
find("ana"): 1
rfind("ana"): 3
rfind("ana", 2): 1
```

**Tahlil:** find() chapdagi birinchi moslikni — 1-indeksni qaytardi. rfind() esa oxirgi moslikni — 3-indeksni qaytardi. Uchinchi chaqiruvda eng katta boshlanish indeksi 2 qilib berilgan. 3-indeksdagi moslik bu chegaradan tashqarida bo‘lgani sababli rfind() 1-indeksdagi moslikni qaytardi.

### 5.4. find_first_of(), find_last_of() va ularning not variantlari

Bu ikki metod bitta aniq iborani emas, balki berilgan belgilar to‘plamini tekshiradi.

**find_first_of()** — satr ichidan argumentda ko‘rsatilgan belgilar to‘plamiga kiruvchi birinchi belgini topadi.

```cpp
using namespace std;
text.find_first_of("0123456789");
```

Yuqoridagi chaqiruv satrdagi birinchi raqamni qidiradi. Argumentdagi belgilar "0123456789" bitta butun ibora sifatida izlanmaydi. Ulardan istalgan bittasi uchrasa, moslik topilgan hisoblanadi.

**find_first_not_of()** — argumentda berilgan belgilar to‘plamiga kirmaydigan birinchi belgini topadi.

```cpp
using namespace std;
text.find_first_not_of(" \t\n");
```

Ushbu chaqiruv boshidagi bo‘sh joy, tab va yangi qator belgilarini o‘tkazib yuborib, ulardan farq qiluvchi birinchi belgining indeksini qaytaradi. Bu usul satr boshidagi bo‘sh joylarni aniqlashda qo‘l keladi.

Misollar:

```cpp
using namespace std;
string text = "   C++ matn";

size_t digit = text.find_first_of("0123456789");
size_t firstVisible = text.find_first_not_of(" \t\n");
```

Birinchi qidiruv matndagi raqamni izlaydi. Ikkinchi qidiruv esa bo‘sh joy bo‘lmagan birinchi belgini topadi. Agar izlanayotgan shartga mos belgi bo‘lmasa, har ikkala metod ham npos qaytaradi.

**find_last_of() va find_last_not_of()**

Bu metodlar find_first_of() va find_first_not_of() ga o‘xshaydi, lekin qidiruv satrning oxiridan boshlanadi.

**find_last_of()** — berilgan belgilar to‘plamiga kiruvchi oxirgi belgini topadi.

```cpp
using namespace std;
text.find_last_of("!?.,");
```

Masalan, ushbu chaqiruv satrdagi undov, so‘roq, nuqta yoki vergul belgilaridan eng oxirgi uchraganining indeksini qaytaradi.

**find_last_not_of()** — berilgan belgilar to‘plamiga kirmaydigan oxirgi belgini topadi.

```cpp
using namespace std;
text.find_last_not_of(" \t\n");
```

Bu metod satr oxiridagi bo‘sh joy, tab va yangi qator belgilarini e’tiborga olmasdan, ulardan farq qiluvchi oxirgi belgini topadi.

find_first_not_of() va find_last_not_of() birgalikda satr boshidagi va oxiridagi bo‘sh joylarni aniqlash uchun ishlatilishi mumkin. Bunday usul ko‘pincha trim deb ataladigan amaliyotning asosini tashkil qiladi.

**3-misol. Belgilar to‘plami bo‘yicha qidirish va chetki bo‘sh joylarni ajratish**

**Vazifa:** matnning boshidagi va oxiridagi bo‘sh joylarni olib tashlash uchun kerakli chegaralarni topish, birinchi raqam va oxirgi tinish belgisi indeksini aniqlash.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    const string text = "   C++ matn 2026!!!   ";

    const string::size_type firstNonSpace =
        text.find_first_not_of(" \t\n");
    const string::size_type lastNonSpace =
        text.find_last_not_of(" \t\n");

    if (firstNonSpace == string::npos) {
        cout << "Tozalangan matn: []\n";
    } else {
        const string cleaned =
            text.substr(firstNonSpace, lastNonSpace - firstNonSpace + 1);
        cout << "Tozalangan matn: [" << cleaned << "]\n";
    }

    const string::size_type firstDigit =
        text.find_first_of("0123456789");
    const string::size_type lastPunctuation =
        text.find_last_of("!?.,");
    
    cout << "Birinchi raqam indeksi: " << firstDigit << '\n';
    cout << "Oxirgi tinish belgisi indeksi: "
              << lastPunctuation << '\n';

    return 0;
}
```

Natija:

```text
Tozalangan matn: [C++ matn 2026!!!]
Birinchi raqam indeksi: 12
Oxirgi tinish belgisi indeksi: 18
```

**Tahlil:** find_first_not_of() matn boshidagi uchta bo‘sh joydan keyin kelgan C belgisini topdi. find_last_not_of() esa matn oxiridagi bo‘sh joylarni hisobga olmay, oxirgi undov belgisining indeksini qaytardi. Shu ikki indeks orasidagi qism substr() orqali ajratildi. find_first_of() birinchi raqamni, find_last_of() esa berilgan tinish belgilaridan oxirgi uchraganini topdi.

Bu misolda "bo‘sh joy" deb oddiy probel, tab va yangi qator belgisi nazarda tutilgan. Barcha Unicode yoki UTF-8 bo‘shliq belgilarini bu to‘plam qamrab olmaydi.

### 5.5. substr() orqali satrning bir qismini ajratish

substr() satrning ma’lum qismidan yangi string obyektini hosil qiladi. U boshlang‘ich satrni o‘zgartirmaydi.

Asosiy sintaksis:

```cpp
using namespace std;
text.substr(position);
text.substr(position, count);
```

Argumentlar:

- position — ajratish boshlanadigan indeks;
- count — olinadigan belgilar soni.

Agar count berilmasa, pozitsiyadan satr oxirigacha bo‘lgan qism olinadi.

substr() ishlash qoidalari:

- position 0 bo‘lsa, satr boshidan ajratish boshlanadi;
- position satr uzunligiga teng bo‘lsa, bo‘sh satr qaytariladi;
- position satr uzunligidan katta bo‘lsa, out_of_range istisnosi yuzaga keladi;
- count qolgan belgilar sonidan katta bo‘lsa, faqat mavjud belgilar olinadi;
- hosil bo‘lgan qiymat yangi string obyektidir.

Misol:

```cpp
using namespace std;
string text = "C++ dasturlash asoslari";

string firstPart = text.substr(0, 3);
string secondPart = text.substr(4, 11);
string lastPart = text.substr(15);
```

Bu misolda birinchi qism satrning dastlabki uchta belgisini, ikkinchi qism 4-indeksdan boshlangan 11 ta belgini, oxirgi qism esa 15-indeksdan satr oxirigacha bo‘lgan matnni ajratadi.

**4-misol. Fayl nomi va kengaytmasini ajratib olish**

**Vazifa:** fayl yo‘lidan fayl nomini, asosiy nomini va kengaytmasini aniqlash. Buning uchun oxirgi katalog ajratkichi va oxirgi nuqtaning pozitsiyasini topish.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    const string path = "docs/2026/report.final.pdf";

    const string::size_type slash = path.rfind('/');
    const string::size_type filenameStart =
        (slash == string::npos) ? 0 : slash + 1;

    const string filename = path.substr(filenameStart);
    const string::size_type dot = path.rfind('.');

    cout << "Fayl nomi: " << filename << '\n';

    if (dot != string::npos &&
        dot > filenameStart &&
        dot + 1 < path.size()) {
        const string baseName =
            path.substr(filenameStart, dot - filenameStart);
        const string extension = path.substr(dot + 1);

        cout << "Asosiy nom: " << baseName << '\n';
        cout << "Kengaytma: " << extension << '\n';
    } else {
        cout << "Kengaytma mavjud emas\n";
    }

    return 0;
}
```

Natija:

```text
Fayl nomi: report.final.pdf
Asosiy nom: report.final
Kengaytma: pdf
```

**Tahlil:** rfind('/') oxirgi katalog ajratkichini topadi. Fayl nomi undan keyingi pozitsiyadan boshlanadi. rfind('.') esa oxirgi nuqtani topadi. Nuqta fayl nomining ichida joylashgan va undan keyin kengaytma mavjud bo‘lsa, substr() faylning asosiy nomi va kengaytmasini alohida satrlar ko‘rinishida ajratadi.

Ushbu misol soddalashtirilgan yo‘l formatidan foydalanadi va katalog ajratkichi sifatida '/' belgisini qabul qiladi. Windows yo‘llari uchun '\' belgisini ham hisobga olish kerak bo‘ladi. Haqiqiy fayl tizimida yo‘lni tahlil qilish uchun C++17 dagi filesystem kutubxonasi ham mavjud.

### 5.6. So‘z, belgi va iboralarni qidirish: amaliy masalalar

So‘z yoki iborani qidirish uchun find() dan foydalanish mumkin. Bunda quyidagi jihatlar hisobga olinadi:

- Qidiruv aynan berilgan belgilar ketma-ketligini izlaydi.
- Katta va kichik harflar farqlanadi.
- Bo‘sh joylar ham qidiruv iborasining bir qismi bo‘lishi mumkin.
- Natija indeks ko‘rinishida qaytariladi; indeks 0 dan boshlanadi.
- Qidiruv natijasi topilmagan bo‘lsa, npos bilan tekshiriladi.

Satrda bir iboraning barcha uchrashuvlarini topish uchun find() ni sikl ichida chaqirish mumkin. Har bir topilgan moslikdan keyin keyingi qidiruv pozitsiyasi yangilanadi.

Ustma-ust tushmaydigan uchrashuvlarni sanash uchun:

```cpp
using namespace std;
position += query.size();
```

Ustma-ust tushishi mumkin bo‘lgan barcha uchrashuvlarni sanash uchun esa:

```cpp
using namespace std;
position += 1;
```

Masalan, "banana" satrida "ana" iborasi 1- va 3-indekslarda uchraydi. Bu ikki moslik ustma-ust tushadi. Birinchi usul bunday holatlarni bitta moslik sifatida sanashi mumkin, ikkinchi usul esa ikkala boshlanish pozitsiyasini ham tekshiradi.

**Muhim:** bo‘sh qidiruv iborasini sikl bilan qidirishda alohida tekshirish kerak. Aks holda query.size() nolga teng bo‘ladi va qidiruv pozitsiyasi o‘zgarmasdan qolib, sikl cheksiz davom etishi mumkin.

**Qidiruvga oid murakkabroq amaliy masalalar**

Qidiruv masalasini yechishning umumiy algoritmi:

1. Boshlang‘ich matnni satrga joylashtirish yoki foydalanuvchidan qabul qilish.
2. Qidiriladigan belgi yoki iborani aniqlash.
3. Qidiruv iborasi bo‘sh emasligini tekshirish.
4. find() yoki kerakli boshqa qidiruv metodini chaqirish.
5. Natijani npos bilan solishtirish.
6. Topilgan indeks asosida substr() orqali kerakli qismini ajratish.
7. Barcha uchrashuvlarni sanash kerak bo‘lsa, qidiruvni siklda takrorlash.
8. Har bir topilgan moslikdan keyin qidiruv pozitsiyasini to‘g‘ri yangilash.
9. Natijani foydalanuvchiga chiqarish.

**5-misol. Foydalanuvchi matnida iborani qidirish va uchrashuvlarni sanash**

**Vazifa:** foydalanuvchidan matn va qidiriladigan iborani qabul qilish, birinchi uchrashuv indeksini chiqarish, mos kelgan qismini ajratish va iboraning ustma-ust tushmaydigan uchrashuvlari sonini hisoblash.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text;
    string query;

    cout << "Matnni kiriting: ";
    getline(cin, text);

    cout << "Qidiriladigan ibora: ";
    getline(cin, query);

    if (query.empty()) {
        cout << "Qidiruv iborasi bo'sh bo'lmasligi kerak.\n";
        return 0;
    }

    const string::size_type first = text.find(query);

    if (first == string::npos) {
        cout << "Ibora topilmadi.\n";
        return 0;
    }

    cout << "Birinchi uchrashuv indeksi: " << first << '\n';
    cout << "Mos kelgan qism: "
              << text.substr(first, query.size()) << '\n';

    string::size_type count = 0;
    string::size_type position = 0;

    while ((position = text.find(query, position)) !=
           string::npos) {
        ++count;
        position += query.size();
    }

    cout << "Uchrashuvlar soni (ustma-ust tushmaydigan): "
              << count << '\n';

    return 0;
}
```

**Sinov uchun kiritish:**

```text
C++ satrlar bilan ishlash. satrlar muhim.
satr
```

Natija:

```text
Matnni kiriting: C++ satrlar bilan ishlash. satrlar muhim.
Qidiriladigan ibora: satr
Birinchi uchrashuv indeksi: 4
Mos kelgan qism: satr
Uchrashuvlar soni (ustma-ust tushmaydigan): 2
```

**Tahlil:** dastur getline() yordamida matn va qidiruv iborasini to‘liq qabul qiladi. Qidiruv iborasi bo‘sh bo‘lsa, dastur qidiruvni boshlamaydi. Birinchi find() chaqiruvi moslik indeksini topadi. Natija npos bo‘lmasa, substr() shu joydan qidiruv iborasi uzunligiga teng bo‘lgan qismni ajratadi.

Keyin while sikli yordamida barcha uchrashuvlar sanaladi. Har bir moslikdan so‘ng position query.size() miqdoriga oshirilgani uchun ustma-ust tushmaydigan uchrashuvlar hisoblanadi. Ushbu misolda "satr" iborasi ikki marta uchraydi.

**Diqqat: keng tarqalgan xatolar**

1. **find() natijasini tekshirmaslik.** Qidirilayotgan matn topilmasa, natija npos bo‘ladi. Uni tekshirmasdan indeks sifatida ishlatish xatoga olib kelishi mumkin.
2. **0 indeksni topilmagan natija deb qabul qilish.** 0 — moslik satr boshida ekanini bildiradi. Topilmagan natija esa npos bilan belgilanadi.
3. **find() va rfind() ni chalkashtirish.** find() birinchi moslikni, rfind() oxirgi moslikni qidiradi.
4. **rfind() ning pozitsiya argumentini noto‘g‘ri talqin qilish.** U oddiy qidiruvning boshlanish nuqtasi emas, moslik boshlanishi mumkin bo‘lgan eng katta indeksdir.
5. **find_first_of() ni to‘liq ibora qidiradi deb o‘ylash.** U argumentdagi belgilar to‘plamidan istalgan bittasining uchrashuvini qidiradi.
6. **find_first_not_of() va find_last_not_of() ni noto‘g‘ri ishlatish.** Bu metodlar berilgan belgilar to‘plamiga kirmaydigan belgini izlaydi.
7. **Katta-kichik harflarni e’tiborga olmaslik.** Oddiy find() registrni farqlaydi. "C++" va "c++" bir xil deb topilmaydi.
8. **substr() ga noto‘g‘ri pozitsiya berish.** position size() dan katta bo‘lsa, out_of_range istisnosi yuzaga keladi. Avval qidiruv natijasini va chegarani tekshiring.
9. **substr() satrning o‘zini o‘zgartiradi deb hisoblash.** U yangi satr qaytaradi; boshlang‘ich obyekt o‘zgarishsiz qoladi.
10. **Bo‘sh qidiruv iborasini hisobga olmaslik.** Takroriy qidiruv siklida bo‘sh ibora qidiruv pozitsiyasining siljimasligiga sabab bo‘lishi mumkin.
11. **Ustma-ust tushadigan mosliklarni noto‘g‘ri sanash.** Keyingi pozitsiyani query.size() ga oshirish ustma-ust tushmaydigan mosliklarni, 1 ga oshirish esa ustma-ust mosliklarni tekshirishga imkon beradi.
12. **UTF-8 belgilarini bitta bayt deb hisoblash.** string qidiruv metodlari baytlar ketma-ketligi ustida ishlaydi. UTF-8 dagi ko‘p baytli belgilar bilan indeks va substr() ishlatilganda kodlash chegaralarini hisobga olish kerak.

### Bob bo‘yicha xulosa

Ushbu bobda string tarkibidan belgi, so‘z va iboralarni qidirish hamda kerakli matn qismini ajratib olish usullari o‘rganildi. find() birinchi uchrashuvni, rfind() esa oxirgi moslikni topishi misollar orqali ko‘rsatildi.

find_first_of(), find_first_not_of(), find_last_of() va find_last_not_of() metodlarining belgilar to‘plami bilan ishlashi tushuntirildi. Bu metodlar raqam, tinish belgisi yoki bo‘sh joy bo‘lmagan belgilarni aniqlash kabi vazifalarda qo‘llanadi.

std::string::npos qidiruv natijasi topilmaganini bildirishi, uni indeks sifatida ishlatishdan oldin tekshirish zarurligi yoritildi. substr() yordamida satrning belgilangan qismi yangi satr sifatida ajratilishi, boshlang‘ich satr esa o‘zgarmasligi ko‘rsatildi.

Amaliy dasturlarda qidiruv natijasini tekshirish, qidiruvni takrorlash, uchrashuvlarni sanash, fayl nomi va kengaytmasini ajratish masalalari bajarildi. Shuningdek, registrga sezgirlik, bo‘sh qidiruv iborasi va UTF-8 bayt indekslari bilan bog‘liq ehtiyot choralari ko‘rib chiqildi.

Keyingi bobda satrlarni qayta ishlash uchun foydalanuvchi funksiyalarini yaratish, satr parametrlarini qiymat yoki havola orqali uzatish va funksiyadan satr qaytarish o‘rganiladi.

### Nazorat savollari

1. find() metodi qanday vazifani bajaradi va u qanday qiymat qaytaradi?
2. find() va rfind() metodlari o‘rtasidagi farq nimada?
3. find_first_of() qanday ishlaydi? U to‘liq so‘zni qidiradimi?
4. std::string::npos qanday holatni bildiradi?
5. Nima sababdan qidiruv natijasini 0 bilan emas, npos bilan tekshirish kerak?
6. substr(position, count) metodidagi position va count nimani bildiradi?

### Amaliy topshiriqlar

**1-topshiriq.** "Dasturlash asoslari" satrida "asoslari" so‘zini find() bilan qidiring. Topilgan indeksni chiqaring. Agar so‘z topilmasa, xabar ko‘rsating.

**2-topshiriq.** "banana" satrida "ana" iborasining birinchi va oxirgi uchrashuvlarini toping. Natijalarni indekslari bilan chiqaring.

**3-topshiriq.** Foydalanuvchi kiritgan matndan birinchi raqamni find_first_of() yordamida toping. Raqam bo‘lmasa, tegishli xabar chiqaring.

**4-topshiriq.** Foydalanuvchidan ism-familiyani qabul qiling. Birinchi bo‘sh joyning indeksini toping va substr() orqali ism hamda familiyani ikkita alohida satrga ajrating. Bo‘sh joy mavjud bo‘lmagan holatni tekshiring.

**5-topshiriq.** Fayl yo‘lini satr ko‘rinishida bering. rfind() va substr() yordamida fayl nomi hamda kengaytmasini ajrating. Kengaytmasiz fayl va bir nechta nuqtali fayl nomlarini sinang.

**6-topshiriq.** Foydalanuvchidan matn va qidiruv iborasini qabul qiling. Iboraning barcha uchrashuvlari sonini hisoblang. Dastlab ustma-ust tushmaydigan, keyin ustma-ust tushadigan uchrashuvlarni hisoblash usullarini taqqoslang.

**Topshiriqlarni bajarish talabi:** har bir dastur to‘liq include direktivalari va main() funksiyasiga ega bo‘lsin. Qidiruvda matn boshidagi, o‘rtasidagi va oxiridagi mosliklarni, topilmagan holatni ham sinang. substr() uchun position va count chegaralarini tekshiring. Takroriy qidiruv siklida bo‘sh ibora kiritilishiga yo‘l qo‘ymang. UTF-8 matnda indekslar baytlar bo‘yicha hisoblanishini yodda tuting.

## 6-bob. Satrlar bilan ishlovchi funksiyalar yaratish

### Bobning maqsadi

Ushbu bobning maqsadi C++ tilida satrlarni qabul qiladigan, qayta ishlaydigan va natija sifatida qaytaradigan funksiyalarni loyihalashni o‘rgatishdir. Asosiy e’tibor parametrni qiymat orqali, const havola orqali va o‘zgartiruvchi havola orqali uzatish o‘rtasidagi farqlarga qaratiladi.

Bob yakunida talaba satr bilan ishlovchi funksiyalarni mustaqil e’lon qilishi va aniqlashi, kerakli parametr uzatish usulini tanlashi, havola orqali asl satrni o‘zgartirishi, funksiyadan yangi satr qaytarishi va bir nechta funksiyani yagona dastur tarkibida bog‘lashi kerak.

**Asosiy atamalar**

- **Funksiya (function)** — muayyan vazifani bajaradigan, nomlangan va zarur bo‘lsa qayta chaqiriladigan dastur qismi.
- **Parametr** — funksiya e’lonida ko‘rsatiladigan, funksiya qabul qiladigan qiymat yoki obyektga murojaat.
- **Argument** — funksiya chaqirilganda parametrga uzatiladigan haqiqiy qiymat yoki obyekt.
- **Qiymat orqali uzatish (pass by value)** — parametr uchun argument qiymatidan alohida nusxa yaratiladigan usul.
- **Havola (reference)** — mavjud obyektning boshqa nomi sifatida ishlaydigan murojaat.
- **Const havola (const reference)** — obyektni nusxalamasdan o‘qish uchun qabul qiladigan, funksiya ichida shu havola orqali o‘zgartirishga ruxsat bermaydigan parametr.
- **O‘zgartiruvchi havola (non-const reference)** — funksiya ichida argumentning asl obyektini o‘zgartirish imkonini beradigan parametr.
- **Qaytariladigan qiymat (return value)** — funksiya bajarilgach chaqiruvchi qismga uzatiladigan natija.
- **Funksiya prototipi (declaration)** — funksiya nomi, qaytarish turi va parametr turlarini oldindan e’lon qilish.
- **Funksiya tanasi (definition)** — funksiya bajaradigan amallar yozilgan qism.

### 6.1. Funksiya tushunchasi va satrli parametrlar

Funksiyalar katta dastur kodini kichik va aniq vazifalarga ajratishga yordam beradi. Masalan, matndan so‘zlar sonini topish, bosh va oxiridagi bo‘sh joylarni olib tashlash, ism asosida salomlashuv matni yaratish kabi vazifalarni alohida funksiyalarga joylashtirish mumkin.

Funksiya odatda quyidagi qismlardan tashkil topadi:

```cpp
using namespace std;
return_type functionName(parameter_list) {
    // Funksiya tanasi
    return value;
}
```

Bu yerda:

- return_type — funksiya qaytaradigan qiymat turi;
- functionName — funksiya nomi;
- parameter_list — funksiya qabul qiladigan parametrlar;
- return — natijani chaqiruvchi qismga qaytaradi.

Agar funksiya hech qanday qiymat qaytarmasa, qaytarish turi sifatida void ishlatiladi. Bunday funksiya ichida return; yozib, bajarilishni muddatidan oldin yakunlash mumkin, ammo qiymat qaytarilmaydi.

Satr parametrining turi ko‘pincha quyidagi ko‘rinishlardan birida yoziladi:

```cpp
using namespace std;
void printText(string text);
void inspectText(const string& text);
void changeText(string& text);
string createText(const string& source);
```

Ushbu e’lonlarning barchasi satr qabul qiladi, ammo parametrni uzatish usuli va funksiyaning asl obyektga ta’siri bir xil emas. Keyingi bo‘limlarda bu farqlar alohida ko‘rib chiqiladi.

C++ da funksiya chaqirilganda argument turi parametr turiga mos kelishi kerak. Masalan, string parametriga string obyektini uzatish odatiy holatdir. Satr literali esa kerakli string obyektiga aylantirilishi mumkin, biroq parametr turi va const xususiyatlari e’tiborga olinishi lozim.

### 6.2. string parametrini qiymat orqali uzatish

Qiymat orqali uzatishda funksiya parametri argumentning alohida nusxasini oladi. Funksiya ichida parametr qiymati o‘zgartirilsa, chaqiruvchidagi boshlang‘ich satr o‘zgarmaydi.

Sintaksis:

```cpp
using namespace std;
void functionName(string text) {
    // text — argumentning alohida nusxasi
}
```

Misol:

```cpp
#include <iostream>
#include <string>
using namespace std;

void addBrackets(string text) {
    text = "[" + text + "]";
    cout << "Funksiya ichida: " << text << '\n';
}

int main() {
    string course = "C++";
    addBrackets(course);

    cout << "Funksiyadan keyin: " << course << '\n';
    return 0;
}
```

Natija:

```text
Funksiya ichida: [C++]
Funksiyadan keyin: C++
```

Funksiya ichidagi text parametri course obyektining nusxasidir. Shu sababli text qiymatini o‘zgartirish course obyektiga ta’sir qilmaydi.

Qiymat orqali uzatish qachon foydali?

- Funksiya argumentning mustaqil nusxasi bilan ishlashi kerak bo‘lsa;
- funksiya ichidagi tahrirlar chaqiruvchidagi asl obyektga ta’sir qilmasligi kerak bo‘lsa;
- uzatilayotgan obyekt kichik bo‘lsa yoki nusxa olish xarajati muhim bo‘lmasa;
- funksiya argumentni o‘zining mustaqil qiymati sifatida qabul qilishi kerak bo‘lsa.

string odatda dinamik xotirada saqlanadigan matnni boshqaradi. Shu sababli katta satrni qiymat orqali uzatish nusxa yaratish va qo‘shimcha xotira ajratish xarajatini keltirib chiqarishi mumkin. Faqat o‘qish uchun mo‘ljallangan parametrda ko‘pincha const havola ma’qul bo‘ladi.

**1-misol. Qiymat orqali uzatishda nusxa bilan ishlash**

**Vazifa:** satrni funksiya ichida o‘zgartirish, lekin asosiy dasturdagi asl satr saqlanib qolishini ko‘rsatish.

```cpp
#include <iostream>
#include <string>
using namespace std;

void addPrefix(string text) {
    text = "[" + text + "]";
    cout << "Funksiya ichida: " << text << '\n';
}

int main() {
    string course = "C++";

    addPrefix(course);

    cout << "Funksiyadan keyin: " << course << '\n';
    return 0;
}
```

Natija:

```text
Funksiya ichida: [C++]
Funksiyadan keyin: C++
```

**Tahlil:** addPrefix() chaqirilganda course qiymati text parametriga nusxalanadi. Funksiya ichida qavslar qo‘shilishi faqat text nusxasini o‘zgartiradi. Funksiya tugagach, parametrning amal qilish muddati yakunlanadi va course satri avvalgi qiymatini saqlab qoladi.

### 6.3. const string& orqali uzatish

Agar funksiya satrni faqat o‘qisa va uni o‘zgartirmasa, const string& parametridan foydalanish odatda samarali yechimdir.

Sintaksis:

```cpp
using namespace std;
return_type functionName(const string& text) {
    // text o‘qiladi, lekin shu parametr orqali o‘zgartirilmaydi
}
```

Bu yozuvda:

- & parametr nusxasini yaratmasdan, mavjud obyektga havola hosil qiladi;
- const shu parametr orqali obyekt tarkibini o‘zgartirishni taqiqlaydi;
- text parametr nomi bo‘lib, funksiya ichida asl obyektni o‘qish uchun ishlatiladi.

Masalan, satrdagi so‘zlar sonini hisoblashda funksiya matnni o‘zgartirishi shart emas. Shuning uchun const havola mos keladi.

```cpp
#include <cstddef>
#include <iostream>
#include <sstream>
#include <string>
using namespace std;

size_t countWords(const string& text) {
    istringstream input(text);
    string word;
    size_t count = 0;

    while (input >> word) {
        ++count;
    }

    return count;
}

int main() {
    const string sentence = "C++ satrlar bilan ishlash";

    cout << "So'zlar soni: " << countWords(sentence) << '\n';
    cout << "Asl matn: " << sentence << '\n';

    return 0;
}
```

Natija:

```text
So'zlar soni: 4
Asl matn: C++ satrlar bilan ishlash
```

Bu misolda countWords() matnni const havola orqali qabul qiladi. istringstream obyektiga matn asosida oqim yaratiladi va operator >> yordamida bo‘sh joylar bilan ajratilgan bo‘laklar o‘qiladi. Har bir o‘qilgan bo‘lak uchun hisoblagich oshiriladi.

**Eslatma:** ushbu usul tinish belgilarini mustaqil ajratmaydi. Masalan, "salom," tokeni vergul bilan birga bitta so‘z sifatida sanaladi. Bu yerda so‘z tushunchasi bo‘sh joylar bilan ajratilgan token ma’nosida ishlatilgan.

const havolaning afzalliklari:

1. Katta satrning to‘liq nusxasini yaratish talab qilinmaydi.
2. Funksiya parametr orqali asl satrni o‘qiy oladi.
3. const tufayli funksiya ichidagi tasodifiy o‘zgartirishlar kompilyator tomonidan cheklanadi.
4. Funksiya interfeysi uning maqsadini aniq ifodalaydi: satr qabul qilinadi, lekin o‘zgartirilmaydi.

**2-misol. const havola orqali so‘zlarni sanash**

**Vazifa:** satrni const havola orqali qabul qiladigan va undagi bo‘sh joylar bilan ajratilgan so‘zlar sonini qaytaradigan funksiya yaratish.

```cpp
#include <cstddef>
#include <iostream>
#include <sstream>
#include <string>
using namespace std;

size_t countWords(const string& text) {
    istringstream input(text);
    string word;
    size_t count = 0;

    while (input >> word) {
        ++count;
    }

    return count;
}

int main() {
    const string sentence = "C++ satrlar bilan ishlash";

    cout << "So'zlar soni: " << countWords(sentence) << '\n';
    cout << "Asl matn: " << sentence << '\n';

    return 0;
}
```

Natija:

```text
So'zlar soni: 4
Asl matn: C++ satrlar bilan ishlash
```

**Tahlil:** countWords() argumentni nusxalamasdan o‘qiydi. Funksiya natijani size_t turida qaytaradi. Asl sentence satri o‘zgarishsiz qoladi.

const havola vaqtinchalik string obyektini ham argument sifatida qabul qilishi mumkin. Masalan, countWords("C++ dasturlash") chaqiruvida vaqtinchalik satr obyekt hosil bo‘ladi va u funksiya chaqiruvi davomida amal qiladi. Biroq bu vaqtinchalik obyektga havolani keyinchalik ishlatish uchun saqlab qo‘yish mumkin degani emas.

### 6.4. Havola orqali satrni o‘zgartirish

Funksiya chaqiruvchidagi asl satrni bevosita o‘zgartirishi kerak bo‘lsa, string& parametridan foydalaniladi.

Sintaksis:

```cpp
using namespace std;
void modifyText(string& text) {
    // text orqali asl obyekt o‘zgartiriladi
}
```

Bu yerda const ishlatilmagan. Demak, funksiya text orqali satrning qiymatini va tarkibini o‘zgartirishi mumkin.

Misol sifatida satr boshidagi va oxiridagi probel, tab hamda yangi qator belgilarini olib tashlaydigan funksiyani ko‘ramiz:

```cpp
#include <iostream>
#include <string>
using namespace std;

void trimEdges(string& text) {
    const string::size_type first =
        text.find_first_not_of(" \t\r\n");

    if (first == string::npos) {
        text.clear();
        return;
    }

    const string::size_type last =
        text.find_last_not_of(" \t\r\n");

    text = text.substr(first, last - first + 1);
}

int main() {
    string message = "   Salom, C++!   ";

    cout << "Oldin: [" << message << "]\n";
    trimEdges(message);
    cout << "Keyin: [" << message << "]\n";

    return 0;
}
```

Natija:

```text
Oldin: [   Salom, C++!   ]
Keyin: [Salom, C++!]
```

trimEdges() parametr sifatida asl message obyektiga havola oladi. Funksiya topilgan chegaralar asosida matn qismini ajratadi va natijani yana text obyektiga o‘zlashtiradi. Shu sababli main() ichidagi message ham o‘zgaradi.

Agar satr faqat probel, tab yoki yangi qator belgilaridan iborat bo‘lsa, first npos qiymatini oladi. Bunday vaziyatda clear() chaqirilib, satr bo‘shatiladi. Bu tekshiruv bo‘lmasa, npos qiymatini indeks sifatida ishlatish noto‘g‘ri bo‘ladi.

Non-const havoladan foydalanish qoidalari:

- Funksiya parametri mavjud string obyektiga bog‘lanadi.
- Funksiya ichidagi o‘zgartirishlar chaqiruvchi obyektga ta’sir qiladi.
- Bunday parametrga odatda nomlangan, o‘zgartirilishi mumkin bo‘lgan string obyektini uzatish kerak.
- Non-const lvalue reference vaqtinchalik qiymatga bevosita bog‘lanmaydi.
- Funksiya parametrni o‘zgartirishi uning interfeysida aniq ko‘rinib turishi lozim.

**3-misol. Havola yordamida satrni tozalash**

**Vazifa:** funksiya parametrini non-const havola orqali qabul qilib, satrning boshidagi va oxiridagi ortiqcha bo‘sh joylarni olib tashlash.

```cpp
#include <iostream>
#include <string>
using namespace std;

void trimEdges(string& text) {
    const string::size_type first =
        text.find_first_not_of(" \t\r\n");

    if (first == string::npos) {
        text.clear();
        return;
    }

    const string::size_type last =
        text.find_last_not_of(" \t\r\n");

    text = text.substr(first, last - first + 1);
}

int main() {
    string message = "   Salom, C++!   ";

    cout << "Oldin: [" << message << "]\n";
    trimEdges(message);
    cout << "Keyin: [" << message << "]\n";

    return 0;
}
```

Natija:

```text
Oldin: [   Salom, C++!   ]
Keyin: [Salom, C++!]
```

**Tahlil:** trimEdges() qiymat nusxasi bilan emas, message obyektining o‘zi bilan ishlaydi. Funksiya tugagach ham o‘zgarish saqlanadi. Mazkur funksiya oddiy ASCII bo‘shliq belgilarining kichik to‘plamini — probel, tab, CR va LF ni hisobga oladi; barcha Unicode bo‘shliq belgilarini aniqlash vazifasini bajarmaydi.

### 6.5. Funksiyadan satr qaytarish

Funksiya natija sifatida string qaytarishi mumkin. Buning uchun funksiya qaytarish turi string qilib belgilanadi va return operatorida satr qiymati beriladi.

Sintaksis:

```cpp
using namespace std;
string createText() {
    string result = "Yangi matn";
    return result;
}
```

Funksiyadan satr qaytarish yangi matn yaratish, mavjud satr asosida xabar tuzish yoki bir nechta qismlarni birlashtirish uchun qulay.

Misol:

```cpp
#include <iostream>
#include <string>
using namespace std;

string makeGreeting(const string& name) {
    return "Assalomu alaykum, " + name + "!";
}

int main() {
    const string userName = "Shohruz";
    const string greeting = makeGreeting(userName);

    cout << greeting << '\n';
    return 0;
}
```

Natija:

```text
Assalomu alaykum, Shohruz!
```

makeGreeting() ismni const havola orqali qabul qiladi, lekin qaytaradigan natijasi yangi string obyektidir. main() bu qiymatni greeting o‘zgaruvchisiga qabul qiladi.

**Muhim xavfsizlik qoidasi:** funksiyaning ichida yaratilgan mahalliy string obyektiga havolani qaytarish mumkin emas. Funksiya tugagach, mahalliy obyektning amal qilish muddati tugaydi va bunday havola yaroqsiz bo‘lib qoladi.

Noto‘g‘ri yondashuv:

```cpp
using namespace std;
string& wrongFunction() {
    string local = "Salom";
    return local; // XATO: mahalliy obyektga havola qaytarilmoqda
}
```

To‘g‘ri yondashuv — satrni qiymat sifatida qaytarish:

```cpp
using namespace std;
string correctFunction() {
    string local = "Salom";
    return local;
}
```

C++ kompilyatori ko‘p hollarda qaytarilayotgan obyektni bevosita natija joyida yaratishi yoki ko‘chirish mexanizmlaridan foydalanishi mumkin. Shu sababli string ni qiymat orqali qaytarish odatda xavfsiz va samarali amaliyot hisoblanadi. Mahalliy obyektga havola qaytarishdan ko‘ra qiymat qaytarish kerak.

**4-misol. Funksiyadan tayyor salomlashuv satrini qaytarish**

**Vazifa:** foydalanuvchi ismini const havola orqali qabul qiladigan va unga mos salomlashuv matnini string sifatida qaytaradigan funksiya yaratish.

```cpp
#include <iostream>
#include <string>
using namespace std;

string makeGreeting(const string& name) {
    return "Assalomu alaykum, " + name + "!";
}

int main() {
    const string userName = "Shohruz";
    const string greeting = makeGreeting(userName);

    cout << greeting << '\n';
    return 0;
}
```

Natija:

```text
Assalomu alaykum, Shohruz!
```

**Tahlil:** funksiya parametrni faqat o‘qiydi, shu sababli const havola ishlatilgan. Natijadagi matn esa qiymat sifatida qaytariladi. Chaqiruvchi qism qaytarilgan satrni greeting obyektida saqlaydi.

### 6.6. Satrlarni qayta ishlash funksiyalarini loyihalash va o‘zaro bog‘lash

Satr bilan ishlaydigan funksiyani tuzishda avvalo uning vazifasi va natijasini aniq belgilash kerak.

Funksiyani loyihalashda quyidagi savollar yordam beradi:

1. Funksiya qanday vazifani bajaradi?
2. Unga qanday parametrlar kerak?
3. Parametrlar o‘zgartiriladimi yoki faqat o‘qiladimi?
4. Natija qaytariladimi yoki asl obyekt o‘zgartiriladimi?
5. Bo‘sh satr yoki noto‘g‘ri argument holatlari qanday boshqariladi?

Parametr uzatish usulini tanlash uchun umumiy qoida:

| Funksiya maqsadi                    | Tavsiya etiladigan parametr |
| ----------------------------------- | --------------------------- |
| Satr nusxasi bilan mustaqil ishlash | string text                 |
| Satrni faqat o‘qish                 | const string& text          |
| Chaqiruvchidagi satrni o‘zgartirish | string& text                |
| Satr natijasini qaytarish           | string return type          |

Funksiya nomi uning vazifasini ifodalashi kerak. Masalan, countWords() so‘zlarni sanaydi, trimEdges() chetki bo‘sh joylarni olib tashlaydi, makeGreeting() salomlashuv satrini yaratadi.

Bir funksiya ichiga bir-biriga aloqasi bo‘lmagan juda ko‘p vazifalarni joylashtirish tavsiya etilmaydi. Vazifalarni kichik funksiyalarga ajratish kodni sinash, xatolarni topish va qayta ishlatishni osonlashtiradi.

Funksiyaning qaytarish turini ham vazifaga mos tanlash kerak:

- Hisob natijasi uchun size_t, int yoki boshqa mos sonli tur;
- matn natijasi uchun string;
- faqat amal bajarilsa va natija qaytarilmasa void;
- muvaffaqiyat yoki holatni bildirish kerak bo‘lsa bool yoki boshqa mos tur.

**Funksiyalarni o‘zaro bog‘lash va modulli dasturlash**

Modulli dasturlashda umumiy vazifa bir nechta kichik funksiyalarga bo‘linadi. Har bir funksiya aniq mas’uliyatga ega bo‘ladi va zarur bo‘lsa, boshqa funksiyalar natijasidan foydalanadi.

C++ da funksiya prototipini main() dan oldin yozib, funksiyaning to‘liq ta’rifini keyinroq berish mumkin:

```cpp
using namespace std;
size_t countWords(const string& text);

int main() {
    // countWords() chaqirilishi mumkin
}

size_t countWords(const string& text) {
    // Funksiya ta’rifi
}
```

Prototip kompilyatorga funksiya nomi, qaytarish turi va parametr turlari haqida ma’lumot beradi. Funksiya chaqirilishidan oldin uning e’loni ko‘rinib turishi kerak.

**5-misol. Matnni bir nechta funksiya yordamida tahlil qilish**

**Vazifa:** matnni chetki bo‘sh joylardan tozalash, so‘zlar sonini aniqlash, qidiruv iborasi uchrashuvlarini sanash va natijani hisobot satri sifatida qaytarish. Har bir vazifa alohida funksiyaga ajratiladi.

```cpp
#include <cstddef>
#include <iostream>
#include <sstream>
#include <string>
using namespace std;

void trimEdges(string& text);
size_t countWords(const string& text);
size_t countOccurrences(const string& text,
                             const string& query);
string makeReport(const string& text,
                       size_t words,
                       size_t occurrences);

int main() {
    string text = "   C++ satrlar bilan ishlash   ";
    const string query = "satr";

    trimEdges(text);

    const size_t words = countWords(text);
    const size_t occurrences = countOccurrences(text, query);

    cout << "Tozalangan matn: " << text << '\n';
    cout << "So'zlar soni: " << words << '\n';
    cout << "'" << query << "' uchrashuvlari: "
              << occurrences << '\n';
    cout << makeReport(text, words, occurrences);

    return 0;
}

void trimEdges(string& text) {
    const string::size_type first =
        text.find_first_not_of(" \t\r\n");

    if (first == string::npos) {
        text.clear();
        return;
    }

    const string::size_type last =
        text.find_last_not_of(" \t\r\n");

    text = text.substr(first, last - first + 1);
}

size_t countWords(const string& text) {
    istringstream input(text);
    string word;
    size_t count = 0;

    while (input >> word) {
        ++count;
    }

    return count;
}

size_t countOccurrences(const string& text,
                             const string& query) {
    if (query.empty()) {
        return 0;
    }

    size_t count = 0;
    string::size_type position = 0;

    while ((position = text.find(query, position)) !=
           string::npos) {
        ++count;
        position += query.size();
    }

    return count;
}

string makeReport(const string& text,
                       size_t words,
                       size_t occurrences) {
    ostringstream output;

    output << "--- Hisobot ---\n"
           << "Matn: " << text << '\n'
           << "So'zlar: " << words << '\n'
           << "Qidiruv natijasi: " << occurrences << " ta\n";

    return output.str();
}
```

Natija:

```text
Tozalangan matn: C++ satrlar bilan ishlash
So'zlar soni: 4
'satr' uchrashuvlari: 1
--- Hisobot ---
Matn: C++ satrlar bilan ishlash
So'zlar: 4
Qidiruv natijasi: 1 ta
```

**Tahlil:**

- trimEdges() matnni non-const havola orqali qabul qiladi va asl text obyektini o‘zgartiradi.
- countWords() matnni const havola orqali oladi va so‘zlar sonini qaytaradi.
- countOccurrences() ikkita const havola parametrini qabul qiladi va iboraning ustma-ust tushmaydigan uchrashuvlarini sanaydi.
- makeReport() matnni va hisoblangan qiymatlarni qabul qilib, tayyor hisobotni string sifatida qaytaradi.
- main() funksiyasi umumiy jarayonni boshqaradi, lekin matnni qayta ishlash algoritmlarining o‘zi alohida funksiyalarda joylashgan.

countOccurrences() da query bo‘shligi tekshiriladi. Bo‘sh ibora uchun nol qaytarish ushbu dasturda tanlangan aniq qoidadir. Keyingi qidiruv oldingi moslikdan keyingi pozitsiyadan boshlanadi, shuning uchun ustma-ust tushmaydigan mosliklar sanaladi.

### 6.7. Parametr va qaytariladigan qiymat bilan bog‘liq xatolar

Satrli funksiyalar yaratishda quyidagi xatolardan ehtiyot bo‘lish kerak.

1. **Katta satrni keraksiz qiymat orqali uzatish.** Funksiya faqat o‘qishi kerak bo‘lsa, const string& odatda samaraliroq.
2. **Asl satr o‘zgarishi kerak bo‘lsa, qiymat orqali uzatish.** Bunday holatda parametr nusxasi o‘zgaradi, chaqiruvchidagi obyekt esa saqlanib qoladi. Non-const havola kerak bo‘lishi mumkin.
3. **O‘zgartirilmasligi kerak bo‘lgan parametrda const ishlatmaslik.** const string& interfeys orqali tasodifiy tahrirlarning oldini oladi.
4. **Funksiya ichidagi mahalliy satrga havola qaytarish.** Mahalliy obyekt funksiya tugagach yo‘q bo‘ladi. Bunday havola yaroqsiz.
5. **Qaytarish turi bilan return qiymati mos kelmasligi.** string qaytaradigan funksiya matn qiymatini qaytarishi kerak; void funksiya qiymat qaytarmaydi.
6. **Funksiya prototipini chaqiruvdan keyin joylashtirish.** Agar to‘liq ta’rif ham chaqiruvdan keyin bo‘lsa, undan oldin prototip e’lon qilinishi zarur.
7. **Parametr va argumentni chalkashtirish.** Parametr funksiya e’lonida, argument esa chaqiruv vaqtida beriladi.
8. **Havola parametriga mavjud bo‘lmagan obyektni uzatish.** Havola amal qilish muddati tugagan obyektga bog‘lanmasligi kerak.
9. **const havolani o‘zgartirishga urinish.** const string& orqali push_back(), clear() yoki assign() kabi o‘zgartiruvchi metodlarni chaqirib bo‘lmaydi.
10. **Non-const havolani vaqtinchalik satrga uzatish.** string& parametriga nomlangan, o‘zgartiriladigan obyekt kerak; vaqtinchalik qiymat bunday havolaga bog‘lanmaydi.
11. **Funksiyaning ichida global o‘zgaruvchilardan ortiqcha foydalanish.** Kerakli qiymatlarni parametr orqali uzatish va natijani qaytarish funksiyani mustaqil hamda qayta ishlatiladigan qiladi.
12. **Bo‘sh satr va bo‘sh qidiruv qiymatini tekshirmaslik.** Algoritmga qarab bu holat noto‘g‘ri indeks, bo‘sh natija yoki cheksiz siklga olib kelishi mumkin.

### Bob bo‘yicha xulosa

Ushbu bobda C++ tilida satrlar bilan ishlovchi funksiyalarni yaratish, parametr uzatish va natija qaytarish usullari o‘rganildi.

Qiymat orqali uzatishda funksiya argumentning alohida nusxasi bilan ishlashi va parametrdagi o‘zgarishlar asl satrga ta’sir qilmasligi ko‘rsatildi. Faqat o‘qish talab qilinadigan holatda const string& dan foydalanish nusxa olish xarajatini kamaytirishi va parametrni o‘zgartirishdan himoya qilishi tushuntirildi. Asl satrni o‘zgartirish zarur bo‘lganda string& ishlatilishi amaliy misolda bajarildi.

Funksiyadan string qiymatini qaytarish, mahalliy obyektga havola qaytarish xavfi va qiymat qaytarishning xavfsizligi yoritildi. Funksiya prototipi, ta’rifi, qaytarish turi va parametrlar o‘rtasidagi bog‘lanish ko‘rib chiqildi.

Yakuniy dasturda matnni tozalash, so‘zlarni sanash, iborani qidirish va hisobot yaratish vazifalari alohida funksiyalarga ajratildi. Bu usul kodni ixcham, tushunarli, sinash va qayta ishlatish uchun qulay holga keltiradi.

Keyingi bobda C uslubidagi satrlar, char massivlari, nol-belgi, C satr funksiyalari hamda string bilan o‘zaro ishlash masalalari o‘rganiladi.

### Nazorat savollari

1. Funksiya nima va dasturda qanday vazifani bajaradi?
2. Qiymat orqali uzatishda parametr qanday hosil bo‘ladi?
3. const string& parametri qanday afzalliklarga ega?
4. string& va const string& o‘rtasidagi farq nimada?
5. Funksiya satrni qaysi qaytarish turi orqali qaytaradi?
6. Nima sababdan mahalliy string obyektiga havola qaytarish xavfli?

### Amaliy topshiriqlar

**1-topshiriq.** string parametrini qiymat orqali qabul qiladigan funksiya yarating. Funksiya satr boshiga va oxiriga maxsus belgilar qo‘shsin. Funksiya chaqirilgandan keyin asl satr o‘zgarmasligini tekshiring.

**2-topshiriq.** const string& parametrini qabul qiladigan lengthOfText() funksiyasini yozing. U satr uzunligini qaytarsin. Bo‘sh satr va oddiy matn bilan sinang.

**3-topshiriq.** string& parametrini qabul qiladigan trimEdges() funksiyasini yozing. U satrning boshidagi va oxiridagi probel, tab hamda yangi qator belgilarini olib tashlasin. Bo‘sh va faqat bo‘shliqlardan iborat satrlarni ham sinang.

**4-topshiriq.** Ikki const string& parametrini qabul qiladigan joinWithSeparator() funksiyasini yarating. Funksiya ikki satrni berilgan ajratkich bilan birlashtirib, natijani string sifatida qaytarsin.

**5-topshiriq.** Matndagi so‘zlar sonini hisoblaydigan countWords() funksiyasini yozing. Bo‘sh joylar ketma-ketligi, satr boshi va oxiridagi bo‘sh joylar hamda bo‘sh satr holatlarini sinang. So‘z tushunchasini bo‘sh joy bilan ajratilgan token sifatida izohlang.

**6-topshiriq.** Kompleks modulli dastur yarating: foydalanuvchidan matn qabul qilinsin; alohida funksiyalar matnni tozalasin, belgilar va so‘zlarni sanasin, qidiruv iborasini izlasin va hisobot satrini qaytarsin. Parametr uzatish usullari vazifaga qarab tanlansin.

**Topshiriqlarni bajarish talabi:** har bir funksiya uchun parametr turi, const xususiyati va qaytarish turini nima sababdan tanlaganingizni izohlang. Qiymat, const havola va non-const havola orqali uzatishning farqini kamida bittadan alohida sinov bilan ko‘rsating. Mahalliy satr obyektiga havola qaytarmang. Har bir dastur to‘liq include direktivalari, kerakli funksiya prototiplari va main() funksiyasiga ega bo‘lsin.

## 7-bob. C uslubidagi satrlar va string bilan ishlash

### Bobning maqsadi

Ushbu bobning maqsadi C tilidan meros bo‘lib qolgan satrlarni C++ dasturlarida tushunish va ular bilan xavfsiz ishlashni o‘rgatishdir. C uslubidagi satrlar char massivlari va ularning oxiridagi nol-belgi orqali ifodalanadi. C++ dasturlarida esa odatda string qulayroq va xavfsizroq vosita hisoblanadi. Amaliy dasturlashda eski C kutubxonalari yoki tizim interfeyslari bilan ishlaganda ikkala ko‘rinishni o‘zaro uzatish zarur bo‘lishi mumkin.

Bob yakunida talaba C satri va oddiy char massivi o‘rtasidagi farqni tushuntira oladi, nol-terminatorning vazifasini izohlaydi, asosiy C satr funksiyalaridan foydalanadi, string obyektini C API bilan bog‘laydi hamda bufer chegarasi va xotira xavfsizligiga rioya qiladigan kod yozadi.

**Asosiy atamalar**

- **C uslubidagi satr (C-string)** — char elementlaridan tashkil topgan va oxirida nol-belgi bilan tugaydigan belgilar ketma-ketligi.
- **Char massivi** — char turidagi elementlar ketma-ketligi saqlanadigan massiv. Har qanday char massivi avtomatik ravishda C satri bo‘lavermaydi.
- **Nol-belgi (null character)** — qiymati nol bo‘lgan, C satrining tugashini bildiradigan '\0' belgisi.
- **Nol-terminator (null terminator)** — C satrining oxirini belgilaydigan nol-belgi.
- **Bufer (buffer)** — ma’lumotlarni vaqtincha saqlash uchun ajratilgan xotira sohasi.
- **Bufer sig‘imi** — buferda saqlash mumkin bo‘lgan elementlar soni.
- **Buferdan oshib yozish (buffer overflow)** — ajratilgan xotira chegarasidan tashqariga yozish holati.
- **C satr funksiyalari** — C satrlari ustida uzunlik, taqqoslash, nusxalash, birlashtirish va qidirish amallarini bajaradigan standart funksiyalar.
- **Ko‘rsatkich (pointer)** — xotiradagi obyekt manzilini saqlovchi qiymat.
- **Interoperability** — turli kutubxona va interfeyslar o‘rtasida ma’lumot almashish imkoniyati.

### 7.1. C uslubidagi satrlar va char massivlari

C tilida alohida string sinfi mavjud emas. Matn odatda char massivida saqlanadi. Bunday satrning oxirida nol-belgi bo‘lishi shart. Shu belgi dasturga satr qayerda tugashini bildiradi.

Masalan:

```cpp
using namespace std;
char name[] = "Ali";
```

Ushbu e’londa massiv quyidagi elementlarni saqlaydi:

| Indeks | Qiymat |
| ------ | ------ |
| 0      | 'A'    |
| 1      | 'l'    |
| 2      | 'i'    |
| 3      | '\0'   |

Ko‘rinadigan belgilar uchta, ammo massiv to‘rtta char elementiga ega. To‘rtinchi element satrning tugashini bildiradi.

C uslubidagi satrni bir nechta shaklda yaratish mumkin:

```cpp
using namespace std;
char first[] = "Salom";
char second[] = {'C', '+', '+', '\0'};
const char* third = "C++17";
```

Bu e’lonlar bir xil emas:

- **first** — oltita elementli o‘zgartiriladigan massiv: beshta ko‘rinadigan belgi va yakuniy '\0'.
- **second** — to‘rtta elementdan iborat massiv; oxirgi element qo‘lda nol-belgi qilib berilgan.
- **third** — satr literaliga ishora qiluvchi ko‘rsatkich. String literalni o‘zgartirish mumkin emas, shu sababli ko‘rsatkich const char* bo‘lishi kerak.

Satr literalini o‘zgartiriladigan char* ko‘rsatkichga bog‘lash to‘g‘ri emas:

```cpp
using namespace std;
const char* message = "Salom";
```

Bu ko‘rinish o‘qish uchun mo‘ljallangan. Quyidagi kabi literal tarkibini o‘zgartirishga urinmang:

```cpp
using namespace std;
// Noto'g'ri: string literalni o'zgartirish mumkin emas.
```

Massiv va ko‘rsatkichni farqlash muhim. char name[] = "Ali" yozuvi belgilar va terminator joylashgan massivni yaratadi. const char* name = "Ali" esa literalning birinchi elementiga ishora qiladigan ko‘rsatkichni yaratadi. sizeof massivning butun hajmini qaytaradi, lekin ko‘rsatkichning sizeof qiymati faqat ko‘rsatkichning o‘lchamidir.

Har qanday char massivi C satri emas. Masalan:

```cpp
using namespace std;
char raw[] = {'C', '+', '+'};
```

Bu massivda nol-terminator yo‘q. Uni strlen(), cout orqali C satri sifatida chiqarish yoki boshqa C-string funksiyasiga uzatish mumkin emas. Chunki bu funksiyalar massiv ichida '\0' ni qidirib, ajratilgan xotira chegarasidan tashqariga o‘tib ketishi mumkin. Bunday foydalanish aniqlanmagan xatti-harakatga olib keladi.

**1-misol. Char massivi va C satri hajmini solishtirish**

**Vazifa:** satr literalidan yaratilgan massiv, qo‘lda tuzilgan C satri va string literalga ishora qiluvchi ko‘rsatkichni taqqoslash.

```cpp
#include <cstring>
#include <iostream>
using namespace std;

int main() {
    char greeting[] = "Salom";
    char language[] = {'C', '+', '+', '\0'};
    const char* standard = "C++17";

    cout << "greeting: " << greeting << '\n';
    cout << "greeting sizeof: " << sizeof(greeting) << '\n';
    cout << "greeting strlen: " << strlen(greeting) << '\n';

    cout << "language: " << language << '\n';
    cout << "language sizeof: " << sizeof(language) << '\n';
    cout << "standard: " << standard << '\n';

    return 0;
}
```

Natija:

```text
greeting: Salom
greeting sizeof: 6
greeting strlen: 5
language: C++
language sizeof: 4
standard: C++17
```

**Tahlil:** greeting massivida beshta ko‘rinadigan belgi va bitta '\0' mavjud. Shu sababli sizeof(greeting) 6, strlen(greeting) esa 5 qiymatini qaytardi. language massivida uchta ko‘rinadigan belgi va bitta terminator bor. standard esa massiv emas, ko‘rsatkich bo‘lgani uchun uning sizeof qiymati ko‘rsatkich o‘lchamiga teng bo‘ladi; bu qiymat platformaga bog‘liq.

### 7.2. Nol-belgi '\0' va satrning xotirada ifodalanishi

C uslubidagi satrni oddiy char massividan ajratib turadigan eng muhim xususiyat — nol-terminatordir. Nol-belgi **'\0'** qiymati nolga teng bo‘lgan char elementidir. C satrini qayta ishlovchi funksiyalar shu belgiga duch kelganda satr tugaganini tushunadi.

Quyidagi belgilarni farqlash lozim:

- **'\0'** — qiymati nol bo‘lgan terminator;
- **'0'** — ekranda 0 ko‘rinishida tasvirlanadigan raqam belgisi;
- **0** — butun son literalining qiymati.

C satrida ko‘rinadigan belgilar terminatordan oldin joylashadi. Masalan, "ABC" satri xotirada quyidagicha ifodalanadi:

```text
'A'  'B'  'C'  '\0'
```

strlen() terminatorgacha bo‘lgan belgilar sonini hisoblaydi. U massivning haqiqiy sig‘imini bilmaydi. Shu sababli massiv terminator bilan tugamagan bo‘lsa, strlen() xavfsiz ishlamaydi.

**sizeof** va **strlen()** farqi:

| Ifoda               | Nimani qaytaradi?                        |
| ------------------- | ---------------------------------------- |
| sizeof(array)       | Massivning baytlardagi umumiy hajmi      |
| strlen(array)       | Birinchi '\0' gacha bo‘lgan baytlar soni |
| std::string::size() | string obyektidagi char elementlari soni |

sizeof massiv e’lon qilingan joyda ishlatilganda butun massiv hajmini ko‘rsatadi. Agar massiv ko‘rsatkich sifatida funksiyaga uzatilsa, parametr odatda ko‘rsatkichga aylangan bo‘ladi va sizeof ko‘rsatkich hajmini qaytaradi. strlen() esa faqat to‘g‘ri nol-terminatorlangan C satri bilan ishlatilishi kerak.

string ichida nol-belgi oddiy element sifatida ham saqlanishi mumkin. Buning uchun satrni aniq uzunlik bilan yaratish kerak:

```cpp
using namespace std;
string text("A\0B", 3);
```

Ushbu satrning size() qiymati 3 ga teng. Ammo text.c_str() C satr sifatida ishlatilganda birinchi ichki '\0' terminator sifatida talqin qilinadi. Natijada C funksiyasi faqat "A" qismini ko‘radi. Demak, string ichidagi elementlar soni bilan C satri sifatida ko‘rinadigan qism uzunligi har doim bir xil bo‘lavermaydi.

**2-misol. Nol-terminator va ichki nol-belgi**

**Vazifa:** char massivida terminatorgacha bo‘lgan uzunlikni aniqlash va string ichida saqlangan ichki nol-belgining ta’sirini ko‘rsatish.

```cpp
#include <cstring>
#include <iostream>
#include <string>
using namespace std;

int main() {
    char bytes[] = {'A', 'B', 'C', '\0', 'D', 'E', '\0'};
    string embedded("A\0B", 3);

    cout << "Massiv elementlari: " << sizeof(bytes) << '\n';
    cout << "C satr uzunligi: " << strlen(bytes) << '\n';

    cout << "string size: " << embedded.size() << '\n';
    cout << "c_str() orqali strlen: "
              << strlen(embedded.c_str()) << '\n';

    cout << "Birinchi bayt: " << embedded[0] << '\n';
    cout << "Uchinchi bayt: " << embedded[2] << '\n';

    return 0;
}
```

Natija:

```text
Massiv elementlari: 7
C satr uzunligi: 3
string size: 3
c_str() orqali strlen: 1
Birinchi bayt: A
Uchinchi bayt: B
```

**Tahlil:** bytes massivida jami yettita element bor, ammo birinchi nol-belgi 3-indeksda uchraydi. Shu sababli strlen() faqat uchta elementni hisoblaydi. embedded satrida uchta element saqlanadi: 'A', '\0' va 'B'. std::string::size() barcha uch elementni hisoblaydi, lekin strlen(embedded.c_str()) birinchi nol-belgida to‘xtab, 1 ni qaytaradi.

Nol-belgi C satrining tugashini bildiradi, lekin string uchun ichki nol-belgi satrni tugatmaydi. Shu farq C va C++ satrlarini o‘zaro uzatishda muhim ahamiyatga ega.

### 7.3. strlen(), strcmp() va boshqa asosiy C funksiyalari

C uslubidagi satrlar bilan ishlash uchun C++ standart kutubxonasidagi **<cstring>** sarlavha fayli qo‘llanadi.

```cpp
#include <cstring>
using namespace std;
```

Quyidagi funksiyalar keng qo‘llanadi:

| Funksiya              | Vazifasi                                                                                 |
| --------------------- | ---------------------------------------------------------------------------------------- |
| strlen(s)             | Nol-terminatorgacha bo‘lgan belgilar sonini qaytaradi                                    |
| strcmp(a, b)          | Ikki C satrni leksikografik taqqoslaydi                                                  |
| strncmp(a, b, n)      | Ko‘pi bilan n ta belgini taqqoslaydi                                                     |
| strcpy(dest, src)     | src satrini terminatori bilan dest ga nusxalaydi                                         |
| strncpy(dest, src, n) | Ko‘pi bilan n ta belgini nusxalaydi, lekin har doim terminator qo‘yishini kafolatlamaydi |
| strcat(dest, src)     | src satrini dest oxiriga qo‘shadi                                                        |
| strncat(dest, src, n) | src dan ko‘pi bilan n ta belgini dest oxiriga qo‘shadi                                   |
| strchr(s, ch)         | Satr ichidan belgining birinchi uchrashuvini qidiradi                                    |
| strstr(s, sub)        | Satr ichidan kichik satrning birinchi uchrashuvini qidiradi                              |

**strlen()**

strlen() satr tugaguncha bo‘lgan belgilar sonini qaytaradi. Nol-terminatorning o‘zi hisobga olinmaydi.

```cpp
using namespace std;
const char* word = "Salom";
size_t length = strlen(word);
```

length qiymati 5 bo‘ladi. Bunda ko‘rsatkich haqiqiy nol-terminatorlangan satrga ishora qilishi shart.

**strcmp() va strncmp()**

strcmp() ikkita C satrni leksikografik tartibda taqqoslaydi. Natijaning aniq -1 yoki 1 bo‘lishi shart emas. Faqat natijaning ishorasi muhim:

- manfiy qiymat — birinchi satr ikkinchisidan oldin;
- nol — satrlar teng;
- musbat qiymat — birinchi satr ikkinchisidan keyin.

Taqqoslash belgilar qiymatlari bo‘yicha bajariladi; odatda katta-kichik harflar farqlanadi.

```cpp
using namespace std;
int result = strcmp("Ali", "Vali");
```

Bu chaqiruv manfiy qiymat qaytaradi, chunki "Ali" leksikografik tartibda "Vali" dan oldin keladi.

strncmp() faqat ko‘rsatilgan miqdorgacha bo‘lgan belgilarni solishtiradi. Masalan, "program" va "progress" satrlarining dastlabki to‘rtta belgisi bir xil: "prog". Shu sababli strncmp("program", "progress", 4) nol qaytaradi.

**strcpy() va strcat()**

strcpy() manba satrni, shu jumladan oxiridagi '\0' belgisini, belgilangan manzilga nusxalaydi. Qabul qiluvchi bufer manba satr va terminator uchun yetarli joyga ega bo‘lishi shart.

strcat() manba satrni qabul qiluvchi satrning oxiriga qo‘shadi. Bunda qabul qiluvchi massiv avvaldan to‘g‘ri terminatorlangan bo‘lishi va unda yangi belgilar hamda yakuniy '\0' uchun yetarli joy qolishi zarur.

strncpy() nomida n chegarasi borligi sababli xavfsiz ko‘rinishi mumkin, ammo u har doim nol-terminator yozadi deb bo‘lmaydi. Agar manba uzunligi n ga teng yoki undan katta bo‘lsa, natijada terminator bo‘lmasligi mumkin. Shuning uchun strncpy() ni avtomatik ravishda xavfsiz strcpy() o‘rnini bosuvchi funksiya deb qabul qilmang.

**strchr() va strstr()**

strchr() bitta belgini, strstr() esa kichik satrni qidiradi. Moslik topilsa, ular topilgan joyga ko‘rsatkich qaytaradi; topilmasa, nullptr qaytaradi.

Qaytarilgan ko‘rsatkichning boshlang‘ich satrga nisbatan indeksini aniqlash uchun ularni bir xil satr massivi ichida ayirish mumkin. Bunda natijani ishlatishdan oldin ko‘rsatkich nullptr emasligini tekshirish zarur.

**3-misol. C satr funksiyalari bilan taqqoslash, qidirish va birlashtirish**

**Vazifa:** strlen(), strcmp(), strncmp(), strchr(), strstr(), strcpy() va strcat() funksiyalarining asosiy ishlashini ko‘rsatish.

```cpp
#include <cstring>
#include <iostream>
using namespace std;

int main() {
    const char* first = "apple";
    const char* second = "apricot";
    const char* phrase = "C++ strings are useful";

    char destination[32] = "C++";
    strcpy(destination + 3, "17");
    strcat(destination, " strings");

    cout << "strlen: " << strlen("Salom") << '\n';
    cout << "strcmp is negative: " << boolalpha
              << (strcmp(first, second) < 0) << '\n';
    cout << "strncmp first 4 equal: "
              << (strncmp("program", "progress", 4) == 0)
              << '\n';

    const char* foundChar = strchr(phrase, 's');
    const char* foundText = strstr(phrase, "strings");

    cout << "First 's' index: " << (foundChar - phrase) << '\n';
    cout << "'strings' index: " << (foundText - phrase) << '\n';
    cout << "Combined: " << destination << '\n';

    return 0;
}
```

Natija:

```text
strlen: 5
strcmp is negative: true
strncmp first 4 equal: true
First 's' index: 4
'strings' index: 4
Combined: C++17 strings
```

**Tahlil:** strlen() "Salom" satrida beshta belgi borligini aniqladi. strcmp() ning natijasi manfiy bo‘lgani uchun taqqoslash true berdi. strncmp() esa dastlabki to‘rtta belgining tengligini aniqladi. strchr() va strstr() qidirilgan belgining hamda kichik satrning birinchi uchrashuv manzilini qaytardi. destination massivida yetarli joy ajratilgani uchun strcpy() va strcat() amallari xavfsiz bajarildi.

### 7.4. c_str() va data() yordamida satrlarni o‘zaro uzatish

C++ dasturlarida string dan foydalanish qulay, biroq ayrim eski kutubxonalar yoki C interfeyslari C satri — const char* yoki char* — qabul qilishi mumkin. string bu holat uchun c_str() va data() metodlarini taqdim etadi.

**c_str()**

c_str() string tarkibini nol-terminatorlangan C satri ko‘rinishida ifodalovchi const char* ko‘rsatkichni qaytaradi.

```cpp
using namespace std;
string text = "C++ dasturlash";
const char* cText = text.c_str();
```

cText orqali matnni o‘qish yoki const char* qabul qiladigan C funksiyasiga uzatish mumkin. c_str() qaytargan ma’lumotni o‘zgartirish mumkin emas.

**data()**

C++17 da data() metodining ikki shakli mavjud:

- const string obyektida data() — const char* qaytaradi;
- o‘zgartiriladigan string obyektida data() — char* qaytaradi.

C++17 da data() qaytargan ketma-ketlik nol-terminator bilan tugaydi. O‘zgartiriladigan data() ko‘rsatkichidan satrning mavjud elementlarini, ya’ni indekslari 0 dan size()-1 gacha bo‘lgan belgilarni o‘zgartirish uchun foydalanish mumkin.

```cpp
using namespace std;
string text = "Salom";
char* writable = text.data();

writable[0] = 's';
```

Natijada text qiymati "salom" bo‘ladi.

**Muhim chegaralar:**

1. data()[size()] dagi nol-terminatorni o‘zgartirmang.
2. size() dan keyingi elementlarga yozmang.
3. data() orqali yangi belgilar yozib, string uzunligini o‘zboshimchalik bilan oshirib bo‘lmaydi. Uzunlikni o‘zgartirish kerak bo‘lsa, resize() yoki boshqa string metodidan foydalaning.
4. Satrning xotira joylashuvi o‘zgarishi mumkin bo‘lgan amaldan keyin avval olingan ko‘rsatkichni ishlatmang. Xavfsiz yondashuv — kerak bo‘lganda c_str() yoki data() ni qayta chaqirish.
5. Ichki nol-belgisi bor string C satri sifatida uzatilsa, C funksiyasi birinchi '\0' da to‘xtaydi.

**C funksiyasiga uzatish**

const char* qabul qiladigan C funksiyasiga string obyektini quyidagicha uzatish mumkin:

```cpp
using namespace std;
string message = "Salom";
puts(message.c_str());
```

Bu misolda puts() C satrini ekranga chiqaradi va yangi qator qo‘shadi. c_str() qaytargan ko‘rsatkichni o‘qish uchun ishlatish mumkin.

Agar tashqi C funksiyasi char* qabul qilib, buferga yozsa, c_str() mos kelmaydi, chunki u const char* qaytaradi. C++17 dagi non-const data() ayrim holatlarda mavjud belgilarni o‘zgartirishga imkon beradi, ammo tashqi funksiya bufer uzunligini bilishi va string chegaralaridan chiqmasligi shart. Tashqi funksiya satr uzunligini o‘zgartirishi yoki yangi terminatorni boshqa joyga yozishi kerak bo‘lsa, unga aniq sig‘imi belgilangan alohida yoziladigan bufer berish ma’qul.

**4-misol. string ni C satri sifatida uzatish va data() orqali belgi o‘zgartirish**

**Vazifa:** string obyektini const char* qabul qiladigan funksiyaga uzatish, C satr funksiyasida uzunligini aniqlash va C++17 dagi data() orqali mavjud birinchi belgini o‘zgartirish.

```cpp
#include <cstddef>
#include <cstring>
#include <iostream>
#include <string>
using namespace std;

void printCText(const char* text) {
    cout << "C API olgan matn: " << text << '\n';
}

void lowercaseFirstAscii(char* data, size_t length) {
    if (length > 0 && data[0] >= 'A' && data[0] <= 'Z') {
        data[0] = static_cast<char>(data[0] - 'A' + 'a');
    }
}

int main() {
    string text = "C++ dasturlash";

    const char* readOnly = text.c_str();
    printCText(readOnly);

    cout << "C satr uzunligi: "
              << strlen(text.data()) << '\n';

    lowercaseFirstAscii(text.data(), text.size());
    cout << "data() dan keyin: " << text << '\n';

    return 0;
}
```

Natija:

```text
C API olgan matn: C++ dasturlash
C satr uzunligi: 14
data() dan keyin: c++ dasturlash
```

**Tahlil:** c_str() const char* ko‘rsatkichini qaytardi va printCText() funksiyasi matnni o‘qidi. data() esa C++17 da o‘zgartiriladigan char* qaytardi. lowercaseFirstAscii() faqat mavjud birinchi elementni o‘zgartirdi; bufer chegarasidan chiqilmadi va terminatorga tegilmadi. Natijada asl string obyektining birinchi belgisi kichik harfga aylandi.

### 7.5. Xotira xavfsizligi, bufer chegarasi va keng tarqalgan xatolar

C uslubidagi satrlar bilan ishlashda dasturchi xotira hajmi, terminator joyi va ko‘rsatkich amal qilish muddatini nazorat qilishi kerak. string ko‘plab xotira boshqaruvi tafsilotlarini yashiradi, lekin C satr funksiyalari bilan almashganda bu mas’uliyatning bir qismi yana dasturchiga qaytadi.

**Bufer uchun yetarli joy ajratish**

Agar satrda n ta ko‘rinadigan belgi bo‘lsa, C satrini saqlash uchun kamida n + 1 ta char elementi talab qilinadi. Qo‘shimcha bitta element '\0' uchun kerak.

Masalan, "Salom" beshta ko‘rinadigan belgidan iborat. Uni saqlash uchun kamida oltita char elementi kerak:

```cpp
using namespace std;
char word[6] = "Salom";
```

Quyidagi e’lon noto‘g‘ri, chunki terminator uchun joy yetarli emas:

```cpp
using namespace std;
// XATO: beshta belgi va terminator uchun 6 ta element kerak.
// char word[5] = "Salom";
```

**strcpy() va strcat() dan ehtiyotkor foydalanish**

strcpy() va strcat() qabul qiluvchi massiv sig‘imini tekshirmaydi. Dasturchi yetarli joy borligini oldindan ta’minlashi kerak. Aks holda bufer chegarasidan tashqariga yozish, xotira buzilishi yoki xavfsizlik zaifligi yuzaga kelishi mumkin.

strncpy() ham barcha vaziyatlarda xavfsiz yechim emas: u manba satr uzunligi belgilangan n ga teng yoki undan katta bo‘lganda terminator qo‘ymasligi mumkin. Har bir nusxalash yoki birlashtirish amali uchun bufer sig‘imini alohida tekshirish lozim.

**snprintf() yordamida chegaralangan formatlash**

Formatlangan matnni char massiviga yozishda snprintf() ajratilgan sig‘imni argument sifatida qabul qiladi. U yozilishi kerak bo‘lgan belgilar sonini, yakuniy nol-terminatordan tashqari, qaytaradi.

Agar qaytarilgan qiymat manfiy bo‘lsa, formatlashda xato yuz bergan. Agar qaytarilgan qiymat bufer sig‘imiga teng yoki undan katta bo‘lsa, natija qisqartirilgan bo‘ladi. Bufer sig‘imi noldan katta bo‘lsa, snprintf() natijani terminator bilan tugatadi.

**Kiritish paytida chegarani nazorat qilish**

C uslubidagi char buferga foydalanuvchi kiritgan matnni bevosita o‘qish xavfli bo‘lishi mumkin. Masalan, cheklanmagan formatda scanf() yoki eskirgan gets() funksiyasidan foydalanish buferdan oshib yozishga olib kelishi mumkin. gets() zamonaviy standart C kutubxonasida olib tashlangan va undan foydalanmaslik kerak.

C++ dasturida foydalanuvchi matnini qabul qilish uchun odatda string va getline() dan foydalanish qulayroq:

```cpp
using namespace std;
string input;
getline(cin, input);
```

Bunday yondashuv matn uzunligini qo‘lda boshqarish zaruratini kamaytiradi. Agar tashqi C interfeysi qat’iy o‘lchamdagi bufer talab qilsa, kiritilgan satr uzunligini bufer sig‘imi bilan solishtirish va terminator uchun ham joy qoldirish zarur.

**5-misol. Bufer sig‘imini tekshirib nusxalash va snprintf() ishlatish**

**Vazifa:** manba satrni qabul qiluvchi massivga faqat yetarli joy bo‘lsa nusxalash va formatlangan identifikatorni snprintf() yordamida bufer chegarasini buzmasdan hosil qilish.

```cpp
#include <cstddef>
#include <cstdio>
#include <cstring>
#include <iostream>
using namespace std;

int main() {
    const char* source = "C++17";
    char buffer[8]{};
    const size_t needed = strlen(source) + 1;

    if (needed <= sizeof(buffer)) {
        strcpy(buffer, source);
        cout << "Nusxa: " << buffer << '\n';
    } else {
        cout << "Xato: bufer kichik.\n";
    }

    char label[16]{};
    const int written =
        snprintf(label, sizeof(label), "ID-%d", 42);

    if (written >= 0 &&
        static_cast<size_t>(written) < sizeof(label)) {
        cout << "Formatlangan satr: " << label << '\n';
    } else {
        cout << "Formatlash muvaffaqiyatsiz yoki natija qisqardi.\n";
    }

    return 0;
}
```

Natija:

```text
Nusxa: C++17
Formatlangan satr: ID-42
```

**Tahlil:** source satrining uzunligiga terminator uchun bitta element qo‘shildi. Natija buffer massivining sig‘imidan kichik yoki teng bo‘lgani uchun strcpy() xavfsiz chaqirildi. snprintf() esa label massivining sig‘imini biladi va natijani shu chegarada yozadi. Qaytarilgan written qiymati sig‘im bilan taqqoslanib, qisqarish ehtimoli tekshirildi.

**Diqqat: keng tarqalgan xatolar**

1. **Har qanday char massivini C satri deb hisoblash.** C satri bo‘lishi uchun massivda yaroqli nol-terminator bo‘lishi shart.
2. **Nol-terminator uchun joy ajratmaslik.** n ta ko‘rinadigan belgi uchun kamida n + 1 ta char elementi kerak.
3. **'\0' va '0' ni chalkashtirish.** Birinchisi nol qiymatli terminator, ikkinchisi raqam belgisi.
4. **strlen() ni terminatorsiz massivga qo‘llash.** Funksiya xotirada '\0' qidirib chegaradan chiqib ketishi mumkin.
5. **sizeof va strlen() ni bir xil deb hisoblash.** sizeof massiv hajmini, strlen() esa terminatorgacha bo‘lgan belgilar sonini qaytaradi.
6. **Ko‘rsatkich o‘lchamini satr uzunligi deb qabul qilish.** Ko‘rsatkich uchun sizeof ishlatilsa, satr belgilar soni emas, ko‘rsatkichning o‘lchami olinadi.
7. **String literalni o‘zgartirishga urinish.** Literalga const char* orqali murojaat qiling va uning xotirasini o‘zgartirmang.
8. **strcmp() faqat -1, 0 yoki 1 qaytaradi deb o‘ylash.** Faqat manfiy, nol yoki musbat natijaning ma’nosi kafolatlangan.
9. **strcpy() uchun qabul qiluvchi buferni tekshirmaslik.** Manba va '\0' uchun yetarli joy bo‘lishi shart.
10. **strcat() dan oldin dest satrini terminatorlamaslik yoki sig‘imini tekshirmaslik.** Birlashtirishdan oldin qabul qiluvchi satr yaroqli C satri bo‘lishi va yetarli bo‘sh joyga ega bo‘lishi kerak.
11. **strncpy() doimo terminator qo‘yadi deb taxmin qilish.** Manba yetarlicha uzun bo‘lsa, terminator yozilmasligi mumkin.
12. **c_str() qaytargan ko‘rsatkich orqali matnni o‘zgartirish.** c_str() const char* qaytaradi; u o‘qish uchun mo‘ljallangan.
13. **data() orqali size() dan keyinga yozish.** Mavjud elementlar chegarasidan tashqariga chiqish mumkin emas. Uzunlikni o‘zgartirish uchun string metodlaridan foydalaning.
14. **Ko‘rsatkichni satr o‘zgargandan keyin ham ishlatish.** Satrning ichki xotirasi qayta joylashtirilishi mumkin; zarur bo‘lsa ko‘rsatkichni qayta oling.
15. **string ichidagi ichki nol-belgini C satrida ko‘rinadigan deb hisoblash.** C funksiyasi birinchi '\0' da to‘xtaydi.
16. **char buferga foydalanuvchi kiritishini cheklamaslik.** Bufer o‘lchamini hisobga oling yoki C++ da string va getline() dan foydalaning.
17. **UTF-8 belgilarini bitta char deb qabul qilish.** char va C satr funksiyalari baytlar bilan ishlaydi; ko‘p baytli UTF-8 belgilarini alohida Unicode belgisi sifatida tahlil qilmaydi.

### 7.6. Zamonaviy C++: string_view haqida qisqacha

C++17 standartida satrni nusxalamasdan faqat ko‘rish uchun `std::string_view` turi kiritilgan. U matnga egalik qilmaydi: faqat belgilar ketma-ketligining boshlanish manzili va uzunligini saqlaydi. Shu sababli satrni faqat o‘qiydigan funksiyalarga parametr sifatida uzatishda qulay: `string`, satr literali yoki C satrini bir xil parametr orqali qabul qilish mumkin.

**6-misol. string_view parametri bilan satrni o‘qish**

```cpp
#include <iostream>
#include <string>
#include <string_view>
using namespace std;

void printInfo(string_view text) {
    cout << "Matn: " << text << '\n';
    cout << "Uzunligi: " << text.size() << '\n';
}

int main() {
    string subject = "Dasturlash asoslari";
    printInfo(subject);
    printInfo("C++ satrlari");
    return 0;
}
```

Natija:

```text
Matn: Dasturlash asoslari
Uzunligi: 19
Matn: C++ satrlari
Uzunligi: 12
```

**Diqqat:** `string_view` manba satrga egalik qilmaydi. Manba satr o‘chirilsa yoki o‘zgartirilsa, view yaroqsiz xotiraga qarab qoladi (dangling view). Shuning uchun funksiyadan mahalliy `string` obyektiga qaragan `string_view` qaytarmang va view ni manba obyektdan uzoqroq saqlamang.

Amaliy qoida oddiy: satrni faqat o‘qish kerak bo‘lsa `const string&` yoki `string_view`, matnni saqlash yoki o‘zgartirish kerak bo‘lsa `string` ishlatiladi.

### Bob bo‘yicha xulosa

Ushbu bobda C uslubidagi satrlar char massivida saqlanishi va ularning oxirida '\0' nol-terminator bo‘lishi shartligi o‘rganildi. Char massivi har doim C satri bo‘lavermasligi, satr literaliga ishora qiluvchi ko‘rsatkich esa o‘zgartirilmasligi kerakligi misollar bilan ko‘rsatildi.

Nol-belgi C satrining tugashini bildirishi, strlen() terminatorgacha bo‘lgan belgilar sonini hisoblashi va sizeof() massiv hajmini aniqlashi tushuntirildi. string ichida nol-belgi oddiy element sifatida saqlanishi mumkinligi hamda C satr funksiyasi birinchi nol-belgida to‘xtashi amalda tekshirildi.

<cstring> kutubxonasidagi strlen(), strcmp(), strncmp(), strcpy(), strcat(), strchr() va strstr() funksiyalarining vazifalari yoritildi. strcpy() va strcat() uchun bufer sig‘imini dasturchi nazorat qilishi, strncpy() esa har doim terminator qo‘yishini kafolatlamasligi ta’kidlandi.

string obyektini C interfeysiga uzatishda c_str() va data() dan foydalanish, C++17 dagi o‘zgartiriladigan data() ko‘rsatkichi bilan mavjud belgilarni tahrirlash va ko‘rsatkichning amal qilish muddatiga e’tibor berish o‘rganildi.

Yakunida buferdan oshib yozish, terminator yetishmasligi, noto‘g‘ri nusxalash va noto‘g‘ri ko‘rsatkich ishlatish kabi xavflar ko‘rib chiqildi. Amaliy qoida shuki: C++ dasturida odatiy matn bilan ishlash uchun string ni tanlang; C satri talab qilinadigan interfeys bilan almashganda esa terminator, sig‘im va ko‘rsatkich chegaralarini qat’iy nazorat qiling.

Keyingi bobda satr va sonli qiymatlar o‘rtasida konvertatsiya bajarish, to_string(), stoi() hamda stringstream o‘rganiladi.

### Nazorat savollari

1. C uslubidagi satr qanday ma’lumotlar ketma-ketligi hisoblanadi?
2. "Ali" satri uchun char massivida nechta element kerak bo‘ladi va nima uchun?
3. '\0' va '0' belgilarining farqi nimada?
4. strlen() nimani hisoblaydi va terminatorni hisobga oladimi?
5. strcmp() natijasining manfiy, nol va musbat bo‘lishi nimani anglatadi?
6. c_str() qanday ko‘rsatkich qaytaradi va undan qanday foydalanish mumkin?

### Amaliy topshiriqlar

**1-topshiriq.** "Dasturlash" qiymatiga ega char massivini yarating. Massiv elementlari sonini sizeof() va belgilar sonini strlen() bilan aniqlang. Natijalar farqini izohlang.

**2-topshiriq.** C satrini char massivi elementlarini alohida ko‘rsatib yarating. Oxirida '\0' bo‘lsin. Uni ekranga chiqaring va strlen() yordamida uzunligini aniqlang.

**3-topshiriq.** Foydalanuvchi kiritgan ikkita C satrni strcmp() yordamida taqqoslang. Natijaning ishorasiga qarab satrlar teng, birinchi satr oldin yoki keyin kelishini chiqaring. Katta-kichik harflar farqini sinang.

**4-topshiriq.** Qabul qiluvchi massiv sig‘imini oldindan belgilab, strcpy() va strcat() yordamida ikki qisqa satrni birlashtiring. Har bir amaldan oldin kerakli sig‘imni hisoblang.

**5-topshiriq.** string obyektini c_str() orqali const char* qabul qiladigan funksiyaga uzating. Funksiya matnni o‘qisin va strlen() yordamida C satr uzunligini chiqarsin.

**6-topshiriq.** Manba satrni qabul qiluvchi char massivga nusxalash dasturini yarating. Nusxa olishdan oldin strlen(source) + 1 qiymatini sizeof(destination) bilan solishtiring. Bufer kichik bo‘lsa, nusxalashni bajarmang.

**Topshiriqlarni bajarish talabi:** C satr funksiyalariga uzatiladigan har bir massiv nol-terminatorlangan bo‘lsin. strcpy() va strcat() dan oldin qabul qiluvchi bufer sig‘imini tekshiring. strncpy() ni avtomatik xavfsiz vosita deb hisoblamang. c_str() orqali olingan ko‘rsatkichni o‘zgartirmang. C++17 data() orqali faqat mavjud satr elementlarini o‘zgartiring va satrni o‘zgartiradigan amallardan keyin eski ko‘rsatkichni ishlatmaslik qoidasiga rioya qiling.

## 8-bob. Satrlar va sonli qiymatlar bilan ishlash

### Bobning maqsadi

Ushbu bobning maqsadi matn ko‘rinishida saqlangan sonlarni C++ sonli ma’lumot turlariga o‘tkazish va sonli qiymatlarni satr ko‘rinishiga aylantirish usullarini o‘rgatishdir. Dasturlarda foydalanuvchi ma’lumotlari, fayl yozuvlari, konfiguratsiyalar va tarmoq xabarlari ko‘pincha matn ko‘rinishida keladi. Ular ustida hisoblash bajarish uchun sonli turga aylantirish, hisob natijasini chiqarish yoki saqlash uchun esa satrga aylantirish talab qilinadi.

Bob yakunida talaba to_string() orqali sonni satrga aylantiradi, stoi() va unga o‘xshash funksiyalar orqali butun va haqiqiy sonlarni o‘qiydi, istisno holatlarini boshqaradi, stringstream yordamida matnni qismlarga ajratadi hamda kiritilgan matn to‘liq son ekanini tekshiradi.

**Asosiy atamalar**

- **Konvertatsiya (conversion)** — qiymatni bir ma’lumot turidan boshqasiga o‘tkazish.
- **Sonli satr (numeric string)** — sonni matn ko‘rinishida ifodalovchi belgilar ketma-ketligi, masalan "125", "-7.5" yoki "3.14".
- **Formatlash (formatting)** — sonni kerakli yozilish shaklida satr yoki oqimga chiqarish.
- **Qisman tahlil (partial parsing)** — matn boshidagi sonli qismni o‘qish, undan keyingi belgilarni esa qoldirish.
- **Istisno (exception)** — dastur bajarilishida xato yoki noodatiy holat haqida xabar berish mexanizmi.
- **invalid_argument** — berilgan matndan sonli qiymatni umuman ajratib bo‘lmaganda yuzaga keladigan istisno.
- **out_of_range** — matndagi qiymat maqsadli sonli tur diapazonidan tashqarida bo‘lganda yuzaga keladigan istisno.
- **String stream** — satrni oqim sifatida ko‘rib, undan qiymatlarni o‘qish yoki unga qiymat yozish mexanizmi.
- **Locale** — sonlarni yozish va o‘qishdagi ayrim format qoidalarini belgilovchi hududiy sozlama.

### 8.1. Satr va sonli ma’lumot turlari o‘rtasidagi konvertatsiya

C++ dasturida sonli qiymat va uning matnli ko‘rinishi ikki xil ma’lumotdir.

```cpp
using namespace std;
int age = 21;
string ageText = "21";
```

Birinchi o‘zgaruvchi arifmetik amallarda ishlatiladigan butun sonni saqlaydi. Ikkinchisi esa uchta emas, aynan ikkita raqam belgisidan tashkil topgan satrni saqlaydi. Satr ustida bevosita sonli qo‘shish yoki ko‘paytirish bajarilmaydi; avval tegishli sonli turga aylantirish kerak.

Konvertatsiyaning ikki asosiy yo‘nalishi bor:

| Yo‘nalish  | Asosiy vositalar             | Misol       |
| ---------- | ---------------------------- | ----------- |
| Son → satr | to_string(), stringstream    | 125 → "125" |
| Satr → son | stoi(), stod(), stringstream | "125" → 125 |

Usul tanlash vazifaga bog‘liq:

- oddiy sonni satrga aylantirish uchun to_string() qulay;
- satr boshidagi sonli qismni o‘qish uchun stoi(), stod() kabi funksiyalar ishlatilishi mumkin;
- bir nechta maydon yoki turli sonli qiymatlarni oqimdan ajratish uchun stringstream qulay;

Konvertatsiyada sonning diapazoni ham hisobga olinadi. Masalan, int turiga sig‘maydigan sonni stoi() bilan o‘qish out_of_range istisnosini keltirib chiqaradi. Katta butun son uchun stoll() yoki mos boshqa tur ishlatilishi mumkin. Haqiqiy son uchun float, double yoki long double maqsadga mos tanlanadi.

Shuni ham farqlang: "12.5" satrini int turiga aylantirish kasr qismini qandaydir avtomatik tarzda saqlaydi degani emas. Butun sonni o‘qiydigan funksiya va haqiqiy sonni o‘qiydigan funksiya turlicha grammatikaga hamda natija turiga ega.

### 8.2. to_string() funksiyasi

to_string() sonli qiymatni string ga aylantiradi. U butun sonlar va haqiqiy sonlar uchun ortiqcha formatlash kodini yozmasdan matn yaratish imkonini beradi.

Asosiy shakllari:

```cpp
using namespace std;
to_string(value);
```

Funksiya quyidagi sonli turlar bilan ishlaydi: int, long, long long, unsigned int, unsigned long, unsigned long long, float, double va long double.

Misollar:

```cpp
using namespace std;
string a = to_string(125);
string b = to_string(-42);
string c = to_string(3.5);
```

Bu yerda a "125", b "-42" qiymatli satr bo‘ladi. C++17 muhitida haqiqiy sonlar uchun to_string() odatda olti kasr xonasigacha formatlangan matn hosil qiladi. Shu sababli pul summasi yoki foydalanuvchiga ko‘rsatiladigan aniq format uchun u har doim ham eng yaxshi tanlov emas.

Masalan, 3.5 qiymatini to_string() orqali aylantirish natijasi odatiy C++17 implementatsiyalarida "3.500000" ko‘rinishida bo‘ladi. Faqat ikki kasr xona kerak bo‘lsa, ostringstream yoki cout bilan fixed va setprecision() dan foydalanish mumkin.

**1-misol. Sonlardan matnli hisob-kitob xabari yaratish**

**Vazifa:** buyurtma miqdori va mahsulot narxini satrga aylantirib, umumiy xabar tuzish. Narxning ikki xonali ko‘rinishini oqim formatlash orqali alohida chiqarish.

```cpp
#include <iomanip>
#include <iostream>
#include <string>
using namespace std;

int main() {
    const int quantity = 3;
    const double unitPrice = 12500.5;

    const string quantityText = to_string(quantity);
    const string priceText = to_string(unitPrice);
    const string receipt = "Miqdor: " + quantityText +
                                ", narx: " + priceText;

    cout << receipt << '\n';

    cout << "Ikki xonali narx: " << fixed
              << setprecision(2) << unitPrice << '\n';
    return 0;
}
```

Natija:

```text
Miqdor: 3, narx: 12500.500000
Ikki xonali narx: 12500.50
```

**Tahlil:** to_string() miqdorni va narxni alohida satrlarga aylantirdi. Keyin operator + yordamida yagona xabar tuzildi. to_string() haqiqiy son uchun olti kasr xonasini hosil qilgani sababli narxning ikkinchi ko‘rinishi iomanip vositalari bilan formatlandi. fixed va setprecision(2) faqat oqimga chiqarish shaklini belgilaydi; sonning o‘z qiymatini o‘zgartirmaydi.

### 8.3. stoi(), stod() va boshqa konvertatsiya funksiyalari

Butun sonni satrdan o‘qish uchun C++ standart kutubxonasi bir nechta konvertatsiya funksiyalarini taqdim etadi:

| Funksiya | Qaytarish turi     | Vazifasi                                           |
| -------- | ------------------ | -------------------------------------------------- |
| stoi()   | int                | Satr boshidan int qiymatni ajratadi                |
| stol()   | long               | Satr boshidan long qiymatni ajratadi               |
| stoll()  | long long          | Satr boshidan long long qiymatni ajratadi          |
| stoul()  | unsigned long      | Satr boshidan unsigned long qiymatni ajratadi      |
| stoull() | unsigned long long | Satr boshidan unsigned long long qiymatni ajratadi |

Asosiy sintaksis:

```cpp
using namespace std;
stoi(text);
stoi(text, &position);
stoi(text, &position, base);
```

Argumentlarning vazifasi:

- text — sonli qiymat yozilgan satr;
- position — ixtiyoriy size_t ko‘rsatkich; konvertatsiyada nechta belgi ishlatilganini qaytaradi;
- base — sanoq tizimi asosi, odatda 10; 2 dan 36 gacha bo‘lgan qiymatlardan foydalanish mumkin. 0 berilsa, prefiksga qarab sanoq tizimi aniqlanadi.

stoi() odatda satr boshidagi bo‘sh joylarni o‘tkazib yuboradi, ixtiyoriy ishora belgisi va undan keyingi sonli belgilarni o‘qiydi. Birinchi mos kelmaydigan belgida konvertatsiya to‘xtaydi.

Masalan:

```cpp
using namespace std;
size_t used = 0;
int value = stoi("  -245xyz", &used);
```

value qiymati -245 bo‘ladi. used qiymati 6 bo‘ladi: dastlabki ikkita probel, minus belgisi va uchta raqam konvertatsiyada qatnashgan. "xyz" qismi o‘qilmagan holda qoladi.

**Muhim:** stoi() satrning hammasi son bo‘lishini talab qilmaydi. Agar satr "123abc" bo‘lsa, stoi() 123 qiymatini qaytarishi mumkin. Butun matnni tekshirish uchun position orqali o‘qilgan belgilar sonini tekshirish zarur.

Sanoq tizimi misoli:

```cpp
using namespace std;
int decimal = stoi("42", nullptr, 10);
int hexadecimal = stoi("FF", nullptr, 16);
int binary = stoi("1010", nullptr, 2);
```

Natijalar mos ravishda 42, 255 va 10 bo‘ladi.

**2-misol. Butun sonni o‘qish va qisman konvertatsiyani aniqlash**

**Vazifa:** satr boshidagi manfiy butun sonni o‘qish, ishlatilgan belgilar sonini aniqlash, qolgan qismini chiqarish va o‘n oltilik matnni o‘nlik qiymatga aylantirish.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    const string decimalText = "  -245xyz";
    size_t used = 0;

    try {
        const int value = stoi(decimalText, &used);
        cout << "Qiymat: " << value << '\n';
        cout << "Ishlatilgan belgilar: " << used << '\n';
        cout << "Qolgan qism: " << decimalText.substr(used) << '\n';
    } catch (const invalid_argument&) {
        cout << "Xato: son topilmadi.\n";
    } catch (const out_of_range&) {
        cout << "Xato: int diapazonidan tashqarida.\n";
    }

    const string hexText = "FF";
    const int hexValue = stoi(hexText, nullptr, 16);
    cout << "16 lik FF qiymati: " << hexValue << '\n';

    return 0;
}
```

Natija:

```text
Qiymat: -245
Ishlatilgan belgilar: 6
Qolgan qism: xyz
16 lik FF qiymati: 255
```

**Tahlil:** stoi() ikki boshlang‘ich probelni, minus belgisini va uchta raqamni o‘qidi. Natijada used 6 ga teng bo‘ldi. substr(used) orqali o‘qilmay qolgan "xyz" qismi ajratildi. Ikkinchi konvertatsiyada base 16 qilib berilgani sababli "FF" o‘n oltilik sanoq tizimidan o‘nlik 255 qiymatiga aylantirildi.

**stof(), stod() va stold() funksiyalari**

Haqiqiy sonlarni satrdan o‘qish uchun quyidagi funksiyalar ishlatiladi:

| Funksiya | Qaytarish turi |
| -------- | -------------- |
| stof()   | float          |
| stod()   | double         |
| stold()  | long double    |

Asosiy sintaksis stoi() ga o‘xshash:

```cpp
using namespace std;
stof(text);
stod(text, &position);
stold(text, &position);
```

Ular satr boshidan haqiqiy sonni ajratadi. Kasr nuqtasi, ishora, eksponent ko‘rinishidagi yozuvlar va standart kutubxona qo‘llaydigan ayrim maxsus qiymatlar qabul qilinishi mumkin.

Misollar:

```cpp
using namespace std;
double price = stod("125.75");
float temperature = stof("-3.5");
long double distance = stold("1.25e3");
```

Bu funksiyalarda ham position yordamida nechta belgi ishlatilganini bilish mumkin. Masalan, "19.75kg" satrida stod() 19.75 qiymatini o‘qib, "kg" qismini qoldiradi.

Haqiqiy sonning matnli yozuvi va sonning ichki ifodasi bir xil narsa emas. Masalan, 0.1 kabi o‘nlik kasr qiymatlari ikkilik floating-point formatida ko‘pincha aniq ifodalanmaydi. Shu sababli hisoblash natijalarini matn bilan solishtirish yoki aniq pul hisoblarida floating-point aniqligi cheklovlarini hisobga olish kerak.

### 8.4. Noto‘g‘ri kiritilgan qiymatlar va istisno holatlari

stoi(), stol(), stoll(), stof(), stod() va stold() noto‘g‘ri yoki diapazondan tashqari qiymatlarda istisno tashlashi mumkin.

Asosiy ikkita istisno:

- **invalid_argument** — satrdan konvertatsiya qilinadigan sonli boshlang‘ich qism topilmagan.
- **out_of_range** — topilgan qiymat so‘ralgan qaytarish turining diapazoniga sig‘magan.

Masalan:

```cpp
using namespace std;
stoi("hello");   // invalid_argument
stoi("999999999999999999999999"); // int diapazonidan katta bo'lishi mumkin
```

Istisnolarni try/catch bloklari bilan boshqarish mumkin:

```cpp
using namespace std;
try {
    int number = stoi(input);
    cout << number << '\n';
} catch (const invalid_argument&) {
    cout << "Matnda son yo'q.\n";
} catch (const out_of_range&) {
    cout << "Qiymat diapazondan tashqarida.\n";
}
```

Faqat istisno ushlash ham yetarli bo‘lmasligi mumkin. Chunki "12abc" kabi matnda stoi() 12 ni muvaffaqiyatli ajratadi. Agar maydon to‘liq son bo‘lishi kerak bo‘lsa, position parametrini tekshiring va o‘qilmagan qismda faqat ruxsat etilgan bo‘sh joylar qolganiga ishonch hosil qiling.

**3-misol. Haqiqiy sonlarni konvertatsiya qilish va xatolarni ushlash**

**Vazifa:** haqiqiy sonning matnli prefiksini double turiga aylantirish, ortiqcha qo‘shimchani aniqlash, son topilmagan va diapazondan tashqari holatlarni boshqarish.

```cpp
#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

int main() {
    const string validText = "19.75kg";
    const string invalidText = "kg19";
    const string largeText = "1e9999";

    try {
        size_t used = 0;
        const double value = stod(validText, &used);
        cout << "Qiymat: " << value << '\n';
        cout << "Qolgan qism: " << validText.substr(used) << '\n';
    } catch (const exception& error) {
        cout << "Konvertatsiya xatosi: " << error.what() << '\n';
    }

    try {
        (void)stod(invalidText);
    } catch (const invalid_argument&) {
        cout << "kg19: sonli prefiks topilmadi.\n";
    }

    try {
        (void)stod(largeText);
    } catch (const out_of_range&) {
        cout << "1e9999: double diapazonidan tashqarida.\n";
    }

    return 0;
}
```

Natija:

```text
Qiymat: 19.75
Qolgan qism: kg
kg19: sonli prefiks topilmadi.
1e9999: double diapazonidan tashqarida.
```

**Tahlil:** stod() "19.75kg" satridan 19.75 qiymatini ajratdi, qolgan "kg" matni esa used indeksidan keyin qoldi. "kg19" boshida son bo‘lmagani uchun invalid_argument, "1e9999" esa double diapazonidan tashqarida bo‘lgani uchun out_of_range istisnosini keltirib chiqardi. Har ikki holat alohida catch blokida boshqarildi.

### 8.5. stringstream yordamida ma’lumot ajratish

stringstream satrni oqim sifatida ko‘rish imkonini beradi. Oqimdan operator >> orqali son, so‘z va boshqa formatlangan qiymatlarni o‘qish yoki operator << orqali satrga qiymat yozish mumkin.

Kerakli sarlavha:

```cpp
#include <sstream>
using namespace std;
```

Asosiy ko‘rinish:

```cpp
using namespace std;
stringstream stream;
stream << 125 << ' ' << 3.5;

int number = 0;
double real = 0.0;
stream >> number >> real;
```

Amaliy vazifaga qarab quyidagi turlari ham ishlatilishi mumkin:

- istringstream — mavjud satrdan oqim orqali o‘qish;
- ostringstream — oqimga yozib, natijani satr sifatida olish;
- stringstream — o‘qish va yozishni bir obyekt orqali bajarish.

Masalan, vergul bilan ajratilgan yozuvdan maydonlarni olish uchun getline() ning ajratkich qabul qiladigan shaklidan foydalanish mumkin:

```cpp
using namespace std;
stringstream stream("Ali,21,87.5");
string name;
string ageText;
string scoreText;

getline(stream, name, ',');
getline(stream, ageText, ',');
getline(stream, scoreText);
```

So‘ng ageText ni stoi(), scoreText ni stod() orqali sonli turga aylantirish mumkin. Bu usul bitta yozuv ichidagi matn va son maydonlarini birgalikda qayta ishlash uchun qulay.

Oqim orqali o‘qishda operator >> bo‘sh joylarni ajratkich sifatida qabul qiladi. Shu sababli to‘liq ism yoki bo‘sh joyli matnni o‘qish kerak bo‘lsa, getline() dan foydalanish maqsadga muvofiq.

stringstream formatlashda ham qulay:

```cpp
using namespace std;
ostringstream output;
output << "Yosh: " << 21 << ", ball: " << 87.5;

string result = output.str();
```

str() oqim ichida yig‘ilgan matnni string ko‘rinishida qaytaradi.

**4-misol. Vergul bilan ajratilgan yozuvni tahlil qilish**

**Vazifa:** "ism, yosh, ball" ko‘rinishidagi matnni stringstream orqali maydonlarga ajratish, sonli maydonlarni konvertatsiya qilish va ortiqcha belgilar qolmaganini tekshirish.

```cpp
#include <cctype>
#include <iostream>
#include <sstream>
#include <string>
using namespace std;

int main() {
    const string record = "Ali, 21, 87.5";
    stringstream stream(record);
    string name;
    string ageText;
    string scoreText;

    getline(stream, name, ',');
    getline(stream, ageText, ',');
    getline(stream, scoreText);

    try {
        size_t ageUsed = 0;
        size_t scoreUsed = 0;
        const int age = stoi(ageText, &ageUsed);
        const double score = stod(scoreText, &scoreUsed);

        auto onlyWhitespaceRemains = [](const string& text,
                                        size_t used) {
            while (used < text.size() &&
                   isspace(static_cast<unsigned char>(text[used]))) {
                ++used;
            }
            return used == text.size();
        };

        if (!onlyWhitespaceRemains(ageText, ageUsed) ||
            !onlyWhitespaceRemains(scoreText, scoreUsed)) {
            cout << "Xato: maydon oxirida ortiqcha belgilar bor.\n";
            return 0;
        }

        cout << "Ism: " << name << '\n';
        cout << "Yosh: " << age << '\n';
        cout << "Ball: " << score << '\n';
    } catch (const invalid_argument&) {
        cout << "Xato: sonli maydon noto'g'ri.\n";
    } catch (const out_of_range&) {
        cout << "Xato: son diapazondan tashqarida.\n";
    }

    return 0;
}
```

Natija:

```text
Ism: Ali
Yosh: 21
Ball: 87.5
```

**Tahlil:** stringstream yozuvni vergul bo‘yicha uchta maydonga ajratdi. Yosh va ball satrlari tegishli konvertatsiya funksiyalariga uzatildi. position qiymatlari yordamida konvertatsiya qancha belgi o‘qiganini tekshirildi. Qolgan belgilar ichida faqat bo‘sh joy bo‘lishiga ruxsat berildi; kutilmagan qo‘shimcha belgilar bo‘lsa, yozuv xato deb belgilanadi. isspace() ga manfiy char qiymati uzatilmasligi uchun argument unsigned char ga aylantirildi.

### 8.6. Raqamli matnlarni tekshirish va qayta ishlash

Dasturga kiritilgan matnni son deb qabul qilishdan oldin uning formati va diapazonini tekshirish kerak. Faqat boshidagi raqamni ajratish yetarli emas: maydon to‘liq son bo‘lishi talab qilinishi mumkin.

Masalan:

| Kiritilgan matn | stoi() natijasi              | To‘liq son sifatida                         |
| --------------- | ---------------------------- | ------------------------------------------- |
| "125"           | 125                          | Yaroqli                                     |
| "  -42 "        | -42                          | Chetdagi bo‘sh joylar ruxsat etilsa yaroqli |
| "17abc"         | 17                           | Yaroqsiz                                    |
| "abc17"         | invalid_argument             | Yaroqsiz                                    |
| juda katta son  | out_of_range bo‘lishi mumkin | int uchun yaroqsiz                          |
| ""              | invalid_argument             | Yaroqsiz                                    |

To‘liq tekshirish uchun quyidagi yondashuvdan foydalanish mumkin:

1. Kiritilgan matnni qabul qilish.
2. Boshidagi va oxiridagi ruxsat etilgan bo‘sh joylarni hisobga olish.
3. stoi() yoki stod() ni position argumenti bilan chaqirish.
4. Konvertatsiya xatosini boshqarish.
5. Butun matn ishlatilganini yoki qolgan qism faqat ruxsat etilgan bo‘sh joylardan iboratligini tekshirish.
6. Qiymat maqsadli tur diapazonida ekaniga ishonch hosil qilish.
7. Faqat shundan keyin qiymatni hisoblashlarda ishlatish.

stoi() va stod() qulay, lekin noto‘g‘ri matn uchun istisno tashlaydi va qisman konvertatsiya qilishi mumkin.

Haqiqiy sonli qiymatlar bilan ishlaganda qo‘shimcha jihatlar bor:

- O‘nlik kasr ajratkichi locale ga bog‘liq bo‘lishi mumkin. Masalan, turli hududlarda nuqta yoki vergul ishlatiladi.
- Floating-point hisoblarda ikkilik ifodalanish xatolari bo‘lishi mumkin.
- Pul summasi uchun ko‘pincha eng kichik birlikni butun son sifatida saqlash yoki aniq decimal arifmetikani ta’minlaydigan vositadan foydalanish afzal.
- Sonni foydalanuvchiga chiqarishda aniqlik va formatni aniq belgilash kerak.

**Diqqat: keng tarqalgan xatolar**

1. **Sonli satrni bevosita arifmetik ifoda sifatida ishlatish.** Avval tegishli sonli turga konvertatsiya qilish zarur.
2. **to_string() har doim kerakli formatni beradi deb o‘ylash.** Haqiqiy sonlarda odatda olti kasr xonasi hosil bo‘lishi mumkin; formatni boshqarish uchun oqim formatlash vositalaridan foydalaning.
3. **stoi() butun satrni tekshiradi deb taxmin qilish.** "17abc" dan 17 ajratilishi mumkin. To‘liq tekshirish uchun position ni nazorat qiling.
4. **stoi() va stoll() ni bir xil diapazonga ega deb hisoblash.** Qaytarish turlari farq qiladi; qiymat tanlangan turning diapazoniga sig‘ishi kerak.
5. **Sanoq tizimi asosini noto‘g‘ri berish.** Masalan, "FF" faqat base 16 bilan o‘qiladi.
6. **invalid_argument va out_of_range istisnolarini chalkashtirish.** Birinchisida sonli boshlang‘ich qism topilmagan, ikkinchisida qiymat diapazondan tashqarida.
7. **Faqat try/catch bilan kifoyalanish.** Qisman konvertatsiya muvaffaqiyatli bo‘lishi mumkin; qo‘shimcha belgilarni ham tekshiring.
8. **Haqiqiy son uchun noto‘g‘ri funksiyani tanlash.** Kasrli matnni int ga emas, float, double yoki long double turiga mos funksiya bilan o‘qing.
9. **stringstream operator >> bo‘sh joyni ham qiymat tarkibida saqlaydi deb o‘ylash.** Formatlangan o‘qish odatda bo‘sh joylarda ajratadi; to‘liq satr kerak bo‘lsa getline() ishlating.
10. **stringstream dan o‘qishda oqim holatini tekshirmaslik.** Noto‘g‘ri formatda operator >> muvaffaqiyatsiz bo‘lishi mumkin; oqim holatini tekshiring.
11. **Floating-point qiymatlarni matn sifatida aynan teng deb solishtirish.** Yaxlitlash va ikkilik ifodalanish xatolarini hisobga oling.

### Bob bo‘yicha xulosa

Ushbu bobda sonli qiymatlarni satrga va satrlarni sonli turlarga aylantirish usullari o‘rganildi. to_string() yordamida butun va haqiqiy sonlardan matn yaratish, haqiqiy son formatini fixed va setprecision() orqali boshqarish amaliy ko‘rsatildi.

stoi(), stol(), stoll(), stof(), stod() va stold() funksiyalarining vazifalari hamda position parametri orqali qisman o‘qilgan belgilar sonini aniqlash tushuntirildi. Satr boshidagi sonli prefiks muvaffaqiyatli o‘qilishi butun satr yaroqli son ekanini anglatmasligi alohida ta’kidlandi.

invalid_argument va out_of_range istisnolarini try/catch orqali boshqarish misollarda bajarildi. stringstream yordamida vergul bilan ajratilgan yozuvni maydonlarga ajratish, sonli maydonlarni konvertatsiya qilish va ortiqcha belgilarni tekshirish ko‘rsatildi.

Keyingi bobda standart algoritmlar yordamida satrlarni tahlil qilish, belgilarni sanash, shart asosida qidirish, o‘zgartirish va matnni normallashtirish masalalari ko‘rib chiqiladi.

### Nazorat savollari

1. Satr va sonli qiymat o‘rtasidagi konvertatsiya nima uchun kerak?
2. to_string() qanday vazifani bajaradi?
3. stoi(), stol() va stoll() funksiyalarining farqi nimada?
4. stof(), stod() va stold() qanday natija turlarini qaytaradi?
5. invalid_argument qachon yuzaga keladi?
6. stringstream va istringstream/ostringstream o‘rtasidagi farq nimada?

### Amaliy topshiriqlar

**1-topshiriq.** Foydalanuvchidan butun son qabul qiling. Uni stoi() yordamida o‘qing va natijani 2, 8, 10 hamda 16 ga ko‘paytirib chiqaring. Noto‘g‘ri matn va diapazondan tashqari qiymatlarni boshqaring.

**2-topshiriq.** Foydalanuvchidan mahsulot miqdori va narxini qabul qiling. to_string() yordamida buyurtma xabarini yarating. Narxni ikki kasr xonasi bilan alohida formatlab chiqaring.

**3-topshiriq.** Satrda butun son bo‘lishi kerak bo‘lgan maydonni tekshiradigan funksiya yarating. stoi() va position yordamida butun matn o‘qilganini, chetdagi bo‘sh joylardan boshqa belgi qolmaganini tasdiqlang.

**4-topshiriq.** Foydalanuvchidan haqiqiy son qabul qiling. stod() yordamida double qiymatiga aylantiring, kvadratini hisoblang va noto‘g‘ri hamda diapazondan tashqari qiymatlarni boshqaring.

**5-topshiriq.** "Ali, 21, 87.5, Toshkent" ko‘rinishidagi yozuvni stringstream va getline() yordamida maydonlarga ajrating. Yosh va ballni sonli turlarga aylantirib, xato holatlarini tekshiring.

**6-topshiriq.** Sonli matn tekshiruvchisi yarating: foydalanuvchi matn kiritadi; dastur uning butun son, haqiqiy son yoki yaroqsiz yozuv ekanini aniqlaydi. To‘liq satr tekshirilsin, ortiqcha belgilar qabul qilinmasin va xatolik sababi tushunarli ko‘rsatilsin.

**Topshiriqlarni bajarish talabi:** sonli konvertatsiya bajarilishidan oldin kerakli tur diapazonini hisobga oling. stoi()/stod() ishlatilganda istisnolarni boshqaring va zarur holatda position ni tekshiring. Floating-point qiymatlarning aniqligi va formatlash xususiyatlarini izohlang.

## 9-bob. Satrlar ustida standart algoritmlar va matnni tahlil qilish

### Bobning maqsadi

Ushbu bobning maqsadi C++ standart kutubxonasidagi algoritmlar yordamida satr belgilarini sanash, shart asosida qidirish, o‘zgartirish, o‘chirish va matnni normallashtirishni o‘rgatishdir. Standart algoritmlar iteratorlar bilan ishlaydi, shu sababli ular string, massiv va boshqa konteynerlar bilan bir xil tamoyilda qo‘llanadi.

Bob yakunida talaba count(), count_if(), find_if(), transform(), remove() va unique() algoritmlaridan foydalanadi, erase-remove idiomasini tushuntiradi, bo‘sh joylarni tozalash va ketma-ket bo‘shliqlarni birlashtirish funksiyalarini yaratadi hamda belgilarni tekshirishda cctype funksiyalaridan xavfsiz foydalanadi.

**Asosiy atamalar**

- **Standart algoritm** — C++ standart kutubxonasi taqdim etadigan, iteratorlar diapazonida ishlaydigan tayyor algoritm.
- **Iterator** — konteyner yoki ketma-ketlik elementiga murojaat qilish va ular bo‘ylab yurish vositasi.
- **Diapazon (range)** — algoritm ishlaydigan boshlang‘ich va oxirgi iteratorlar oralig‘i.
- **Predikat (predicate)** — element yoki elementlar haqida true/false qiymat qaytaradigan shart.
- **Lambda-ifoda** — kichik funksiyani bevosita ifodalash va algoritmga uzatish usuli.
- **Transformatsiya** — element qiymatlarini belgilangan qoida asosida o‘zgartirish.
- **Erase-remove idiomasi** — remove() yoki remove_if() natijasini std::string::erase() bilan birlashtirib, keraksiz elementlarni konteynerdan haqiqatan olib tashlash usuli.
- **Normallashtirish** — matnni kelishilgan yagona shaklga keltirish, masalan chetki bo‘sh joylarni olib tashlash va ketma-ket bo‘shliqlarni bittaga qisqartirish.
- **Locale** — harflar, sonlar va boshqa belgilarni hududiy qoidalarga muvofiq tasniflash yoki formatlash sozlamalari.
- **UTF-8** — Unicode belgilarini bir baytdan to‘rt baytgacha bo‘lgan ketma-ketliklar orqali kodlaydigan kodlash usuli.

### 9.1. <algorithm> kutubxonasi bilan ishlash

Standart algoritmlarning aksariyati C++ dagi <algorithm> sarlavha faylida e’lon qilingan:

```cpp
#include <algorithm>
using namespace std;
```

Satrda algoritm qo‘llashning umumiy ko‘rinishi:

```cpp
using namespace std;
algorithm_name(text.begin(), text.end(), ...);
```

Bu yerda:

- text.begin() — satrning birinchi elementiga iterator;
- text.end() — oxirgi elementdan keyingi pozitsiyani ko‘rsatuvchi iterator;
- algoritm shu ikki iterator orasidagi diapazonda ishlaydi.

C++ standart algoritmlarida diapazon odatda yarim ochiq oraliq bilan ifodalanadi: birinchi iterator ko‘rsatgan element kiritiladi, end() ko‘rsatgan pozitsiya esa kiritilmaydi. Bu usul bo‘sh satrni ham begin() == end() ko‘rinishida ifodalash imkonini beradi.

Algoritmlar string sinfining maxsus metodlari emas. Ular iteratorlar orqali ishlagani uchun belgilar ketma-ketligini umumiy usulda qayta ishlaydi. Masalan, count() satrda belgi sanash, find_if() shartga mos belgini topish, transform() esa har bir belgini o‘zgartirish uchun ishlatiladi.

Ko‘p vazifalarda lambda-ifoda algoritmga uzatiladigan shart yoki o‘zgartirish qoidasini ixcham yozish imkonini beradi:

```cpp
using namespace std;
[](char ch) {
    return ch == 'a';
}
```

Bu lambda 'a' belgisiga teng bo‘lgan elementlar uchun true qaytaradi. Belgilarni cctype funksiyalari bilan tekshirishda esa char qiymatini unsigned char ga aylantirish zarur; bu qoida keyingi bo‘limlarda ko‘rib chiqiladi.

Standart algoritmlarning yana bir nechta foydali turlari:

| Algoritm  | Vazifasi                                                                                  |
| --------- | ----------------------------------------------------------------------------------------- |
| all_of()  | Barcha elementlar predikat shartiga mosligini tekshiradi                                  |
| any_of()  | Kamida bitta element shartga mosligini tekshiradi                                         |
| none_of() | Hech bir element shartga mos emasligini tekshiradi                                        |
| reverse() | Diapazondagi elementlar tartibini teskarilaydi                                            |
| sort()    | Elementlarni tartiblaydi                                                                  |
| unique()  | Ketma-ket takrorlangan elementlarning ortiqcha nusxalarini mantiqiy diapazondan chiqaradi |

sort(), reverse() kabi algoritmlar ham string belgilariga qo‘llanishi mumkin, biroq tabiiy til matnining harflarini alifbo bo‘yicha tartiblash bilan oddiy char qiymatlarini tartiblash bir xil vazifa emas. Tilga xos tartiblash uchun maxsus locale yoki Unicode kutubxonasi talab qilinishi mumkin.

### 9.2. count() va count_if() algoritmlari

count() berilgan diapazonda aniq qiymatga teng elementlar sonini hisoblaydi.

Sintaksis:

```cpp
using namespace std;
count(first, last, value);
```

Masalan:

```cpp
using namespace std;
string text = "banana";
auto count = count(text.begin(), text.end(), 'a');
```

count qiymati 3 bo‘ladi, chunki 'a' belgisi uch marta uchraydi.

count_if() esa qiymatning aynan tengligini emas, predikat shartini tekshiradi.

Sintaksis:

```cpp
using namespace std;
count_if(first, last, predicate);
```

Masalan, satrdagi raqam belgilarini sanash:

```cpp
using namespace std;
auto digits = count_if(
    text.begin(), text.end(),
    [](unsigned char ch) {
        return isdigit(ch) != 0;
    });
```

Predikat har bir belgi uchun chaqiriladi. Shart true qaytargan elementlar hisoblanadi.

count() va count_if() ning farqi:

- count() aniq qiymatni qidiradi;
- count_if() shartga mos elementlarni sanaydi.

count_if() yordamida harflar, raqamlar, bo‘sh joylar, tinish belgilari yoki dasturchi belgilagan boshqa toifalarni hisoblash mumkin.

**1-misol. Matndagi harflar, raqamlar va maxsus belgilarni sanash**

**Vazifa:** satrdagi raqamlar va harflarni count_if(), '+' belgilarini esa count() yordamida hisoblash.

```cpp
#include <algorithm>
#include <cctype>
#include <iostream>
#include <string>
using namespace std;

int main() {
    const string text = "C++ 2026 dasturlash!";

    const auto digitCount = count_if(
        text.begin(), text.end(), [](unsigned char ch) {
            return isdigit(ch) != 0;
        });
    const auto letterCount = count_if(
        text.begin(), text.end(), [](unsigned char ch) {
            return isalpha(ch) != 0;
        });
    const auto plusCount = count(text.begin(), text.end(), '+');

    cout << "Raqamlar: " << digitCount << '\n';
    cout << "Harflar: " << letterCount << '\n';
    cout << "Plus belgilar: " << plusCount << '\n';
    return 0;
}
```

Natija:

```text
Raqamlar: 4
Harflar: 11
Plus belgilar: 2
```

**Tahlil:** matnda to‘rtta raqam, o‘n bitta harf va ikkita '+' belgisi bor. count_if() har bir belgini tegishli predikat orqali tekshirdi. count() esa faqat '+' qiymatiga teng elementlarni sanadi.

### 9.3. find_if() va shart asosida qidirish

find_if() berilgan diapazondan predikat true qaytargan birinchi elementni qidiradi.

Sintaksis:

```cpp
using namespace std;
find_if(first, last, predicate);
```

Natija iterator ko‘rinishida qaytariladi:

- mos element topilsa, iterator shu elementga ishora qiladi;
- hech qanday mos element topilmasa, iterator last, ya’ni diapazon oxiriga teng bo‘ladi.

Shu sababli natijani ishlatishdan oldin end() bilan solishtirish shart:

```cpp
using namespace std;
auto it = find_if(
    text.begin(), text.end(),
    [](unsigned char ch) {
        return isdigit(ch) != 0;
    });

if (it != text.end()) {
    cout << *it << '\n';
}
```

find_if_not() esa predikat false qaytargan birinchi elementni topadi. Masalan, satr boshidagi bo‘sh joylarni tashlab, birinchi mazmunli belgini aniqlash mumkin.

find() va find_if() farqi:

- string::find() belgi yoki ketma-ketlikning aniq mosligini qidiradi;
- find_if() har bir elementni ixtiyoriy shart bilan tekshiradi.

find_if() qidiruv natijasini indeksga aylantirish uchun distance() dan foydalanish mumkin:

```cpp
using namespace std;
auto index = distance(text.begin(), it);
```

Bunda it iteratori end() bo‘lishi mumkinligini unutmang; avval topilganini tekshirish kerak.

**2-misol. Birinchi raqam belgisini shart asosida topish**

**Vazifa:** satrdagi birinchi raqamni find_if() orqali topish, uning indeksini hisoblash va find_if_not() yordamida dastlabki bo‘sh joylardan keyingi belgini aniqlash.

```cpp
#include <algorithm>
#include <cctype>
#include <iostream>
#include <string>
using namespace std;

int main() {
    const string text = "Talaba2026-guruh";

    const auto it = find_if(
        text.begin(), text.end(), [](unsigned char ch) {
            return isdigit(ch) != 0;
        });

    if (it != text.end()) {
        const auto index = distance(text.begin(), it);
        cout << "Birinchi raqam: " << *it << '\n';
        cout << "Indeks: " << index << '\n';
    } else {
        cout << "Raqam topilmadi.\n";
    }

    const auto firstNonSpace = find_if_not(
        text.begin(), text.end(), [](unsigned char ch) {
            return isspace(ch) != 0;
        });
    cout << "Birinchi belgi bo'sh joy emas: "
              << boolalpha << (firstNonSpace != text.end()) << '\n';
    return 0;
}
```

Natija:

```text
Birinchi raqam: 2
Indeks: 6
Birinchi belgi bo'sh joy emas: true
```

**Tahlil:** find_if() birinchi raqam sifatida '2' ni topdi. U satrning 6-indeksida joylashgan. find_if_not() esa birinchi bo‘sh joy bo‘lmagan belgini qidirdi. Matn boshidayoq 'T' belgisi bo‘lgani uchun natija end() emas.

### 9.4. transform() yordamida belgilarni o‘zgartirish

transform() diapazondagi elementlarga berilgan funksiyani qo‘llab, natijani boshqa diapazonga yozadi. Natija shu satrning o‘ziga ham yozilishi mumkin.

Bir xil satr ichida o‘zgartirish:

```cpp
using namespace std;
transform(text.begin(), text.end(), text.begin(), operation);
```

Bu yerda birinchi ikki iterator manba diapazonini, uchinchi iterator esa natija yoziladigan boshlang‘ich joyni bildiradi.

Masalan, ASCII harflarini katta harfga o‘tkazish:

```cpp
using namespace std;
transform(text.begin(), text.end(), text.begin(),
    [](unsigned char ch) {
        return static_cast<char>(toupper(ch));
    });
```

Kichik harflarga aylantirish uchun tolower() dan foydalaniladi.

**Muhim qoida:** toupper(), tolower(), isdigit(), isalpha(), isspace() kabi cctype funksiyalariga uzatiladigan argument EOF yoki unsigned char diapazonida bo‘lishi kerak. Oddiy char signed bo‘lishi mumkin va ayrim bayt qiymatlari manfiy ko‘rinadi. Shu sababli predikat ichida argumentni unsigned char ga aylantiring.

transform() belgini qaytaruvchi funksiya yoki lambda yordamida ishlaydi. Agar natija shu satrning o‘ziga yozilsa, o‘qish va yozish diapazonlari mos bo‘lishi kerak. Katta-kichik harfga o‘tkazish kabi bir elementli o‘zgarishlar uchun shu shakl qulay.

**3-misol. Matnni katta va kichik harflarga o‘tkazish**

**Vazifa:** transform() yordamida satrni avval katta harflarga, keyin kichik harflarga o‘zgartirish.

```cpp
#include <algorithm>
#include <cctype>
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "C++ Standard Library";

    transform(text.begin(), text.end(), text.begin(),
        [](unsigned char ch) {
            return static_cast<char>(toupper(ch));
        });

    cout << "Katta harflar: " << text << '\n';

    transform(text.begin(), text.end(), text.begin(),
        [](unsigned char ch) {
            return static_cast<char>(tolower(ch));
        });

    cout << "Kichik harflar: " << text << '\n';
    return 0;
}
```

Natija:

```text
Katta harflar: C++ STANDARD LIBRARY
Kichik harflar: c++ standard library
```

**Tahlil:** birinchi transform() har bir belgini toupper() orqali qayta ishladi va natijani o‘sha satrga yozdi. Ikkinchi transform() kichik harflarga o‘tkazdi. Lambda argumentni unsigned char ko‘rinishida qabul qilgani sababli cctype funksiyalariga manfiy char qiymati uzatilmadi.

Ushbu misol oddiy lotin harflari va ASCII belgilariga mo‘ljallangan. UTF-8 matnidagi barcha milliy harflarni to‘g‘ri katta-kichik registrga o‘tkazmaydi.

### 9.5. remove() va erase-remove idiomasi

remove() berilgan qiymatga teng elementlarni diapazonning mantiqiy oxiriga ko‘chirish orqali ularni olib tashlashga tayyorlaydi. Biroq u string obyektining size() qiymatini o‘zgartirmaydi.

Sintaksis:

```cpp
using namespace std;
auto newEnd = remove(text.begin(), text.end(), value);
text.erase(newEnd, text.end());
```

Birinchi qatorda remove() keraksiz elementlarga mos kelmaydigan qiymatlarni diapazon boshiga zichlaydi va yangi mantiqiy oxirni qaytaradi. Ikkinchi qatorda erase() yangi oxir bilan haqiqiy end() orasidagi elementlarni satrdan olib tashlaydi.

remove_if() xuddi shu tamoyilda ishlaydi, lekin aniq qiymat o‘rniga predikatdan foydalanadi:

```cpp
using namespace std;
auto newEnd = remove_if(
    text.begin(), text.end(),
    [](unsigned char ch) {
        return isspace(ch) != 0;
    });

text.erase(newEnd, text.end());
```

Bu usul **erase-remove idiomasi** deb ataladi.

remove() algoritmining qaytargan yangi oxiridan keyingi elementlar qiymati aniqlanmagan bo‘ladi, lekin ular satrning haqiqiy hajmi ichida qoladi. Shu sababli faqat remove() chaqirish bilan o‘chirish tugamaydi; erase() bilan ortiqcha qism olib tashlanadi.

C++20 da erase() va erase_if() kabi erkin funksiyalar paydo bo‘lgan. Ushbu qo‘llanma C++17 ga mos bo‘lgani uchun erase-remove usuli qo‘llanadi.

**4-misol. Satr ichidagi barcha bo‘sh joylarni olib tashlash**

**Vazifa:** remove_if() yordamida satrdagi barcha bo‘sh joy belgilarini mantiqiy diapazondan chiqarish va erase() bilan satr hajmini qisqartirish.

```cpp
#include <algorithm>
#include <cctype>
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "C++ is fun, really!";

    const auto newEnd = remove_if(
        text.begin(), text.end(), [](unsigned char ch) {
            return isspace(ch) != 0;
        });
    text.erase(newEnd, text.end());

    cout << "Bo'shliqlarsiz: " << text << '\n';
    return 0;
}
```

Natija:

```text
Bo'shliqlarsiz: C++isfun,really!
```

**Tahlil:** remove_if() barcha probel va boshqa isspace() tan oladigan bo‘sh joy belgilarini satrning mantiqiy oxiridan chiqarib tashladi. erase() esa newEnd va end() orasidagi ortiqcha qismini olib tashladi. Natijada satrning haqiqiy uzunligi kamaydi, tinish belgilari esa saqlanib qoldi.

### 9.6. Bo‘sh joylarni tozalash va matnni normallashtirish

Matnni qayta ishlashda foydalanuvchi kiritgan ortiqcha bo‘sh joylar ko‘p uchraydi. Masalan:

```text
"   C++     matn   tahlili   "
```

Bunday matnni normallashtirish uchun quyidagi amallar bajarilishi mumkin:

1. Boshidagi va oxiridagi bo‘sh joylarni aniqlash.
2. Chetki bo‘sh joylarni olib tashlash.
3. Ketma-ket kelgan bir nechta bo‘sh joyni bitta bo‘sh joyga qisqartirish.
4. Zarur bo‘lsa, tab yoki boshqa ajratkichlarni oddiy probelga almashtirish.
5. Kerakli registr yoki format qoidalarini qo‘llash.

C++ algoritmlari yordamida bu ishni bajarish mumkin:

- find_if_not() — birinchi bo‘sh joy bo‘lmagan elementni topadi;
- find_if_not() ni reverse iteratorlar bilan ishlatish — oxirgi bo‘sh joy bo‘lmagan elementni topadi;
- unique() — predikat bo‘yicha ketma-ket takrorlangan elementlarni mantiqiy diapazondan chiqaradi;
- replace() — barcha mos elementlarni boshqa qiymatga almashtiradi.

unique() butun satrdagi barcha takrorlangan belgilarni emas, faqat yonma-yon takrorlangan elementlarni birlashtiradi. Shuning uchun bo‘sh joylarni bittaga qisqartirish uchun predikat ikkala qo‘shni belgi ham bo‘sh joy bo‘lgan holatda true qaytarishi kerak.

**5-misol. Matn boshini va oxirini tozalash, ketma-ket bo‘shliqlarni qisqartirish**

**Vazifa:** satr boshidagi va oxiridagi bo‘sh joylarni olib tashlash, ichkaridagi ketma-ket bo‘sh joylarni bittaga qisqartirish hamda tab belgilarini oddiy probelga almashtirish.

```cpp
#include <algorithm>
#include <cctype>
#include <iostream>
#include <string>
using namespace std;

bool isSpace(unsigned char ch) {
    return isspace(ch) != 0;
}

string normalizeSpaces(const string& input) {
    const auto first = find_if_not(
        input.begin(), input.end(), isSpace);

    if (first == input.end()) {
        return "";
    }

    const auto lastFromRight = find_if_not(
        input.rbegin(), input.rend(), isSpace);
    const auto lastExclusive = lastFromRight.base();

    string result(first, lastExclusive);

    const auto newEnd = unique(
        result.begin(), result.end(),
        [](unsigned char left, unsigned char right) {
            return isSpace(left) && isSpace(right);
        });
    result.erase(newEnd, result.end());

    replace(result.begin(), result.end(), '\t', ' ');
    return result;
}

int main() {
    const string input = "   C++\t\t  matn   tahlili   ";
    const string normalized = normalizeSpaces(input);

    cout << "Natija: [" << normalized << "]\n";
    return 0;
}
```

Natija:

```text
Natija: [C++ matn tahlili]
```

**Tahlil:** birinchi find_if_not() matn boshidagi bo‘sh joylardan keyingi birinchi belgini topdi. Reverse iterator yordamida oxirgi bo‘sh joy bo‘lmagan belgidan keyingi chegara aniqlandi. Shu oraliqdan yangi string yaratildi.

unique() predikati qo‘shni ikki belgi ham bo‘sh joy bo‘lsa, ularni takroriy deb hisoblaydi. Natijada ichkaridagi bo‘sh joylar bittadan qoldiriladi. Keyin tab belgisi oddiy probelga almashtiriladi. Agar kirish satri faqat bo‘sh joylardan iborat bo‘lsa, funksiya bo‘sh satr qaytaradi.

### 9.7. Harflar registri, lokal sozlamalar va UTF-8 cheklovlari

Matn tahlilida harflar registri muhim. Masalan, "C++", "c++" va "C++" yozuvlari ko‘rinish jihatidan bir-biridan farq qilishi mumkin. Qidiruv yoki taqqoslashdan oldin matnni bir xil registrga keltirish ayrim vazifalarni osonlashtiradi.

ASCII doirasida:

- toupper() harfni katta registrga o‘tkazadi;
- tolower() harfni kichik registrga o‘tkazadi;
- isalpha() belgining harf ekanini tekshiradi;
- isdigit() raqamni tekshiradi;
- isalnum() harf yoki raqamni tekshiradi;
- isspace() bo‘sh joy turkumidagi belgilarni tekshiradi;
- ispunct() tinish belgilarini tekshiradi.

Bu funksiyalarni ishlatishda char qiymatini unsigned char ga aylantirish qoidasiga rioya qiling:

```cpp
using namespace std;
bool isDigit(char ch) {
    return isdigit(static_cast<unsigned char>(ch)) != 0;
}
```

Agar matnning registrini normallashtirgandan keyin qidirish kerak bo‘lsa, matn va qidiruv iborasini bir xil qoidada o‘zgartiring. Faqat matnni kichik harfga o‘tkazib, qidiruv iborasini o‘zgartirmaslik kutilmagan natija berishi mumkin.

C++ standart kutubxonasidagi cctype funksiyalari bitta baytli belgilar bilan ishlaydi. Ular o‘z-o‘zidan barcha tillardagi Unicode harflarini tushunadigan to‘liq matn tahlilchisi emas. Shu sababli ASCII doirasidagi misollarni o‘zbek tilidagi barcha maxsus harflarga avtomatik ravishda umumlashtirish mumkin emas.

**Matn bilan ishlashda lokal sozlamalar va UTF-8 cheklovlari**

string satr ichidagi char elementlarini baytlar ketma-ketligi sifatida saqlaydi. UTF-8 kodlashida bitta Unicode belgisi bir, ikki, uch yoki to‘rt bayt bilan ifodalanishi mumkin.

Shu sababli:

- std::string::size() UTF-8 matndagi foydalanuvchi ko‘radigan belgilar sonini emas, char elementlari, ya’ni baytlar sonini qaytaradi;
- count() bitta char qiymatini sanaydi, Unicode belgilarini to‘liq dekodlamaydi;
- transform() har bir char elementini alohida qayta ishlaydi;
- cctype funksiyalari butun UTF-8 belgilarini tahlil qilmaydi;
- ko‘p baytli belgi o‘rtasidan satrni kesish UTF-8 ketma-ketligini buzishi mumkin.

Masalan, o‘zbek tilida ishlatiladigan ayrim harflar yoki boshqa yozuv tizimlaridagi belgilar UTF-8 da bir nechta baytdan iborat bo‘lishi mumkin. Ularni bitta char deb qabul qilish noto‘g‘ri.

Locale sozlamalari ayrim bir baytli kodlashlarda belgi tasnifiga va son formatiga ta’sir qilishi mumkin. Biroq locale ni o‘zgartirish string ni Unicode satrga aylantirmaydi va UTF-8 ni to‘liq qayta ishlashni avtomatik ta’minlamaydi.

Unicode talab qilinadigan loyihalarda quyidagilarni hisobga olish kerak:

1. Fayl yoki kirish ma’lumotining kodlanishini aniq belgilash.
2. UTF-8 baytlarini Unicode kod nuqtalariga dekodlash.
3. Registrni o‘zgartirish va normalizatsiya uchun Unicode qoidalarini qo‘llash.
4. Belgilarni foydalanuvchi ko‘radigan grafema klasterlari darajasida sanash zarurati bor-yo‘qligini aniqlash.
5. Zarur bo‘lsa, ICU kabi Unicode kutubxonasidan foydalanish.

Oddiy C++17 satr algoritmlari ASCII va bayt darajasidagi vazifalar uchun yetarli bo‘lishi mumkin. To‘liq ko‘p tilli matnni qayta ishlash uchun esa maxsus Unicode vositalari zarur.

**Amaliy matn tahlili ketma-ketligi**

Matnni algoritmlar yordamida qayta ishlashda quyidagi ketma-ketlik foydali:

1. Matnni string ga qabul qilish.
2. Qaysi kodlash yoki belgilar to‘plami bilan ishlash belgilanganini aniqlash.
3. Chetki bo‘sh joylarni topish va zarur bo‘lsa tozalash.
4. count() yoki count_if() yordamida kerakli belgilarni sanash.
5. find_if() orqali shartga mos belgilarni aniqlash.
6. transform() bilan matnni kerakli registrga o‘tkazish.
7. remove_if() va erase-remove idiomasi bilan keraksiz belgilarni olib tashlash.
8. unique() bilan ketma-ket takrorlangan belgilarni normallashtirish.
9. Natijani chiqarish va chegaraviy holatlarni sinash.

Algoritmlar matnni qayta ishlash vazifalarini ixcham ifodalash imkonini beradi. Biroq ularni tanlashda har bir algoritmning diapazonni qanday o‘zgartirishini tushunish zarur. Masalan, count() va find_if() matnni o‘zgartirmaydi, transform() elementlarni o‘zgartiradi, remove_if() esa erase() bilan yakunlanmaguncha satrning haqiqiy uzunligini kamaytirmaydi.

**Diqqat: keng tarqalgan xatolar**

1. **<algorithm> sarlavhasini qo‘shmaslik.** count(), count_if(), find_if(), transform(), remove(), unique() kabi algoritmlar uchun tegishli sarlavha kerak.
2. **begin() va end() diapazonini noto‘g‘ri uzatish.** End() oxirgi element emas, oxirgi elementdan keyingi pozitsiyadir.
3. **find_if() natijasini end() bilan tekshirmasdan dereference qilish.** Mos element topilmasa, qaytarilgan iterator end() ga teng bo‘ladi.
4. **count() va count_if() ni chalkashtirish.** Birinchisi aniq qiymatni, ikkinchisi predikat shartini hisoblaydi.
5. **cctype funksiyalariga manfiy char uzatish.** Avval unsigned char ga aylantiring.
6. **toupper() natijasini char ga moslashtirmaslik.** Zarur bo‘lsa natijani static_cast<char> bilan qaytaring.
7. **transform() natijasini noto‘g‘ri diapazonga yozish.** Natija uchun yetarli xotira bo‘lishi yoki xavfsiz ravishda ayni diapazondan foydalanilishi kerak.
8. **remove() satr hajmini o‘zi kamaytiradi deb hisoblash.** U faqat yangi mantiqiy oxirni qaytaradi; haqiqiy o‘chirish uchun erase() kerak.
9. **remove_if() natijasidan keyingi elementlarni mazmunli deb qabul qilish.** Yangi mantiqiy oxirdan keyingi qism qiymatlari aniqlanmagan bo‘ladi; uni erase() bilan olib tashlang.
10. **unique() butun satrdagi barcha takrorlangan belgilarni olib tashlaydi deb o‘ylash.** U faqat yonma-yon takrorlangan elementlarni birlashtiradi.
11. **Bo‘sh satrni normallashtirishda iterator chegaralarini tekshirmaslik.** Barcha belgilar bo‘sh joy bo‘lsa, funksiya bo‘sh satr qaytarishi kerak.
12. **ASCII ga mo‘ljallangan toupper() ni barcha UTF-8 matnlar uchun ishlatish.** Bu ko‘p baytli belgilarni buzishi mumkin.
13. **size() ni Unicode belgilar soni deb hisoblash.** std::string::size() char elementlari sonini qaytaradi.
14. **Locale o‘zgartirish Unicode qo‘llab-quvvatlashni to‘liq beradi deb o‘ylash.** Locale va Unicode dekodlash ikki xil masala.
15. **Matnni normallashtirish qoidalarini aniqlamaslik.** Qaysi bo‘sh joylar yoki belgilar o‘chirilishi kerakligini vazifa talabida belgilash zarur.

### Bob bo‘yicha xulosa

Ushbu bobda C++ standart algoritmlari bilan satrlarni qayta ishlash usullari o‘rganildi. <algorithm> kutubxonasi iteratorlar diapazonida ishlashi, begin() va end() orqali satrning yarim ochiq diapazoni ifodalanishi tushuntirildi.

count() aniq belgilarni sanash, count_if() predikatga mos belgilarni hisoblash, find_if() esa shartga mos birinchi elementni topish uchun qo‘llandi. find_if() natijasini end() bilan tekshirish va iterator indeksini distance() orqali hisoblash ko‘rsatildi.

transform() yordamida belgilarni katta va kichik registrga o‘tkazish bajarildi. cctype funksiyalariga argument uzatishda unsigned char ga aylantirish zarurligi alohida ta’kidlandi.

remove() va remove_if() algoritmlari satrning o‘z hajmini mustaqil kamaytirmasligi, haqiqiy o‘chirish uchun erase-remove idiomasi qo‘llanishi ko‘rsatildi. unique() orqali ketma-ket bo‘sh joylarni bittaga qisqartirish amaliy misolda bajarildi.

Yakunida matnni normallashtirish, locale va UTF-8 bilan bog‘liq cheklovlar ko‘rib chiqildi. string algoritmlari baytlar darajasida ishlashi, to‘liq Unicode tahlili uchun maxsus kutubxonalar zarur bo‘lishi tushuntirildi.

Keyingi bobda o‘rganilgan barcha bilimlar Matn tahlilchisi kompleks amaliy loyihasida birlashtiriladi.

### Nazorat savollari

1. C++ standart algoritmlari qanday maqsadda ishlatiladi?
2. count() va count_if() algoritmlari o‘rtasidagi farq nimada?
3. find_if() qanday qiymat qaytaradi va topilmagan holat qanday aniqlanadi?
4. transform() algoritmi satr ustida qanday ishlatiladi?
5. remove() algoritmi nima sababdan string uzunligini o‘zgartirmaydi?
6. Erase-remove idiomasi qanday ikki amalni birlashtiradi?

### Amaliy topshiriqlar

**1-topshiriq.** Foydalanuvchidan matn qabul qiling. count() yordamida foydalanuvchi tanlagan bitta belgining uchrashuvlari sonini hisoblang. Belgi topilmasa, tegishli xabar chiqaring.

**2-topshiriq.** count_if() yordamida matndagi harflar, raqamlar, bo‘sh joylar va tinish belgilarini alohida sanang. cctype funksiyalariga unsigned char uzating.

**3-topshiriq.** find_if() yordamida satrdagi birinchi katta harfni, birinchi raqamni va birinchi tinish belgisini aniqlang. Har bir qidiruvda topilmagan holatni tekshiring.

**4-topshiriq.** transform() yordamida matnni katta harflarga, keyin kichik harflarga o‘tkazing. Natijalarni alohida satrlarda chiqaring.

**5-topshiriq.** Foydalanuvchi kiritgan satrdan probel va tab belgilarini erase-remove idiomasi yordamida olib tashlang. Boshqa tinish belgilarini saqlang.

**6-topshiriq.** Matn normallashtiruvchi funksiya yarating: chetki bo‘sh joylarni olib tashlang, ketma-ket bo‘sh joylarni bittaga qisqartiring va tab belgilarini probelga almashtiring. Kirish va chiqish satrlarini taqqoslang.

**Topshiriqlarni bajarish talabi:** har bir dastur to‘liq include direktivalari va main() funksiyasiga ega bo‘lsin. find_if() natijasini ishlatishdan oldin end() bilan tekshiring. cctype funksiyalarida unsigned char qoidasiga rioya qiling. remove()/remove_if() dan keyin erase() chaqirilishini ko‘rsating. unique() faqat ketma-ket takrorlangan elementlarni birlashtirishini tushuntiring. UTF-8 matn uchun baytlar bilan Unicode belgilarini farqlang.

## 10-bob. Kompleks amaliy loyiha: Matn tahlilchisi dasturi

### Bobning maqsadi

Ushbu bobda oldingi boblarda o‘rganilgan C++ satr imkoniyatlari yagona amaliy loyiha — **Matn tahlilchisi** dasturiga birlashtiriladi. Dastur foydalanuvchidan matn qabul qiladi, uning asosiy statistik ko‘rsatkichlarini hisoblaydi, so‘z yoki iborani qidiradi, kerakli qismini almashtiradi va yangilangan matnni chiqaradi.

Loyiha oddiy konsol dasturi shaklida amalga oshiriladi. Dastur menyu orqali boshqariladi va bitta matn ustida bir necha amalni ketma-ket bajarish imkonini beradi. Kod alohida funksiyalarga ajratiladi, shunda har bir funksiya bitta aniq vazifani bajaradi.

**Texnik muhit:** C++17. Kompilyatsiya buyrug‘i:

```bash
g++ -std=c++17 -Wall -Wextra -pedantic main.cpp -o text_analyzer
```

### 10.1. Loyiha maqsadi va talablari

Dastur quyidagi imkoniyatlarga ega bo‘lishi kerak:

1. Foydalanuvchidan to‘liq bir qator matn qabul qilish.
2. Matndagi baytlar sonini hisoblash.
3. Bo‘sh joy bilan ajratilgan so‘zlar sonini aniqlash.
4. Soddalashtirilgan qoida asosida gaplar sonini hisoblash.
5. ASCII harflari, raqamlar, bo‘sh joylar, tinish belgilari va boshqa baytlarni tasniflash.
6. Foydalanuvchi kiritgan so‘z yoki iboraning birinchi uchrashuv indeksini topish.
7. Qidiruv iborasi necha marta uchrashishini hisoblash.
8. Tanlangan iborani boshqa matn bilan barcha mos keladigan joylarda almashtirish.
9. Satr boshidagi va oxiridagi ortiqcha bo‘sh joylarni olib tashlash.
10. Menyu orqali matnni ko‘rish, tahlil qilish va dasturdan chiqish.

**Loyihaning chegarasi:** ushbu dastur umumiy matn tahlili uchun o‘quv loyihasidir. U UTF-8 matnni Unicode kod nuqtalari yoki foydalanuvchi ko‘radigan grafema klasterlari bo‘yicha to‘liq tahlil qilmaydi. Satr uzunligi baytlar soni sifatida ko‘rsatiladi; harf tasnifi esa oddiy ASCII doirasida bajariladi. So‘zlar bo‘sh joylar bilan ajratilgan tokenlar sifatida sanaladi, gaplar soni esa nuqta, undov va so‘roq belgilarining soddalashtirilgan qoidasi asosida hisoblanadi.

Matn tahlilchisi dasturini ishlab chiqishdan oldin uning kirish ma’lumotlari, bajaradigan amallari va chiqish natijalarini aniqlab olamiz.

**Kirish ma’lumoti:** foydalanuvchi klaviatura orqali bitta qator matn kiritadi. Matnda bo‘sh joy, tinish belgisi, raqam va turli belgilar bo‘lishi mumkin.

**Dastur bajaradigan amallar:**

- Matnni tahlil qilish.
- So‘z yoki iborani qidirish.
- So‘z yoki iborani almashtirish.
- Chetki bo‘sh joylarni olib tashlash.
- Joriy matnni ekranga chiqarish.

**Chiqish ma’lumoti:** matnning statistik hisoboti, qidiruv natijasi, almashtirishlar soni va yangilangan matn.

Foydalanuvchi menyudan 0 qiymatini tanlaganda dastur yakunlanadi. Noto‘g‘ri menyu tanlovi kiritilsa, xato xabari chiqarilib, menyu yana ko‘rsatiladi.

### 10.2. Dastur arxitekturasi va funksiyalarni rejalashtirish

Loyiha bitta manba faylida joylashtiriladi, biroq vazifalar alohida funksiyalarga bo‘linadi. Bu yondashuv kodni tushunish, tekshirish va keyinchalik boshqa fayllarga ajratishni osonlashtiradi.

| Funksiya yoki tuzilma  | Vazifasi                                                       |
| ---------------------- | -------------------------------------------------------------- |
| TextStats              | Matn statistikasi natijalarini saqlaydi                        |
| isSentenceTerminator() | Gap yakunlovchi belgilarni tekshiradi                          |
| countWords()           | Bo‘sh joy bilan ajratilgan tokenlarni sanaydi                  |
| countSentences()       | Gaplar sonini soddalashtirilgan qoida bilan hisoblaydi         |
| analyzeText()          | Matn statistikasi va belgilar tasnifini hisoblaydi             |
| printReport()          | Hisobotni ekranga chiqaradi                                    |
| countOccurrences()     | Qidiruv iborasining uchrashuvlarini sanaydi                    |
| searchText()           | Birinchi uchrashuv va umumiy sonni chiqaradi                   |
| replaceAll()           | Matndagi barcha mos iboralarni almashtiradi                    |
| trimEdges()            | Satrning chetki bo‘sh joylarini olib tashlaydi                 |
| main()                 | Kirishni qabul qiladi va menyu orqali funksiyalarni boshqaradi |

Funksiyalar uchun parametr uzatish usuli vazifaga qarab tanlangan:

- Matnni o‘qiydigan funksiyalar const string& orqali parametr qabul qiladi.
- Asl matnni o‘zgartiradigan trimEdges() va replaceAll() funksiyalari string& orqali ishlaydi.
- analyzeText() natijani TextStats tuzilmasi ko‘rinishida qiymat sifatida qaytaradi.
- Hisobotni chiqarish funksiyasi hisob natijalarini foydalanuvchiga ko‘rsatadi.

replaceAll() funksiyasi target va replacement argumentlarini o‘zgartirishdan oldin nusxalaydi. Bu argumentlar tasodifan o‘zgartirilayotgan text satrining o‘ziga bog‘langan holatda ham manba qiymatlarini saqlashga yordam beradi.

### 10.3. Matnni qabul qilish va statistikani hisoblash

**Foydalanuvchidan matn qabul qilish**

Matn bir nechta so‘zdan iborat bo‘lishi mumkinligi sababli cin >> text emas, getline() ishlatiladi.

```cpp
using namespace std;
string text;

cout << "Matnni kiriting: ";
getline(cin, text);
```

getline() foydalanuvchi Enter bosguncha butun qatorni o‘qiydi. Shu sababli matndagi probellar saqlanadi.

Loyiha foydalanuvchidan matnni dastur boshlanishida bir marta qabul qiladi. Keyingi menyu amallari shu matn ustida bajariladi. Almashtirish yoki trimEdges() bajarilgandan keyin yangilangan qiymat main() doirasidagi text obyektida saqlanadi.

Kiritish oqimi muvaffaqiyatsiz bo‘lsa, dastur xato xabarini chiqarib yakunlanadi. Menyuning har bir tanlovi ham getline() bilan o‘qiladi, shuning uchun cin va getline() o‘rtasidagi qolib ketgan yangi qator muammosi yuzaga kelmaydi.

**Belgilar, so‘zlar va gaplar sonini aniqlash**

Matn tahlilida bir nechta turli hisoblash qoidalari bor. Ushbu loyihada ular aniq belgilangan.

**Baytlar soni:** std::string::size() orqali aniqlanadi. Bu qiymat UTF-8 matnida ko‘rinadigan belgilar soniga teng bo‘lishi shart emas.

**So‘zlar soni:** istringstream yordamida bo‘sh joy bilan ajratilgan tokenlar sanaladi. Masalan, "Salom, dunyo!" ikkita token hisoblanadi. Vergul va undov belgisi token tarkibida qoladi.

**Gaplar soni:** nuqta, undov va so‘roq belgilaridan iborat ketma-ketlik gap yakunlovchi belgi sifatida qaraladi. Ketma-ket "!!!" belgilar guruhi bitta yakunlovchi guruh deb hisoblanadi. Agar matn oxirida tinish belgisisiz mazmunli qism qolsa, u ham bitta yakuniy gap sifatida sanaladi.

Bu soddalashtirilgan qoidadir. U qisqartmalar, o‘nlik kasrlar, iqtiboslar va tilga xos murakkab tinish qoidalarini to‘liq tahlil qilmaydi.

**Harflar, raqamlar va bo‘sh joylarni tahlil qilish**

Matndagi har bir bayt unsigned char sifatida ko‘rib chiqiladi. So‘ng cctype funksiyalari yordamida quyidagi toifalar aniqlanadi:

- ASCII harflari — isalpha();
- raqamlar — isdigit();
- bo‘sh joylar — isspace();
- tinish belgilari — ispunct();
- yuqoridagi toifalarga kirmagan baytlar — boshqa baytlar.

cctype funksiyalariga manfiy char uzatish xavfli bo‘lishi mumkin. Shu sababli kodda belgilar unsigned char sifatida qayta ishlanadi.

UTF-8 matnidagi milliy harflar bir nechta baytdan iborat bo‘lishi mumkin. Ushbu loyiha ularni Unicode harfi sifatida tasniflamaydi; ASCII toifalariga kirmagan baytlarni boshqa baytlar hisobiga qo‘shadi. Shu sababli hisobotda "harflar" emas, "ASCII harflari" deb yoziladi.

### 10.4. Qidirish, almashtirish va natijalarni chiqarish

**Berilgan so‘z yoki iborani qidirish**

Qidiruv uchun std::string::find() metodidan foydalaniladi. U birinchi moslikning boshlanish indeksini qaytaradi.

```cpp
using namespace std;
const string::size_type first = text.find(query);

if (first == string::npos) {
    cout << "Ibora topilmadi.\n";
}
```

Agar natija std::string::npos bo‘lsa, qidiruv iborasi topilmagan bo‘ladi. Nol indeksni topilmagan natija deb qabul qilish mumkin emas, chunki moslik satrning boshida ham joylashishi mumkin.

Uchrashuvlar soni sikl yordamida hisoblanadi. Ushbu loyihada ustma-ust tushmaydigan uchrashuvlar sanaladi. Har bir topilgan moslikdan keyin keyingi qidiruv pozitsiyasi qidiruv iborasi uzunligiga oshiriladi.

Bo‘sh qidiruv iborasi alohida tekshiriladi. Bo‘sh ibora uchun qidiruv bajarilmaydi va xabar chiqariladi.

Indeks baytlar bo‘yicha hisoblanadi. UTF-8 matnida u foydalanuvchi ko‘radigan belgining tartib raqami bo‘lmasligi mumkin.

**Matnning belgilangan qismini almashtirish**

Almashtirish uchun std::string::find() va std::string::replace() metodlari birgalikda qo‘llanadi.

Algoritm:

1. Qidiruv iborasi bo‘sh emasligini tekshirish.
2. Qidiruv va almashtirish matnlarini nusxalab olish.
3. find() orqali keyingi moslikni qidirish.
4. Moslik topilsa, replace() yordamida almashtirish.
5. Almashtirilgan uchrashuvlar sonini oshirish.
6. Keyingi qidiruvni yangi matndagi almashtirilgan qismdan keyin davom ettirish.
7. Moslik qolmaguncha siklni davom ettirish.

Almashtirish matni bo‘sh bo‘lsa, topilgan qism o‘chiriladi. Qidiruv iborasi bo‘sh bo‘lsa, funksiya hech narsani o‘zgartirmaydi. Almashtirilgan yangi matn ichidan yana qidiruvni boshlamaslik uchun pozitsiya replacement uzunligiga oshiriladi. Shu sababli dastur o‘zi qo‘shgan matnni qaytadan qayta ishlamaydi.

Bu loyihada uchrashuvlar ustma-ust tushmaydigan tartibda almashtiriladi.

**Natijalarni tartibli shaklda chiqarish**

Dastur quyidagi menyuni taklif qiladi:

```text
1. Matnni tahlil qilish
2. So'z yoki iborani qidirish
3. So'z yoki iborani almashtirish
4. Chetki bo'sh joylarni olib tashlash
5. Joriy matnni chiqarish
0. Dasturdan chiqish
```

Har bir tanlov alohida funksiya yoki aniq kod bloki orqali boshqariladi. Tahlil hisoboti quyidagilarni o‘z ichiga oladi:

- matnning o‘zi;
- hajm, bayt;
- so‘zlar soni;
- soddalashtirilgan gaplar soni;
- ASCII harflari;
- raqamlar;
- bo‘sh joy belgilari;
- tinish belgilari;
- boshqa baytlar.

Qidiruvda birinchi uchrashuv indeksi va jami uchrashuvlar soni chiqadi. Almashtirishda nechta moslik o‘zgartirilgani hamda yangilangan matn ko‘rsatiladi.

### 10.5. To‘liq dastur kodi va uning bajarilish natijasi

Quyidagi kod loyihaning to‘liq ishlaydigan C++17 versiyasidir. Uni main.cpp nomi bilan saqlash va yuqoridagi kompilyatsiya buyrug‘i bilan ishga tushirish mumkin.

**To‘liq dastur kodi:**

```cpp
#include <cctype>
#include <cstddef>
#include <iostream>
#include <sstream>
#include <string>
using namespace std;

struct TextStats {
    size_t byteCount = 0;
    size_t wordCount = 0;
    size_t sentenceCount = 0;
    size_t asciiLetterCount = 0;
    size_t digitCount = 0;
    size_t whitespaceCount = 0;
    size_t punctuationCount = 0;
    size_t otherByteCount = 0;
};

bool isSentenceTerminator(unsigned char ch) {
    return ch == '.' || ch == '!' || ch == '?';
}

size_t countWords(const string& text) {
    istringstream input(text);
    string word;
    size_t count = 0;

    while (input >> word) {
        ++count;
    }
    return count;
}

size_t countSentences(const string& text) {
    size_t count = 0;
    bool hasContent = false;
    bool inTerminatorRun = false;

    for (unsigned char ch : text) {
        if (isSentenceTerminator(ch)) {
            if (hasContent && !inTerminatorRun) {
                ++count;
                hasContent = false;
            }
            inTerminatorRun = true;
        } else if (!isspace(ch)) {
            hasContent = true;
            inTerminatorRun = false;
        }
    }

    if (hasContent) {
        ++count;
    }
    return count;
}

TextStats analyzeText(const string& text) {
    TextStats stats;
    stats.byteCount = text.size();
    stats.wordCount = countWords(text);
    stats.sentenceCount = countSentences(text);

    for (unsigned char ch : text) {
        if (isalpha(ch)) {
            ++stats.asciiLetterCount;
        } else if (isdigit(ch)) {
            ++stats.digitCount;
        } else if (isspace(ch)) {
            ++stats.whitespaceCount;
        } else if (ispunct(ch)) {
            ++stats.punctuationCount;
        } else {
            ++stats.otherByteCount;
        }
    }
    return stats;
}

void printReport(const string& text) {
    const TextStats stats = analyzeText(text);

    cout << "\n--- MATN TAHLILI ---\n";
    cout << "Matn: " << text << '\n';
    cout << "Hajmi (bayt): " << stats.byteCount << '\n';
    cout << "So'zlar (bo'shliq bilan ajratilgan): "
              << stats.wordCount << '\n';
    cout << "Gaplar (soddalashtirilgan hisob): "
              << stats.sentenceCount << '\n';
    cout << "ASCII harflari: " << stats.asciiLetterCount << '\n';
    cout << "Raqamlar: " << stats.digitCount << '\n';
    cout << "Bo'sh joy belgilar: " << stats.whitespaceCount << '\n';
    cout << "Tinish belgilari: " << stats.punctuationCount << '\n';
    cout << "Boshqa baytlar: " << stats.otherByteCount << '\n';
}

size_t countOccurrences(const string& text,
                             const string& query) {
    if (query.empty()) {
        return 0;
    }

    size_t count = 0;
    string::size_type position = 0;

    while ((position = text.find(query, position)) != string::npos) {
        ++count;
        position += query.size(); // Ustma-ust tushmaydigan mosliklar.
    }
    return count;
}

void searchText(const string& text, const string& query) {
    if (query.empty()) {
        cout << "Qidiruv iborasi bo'sh bo'lmasligi kerak.\n";
        return;
    }

    const string::size_type first = text.find(query);
    if (first == string::npos) {
        cout << "Ibora topilmadi.\n";
        return;
    }

    cout << "Birinchi uchrashuv indeksi (bayt): " << first << '\n';
    cout << "Uchrashuvlar soni (ustma-ust tushmaydigan): "
              << countOccurrences(text, query) << '\n';
}

size_t replaceAll(string& text,
                       const string& target,
                       const string& replacement) {
    // Nusxalar target/replacement text bilan alias bo'lsa ham xavfsizlikni saqlaydi.
    const string needle = target;
    const string inserted = replacement;

    if (needle.empty()) {
        return 0;
    }

    size_t count = 0;
    string::size_type position = 0;

    while ((position = text.find(needle, position)) != string::npos) {
        text.replace(position, needle.size(), inserted);
        ++count;
        position += inserted.size();
    }
    return count;
}

void trimEdges(string& text) {
    const string::size_type first =
        text.find_first_not_of(" \t\r\n");

    if (first == string::npos) {
        text.clear();
        return;
    }

    const string::size_type last =
        text.find_last_not_of(" \t\r\n");

    text = text.substr(first, last - first + 1);
}

int main() {
    string text;

    cout << "Tahlil qilinadigan matnni bir qatorda kiriting:\n> ";
    if (!getline(cin, text)) {
        cerr << "Kiritish oqimini o'qib bo'lmadi.\n";
        return 1;
    }

    while (true) {
        cout << "\n--- MENYU ---\n"
                  << "1. Matnni tahlil qilish\n"
                  << "2. So'z yoki iborani qidirish\n"
                  << "3. So'z yoki iborani almashtirish\n"
                  << "4. Chetki bo'sh joylarni olib tashlash\n"
                  << "5. Joriy matnni chiqarish\n"
                  << "0. Dasturdan chiqish\n"
                  << "Tanlov: ";

        string choice;
        if (!getline(cin, choice)) {
            break;
        }

        if (choice == "1") {
            printReport(text);
        } else if (choice == "2") {
            string query;
            cout << "Qidiriladigan ibora: ";
            if (!getline(cin, query)) {
                break;
            }
            searchText(text, query);
        } else if (choice == "3") {
            string target;
            string replacement;

            cout << "Almashtiriladigan ibora: ";
            if (!getline(cin, target)) {
                break;
            }
            cout << "Yangi ibora: ";
            if (!getline(cin, replacement)) {
                break;
            }

            if (target.empty()) {
                cout << "Qidiruv iborasi bo'sh bo'lmasligi kerak.\n";
            } else {
                const size_t replaced =
                    replaceAll(text, target, replacement);

                cout << "Almashtirilgan uchrashuvlar: "
                          << replaced << '\n';
                cout << "Yangi matn: " << text << '\n';
            }
        } else if (choice == "4") {
            trimEdges(text);
            cout << "Tozalangan matn: [" << text << "]\n";
        } else if (choice == "5") {
            cout << "Joriy matn: " << text << '\n';
        } else if (choice == "0") {
            cout << "Dastur yakunlandi.\n";
            break;
        } else {
            cout << "Noto'g'ri tanlov. Qayta urinib ko'ring.\n";
        }
    }

    return 0;
}
```

**Dasturni kompilyatsiya qilish**

Manba fayli main.cpp nomi bilan saqlangandan keyin terminalda quyidagi buyruq bajariladi:

```bash
g++ -std=c++17 -Wall -Wextra -pedantic main.cpp -o text_analyzer
./text_analyzer
```

Windows muhitida kompilyator yaratgan bajariluvchi fayl nomi va uni ishga tushirish buyrug‘i ishlatilayotgan muhitga qarab farq qilishi mumkin.

**Sinov uchun kiritish**

Quyidagi matnni kiriting:

```text
C++ satrlar bilan ishlash! C++ juda qulay. Matn tahlili 2026-yilda.
```

Keyin menyudan navbat bilan quyidagi amallarni tanlang:

- 1 — matnni tahlil qilish;
- 2 — qidiruv iborasi sifatida C++ kiritish;
- 3 — C++ ni string bilan almashtirish;
- 1 — yangilangan matnni qayta tahlil qilish;
- 0 — dasturdan chiqish.

**GCC 14.2, C++17 muhitida tekshirilgan bajarilish natijasining asosiy qismi:**

```text
--- MATN TAHLILI ---
Matn: C++ satrlar bilan ishlash! C++ juda qulay. Matn tahlili 2026-yilda.
Hajmi (bayt): 67
So'zlar (bo'shliq bilan ajratilgan): 10
Gaplar (soddalashtirilgan hisob): 3
ASCII harflari: 46
Raqamlar: 4
Bo'sh joy belgilar: 9
Tinish belgilari: 8
Boshqa baytlar: 0

Qidiriladigan ibora: C++
Birinchi uchrashuv indeksi (bayt): 0
Uchrashuvlar soni (ustma-ust tushmaydigan): 2

Almashtiriladigan ibora: C++
Yangi ibora: string
Almashtirilgan uchrashuvlar: 2
Yangi matn: string satrlar bilan ishlash! string juda qulay. Matn tahlili 2026-yilda.

--- MATN TAHLILI ---
Matn: string satrlar bilan ishlash! string juda qulay. Matn tahlili 2026-yilda.
Hajmi (bayt): 83
So'zlar (bo'shliq bilan ajratilgan): 10
Gaplar (soddalashtirilgan hisob): 3
ASCII harflari: 62
Raqamlar: 4
Bo'sh joy belgilar: 9
Tinish belgilari: 8
Boshqa baytlar: 0

Dastur yakunlandi.
```

**Natijani tahlil qilish:** dastlabki matn 67 baytdan iborat. Bo‘sh joy bilan ajratilgan 10 ta token, soddalashtirilgan hisob bo‘yicha 3 ta gap, 46 ta ASCII harfi va 4 ta raqam mavjud. C++ iborasi ikki marta topildi va ikkala joyda string bilan almashtirildi. Almashtirishdan keyin matn 83 baytga uzaydi, so‘zlar soni va gaplar soni esa o‘zgarmadi.

### 10.6. Dasturni sinash, xatolarni aniqlash va takomillashtirish

Dastur faqat bitta odatiy matn bilan emas, balki bo‘sh, noto‘g‘ri va chegaraviy holatlar bilan ham tekshirilishi kerak.

**Sinov holatlari**

| №  | Sinov ma’lumoti yoki amal         | Kutiladigan natija                                            |
| -- | --------------------------------- | ------------------------------------------------------------- |
| 1  | Bo‘sh satr kiritish               | Bayt, so‘z, gap va toifalar soni 0                            |
| 2  | Faqat bo‘sh joylardan iborat satr | So‘zlar soni 0; trimEdges() dan keyin bo‘sh satr              |
| 3  | Matnda qidiruv iborasi yo‘q       | "Ibora topilmadi" xabari                                      |
| 4  | Bo‘sh qidiruv iborasi             | Qidiruv bajarilmasligi va xabar chiqarilishi                  |
| 5  | Bir xil iboraning takrorlanishi   | Barcha ustma-ust tushmaydigan uchrashuvlar sanalishi          |
| 6  | Almashtirish matni bo‘sh          | Topilgan qismlar o‘chirilishi                                 |
| 7  | Qidiruv iborasi bo‘sh             | Almashtirish bajarilmasligi                                   |
| 8  | Noto‘g‘ri menyu tanlovi           | Xato xabari va menyuning qayta chiqishi                       |
| 9  | Tinish belgisiz matn              | Oxirgi mazmunli qism bitta gap sifatida sanalishi             |
| 10 | UTF-8 maxsus harflari mavjud matn | Baytlar soni ko‘rsatilishi, ASCII tasnifi cheklovi saqlanishi |

**Chegara holatlari bo‘yicha tekshiruv**

Qo‘shimcha sinovda quyidagi matn ishlatildi:

```text
   Hello   world!!!
```

4-menyu amali chetki bo‘sh joylarni olib tashladi:

```text
Tozalangan matn: [Hello   world!!!]
```

Keyin "missing" iborasi qidirilganda:

```text
Ibora topilmadi.
```

"l" belgisi bo‘sh satr bilan almashtirilganda uchta moslik o‘chirildi:

```text
Almashtirilgan uchrashuvlar: 3
Yangi matn: Heo   word!!!
```

Bu sinovlar trimEdges(), qidiruvning topilmagan holati va bo‘sh almashtirish matni bilan ishlash to‘g‘ri bajarilishini tasdiqlaydi.

**Dasturdagi muhim cheklovlar**

1. **So‘zlarni aniqlash:** so‘zlar bo‘sh joy bilan ajratilgan token sifatida hisoblanadi. Tinish belgilarining so‘z tarkibidan ajratilishi bajarilmaydi.
2. **Gaplarni aniqlash:** nuqta, undov va so‘roq belgilaridan foydalanadigan soddalashtirilgan qoida qo‘llanadi. Qisqartmalar va kasr sonlari noto‘g‘ri qo‘shimcha gap sifatida hisoblanishi mumkin.
3. **Belgilar tasnifi:** harflarni hisoblash ASCII doirasida bajariladi. UTF-8 kod nuqtalari Unicode qoidalari bilan dekodlanmaydi.
4. **Qidiruv:** std::string::find() registrga sezgir. C++ va c++ turlicha matn sifatida qabul qilinadi.
5. **Qidiruv indekslari:** indekslar baytlar bo‘yicha hisoblanadi; Unicode belgilarining tartib raqami emas.
6. **Bo‘sh joylarni tozalash:** trimEdges() probel, tab, CR va LF belgilarini hisobga oladi; barcha Unicode bo‘shliqlarini emas.
7. **Almashtirish tartibi:** uchrashuvlar ustma-ust tushmaydigan shaklda almashtiriladi. Yangi kiritilgan almashtirish matni ichidan takroran qidiruv boshlanmaydi.

**Dasturni takomillashtirish yo‘nalishlari**

Loyihaning keyingi versiyalarida quyidagi imkoniyatlarni qo‘shish mumkin:

- Matnni bir nechta qator ko‘rinishida qabul qilish va fayldan o‘qish.
- Tinish belgilarini tokenlardan ajratish orqali so‘zlarni aniqroq sanash.
- O‘zbek va boshqa tillarga mos Unicode harf tasnifi va registr o‘zgartirish.
- Unicode normalizatsiyasi va grafema klasterlarini sanash.
- Katta-kichik harfni farqlamaydigan qidiruv rejimi.
- Qidiruvda ustma-ust tushadigan mosliklarni ham hisoblash.
- Almashtirishdan oldin foydalanuvchiga topilgan uchrashuvlar ro‘yxatini ko‘rsatish.
- Matnni faylga saqlash va keyin qayta yuklash.
- Dastur funksiyalarini alohida .h va .cpp fayllariga ajratish.
- Birlik testlari (unit tests) va avtomatlashtirilgan sinovlarni qo‘shish.

**Diqqat: keng tarqalgan xatolar va ularning yechimlari**

1. **Butun matn o‘rniga faqat bitta so‘zni o‘qish.** Bo‘sh joyli matn uchun getline() ishlating.
2. **Bo‘sh qidiruv iborasini qabul qilish.** find() siklidan oldin query.empty() ni tekshiring.
3. **npos ni indeks sifatida ishlatish.** Har bir qidiruvdan keyin natijani std::string::npos bilan taqqoslang.
4. **Almashtirish siklida pozitsiyani noto‘g‘ri yangilash.** Yangi matnni qayta-qayta topib cheksiz siklga tushmaslik uchun replacement uzunligini hisobga oling.
5. **Almashtirish matni bo‘sh bo‘lishi mumkinligini unutish.** Bu holat o‘chirish amali sifatida to‘g‘ri boshqarilishi kerak.
6. **Hisobotda baytlar sonini belgilar soni deb ko‘rsatish.** UTF-8 uchun size() baytlar sonidir; hisobotda aynan shu nom ishlatilsin.
7. **cctype funksiyalariga signed char uzatish.** Belgini unsigned char ga aylantiring.
8. **Bo‘sh matn holatini hisobga olmaslik.** countWords(), countSentences(), trimEdges() va qidiruv funksiyalari bo‘sh satrda ham to‘g‘ri ishlashi kerak.
9. **Barcha nuqta belgilarini gap yakuni deb qabul qilish.** Soddalashtirilgan algoritm qisqartma va kasrlarni noto‘g‘ri sanashi mumkin; bu cheklovni hujjatlashtiring.
10. **Barcha funksiyalarni main() ichiga yozish.** Kodni vazifalar bo‘yicha mustaqil funksiyalarga ajrating.
11. **Asl matn va vaqtinchalik nusxalarni chalkashtirish.** O‘zgartirish kerak bo‘lgan parametrni havola orqali qabul qiling.
12. **UTF-8 matnni ASCII algoritmlari bilan to‘liq tahlil qilishga urinish.** Unicode kutubxonasi va dekodlash mexanizmlaridan foydalaning.

### 10.7. Mustaqil kompleks topshiriqlar

Quyidagi topshiriqlar Matn tahlilchisi loyihasini kengaytirish orqali butun mavzu bo‘yicha olingan bilimlarni birgalikda qo‘llashga mo‘ljallangan.

**1-topshiriq. Ikki matnni solishtirish**

Dasturga ikkinchi qator matn kiritish imkoniyatini qo‘shing. Birinchi va ikkinchi matnning statistik ko‘rsatkichlarini alohida chiqaring.

**2-topshiriq. So‘zlarni aniqroq sanash**

countWords() funksiyasini takomillashtiring: vergul, nuqta, ikki nuqta va nuqtali vergul token boshida yoki oxirida bo‘lsa, ularni hisobga olmasdan so‘zlarni sanang. Bunda Unicode cheklovini izohlang.

**3-topshiriq. Registrni farqlamaydigan qidiruv**

Qidiruvga katta-kichik harflarni farqlamaydigan rejim qo‘shing. ASCII doirasida ikkala matnni bir xil registrga o‘tkazib qidiring.

**4-topshiriq. Ustma-ust tushadigan mosliklar**

Qidiruv algoritmiga ustma-ust tushadigan mosliklarni hisoblash rejimini qo‘shing. Masalan, "banana" satrida "ana" ning mos boshlanish pozitsiyalarini tekshiring.

**5-topshiriq. Bo‘sh joylarni normallashtirish**

Chetki bo‘sh joylardan tashqari, matn ichidagi ketma-ket probel va tab belgilarini bittaga qisqartirish funksiyasini qo‘shing.

**6-topshiriq. Fayldan o‘qish va natijani saqlash**

Matnni fayldan o‘qish va natijani boshqa faylga saqlash imkoniyatini yarating. Fayl ochilmagan holatni tekshiring.

**Topshiriqlarni bajarish talabi:** har bir funksiya uchun kirish va chiqish shartlarini yozing. Bo‘sh va chegaraviy matnlar bilan sinov o‘tkazing. Qidiruv va almashtirishda npos hamda bo‘sh ibora holatlarini boshqaring. Baytlar sonini Unicode belgilar soni bilan aralashtirmang. Dastur C++17 standartida ogohlantirishlarsiz kompilyatsiya qilinsin.

### 10.8. Yakuniy nazorat savollari

1. Matn tahlilchisi loyihasining asosiy vazifasi nimadan iborat?
2. Nima sababdan foydalanuvchi matnini qabul qilishda getline() ishlatildi?
3. countWords() funksiyasi so‘z tushunchasini qanday belgilaydi?
4. find() qidiruv natijasini qanday tekshirish kerak?
5. countOccurrences() funksiyasida uchrashuvlar qanday tartibda sanaladi?
6. Dasturning UTF-8 bo‘yicha qanday cheklovlari bor?

### Bob bo‘yicha xulosa

Ushbu bobda oldingi boblarda o‘rganilgan C++ satr imkoniyatlari yagona amaliy loyiha — Matn tahlilchisi dasturida birlashtirildi. Dastur foydalanuvchidan matn qabul qiladi, statistik ko‘rsatkichlarni hisoblaydi, belgilarni toifalarga ajratadi, qidiruv bajaradi, matn qismlarini almashtiradi va chetki bo‘sh joylarni olib tashlaydi.

Loyihada string, getline(), size(), find(), replace(), find_first_not_of(), find_last_not_of(), substr(), istringstream va cctype funksiyalaridan foydalanildi. Parametr uzatishda const havola va o‘zgartiruvchi havola vazifaga mos tanlandi, natijalar TextStats tuzilmasi orqali qaytarildi.

Dastur alohida funksiyalarga bo‘lingani uchun uni sinash va takomillashtirish oson. Bo‘sh qidiruv iborasi, topilmagan matn, bo‘sh almashtirish, noto‘g‘ri menyu tanlovi va chetki bo‘sh joylar kabi holatlar hisobga olindi.

Loyiha C++17 muhitida kompilyatsiya qilindi va testdan o‘tkazildi. Uning asosiy cheklovi — to‘liq Unicode tahlilini bajarmasligi. Bu cheklov matn tahlilchisi prototipi uchun ochiq ko‘rsatildi va keyingi takomillashtirish yo‘nalishlari belgilandi.
