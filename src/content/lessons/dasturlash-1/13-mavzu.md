---
title: "Istisnolarni qayta ishlash"
subtitle: "try, catch, throw"
course: "dasturlash-1"
kind: "mavzu"
number: 13
slug: "13-mavzu"
notionId: "33abf1d8-d31f-8168-ba3a-db11a7712cd8"
updated: "2026-11-26T05:39:00.000Z"
---

### Mundarija

1. Dasturdagi xatolar va ularni bildirish usullari — xato turlari, qaytarish kodi va maxsus qiymat usullari, ularning kamchiliklari, istisno g‘oyasi.
2. `try`, `throw` va `catch` — asosiy sintaksis, boshqaruv oqimi, bir nechta `catch`, `catch(...)`, turlarning mos kelishi, ushlanmagan istisno va `terminate`.
3. Istisnoning tarqalishi va stekning bo‘shatilishi — funksiyalar zanjiri bo‘ylab tarqalish, stek kadrlari, qayta otish (`throw;`), ichma-ich `try`, istisnoning narxi.
4. Standart istisnolar — `<stdexcept>`, istisnolar ierarxiyasi, `what()`, `logic_error` va `runtime_error` oilalari, `catch` tartibi, `const&` bilan ushlash.
5. Kutubxona funksiyalari otadigan istisnolar — `vector::at`, `string::at`, `substr`, `stoi`/`stod`, `new` va `bad_alloc`, `length_error`.
6. Foydalanuvchi kiritishini tekshirish — `cin` xato holati, `clear()` va `ignore()`, `getline` va `stoi` bilan xavfsiz o‘qish, istisno yoki `if`.
7. Istisnolar va xotira — `new`/`delete` bilan xotira sizishi, vektor bilan xavfsiz yechim, `noexcept`, istisnolarni ishlatish qoidalari.
8. Kompleks amaliy loyiha: “Bank hisobi” — xatolarni funksiyalarda aniqlash va `main` da qayta ishlash, to‘liq kod, sinash, mustaqil kompleks topshiriqlar va yakuniy nazorat savollari.

---

## 1-bob. Dasturdagi xatolar va ularni bildirish usullari

### Bobning maqsadi

Ushbu bobda dasturda uchraydigan xatolar turlari va istisnolardan oldin qo‘llanib kelgan xato bildirish usullari ko‘rib chiqiladi. Qaytarish kodi va “maxsus qiymat” usullari real misollarda sinab ko‘riladi, ularning kamchiliklari aniqlanadi va istisnolar mexanizmi qaysi muammoni hal qilish uchun yaratilgani tushuntiriladi.

Bob yakunida talaba kompilyatsiya, bajarilish vaqtidagi va mantiqiy xatolarni farqlay olishi, funksiyadan xatoni qaytarish kodi orqali bildira olishi, bu usulning uchta asosiy kamchiligini ayta olishi hamda istisnolar g‘oyasini o‘z so‘zlari bilan tushuntira olishi kerak.

### 1.1. Dasturdagi xatolar turlari

Dasturchi duch keladigan xatolarni uch guruhga ajratish mumkin:

| Xato turi                 | Qachon aniqlanadi                                       | Misol                                                                             |
| ------------------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Kompilyatsiya xatosi      | dastur kompilyatsiya qilinayotganda                     | nuqtali vergul unutilgan, e’lon qilinmagan o‘zgaruvchi                            |
| Bajarilish vaqtidagi xato | dastur ishlayotganda, ma’lum sharoitda                  | nolga bo‘lish, son o‘rniga harf kiritilishi, fayl topilmasligi, xotira yetmasligi |
| Mantiqiy xato             | ko‘pincha umuman aniqlanmaydi, natija noto‘g‘ri chiqadi | `<` o‘rniga `<=` yozilgan, formula noto‘g‘ri                                      |

Kompilyatsiya xatolarini kompilyator topadi, mantiqiy xatolarni esa sinov va diqqat bilan o‘qish orqali dasturchi topadi. Ushbu mavzu ikkinchi guruhga — **bajarilish vaqtidagi xatolarga** bag‘ishlangan. Ularning o‘ziga xosligi shundaki, kod to‘g‘ri yozilgan bo‘lsa ham, xato tashqi sharoitga bog‘liq: foydalanuvchi nima kiritadi, disk to‘lganmi, operatsion tizim xotira beradimi. Bunday holatlarni oldindan yo‘qotib bo‘lmaydi, ularni faqat **aniqlash va to‘g‘ri qayta ishlash** mumkin.

Xatoni aniqlagan joy bilan uni qayta ishlay oladigan joy ko‘pincha har xil bo‘ladi. Masalan, bo‘lish funksiyasi maxrajning nolga tengligini aniqlaydi, lekin foydalanuvchiga nima deyish yoki qayta so‘rash kerakmi — buni `main` biladi. Demak, xato haqidagi xabarni aniqlangan joydan qayta ishlanadigan joyga **yetkazish** kerak. Bu bobda shuni qanday qilish mumkinligini ko‘ramiz.

### 1.2. Qaytarish kodi orqali xatoni bildirish

Eng qadimgi usul: funksiya o‘z ishini bajarganmi yoki yo‘qmi, shuni bildiruvchi son (**holat kodi**) qaytaradi. Haqiqiy natija esa havola parametri orqali beriladi (6-mavzu). C tilining standart kutubxonasi va ko‘plab operatsion tizim funksiyalari hozir ham shunday ishlaydi.

**1-misol. Holat kodi qaytaradigan bo‘lish funksiyasi**

```cpp
#include <iostream>
using namespace std;

// Natija havola orqali qaytariladi, funksiyaning o'zi esa holat kodini qaytaradi:
// 0 - muvaffaqiyat, -1 - nolga bo'lish
int bolish(int a, int b, double& natija) {
    if (b == 0)
        return -1;
    natija = (double)a / b;
    return 0;
}

int main() {
    double n;
    if (bolish(10, 4, n) == 0)
        cout << "10 / 4 = " << n << endl;

    if (bolish(10, 0, n) != 0)
        cout << "Xato: nolga bo'lib bo'lmaydi" << endl;
    return 0;
}
```

Natija:

```text
10 / 4 = 2.5
Xato: nolga bo'lib bo'lmaydi
```

**Tahlil:** funksiya muvaffaqiyatda 0, nolga bo‘lishda −1 qaytaradi. Chaqiruvchi har safar qaytgan kodni tekshiradi va shunga qarab yo natijani ishlatadi, yo xato xabarini chiqaradi. Usul ishlaydi va tushunarli. Ammo natijani endi to‘g‘ridan-to‘g‘ri ifodada ishlatib bo‘lmaydi: `cout << bolish(10, 4)` deb yozish o‘rniga avval o‘zgaruvchi e’lon qilish, keyin kodni tekshirish kerak.

**Apparat darajasida:** x86-64 protsessorlarida funksiyaning qaytarish qiymati `rax` registrida uzatiladi. Kodni tekshirish — bitta taqqoslash va bitta shartli o‘tish buyrug‘i. Shuning uchun qaytarish kodi juda arzon usul. Uning muammosi tezlikda emas, balki ishonchlilikda.

### 1.3. “Maxsus qiymat” usuli va uning tuzoqlari

Ba’zan alohida holat kodi o‘rniga natijaning o‘zida “xato” ma’nosini beruvchi qiymat ishlatiladi. 12-mavzudagi `qidir` funksiyasi topilmasa −1 qaytargan edi. Bu usul qulay, lekin ikkita xavfli tuzog‘i bor.

**2-misol. Maxsus qiymatning noaniqligi va tekshirilmagan natija**

```cpp
#include <iostream>
#include <vector>
using namespace std;

// Bo'sh vektor uchun "maxsus qiymat" 0 qaytariladi
double ortacha(const vector<int>& v) {
    if (v.empty())
        return 0;                    // xato belgisi... yoki haqiqiy natija?
    double s = 0;
    for (int x : v) s += x;
    return s / v.size();
}

// Topilmasa -1 qaytaradi
int indeks(const vector<int>& v, int x) {
    for (size_t i = 0; i < v.size(); i++)
        if (v[i] == x) return i;
    return -1;
}

int main() {
    vector<int> a = {-3, 0, 3};
    vector<int> b;                   // bo'sh
    cout << "ortacha(a) = " << ortacha(a) << endl;
    cout << "ortacha(b) = " << ortacha(b) << endl;

    vector<int> c = {10, 20, 30};
    int k = indeks(c, 99);           // natija tekshirilmadi
    cout << "c[k] + 1 = " << c[k] + 1 << endl;
    return 0;
}
```

Natija:

```text
ortacha(a) = 0
ortacha(b) = 0
c[k] + 1 = 1
```

**Tahlil:** birinchi tuzoq — **noaniqlik**. `{-3, 0, 3}` ning o‘rtachasi haqiqatan 0. Bo‘sh vektor uchun ham 0 qaytdi. Natijaga qarab bu ikki holatni ajratib bo‘lmaydi: 0 ham to‘g‘ri javob, ham xato belgisi bo‘lishi mumkin.

Ikkinchi tuzoq — **tekshiruvni unutish**. `indeks` −1 qaytardi, lekin chaqiruvchi buni tekshirmadi va `c[-1]` ga murojaat qildi. Dastur to‘xtamadi va hech qanday xabar bermadi, faqat `1` degan ma’nosiz son chiqardi: bu blokdan oldingi xotiradagi tasodifiy qiymat. Xato jimgina dasturning keyingi qismlariga tarqaldi.

### 1.4. Qaytarish kodlarining kamchiliklari

Ikkala misoldan va real tajribadan kelib chiqadigan asosiy kamchiliklar:

1. **Xatoni e’tiborsiz qoldirish oson.** Kompilyator qaytgan kodni tekshirishga majburlamaydi. Bitta `if` unutilsa, xato jimgina tarqaladi.
2. **Asosiy mantiq “ifloslanadi”.** Har bir chaqiruvdan keyin tekshiruv yoziladi va dasturning asl vazifasi ko‘zdan yo‘qoladi.
3. **Chuqur chaqiruvlar zanjirida noqulay.** Agar xato uchinchi darajadagi funksiyada aniqlanib, faqat `main` da qayta ishlanishi kerak bo‘lsa, oradagi har bir funksiya kodni qabul qilib, yuqoriga qaytarishi shart:

```cpp
int uchinchi(...) { if (xato) return -1; ... return 0; }
int ikkinchi(...) { if (uchinchi(...) != 0) return -1; ... return 0; }
int birinchi(...) { if (ikkinchi(...) != 0) return -1; ... return 0; }
int main()        { if (birinchi(...) != 0) cout << "Xato"; }
```

1. **Natija uchun joy band bo‘ladi.** Qaytarish qiymati holat kodiga ketgani uchun haqiqiy natija havola parametri orqali beriladi yoki maxsus qiymat bilan aralashib ketadi.

### 1.5. Istisno g‘oyasi

C++ da bu muammolarning yechimi — **istisnolar** (exceptions). **Istisno** — dasturning normal ishini davom ettirib bo‘lmaydigan holat haqida xabar beruvchi obyekt. Mexanizm uchta kalit so‘zga tayanadi:

- `throw` — xato aniqlangan joyda istisnoni **otadi** (yuzaga chiqaradi);
- `try` — istisno chiqishi mumkin bo‘lgan kodni **kuzatuv** ostiga oladi;
- `catch` — otilgan istisnoni **ushlaydi** va qayta ishlaydi.

Istisno otilganda funksiya oddiy tarzda qaytmaydi: boshqaruv to‘g‘ridan-to‘g‘ri eng yaqin mos `catch` blokiga sakraydi, oradagi funksiyalar qolgan qismi bajarilmaydi. Shuning uchun:

- xatoni e’tiborsiz qoldirib bo‘lmaydi: ushlanmagan istisno dasturni to‘xtatadi (2.5-bo‘lim);
- asosiy mantiq va xatoni qayta ishlash alohida bloklarga ajraladi;
- oradagi funksiyalar xato haqida hech narsa yozmaydi, istisno ular orqali o‘zi o‘tadi (3-bob);
- funksiya o‘z natijasini odatdagidek `return` bilan qaytaradi.

**Muhim:** istisnolar qaytarish kodlarini butunlay almashtirmaydi. Ular **kamdan-kam uchraydigan, favqulodda** holatlar uchun mo‘ljallangan. Kutilgan, oddiy natijalar (masalan, “qidirilgan element yo‘q”) uchun oddiy qiymat qaytarish ko‘pincha to‘g‘riroq. Bu tanlov 6.4 va 7.4-bo‘limlarda batafsil muhokama qilinadi.

**Diqqat: keng tarqalgan xatolar**

- Funksiya qaytargan holat kodini tekshirmaslik.
- “Xato” belgisi sifatida natijaning haqiqiy qiymati bo‘lishi mumkin bo‘lgan sonni (0, −1) tanlash.
- Xatoni aniqlagan funksiyaning o‘zida `cout` bilan xabar chiqarib, chaqiruvchiga hech narsa bildirmaslik. Chaqiruvchi ish muvaffaqiyatli bo‘lgan deb davom etadi.
- Bajarilish vaqtidagi xatoni mantiqiy xato bilan adashtirish. Istisno mantiqiy xatoni tuzatmaydi, faqat bajarilish vaqtidagi favqulodda holatni bildiradi.

### Bob bo‘yicha xulosa

Bajarilish vaqtidagi xatolar dastur kodiga emas, tashqi sharoitga bog‘liq va ularni oldindan yo‘qotib bo‘lmaydi, faqat aniqlash va qayta ishlash mumkin. Xato odatda bir joyda aniqlanadi, boshqa joyda qayta ishlanadi, shuning uchun u haqidagi xabarni yetkazish kerak. Qaytarish kodi va maxsus qiymat usullari arzon va sodda, lekin xatoni e’tiborsiz qoldirish oson, maxsus qiymat haqiqiy natija bilan aralashib ketishi mumkin, chuqur chaqiruvlar zanjirida esa har bir funksiya kodni qo‘lda uzatishi kerak. Istisnolar bu muammolarni hal qiladi: xato `throw` bilan otiladi, `try` bilan kuzatiladi va `catch` bilan ushlanadi.

### Nazorat savollari

1. Kompilyatsiya, bajarilish vaqtidagi va mantiqiy xatolarning farqi nima? Har biriga misol keltiring.
2. Nega bajarilish vaqtidagi xatolarni oldindan butunlay yo‘qotib bo‘lmaydi?
3. Qaytarish kodi usulida haqiqiy natija qanday uzatiladi?
4. 2-misolda `ortacha` funksiyasi qaytargan 0 ning noaniqligi nimada?
5. Qaytarish kodlarining chuqur chaqiruvlar zanjiridagi kamchiligini tushuntiring.
6. Istisnolar mexanizmining uchta kalit so‘zi va ularning vazifasini ayting.

### Amaliy topshiriqlar

**1-topshiriq.** Kvadrat tenglama ildizlarini hisoblaydigan `int ildizlar(double a, double b, double c, double& x1, double& x2)` funksiyasini yozing. U ildizlar sonini (0, 1 yoki 2) qaytarsin, `a == 0` holatida esa −1 qaytarsin. `main` da barcha holatlarni tekshiring.

**2-topshiriq.** 2-misoldagi `ortacha` funksiyasini qaytarish kodi usuliga o‘tkazing: `bool ortacha(const vector<int>& v, double& natija)`. Ikkala vektor uchun natijalarni solishtiring.

**3-topshiriq.** 2-misolda `c[k]` o‘rniga `c.at(k)` yozib ko‘ring. Dastur o‘zini qanday tutdi? Natijani 12-mavzuning 3.1-bo‘limi bilan bog‘lab tushuntiring.

**4-topshiriq.** 1.4-bo‘limdagi uch darajali zanjirni to‘liq dastur sifatida yozing: `uchinchi` manfiy son kelganda xato qaytarsin. Har bir funksiyaga necha qator faqat xato uzatish uchun qo‘shilganini sanang.

**5-topshiriq.** O‘zingiz ilgari yozgan biror dasturdan (masalan, 8-mavzudagi saralash yoki 11-mavzudagi dinamik massiv) bajarilish vaqtida yuz berishi mumkin bo‘lgan uchta xato holatini toping va ular hozir qanday qayta ishlanayotganini yozing.

**6-topshiriq.** Quyidagi holatlarning qaysi biri kompilyatsiya, bajarilish vaqtidagi yoki mantiqiy xato ekanini aniqlang: (a) `int x = "5";`; (b) foydalanuvchi yosh o‘rniga “yigirma” deb kiritdi; (c) o‘rtacha qiymat `s / n` o‘rniga `s / (n - 1)` deb hisoblandi; (d) 10 GB massiv uchun xotira yetmadi.

## 2-bob. `try`, `throw` va `catch`

### Bobning maqsadi

Ushbu bobda istisnolar mexanizmining asosiy sintaksisi o‘rganiladi: istisnoni otish, kuzatish va ushlash. Istisno otilganda boshqaruv qanday yo‘l bilan harakatlanishi qadamma-qadam kuzatiladi, bir nechta `catch` bloki va universal `catch(...)` ko‘riladi, istisno ushlanmay qolganda nima sodir bo‘lishi real natija bilan ko‘rsatiladi.

Bob yakunida talaba `try`–`catch` konstruksiyasini to‘g‘ri yoza olishi, istisno otilgandan keyin qaysi qatorlar bajarilishi va qaysilari bajarilmasligini oldindan ayta olishi, `catch` blokining turi otilgan qiymat turiga qanday mos kelishini tushuntira olishi hamda ushlanmagan istisno dasturni qanday to‘xtatishini bilishi kerak.

### 2.1. Asosiy sintaksis

```cpp
try {
    // kuzatiladigan kod: bu yerda yoki bu yerdan chaqirilgan
    // funksiyalarda istisno otilishi mumkin
}
catch (tur1 nom1) {
    // tur1 turidagi istisnoni qayta ishlash
}
catch (tur2 nom2) {
    // tur2 turidagi istisnoni qayta ishlash
}
```

Istisno quyidagicha otiladi:

```cpp
throw ifoda;
```

`ifoda` istalgan turdagi qiymat bo‘lishi mumkin: `int`, `double`, satr literali, `string` va boshqalar. Amalda esa 4-bobda o‘rganiladigan standart istisno turlari ishlatiladi. Bu bobda soddalik uchun oddiy turlardan foydalanamiz.

Qoidalar:

- `try` blokidan keyin kamida bitta `catch` bloki bo‘lishi shart;
- `catch` bloklari `try` dan keyin darhol, ketma-ket yoziladi;
- `throw` `try` ichida to‘g‘ridan-to‘g‘ri yozilishi shart emas: u `try` ichidan chaqirilgan istalgan funksiyada bo‘lishi mumkin.

### 2.2. Istisno otilganda boshqaruv oqimi

**1-misol. Qaysi qatorlar bajariladi?**

```cpp
#include <iostream>
using namespace std;

double bolish(int a, int b) {
    if (b == 0)
        throw "Nolga bo'lib bo'lmaydi";   // istisno otiladi
    cout << "  bolish(): hisoblayapman" << endl;
    return (double)a / b;
}

void sinov(int a, int b) {
    cout << a << " / " << b << ":" << endl;
    try {
        cout << "  try boshlandi" << endl;
        double n = bolish(a, b);
        cout << "  natija = " << n << endl;
        cout << "  try tugadi" << endl;
    } catch (const char* xabar) {
        cout << "  catch: " << xabar << endl;
    }
    cout << "  try-catch dan keyin" << endl;
}

int main() {
    sinov(10, 4);
    sinov(10, 0);
    return 0;
}
```

Natija:

```text
10 / 4:
  try boshlandi
  bolish(): hisoblayapman
  natija = 2.5
  try tugadi
  try-catch dan keyin
10 / 0:
  try boshlandi
  catch: Nolga bo'lib bo'lmaydi
  try-catch dan keyin
```

**Tahlil:** ikki holatni qatorma-qator solishtiring.

- **Xato bo‘lmaganda** (`10 / 4`) `try` bloki oxirigacha bajarildi, `catch` bloki esa butunlay o‘tkazib yuborildi.
- **Xato bo‘lganda** (`10 / 0`) `throw` bajarilishi bilan `bolish` funksiyasining qolgan qismi (“hisoblayapman”), `try` blokining qolgan qismi (“natija”, “try tugadi”) bajarilmadi. Boshqaruv to‘g‘ridan-to‘g‘ri `catch` ga o‘tdi va otilgan qiymat `xabar` parametriga berildi.
- Ikkala holatda ham dastur `try`–`catch` dan keyingi qatordan odatdagidek davom etdi.

`throw` ni `return` ga o‘xshatish mumkin, lekin bitta katta farq bilan: `return` faqat bitta funksiyadan chiqadi va chaqiruvchiga qaytadi, `throw` esa mos `catch` topilguncha **qancha kerak bo‘lsa, shuncha funksiyadan** chiqib ketadi.

**Eslatma:** satr literali `"Nolga bo'lib bo'lmaydi"` ning turi `const char*` (9-mavzu), shuning uchun uni `catch (const char* xabar)` ushladi. Agar `catch (string xabar)` yozilsa, istisno ushlanmaydi: bu haqda 2.4-bo‘limda.

### 2.3. Bir nechta `catch` va `catch(...)`

Bitta `try` dan keyin turli turlar uchun bir nechta `catch` yozish mumkin. Istisno otilganda `catch` bloklari **yuqoridan pastga** tekshiriladi va turi mos kelgan **birinchi** blok bajariladi. Qolganlari o‘tkazib yuboriladi.

`catch(...)` (qavs ichida uchta nuqta) har qanday turdagi istisnoni ushlaydi. U har doim **eng oxirgi** bo‘lib yoziladi.

**2-misol. Turli turdagi istisnolarni ushlash**

```cpp
#include <iostream>
#include <string>
using namespace std;

void tekshir(int kod) {
    if (kod == 1) throw 404;                         // int
    if (kod == 2) throw string("Fayl topilmadi");    // string
    if (kod == 3) throw 2.5;                         // double
    cout << "Xato yo'q" << endl;
}

int main() {
    for (int kod = 0; kod <= 3; kod++) {
        cout << "kod = " << kod << ": ";
        try {
            tekshir(kod);
        } catch (int n) {
            cout << "int ushlandi: " << n << endl;
        } catch (const string& s) {
            cout << "string ushlandi: " << s << endl;
        } catch (...) {
            cout << "noma'lum turdagi istisno ushlandi" << endl;
        }
    }
    return 0;
}
```

Natija:

```text
kod = 0: Xato yo'q
kod = 1: int ushlandi: 404
kod = 2: string ushlandi: Fayl topilmadi
kod = 3: noma'lum turdagi istisno ushlandi
```

**Tahlil:** `int` va `string` uchun alohida bloklar bor edi, shuning uchun ular aniq ushlandi va qiymati chiqarildi. `double` uchun blok yo‘q edi, uni `catch(...)` ushladi. Ammo `catch(...)` ichida otilgan qiymatga murojaat qilib bo‘lmaydi: unda parametr nomi yo‘q. U faqat “nimadir yuz berdi” deyishi mumkin. Shuning uchun u asosiy ushlash usuli emas, balki oxirgi “xavfsizlik to‘ri”.

**Eslatma:** `string` ni `const string&` bilan ushladik. Istisnolarni havola bo‘yicha ushlash qoidasi 4.6-bo‘limda asoslanadi.

### 2.4. Turlarning mos kelishi

Oddiy funksiya chaqiruvida `int` argument `double` parametrga avtomatik o‘giriladi (2-mavzu). `catch` da esa bunday o‘girishlar **yo‘q**: otilgan qiymat turi `catch` parametri turiga aniq mos kelishi kerak.

**3-misol.** **`int`** **otiladi,** **`double`** **kutiladi**

```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Boshlandi" << endl;
    try {
        throw 5;                      // int turidagi istisno
    } catch (double d) {              // double: mos emas!
        cout << "double ushlandi: " << d << endl;
    }
    cout << "Tugadi" << endl;         // bu qatorga yetib kelinmaydi
    return 0;
}
```

Natija:

```text
Boshlandi
terminate called after throwing an instance of 'int'
Aborted
```

**Tahlil:** `throw 5` `int` turidagi istisno otdi. `catch (double d)` uni ushlamadi, chunki `int` → `double` o‘girishi `catch` uchun qo‘llanmaydi. Boshqa `catch` yo‘q edi, istisno ushlanmay qoldi va dastur to‘xtatildi: “Tugadi” chiqmadi.

`catch` uchun ruxsat etilgan o‘girishlar juda kam:

- tur o‘zi yoki unga havola (`int` → `int&`, `const int&`);
- xususiy istisno turidan umumiysiga (masalan, `out_of_range` → `exception`, 4-bob);
- massiv yoki satr literali → ko‘rsatkich (`"matn"` → `const char*`).

### 2.5. Ushlanmagan istisno va `terminate`

Agar istisno uchun hech qayerda mos `catch` topilmasa, C++ standart kutubxonasi `std::terminate()` funksiyasini chaqiradi. U odatda `abort()` ni chaqiradi va dastur favqulodda to‘xtaydi. 3-misolda aynan shu yuz berdi. Natijadagi ikki qator ikki xil manbadan keldi:

- `terminate called after throwing an instance of 'int'` — GCC kutubxonasining xabari: qaysi turdagi istisno ushlanmagani ko‘rsatiladi;
- `Aborted` — buyruqlar qatorining (shell) xabari: jarayon favqulodda to‘xtatildi.

**Apparat darajasida:** `abort()` jarayonga operatsion tizimning `SIGABRT` signalini (6-raqamli signal) yuboradi. Linux da signal bilan tugagan jarayonning chiqish kodi `128 + 6 = 134` bo‘ladi. 3-misolni ishga tushirgandan keyin `echo $?` buyrug‘i aynan 134 ni ko‘rsatadi. Oddiy tugagan dasturda bu qiymat `return` da berilgan son (odatda 0) bo‘ladi.

Bu xatti-harakat 1.4-bo‘limdagi birinchi muammoni hal qiladi: istisnoni “unutib” bo‘lmaydi. Qaytarish kodi tekshirilmasa, dastur jimgina noto‘g‘ri ishlashda davom etadi. Istisno ushlanmasa, dastur darhol va aniq xabar bilan to‘xtaydi. Xato ko‘rinmay qolmaydi.

**Muhim:** 12-mavzuda ko‘rgan `terminate called after throwing an instance of 'std::out_of_range'` xabari ham aynan shu mexanizmning natijasi edi: `at()` istisno otgan, uni hech kim ushlamagan.

**Diqqat: keng tarqalgan xatolar**

- `try` dan keyin `catch` yozmaslik yoki ular orasiga boshqa kod qo‘yish. Bu kompilyatsiya xatosi.
- `throw` dan keyingi qatorlar bajariladi deb o‘ylash.
- Satr literalini otib, `catch (string s)` bilan ushlashga urinish. Literalning turi `const char*`.
- `int` otib, `catch (double)` yoki `catch (long)` bilan ushlashga urinish. `catch` da son turlari o‘zaro o‘girilmaydi.
- `catch(...)` ni boshqa `catch` lardan oldin yozish. Kompilyator buni xato deb hisoblaydi: undan keyingi bloklarga hech qachon navbat kelmaydi.

### Bob bo‘yicha xulosa

Istisno `throw` bilan otiladi, `try` bloki ichidagi kod kuzatiladi, `catch` bloki esa istisnoni turiga qarab ushlaydi. `throw` bajarilishi bilan joriy funksiyaning va `try` blokining qolgan qismi bajarilmaydi, boshqaruv mos `catch` ga o‘tadi va undan keyin dastur odatdagidek davom etadi. Bir nechta `catch` yuqoridan pastga tekshiriladi va birinchi mos keluvchisi ishlaydi. `catch(...)` hammasini ushlaydi, lekin istisno qiymatini bermaydi. `catch` da son turlari o‘zaro o‘girilmaydi. Mos `catch` topilmasa, `std::terminate()` chaqiriladi va dastur favqulodda to‘xtaydi, shuning uchun istisnoni sezmay qolish mumkin emas.

### Nazorat savollari

1. `try`, `throw` va `catch` qanday ketma-ketlikda ishlaydi?
2. 1-misolda `10 / 0` holatida qaysi qatorlar bajarilmadi va nima uchun?
3. `throw` va `return` ning o‘xshash va farqli tomonlari nimada?
4. Bir nechta `catch` bloki bo‘lganda qaysi biri ishlaydi? `catch(...)` qayerda yoziladi?
5. Nega `throw 5` ni `catch (double)` ushlamaydi?
6. Istisno ushlanmay qolsa nima sodir bo‘ladi? Bu qaytarish kodidagi “tekshiruvni unutish”dan nimasi bilan yaxshiroq?

### Amaliy topshiriqlar

**1-topshiriq.** `double ildiz(double x)` funksiyasini yozing: `x < 0` bo‘lsa, `"Manfiy son"` satrini otsin. `main` da 16, −4 va 0 uchun chaqirib, istisnoni ushlang.

**2-topshiriq.** 1-misolni o‘zgartiring: `catch (const char* xabar)` o‘rniga `catch (string xabar)` yozing. Nima bo‘ldi? Keyin `throw` qatorini `throw string("...")` ga almashtirib, yana sinab ko‘ring.

**3-topshiriq.** 2-misolga `kod == 4` holatini qo‘shing: `throw 'X';`. Qaysi `catch` uni ushlaydi? `catch (char c)` blokini qo‘shib, natijani solishtiring.

**4-topshiriq.** 3-misolda `catch (double d)` dan keyin `catch (int n)` qo‘shing va dasturni ishga tushiring. Keyin `throw 5` ni `throw 5.0` ga almashtiring. Har ikki holatda qaysi blok ishladi?

**5-topshiriq.** 3-misolni ishga tushirgandan keyin chiqish kodini `echo $?` bilan tekshiring. Keyin `catch (double d)` ni `catch (...)` ga almashtirib, chiqish kodini yana tekshiring.

**6-topshiriq.** Foydalanuvchidan oy raqamini so‘rab, oy nomini qaytaruvchi `string oy_nomi(int n)` funksiyasini yozing. `n` 1..12 oralig‘ida bo‘lmasa, `n` ning o‘zini (`int`) istisno sifatida otsin. `main` da xato xabariga noto‘g‘ri raqamni ham chiqaring.

## 3-bob. Istisnoning tarqalishi va stekning bo‘shatilishi

### Bobning maqsadi

Ushbu bobda istisno otilgan joydan ushlanadigan joygacha qanday yo‘l bosishi o‘rganiladi. Istisnoning funksiyalar zanjiri bo‘ylab tarqalishi, bu paytda xotira stekida nima sodir bo‘lishi real manzillar orqali kuzatiladi. Shuningdek, istisnoni qayta otish, ichma-ich `try` bloklari va istisno mexanizmining tezlikka ta’siri o‘lchab ko‘riladi.

Bob yakunida talaba istisno qanday qilib bir nechta funksiyadan “ko‘tarilib” chiqishini tushuntira olishi, stekning bo‘shatilishi (stack unwinding) nima ekanini 11-mavzudagi xotira steki bilan bog‘lay olishi, `throw;` bilan istisnoni qayta ota olishi hamda istisno otish qachon arzon va qachon qimmat ekanini bilishi kerak.

### 3.1. Funksiyalar zanjiri bo‘ylab tarqalish

Agar istisno otilgan funksiyada uni ushlaydigan `try`–`catch` bo‘lmasa, funksiya darhol tugaydi va istisno uni chaqirgan funksiyaga o‘tadi. U yerda ham mos `catch` bo‘lmasa, yana bir pog‘ona yuqoriga ko‘tariladi. Bu jarayon mos `catch` topilguncha yoki `main` dan ham chiqib ketguncha davom etadi. Bu **istisnoning tarqalishi** (propagation) deyiladi.

**1-misol. Uch funksiya orqali tarqalish**

```cpp
#include <iostream>
#include <string>
using namespace std;

void uchinchi() {
    cout << "  uchinchi() boshlandi" << endl;
    throw string("uchinchi() da xato");
    cout << "  uchinchi() tugadi" << endl;      // bajarilmaydi
}

void ikkinchi() {
    cout << " ikkinchi() boshlandi" << endl;
    uchinchi();                                  // istisnoni ushlamaydi
    cout << " ikkinchi() tugadi" << endl;        // bajarilmaydi
}

void birinchi() {
    cout << "birinchi() boshlandi" << endl;
    ikkinchi();
    cout << "birinchi() tugadi" << endl;         // bajarilmaydi
}

int main() {
    try {
        birinchi();
    } catch (const string& s) {
        cout << "main() da ushlandi: " << s << endl;
    }
    cout << "Dastur davom etmoqda" << endl;
    return 0;
}
```

Natija:

```text
birinchi() boshlandi
 ikkinchi() boshlandi
  uchinchi() boshlandi
main() da ushlandi: uchinchi() da xato
Dastur davom etmoqda
```

**Tahlil:** uchala funksiya boshlandi, lekin bittasi ham “tugadi” deb yozmadi. `uchinchi` istisno otdi va istisno `ikkinchi`, `birinchi` orqali to‘g‘ridan-to‘g‘ri `main` dagi `catch` ga yetib keldi. Oradagi ikkala funksiyada xato haqida birorta qator ham yozilmagan. 1.4-bo‘limdagi qaytarish kodi zanjiri bilan solishtiring: u yerda har bir pog‘ona kodni qo‘lda tekshirib, yuqoriga uzatishi kerak edi.

### 3.2. Stekning bo‘shatilishi

11-mavzuning 3-bobida ko‘rganimizdek, har bir funksiya chaqiruvi stekda o‘z **kadrini** (frame) oladi: unda lokal o‘zgaruvchilar va qaytish manzili saqlanadi. Funksiya `return` bilan tugaganda uning kadri olib tashlanadi. Istisno tarqalganda ham xuddi shunday bo‘ladi, faqat bir nechta kadr ketma-ket, birdaniga olib tashlanadi. Bu jarayon **stekning bo‘shatilishi** (stack unwinding) deyiladi.

**2-misol. Stek kadrlarini kuzatish**

```cpp
#include <iostream>
using namespace std;

int chuqurlik(int n, int* bosh) {
    int lokal = n;                           // har bir chaqiruvning o'z o'zgaruvchisi
    cout << "  n = " << n << ", &lokal = " << &lokal
         << ", stek chuqurligi = " << (char*)bosh - (char*)&lokal << " bayt" << endl;
    if (n == 3)
        throw n;                             // eng chuqur joyda istisno
    return chuqurlik(n + 1, bosh) + lokal;
}

int main() {
    int bosh;                                // main dagi o'zgaruvchi: stek "tepasi"
    try {
        chuqurlik(0, &bosh);
    } catch (int n) {
        int keyin;
        cout << "catch: n = " << n << ", &keyin = " << &keyin
             << ", stek chuqurligi = " << (char*)&bosh - (char*)&keyin << " bayt" << endl;
    }
    return 0;
}
```

Natija (namunaviy):

```text
  n = 0, &lokal = 0x7ffedd7479b4, stek chuqurligi = 40 bayt
  n = 1, &lokal = 0x7ffedd747984, stek chuqurligi = 88 bayt
  n = 2, &lokal = 0x7ffedd747954, stek chuqurligi = 136 bayt
  n = 3, &lokal = 0x7ffedd747924, stek chuqurligi = 184 bayt
catch: n = 3, &keyin = 0x7ffedd7479e0, stek chuqurligi = -4 bayt
```

**Tahlil:** “stek chuqurligi” — `main` dagi `bosh` o‘zgaruvchisidan joriy lokal o‘zgaruvchigacha bo‘lgan masofa. Har bir rekursiv chaqiruv stekni 48 baytga “pastga” o‘stirdi (11-mavzu: stek kichik manzillar tomon o‘sadi). `n = 3` da istisno otilganda to‘rtta kadr ustma-ust turgan edi. `catch` blokidagi `keyin` o‘zgaruvchisi esa yana `main` kadrida, `bosh` ning yonida joylashdi: masofa −4 bayt. Demak, `catch` ga yetib kelguncha to‘rtala kadr ham olib tashlangan.

Stek bo‘shatilayotganda har bir kadrdagi lokal o‘zgaruvchilar to‘g‘ri yo‘q qilinadi. `int` uchun buning ahamiyati yo‘q, lekin `vector` yoki `string` kabi o‘z xotirasini boshqaradigan obyektlar uchun bu juda muhim: ularning uyumdagi bloklari ham bo‘shatiladi (12-mavzu, 1.4-bo‘lim). Bu 7-bobda ko‘riladi.

**Apparat darajasida: stek qanday bo‘shatiladi?**

Kompilyator har bir funksiya uchun maxsus jadval yaratadi va uni dastur faylining alohida bo‘limiga (`.eh_frame`) yozadi. Jadvalda funksiyaning kadri qanday tuzilgani, qaytish manzili qayerda saqlangani va qaysi kod oralig‘i qaysi `try` blokiga tegishli ekani yozilgan. `throw` bajarilganda:

1. istisno obyekti uchun maxsus xotira ajratiladi (stekda emas, chunki stek hozir bo‘shatiladi);
2. kutubxonadagi **unwinder** deb ataluvchi kod joriy qaytish manzilidan boshlab jadvallarni o‘qiydi va kadrlarni birma-bir “orqaga” yuradi;
3. har bir kadrda shu nuqtani o‘z ichiga olgan `try` va unga mos `catch` qidiriladi;
4. mos `catch` topilsa, oradagi kadrlarning lokal obyektlari yo‘q qilinadi, stek ko‘rsatkichi (`rsp` registri) shu kadr darajasiga qaytariladi va boshqaruv `catch` blokiga beriladi.

Bu jarayon faqat istisno otilganda ishlaydi. Xato bo‘lmasa, jadvallar umuman o‘qilmaydi.

### 3.3. Istisnoni qayta otish

Ba’zan funksiya istisnoni ushlab, uning bir qismini o‘zi bajarishi (masalan, xatoni jurnalga yozishi), so‘ng uni chaqiruvchiga uzatishi kerak bo‘ladi. Buning uchun `catch` ichida parametrsiz `throw;` yoziladi: u **ayni o‘sha** istisnoni qayta otadi.

**3-misol. Jurnalga yozib, yuqoriga uzatish**

```cpp
#include <iostream>
#include <string>
using namespace std;

double narx_hisobla(int soni, double narx) {
    try {
        if (soni <= 0)
            throw string("Soni musbat bo'lishi kerak");
        return soni * narx;
    } catch (const string& s) {
        cout << "[jurnal] narx_hisobla(): " << s << endl;   // qayd qilamiz
        throw;                                              // va yuqoriga uzatamiz
    }
}

int main() {
    try {
        double j1 = narx_hisobla(3, 2500);
        cout << "1-buyurtma: " << j1 << endl;
        double j2 = narx_hisobla(-1, 2500);
        cout << "2-buyurtma: " << j2 << endl;      // bajarilmaydi
    } catch (const string& s) {
        cout << "main(): buyurtma bekor qilindi (" << s << ")" << endl;
    }
    return 0;
}
```

Natija:

```text
1-buyurtma: 7500
[jurnal] narx_hisobla(): Soni musbat bo'lishi kerak
main(): buyurtma bekor qilindi (Soni musbat bo'lishi kerak)
```

**Tahlil:** birinchi buyurtma to‘g‘ri hisoblandi. Ikkinchisida `narx_hisobla` istisnoni o‘zi ushladi, jurnalga yozdi va `throw;` bilan uni o‘zgartirmasdan `main` ga uzatdi. `main` ham shu xabarni oldi va buyurtmani bekor qildi. “2-buyurtma” qatori bajarilmadi. Har bir daraja o‘z vazifasini bajardi: past daraja xatoni qayd etdi, yuqori daraja esa qaror qabul qildi.

**Diqqat:** parametrsiz `throw;` faqat `catch` bloki ichida ma’noga ega. Undan tashqarida, ya’ni hozir qayta ishlanayotgan istisno bo‘lmaganda, u darhol `terminate` ni chaqiradi.

### 3.4. Ichma-ich `try` bloklari

`try`–`catch` konstruksiyasini boshqa `try` ichiga joylashtirish mumkin. Ichki blokda ushlanmagan yoki ichki `catch` dan otilgan istisno tashqi blokka o‘tadi.

**4-misol. Ichki** **`catch`** **dan yangi istisno**

```cpp
#include <iostream>
using namespace std;

int main() {
    try {
        cout << "Tashqi try" << endl;
        try {
            cout << " Ichki try" << endl;
            throw 42;
        } catch (int x) {
            cout << " Ichki catch: " << x << endl;
            throw "ichki catch dan yangi xato";    // boshqa turdagi yangi istisno
        }
        cout << "Bu qator bajarilmaydi" << endl;
    } catch (const char* s) {
        cout << "Tashqi catch: " << s << endl;
    }
    return 0;
}
```

Natija:

```text
Tashqi try
 Ichki try
 Ichki catch: 42
Tashqi catch: ichki catch dan yangi xato
```

**Tahlil:** ichki `try` dagi `int` istisnoni ichki `catch` ushladi. U o‘z navbatida boshqa turdagi (`const char*`) yangi istisno otdi. Yangi istisno ichki `try`–`catch` dan chiqib, tashqi `catch` ga tushdi. Tashqi `try` dagi “Bu qator bajarilmaydi” haqiqatan bajarilmadi. Amalda ichma-ich `try` odatda bitta funksiya ichida emas, 3.3-bo‘limdagidek har xil funksiyalarda bo‘ladi.

### 3.5. Istisnoning narxi

GCC, Clang va zamonaviy MSVC istisnolarni **“nol narxli”** (zero-cost) modelda amalga oshiradi: xato bo‘lmagan holatda `try` bloki uchun birorta ham qo‘shimcha mashina buyrug‘i bajarilmaydi. Barcha ish 3.2-bo‘limdagi jadvallarda va ular faqat `throw` da o‘qiladi. Buni o‘lchab ko‘ramiz.

**5-misol. Qaytarish kodi va istisno tezligi**

```cpp
#include <iostream>
#include <chrono>
using namespace std;
using namespace std::chrono;

// Ikki usul bir xil ishni bajaradi: b == 0 bo'lsa xato bildiradi
int kod_bilan(int a, int b, int& natija) {
    if (b == 0) return -1;
    natija = a / b;
    return 0;
}

int istisno_bilan(int a, int b) {
    if (b == 0) throw -1;
    return a / b;
}

int main() {
    const int N = 1000000;
    long long s = 0;
    int r;

    // 1) Xato umuman bo'lmagan holat (b hech qachon 0 emas)
    auto t0 = steady_clock::now();
    for (int i = 0; i < N; i++)
        if (kod_bilan(i, i % 7 + 1, r) == 0) s += r;
    auto t1 = steady_clock::now();
    for (int i = 0; i < N; i++) {
        try { s += istisno_bilan(i, i % 7 + 1); } catch (int) { }
    }
    auto t2 = steady_clock::now();

    // 2) Har bir chaqiruvda xato (b doim 0)
    for (int i = 0; i < N; i++)
        if (kod_bilan(i, 0, r) != 0) s++;
    auto t3 = steady_clock::now();
    for (int i = 0; i < N; i++) {
        try { s += istisno_bilan(i, 0); } catch (int) { s++; }
    }
    auto t4 = steady_clock::now();

    cout << "Xatosiz, qaytarish kodi:   " << duration_cast<milliseconds>(t1 - t0).count() << " ms" << endl;
    cout << "Xatosiz, istisno:          " << duration_cast<milliseconds>(t2 - t1).count() << " ms" << endl;
    cout << "Har safar xato, kod:       " << duration_cast<milliseconds>(t3 - t2).count() << " ms" << endl;
    cout << "Har safar xato, istisno:   " << duration_cast<milliseconds>(t4 - t3).count() << " ms" << endl;
    cout << "(s = " << s << ")" << endl;
    return 0;
}
```

Natija (namunaviy, `-O2` bilan, ikki ishga tushirish):

```text
Xatosiz, qaytarish kodi:   2 ms
Xatosiz, istisno:          2 ms
Har safar xato, kod:       0 ms
Har safar xato, istisno:   1189 ms

Xatosiz, qaytarish kodi:   2 ms
Xatosiz, istisno:          2 ms
Har safar xato, kod:       0 ms
Har safar xato, istisno:   1310 ms
```

**Tahlil:** xato bo‘lmaganda ikkala usul bir xil tezlikda ishladi: `try` blokining narxi amalda nolga teng. Har bir chaqiruvda xato bo‘lganda esa farq juda katta: 1 million `throw` 1,2–1,3 sekund oldi, ya’ni bitta `throw`–`catch` taxminan 1,2 mikrosekund. Bu 3 GHz chastotali protsessor uchun ~3600 takt, qaytarish kodining tekshiruvi esa 1–2 takt.

Xulosa: istisno **kamdan-kam** holatlar uchun juda arzon, **tez-tez** takrorlanadigan holatlar uchun esa qimmat. Shuning uchun istisnolar haqiqiy favqulodda holatlar uchun ishlatiladi, sikldan chiqish yoki oddiy shartlarni tekshirish uchun emas. Foydalanuvchi bir soniyada bir marta xato kiritsa, 1 mikrosekund sezilmaydi. Million elementli sikl ichida har bir element uchun istisno otish esa dasturni sezilarli sekinlashtiradi.

**Diqqat: keng tarqalgan xatolar**

- Oradagi har bir funksiyaga istisnoni ushlab, qayta otadigan `try`–`catch` yozish. Agar funksiya xato bilan hech narsa qilmasa, istisno uning orqali o‘zi o‘tadi.
- Qayta otishda `throw;` o‘rniga `throw e;` yozish. Bu istisnoning yangi nusxasini otadi: 4.6-bo‘limdagi muammo yuz berishi mumkin.
- `throw;` ni `catch` blokidan tashqarida ishlatish.
- Istisnodan oddiy boshqaruv vositasi sifatida (masalan, sikldan chiqish uchun) foydalanish.
- Istisno otilganda funksiyaning qolgan qismi “keyinroq” bajariladi deb o‘ylash. Tarqalish yo‘lidagi funksiyalarning qolgan qismi umuman bajarilmaydi.

### Bob bo‘yicha xulosa

Ushlanmagan istisno funksiyani darhol tugatadi va chaqiruvchiga o‘tadi. Bu mos `catch` topilguncha takrorlanadi, oradagi funksiyalarga esa xato uchun birorta ham qator yozish shart emas. Tarqalish davomida stek kadrlari birma-bir olib tashlanadi va lokal obyektlar to‘g‘ri yo‘q qilinadi: bu stekning bo‘shatilishi. Buni kutubxonadagi unwinder kompilyator yaratgan jadvallar asosida bajaradi. `throw;` joriy istisnoni o‘zgartirmasdan qayta otadi, ichma-ich `try` lar esa xatoni turli darajalarda qayta ishlash imkonini beradi. Istisnolar xato bo‘lmaganda amalda bepul, lekin har bir `throw` mikrosekundlar darajasida vaqt oladi.

### Nazorat savollari

1. Istisnoning tarqalishi nima? 1-misolda nega birorta funksiya “tugadi” deb yozmadi?
2. Stek kadri nima va stekning bo‘shatilishi paytida kadrlar bilan nima sodir bo‘ladi?
3. 2-misolda `catch` blokidagi o‘zgaruvchi qaysi kadrda joylashdi? Buni natijadan qanday bilish mumkin?
4. `throw;` va `throw e;` ning farqi nima? `throw;` qayerda ishlatiladi?
5. “Nol narxli” istisnolar modeli nimani anglatadi?
6. Nega istisnolarni tez-tez takrorlanadigan holatlar uchun ishlatish tavsiya etilmaydi?

### Amaliy topshiriqlar

**1-topshiriq.** 1-misoldagi `ikkinchi` funksiyaga `try`–`catch` qo‘shing va istisnoni o‘sha yerda ushlang. Natija qanday o‘zgardi? Qaysi “tugadi” xabarlari endi chiqdi?

**2-topshiriq.** 2-misoldagi rekursiyani `n == 10` da istisno otadigan qilib o‘zgartiring. Bitta kadr necha bayt egallayotganini hisoblang. `-O2` bilan kompilyatsiya qilganda bu qiymat o‘zgaradimi?

**3-topshiriq.** 3-misolga yana bir pog‘ona qo‘shing: `buyurtma_ber` funksiyasi `narx_hisobla` ni chaqirsin, istisnoni ushlab, “[jurnal] buyurtma_ber()” deb yozsin va qayta otsin. Natijada xabarlar qaysi tartibda chiqadi?

**4-topshiriq.** Faktorialni rekursiv hisoblaydigan funksiya yozing: `n < 0` bo‘lsa, istisno otsin. `main` da foydalanuvchi kiritgan son uchun chaqiring va istisnoni ushlang.

**5-topshiriq.** 5-misolni “har 1000 chaqiruvdan bittasida xato” holati uchun ham o‘lchang (`b = (i % 1000 == 0) ? 0 : 1`). Istisno usuli qaytarish kodidan qanchalik sekin bo‘ldi? Xulosa chiqaring.

**6-topshiriq.** 5-misolni `-O0` bilan kompilyatsiya qilib, natijalarni `-O2` bilan solishtiring. Qaysi qiymatlar ko‘proq o‘zgardi: xatosiz holatlarmi yoki xatoli holatlarmi?

## 4-bob. Standart istisnolar

### Bobning maqsadi

Ushbu bobda C++ standart kutubxonasidagi tayyor istisno turlari o‘rganiladi. Oldingi boblarda `int` va satrlarni otgan edik. Amalda esa xatoning **turi** va uning **xabari**ni birga tashiydigan standart istisnolardan foydalaniladi. Istisnolar ierarxiyasi, `what()` metodi, `catch` bloklarining to‘g‘ri tartibi va istisnolarni nima uchun havola bo‘yicha ushlash kerakligi ko‘riladi.

Bob yakunida talaba `<stdexcept>` dagi asosiy istisno turlarini va ularning qachon ishlatilishini ayta olishi, xato holatiga mos istisno turini tanlay olishi, `catch` bloklarini aniqdan umumiyga qarab joylashtira olishi hamda istisnoni qiymat bo‘yicha ushlash nimaga olib kelishini tushuntira olishi kerak.

### 4.1. Nega standart istisnolar?

`throw 404` yoki `throw "Xato"` ishlaydi, lekin ikkita muammosi bor. Birinchidan, `int` yoki satr xatoning **turini** bildirmaydi: “noto‘g‘ri argument” va “fayl topilmadi” ikkalasi ham shunchaki satr. Ularni turli `catch` bloklarida ajratib bo‘lmaydi. Ikkinchidan, har bir dasturchi o‘z kelishuvini o‘ylab topadi va boshqa kod bilan birga ishlatish qiyinlashadi.

Standart istisno turlari ikkala muammoni hal qiladi: tur xatoning toifasini, ichidagi xabar esa tafsilotini bildiradi. Bundan tashqari, standart kutubxonaning o‘zi ham aynan shu turlarni otadi (5-bob), shuning uchun bitta `catch` o‘zimiz va kutubxona otgan xatolarni birga ushlay oladi.

### 4.2. Standart istisnolar ierarxiyasi

Standart istisnolar daraxtsimon tuzilmani (**ierarxiyani**) tashkil qiladi. Uning ildizida `std::exception` turadi:

```text
exception                    <exception>
├── logic_error              <stdexcept>   dastur mantiqidagi xato
│   ├── invalid_argument                   noto'g'ri argument
│   ├── domain_error                       matematik aniqlanish sohasidan tashqari
│   ├── length_error                       ruxsat etilganidan katta o'lcham
│   └── out_of_range                       indeks yoki qiymat oraliqdan tashqarida
├── runtime_error            <stdexcept>   faqat ish vaqtida aniqlanadigan xato
│   ├── range_error
│   ├── overflow_error                     arifmetik to'lib ketish
│   └── underflow_error
└── bad_alloc                <new>         xotira ajratib bo'lmadi
```

Daraxtdagi har bir tur o‘zidan yuqoridagi turning **xususiy holi**: `out_of_range` — bu `logic_error` ning bir ko‘rinishi, `logic_error` esa `exception` ning bir ko‘rinishi. Shuning uchun `catch (const logic_error& e)` `out_of_range` ni ham ushlaydi, `catch (const exception& e)` esa daraxtdagi barcha istisnolarni ushlaydi. Bu 2.4-bo‘limda aytilgan “xususiydan umumiyga” o‘girishning o‘zi. Bunday bog‘lanish C++ da **meros** (inheritance) orqali amalga oshiriladi va keyingi kurslarda sinflar bilan birga o‘rganiladi.

**Ikki asosiy oila:**

- **`logic_error`** — xatoni, nazariy jihatdan, dastur ishga tushishidan oldin ham oldini olish mumkin edi: chaqiruvchi funksiyaga noto‘g‘ri argument berdi, noto‘g‘ri indeks so‘radi.
- **`runtime_error`** — xato faqat dastur ishlayotganda, tashqi sharoit tufayli aniqlanadi: tarmoq uzildi, fayl o‘chirilgan, hisob natijasi sig‘madi.

| Holat                                                              | Mos tur            |
| ------------------------------------------------------------------ | ------------------ |
| Funksiyaga noto‘g‘ri qiymat berildi (manfiy yosh, bo‘sh ism)       | `invalid_argument` |
| Indeks, kalit yoki qiymat ruxsat etilgan oraliqdan tashqarida      | `out_of_range`     |
| Matematik funksiya uchun qiymat aniqlanmagan (manfiy sondan ildiz) | `domain_error`     |
| Hisob natijasi turga sig‘madi                                      | `overflow_error`   |
| Boshqa ish vaqtidagi xato (resurs yo‘q, amal bajarib bo‘lmadi)     | `runtime_error`    |

### 4.3. `what()` va `logic_error` oilasi

Har bir standart istisno yaratilganda unga xabar beriladi: `invalid_argument("matn")`. `catch` blokida bu xabar `what()` metodi orqali olinadi. `what()` `const char*` qaytaradi.

**1-misol. Uch xil mantiqiy xato**

```cpp
#include <iostream>
#include <stdexcept>   // invalid_argument, out_of_range, domain_error
#include <vector>
#include <string>
#include <cmath>       // sqrt
using namespace std;

void yosh_tekshir(int yosh) {
    if (yosh < 0 || yosh > 150)
        throw invalid_argument("Yosh 0 dan 150 gacha bo'lishi kerak, berildi: " + to_string(yosh));
    cout << "Yosh qabul qilindi: " << yosh << endl;
}

int element(const vector<int>& v, int i) {
    if (i < 0 || i >= (int)v.size())
        throw out_of_range("Indeks " + to_string(i) + " chegaradan tashqarida");
    return v[i];
}

double ildiz(double x) {
    if (x < 0)
        throw domain_error("Manfiy sondan haqiqiy ildiz chiqmaydi");
    return sqrt(x);
}

int main() {
    try { yosh_tekshir(-5); }
    catch (const invalid_argument& e) { cout << "[invalid_argument] " << e.what() << endl; }

    try { vector<int> v = {10, 20, 30}; cout << element(v, 10) << endl; }
    catch (const out_of_range& e) { cout << "[out_of_range] " << e.what() << endl; }

    try { cout << ildiz(-25) << endl; }
    catch (const domain_error& e) { cout << "[domain_error] " << e.what() << endl; }
    return 0;
}
```

Natija:

```text
[invalid_argument] Yosh 0 dan 150 gacha bo'lishi kerak, berildi: -5
[out_of_range] Indeks 10 chegaradan tashqarida
[domain_error] Manfiy sondan haqiqiy ildiz chiqmaydi
```

**Tahlil:** har bir funksiya o‘z xatosiga mos turni tanladi va xabarga aniq ma’lumot qo‘shdi: qaysi yosh berilgani, qaysi indeks so‘ralgani. Xabar `to_string` va `+` bilan yig‘ildi (9-mavzu). Har bir `catch` o‘z turini ushladi va `what()` bilan xabarni chiqardi. Yaxshi xabar xatoni topishni ancha osonlashtiradi: “Xato” degandan ko‘ra “Indeks 10 chegaradan tashqarida” degan xabar ko‘proq foyda beradi.

### 4.4. `runtime_error` va umumiy `catch`

**2-misol. To‘lib ketishni oldindan aniqlash**

```cpp
#include <iostream>
#include <stdexcept>
#include <climits>     // INT_MAX
#include <string>
using namespace std;

int kopaytir(int a, int b) {
    if (a > 0 && b > 0 && a > INT_MAX / b)
        throw overflow_error(to_string(a) + " * " + to_string(b) + " int ga sig'maydi");
    return a * b;
}

int main() {
    try {
        int a = kopaytir(1000, 1000);
        cout << "1000 * 1000 = " << a << endl;
        int b = kopaytir(100000, 100000);
        cout << "100000 * 100000 = " << b << endl;      // bajarilmaydi
    } catch (const exception& e) {          // barcha standart istisnolarni ushlaydi
        cout << "Xato: " << e.what() << endl;
    }

    try {
        throw runtime_error("Tarmoq bilan aloqa uzildi");
    } catch (const exception& e) {
        cout << "Xato: " << e.what() << endl;
    }
    return 0;
}
```

Natija:

```text
1000 * 1000 = 1000000
Xato: 100000 * 100000 int ga sig'maydi
Xato: Tarmoq bilan aloqa uzildi
```

**Tahlil:** `kopaytir` ko‘paytirishdan **oldin** natija sig‘ishini tekshirdi: agar `a > INT_MAX / b` bo‘lsa, `a * b > INT_MAX`. Ko‘paytmaning o‘zini tekshirib bo‘lmaydi, chunki ishorali butun sonning to‘lib ketishi aniqlanmagan xatti-harakat (2-mavzu). Ikkala `try` da ham `catch (const exception& e)` ishlatildi va u ham `overflow_error` ni, ham `runtime_error` ni ushladi: ikkalasi ham `exception` ning xususiy holi.

**Apparat darajasida:** protsessor to‘lib ketishni o‘zi sezadi: x86-64 da `imul` buyrug‘idan keyin `OF` (overflow) bayrog‘i o‘rnatiladi. Ammo C++ bu bayroqni tekshirmaydi va hech qanday istisno otmaydi. Istisnolar faqat dasturda yoki kutubxonada aniq yozilgan `throw` orqali paydo bo‘ladi. Nolga butun bo‘lish ham C++ istisnosini otmaydi: Linux da u `SIGFPE` signali bilan dasturni to‘xtatadi, uni `catch` bilan ushlab bo‘lmaydi.

### 4.5. `catch` bloklarining tartibi

`catch` bloklari yuqoridan pastga tekshirilgani uchun (2.3-bo‘lim) **aniqroq tur oldin, umumiyroq tur keyin** yozilishi kerak. Aks holda umumiy blok hammasini ushlab oladi.

**3-misol. Noto‘g‘ri tartib**

```cpp
#include <iostream>
#include <stdexcept>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {1, 2, 3};
    try {
        cout << v.at(10) << endl;
    } catch (const exception& e) {             // umumiy - birinchi (XATO tartib)
        cout << "Umumiy xato: " << e.what() << endl;
    } catch (const out_of_range& e) {          // hech qachon ishlamaydi
        cout << "Indeks xatosi: " << e.what() << endl;
    }
    return 0;
}
```

Kompilyator ogohlantirishi:

```text
e13.cpp:12:7: warning: exception of type 'std::out_of_range' will be caught by earlier handler [-Wexceptions]
   12 |     } catch (const out_of_range& e) {          // hech qachon ishlamaydi
      |       ^~~~~
e13.cpp:10:7: note: for type 'std::exception'
```

Natija:

```text
Umumiy xato: vector::_M_range_check: __n (which is 10) >= this->size() (which is 3)
```

**Tahlil:** GCC xatoni kompilyatsiya paytidayoq topdi va ogohlantirdi: `out_of_range` oldingi blokda ushlanadi. Natijada haqiqatan ham umumiy blok ishladi. To‘g‘ri tartib:

```cpp
catch (const out_of_range& e)  { ... }   // eng aniq
catch (const logic_error& e)   { ... }   // o'rtacha
catch (const exception& e)     { ... }   // eng umumiy
catch (...)                    { ... }   // standart bo'lmagan hamma narsa
```

### 4.6. Nega istisnoni havola bo‘yicha ushlash kerak?

**4-misol. Qiymat va havola bo‘yicha ushlash**

```cpp
#include <iostream>
#include <stdexcept>
using namespace std;

int main() {
    try {
        throw out_of_range("Indeks 10 chegaradan tashqarida");
    } catch (exception e) {                    // qiymat bo'yicha: nusxa olinadi
        cout << "Qiymat bo'yicha: " << e.what() << endl;
    }

    try {
        throw out_of_range("Indeks 10 chegaradan tashqarida");
    } catch (const exception& e) {             // havola bo'yicha
        cout << "Havola bo'yicha: " << e.what() << endl;
    }
    return 0;
}
```

Kompilyator ogohlantirishi:

```text
e14.cpp:8:24: warning: catching polymorphic type 'class std::exception' by value [-Wcatch-value=]
```

Natija:

```text
Qiymat bo'yicha: std::exception
Havola bo'yicha: Indeks 10 chegaradan tashqarida
```

**Tahlil:** ikkala holatda ham bir xil istisno otildi. Qiymat bo‘yicha ushlaganda xabar yo‘qoldi va o‘rniga shunchaki tur nomi chiqdi. Havola bo‘yicha ushlaganda esa asl xabar saqlandi.

Sababi: `catch (exception e)` otilgan istisnoning **nusxasini** `exception` turidagi yangi o‘zgaruvchiga oladi. `out_of_range` obyekti `exception` dan kattaroq: unda xabar ham saqlanadi. Nusxa olinganda faqat umumiy `exception` qismi ko‘chiriladi, qolgan qismi “kesib tashlanadi”. Bu **kesilish** (slicing) deyiladi. Havola esa (6-mavzu) nusxa olmaydi, asl obyektning o‘zini ko‘rsatadi, shuning uchun u o‘zining haqiqiy `what()` ini qaytaradi.

**Muhim:** qoida oddiy: **istisnoni doim** **`const`** **havola bilan ushlang** — `catch (const exception& e)`. Bu kesilishdan saqlaydi va keraksiz nusxa olmaydi. Bu 12-mavzudagi “vektorni `const&` bilan uzating” qoidasiga o‘xshaydi.

**Diqqat: keng tarqalgan xatolar**

- `<stdexcept>` ni ulashni unutish. Ba’zi kompilyatorlarda u boshqa sarlavhalar orqali tasodifan ulangan bo‘ladi, boshqalarida esa kod kompilyatsiya qilinmaydi.
- Xato holatiga mos kelmaydigan tur tanlash, masalan, noto‘g‘ri argument uchun `runtime_error`.
- Xabarsiz yoki ma’nosiz xabar bilan istisno otish: `throw runtime_error("Xato");`.
- `catch (const exception& e)` ni aniqroq bloklardan oldin yozish.
- Istisnoni qiymat bo‘yicha ushlash: `catch (exception e)`.
- Butun son to‘lib ketishi yoki nolga butun bo‘lish avtomatik istisno otadi deb o‘ylash.

### Bob bo‘yicha xulosa

Standart istisnolar xatoning turini va xabarini birga tashiydi. Ular `exception` ildizli ierarxiyani tashkil qiladi: `logic_error` oilasi dastur mantiqidagi, `runtime_error` oilasi esa faqat ish vaqtida aniqlanadigan xatolar uchun. Xabar istisno yaratilganda beriladi va `what()` bilan olinadi. Umumiy tur uchun yozilgan `catch` barcha xususiy turlarni ham ushlaydi, shuning uchun `catch` bloklari aniqdan umumiyga qarab joylashtiriladi. Istisno doim `const` havola bilan ushlanadi, aks holda kesilish tufayli xabar yo‘qoladi. Protsessor sezgan to‘lib ketish yoki nolga bo‘lish C++ istisnosiga aylanmaydi: istisnolar faqat aniq yozilgan `throw` orqali paydo bo‘ladi.

### Nazorat savollari

1. Nega `int` yoki satr o‘rniga standart istisno turlaridan foydalanish afzal?
2. `logic_error` va `runtime_error` oilalarining farqi nima? Har biriga misol keltiring.
3. `catch (const logic_error& e)` qaysi istisnolarni ushlaydi?
4. Nega 2-misolda ko‘paytmaning o‘zini emas, `a > INT_MAX / b` shartini tekshirdik?
5. `catch` bloklarini qanday tartibda yozish kerak va nima uchun?
6. Kesilish (slicing) nima? Uni qanday oldini olish mumkin?

### Amaliy topshiriqlar

**1-topshiriq.** `double uchburchak_yuzi(double a, double b, double c)` funksiyasini yozing (Geron formulasi). Tomonlardan biri musbat bo‘lmasa `invalid_argument`, uchburchak tengsizligi bajarilmasa `domain_error` otilsin. Xabarlarda tomonlar qiymati ko‘rsatilsin.

**2-topshiriq.** `int qosh(int a, int b)` funksiyasini yozing: yig‘indi `int` ga sig‘masa, `overflow_error` otsin. Musbat va manfiy sonlar uchun ham to‘g‘ri tekshiring (`INT_MIN` ni ham hisobga oling).

**3-topshiriq.** 3-misoldagi `catch` bloklarini to‘g‘ri tartibga keltiring va ular orasiga `catch (const logic_error& e)` ni qo‘shing. `v.at(10)` ni qaysi blok ushlaydi? Ogohlantirish yo‘qoldimi?

**4-topshiriq.** Uchta funksiya yozing: biri `invalid_argument`, biri `out_of_range`, biri `runtime_error` otsin. `main` da bitta `try` ichida foydalanuvchi tanlagan funksiyani chaqiring va to‘rtta `catch` (uchta aniq va bitta umumiy) yozing.

**5-topshiriq.** 4-misoldagi qiymat bo‘yicha ushlashni `catch (out_of_range e)` ga almashtiring. Xabar saqlandimi? Nega? Ogohlantirish chiqdimi?

**6-topshiriq.** 12-mavzudagi “Talabalar reytingi” loyihasining `talaba_qosh` funksiyasini o‘zgartiring: noto‘g‘ri ball kiritilganda xabar chiqarish o‘rniga `out_of_range` otsin, `main` esa uni ushlab, foydalanuvchiga xabar bersin.

## 5-bob. Kutubxona funksiyalari otadigan istisnolar

### Bobning maqsadi

Ushbu bobda oldingi mavzularda ishlatgan standart kutubxona funksiyalaridan qaysilari istisno otishi va qachon otishi ko‘rib chiqiladi: vektor va satrlarning `at()` metodi, `substr`, satrni songa aylantiruvchi `stoi` va `stod`, xotira ajratuvchi `new`. Bu bilimlar 9, 11 va 12-mavzularda ko‘rgan xatolarni endi to‘g‘ri qayta ishlash imkonini beradi.

Bob yakunida talaba qaysi kutubxona funksiyasi qanday istisno otishini bilishi, `stoi` ning qaysi holatlarda istisno otishini va qaysi holatda indamay qisman natija berishini ajrata olishi, `new` muvaffaqiyatsiz bo‘lganda nima sodir bo‘lishini tushuntira olishi hamda bu istisnolarni o‘z dasturida ushlay olishi kerak.

### 5.1. `at()` va `substr`: `out_of_range`

12-mavzuning 3.1-bo‘limida `vector::at` chegarani tekshirib, `out_of_range` otishini ko‘rgan edik. `string` ning ham xuddi shunday metodlari bor.

**1-misol. Chegarani tekshiruvchi metodlar**

```cpp
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {1, 2, 3};
    string s = "Salom";

    try { v.at(5) = 0; }
    catch (const out_of_range& e) { cout << "vector::at   -> " << e.what() << endl; }

    try { cout << s.at(10) << endl; }
    catch (const out_of_range& e) { cout << "string::at   -> " << e.what() << endl; }

    try { cout << s.substr(7, 2) << endl; }
    catch (const out_of_range& e) { cout << "substr       -> " << e.what() << endl; }

    cout << "s.substr(2, 100) = \"" << s.substr(2, 100) << "\"" << endl;   // xato emas
    return 0;
}
```

Natija:

```text
vector::at   -> vector::_M_range_check: __n (which is 5) >= this->size() (which is 3)
string::at   -> basic_string::at: __n (which is 10) >= this->size() (which is 5)
substr       -> basic_string::substr: __pos (which is 7) > this->size() (which is 5)
s.substr(2, 100) = "lom"
```

**Tahlil:** uchala metod ham indeksni tekshirdi va `out_of_range` otdi. GCC kutubxonasining xabarlari bir xil tuzilgan: qaysi metod, qaysi indeks va hozirgi o‘lcham. Oxirgi qatorga e’tibor bering: `substr(2, 100)` xato emas. `substr` faqat **boshlang‘ich o‘rin** (`pos`) satr uzunligidan katta bo‘lsa istisno otadi. Uzunlik ortiqcha bo‘lsa, satr oxirigacha bo‘lgan qism qaytariladi (9-mavzu).

**Eslatma:** `v[i]` va `s[i]` hech qachon istisno otmaydi. Ular chegarani tekshirmaydi (12-mavzu, 3.1-bo‘lim). Istisno kerak bo‘lsa, `at()` ishlatiladi.

### 5.2. Satrni songa aylantirish: `stoi`, `stod`

`<string>` sarlavhasida satrni songa aylantiruvchi funksiyalar bor:

| Funksiya              | Natija turi         |
| --------------------- | ------------------- |
| `stoi(s)`             | `int`               |
| `stol(s)`, `stoll(s)` | `long`, `long long` |
| `stod(s)`             | `double`            |

Ikkala istisno holati bor: satr son bilan boshlanmasa — `invalid_argument`, son turga sig‘masa — `out_of_range`. Ixtiyoriy ikkinchi parametr `size_t* pos` orqali funksiya nechta belgi o‘qiganini qaytaradi.

**2-misol.** **`stoi`** **ning turli holatlari**

```cpp
#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

int main() {
    string sinovlar[] = {"123", "  -45", "12abc", "abc", "99999999999"};

    for (const string& s : sinovlar) {
        cout << "\"" << s << "\": ";
        try {
            size_t pos;                     // nechta belgi o'qilganini stoi yozadi
            int n = stoi(s, &pos);
            cout << "son = " << n << ", o'qilgan belgilar = " << pos
                 << " / " << s.size() << endl;
        } catch (const invalid_argument& e) {
            cout << "invalid_argument (" << e.what() << ")" << endl;
        } catch (const out_of_range& e) {
            cout << "out_of_range (" << e.what() << ")" << endl;
        }
    }
    return 0;
}
```

Natija:

```text
"123": son = 123, o'qilgan belgilar = 3 / 3
"  -45": son = -45, o'qilgan belgilar = 5 / 5
"12abc": son = 12, o'qilgan belgilar = 2 / 5
"abc": invalid_argument (stoi)
"99999999999": out_of_range (stoi)
```

**Tahlil:**

- `"123"` va `"  -45"` to‘liq o‘qildi. Boshidagi bo‘shliqlar tashlab yuboriladi, ishora qabul qilinadi.
- `"12abc"` — eng xavfli holat. `stoi` istisno **otmadi**: u boshidagi “12” ni o‘qib, qolganini indamay qoldirdi. Faqat `pos = 2` satr uzunligi 5 dan kichik ekani muammoni ko‘rsatadi. Agar foydalanuvchi “12abc” kiritsa, `pos` tekshirilmasa, dastur uni 12 deb qabul qiladi.
- `"abc"` son bilan boshlanmaydi: `invalid_argument`.
- `"99999999999"` `int` ga sig‘maydi: `out_of_range`.
- `what()` ikkala holatda ham faqat funksiya nomini (`"stoi"`) qaytardi. Foydalanuvchiga tushunarli xabar berish uchun istisnoni ushlab, o‘z xabarimiz bilan qayta otamiz (6.3-bo‘lim).

**Muhim:** satrni songa aylantirganda doim ikki narsani tekshiring: istisnolarni ushlang va `pos == s.size()` ekaniga ishonch hosil qiling.

### 5.3. `new` va `bad_alloc`

11-mavzuda `new` dan keyin `nullptr` ni tekshirmagan edik. Sababi: oddiy `new` muvaffaqiyatsiz bo‘lganda `nullptr` qaytarmaydi, balki `std::bad_alloc` istisnosini otadi.

**3-misol. Juda katta xotira so‘rash**

```cpp
#include <iostream>
#include <new>          // bad_alloc
#include <stdexcept>
#include <vector>
using namespace std;

int main() {
    try {
        long long n = 1000000000000LL;      // 10^12 ta int = 4 TB
        int* p = new int[n];
        cout << "Ajratildi" << endl;
        delete[] p;
    } catch (const bad_alloc& e) {
        cout << "new int[10^12]   -> bad_alloc: " << e.what() << endl;
    }

    try {
        vector<int> v(1000000000000LL);
        cout << "Yaratildi" << endl;
    } catch (const bad_alloc& e) {
        cout << "vector(10^12)    -> bad_alloc: " << e.what() << endl;
    }

    try {
        vector<int> v;
        v.reserve(v.max_size() + 1);
    } catch (const length_error& e) {
        cout << "reserve(max+1)   -> length_error: " << e.what() << endl;
    }
    return 0;
}
```

Natija (namunaviy, Linux):

```text
new int[10^12]   -> bad_alloc: std::bad_alloc
vector(10^12)    -> bad_alloc: std::bad_alloc
reserve(max+1)   -> length_error: vector::reserve
```

**Tahlil:** $10^{12}$ ta `int` 4 TB xotira talab qiladi. Operatsion tizim bunday blokni bermadi va `new` `bad_alloc` otdi. Vektor ichida ham `new` ishlaydi (12-mavzu, 1.3-bo‘lim), shuning uchun u ham `bad_alloc` otdi. `reserve(max_size() + 1)` esa xotiraga murojaat qilishdan oldin rad etildi: vektor bunday o‘lchamni umuman qabul qila olmaydi va `length_error` otdi.

**Apparat darajasida: xotira qachon “yetmaydi”?**

Linux da `new` so‘ragan xotira darhol fizik operativ xotiradan olinmaydi: jarayonga faqat **virtual manzillar** oralig‘i beriladi. Haqiqiy sahifalar (odatda 4 KB) ularga birinchi marta yozilganda ajratiladi. Shuning uchun kompyuterda 8 GB xotira bo‘lsa ham, 10 GB lik `new` ko‘pincha muvaffaqiyatli bo‘ladi va muammo faqat keyin, blok to‘ldirilganda paydo bo‘ladi. Bu xususiyat **overcommit** deyiladi. Ammo 4 TB kabi aniq imkonsiz so‘rovlarni tizim darhol rad etadi va bu holda `bad_alloc` otiladi. Demak, `bad_alloc` ni ushlash foydali, lekin u xotira yetishmasligining barcha holatlarini qamrab olmaydi.

**Eslatma:** `new` ning istisno otmaydigan shakli ham bor: `int* p = new (nothrow) int[n];` (`<new>` sarlavhasi). U muvaffaqiyatsiz bo‘lsa, `nullptr` qaytaradi va natijani 1-bobdagidek tekshirish kerak bo‘ladi.

### 5.4. Umumlashtiruvchi jadval

| Funksiya                                                | Istisno            | Qachon                                   |
| ------------------------------------------------------- | ------------------ | ---------------------------------------- |
| `vector::at(i)`, `string::at(i)`                        | `out_of_range`     | `i >= size()`                            |
| `string::substr(pos, n)`                                | `out_of_range`     | `pos > size()`                           |
| `stoi`, `stol`, `stoll`, `stod`                         | `invalid_argument` | satr son bilan boshlanmaydi              |
| `stoi`, `stol`, `stoll`, `stod`                         | `out_of_range`     | son turga sig‘maydi                      |
| `new`, `new[]`                                          | `bad_alloc`        | xotira ajratib bo‘lmadi                  |
| `vector`: `push_back`, `resize`, `reserve`, konstruktor | `bad_alloc`        | xotira ajratib bo‘lmadi                  |
| `vector::reserve`, `resize`                             | `length_error`     | o‘lcham `max_size()` dan katta           |
| `v[i]`, `s[i]`, `front()`, `back()`                     | yo‘q               | tekshirmaydi: aniqlanmagan xatti-harakat |

**Diqqat: keng tarqalgan xatolar**

- `v[i]` yoki `s[i]` istisno otadi deb o‘ylab, ularni `try` ichiga olish. Ular hech narsani tekshirmaydi.
- `stoi` natijasini `pos` bilan tekshirmaslik. `"12abc"` va `"3.5"` istisnosiz 12 va 3 ga aylanadi.
- `stoi` dan chiqqan `what()` xabarini to‘g‘ridan-to‘g‘ri foydalanuvchiga ko‘rsatish. “stoi” so‘zi foydalanuvchiga hech narsa demaydi.
- `new` dan keyin `if (p == nullptr)` deb tekshirish. Oddiy `new` hech qachon `nullptr` qaytarmaydi, bu tekshiruv befoyda.
- `bad_alloc` ni `<stdexcept>` da deb hisoblash. U `<new>` sarlavhasida, lekin `catch (const exception& e)` uni ham ushlaydi.

### Bob bo‘yicha xulosa

Standart kutubxona funksiyalari xato holatlarini 4-bobdagi standart istisnolar orqali bildiradi. `at()` va `substr` chegaradan chiqishda `out_of_range` otadi, `[]` esa hech narsani tekshirmaydi. `stoi` va `stod` satr son bilan boshlanmasa `invalid_argument`, son sig‘masa `out_of_range` otadi, lekin satr oxiridagi ortiqcha belgilarni indamay qoldiradi, shuning uchun `pos` ni tekshirish shart. `new` va vektor xotira ajrata olmasa `bad_alloc` otadi, juda katta o‘lcham so‘ralganda vektor `length_error` otadi. Linux dagi overcommit tufayli `bad_alloc` faqat aniq imkonsiz so‘rovlarda kafolatlanadi.

### Nazorat savollari

1. `v.at(i)` va `v[i]` noto‘g‘ri indeksda qanday farq qiladi?
2. `s.substr(7, 2)` va `s.substr(2, 100)` 5 harfli satr uchun qanday natija beradi? Nega?
3. `stoi` qaysi holatlarda istisno otadi? `"12abc"` uchun nima bo‘ladi?
4. `stoi` ning `pos` parametri nima uchun kerak?
5. Nega oddiy `new` dan keyin `nullptr` ni tekshirish befoyda?
6. Overcommit nima va u `bad_alloc` ning ishonchliligiga qanday ta’sir qiladi?

### Amaliy topshiriqlar

**1-topshiriq.** Foydalanuvchidan so‘z va ikki son (`pos`, `n`) so‘rab, `substr` natijasini chiqaruvchi dastur yozing. `out_of_range` ni ushlab, “Boshlang‘ich o‘rin so‘z uzunligidan katta” deb xabar bering.

**2-topshiriq.** 2-misolni `stod` uchun takrorlang: `"3.14"`, `"2.5e3"`, `"1,5"`, `".5"`, `"abc"`, `"1e999"` satrlarini sinab ko‘ring. Har biri uchun natijani tushuntiring.

**3-topshiriq.** `bool butun_sonmi(const string& s)` funksiyasini yozing: satr to‘liq butun son bo‘lsa `true`, aks holda `false` qaytarsin. `stoi`, `pos` va `try`–`catch` dan foydalaning.

**4-topshiriq.** 3-misolga `new (nothrow)` variantini qo‘shing va natijani `nullptr` bilan tekshiring. Ikkala usulning kodini solishtiring.

**5-topshiriq.** Foydalanuvchi kiritgan `n` uchun `vector<int> v(n);` yaratadigan dastur yozing. Juda katta va manfiy `n` lar uchun qanday istisnolar otilishini aniqlang. Manfiy son `size_t` ga o‘girilganda nima bo‘lishini 12-mavzuning 3.3-bo‘limi bilan bog‘lab tushuntiring.

**6-topshiriq.** 9-mavzudagi biror satr bilan ishlovchi dasturingizda (masalan, so‘zlarni ajratish) `[]` ni `at()` ga almashtiring va `main` ga `catch (const out_of_range& e)` qo‘shing. Dasturni chekka holatlar (bo‘sh satr, bitta harf) bilan sinab ko‘ring.

## 6-bob. Foydalanuvchi kiritishini tekshirish

### Bobning maqsadi

Ushbu bobda bajarilish vaqtidagi xatolarning eng ko‘p uchraydigan manbai — foydalanuvchining noto‘g‘ri kiritishi bilan ishlash o‘rganiladi. `cin` noto‘g‘ri ma’lumotga duch kelganda qanday holatga tushishi, bu holatdan qanday chiqish mumkinligi va satrni o‘qib, uni `stoi` bilan tekshirish orqali ishonchli kiritish funksiyasini yozish ko‘riladi. Bob oxirida istisno va oddiy `if` tekshiruvining qachon qo‘llanishi muhokama qilinadi.

Bob yakunida talaba `cin` ning xato holatini aniqlay olishi va `clear()` hamda `ignore()` bilan uni tiklay olishi, noto‘g‘ri kiritishda qayta so‘raydigan sikl yoza olishi, `getline` va `stoi` asosida xatolarni istisnolar orqali bildiradigan kiritish funksiyasini tuza olishi hamda istisno yoki `if` dan qaysi birini tanlashni asoslay olishi kerak.

### 6.1. `cin` noto‘g‘ri ma’lumotga duch kelganda

`cin >> x` butun son kutayotgan paytda foydalanuvchi harf kiritsa, nima bo‘ladi?

**1-misol. Bir marta noto‘g‘ri kiritish**

```cpp
#include <iostream>
using namespace std;

int main() {
    int yosh = -1;
    for (int urinish = 1; urinish <= 3; urinish++) {
        cout << "Yoshingizni kiriting: ";
        cin >> yosh;
        cout << "  yosh = " << yosh
             << ", cin.fail() = " << cin.fail() << endl;
    }
    return 0;
}
```

Natija (foydalanuvchi faqat birinchi so‘rovga `abc` kiritdi):

```text
Yoshingizni kiriting: abc
  yosh = 0, cin.fail() = 1
Yoshingizni kiriting:   yosh = 0, cin.fail() = 1
Yoshingizni kiriting:   yosh = 0, cin.fail() = 1
```

**Tahlil:** foydalanuvchi faqat bir marta `abc` kiritdi, lekin dastur qolgan ikki so‘rovda kutmadi ham. Uchala holatda ham `yosh = 0` va `cin.fail() = 1` bo‘ldi. Bunga ikki sabab bor:

1. `cin` “abc” ni songa aylantira olmadi va **xato holatiga** o‘tdi (`failbit` bayrog‘i o‘rnatildi). Bu holatdagi oqim keyingi barcha o‘qishlarni o‘qimasdan rad etadi.
2. “abc” belgilari kiritish buferidan olib tashlanmadi, ular hamon u yerda turibdi.

C++11 dan boshlab muvaffaqiyatsiz o‘qishda o‘zgaruvchiga 0 yoziladi. Shuning uchun boshlang‘ich qiymat −1 bo‘lsa ham, 0 chiqdi.

**Muhim:** `cin >> x` o‘zi **istisno otmaydi**. U faqat holat bayroqlarini o‘rnatadi va bu bayroqlarni dasturchi o‘zi tekshirishi kerak. Bu 1-bobdagi qaytarish kodi usulining o‘zi: tekshirilmasa, xato jimgina tarqaladi.

**Apparat darajasida:** klaviaturadan kiritilgan belgilar avval operatsion tizimning terminal buferiga, Enter bosilgandan keyin esa butun qator `cin` ning ichki buferiga tushadi. `cin >> yosh` shu bufer ichidan birinchi bo‘lmagan belgini o‘qiydi: `'a'` raqam emas, shuning uchun o‘qish to‘xtaydi va ko‘rsatkich joyida qoladi. Keyingi `>>` ham aynan shu `'a'` ga duch keladi. Buferni bo‘shatmasdan siklni qancha takrorlasangiz ham, natija o‘zgarmaydi.

### 6.2. Xato holatini tiklash: `clear()` va `ignore()`

Oqimni qayta ishlatish uchun ikki ish qilish kerak:

- `cin.clear()` — xato bayroqlarini tozalaydi, oqim yana o‘qishga tayyor bo‘ladi;
- `cin.ignore(n, '\n')` — buferdan `n` tagacha belgini yoki `'\n'` gacha bo‘lgan hamma narsani tashlab yuboradi.

`n` o‘rniga odatda `numeric_limits<streamsize>::max()` (`<limits>` sarlavhasi) yoziladi: bu “qator oxirigacha, qancha bo‘lsa ham” degan ma’noni beradi.

**2-misol. To‘g‘ri qiymat kiritilguncha so‘rash**

```cpp
#include <iostream>
#include <limits>      // numeric_limits
using namespace std;

int main() {
    int yosh;
    while (true) {
        cout << "Yoshingizni kiriting: ";
        if (cin >> yosh && yosh >= 0 && yosh <= 150)
            break;                                    // to'g'ri qiymat
        if (cin.eof()) return 1;                      // kiritish tugagan
        cout << "  Noto'g'ri qiymat, qaytadan kiriting." << endl;
        cin.clear();                                  // xato holatini tozalash
        cin.ignore(numeric_limits<streamsize>::max(), '\n');   // qatorni tashlab yuborish
    }
    cout << "Qabul qilindi: " << yosh << endl;
    return 0;
}
```

Natija:

```text
Yoshingizni kiriting: abc
  Noto'g'ri qiymat, qaytadan kiriting.
Yoshingizni kiriting: -7
  Noto'g'ri qiymat, qaytadan kiriting.
Yoshingizni kiriting: 200 yosh
  Noto'g'ri qiymat, qaytadan kiriting.
Yoshingizni kiriting: 19
Qabul qilindi: 19
```

**Tahlil:** `if (cin >> yosh && ...)` shartida `cin >> yosh` o‘qish muvaffaqiyatli bo‘lsa rost bo‘ladi. “abc” da o‘qish muvaffaqiyatsiz bo‘ldi, “-7” va “200 yosh” da esa son o‘qildi, lekin oraliq sharti bajarilmadi. Uchala holatda ham `clear()` va `ignore()` bajarildi: “200 yosh” dagi qolgan “ yosh” ham tashlab yuborildi. Agar kiritish butunlay tugasa (fayl oxiri yoki Ctrl+D), `cin.eof()` rost bo‘ladi va dastur cheksiz siklga tushmasdan chiqadi.

Bu usulning kamchiligi bor: “12abc” kiritilsa, `cin >> yosh` 12 ni o‘qiydi va uni qabul qiladi. Bunday holatlarni ham aniq rad etish uchun butun qatorni satr sifatida o‘qib, keyin tekshirish kerak.

### 6.3. `getline` va `stoi` bilan ishonchli kiritish

G‘oya: foydalanuvchi kiritgan butun qatorni `getline` bilan satrga o‘qiymiz (9-mavzu), so‘ng uni 5.2-bo‘limdagidek `stoi` va `pos` bilan tekshiramiz. Ishni ikki funksiyaga bo‘lamiz:

- `songa` — satrni songa aylantiradi va har bir xato uchun tushunarli xabarli istisno otadi;
- `son_sora` — to‘g‘ri son kiritilguncha so‘raydi va har bir xatoda xabarni ko‘rsatadi.

**3-misol. Xavfsiz kiritish funksiyasi**

```cpp
#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

// Satrni butun songa aylantiradi va oraliqni tekshiradi.
// Xato bo'lsa, tushunarli xabar bilan istisno otadi.
int songa(const string& s, int min, int max) {
    size_t pos;
    int n;
    try {
        n = stoi(s, &pos);
    } catch (const invalid_argument&) {
        throw invalid_argument("\"" + s + "\" son emas");
    } catch (const out_of_range&) {
        throw out_of_range("\"" + s + "\" juda katta son");
    }
    if (pos != s.size())
        throw invalid_argument("\"" + s + "\" ichida ortiqcha belgilar bor");
    if (n < min || n > max)
        throw out_of_range(to_string(n) + " son " + to_string(min) + ".." + to_string(max) + " oralig'ida emas");
    return n;
}

// Foydalanuvchidan to'g'ri son kiritilguncha so'raydi
int son_sora(const string& sorov, int min, int max) {
    string qator;
    while (true) {
        cout << sorov;
        if (!getline(cin, qator))
            throw runtime_error("Kiritish tugadi");
        try {
            return songa(qator, min, max);
        } catch (const exception& e) {
            cout << "  Xato: " << e.what() << ". Qaytadan kiriting." << endl;
        }
    }
}

int main() {
    try {
        int oy = son_sora("Oy raqami (1-12): ", 1, 12);
        cout << "Qabul qilindi: " << oy << endl;
    } catch (const runtime_error& e) {
        cout << e.what() << endl;
    }
    return 0;
}
```

Natija:

```text
Oy raqami (1-12): mart
  Xato: "mart" son emas. Qaytadan kiriting.
Oy raqami (1-12): 3.5
  Xato: "3.5" ichida ortiqcha belgilar bor. Qaytadan kiriting.
Oy raqami (1-12): 13
  Xato: 13 son 1..12 oralig'ida emas. Qaytadan kiriting.
Oy raqami (1-12): 99999999999
  Xato: "99999999999" juda katta son. Qaytadan kiriting.
Oy raqami (1-12):  7
Qabul qilindi: 7
```

**Tahlil:** to‘rt xil noto‘g‘ri kiritish to‘rt xil aniq xabar bilan rad etildi. `songa` funksiyasi `stoi` ning qisqa xabarli istisnolarini ushlab, **o‘z xabari bilan yangi istisno** otdi: “stoi” o‘rniga “"mart" son emas”. “3.5” ni `stoi` 3 deb o‘qigan edi, lekin `pos != s.size()` tekshiruvi buni ushladi. Boshida bo‘shliq bo‘lgan “ 7” qabul qilindi, chunki `stoi` boshidagi bo‘shliqlarni o‘tkazib yuboradi.

`son_sora` barcha xatolarni bitta `catch (const exception& e)` bilan ushladi va qaytadan so‘radi. Kiritish butunlay tugasa, u o‘zi qayta ishlay olmaydigan vaziyatga duch keladi va `runtime_error` otib, qarorni `main` ga qoldiradi. Har bir funksiya faqat o‘zi hal qila oladigan xatoni ushladi, qolganini yuqoriga uzatdi.

### 6.4. Istisno yoki `if`?

3-misolda ikkala usul ham ishlatildi. Qaysi birini qachon tanlash kerak?

| Vaziyat                                                                           | Tavsiya                   | Sabab                                        |
| --------------------------------------------------------------------------------- | ------------------------- | -------------------------------------------- |
| Xato aniqlangan joyning o‘zida hal qilinadi                                       | `if`                      | istisnoning keragi yo‘q                      |
| Xato bir joyda aniqlanadi, boshqa joyda (bir necha pog‘ona yuqorida) hal qilinadi | istisno                   | oradagi funksiyalar tegilmaydi               |
| Funksiya o‘z vazifasini bajara olmaydi va natija qaytara olmaydi                  | istisno                   | noto‘g‘ri natijadan ko‘ra to‘xtash yaxshiroq |
| Natija kutilgan va oddiy (“qidirilgan element yo‘q”)                              | maxsus qiymat yoki `bool` | bu xato emas, oddiy javob                    |
| Holat tez-tez, katta sikl ichida takrorlanadi                                     | `if`                      | `throw` qimmat (3.5-bo‘lim)                  |

**Eslatma:** oqimni xato holatida istisno otadigan qilib sozlash ham mumkin: `cin.exceptions(ios::failbit);`. Shundan keyin muvaffaqiyatsiz o‘qish `ios_base::failure` istisnosini otadi. Bu usul 14-mavzuda fayllar bilan ishlashda ko‘riladi.

**Diqqat: keng tarqalgan xatolar**

- `cin >> x` dan keyin muvaffaqiyatni tekshirmaslik.
- `clear()` ni chaqirib, `ignore()` ni unutish (yoki aksincha). Bufer bo‘shatilmasa, sikl cheksiz davom etadi.
- `clear()` dan oldin `ignore()` chaqirish. Xato holatidagi oqim `ignore()` ni ham bajarmaydi.
- Kiritish tugashini (`eof`) hisobga olmaslik. Fayldan yo‘naltirilgan kiritishda dastur cheksiz siklga tushadi.
- `cin >> n` va `getline` ni aralashtirib ishlatish. `>>` qator oxiridagi `'\n'` ni buferda qoldiradi va keyingi `getline` bo‘sh qator o‘qiydi (9-mavzu).
- `stoi` ning texnik xabarini (“stoi”) foydalanuvchiga ko‘rsatish.

### Bob bo‘yicha xulosa

`cin >> x` noto‘g‘ri ma’lumotda istisno otmaydi: oqim xato holatiga o‘tadi, noto‘g‘ri belgilar buferda qoladi va keyingi barcha o‘qishlar rad etiladi. Oqimni tiklash uchun `clear()` va `ignore()` ni shu tartibda chaqirish kerak. Ishonchliroq usul — butun qatorni `getline` bilan o‘qib, `stoi` va `pos` bilan tekshirish. Bunda past darajadagi funksiya har bir xato uchun tushunarli xabarli istisno otadi, yuqori darajadagi funksiya esa uni ushlab, qayta so‘raydi. Xato aniqlangan joyda hal qilinsa, oddiy `if` yetarli. Xato yuqoriga uzatilishi yoki funksiya o‘z vazifasini bajara olmasa, istisno ishlatiladi.

### Nazorat savollari

1. `cin >> x` butun son kutganda “abc” kiritilsa, oqim va bufer qanday holatda qoladi?
2. Nega 1-misolda dastur ikkinchi va uchinchi so‘rovda kutmadi?
3. `clear()` va `ignore()` nima qiladi va nega aynan shu tartibda chaqiriladi?
4. 2-misoldagi usul “12abc” kiritishini nega rad eta olmaydi?
5. 3-misolda `songa` funksiyasi nega `stoi` ning istisnolarini ushlab, yangisini otadi?
6. Qaysi holatlarda istisno, qaysilarida oddiy `if` tanlanadi?

### Amaliy topshiriqlar

**1-topshiriq.** 1-misolga `cin.clear()` va `cin.ignore(...)` qo‘shib, dastur har safar kiritishni kutadigan qiling. Keyin faqat `clear()` ni qoldirib sinab ko‘ring va farqni tushuntiring.

**2-topshiriq.** 2-misol asosida `double` qiymat (masalan, harorat −50..60) so‘raydigan dastur yozing. “abc”, “100”, “-273” va “36.6” bilan sinang.

**3-topshiriq.** 3-misoldagi `songa` funksiyasini `double` uchun yozing: `double haqiqiyga(const string& s, double min, double max)`. `stod` dan foydalaning.

**4-topshiriq.** 3-misoldan foydalanib, foydalanuvchidan tug‘ilgan kun, oy va yilni ketma-ket so‘raydigan dastur yozing. Kun oralig‘i tanlangan oyga bog‘liq bo‘lsin (fevral uchun kabisa yilini hisobga oling).

**5-topshiriq.** 3-misolni kiritishni fayldan yo‘naltirib ishga tushiring: `./e20 < kirish.txt`, faylda faqat noto‘g‘ri qiymatlar bo‘lsin. Dastur qanday tugadi? `runtime_error` qayerda ushlandi?

**6-topshiriq.** `int menyu_tanlov(int bandlar_soni)` funksiyasini yozing: u 3-misoldagi `son_sora` yordamida foydalanuvchidan 0..`bandlar_soni` oralig‘idagi raqamni so‘rasin. Bu funksiyani 12-mavzudagi “Talabalar reytingi” loyihasining menyusiga qo‘llang.

## 7-bob. Istisnolar va xotira

### Bobning maqsadi

Ushbu bobda istisnolar va 11-mavzuda o‘rganilgan qo‘lda xotira boshqaruvi o‘rtasidagi xavfli bog‘liqlik ko‘rib chiqiladi. `new` va `delete` oralig‘ida istisno otilganda xotira qanday sizib ketishi AddressSanitizer yordamida ko‘rsatiladi va vektor bu muammoni qanday hal qilishi isbotlanadi. Shuningdek, `noexcept` kalit so‘zi va istisnolarni ishlatishning umumiy qoidalari keltiriladi.

Bob yakunida talaba nega istisno otilganda `delete[]` bajarilmay qolishini tushuntira olishi, sizishni AddressSanitizer bilan aniqlay olishi, xotirani vektorga topshirib, kodni istisnolarga chidamli qila olishi, `noexcept` ning ma’nosini bilishi hamda qaytarish kodlari va istisnolarni bir qancha belgilar bo‘yicha taqqoslay olishi kerak.

### 7.1. Istisno va `delete[]`: yangi sizish manbai

11-mavzuning 6-bobida xotira sizishining sabablaridan biri — funksiyadan `delete[]` gacha erta chiqib ketish ekanini ko‘rgan edik. `throw` ham funksiyadan erta chiqishning bir ko‘rinishi, faqat u ko‘zga kamroq tashlanadi: `throw` boshqa funksiya ichida, hatto kutubxona ichida bo‘lishi mumkin.

**1-misol.** **`new[]`** **dan keyin istisno**

```cpp
#include <iostream>
#include <stdexcept>
using namespace std;

double ortacha_ball(int n) {
    int* ballar = new int[n];              // uyumdan joy
    for (int i = 0; i < n; i++)
        ballar[i] = 70 + i;
    if (n > 3)
        throw runtime_error("Guruhda 3 tadan ortiq talaba bo'lmasligi kerak");
    double s = 0;
    for (int i = 0; i < n; i++) s += ballar[i];
    delete[] ballar;                       // istisnoda bu qatorga yetilmaydi!
    return s / n;
}

int main() {
    try {
        cout << ortacha_ball(3) << endl;
        cout << ortacha_ball(5) << endl;
    } catch (const exception& e) {
        cout << "Xato: " << e.what() << endl;
    }
    return 0;
}
```

Natija (`-fsanitize=address` bilan, qisqartirilgan):

```text
71
Xato: Guruhda 3 tadan ortiq talaba bo'lmasligi kerak

=================================================================
==498==ERROR: LeakSanitizer: detected memory leaks

Direct leak of 20 byte(s) in 1 object(s) allocated from:
    #0 0x7ff3396fe6c8 in operator new[](unsigned long)
    #1 0x55a23e1ac3fa in ortacha_ball(int) e21.cpp:6
    #2 0x55a23e1ac5d5 in main e21.cpp:20

SUMMARY: AddressSanitizer: 20 byte(s) leaked in 1 allocation(s).
```

**Tahlil:** birinchi chaqiruv (`n = 3`) to‘g‘ri ishladi va xotirani bo‘shatdi. Ikkinchisida (`n = 5`) 20 baytlik blok ajratildi, keyin istisno otildi. Stek bo‘shatilganda `ballar` ko‘rsatkichi yo‘q qilindi, lekin u **oddiy ko‘rsatkich**: uning yo‘q qilinishi u ko‘rsatgan uyumdagi blokka hech qanday ta’sir qilmaydi. `delete[] ballar;` qatoriga esa navbat kelmadi. LeakSanitizer sizishni aniqladi va blok qayerda ajratilganini ko‘rsatdi: `e21.cpp` ning 6-qatori.

Istisno ushlandi va dastur davom etdi. Shuning uchun sizish ko‘zga tashlanmaydi: dastur to‘g‘ri ishlayotgandek ko‘rinadi. Bunday funksiya ko‘p marta chaqirilsa, xotira asta-sekin tugaydi.

### 7.2. Yechim: xotirani vektorga topshirish

3.2-bo‘limda stek bo‘shatilganda lokal obyektlar to‘g‘ri yo‘q qilinishini aytgan edik. Vektor yo‘q qilinganda esa u o‘z blokini o‘zi bo‘shatadi (12-mavzu, 1.4-bo‘lim). Demak, xotirani ko‘rsatkich o‘rniga vektor ushlab tursa, istisno otilganda ham blok qaytariladi.

**2-misol. Xuddi shu funksiya vektor bilan**

```cpp
#include <iostream>
#include <stdexcept>
#include <vector>
using namespace std;

double ortacha_ball(int n) {
    vector<int> ballar(n);                 // xotirani vektor boshqaradi
    for (int i = 0; i < n; i++)
        ballar[i] = 70 + i;
    if (n > 3)
        throw runtime_error("Guruhda 3 tadan ortiq talaba bo'lmasligi kerak");
    double s = 0;
    for (int b : ballar) s += b;
    return s / n;
}                                          // istisnoda ham vektor bo'shatiladi

int main() {
    try {
        cout << ortacha_ball(3) << endl;
        cout << ortacha_ball(5) << endl;
    } catch (const exception& e) {
        cout << "Xato: " << e.what() << endl;
    }
    return 0;
}
```

Natija (`-fsanitize=address` bilan):

```text
71
Xato: Guruhda 3 tadan ortiq talaba bo'lmasligi kerak
```

**Tahlil:** natija bir xil, lekin LeakSanitizer hech narsa demadi: sizish yo‘q. Istisno otilganda stek bo‘shatildi, `ballar` vektori yo‘q qilindi va u o‘z blokini bo‘shatdi. Biz `try`–`catch` ham, qo‘shimcha `delete[]` ham yozmadik. Bu tamoyil C++ da **RAII** (Resource Acquisition Is Initialization — “resursni olish — bu ishga tushirish”) deb ataladi: resurs (xotira, fayl, tarmoq ulanishi) uni boshqaradigan obyekt yaratilganda olinadi va obyekt yo‘q qilinganda avtomatik qaytariladi. `vector` va `string` — RAII ning eng oddiy misollari. O‘z RAII turlaringizni yozish keyingi kurslarda, sinflar va destruktorlar bilan birga o‘rganiladi.

**Muhim:** istisnolar ishlatiladigan dasturda xotirani `new[]` / `delete[]` bilan qo‘lda boshqarmang. Har qanday funksiya chaqiruvi istisno otishi mumkin, demak har qanday `new` va `delete` oralig‘i potensial sizish. Vektor esa barcha chiqish yo‘llarida — `return` da ham, `throw` da ham — xotirani qaytaradi.

**Apparat darajasida:** 3.2-bo‘limdagi unwinder har bir kadrni olib tashlashdan oldin kompilyator yaratgan maxsus “tozalash” kod bo‘lagini (landing pad) chaqiradi. Bu bo‘lakda o‘sha kadrdagi obyektlarni yo‘q qilish buyruqlari yozilgan: vektor uchun uning blokini bo‘shatish, `int*` uchun esa hech narsa. Kompilyator ko‘rsatkich nimani ko‘rsatishini va uni bo‘shatish kerakmi-yo‘qmi, bilmaydi. Vektor esa buni biladi.

### 7.3. `noexcept`

Funksiya e’lonining oxiriga `noexcept` yozilsa, bu “funksiya istisno otmaydi” degan va’da bo‘ladi. Kompilyator bu va’daga ishonib, kodni biroz yaxshiroq optimallashtirishi mumkin. Agar va’da buzilsa, ya’ni `noexcept` funksiyadan istisno chiqmoqchi bo‘lsa, `terminate` darhol chaqiriladi.

**3-misol. Buzilgan va’da**

```cpp
#include <iostream>
#include <stdexcept>
using namespace std;

// noexcept: "bu funksiya istisno otmaydi" degan va'da
int bolish(int a, int b) noexcept {
    if (b == 0)
        throw invalid_argument("Nolga bo'lish");   // va'da buzildi
    return a / b;
}

int main() {
    try {
        cout << bolish(10, 2) << endl;
        cout << bolish(10, 0) << endl;
    } catch (const exception& e) {
        cout << "Ushlandi: " << e.what() << endl;  // bu yerga yetib kelinmaydi
    }
    return 0;
}
```

Kompilyator ogohlantirishi:

```text
e23.cpp:8:9: warning: 'throw' will always call 'terminate' [-Wterminate]
```

Natija:

```text
5
terminate called after throwing an instance of 'std::invalid_argument'
  what():  Nolga bo'lish
Aborted
```

**Tahlil:** `main` da `try`–`catch` bor edi va u `invalid_argument` ni ushlay olardi. Shunga qaramay, istisno ushlanmadi: `noexcept` chegarasidan o‘tishi bilan dastur to‘xtatildi. GCC buni kompilyatsiya paytida sezdi va ogohlantirdi.

`noexcept` ni faqat haqiqatan istisno otmaydigan, odatda kichik funksiyalarga yozing: oddiy hisob-kitob, ikki qiymatni almashtirish va shu kabilar. Shubha bo‘lsa, yozmang. Standart kutubxonada vektorning `size()`, `empty()`, `swap()` kabi metodlari `noexcept` deb e’lon qilingan.

**Eslatma:** sinflarning destruktorlari sukut bo‘yicha `noexcept`. Shu sababli destruktordan istisno otish dasturni to‘xtatadi. Bu keyingi kurslarda batafsil o‘rganiladi.

### 7.4. Istisnolarni ishlatish qoidalari

Butun mavzuni umumlashtirib, qaytarish kodlari va istisnolarni taqqoslaymiz:

| Belgi                               | Qaytarish kodi                      | Istisno                                   |
| ----------------------------------- | ----------------------------------- | ----------------------------------------- |
| Xatoni e’tiborsiz qoldirish         | oson: tekshiruvni unutish kifoya    | mumkin emas: ushlanmasa, dastur to‘xtaydi |
| Asosiy mantiqning tozaligi          | har chaqiruvdan keyin `if`          | xato alohida `catch` da                   |
| Chuqur zanjirda uzatish             | har pog‘ona qo‘lda uzatadi          | avtomatik tarqaladi                       |
| Xato haqida ma’lumot                | faqat son                           | tur va matnli xabar                       |
| Xato bo‘lmagandagi narx             | bitta taqqoslash                    | amalda nol                                |
| Xato bo‘lgandagi narx               | bitta taqqoslash                    | mikrosekundlar                            |
| Qo‘lda boshqariladigan xotira bilan | har bir `return` dan oldin `delete` | RAII (vektor) talab qilinadi              |

**Qoidalar:**

1. Funksiya o‘z vazifasini bajara olmasa va bu kamdan-kam holat bo‘lsa — istisno oting.
2. Standart istisno turlaridan foydalaning va xabarga aniq ma’lumot yozing.
3. Istisnoni u bilan haqiqatan biror narsa qila oladigan joyda ushlang. Oradagi funksiyalarga `try` yozish shart emas.
4. Doim `const&` bilan ushlang, aniqdan umumiyga tartiblang.
5. Bo‘sh `catch` yozmang: xatoni “yutish” uni yashiradi (8.7-bo‘lim).
6. Xotirani vektor va satrlarga topshiring, `new`/`delete` ni qo‘lda ishlatmang.
7. Oddiy boshqaruv uchun (sikldan chiqish, kutilgan natijalar) istisno ishlatmang.

**Diqqat: keng tarqalgan xatolar**

- `new[]` va `delete[]` oralig‘ida istisno otishi mumkin bo‘lgan kod yozish.
- Sizishni yopish uchun har bir funksiyaga `try`–`catch` qo‘shib, `catch` ichida `delete[]` yozish. Bu ishlaydi, lekin kodni murakkablashtiradi va osongina unutiladi. Vektor ishlatish to‘g‘riroq.
- `noexcept` funksiya ichida istisno otadigan funksiyalarni (masalan, `at()`, `stoi`, `push_back`) chaqirish.
- Istisno ushlanib, dastur davom etgani uchun sizish yo‘q deb hisoblash. Sizishni faqat vosita (AddressSanitizer) aniq ko‘rsatadi.

### Bob bo‘yicha xulosa

Istisno otilganda funksiyaning qolgan qismi bajarilmaydi, shuning uchun `new[]` dan keyingi `delete[]` ga navbat kelmasligi va xotira sizib ketishi mumkin. Stek bo‘shatilganda oddiy ko‘rsatkichlar yo‘qoladi, lekin ular ko‘rsatgan bloklar bo‘shatilmaydi. Vektor esa yo‘q qilinganda o‘z blokini o‘zi qaytaradi, shuning uchun xotirani vektorga topshirish kodni istisnolarga chidamli qiladi: bu RAII tamoyili. `noexcept` funksiya istisno otmaydi degan va’da, uning buzilishi `terminate` ga olib keladi. Istisnolar xatoni e’tiborsiz qoldirishga yo‘l qo‘ymaydi, uni avtomatik uzatadi va batafsil ma’lumot beradi, lekin to‘g‘ri ishlashi uchun xotirani avtomatik boshqariladigan obyektlarda saqlash zarur.

### Nazorat savollari

1. Nega 1-misolda istisno otilgandan keyin xotira sizib ketdi?
2. Stek bo‘shatilganda `int*` ko‘rsatkich va `vector<int>` bilan nima sodir bo‘ladi? Farq nimada?
3. RAII tamoyili nimani anglatadi? Unga misol keltiring.
4. `noexcept` funksiyadan istisno chiqmoqchi bo‘lsa nima bo‘ladi? 3-misolda `main` dagi `catch` nega ishlamadi?
5. Qaysi funksiyalarga `noexcept` yozish o‘rinli?
6. Qaytarish kodlari va istisnolarni kamida to‘rtta belgi bo‘yicha taqqoslang.

### Amaliy topshiriqlar

**1-topshiriq.** 1-misoldagi sizishni ikki usulda yoping: (a) funksiya ichida `try`–`catch` qo‘shib, `catch` da `delete[]` va `throw;` yozing; (b) tekshiruvni `new[]` dan oldinga ko‘chiring. Har ikki variantni AddressSanitizer bilan tekshiring va 2-misol bilan solishtiring.

**2-topshiriq.** 11-mavzudagi “Baholar jurnali” loyihasidan bitta funksiyani tanlang, unga noto‘g‘ri kiritishda istisno otishni qo‘shing va AddressSanitizer bilan sizish paydo bo‘lgan-bo‘lmaganini tekshiring.

**3-topshiriq.** 1-misoldagi `ortacha_ball` ni 1000 marta `n = 5` bilan chaqiring (har safar istisnoni ushlab). 12-mavzudagi `rss_kb()` funksiyasi bilan sikldan oldin va keyin xotirani o‘lchang. Keyin 2-misol uchun ham takrorlang.

**4-topshiriq.** 3-misoldagi `noexcept` ni olib tashlang va natijani solishtiring. Keyin `int qosh(int a, int b) noexcept { return a + b; }` funksiyasini yozing: unga `noexcept` yozish to‘g‘rimi? Nega?

**5-topshiriq.** Ikki o‘lchovli dinamik massiv (11-mavzu, 7-bob) yaratadigan funksiyada qatorlarning yarmi ajratilgandan keyin istisno otilsin. Qancha xotira sizishini hisoblang va AddressSanitizer bilan tekshiring. Keyin `vector<vector<int>>` bilan qayta yozing.

**6-topshiriq.** 7.4-bo‘limdagi qoidalardan foydalanib, 6-bobdagi 3-misolni tahlil qiling: har bir qoida bajarilganmi? Bajarilmaganlari bo‘lsa, kodni tuzating.

## 8-bob. Kompleks amaliy loyiha: “Bank hisobi”

### Bobning maqsadi

Ushbu bobda mavzuning asosiy g‘oyalari bitta konsol dasturida birlashtiriladi: xatolarni ular aniqlangan funksiyalarda standart istisnolar bilan bildirish, foydalanuvchi kiritishini satr sifatida o‘qib tekshirish, istisnolarni ularni haqiqatan qayta ishlay oladigan joyda — `main` dagi menyu siklida ushlash. Dastur bir nechta bank hisobini yuritadi: hisob ochish, pul qo‘yish, yechish va o‘tkazish.

Bob yakunida talaba dasturdagi har bir xato holati uchun mos istisno turini tanlay olishi, xatoni aniqlaydigan va qayta ishlaydigan joylarni ajrata olishi, “avval tekshir, keyin o‘zgartir” qoidasi bilan ma’lumotlar yaxlitligini saqlay olishi hamda istisnolar bilan bog‘liq tipik xatolarni topib tuzata olishi kerak.

### 8.1. Loyiha masalasi va talablar

Kichik bank uchun konsol dasturi yozish kerak. Menyu bandlari:

1. **Hisob ochish** — ism va boshlang‘ich summa kiritiladi. Ism bo‘sh bo‘lmasligi, takrorlanmasligi, summa manfiy bo‘lmasligi kerak.
2. **Pul qo‘yish** — ism va summa. Summa musbat bo‘lishi kerak.
3. **Pul yechish** — ism va summa. Hisobda yetarli mablag‘ bo‘lishi kerak.
4. **O‘tkazma** — bir hisobdan boshqasiga. Ikkala hisob mavjud va har xil bo‘lishi, mablag‘ yetarli bo‘lishi kerak.
5. **Ro‘yxat** — barcha hisoblar va balanslar.

**0 — Chiqish**: dastur ishini tugatadi.

Texnik talablar:

- har qanday noto‘g‘ri kiritish yoki bajarib bo‘lmaydigan amal dasturni to‘xtatmasligi, tushunarli xabar bilan rad etilishi kerak;
- rad etilgan amal ma’lumotlarni o‘zgartirmasligi kerak: yo amal to‘liq bajariladi, yo umuman bajarilmaydi;
- summalar butun so‘mlarda `long long` turida saqlanadi (pul uchun `double` ishlatilmaydi, chunki u yaxlitlash xatolariga ega);
- `new` / `delete` va global o‘zgaruvchilar ishlatilmaydi.

### 8.2. Xatolarni loyihalash

Avval dasturda qanday xatolar bo‘lishi mumkinligini va har biri qaysi istisno turi bilan bildirilishini aniqlaymiz:

| Holat                                 | Qayerda aniqlanadi    | Istisno turi       |
| ------------------------------------- | --------------------- | ------------------ |
| Kiritilgan matn son emas              | `son_sora`            | `invalid_argument` |
| Kiritish tugadi (fayl oxiri)          | `satr_sora`           | `runtime_error`    |
| Bo‘sh ism, takroriy ism, manfiy summa | `hisob_och`           | `invalid_argument` |
| Summa musbat emas                     | `pul_qoy`, `pul_yech` | `invalid_argument` |
| Bunday hisob yo‘q                     | `hisob_top`           | `out_of_range`     |
| Mablag‘ yetarli emas                  | `pul_yech`            | `runtime_error`    |
| O‘z hisobiga o‘tkazma                 | `otkazma`             | `invalid_argument` |
| Menyuda bunday band yo‘q              | `main`                | `invalid_argument` |

Barcha xatolar **bitta joyda** — `main` dagi menyu siklida ushlanadi. Bank funksiyalari foydalanuvchiga hech narsa demaydi va `cout` ga xato yozmaydi: ular faqat xatoni aniqlaydi va istisno otadi. Bu ularni boshqa dasturlarda (masalan, grafik interfeysli yoki 14-mavzudan keyin fayl bilan ishlaydigan) o‘zgartirmasdan ishlatish imkonini beradi.

### 8.3. Ma’lumotlar va funksiyalar

Ma’lumotlar 12-mavzuning 8-bobidagi kabi ikkita parallel vektorda saqlanadi: `egalar` (`vector<string>`) va `balans` (`vector<long long>`).

Funksiyalar uch guruhga bo‘lingan:

- **Kiritish:** `satr_sora` — qatorni o‘qiydi, `son_sora` — qatorni songa aylantiradi (6-bob, 3-misol g‘oyasi). `son_sora` qayta so‘ramaydi: xato bo‘lsa, istisno otadi va amal bekor qilinadi, menyu esa qaytadan chiqadi.
- **Bank amallari:** `hisob_top`, `hisob_och`, `pul_qoy`, `pul_yech`, `otkazma`, `royxat`. Ma’lumotni o‘zgartiradiganlari vektorlarni `&` bilan, faqat o‘qiydiganlari `const&` bilan oladi.
- **`main`** — menyu sikli va to‘rtta `catch`: `invalid_argument`, `out_of_range`, `runtime_error` va oxirida umumiy `exception`.

### 8.4. Eng nozik joy: o‘tkazma

O‘tkazma ikki o‘zgarishdan iborat: bir hisobdan yechish va boshqasiga qo‘shish. Agar birinchisi bajarilib, ikkinchisidan oldin istisno otilsa, pul bir hisobdan chiqib, hech qayerga tushmaydi. Shuning uchun `otkazma` funksiyasi qat’iy tartibga amal qiladi:

1. **Avval** istisno otishi mumkin bo‘lgan barcha tekshiruvlar: ikkala hisob mavjudmi, ular har xilmi, mablag‘ yetarlimi (`pul_yech` ichida).
2. **Keyin** o‘zgarishlar. `pul_yech` balansni faqat barcha tekshiruvlardan keyin kamaytiradi, oxirgi qator `balans[b] += summa;` esa istisno otmaydi.

Natijada istisno otilgan har qanday nuqtada ma’lumotlar o‘zgarmagan holda qoladi. Bu qoida “**avval tekshir, keyin o‘zgartir**” deb eslab qolinadi. Uning buzilishi qanday oqibatga olib kelishini 8.7-bo‘limda ko‘ramiz.

`hisob_och` ham xuddi shu qoidaga amal qiladi: uchala tekshiruvdan keyingina ikkala vektorga `push_back` qilinadi. Eslatma: nazariy jihatdan birinchi `push_back` muvaffaqiyatli bo‘lib, ikkinchisi `bad_alloc` otishi mumkin. Bu ehtimoldan to‘liq himoyalanish uchun ham bitta tuzilma (`struct`) kerak bo‘ladi (8.8-bo‘lim).

### 8.5. Loyihaning to‘liq kodi

```cpp
#include <iostream>
#include <iomanip>
#include <stdexcept>
#include <string>
#include <vector>
#include <algorithm>    // find
using namespace std;

// ---------- Ma'lumotlar: ikkita parallel vektor (12-mavzu, 8-bob) ----------
// egalar[i] - hisob egasining ismi, balans[i] - hisobdagi pul (so'm)

// ---------- Kiritish: xato bo'lsa istisno otadi ----------
string satr_sora(const string& sorov) {
    cout << sorov;
    string s;
    if (!getline(cin, s))
        throw runtime_error("Kiritish tugadi");
    return s;
}

long long son_sora(const string& sorov) {
    string s = satr_sora(sorov);
    size_t pos;
    long long n;
    try {
        n = stoll(s, &pos);
    } catch (const exception&) {            // invalid_argument yoki out_of_range
        throw invalid_argument("\"" + s + "\" son emas");
    }
    if (pos != s.size())
        throw invalid_argument("\"" + s + "\" son emas");
    return n;
}

// ---------- Bank amallari ----------
int hisob_top(const vector<string>& egalar, const string& ism) {
    auto it = find(egalar.begin(), egalar.end(), ism);
    if (it == egalar.end())
        throw out_of_range("Hisob topilmadi: " + ism);
    return it - egalar.begin();
}

void hisob_och(vector<string>& egalar, vector<long long>& balans,
               const string& ism, long long boshlangich) {
    if (ism.empty())
        throw invalid_argument("Ism bo'sh bo'lmasligi kerak");
    if (find(egalar.begin(), egalar.end(), ism) != egalar.end())
        throw invalid_argument("Bu ismli hisob allaqachon bor: " + ism);
    if (boshlangich < 0)
        throw invalid_argument("Boshlang'ich summa manfiy bo'lishi mumkin emas");
    egalar.push_back(ism);
    balans.push_back(boshlangich);
}

void pul_qoy(vector<long long>& balans, int k, long long summa) {
    if (summa <= 0)
        throw invalid_argument("Summa musbat bo'lishi kerak");
    balans.at(k) += summa;
}

void pul_yech(vector<long long>& balans, int k, long long summa) {
    if (summa <= 0)
        throw invalid_argument("Summa musbat bo'lishi kerak");
    if (summa > balans.at(k))
        throw runtime_error("Mablag' yetarli emas: balans " + to_string(balans[k])
                            + ", so'ralgan " + to_string(summa));
    balans[k] -= summa;
}

void otkazma(const vector<string>& egalar, vector<long long>& balans,
             const string& kimdan, const string& kimga, long long summa) {
    int a = hisob_top(egalar, kimdan);      // avval hamma narsani tekshiramiz...
    int b = hisob_top(egalar, kimga);
    if (a == b)
        throw invalid_argument("O'z hisobiga o'tkazib bo'lmaydi");
    pul_yech(balans, a, summa);             // ...keyin o'zgartiramiz
    balans[b] += summa;                     // bu qator istisno otmaydi
}

void royxat(const vector<string>& egalar, const vector<long long>& balans) {
    if (egalar.empty()) { cout << "Hisoblar yo'q" << endl; return; }
    for (size_t i = 0; i < egalar.size(); i++)
        cout << setw(3) << i + 1 << ". " << left << setw(10) << egalar[i]
             << right << setw(12) << balans[i] << " so'm" << endl;
}

// ---------- Asosiy dastur ----------
int main() {
    vector<string> egalar;
    vector<long long> balans;
    bool ishla = true;

    while (ishla) {
        cout << "\n1-Hisob ochish 2-Pul qo'yish 3-Pul yechish 4-O'tkazma 5-Ro'yxat 0-Chiqish" << endl;
        try {
            long long tanlov = son_sora("Tanlov: ");
            switch (tanlov) {
                case 1: {
                    string ism = satr_sora("Ism: ");
                    long long s = son_sora("Boshlang'ich summa: ");
                    hisob_och(egalar, balans, ism, s);
                    cout << "Hisob ochildi" << endl;
                    break;
                }
                case 2: {
                    int k = hisob_top(egalar, satr_sora("Ism: "));
                    pul_qoy(balans, k, son_sora("Summa: "));
                    cout << "Balans: " << balans[k] << " so'm" << endl;
                    break;
                }
                case 3: {
                    int k = hisob_top(egalar, satr_sora("Ism: "));
                    pul_yech(balans, k, son_sora("Summa: "));
                    cout << "Balans: " << balans[k] << " so'm" << endl;
                    break;
                }
                case 4: {
                    string a = satr_sora("Kimdan: ");
                    string b = satr_sora("Kimga: ");
                    otkazma(egalar, balans, a, b, son_sora("Summa: "));
                    cout << "O'tkazma bajarildi" << endl;
                    break;
                }
                case 5: royxat(egalar, balans); break;
                case 0: ishla = false; break;
                default: throw invalid_argument("Bunday menyu bandi yo'q");
            }
        } catch (const invalid_argument& e) {
            cout << "Noto'g'ri ma'lumot: " << e.what() << endl;
        } catch (const out_of_range& e) {
            cout << "Xato: " << e.what() << endl;
        } catch (const runtime_error& e) {
            cout << "Amal bajarilmadi: " << e.what() << endl;
            if (cin.eof()) ishla = false;     // kiritish tugagan bo'lsa, chiqamiz
        } catch (const exception& e) {        // kutilmagan boshqa standart istisno
            cout << "Kutilmagan xato: " << e.what() << endl;
        }
    }
    cout << "Xayr!" << endl;
    return 0;
}
```

### 8.6. Dasturni sinash va natijalar

Dastur `-Wall -Wextra -fsanitize=address` bayroqlari bilan ogohlantirishlarsiz kompilyatsiya qilindi va sinov davomida AddressSanitizer xato topmadi. Sinov ssenariysida ikki hisob ochildi, so‘ng har bir xato turi ataylab chaqirildi.

Natija (menyu qatori har safar chiqadi, bu yerda tushirib qoldirilgan):

```text
Tanlov: 1
Ism: Ali
Boshlang'ich summa: 500000
Hisob ochildi
Tanlov: 1
Ism: Vali
Boshlang'ich summa: 100000
Hisob ochildi
Tanlov: 1
Ism: Ali
Boshlang'ich summa: 20000
Noto'g'ri ma'lumot: Bu ismli hisob allaqachon bor: Ali
Tanlov: 1
Ism: Sardor
Boshlang'ich summa: -5
Noto'g'ri ma'lumot: Boshlang'ich summa manfiy bo'lishi mumkin emas
Tanlov: 2
Ism: Ali
Summa: 150000
Balans: 650000 so'm
Tanlov: 3
Ism: Vali
Summa: 250000
Amal bajarilmadi: Mablag' yetarli emas: balans 100000, so'ralgan 250000
Tanlov: 4
Kimdan: Ali
Kimga: Vali
Summa: 300000
O'tkazma bajarildi
Tanlov: 4
Kimdan: Ali
Kimga: Bobur
Summa: 1000
Xato: Hisob topilmadi: Bobur
Tanlov: 3
Ism: Vali
Summa: abc
Noto'g'ri ma'lumot: "abc" son emas
Tanlov: 9
Noto'g'ri ma'lumot: Bunday menyu bandi yo'q
Tanlov: 5
  1. Ali             350000 so'm
  2. Vali            400000 so'm
Tanlov: 0
Xayr!
```

**Tahlil:** to‘g‘ri amallar bajarildi: Ali 500 000 + 150 000 − 300 000 = 350 000, Vali 100 000 + 300 000 = 400 000. Oltita xato holati oltita aniq xabar bilan rad etildi va **birortasi ham** balanslarni o‘zgartirmadi: Valining yetarli bo‘lmagan yechish so‘rovi va Boburga o‘tkazma urinishi ro‘yxatda iz qoldirmadi. Har bir xabar oldidagi so‘z (“Noto‘g‘ri ma’lumot”, “Xato”, “Amal bajarilmadi”) uni qaysi `catch` ushlaganini ko‘rsatadi. Kiritish fayl oxiriga yetganda ham dastur cheksiz siklga tushmaydi: `runtime_error` bloki `cin.eof()` ni tekshirib, siklni tugatadi.

### 8.7. Xatolarni qasddan chaqirib ko‘rish va ularni topish

Har bir tajribada asl koddan bitta o‘zgartirish qilinadi.

**1-tajriba. “Avval tekshir, keyin o‘zgartir” qoidasini buzish**

`otkazma` funksiyasida qabul qiluvchi hisobni izlash pul yechilgandan keyinga ko‘chirildi:

```cpp
int a = hisob_top(egalar, kimdan);
pul_yech(balans, a, summa);             // XATO: pul oldin yechiladi
int b = hisob_top(egalar, kimga);       // bu yerda istisno otilsa-chi?
balans[b] += summa;
```

Ali (500 000) va Vali (100 000) hisoblari ochilib, Alidan mavjud bo‘lmagan Boburga 1000 so‘m o‘tkazishga urinildi:

```text
Tanlov: 4
Kimdan: Ali
Kimga: Bobur
Summa: 1000
Xato: Hisob topilmadi: Bobur
Tanlov: 5
  1. Ali             499000 so'm
  2. Vali            100000 so'm
Tanlov: 0
Xayr!
```

**Tahlil:** dastur “Hisob topilmadi” deb to‘g‘ri xabar berdi va foydalanuvchi o‘tkazma bajarilmadi deb o‘ylaydi. Lekin Alining balansi 499 000 ga tushib qoldi: 1000 so‘m yo‘qoldi. `pul_yech` balansni kamaytirgandan keyin `hisob_top` istisno otdi va qo‘shish qatoriga navbat kelmadi. Istisno to‘g‘ri ushlandi, AddressSanitizer ham jim, lekin ma’lumotlar buzildi. Istisnolar boshqaruvni sakratib yuboradi, shuning uchun funksiyaning qaysi nuqtasida to‘xtash mumkinligini va o‘sha paytda ma’lumotlar qanday holatda qolishini doim o‘ylash kerak.

**2-tajriba.** **`main`** **da** **`try`****–****`catch`** **yo‘q**

Menyu siklidagi `try` va barcha `catch` bloklari olib tashlandi. Hisob ochilib, summa o‘rniga `abc` kiritildi:

```text
Tanlov: 1
Ism: Ali
Boshlang'ich summa: 500000
Hisob ochildi
Tanlov: 3
Ism: Ali
Summa: abc
terminate called after throwing an instance of 'std::invalid_argument'
  what():  "abc" son emas
Aborted
```

**Tahlil:** `son_sora` otgan istisnoni hech kim ushlamadi va dastur to‘xtatildi (2.5-bo‘lim). Bitta noto‘g‘ri harf tufayli barcha hisoblar yo‘qoldi, chunki ular faqat xotirada edi. Xabardagi matn (“"abc" son emas”) bizning `son_sora` funksiyamizdan keldi: istisno to‘g‘ri otilgan, faqat uni qayta ishlaydigan joy yo‘q.

**3-tajriba. Barcha xatolarni “yutish”**

To‘rtta `catch` o‘rniga bitta bo‘sh blok qo‘yildi: “dastur to‘xtamasin”.

```cpp
} catch (...) {
    // "dastur to'xtamasin" deb hamma xatoni jim yutamiz
}
```

Ali hisobidan 900 000 so‘m yechish va Boburga o‘tkazishga urinildi:

```text
Tanlov: 3
Ism: Ali
Summa: 900000
Tanlov: 4
Kimdan: Ali
Kimga: Bobur
Summa: 1000
Tanlov: 5
  1. Ali             500000 so'm
Tanlov: 0
Xayr!
```

**Tahlil:** dastur haqiqatan to‘xtamadi va ma’lumotlar ham buzilmadi. Ammo foydalanuvchi ikkala amalda hech qanday javob olmadi: na “Balans: ...”, na xato xabari. U pul yechildi yoki o‘tkazma bajarildi deb o‘ylashi mumkin. Bo‘sh `catch` xatoni yo‘q qilmaydi, faqat uni **yashiradi**. Bu 1-bobdagi “tekshirilmagan qaytarish kodi” muammosining qaytishi: istisnolar beradigan asosiy afzallik yo‘qoldi. Har bir `catch` xato bilan biror mazmunli ish qilishi kerak: xabar berish, qayta urinish, jurnalga yozish yoki qayta otish.

### 8.8. Loyihani takomillashtirish yo‘nalishlari

- **Bitta tuzilma.** Keyingi kurslarda `struct Hisob { string ega; long long balans; };` va `vector<Hisob>` ishlatiladi. Parallel vektorlar sinxronligi muammosi va 8.4-bo‘limdagi ikki `push_back` xavfi yo‘qoladi.
- **O‘z istisno turlari.** `MablagYetarliEmas`, `HisobTopilmadi` kabi maxsus istisno turlari yaratish va ularga qo‘shimcha ma’lumot (balans, so‘ralgan summa) biriktirish. Buning uchun sinflar va meros kerak, ular keyingi kurslarda o‘rganiladi.
- **Amallar tarixi.** Har bir muvaffaqiyatli va rad etilgan amalni `vector<string>` ga yozib borish va menyuda ko‘rsatish.
- **Faylga saqlash.** 14-mavzudan keyin hisoblarni faylga yozish va dastur qayta ishga tushganda yuklash. Fayl bilan ishlashdagi xatolar ham istisnolar orqali qayta ishlanadi.
- **Kunlik limit.** Bir kunda yechish mumkin bo‘lgan summaga cheklov qo‘yish.

### 8.9. Mustaqil kompleks topshiriqlar

**1-topshiriq. Hisobni yopish**

Menyuga “Hisobni yopish” bandini qo‘shing. Faqat balansi 0 bo‘lgan hisobni yopish mumkin, aks holda `runtime_error` otilsin. Hisob ikkala vektordan bir xil o‘rinda o‘chirilsin (12-mavzu, 8-bob).

**2-topshiriq. Komissiya**

O‘tkazmalar uchun 1% komissiya joriy qiling (kamida 500 so‘m). Yuboruvchining balansi summa va komissiyaga yetishi kerak. “Avval tekshir, keyin o‘zgartir” qoidasiga amal qiling va buni sinov bilan isbotlang.

**3-topshiriq. Kunlik limit**

Har bir hisob uchun bir sessiyada jami 1 000 000 so‘mdan ortiq yechishni taqiqlang. Uchinchi parallel vektor (`yechilgan`) qo‘shing va limitdan oshishda `runtime_error` oting. Xabarda qolgan limitni ko‘rsating.

**4-topshiriq. Qayta so‘rash**

6-bobdagi `son_sora` ning qayta so‘raydigan variantini loyihaga qo‘llang: noto‘g‘ri summa kiritilganda amal bekor qilinmasin, balki summa qaytadan so‘ralsin. Bunda qaysi xatolar hali ham `main` gacha yetib borishini aniqlang.

**5-topshiriq. Amallar tarixi**

`vector<string> tarix` qo‘shing. Har bir amaldan keyin (muvaffaqiyatli yoki rad etilgan) qisqa yozuv qo‘shilsin, masalan `3: Vali 250000 - rad etildi: Mablag' yetarli emas`. Buning uchun `catch` bloklarida ham yozuv qo‘shing. Menyuga “6-Tarix” bandini qo‘shing.

**6-topshiriq. Qaytarish kodlari versiyasi**

`pul_yech` va `otkazma` funksiyalarini istisnosiz, holat kodi qaytaradigan qilib qayta yozing. Ikkala versiyani solishtiring: qancha qator qo‘shildi, `main` qanday o‘zgardi, qaysi versiyada xatoni unutish osonroq?

### 8.10. Yakuniy nazorat savollari

1. Nega bank funksiyalari xato haqida `cout` ga yozmaydi, balki istisno otadi? Bu qanday afzallik beradi?
2. 8.2-bo‘limdagi jadvalda nega “Mablag‘ yetarli emas” `runtime_error`, “Summa musbat emas” esa `invalid_argument`?
3. “Avval tekshir, keyin o‘zgartir” qoidasini tushuntiring. 1-tajribada u qanday buzildi va oqibati nima bo‘ldi?
4. 2-tajribada dastur nega to‘xtadi? Bu holatda foydalanuvchi nimani yo‘qotdi?
5. Bo‘sh `catch (...)` blokining xavfi nimada? Uni qanday tuzatish kerak?
6. `main` dagi `catch` bloklari tartibini o‘zgartirib, `catch (const exception& e)` ni birinchi qo‘ysak nima bo‘ladi? Kompilyator buni qanday bildiradi?

### Bob bo‘yicha xulosa

“Bank hisobi” loyihasida istisnolar bilan ishlashning asosiy usullari birgalikda qo‘llandi. Har bir xato holati uchun mos standart istisno turi tanlandi va xatolar ular aniqlangan funksiyalarda otildi. Bank funksiyalari foydalanuvchi bilan muloqot qilmaydi, barcha istisnolar esa bitta joyda — `main` dagi menyu siklida ushlanadi va dastur har qanday noto‘g‘ri amaldan keyin ishlashda davom etadi. Kiritish satr sifatida o‘qilib, `stoll` va `pos` bilan tekshirildi, o‘tkazmada esa “avval tekshir, keyin o‘zgartir” qoidasi ma’lumotlar yaxlitligini kafolatladi.

Qasddan kiritilgan xatolar istisnolar bilan ishlashning uch asosiy xavfini ko‘rsatdi. Ma’lumotlarni tekshiruvdan oldin o‘zgartirish istisno otilganda ularni buzilgan holatda qoldiradi. Istisnoni umuman ushlamaslik dasturni to‘xtatadi va barcha ma’lumotlarni yo‘qotadi. Bo‘sh `catch` bilan xatolarni yutish esa ularni yashiradi va foydalanuvchini aldaydi. Shuning uchun istisnolarni to‘g‘ri ishlatish — `try` va `catch` ni yozishdan ko‘ra, xato qayerda paydo bo‘lishi, qayerda hal qilinishi va bu paytda ma’lumotlar qanday holatda qolishini oldindan loyihalashdir.
