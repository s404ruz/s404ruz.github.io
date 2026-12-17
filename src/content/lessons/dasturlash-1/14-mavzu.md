---
title: "Fayllar bilan ishlash (I/O)"
subtitle: "matn va binar fayllar"
course: "dasturlash-1"
kind: "mavzu"
number: 14
slug: "14-mavzu"
notionId: "277bf1d8-d31f-8088-827a-f4834f862a76"
updated: "2026-11-26T06:32:00.000Z"
---

### Mundarija

1. Fayl va oqim tushunchasi — fayl nima, `ifstream`, `ofstream` va `fstream`, ularning `cin`/`cout` bilan bog‘liqligi, disk, operatsion tizim va fayl deskriptori.
2. Faylga yozish — faylni ochish, `is_open()` bilan tekshirish, `<<` bilan yozish, yopish, bufer va `endl` ning narxi.
3. Faylni ochish rejimlari — `ios::out`, `ios::app`, `ios::trunc`, `ios::in`, `ios::binary`, rejimlarni birlashtirish, mavjud faylni bilmasdan o‘chirib yuborish xavfi.
4. Matn faylidan o‘qish va fayl oxirini aniqlash — `>>` va `getline`, `while (f >> x)` sikli, `eof()` bilan bog‘liq keng tarqalgan xato, ajratuvchili qatorlar, `stringstream`.
5. Fayl bilan ishlashdagi xatolar va istisnolar — fayl ochilmasligi sabablari, buzilgan formatni qator raqami bilan aniqlash, `exceptions()` va `ios_base::failure`.
6. Matn va binar fayllar — bitta qiymatning ikki ko‘rinishi baytma-bayt, `write` va `read`, vektorni binar saqlash, `seekg`, `tellg` va `seekp` bilan faylda joylashuv, binar fayllarning cheklovlari.
7. Kompleks amaliy loyiha: “Bank hisobi” ma’lumotlarini saqlash va qayta yuklash — fayl formati, xavfsiz yuklash va saqlash, to‘liq kod, sinash, mustaqil kompleks topshiriqlar va yakuniy nazorat savollari.

---

## 1-bob. Fayl va oqim tushunchasi

### Bobning maqsadi

Hozirgacha yozgan barcha dasturlarimiz bitta kamchilikka ega edi: dastur tugashi bilan uning barcha ma’lumotlari yo‘qolardi. 13-mavzudagi “Bank hisobi” dasturida ochilgan hisoblar ham faqat operativ xotirada saqlanar va dastur yopilganda yo‘qolardi. Ushbu bobda ma’lumotni dastur tugagandan keyin ham saqlab qolish vositasi — **fayl** bilan tanishamiz, C++ da fayl bilan ishlovchi oqim turlarini ko‘ramiz va fayl bilan ishlaganda kompyuter ichida nima sodir bo‘lishini kuzatamiz.

Bob yakunida talaba fayl va operativ xotiraning farqini tushuntira olishi, `ifstream`, `ofstream` va `fstream` turlarining vazifasini ayta olishi, faylga yozib, uni qayta o‘qiydigan eng oddiy dasturni yoza olishi hamda fayl bilan ishlashda dastur, operatsion tizim va disk o‘rtasidagi bog‘liqlikni tushuntira olishi kerak.

### 1.1. Nega fayl kerak?

Dastur ishlayotganda barcha o‘zgaruvchilar, vektorlar va satrlar **operativ xotirada** (RAM) joylashadi. Operativ xotira tez, lekin ikki xususiyatga ega:

- u **vaqtinchalik**: dastur tugasa, operatsion tizim uning xotirasini qaytarib oladi; kompyuter o‘chirilsa, xotiradagi hamma narsa yo‘qoladi;
- u **jarayonga tegishli**: bir dasturning o‘zgaruvchilarini boshqa dastur ko‘ra olmaydi.

**Fayl** — doimiy xotira qurilmasida (qattiq disk, SSD, fleshka) nomi bilan saqlanadigan baytlar ketma-ketligi. Fayl dastur tugagandan va kompyuter o‘chirilgandan keyin ham saqlanib qoladi, uni boshqa dastur ochishi, tarmoq orqali yuborish mumkin.

| Xususiyat         | Operativ xotira           | Fayl (disk)                                     |
| ----------------- | ------------------------- | ----------------------------------------------- |
| Saqlanish muddati | dastur ishlayotgan paytda | o‘chirilmaguncha                                |
| Murojaat tezligi  | nanosekundlar             | SSD: o‘nlab mikrosekundlar, HDD: millisekundlar |
| Murojaat usuli    | o‘zgaruvchi nomi, manzil  | fayl nomi, oqim                                 |
| Kim ko‘ra oladi   | faqat shu dastur          | ruxsati bor har qanday dastur                   |

Fayl — shunchaki baytlar ketma-ketligi. Fayl ichidagi baytlar matnmi, rasmmi yoki sonlar jadvalimi, buni fayl o‘zi bilmaydi: baytlarni qanday tushunishni uni o‘qiydigan dastur hal qiladi. Bu masalaga 6-bobda qaytamiz.

### 1.2. Oqim tushunchasi va fayl oqimlari

2-mavzudan beri ishlatib kelayotgan `cin` va `cout` — **oqimlar** (stream). Oqim — dastur va tashqi qurilma o‘rtasidagi baytlar “quvuri”: `cout` ga yozilgan belgilar terminalga oqib boradi, klaviaturadan kiritilgan belgilar `cin` orqali dasturga oqib keladi. C++ da fayllar bilan ham xuddi shu usulda ishlanadi, faqat quvurning ikkinchi uchida terminal emas, fayl turadi.

Fayl oqimlari `<fstream>` sarlavhasida e’lon qilingan:

| Tur        | Vazifasi                             | Kimga o‘xshaydi |
| ---------- | ------------------------------------ | --------------- |
| `ifstream` | fayldan o‘qish (input file stream)   | `cin`           |
| `ofstream` | faylga yozish (output file stream)   | `cout`          |
| `fstream`  | bitta fayldan ham o‘qish, ham yozish | ikkalasi        |

**1-misol. Faylga yozish va uni qayta o‘qish**

```cpp
#include <fstream>
#include <iostream>
#include <string>
using namespace std;

int main() {
    ofstream chiqish("salom.txt");          // faylni yozish uchun ochamiz
    chiqish << "Salom, fayl!" << '\n';
    chiqish << "2 + 3 = " << 2 + 3 << '\n';
    chiqish.close();                        // faylni yopamiz

    ifstream kirish("salom.txt");           // endi o'qish uchun ochamiz
    string qator;
    while (getline(kirish, qator))
        cout << "O'qildi: " << qator << endl;
    return 0;
}
```

Natija:

```text
O'qildi: Salom, fayl!
O'qildi: 2 + 3 = 5
```

**Tahlil:** `ofstream chiqish("salom.txt");` qatori `ofstream` turidagi o‘zgaruvchini yaratadi va `salom.txt` faylini yozish uchun ochadi. Fayl bo‘lmasa, u yaratiladi. Shundan keyin `chiqish` bilan xuddi `cout` kabi ishlanadi: `<<` operatori matn, son va ifodalarni yozadi. `close()` faylni yopadi. Ikkinchi qismda `ifstream` shu faylni o‘qish uchun ochadi va 9-mavzudan tanish `getline` uni qatorma-qator o‘qiydi. Dastur tugagandan keyin ham `salom.txt` joriy papkada qoladi va uni istalgan matn muharririda ochish mumkin.

**Eslatma:** fayl nomida papka ko‘rsatilmasa, fayl **joriy ishchi papkada** yaratiladi. Odatda bu dastur ishga tushirilgan papka. IDE da dastur ishga tushirilganda joriy papka loyiha papkasi yoki `build` papkasi bo‘lishi mumkin: faylni topa olmasangiz, avval shuni tekshiring.

### 1.3. Fayl oqimi ham oqim

Fayl oqimlari va `cin`/`cout` bir oiladan. `ofstream` turi `ostream` (`cout` ning turi) asosida, `ifstream` esa `istream` (`cin` ning turi) asosida qurilgan. Shuning uchun `ostream&` parametrli funksiya ham `cout` ga, ham faylga yoza oladi.

**2-misol. Bitta funksiya — ekranga ham, faylga ham**

```cpp
#include <fstream>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

// Bitta funksiya: istalgan chiqish oqimiga jadval yozadi
void jadval_yoz(ostream& out, const vector<string>& ism, const vector<int>& ball) {
    for (size_t i = 0; i < ism.size(); i++)
        out << ism[i] << " - " << ball[i] << '\n';
}

int main() {
    vector<string> ism = {"Ali", "Vali", "Gulnora"};
    vector<int> ball = {85, 72, 94};

    jadval_yoz(cout, ism, ball);            // ekranga

    ofstream f("ballar.txt");
    jadval_yoz(f, ism, ball);               // faylga - xuddi shu funksiya
    f.close();
    cout << "ballar.txt ga ham yozildi" << endl;
    return 0;
}
```

Natija:

```text
Ali - 85
Vali - 72
Gulnora - 94
ballar.txt ga ham yozildi
```

`ballar.txt` faylining tarkibi:

```text
Ali - 85
Vali - 72
Gulnora - 94
```

**Tahlil:** `jadval_yoz` funksiyasi qaysi oqimga yozayotganini bilmaydi va bilishi ham shart emas. Birinchi chaqiruvda `out` parametri `cout` ning, ikkinchisida `f` ning taxallusi bo‘ldi (6-mavzu, havola parametrlari). Natijada bir xil kod bilan ham ekranga, ham faylga yozildi. Bu usul amalda keng qo‘llanadi: hisobotni avval ekranda tekshirib, keyin hech narsani o‘zgartirmasdan faylga yozish mumkin.

**Muhim:** oqim parametri doim havola (`ostream&`, `istream&`) bilan uzatiladi. Oqimni nusxalab bo‘lmaydi: `void f(ostream out)` deb yozilsa, dastur kompilyatsiya qilinmaydi.

### 1.4. Kompyuter ichida: dastur, operatsion tizim va disk

Dastur diskka to‘g‘ridan-to‘g‘ri murojaat qilmaydi. Disk bilan faqat **operatsion tizim yadrosi** ishlaydi, dastur esa undan **tizim chaqiruvlari** (system call) orqali xizmat so‘raydi. Fayl bilan ishlash uchun eng muhim tizim chaqiruvlari to‘rtta:

| Tizim chaqiruvi | Vazifasi                                    | C++ dagi qaysi amal uni chaqiradi   |
| --------------- | ------------------------------------------- | ----------------------------------- |
| `openat`        | faylni ochish, fayl deskriptorini qaytarish | oqim yaratilishi yoki `open()`      |
| `write`         | baytlarni faylga yozish                     | bufer to‘lganda yoki bo‘shatilganda |
| `read`          | baytlarni fayldan o‘qish                    | o‘qish buferi bo‘shaganda           |
| `close`         | faylni yopish                               | `close()` yoki oqim yo‘q qilinishi  |

Linux da `strace` dasturi boshqa dasturning tizim chaqiruvlarini kuzatib, ularni ekranga chiqaradi. 1-misolni u bilan ishga tushiramiz:

```text
$ strace -e trace=openat,read,write,close ./e01
...
openat(AT_FDCWD, "salom.txt", O_WRONLY|O_CREAT|O_TRUNC, 0666) = 3
write(3, "Salom, fayl!\n2 + 3 = 5\n", 23) = 23
close(3)                                = 0
openat(AT_FDCWD, "salom.txt", O_RDONLY) = 3
read(3, "Salom, fayl!\n2 + 3 = 5\n", 8191) = 23
write(1, "O'qildi: Salom, fayl!\n", 22) = 22
write(1, "O'qildi: 2 + 3 = 5\n", 19)    = 19
read(3, "", 8191)                       = 0
close(3)                                = 0
```

**Apparat darajasida:** bu natijadan bir nechta muhim xulosalar kelib chiqadi.

- **Fayl deskriptori.** `openat` 3 sonini qaytardi. Bu **fayl deskriptori** — operatsion tizim jarayon uchun yuritadigan ochiq fayllar jadvalidagi tartib raqam. Keyingi barcha `write`, `read` va `close` chaqiruvlari faylni nomi bilan emas, shu raqam bilan ko‘rsatadi. 0, 1 va 2 raqamlari har bir dasturda oldindan band: 0 — standart kiritish (`cin`), 1 — standart chiqarish (`cout`), 2 — xatolar oqimi (`cerr`). Shuning uchun ekranga chiqarish `write(1, ...)` ko‘rinishida bajarildi: terminal ham operatsion tizim uchun “fayl”.
- **Bufer.** Dasturda ikkita alohida `<<` qatori bor edi, lekin `write` faqat bir marta chaqirildi va 23 baytning hammasini birdaniga yozdi. `ofstream` yozilgan ma’lumotni avval o‘zining **buferida** — operativ xotiradagi taxminan 8 KB lik massivda yig‘adi va faylni yopishda uni bitta tizim chaqiruvi bilan yuboradi. O‘qishda ham shunday: `read` birdaniga 8191 baytgacha so‘radi, `getline` esa keyin buferdan o‘qidi.
- **Fayl oxiri.** Oxirgi `read` 0 qaytardi. Operatsion tizim tilida bu “fayl tugadi” degani. Oqim shu javobni olgach, **fayl oxiri** (end of file, EOF) holatiga o‘tadi va `getline` sikli to‘xtaydi.

Nega bufer kerak? Tizim chaqiruvi oddiy funksiya chaqiruvidan yuzlab marta qimmatroq: protsessor foydalanuvchi rejimidan yadro rejimiga o‘tadi, yadro argumentlarni tekshiradi, fayl tizimi tuzilmalarini yangilaydi, keyin boshqaruvni qaytaradi. Har bir belgi uchun alohida `write` chaqirish dasturni juda sekinlashtiradi. Buferning narxi va uning xavflarini 2-bobda o‘lchab ko‘ramiz.

Operatsion tizim ham yozilgan ma’lumotni darhol diskka yozmaydi: u avval yadro xotirasidagi **sahifa keshiga** tushadi va disk qurilmasiga bir necha soniya ichida, guruh-guruh bo‘lib yuboriladi. Shuning uchun `write` mikrosekundlarda tugaydi, haqiqiy disk esa ancha sekin. Dastur nuqtai nazaridan `write` muvaffaqiyatli tugagan ma’lumot boshqa dasturlarga darhol ko‘rinadi.

**Diqqat: keng tarqalgan xatolar**

- `#include <fstream>` ni unutish. Kompilyator `ofstream` turini tanimaydi.
- Fayl joriy ishchi papkada emas, boshqa joyda yaratildi deb qidirib yurish. Faylni qidirishdan oldin dastur qaysi papkadan ishga tushirilganini aniqlang.
- Oqimni funksiyaga qiymat bo‘yicha uzatish (`void f(ofstream f)`). Oqimlar faqat havola bilan uzatiladi.
- Windows da yo‘l yozishda teskari chiziqni bitta yozish: `"C:\new\a.txt"` ichidagi `\n` yangi qator belgisiga aylanadi. `"C:\\new\\a.txt"` yoki `"C:/new/a.txt"` deb yozing.
- Bir faylni bir vaqtda ham `ofstream`, ham `ifstream` bilan ochib, yozilgan ma’lumot darhol o‘qiladi deb kutish. Yozilgan ma’lumot hali buferda bo‘lishi mumkin (2-bob).

### Bob bo‘yicha xulosa

Fayl — doimiy xotirada nomi bilan saqlanadigan baytlar ketma-ketligi, u dastur tugagandan keyin ham saqlanadi. C++ da fayl bilan `<fstream>` dagi oqimlar orqali ishlanadi: `ifstream` o‘qish, `ofstream` yozish, `fstream` ikkalasi uchun. Fayl oqimlari `cin` va `cout` bilan bir oiladan, shuning uchun ular bilan bir xil operatorlar ishlatiladi va `ostream&`/`istream&` parametrli funksiyalar ikkala turdagi oqim bilan ishlay oladi. Dastur diskka operatsion tizim orqali, `openat`, `read`, `write`, `close` tizim chaqiruvlari bilan murojaat qiladi. Ochilgan fayl dastur ichida fayl deskriptori bilan belgilanadi. Tizim chaqiruvlari qimmat bo‘lgani uchun oqimlar ma’lumotni buferda yig‘ib, katta bo‘laklarda yuboradi.

### Nazorat savollari

1. Operativ xotira va fayl o‘rtasidagi asosiy farqlar nimada? Nega dasturning o‘zgaruvchilari dastur tugagach yo‘qoladi?
2. `ifstream`, `ofstream` va `fstream` qanday farq qiladi?
3. Nega 2-misoldagi `jadval_yoz` funksiyasi `cout` bilan ham, `ofstream` bilan ham ishlay oladi?
4. Fayl deskriptori nima? 0, 1 va 2 deskriptorlari nimani bildiradi?
5. 1-misolda ikkita `<<` qatori bo‘lsa ham, nega `write` faqat bir marta chaqirildi?
6. `read` tizim chaqiruvi 0 qaytarsa, bu nimani bildiradi?

### Amaliy topshiriqlar

**1-topshiriq.** Foydalanuvchidan ism va tug‘ilgan yilni so‘rab, ularni `men.txt` fayliga yozadigan dastur yozing. Faylni matn muharririda ochib tekshiring.

**2-topshiriq.** 1-misoldagi dasturni ikki marta ketma-ket ishga tushiring. Faylda nechta qator bo‘ladi? Nega? (Javobni 3-bobda tekshirasiz.)

**3-topshiriq.** 1 dan 10 gacha sonlarning kvadratlari jadvalini `void kvadratlar(ostream& out)` funksiyasi bilan avval ekranga, keyin `kvadrat.txt` fayliga chiqaring.

**4-topshiriq.** 2-misoldagi `jadval_yoz` ni `cerr` bilan ham chaqiring. Dasturni `./e02 2> xatolar.txt` buyrug‘i bilan ishga tushiring va `xatolar.txt` ga nima tushganini tushuntiring.

**5-topshiriq.** Linux yoki WSL da 1-misolni `strace -e trace=openat,read,write,close` bilan ishga tushiring. Natijadagi fayl deskriptorlari va bayt sonlarini 1.4-bo‘limdagi natija bilan solishtiring.

**6-topshiriq.** Dasturingizda bitta faylni ikkita `ifstream` bilan bir vaqtda oching va ikkalasidan birinchi qatorni o‘qing. Ikkala oqim bir xil qatorni o‘qidimi? `strace` natijasida ular qanday fayl deskriptorlarini oldi?

## 2-bob. Faylga yozish

### Bobning maqsadi

Ushbu bobda faylga yozishning to‘liq tartibi ko‘rib chiqiladi: faylni ochish, ochilganini tekshirish, ma’lumot yozish va faylni yopish. Fayl ochilmaganda oqim o‘zini qanday tutishi, yopilmagan fayldagi ma’lumot nega yo‘qolishi mumkinligi va `endl` bilan `'\n'` o‘rtasidagi farq o‘lchovlar bilan ko‘rsatiladi.

Bob yakunida talaba faylni yozish uchun to‘g‘ri ocha olishi va ochilganini tekshira olishi, `close()` va oqim yo‘q qilinishining ahamiyatini tushuntira olishi, buferlash tufayli ma’lumot qachon va nega yo‘qolishini ayta olishi hamda `endl`, `'\n'` va `flush` dan o‘rinli foydalana olishi kerak.

### 2.1. Yozish tartibi: ochish, tekshirish, yozish, yopish

Faylga yozish to‘rt qadamdan iborat:

1. **Ochish** — `ofstream f("nom.txt");` yoki avval `ofstream f;`, keyin `f.open("nom.txt");`.
2. **Tekshirish** — `f.is_open()` yoki shunchaki `if (!f)`.
3. **Yozish** — `f << ...`, xuddi `cout` kabi.
4. **Yopish** — `f.close();` yoki oqim o‘zgaruvchisi o‘z blokidan chiqqanda avtomatik.

**1-misol. Hisobot faylini yozish**

```cpp
#include <fstream>
#include <iostream>
using namespace std;

int main() {
    ofstream f("hisobot.txt");
    if (!f.is_open()) {                     // fayl ochildimi?
        cerr << "hisobot.txt ni ochib bo'lmadi" << endl;
        return 1;
    }
    f << "Guruh: 101" << '\n';
    f << "Talabalar soni: " << 25 << '\n';
    f << "O'rtacha ball: " << 78.4 << '\n';
    f.close();

    cout << "Yozildi. f.is_open() = " << f.is_open() << endl;
    return 0;
}
```

Natija:

```text
Yozildi. f.is_open() = 0
```

`hisobot.txt` faylining tarkibi:

```text
Guruh: 101
Talabalar soni: 25
O'rtacha ball: 78.4
```

**Tahlil:** fayl ochilgandan keyin darhol tekshirildi. Ochilmasa, xabar `cerr` ga chiqariladi va `main` 1 qaytaradi: bu operatsion tizimga “dastur muvaffaqiyatsiz tugadi” degan ma’noni beradi. `close()` dan keyin `is_open()` 0 ga teng: oqim endi hech qanday faylga bog‘lanmagan va uni `open()` bilan boshqa faylga ochish mumkin.

**Eslatma:** `close()` ni chaqirish majburiy emas. `ofstream` turidagi o‘zgaruvchi o‘z blokidan chiqqanda u avtomatik yo‘q qilinadi va yo‘q qilinishida faylni o‘zi yopadi. Bu 13-mavzuning 7-bobida ko‘rgan RAII tamoyilining yana bir misoli: fayl resursini oqim obyekti boshqaradi. Shunga qaramay, fayl bilan ish tugashi bilan uni aniq yopish yaxshi odat: fayl ochiq turgan vaqt qisqaradi va yozish xatolarini `close()` dan keyin tekshirish mumkin bo‘ladi (7-bob).

### 2.2. Fayl ochilmasa nima bo‘ladi?

Fayl turli sabablarga ko‘ra ochilmasligi mumkin: ko‘rsatilgan papka mavjud emas, yozishga ruxsat yo‘q, disk to‘lgan yoki fayl boshqa dastur tomonidan qulflangan. Bunday holatda nima bo‘lishini ko‘ramiz.

**2-misol. Mavjud bo‘lmagan papkaga yozish**

```cpp
#include <fstream>
#include <iostream>
using namespace std;

int main() {
    ofstream f("yoq_papka/natija.txt");     // bunday papka yo'q
    cout << "is_open() = " << f.is_open() << endl;
    cout << "fail()    = " << f.fail() << endl;

    f << "Bu matn hech qayerga yozilmaydi" << '\n';
    cout << "Yozishdan keyin ham dastur ishlayapti, xato xabari yo'q" << endl;
    return 0;
}
```

Natija:

```text
is_open() = 0
fail()    = 1
Yozishdan keyin ham dastur ishlayapti, xato xabari yo'q
```

**Tahlil:** `yoq_papka` mavjud emas, shuning uchun fayl yaratilmadi. Oqim buni hech qanday xabarsiz qabul qildi: `is_open()` 0, `fail()` 1 bo‘ldi, ya’ni oqim 13-mavzuning 6-bobida ko‘rgan `cin` kabi **xato holatiga** o‘tdi. Keyingi `<<` amali ham indamay bajarilmadi. Dastur to‘xtamadi va foydalanuvchi ma’lumot saqlandi deb o‘ylashi mumkin.

**Muhim:** fayl oqimlari sukut bo‘yicha **istisno otmaydi**. Faylni ochgandan keyin uni tekshirish dasturchining vazifasi. Tekshirilmagan fayl — 13-mavzuning 1-bobidagi “tekshirilmagan qaytarish kodi” muammosining o‘zi.

### 2.3. Bufer: ma’lumot qachon faylga tushadi?

1-bobda `ofstream` yozilgan ma’lumotni avval xotiradagi buferda yig‘ishini ko‘rdik. Bufer ichidagi ma’lumot faylga quyidagi hollarda yuboriladi:

- bufer to‘lganda;
- `flush()` yoki `endl` chaqirilganda;
- fayl `close()` bilan yopilganda yoki oqim yo‘q qilinganda;
- `main` dan `return` bilan yoki `exit()` bilan normal chiqilganda.

Dastur favqulodda to‘xtasa, bularning hech biri bajarilmaydi.

**3-misol. Yopilmagan fayl va favqulodda to‘xtash**

```cpp
#include <cstdlib>      // abort
#include <fstream>
#include <iostream>
using namespace std;

int main() {
    ofstream f("jurnal.txt");
    for (int i = 1; i <= 5; i++)
        f << "Yozuv " << i << '\n';
    cout << "5 ta yozuv yozildi, endi dastur qulaydi..." << endl;
    abort();                                // dastur favqulodda to'xtaydi
}
```

Natija:

```text
5 ta yozuv yozildi, endi dastur qulaydi...
Aborted
```

Dasturdan keyin:

```text
$ ls -l jurnal.txt
-rw-r--r-- 1 root root 0 Nov 26 05:47 jurnal.txt
```

**Tahlil:** fayl yaratildi, lekin uning hajmi **0 bayt**. Beshta yozuvning hammasi buferda turgan edi. `abort()` dasturni darhol to‘xtatdi: oqim yo‘q qilinmadi, bufer faylga yuborilmadi va operatsion tizim jarayonning xotirasini bufer bilan birga qaytarib oldi. Xuddi shunday holat 13-mavzudagi ushlanmagan istisno (`terminate` ham `abort()` ni chaqiradi), segmentatsiya xatosi yoki dasturni Ctrl+C bilan to‘xtatishda ham yuz beradi.

**Apparat darajasida:** ma’lumot uch bosqichda saqlanadi va har bir bosqichda yo‘qolishi mumkin:

1. **Oqim buferi** (dastur xotirasi) — dastur qulasa, yo‘qoladi. Faqat `write` tizim chaqiruvidan keyin ma’lumot dasturdan chiqadi.
2. **Sahifa keshi** (operatsion tizim yadrosi xotirasi) — dastur qulasa ham saqlanadi, lekin kompyuter elektrdan uzilsa, yo‘qoladi.
3. **Disk** — elektr uzilsa ham saqlanadi.

3-misolda ma’lumot birinchi bosqichdan chiqmay qoldi. Ikkinchi bosqichdan uchinchisiga o‘tishni dastur odatda boshqarmaydi, buni operatsion tizim bajaradi.

### 2.4. `endl`, `'\n'` va `flush`

Bufer bilan bog‘liq uchta vosita bor:

- `'\n'` — faqat yangi qator belgisini buferga qo‘shadi;
- `flush` (`f.flush()` yoki `f << flush`) — buferni darhol faylga yuboradi;
- `endl` — yangi qator belgisini qo‘shadi **va** buferni yuboradi, ya’ni `'\n'` va `flush` ning birgalikdagisi.

Ko‘pchilik `endl` ni shunchaki “yangi qator” deb biladi. Faylga ko‘p qator yozilganda farq sezilarli bo‘ladi.

**4-misol. 100 000 qatorni yozish**

```cpp
#include <chrono>
#include <fstream>
#include <iostream>
using namespace std;

int main() {
    const int N = 100000;
    auto t0 = chrono::steady_clock::now();
    {
        ofstream f("a.txt");
        for (int i = 0; i < N; i++) f << i << '\n';   // faqat qator oxiri
    }
    auto t1 = chrono::steady_clock::now();
    {
        ofstream f("b.txt");
        for (int i = 0; i < N; i++) f << i << endl;   // qator oxiri + flush
    }
    auto t2 = chrono::steady_clock::now();
    auto ms = [](auto d) { return chrono::duration_cast<chrono::milliseconds>(d).count(); };
    cout << "'\\n' bilan: " << ms(t1 - t0) << " ms" << endl;
    cout << "endl bilan: " << ms(t2 - t1) << " ms" << endl;
    return 0;
}
```

Natija (`-O2` bilan, ikki marta ishga tushirildi):

```text
'\n' bilan: 4 ms
endl bilan: 37 ms
'\n' bilan: 5 ms
endl bilan: 36 ms
```

`strace` bilan sanalgan `write` tizim chaqiruvlari soni:

| Usul   | `write` chaqiruvlari | Bitta chaqiruvda o‘rtacha |
| ------ | -------------------- | ------------------------- |
| `'\n'` | 72                   | ~8 KB                     |
| `endl` | 100 000              | 2–6 bayt                  |

**Tahlil:** ikkala fayl ham bir xil — 588 890 bayt. Lekin `endl` varianti taxminan 8 marta sekinroq ishladi, chunki har bir qator uchun alohida tizim chaqiruvi bajarildi. `'\n'` variantida oqim 8 KB lik bufer to‘lgunicha kutdi va jami 72 marta yozdi. Tizim chaqiruvlari soni 1400 marta kamaydi.

Qachon nimani ishlatish kerak?

- Faylga ko‘p ma’lumot yozilganda — `'\n'`. Fayl yopilganda bufer baribir yuboriladi.
- Har bir yozuv darhol faylda bo‘lishi muhim bo‘lsa (masalan, dastur qulashidan oldin nima bo‘lganini ko‘rsatuvchi jurnal fayli) — `endl` yoki muhim yozuvlardan keyin `flush()`.
- `cout` bilan ekranga chiqarishda farq kam sezilarli: `cin` dan o‘qishdan oldin `cout` avtomatik bo‘shatiladi.

**Diqqat: keng tarqalgan xatolar**

- Faylni ochgandan keyin tekshirmaslik. Fayl ochilmasa, barcha yozuvlar indamay yo‘qoladi.
- Fayl nomida mavjud bo‘lmagan papkani ko‘rsatish. `ofstream` faylni yaratadi, lekin papkani yaratmaydi.
- Fayl bilan ishlab bo‘lgach, uni yopmasdan o‘sha faylni boshqa oqim bilan o‘qishga urinish. Yozilgan ma’lumot hali buferda bo‘lishi mumkin.
- Ko‘p qatorli faylga yozishda har qatorga `endl` yozish. Natija to‘g‘ri, lekin dastur bir necha marta sekin ishlaydi.
- Dastur qulagandan keyin fayl bo‘sh yoki chala bo‘lsa, “fayl buzildi” deb hisoblash. Ko‘pincha ma’lumot shunchaki buferdan chiqmay qolgan bo‘ladi.

### Bob bo‘yicha xulosa

Faylga yozish to‘rt qadamdan iborat: ochish, tekshirish, yozish va yopish. Fayl ochilmasa, oqim istisno otmaydi, balki xato holatiga o‘tadi va keyingi yozuvlarni indamay rad etadi, shuning uchun `is_open()` yoki `if (!f)` tekshiruvi shart. Oqim yozilgan ma’lumotni buferda yig‘adi va uni bufer to‘lganda, `flush`/`endl` da, fayl yopilganda yoki dastur normal tugaganda faylga yuboradi. Dastur favqulodda to‘xtasa, buferdagi ma’lumot yo‘qoladi. `endl` har safar buferni bo‘shatadi va ko‘p qatorli yozishda dasturni sezilarli sekinlashtiradi, shuning uchun faylga yozishda odatda `'\n'` ishlatiladi.

### Nazorat savollari

1. Faylga yozishning to‘rt qadamini ayting. Qaysi qadam ko‘pincha unutiladi?
2. Fayl ochilmasa, `ofstream` qanday holatga o‘tadi? Keyingi `<<` amallari bilan nima bo‘ladi?
3. Nega `close()` ni chaqirmasdan ham fayl odatda to‘g‘ri yoziladi?
4. 3-misolda nega fayl yaratildi-yu, lekin bo‘sh qoldi?
5. Ma’lumot saqlanishining uch bosqichini ayting. Har birida ma’lumot qachon yo‘qolishi mumkin?
6. `endl` va `'\n'` qanday farq qiladi? 4-misolda nega `endl` varianti sekinroq?

### Amaliy topshiriqlar

**1-topshiriq.** Foydalanuvchidan 5 ta mahsulot nomi va narxini so‘rab, ularni `narxlar.txt` fayliga “nom — narx so‘m” ko‘rinishida yozadigan dastur yozing. Fayl ochilmasa, xabar berib, 1 qaytaring.

**2-topshiriq.** 2-misolni o‘zgartiring: fayl ochilmasa, foydalanuvchidan boshqa fayl nomini so‘rang va fayl ochilguncha takrorlang.

**3-topshiriq.** 3-misolga `abort()` dan oldin `f.flush();` qo‘shing va natijani tekshiring. Keyin `flush()` o‘rniga har bir yozuvni `endl` bilan tugating. Ikkala holatda ham faylda nechta yozuv qoldi?

**4-topshiriq.** 3-misolda `abort()` ni `return 0;` bilan almashtiring. Endi fayl bo‘sh qoladimi? Nega?

**5-topshiriq.** 4-misolni N = 1 000 000 uchun ishga tushiring va vaqtlarni yozib oling. Uchinchi variant qo‘shing: har 1000 qatordan keyin `flush()`. Uchala vaqtni solishtiring.

**6-topshiriq.** 1 dan 100 gacha sonlarni ikkita faylga yozing: juft sonlarni `juft.txt` ga, toqlarini `toq.txt` ga. Ikkala fayl bir vaqtda ochiq bo‘lsin va har biri ochilganini alohida tekshiring.

## 3-bob. Faylni ochish rejimlari

### Bobning maqsadi

Faylni ochishda oqimga uni qanday maqsadda ochayotganimizni aytish mumkin: faqat o‘qish uchunmi, yozish uchunmi, mavjud ma’lumot o‘chirilsinmi yoki yangi ma’lumot oxiriga qo‘shilsinmi. Ushbu bobda **ochish rejimlari** va ularning birikmalari ko‘rib chiqiladi hamda sukut bo‘yicha rejim mavjud faylni qanday o‘chirib yuborishi ko‘rsatiladi.

Bob yakunida talaba asosiy ochish rejimlarining vazifasini bilishi, rejimlarni `|` bilan birlashtira olishi, `ofstream`, `ifstream` va `fstream` ning sukut bo‘yicha rejimlarini ayta olishi, ma’lumotni fayl oxiriga qo‘shish uchun `ios::app` dan foydalana olishi hamda mavjud faylni bilmasdan tozalab yuborish xavfini tushuntira olishi kerak.

### 3.1. Asosiy rejimlar

Rejim oqim yaratilganda yoki `open()` chaqirilganda ikkinchi argument sifatida beriladi:

```cpp
ofstream f("jurnal.txt", ios::app);
```

| Rejim         | Ma’nosi                                                       |
| ------------- | ------------------------------------------------------------- |
| `ios::in`     | o‘qish uchun ochish                                           |
| `ios::out`    | yozish uchun ochish                                           |
| `ios::trunc`  | ochishda fayl tarkibini o‘chirish (uzunligini 0 ga keltirish) |
| `ios::app`    | har bir yozuvni fayl oxiriga qo‘shish (append)                |
| `ios::binary` | binar rejim: baytlar o‘zgartirilmaydi (6-bob)                 |
| `ios::ate`    | ochilgandan keyin darhol fayl oxiriga o‘tish (at end)         |

Rejimlar bitlar bilan ifodalanadi, shuning uchun ularni bitli “yoki” operatori `|` bilan birlashtirish mumkin: `ios::in | ios::out`, `ios::out | ios::app`, `ios::out | ios::binary`.

Har bir oqim turining **sukut bo‘yicha rejimi** bor:

| Oqim       | Sukut bo‘yicha rejim | Amalda                                                  |
| ---------- | -------------------- | ------------------------------------------------------- |
| `ifstream` | `ios::in`            | faqat o‘qish; fayl bo‘lmasa, ochilmaydi                 |
| `ofstream` | `ios::out`           | yozish; fayl bo‘lmasa yaratiladi, **bo‘lsa tozalanadi** |
| `fstream`  | `ios::in | ios::out` | o‘qish va yozish; fayl bo‘lmasa, ochilmaydi             |

`ofstream` ga boshqa rejim berilsa ham, `ios::out` avtomatik qo‘shiladi. Xuddi shunday, `ifstream` ga doim `ios::in` qo‘shiladi.

### 3.2. `ios::out` va `ios::app`: tozalash yoki qo‘shish

**1-misol. Bir faylga ikki marta yozish**

```cpp
#include <fstream>
#include <iostream>
#include <string>
using namespace std;

void korsat(const string& nom) {
    ifstream f(nom);
    string qator;
    cout << nom << ":" << endl;
    while (getline(f, qator)) cout << "  " << qator << endl;
}

int main() {
    // 1) Sukut bo'yicha (ios::out): har ochilishda fayl tozalanadi
    { ofstream f("out.txt"); f << "Dushanba" << '\n'; }
    { ofstream f("out.txt"); f << "Seshanba" << '\n'; }

    // 2) ios::app: yangi ma'lumot oxiriga qo'shiladi
    { ofstream f("app.txt", ios::app); f << "Dushanba" << '\n'; }
    { ofstream f("app.txt", ios::app); f << "Seshanba" << '\n'; }

    korsat("out.txt");
    korsat("app.txt");
    return 0;
}
```

Natija (birinchi ishga tushirish):

```text
out.txt:
  Seshanba
app.txt:
  Dushanba
  Seshanba
```

Natija (ikkinchi ishga tushirish):

```text
out.txt:
  Seshanba
app.txt:
  Dushanba
  Seshanba
  Dushanba
  Seshanba
```

**Tahlil:** sukut bo‘yicha rejimda `out.txt` har ochilishda tozalandi, shuning uchun unda faqat oxirgi yozuv qoldi. Dasturni qayta ishga tushirsak ham natija o‘zgarmadi. `ios::app` rejimida esa har bir yozuv fayl oxiriga qo‘shildi: ikkinchi ishga tushirishda yana ikki qator qo‘shildi. Jurnal fayllari, amallar tarixi va yig‘iladigan statistika uchun `ios::app` ishlatiladi.

**Apparat darajasida:** C++ dagi rejimlar operatsion tizimning `openat` chaqiruviga beriladigan bayroqlarga aylantiriladi. `strace` bilan ko‘rish mumkin:

```text
openat(AT_FDCWD, "out.txt", O_WRONLY|O_CREAT|O_TRUNC, 0666) = 3
openat(AT_FDCWD, "app.txt", O_WRONLY|O_CREAT|O_APPEND, 0666) = 3
openat(AT_FDCWD, "out.txt", O_RDONLY)   = 3
```

`O_WRONLY` — faqat yozish, `O_CREAT` — fayl bo‘lmasa yaratish, `O_TRUNC` — tarkibini o‘chirish, `O_APPEND` — har yozuvdan oldin fayl oxiriga o‘tish. `O_TRUNC` bajarilganda operatsion tizim fayl uzunligini 0 ga tushiradi va uning disk bloklarini bo‘sh deb belgilaydi: bu amal bir lahzada bajariladi va uni qaytarib bo‘lmaydi. `O_APPEND` esa yadro darajasida ishlaydi: ikkita dastur bir vaqtda bir faylga `app` rejimida yozsa ham, ularning yozuvlari bir-birini ustidan yozmaydi, balki ketma-ket qo‘shiladi.

### 3.3. Rejimlar birikmasi va fayl mavjudligi

Fayl mavjud bo‘lmaganda turli rejimlar o‘zini turlicha tutadi.

**2-misol. Mavjud bo‘lmagan faylni turli rejimlarda ochish**

```cpp
#include <fstream>
#include <iostream>
using namespace std;

int main() {
    // ifstream mavjud bo'lmagan faylni ocha olmaydi
    ifstream a("mavjud_emas.txt");
    cout << "ifstream (in):          is_open = " << a.is_open() << endl;

    // fstream in|out: fayl mavjud bo'lishi shart
    fstream b("mavjud_emas.txt", ios::in | ios::out);
    cout << "fstream (in|out):       is_open = " << b.is_open() << endl;

    // in|out|trunc: fayl bo'lmasa yaratiladi, bo'lsa tozalanadi
    fstream c("yangi.txt", ios::in | ios::out | ios::trunc);
    cout << "fstream (in|out|trunc): is_open = " << c.is_open() << endl;

    // ofstream (out): fayl bo'lmasa yaratiladi
    ofstream d("yangi2.txt");
    cout << "ofstream (out):         is_open = " << d.is_open() << endl;
    return 0;
}
```

Natija:

```text
ifstream (in):          is_open = 0
fstream (in|out):       is_open = 0
fstream (in|out|trunc): is_open = 1
ofstream (out):         is_open = 1
```

**Tahlil:** `ios::in` ishtirok etgan rejimlar faylni yaratmaydi: o‘qish uchun fayl mavjud bo‘lishi shart. Shuning uchun `fstream` ning sukut bo‘yicha rejimi (`in | out`) yangi fayl uchun ishlamaydi. Unga `trunc` qo‘shilsa, fayl yaratiladi. Quyidagi jadval C++ standartidagi asosiy birikmalarni operatsion tizim bayroqlari bilan birga ko‘rsatadi:

| C++ rejimi               | Fayl yo‘q bo‘lsa | Fayl bor bo‘lsa                    | Linux bayroqlari            |
| ------------------------ | ---------------- | ---------------------------------- | --------------------------- |
| `in`                     | ochilmaydi       | o‘qiladi                           | `O_RDONLY`                  |
| `out` yoki `out | trunc` | yaratiladi       | tozalanadi                         | `O_WRONLY|O_CREAT|O_TRUNC`  |
| `app` yoki `out | app`   | yaratiladi       | oxiriga qo‘shiladi                 | `O_WRONLY|O_CREAT|O_APPEND` |
| `in | out`               | ochilmaydi       | o‘qiladi va yoziladi, tozalanmaydi | `O_RDWR`                    |
| `in | out | trunc`       | yaratiladi       | tozalanadi                         | `O_RDWR|O_CREAT|O_TRUNC`    |

Bu kursda asosan uchta rejim kerak bo‘ladi: o‘qish uchun `ifstream`, faylni yangidan yozish uchun `ofstream` va oxiriga qo‘shish uchun `ofstream` + `ios::app`. `fstream` bilan bitta faylni ham o‘qib, ham yozish faylda joylashuvni boshqarishni talab qiladi — bu 6.4-bo‘limda ko‘riladi.

### 3.4. Mavjud faylni bilmasdan o‘chirib yuborish

`ofstream f("nom.txt");` qatori zararsiz ko‘rinadi, lekin agar `nom.txt` mavjud bo‘lsa, uning tarkibi **shu qator bajarilishi bilan** o‘chiriladi — hali hech narsa yozilmasdan oldin. Bu dasturchilar eng ko‘p ma’lumot yo‘qotadigan xatolardan biri:

```cpp
ofstream chiqish("talabalar.txt");     // fayl shu yerda tozalandi!
ifstream kirish("talabalar.txt");      // endi bo'sh faylni o'qiymiz
```

Bu xato 7-bobdagi loyihada qasddan chaqirib ko‘riladi (7.7-bo‘lim, 1-tajriba). Undan saqlanish qoidalari:

- faylni yozish uchun faqat haqiqatan yozish kerak bo‘lgan paytda oching;
- avval o‘qing, keyin yozing: bitta fayl bilan ikki oqim bir vaqtda ishlamasin;
- muhim faylni to‘g‘ridan-to‘g‘ri qayta yozish o‘rniga avval vaqtinchalik faylga yozing va keyin uni asl fayl o‘rniga qo‘ying (7.4-bo‘lim).

**Diqqat: keng tarqalgan xatolar**

- Jurnal yoki tarix fayliga yozishda `ios::app` ni unutish. Har ishga tushirishda oldingi yozuvlar o‘chadi.
- `fstream f("yangi.txt");` bilan yangi fayl yaratishni kutish. Sukut bo‘yicha `in | out` rejimi mavjud bo‘lmagan faylni ochmaydi.
- Rejimlarni `||` yoki `+` bilan birlashtirish. To‘g‘risi — bitli `|`.
- O‘qish uchun ochilgan faylni yozish uchun ham ochish va o‘qish natijasi o‘zgarmaydi deb kutish.
- Ma’lumotni yo‘qotmaslik uchun har safar `ios::app` ishlatish. Bunda fayl cheksiz o‘sadi va eski, yangilangan yozuvlar ham faylda qoladi.

### Bob bo‘yicha xulosa

Ochish rejimi oqimga faylni qanday ochishni aytadi: o‘qish (`in`), yozish (`out`), tozalash (`trunc`), oxiriga qo‘shish (`app`), binar (`binary`). Rejimlar `|` bilan birlashtiriladi va operatsion tizimning `O_RDONLY`, `O_WRONLY`, `O_CREAT`, `O_TRUNC`, `O_APPEND` bayroqlariga aylantiriladi. `ofstream` sukut bo‘yicha mavjud faylni ochilish paytidayoq tozalaydi, `ios::app` rejimida esa yangi ma’lumot oxiriga qo‘shiladi. `in` ishtirok etgan rejimlar mavjud bo‘lmagan faylni yaratmaydi. Faylni yozish uchun ochish — uning tarkibini o‘chirish degani ekanini doim yodda tutish kerak.

### Nazorat savollari

1. `ofstream`, `ifstream` va `fstream` ning sukut bo‘yicha rejimlari qanday?
2. `ios::out` va `ios::app` rejimlarida mavjud faylga yozish qanday farq qiladi?
3. Nega `fstream f("yangi.txt");` yangi faylni ochmaydi? Uni qanday tuzatish mumkin?
4. Rejimlarni nega `|` operatori bilan birlashtirish mumkin?
5. `ofstream f("a.txt");` qatori bajarilganda, hali hech narsa yozilmasdan, `a.txt` bilan nima sodir bo‘ladi?
6. Qaysi turdagi fayllar uchun `ios::app` rejimi o‘rinli? Qaysilari uchun o‘rinsiz?

### Amaliy topshiriqlar

**1-topshiriq.** Har ishga tushirilganda `tashriflar.txt` fayliga “Dastur ishga tushirildi” qatorini qo‘shadigan va keyin fayldagi barcha qatorlarni raqamlab chiqaradigan dastur yozing.

**2-topshiriq.** 1-bobdagi 1-misolni `ios::app` rejimi bilan o‘zgartiring va uch marta ishga tushiring. Natijani tushuntiring.

**3-topshiriq.** 2-misoldagi barcha rejimlarni fayl **mavjud bo‘lgan** holat uchun sinab ko‘ring: avval faylga “Eski matn” yozib, keyin har bir rejimda ochib yopgandan so‘ng fayl tarkibini chiqaring.

**4-topshiriq.** Foydalanuvchidan fayl nomini so‘rab, agar bunday fayl mavjud bo‘lsa, “Fayl mavjud, ustidan yozilsinmi? (h/y)” deb so‘raydigan dastur yozing. Fayl mavjudligini `ifstream` bilan tekshiring.

**5-topshiriq.** Linux yoki WSL da 1-misolni `strace -e trace=openat` bilan ishga tushirib, 3.2-bo‘limdagi bayroqlarni tekshiring. `ios::in | ios::out | ios::trunc` rejimi uchun ham bayroqlarni aniqlang.

**6-topshiriq.** Har bir kiritilgan haroratni sana bilan `harorat.txt` fayliga qo‘shib boradigan dastur yozing. Dastur ishga tushganda fayldagi yozuvlar sonini ham ko‘rsatsin.

## 4-bob. Matn faylidan o‘qish va fayl oxirini aniqlash

### Bobning maqsadi

Ushbu bobda matn faylidan ma’lumot o‘qishning asosiy usullari ko‘rib chiqiladi: sonlarni `>>` bilan, qatorlarni `getline` bilan va ajratuvchi belgi bilan bo‘lingan maydonlarni o‘qish. Bob oxirida xotiradagi satr bilan ishlaydigan `stringstream` oqimlari ko‘rib chiqiladi. Fayl oxirini to‘g‘ri aniqlash usuli va ko‘p uchraydigan `while (!f.eof())` xatosi alohida, baytlar darajasida tahlil qilinadi.

Bob yakunida talaba fayldan sonlarni va qatorlarni sikl bilan o‘qiy olishi, o‘qish siklini `while (f >> x)` va `while (getline(f, s))` ko‘rinishida to‘g‘ri yoza olishi, nega `eof()` ni o‘qishdan oldin tekshirish xato ekanini tushuntira olishi `;` bilan ajratilgan yozuvlarni o‘qiy olishi hamda `istringstream` yordamida qatorni maydonlarga bo‘lib, satrning son ekanini tekshira olishi kerak.

### 4.1. Sonlarni o‘qish: `while (f >> x)`

`ifstream` bilan ishlash `cin` dan farq qilmaydi: `f >> x` bo‘shliq, tabulyatsiya va yangi qator belgilarini o‘tkazib yuborib, keyingi sonni o‘qiydi. Farqi shundaki, fayl qachondir tugaydi va siklni to‘xtatish kerak.

`ballar.txt` faylida uchta son bor:

```text
85
72
94
```

**1-misol. Fayldagi barcha sonlarni yig‘ish**

```cpp
#include <fstream>
#include <iostream>
using namespace std;

int main() {
    ifstream f("ballar.txt");
    if (!f) {                               // !f  ==  f.fail()
        cerr << "ballar.txt ochilmadi" << endl;
        return 1;
    }
    int x, soni = 0;
    long long yigindi = 0;
    while (f >> x) {                        // o'qish muvaffaqiyatli bo'lguncha
        yigindi += x;
        soni++;
    }
    cout << "Sonlar: " << soni << ", yig'indi: " << yigindi << endl;
    cout << "eof() = " << f.eof() << ", fail() = " << f.fail() << endl;
    return 0;
}
```

Natija:

```text
Sonlar: 3, yig'indi: 251
eof() = 1, fail() = 1
```

**Tahlil:** `while (f >> x)` shartida avval o‘qish bajariladi, keyin oqimning holati tekshiriladi. `f >> x` ifodasi oqimning o‘zini qaytaradi va oqim shart ichida “xato holatida emasmi?” degan savolga javob beradi. Uchta son o‘qilgandan keyin to‘rtinchi urinish fayl oxiriga duch keldi: oqim `eof` va `fail` bayroqlarini o‘rnatdi va shart yolg‘on bo‘ldi. Muvaffaqiyatsiz o‘qish natijasi yig‘indiga qo‘shilmadi.

**Muhim:** `if (!f)` va `while (f >> x)` — oqim holatini tekshirishning eng qisqa va to‘g‘ri usuli. `!f` ifodasi `f.fail()` bilan bir xil.

Oqim holati uchta bayroq bilan ifodalanadi:

| Bayroq    | Tekshirish | Qachon o‘rnatiladi                                                                |
| --------- | ---------- | --------------------------------------------------------------------------------- |
| `eofbit`  | `eof()`    | o‘qish paytida fayl oxiriga yetildi                                               |
| `failbit` | `fail()`   | o‘qish yoki yozish muvaffaqiyatsiz: fayl ochilmadi, son o‘rnida harf, fayl tugadi |
| `badbit`  | `bad()`    | jiddiy xato: qurilma xatosi, xotira yetishmasligi                                 |

### 4.2. `while (!f.eof())` xatosi

Ko‘p boshlovchilar fayl oxirigacha o‘qish siklini “fayl tugamaguncha o‘qi” degan mantiq bilan yozadi.

**2-misol.** **`eof()`** **bilan noto‘g‘ri sikl**

```cpp
#include <fstream>
#include <iostream>
using namespace std;

int main() {
    ifstream f("ballar.txt");
    int x, soni = 0;
    long long yigindi = 0;
    while (!f.eof()) {                      // XATO: eof hali o'rnatilmagan
        f >> x;
        yigindi += x;
        soni++;
        cout << "  o'qildi: " << x << "  (eof = " << f.eof() << ")" << endl;
    }
    cout << "Sonlar: " << soni << ", yig'indi: " << yigindi << endl;
    return 0;
}
```

Natija:

```text
  o'qildi: 85  (eof = 0)
  o'qildi: 72  (eof = 0)
  o'qildi: 94  (eof = 0)
  o'qildi: 94  (eof = 1)
Sonlar: 4, yig'indi: 345
```

**Tahlil:** faylda uchta son bor, lekin dastur to‘rttasini sanadi va 94 ikki marta qo‘shildi. Sababi — `eof()` “keyingi o‘qishda fayl tugaydimi?” degan savolga emas, “oldingi o‘qish fayl oxiriga urilganmi?” degan savolga javob beradi. Uchinchi son o‘qilganda oqim faqat `94` ni o‘qib, undan keyingi `\n` da to‘xtadi va fayl oxiriga hali urilmadi. Shuning uchun `eof()` 0 bo‘ldi va sikl to‘rtinchi marta bajarildi. To‘rtinchi `f >> x` muvaffaqiyatsiz bo‘ldi va `x` o‘zgarmadi, lekin sikl tanasi tekshirmasdan uning eski qiymatini qo‘shdi.

**Apparat darajasida:** faylning baytlarini `od -c` buyrug‘i bilan ko‘ramiz:

```text
$ od -c ballar.txt
0000000   8   5  \n   7   2  \n   9   4  \n
0000011
```

Fayl 9 baytdan iborat (`0000011` sakkizlik sanoq tizimida 9). Oxirgi bayt — `\n`. Ko‘pchilik matn muharrirlari fayl oxiriga avtomatik yangi qator belgisi qo‘yadi. `f >> x` sonni o‘qiganda raqam bo‘lmagan birinchi belgida to‘xtaydi va uni buferda qoldiradi. Uchinchi o‘qishdan keyin ko‘rsatkich 9-baytda (`\n`) turadi. Fayl oxiri esa faqat to‘rtinchi o‘qishda — oqim `\n` ni o‘tkazib yuborib, yangi bayt so‘raganda va operatsion tizim `read` ga 0 qaytarganda aniqlanadi. Demak, fayl oxirini oldindan bilib bo‘lmaydi, uni faqat o‘qishga urinib ko‘rib aniqlash mumkin.

**Muhim:** to‘g‘ri qoida — **avval o‘qi, keyin tekshir, keyin ishlat**. Bu `while (f >> x)` va `while (getline(f, s))` sikllarida avtomatik bajariladi.

### 4.3. Qatorlarni o‘qish: `getline`

Qatorda bo‘shliq bo‘lsa (to‘liq ism, manzil, gap), `>>` uni bo‘laklarga bo‘lib yuboradi. Butun qatorni `getline(f, s)` o‘qiydi (9-mavzu). Fayllarda ko‘pincha ikkala usul aralash ishlatiladi: birinchi qatorda yozuvlar soni, keyin yozuvlarning o‘zi.

`guruh.txt`:

```text
3
Aliyev Ali
Karimova Gulnora
To'xtayev Sardor
```

**3-misol. Son va qatorlarni aralash o‘qish**

```cpp
#include <fstream>
#include <iostream>
#include <string>
using namespace std;

int main() {
    ifstream f("guruh.txt");
    if (!f) { cerr << "guruh.txt ochilmadi" << endl; return 1; }

    int n;
    f >> n;                                 // birinchi qator: talabalar soni
    f.ignore(1000, '\n');                   // shu qatorning qolgan qismini tashlaymiz
    cout << "Talabalar soni: " << n << endl;

    string ism;
    for (int i = 1; i <= n && getline(f, ism); i++)   // har qatorda to'liq ism
        cout << i << ". " << ism << endl;
    return 0;
}
```

Natija:

```text
Talabalar soni: 3
1. Aliyev Ali
2. Karimova Gulnora
3. To'xtayev Sardor
```

**Tahlil:** `f >> n` 3 ni o‘qidi va birinchi qatorning oxiridagi `\n` ni buferda qoldirdi. Agar shu holda `getline` chaqirilsa, u shu `\n` gacha bo‘lgan bo‘sh satrni o‘qiydi va birinchi talaba sifatida bo‘sh ism chiqadi. `f.ignore(1000, '\n')` qatorning qolgan qismini, shu jumladan `\n` ni tashlab yuboradi (13-mavzu, 6.2-bo‘lim). Sikl sharti ikki narsani tekshiradi: `n` ta qator o‘qildimi va `getline` muvaffaqiyatli bo‘ldimi. Fayl kutilgandan qisqa bo‘lsa, sikl vaqtida to‘xtaydi.

### 4.4. Ajratuvchili yozuvlar

Jadval ko‘rinishidagi ma’lumotlarni matn faylida saqlashning keng tarqalgan usuli — har bir yozuvni alohida qatorga, yozuv maydonlarini esa ajratuvchi belgi bilan yozish. Ajratuvchi sifatida ko‘pincha vergul (CSV formati), nuqtali vergul yoki tabulyatsiya ishlatiladi. Biz `;` ni tanlaymiz, chunki ismlar va manzillarda vergul uchrashi mumkin.

`talabalar.txt`:

```text
Aliyev Ali;85;Toshkent
Karimova Gulnora;94;Samarqand
Rustamov Bobur;72;Buxoro
```

`getline` ning uchinchi parametri qaysi belgigacha o‘qishni ko‘rsatadi: `getline(f, s, ';')` keyingi `;` gacha o‘qiydi va `;` ning o‘zini tashlab yuboradi.

**4-misol. Uch maydonli yozuvlarni o‘qish**

```cpp
#include <fstream>
#include <iostream>
#include <iomanip>
#include <string>
using namespace std;

int main() {
    ifstream f("talabalar.txt");
    if (!f) { cerr << "talabalar.txt ochilmadi" << endl; return 1; }

    string ism, ball_s, shahar;
    // Har qator: ism;ball;shahar
    while (getline(f, ism, ';') && getline(f, ball_s, ';') && getline(f, shahar)) {
        int ball = stoi(ball_s);
        cout << left << setw(18) << ism << right << setw(4) << ball
             << "  " << shahar << endl;
    }
    return 0;
}
```

Natija:

```text
Aliyev Ali          85  Toshkent
Karimova Gulnora    94  Samarqand
Rustamov Bobur      72  Buxoro
```

**Tahlil:** har bir qator uch bosqichda o‘qildi: ism birinchi `;` gacha, ball ikkinchi `;` gacha, shahar esa qator oxirigacha (oddiy `getline`). Shartdagi `&&` uchala o‘qish muvaffaqiyatli bo‘lgandagina sikl tanasini bajaradi. Ball satr sifatida o‘qilib, `stoi` bilan songa aylantirildi.

Bu kodda tekshiruv yo‘q: agar biror qatorda ball o‘rniga harf yozilgan bo‘lsa, `stoi` istisno otadi va u ushlanmagani uchun dastur to‘xtaydi. Agar qatorda `;` yetishmasa, maydonlar keyingi qatorga “siljib” ketadi. Formatni tekshirish 5-bobda ko‘riladi.

**Eslatma:** fayl qanday tuzilganini — qaysi maydon qaysi tartibda, qanday ajratuvchi bilan yozilishini — **fayl formati** deyiladi. Format yozuvchi va o‘qiydigan dastur o‘rtasidagi kelishuv. Uni dastur bilan birga hujjatlashtirish kerak, aks holda bir necha oydan keyin faylni o‘zingiz ham tushunmay qolasiz.

### 4.5. Satr oqimlari: `stringstream`

4-misolda ball avval satr sifatida o‘qilib, keyin `stoi` bilan songa aylantirildi. Buning yana bir usuli bor. `<sstream>` kutubxonasidagi **satr oqimlari** fayl yoki klaviatura bilan emas, xotiradagi oddiy `string` bilan ishlaydi:

- `istringstream ss(s)` — `s` satridan o‘qiydigan oqim. Undan `cin` va `ifstream` dagidek `>>` va `getline` bilan o‘qiladi;
- `ostringstream out` — satrga yozadigan oqim. Unga `cout` dagidek `<<` bilan yoziladi, yig‘ilgan natija esa `out.str()` bilan olinadi.

Satr oqimlari ham 1-bobda ko‘rilgan oqimlar oilasiga kiradi: `istringstream` — `istream` ning, `ostringstream` — `ostream` ning avlodi. Shuning uchun `istream&` qabul qiladigan har qanday funksiyaga faylni ham, satrni ham berish mumkin.

**5-misol. Qatorni bo‘lish, satrni songa aylantirish va satr yig‘ish**

```cpp
#include <iostream>
#include <sstream>      // istringstream, ostringstream
#include <string>
using namespace std;

// Satr to'liq butun son bo'lsa, uni n ga yozib true qaytaradi
bool songa(const string& s, int& n) {
    istringstream ss(s);
    return (ss >> n) && (ss >> ws).eof();   // son o'qildi va undan keyin hech narsa yo'q
}

int main() {
    // 1) Qatorni maydonlarga bo'lish
    string qator = "Aliyev Ali;85;Toshkent";
    istringstream ss(qator);                // satrdan o'qiydigan oqim
    string ism, ball_s, shahar;
    getline(ss, ism, ';');
    getline(ss, ball_s, ';');
    getline(ss, shahar);
    cout << "ism = [" << ism << "], ball = [" << ball_s << "], shahar = [" << shahar << "]" << endl;

    // 2) Satrni songa aylantirish va tekshirish
    for (string s : {"85", " 72 ", "85abc", "abc", ""}) {
        int n;
        if (songa(s, n)) cout << "\"" << s << "\" -> " << n << endl;
        else             cout << "\"" << s << "\" -> son emas" << endl;
    }

    // 3) Satrni oqim yordamida yig'ish
    ostringstream out;                      // satrga yozadigan oqim
    out << ism << ';' << 85 + 5 << ';' << shahar;
    string yangi = out.str();
    cout << "Yangi qator: " << yangi << endl;
    return 0;
}
```

Natija:

```text
ism = [Aliyev Ali], ball = [85], shahar = [Toshkent]
"85" -> 85
" 72 " -> 72
"85abc" -> son emas
"abc" -> son emas
"" -> son emas
Yangi qator: Aliyev Ali;90;Toshkent
```

**Tahlil:** birinchi qismda fayldan o‘qilgan bitta qator `istringstream` ga berildi va 4-misoldagi `getline(..., ';')` chaqiruvlari endi fayl o‘rniga shu satrga qo‘llandi. Bu usulning afzalligi: avval butun qator `getline(f, qator)` bilan o‘qiladi, keyin u alohida tahlil qilinadi. Qatorda `;` yetishmasa ham, maydonlar keyingi qatorga “siljib” ketmaydi — xato shu qatorning ichida qoladi va uni qator raqami bilan xabar qilish mumkin.

Ikkinchi qismda `songa` funksiyasi satrni songa aylantiradi va natija ishonchli ekanini tekshiradi. `ss >> n` boshidagi bo‘shliqlarni tashlab, raqamlarni o‘qiydi: `"abc"` va bo‘sh satrda birorta raqam yo‘q, shuning uchun o‘qish muvaffaqiyatsiz. `"85abc"` da esa `>>` 85 ni o‘qib, `a` harfida to‘xtaydi — o‘qish muvaffaqiyatli. Shuning uchun ikkinchi shart kerak: `ss >> ws` qolgan bo‘shliqlarni tashlaydi, `eof()` esa satr oxiriga yetilganini, ya’ni sondan keyin boshqa hech narsa qolmaganini tasdiqlaydi. `" 72 "` atrofidagi bo‘shliqlar shu sababli xalaqit bermadi.

Uchinchi qismda `ostringstream` ga ism, son va shahar yozildi va `str()` ulardan bitta satr yig‘di. Son satrga xuddi `cout` dagidek matn ko‘rinishiga aylantirildi.

**Apparat darajasida:** satr oqimining buferi — `string` ning o‘zi. Fayl oqimi bufer bo‘shaganda yoki to‘lganda operatsion tizimga murojaat qiladi (`read` va `write` tizim chaqiruvlari, 2-bob), satr oqimida esa murojaat qiladigan joy yo‘q: bufer oxiri — ma’lumot oxiri, ya’ni “fayl oxiri”. Shuning uchun satr oqimi bilan ishlash hech qanday tizim chaqiruvisiz, to‘liq xotirada bajariladi. Oqimning holat bayroqlari esa (`eofbit`, `failbit`) fayl oqimidagidek ishlaydi.

**Muhim:** `stoi("85abc")` xato bermaydi, 85 qaytaradi; `stoi("abc")` esa istisno otadi. Satrning **to‘liq** son ekanini tekshirish kerak bo‘lsa, `songa` kabi funksiya ishonchliroq: u hech qachon istisno otmaydi va natijani `bool` bilan bildiradi.

**Diqqat: keng tarqalgan xatolar**

- `while (!f.eof())` sikli. Oxirgi qiymat ikki marta ishlanadi yoki bo‘sh qator o‘qiladi.
- O‘qish muvaffaqiyatini tekshirmasdan o‘qilgan qiymatni ishlatish.
- `f >> n` dan keyin `ignore` qilmasdan `getline` chaqirish. Birinchi qator bo‘sh o‘qiladi.
- Ma’lumotlarda uchrashi mumkin bo‘lgan belgini ajratuvchi sifatida tanlash. Masalan, “Toshkent, Chilonzor” manzili vergul ajratuvchili faylni buzadi.
- Windows da yaratilgan faylni Linux da o‘qishda qator oxiridagi `\r` belgisini hisobga olmaslik. `getline` uni satr ichida qoldiradi va `"Buxoro\r"` bilan `"Buxoro"` teng bo‘lmaydi (6.1-bo‘lim).
- Satrni songa aylantirishda faqat `ss >> n` ni tekshirish. `"85abc"` ham “son” deb qabul qilinadi.

### Bob bo‘yicha xulosa

Matn faylidan o‘qish `cin` dan o‘qishdek bajariladi: sonlar va so‘zlar `>>` bilan, qatorlar `getline` bilan o‘qiladi. Fayl oxirini oldindan bilib bo‘lmaydi, u faqat o‘qishga urinish muvaffaqiyatsiz bo‘lganda aniqlanadi. Shuning uchun o‘qish sikli `while (f >> x)` yoki `while (getline(f, s))` ko‘rinishida yoziladi: avval o‘qish, keyin tekshiruv, keyin qiymatdan foydalanish. `while (!f.eof())` sikli oxirgi qiymatni ikki marta ishlaydi. Jadval ko‘rinishidagi ma’lumotlar har bir yozuv bir qatorda, maydonlar ajratuvchi bilan yoziladi va `getline(f, s, ';')` bilan o‘qiladi. Qatorni avval butunligicha o‘qib, keyin `istringstream` bilan maydonlarga bo‘lish xatoni shu qator ichida ushlab qoladi. Satr oqimlari xotirada ishlaydi va satrni songa aylantirish hamda satr yig‘ish uchun ham qulay. Faylning tuzilishi — fayl formati — yozuvchi va o‘quvchi dastur o‘rtasidagi kelishuvdir.

### Nazorat savollari

1. `while (f >> x)` shartida nima tekshiriladi va qaysi tartibda?
2. `eofbit`, `failbit` va `badbit` qachon o‘rnatiladi?
3. Nega 2-misolda oxirgi son ikki marta qo‘shildi? Fayl oxirida `\n` bo‘lmaganda nima bo‘lardi?
4. 3-misolda `f.ignore(1000, '\n')` nima uchun kerak?
5. `getline(f, s, ';')` oddiy `getline(f, s)` dan qanday farq qiladi? 5-misoldagi `songa` funksiyasida nega `(ss >> ws).eof()` sharti kerak?
6. Fayl formati nima va uni nega hujjatlashtirish kerak?

### Amaliy topshiriqlar

**1-topshiriq.** `sonlar.txt` faylidagi butun sonlarning eng kattasi, eng kichigi va o‘rtachasini topadigan dastur yozing. Fayl bo‘sh bo‘lsa, buni alohida xabar qiling.

**2-topshiriq.** 2-misoldagi faylning oxiridagi `\n` ni olib tashlang (masalan, `printf '85\n72\n94' > ballar.txt`) va dasturni qayta ishga tushiring. Natijani 4.2-bo‘limdagi tahlil asosida tushuntiring.

**3-topshiriq.** Matn faylidagi qatorlar, so‘zlar va belgilar sonini sanaydigan dastur yozing (`wc` buyrug‘ining soddalashtirilgan varianti).

**4-topshiriq.** 4-misoldagi `talabalar.txt` faylini o‘qib, har bir shahar uchun talabalar soni va o‘rtacha ballni chiqaring. Ma’lumotlarni vektorlarda saqlang (12-mavzu).

**5-topshiriq.** `lugat.txt` faylida har bir qatorda “inglizcha;o‘zbekcha” juftligi yozilgan. Foydalanuvchi so‘z kiritganda uning tarjimasini fayldan topib chiqaradigan dastur yozing.

**6-topshiriq.** 3-misolni o‘zgartiring: birinchi qatordagi son fayldagi haqiqiy qatorlar sonidan katta bo‘lsa, “Faylda faqat k ta talaba bor” deb ogohlantiring.

**7-topshiriq.** 4-misolni qayta yozing: har bir qatorni `getline(f, qator)` bilan o‘qing, uni `istringstream` yordamida maydonlarga bo‘ling va ballni `songa` funksiyasi bilan tekshiring. Noto‘g‘ri qatorlarni tashlab o‘tib, “3-qator: ball son emas” ko‘rinishida xabar chiqaring.

## 5-bob. Fayl bilan ishlashdagi xatolar va istisnolar

### Bobning maqsadi

Fayl — dastur nazorat qila olmaydigan tashqi resurs: uni foydalanuvchi o‘chirib yuborishi, qo‘lda tahrirlab buzishi yoki boshqa dastur noto‘g‘ri formatda yozishi mumkin. Ushbu bobda fayl ochilmasligining sabablarini aniqlash, buzilgan formatni qator raqami bilan topish va bu xatolarni 13-mavzuda o‘rganilgan istisnolar orqali bildirish ko‘rib chiqiladi.

Bob yakunida talaba fayl ochilmaganda uning sababini `errno` va `strerror` yordamida aniqlay olishi, fayl yuklovchi funksiyada har bir xato uchun fayl nomi va qator raqami ko‘rsatilgan istisno ota olishi, oqimning `exceptions()` rejimini va uning cheklovlarini tushuntira olishi hamda fayl xatolarini qayerda ushlash kerakligini asoslay olishi kerak.

### 5.1. Fayl nega ochilmadi?

2-bobda `is_open()` faqat “ochildi” yoki “ochilmadi” deb javob berishini ko‘rdik. Foydalanuvchiga sababni ham aytish uchun operatsion tizim qaytargan xato kodidan foydalanish mumkin. Tizim chaqiruvi muvaffaqiyatsiz bo‘lganda, xato kodi `errno` nomli global o‘zgaruvchiga (`<cerrno>`) yoziladi. `strerror(errno)` (`<cstring>`) esa shu kodning matnli izohini qaytaradi.

**1-misol. Ochilmaslik sababini aniqlash**

```cpp
#include <cerrno>       // errno
#include <cstring>      // strerror
#include <fstream>
#include <iostream>
using namespace std;

void sina(const char* nom) {
    errno = 0;
    ifstream f(nom);
    if (!f)
        cout << nom << ": ochilmadi - " << strerror(errno) << endl;
    else
        cout << nom << ": ochildi" << endl;
}

int main() {
    sina("ballar.txt");          // mavjud fayl
    sina("baller.txt");          // nomida xato
    sina(".");                   // joriy papka: fayl emas, lekin ochiladi!
    ofstream g(".");             // papkaga yozib bo'lmaydi
    cout << ". (yozish): " << (g ? "ochildi" : "ochilmadi") << " - " << strerror(errno) << endl;
    return 0;
}
```

Natija:

```text
ballar.txt: ochildi
baller.txt: ochilmadi - No such file or directory
.: ochildi
. (yozish): ochilmadi - Is a directory
```

**Tahlil:** nomi xato yozilgan fayl uchun operatsion tizim “No such file or directory” (bunday fayl yoki papka yo‘q) deb javob berdi. Joriy papka (`.`) o‘qish uchun “ochildi”: Linux da papkani o‘qish uchun ochish mumkin, faqat undan `read` bilan o‘qib bo‘lmaydi. Uni yozish uchun ochishda esa “Is a directory” (bu papka) xatosi qaytdi. Ruxsat bo‘lmasa “Permission denied”, disk to‘lgan bo‘lsa “No space left on device” xabari chiqadi.

**Apparat darajasida:** `strace` natijasida bu kodlar ko‘rinadi: `openat(AT_FDCWD, "baller.txt", O_RDONLY) = -1 ENOENT (No such file or directory)`. Tizim chaqiruvi fayl deskriptori o‘rniga −1 qaytaradi, xato turi esa `ENOENT` kabi nomlangan butun son bilan bildiriladi. Bu 13-mavzuning 1-bobidagi qaytarish kodi usulining o‘zi: operatsion tizim darajasida istisnolar yo‘q, ular faqat C++ kutubxonasi darajasida paydo bo‘ladi.

**Eslatma:** C++ standarti oqim ochilmaganda `errno` ning o‘rnatilishini kafolatlamaydi. Amalda Linux, macOS va Windows dagi kompilyatorlar uni o‘rnatadi, shuning uchun bu usul xabarni tushunarliroq qilish uchun ishlatiladi. `errno` ni oqim ochilgandan keyin darhol, boshqa amallardan oldin o‘qish kerak: keyingi har qanday tizim chaqiruvi uni o‘zgartirib yuborishi mumkin.

### 5.2. Buzilgan formatni aniqlash

Fayl ochildi, lekin uning ichidagi ma’lumot kutilgan formatda emas. Masalan, `buzuq.txt`:

```text
Ali;85
Vali;72
Sardor;yetmish
Gulnora;94
```

4-bobdagi kod bunday faylda yo istisno bilan to‘xtaydi, yo noto‘g‘ri ma’lumot yuklaydi. To‘g‘ri yondashuv 13-mavzudagi qoidaga asoslanadi: xato aniqlangan joyda istisno otiladi, xabarga esa foydalanuvchi muammoni topishi uchun yetarli ma’lumot yoziladi — **fayl nomi, qator raqami va nima noto‘g‘ri ekani**.

**2-misol. Fayl yuklovchi funksiya**

```cpp
#include <fstream>
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>
using namespace std;

// Fayl nomi va qator raqami ko'rsatilgan xato obyektini yasaydi
invalid_argument xato(const string& nom, int raqam, const string& matn) {
    return invalid_argument(nom + ", " + to_string(raqam) + "-qator: " + matn);
}

// Fayldan "ism;ball" qatorlarini o'qiydi. Xato bo'lsa istisno otadi.
void yukla(const string& nom, vector<string>& ismlar, vector<int>& ballar) {
    ifstream f(nom);
    if (!f)
        throw runtime_error("Faylni ochib bo'lmadi: " + nom);

    string qator;
    int raqam = 0;
    while (getline(f, qator)) {
        raqam++;
        if (qator.empty()) continue;                        // bo'sh qatorni o'tkazamiz
        size_t nuqta = qator.find(';');
        if (nuqta == string::npos)
            throw xato(nom, raqam, "';' topilmadi");
        string ism = qator.substr(0, nuqta);
        string ball_s = qator.substr(nuqta + 1);
        size_t pos;
        int ball;
        try {
            ball = stoi(ball_s, &pos);
        } catch (const exception&) {                         // stoi muvaffaqiyatsiz
            throw xato(nom, raqam, "\"" + ball_s + "\" son emas");
        }
        if (pos != ball_s.size())                            // "85abc" kabi holat
            throw xato(nom, raqam, "\"" + ball_s + "\" son emas");
        ismlar.push_back(ism);
        ballar.push_back(ball);
    }
}

int main() {
    for (string nom : {"toza.txt", "buzuq.txt", "buzuq2.txt", "yoq.txt"}) {
        vector<string> ismlar;
        vector<int> ballar;
        try {
            yukla(nom, ismlar, ballar);
            cout << nom << ": " << ismlar.size() << " ta yozuv yuklandi" << endl;
        } catch (const exception& e) {
            cout << "Xato: " << e.what() << endl;
        }
    }
    return 0;
}
```

Fayllar: `toza.txt` to‘g‘ri, faqat ichida bitta bo‘sh qator bor; `buzuq.txt` yuqorida ko‘rsatilgan; `buzuq2.txt` ning ikkinchi qatori `Vali 72` (`;` o‘rniga bo‘shliq); `yoq.txt` mavjud emas.

Natija:

```text
toza.txt: 3 ta yozuv yuklandi
Xato: buzuq.txt, 3-qator: "yetmish" son emas
Xato: buzuq2.txt, 2-qator: ';' topilmadi
Xato: Faylni ochib bo'lmadi: yoq.txt
```

**Tahlil:**

- `yukla` funksiyasi foydalanuvchiga hech narsa demaydi: u faqat faylni o‘qiydi va muammo topsa, istisno otadi. Xatoni qanday ko‘rsatish — `main` ning ishi.
- Qatorlar `getline` bilan butunlay o‘qilib, keyin qismlarga ajratildi. Bu usul `>>` va `getline(f, s, ';')` ga nisbatan ishonchliroq: bir qatordagi xato keyingi qatorlarga “siljib” o‘tmaydi va qator raqamini aniq sanash mumkin.
- Bo‘sh qator xato deb hisoblanmadi va o‘tkazib yuborildi. Bu — format haqidagi qaror: boshqa dasturda bo‘sh qator xato deb hisoblanishi mumkin.
- Ikki xil xato uchun ikki xil standart istisno ishlatildi: fayl ochilmasa — `runtime_error` (tashqi muhit muammosi), format buzilgan bo‘lsa — `invalid_argument` (ma’lumot noto‘g‘ri). 13-mavzuning 4-bobidagi tasnifga mos.
- `xato` yordamchi funksiyasi istisno obyektini yasaydi va qaytaradi, `throw` esa chaqiruvchi joyda yoziladi. Shu tarzda bir xil formatdagi xabar ko‘p joyda takrorlanmaydi.

**Muhim:** faylni yuklashda xato topilsa, qisman yuklangan ma’lumot bilan nima qilish kerakligini oldindan hal qiling. 2-misolda xato topilishi bilan butun yuklash to‘xtatiladi, lekin `ismlar` va `ballar` da xatodan oldingi yozuvlar qolib ketadi. 7-bobdagi loyihada bu muammo vaqtinchalik vektorlar yordamida hal qilinadi.

### 5.3. Oqimning istisno rejimi: `exceptions()`

13-mavzuning 6.4-bo‘limida oqimni xato holatida istisno otadigan qilib sozlash mumkinligi aytilgan edi. Buning uchun `exceptions()` metodiga qaysi bayroqlar istisnoga sabab bo‘lishi beriladi. Otiladigan istisno turi — `ios_base::failure`, u `std::exception` avlodi.

**3-misol.** **`exceptions()`** **va uning tuzog‘i**

```cpp
#include <fstream>
#include <iostream>
using namespace std;

int main() {
    ifstream f;
    f.exceptions(ios::failbit | ios::badbit);   // xato holatida istisno otilsin
    try {
        f.open("yoq.txt");
        cout << "Ochildi" << endl;
    } catch (const ios_base::failure& e) {
        cout << "ios_base::failure: " << e.what() << endl;
    }

    ifstream g("ballar.txt");
    g.exceptions(ios::failbit | ios::badbit);
    int x, s = 0;
    try {
        while (g >> x) s += x;                  // fayl oxirida ham failbit o'rnatiladi!
    } catch (const ios_base::failure& e) {
        cout << "Fayl oxirida istisno: s = " << s << endl;
    }
    return 0;
}
```

Natija:

```text
ios_base::failure: basic_ios::clear: iostream error
Fayl oxirida istisno: s = 251
```

**Tahlil:** birinchi qism kutilgandek ishladi: fayl ochilmadi va `ios_base::failure` otildi. Lekin uning `what()` xabari foydalanuvchiga hech narsa demaydi: qaysi fayl, nima uchun — noma’lum. Ikkinchi qismda esa istisno to‘g‘ri faylda otildi: barcha sonlar muvaffaqiyatli o‘qilgandan keyin `while (g >> x)` sikli fayl oxiriga yetdi va `failbit` o‘rnatildi (4.1-bo‘lim). Oddiy holatda bu siklni to‘xtatishning normal usuli edi, `exceptions(ios::failbit)` bilan esa u istisnoga aylandi.

Shuning uchun amalda `exceptions()` kam ishlatiladi, ishlatilganda ham odatda faqat `ios::badbit` bilan. Bu kursda oqim holatini `if (!f)` bilan tekshirib, istisnoni o‘zimiz tushunarli xabar bilan otish usulini qo‘llaymiz (2-misol).

### 5.4. Fayl xatolarini qayerda ushlash kerak?

13-mavzudagi qoida fayllarga ham to‘liq tegishli: istisnoni u bilan haqiqatan biror narsa qila oladigan joyda ushlash kerak. Fayl xatolari uchun odatiy qarorlar:

| Vaziyat                                           | Odatiy qaror                                                      |
| ------------------------------------------------- | ----------------------------------------------------------------- |
| Sozlamalar fayli topilmadi                        | sukut bo‘yicha qiymatlar bilan davom etish                        |
| Ma’lumotlar fayli birinchi ishga tushirishda yo‘q | bo‘sh ma’lumotlar bilan boshlash                                  |
| Ma’lumotlar fayli buzilgan                        | xabar berib, dasturni to‘xtatish; faylni **ustidan yozmaslik**    |
| Foydalanuvchi kiritgan fayl nomi topilmadi        | xabar berib, boshqa nom so‘rash                                   |
| Faylga saqlab bo‘lmadi                            | foydalanuvchini ogohlantirish; xotiradagi ma’lumotni yo‘qotmaslik |

Ayniqsa uchinchi qatorga e’tibor bering. Agar dastur buzilgan faylni o‘qiy olmasa va “bo‘sh ma’lumot bilan” davom etsa, keyingi saqlashda u eski faylni bo‘sh yoki deyarli bo‘sh ma’lumot bilan almashtiradi. Bitta noto‘g‘ri belgi tufayli faylning tiklasa bo‘ladigan barcha ma’lumoti yo‘qoladi. 7-bobdagi loyihada bu holat alohida qayta ishlanadi.

**Diqqat: keng tarqalgan xatolar**

- Barcha fayl xatolariga bir xil “Xato!” xabarini chiqarish. Foydalanuvchi muammoni topa olmaydi.
- Xato xabarida qator raqamini ko‘rsatmaslik. Ming qatorli faylda xatoni qidirish juda qiyin bo‘ladi.
- Fayldan o‘qilgan `stoi` natijasini `try` siz ishlatish. Buzilgan bitta qator butun dasturni to‘xtatadi.
- `exceptions(ios::failbit)` ni yoqib, `while (f >> x)` sikli bilan o‘qish. Fayl oxiri istisnoga aylanadi.
- Buzilgan faylni o‘qiy olmay, dasturni bo‘sh ma’lumot bilan davom ettirish va keyin uning ustidan yozish.
- `errno` ni oqim ochilgandan keyin bir necha amal o‘tib o‘qish. U boshqa tizim chaqiruvining natijasi bo‘lib qolgan bo‘lishi mumkin.

### Bob bo‘yicha xulosa

Fayl bilan ishlashda ikki guruh xato uchraydi: fayl ochilmaydi yoki uning formati buzilgan. Ochilmaslik sababini operatsion tizim `errno` orqali bildiradi va uni `strerror` bilan matnga aylantirish mumkin. Buzilgan formatni aniqlash uchun fayl qatorma-qator o‘qiladi, har bir qator alohida tekshiriladi va xato topilsa, fayl nomi, qator raqami va muammo tavsifi yozilgan istisno otiladi. Oqimning `exceptions()` rejimi tushunarsiz xabar beradi va fayl oxirini ham xato deb hisoblaydi, shuning uchun u kam qo‘llanadi. Fayl xatolari ma’lumotni yo‘qotmaydigan joyda va usulda qayta ishlanishi kerak: ayniqsa, buzilgan faylning ustidan yozib yubormaslik muhim.

### Nazorat savollari

1. `errno` va `strerror` nima uchun kerak? Nega `errno` ni darhol o‘qish kerak?
2. Operatsion tizim darajasida xato qanday bildiriladi? C++ istisnolari bilan qanday farq qiladi?
3. 2-misoldagi xabarlarda qanday ma’lumotlar bor va nega ularning har biri kerak?
4. Nega 2-misolda fayl ochilmasligi uchun `runtime_error`, buzilgan format uchun `invalid_argument` tanlandi?
5. `exceptions(ios::failbit)` yoqilganda `while (f >> x)` sikli bilan nima bo‘ladi?
6. Nega buzilgan ma’lumotlar faylini o‘qiy olmagan dastur bo‘sh ma’lumot bilan davom etmasligi kerak?

### Amaliy topshiriqlar

**1-topshiriq.** Foydalanuvchidan fayl nomini so‘rab, faylni ochadigan dastur yozing. Fayl ochilmasa, `strerror(errno)` bilan sababini ko‘rsatib, nomni qaytadan so‘rang. Bo‘sh nom kiritilsa, dastur tugasin.

**2-topshiriq.** 2-misoldagi `yukla` funksiyasiga qo‘shimcha tekshiruvlar qo‘shing: ball 0..100 oralig‘ida bo‘lsin, ism bo‘sh bo‘lmasin, bir xil ism ikki marta uchramasin. Har bir xato uchun alohida xabar bering.

**3-topshiriq.** 2-misolni shunday o‘zgartiringki, buzilgan qatorlar to‘xtatmasin, balki o‘tkazib yuborilsin va oxirida “3-qator o‘tkazib yuborildi: ...” ko‘rinishidagi ro‘yxat chiqarilsin. Qaysi holatlarda bu yondashuv xavfli?

**4-topshiriq.** 3-misolda `exceptions` ga faqat `ios::badbit` ni bering. Natija qanday o‘zgaradi? Nega?

**5-topshiriq.** 4-bobdagi 4-misolni 2-misol uslubida qayta yozing: uch maydonli qatorlarni tekshirib yuklaydigan `yukla` funksiyasi va xatolarni ushlaydigan `main`.

**6-topshiriq.** `sozlamalar.txt` faylidan `kalit=qiymat` ko‘rinishidagi qatorlarni (masalan, `til=uz`, `shrift=14`) o‘qiydigan dastur yozing. Fayl yo‘q bo‘lsa, sukut bo‘yicha qiymatlar ishlatilsin; noma’lum kalit uchun ogohlantirish chiqsin, lekin dastur to‘xtamasin.

## 6-bob. Matn va binar fayllar

### Bobning maqsadi

1-bobda fayl — shunchaki baytlar ketma-ketligi ekanini aytgan edik. Ushbu bobda bir xil ma’lumotni faylga ikki xil usulda — matn ko‘rinishida va xotiradagi baytlar ko‘rinishida yozish mumkinligi ko‘rsatiladi. Har ikki usulda faylga aynan qanday baytlar tushishi baytma-bayt tekshiriladi, binar fayllar bilan ishlovchi `write` va `read` metodlari, faylda joylashuvni boshqaruvchi `seekg`, `tellg` va `seekp` metodlari o‘rganiladi va binar saqlashning xavfli tomonlari ko‘rib chiqiladi.

Bob yakunida talaba matn va binar fayllarning farqini baytlar darajasida tushuntira olishi, sonni va vektorni binar faylga yoza va o‘qiy olishi, fayl hajmini aniqlay olishi, `seekg` va `seekp` yordamida faylning kerakli joyiga o‘tib o‘qiy va yoza olishi, nega `string` yoki ko‘rsatkich saqlovchi ma’lumotni baytma-bayt yozib bo‘lmasligini tushuntira olishi hamda qaysi holatda qaysi formatni tanlashni asoslay olishi kerak.

### 6.1. Matn fayli nima?

**Matn fayli** — barcha baytlari belgilarni ifodalaydigan fayl. Unga son yozilganda `<<` operatori sonni avval o‘nlik raqamlar ketma-ketligiga aylantiradi va shu raqamlarning belgi kodlarini yozadi. 12345 soni faylda besh bayt egallaydi: `'1'`, `'2'`, `'3'`, `'4'`, `'5'`. O‘qishda `>>` teskari ishni bajaradi: raqamlarni o‘qib, ulardan sonni hisoblaydi.

Matn faylining afzalliklari: uni har qanday matn muharririda o‘qish va tahrirlash mumkin, u har qanday kompyuterda bir xil ma’noga ega va bitta bayt buzilsa ham, qolgan qismini tushunish mumkin.

**Eslatma:** qator oxiri turli operatsion tizimlarda turlicha belgilanadi: Linux va macOS da bitta bayt `\n` (kodi 0x0a), Windows da esa ikki bayt `\r\n` (0x0d 0x0a). Windows da matn rejimidagi oqim yozishda har bir `\n` ni `\r\n` ga, o‘qishda `\r\n` ni `\n` ga avtomatik aylantiradi. Linux da bunday aylantirish yo‘q, shuning uchun Windows da yaratilgan fayl Linux da o‘qilsa, har bir qator oxirida `\r` qoladi (4-bob, “Diqqat” bo‘limi). `ios::binary` rejimi har qanday tizimda bunday aylantirishni o‘chiradi.

### 6.2. Bir qiymat — ikki ko‘rinish

**Binar fayl** — ma’lumot xotirada qanday baytlar bilan saqlangan bo‘lsa, faylga ham aynan shunday yoziladigan fayl. Buning uchun oqimning ikki metodi ishlatiladi:

- `f.write(manzil, n)` — xotiradagi `manzil` dan boshlab `n` baytni hech qanday o‘zgartirishsiz faylga yozadi;
- `f.read(manzil, n)` — fayldan `n` bayt o‘qib, ularni xotiraga `manzil` dan boshlab joylashtiradi.

Ikkala metod `char*` turidagi manzil kutadi, chunki C++ da `char` — bitta bayt. Boshqa turdagi o‘zgaruvchining manzilini “baytlar massivi” sifatida berish uchun `reinterpret_cast<const char*>(&x)` yoziladi. Bu ifoda xotiradagi hech narsani o‘zgartirmaydi: u kompilyatorga “bu manzildagi narsaga baytlar sifatida qara” deb aytadi (10-mavzu, ko‘rsatkichlar).

**1-misol. Son matn va binar ko‘rinishda**

```cpp
#include <fstream>
#include <iomanip>      // hex, setw, setfill
#include <iostream>
#include <string>
using namespace std;

// Faylning barcha baytlarini o'n oltilik ko'rinishda chiqaradi
void baytlar(const string& nom) {
    ifstream f(nom, ios::binary);
    char c;
    int n = 0;
    cout << nom << ": ";
    while (f.get(c)) {
        cout << hex << setw(2) << setfill('0') << (int)(unsigned char)c << ' ';
        n++;
    }
    cout << dec << "  (" << n << " bayt)" << endl;
}

int main() {
    int a = 12345;
    double d = 3.14;

    ofstream t("son.txt");                       // matn fayli
    t << a << '\n' << d << '\n';
    t.close();

    ofstream b("son.bin", ios::binary);          // binar fayl
    b.write(reinterpret_cast<const char*>(&a), sizeof(a));
    b.write(reinterpret_cast<const char*>(&d), sizeof(d));
    b.close();

    baytlar("son.txt");
    baytlar("son.bin");

    ifstream k("son.bin", ios::binary);          // binar fayldan qayta o'qish
    int a2;
    double d2;
    k.read(reinterpret_cast<char*>(&a2), sizeof(a2));
    k.read(reinterpret_cast<char*>(&d2), sizeof(d2));
    cout << "O'qildi: a2 = " << a2 << ", d2 = " << d2 << endl;
    return 0;
}
```

Natija:

```text
son.txt: 31 32 33 34 35 0a 33 2e 31 34 0a   (11 bayt)
son.bin: 39 30 00 00 1f 85 eb 51 b8 1e 09 40   (12 bayt)
O'qildi: a2 = 12345, d2 = 3.14
```

**Tahlil:** `baytlar` funksiyasi faylni `get` bilan baytma-bayt o‘qib, har bir baytni o‘n oltilik sanoq tizimida chiqaradi.

`son.txt` da `31 32 33 34 35` — bu “12345” belgilarining ASCII kodlari (raqam `'0'` ning kodi 0x30, `'1'` niki 0x31 va hokazo), `0a` — yangi qator, `33 2e 31 34` — “3.14” belgilari. Jami 11 bayt.

`son.bin` da birinchi 4 bayt `39 30 00 00` — xotiradagi `int a` ning o‘zi. 12345 o‘n oltilikda `0x00003039`, lekin baytlar teskari tartibda yozilgan: eng kichik bayt (`39`) birinchi. Keyingi 8 bayt — `double d` ning IEEE 754 standartidagi ko‘rinishi. Jami 4 + 8 = 12 bayt, bu `sizeof(int) + sizeof(double)` ga teng. Binar fayldan `read` bilan o‘qilgan qiymatlar asl qiymatlarga aynan teng.

**Apparat darajasida:** baytlarning “teskari” tartibi — **bayt tartibi** (endianness). x86-64 va ko‘pchilik ARM protsessorlari **little-endian**: ko‘p baytli sonning eng kichik bayti eng kichik manzilda saqlanadi. Ba’zi boshqa arxitekturalar va tarmoq protokollari **big-endian** — teskari tartibni ishlatadi. Binar fayl xotiradagi baytlarning nusxasi bo‘lgani uchun u kompyuter arxitekturasiga bog‘liq bo‘ladi: little-endian kompyuterda yozilgan `39 30 00 00` big-endian kompyuterda `0x39300000` = 959 447 040 deb o‘qiladi. Matn faylida bunday muammo yo‘q: “12345” belgilari har qanday kompyuterda 12345.

Matn va binar formatlarni taqqoslaymiz:

| Belgi                    | Matn fayli                                             | Binar fayl                                    |
| ------------------------ | ------------------------------------------------------ | --------------------------------------------- |
| Sonning hajmi            | raqamlar soniga bog‘liq (1 dan 20 baytgacha)           | doim `sizeof`: `int` 4, `double` 8 bayt       |
| Yozish va o‘qish tezligi | sekinroq: son ↔ matn aylantirish kerak                 | tez: baytlar to‘g‘ridan-to‘g‘ri nusxalanadi   |
| `double` aniqligi        | chiqarilgan raqamlar soniga bog‘liq, yo‘qolishi mumkin | aniq saqlanadi                                |
| Inson o‘qiy oladimi      | ha, istalgan muharrirda                                | yo‘q, maxsus dastur kerak                     |
| Boshqa kompyuterda       | bir xil ma’noga ega                                    | bayt tartibi va tur o‘lchamiga bog‘liq        |
| Bitta bayt buzilsa       | odatda bitta qiymat buziladi                           | keyingi barcha ma’lumot siljib ketishi mumkin |

### 6.3. Vektorni binar faylga saqlash va fayl hajmi

Vektor elementlari xotirada ketma-ket joylashadi (12-mavzu, 1-bob). `v.data()` birinchi elementning manzilini beradi, shuning uchun butun vektorni bitta `write` bilan yozish mumkin. O‘qishda esa elementlar soni oldindan ma’lum bo‘lishi kerak: uni faylning boshida alohida saqlaymiz.

**2-misol. 1000 ta ballni binar saqlash va yuklash**

```cpp
#include <fstream>
#include <iostream>
#include <stdexcept>
#include <vector>
using namespace std;

void saqla(const string& nom, const vector<int>& v) {
    ofstream f(nom, ios::binary);
    if (!f) throw runtime_error("Ochib bo'lmadi: " + nom);
    size_t n = v.size();
    f.write(reinterpret_cast<const char*>(&n), sizeof(n));               // avval soni
    f.write(reinterpret_cast<const char*>(v.data()), n * sizeof(int));  // keyin elementlar
    if (!f) throw runtime_error("Yozishda xato: " + nom);
}

vector<int> yukla(const string& nom) {
    ifstream f(nom, ios::binary);
    if (!f) throw runtime_error("Ochib bo'lmadi: " + nom);
    size_t n;
    f.read(reinterpret_cast<char*>(&n), sizeof(n));
    if (!f) throw runtime_error("Fayl juda qisqa: " + nom);
    vector<int> v(n);
    f.read(reinterpret_cast<char*>(v.data()), n * sizeof(int));
    if (!f) throw runtime_error("Fayl buzilgan: " + nom);
    return v;
}

int main() {
    vector<int> ballar;
    for (int i = 0; i < 1000; i++) ballar.push_back(50 + i % 51);
    saqla("ballar.bin", ballar);

    ifstream f("ballar.bin", ios::binary);
    f.seekg(0, ios::end);                         // fayl oxiriga o'tamiz
    cout << "Fayl hajmi: " << f.tellg() << " bayt" << endl;

    vector<int> v = yukla("ballar.bin");
    cout << "Yuklandi: " << v.size() << " ta, v[0] = " << v[0]
         << ", v[999] = " << v[999] << endl;
    cout << "Teng: " << (v == ballar ? "ha" : "yo'q") << endl;
    return 0;
}
```

Natija:

```text
Fayl hajmi: 4008 bayt
Yuklandi: 1000 ta, v[0] = 50, v[999] = 80
Teng: ha
```

**Tahlil:** fayl formati: avval 8 baytlik `size_t` (elementlar soni), keyin `n * 4` bayt (elementlarning o‘zi). 8 + 1000 × 4 = 4008 bayt — fayl hajmi aynan shunga teng. Fayl hajmini aniqlash uchun `seekg(0, ios::end)` o‘qish joyini fayl oxiriga ko‘chirdi, `tellg()` esa joriy o‘rinni — ya’ni fayl boshidan necha bayt o‘tganini qaytardi. Bu metodlar 6.4-bo‘limda batafsil ko‘riladi.

`yukla` funksiyasi har bir `read` dan keyin oqim holatini tekshiradi. Fayl kutilgandan qisqa bo‘lsa, `read` so‘ralgan baytlarning hammasini o‘qiy olmaydi va oqim xato holatiga o‘tadi. Bu tekshiruvsiz yarim to‘ldirilgan vektor qaytarilgan bo‘lardi.

**Diqqat:** binar faylning birinchi 8 bayti buzilgan bo‘lsa (masalan, boshqa formatdagi fayl o‘qilsa), `n` ulkan son bo‘lib chiqishi va `vector<int> v(n)` `bad_alloc` yoki `length_error` otishi mumkin (13-mavzu, 5.3-bo‘lim). Ishonchli dasturda o‘qilgan `n` ni fayl hajmi bilan solishtirib tekshirish kerak (6-topshiriq).

### 6.4. Faylda joylashuv: `seekg`, `tellg`, `seekp`

Har bir fayl oqimi faylda **joriy o‘rin**ni — keyingi o‘qish yoki yozish fayl boshidan nechanchi baytdan boshlanishini — eslab turadi. Shu paytgacha bu o‘rin faqat oldinga, ketma-ket siljidi. Uni qo‘lda boshqarish uchun to‘rtta metod bor:

| Metod                 | Vazifasi                                                                             |
| --------------------- | ------------------------------------------------------------------------------------ |
| `tellg()`             | o‘qish o‘rnini qaytaradi (`g` — get)                                                 |
| `seekg(p)`            | o‘qish o‘rnini fayl boshidan `p`-baytga ko‘chiradi                                   |
| `seekg(d, ios::end)`  | fayl oxiridan `d` bayt siljiydi (`ios::beg` — boshidan, `ios::cur` — joriy o‘rindan) |
| `tellp()`, `seekp(p)` | xuddi shunday, lekin yozish o‘rni uchun (`p` — put)                                  |

O‘rin baytlarda o‘lchanadi va 0 dan boshlanadi. Fayl hajmini aniqlashning eng sodda usuli 2-misolda ko‘rildi: `seekg(0, ios::end)` fayl oxiriga o‘tadi, `tellg()` esa shu o‘rinni, ya’ni fayldagi baytlar sonini qaytaradi.

Joriy o‘rinni boshqarishning asosiy foydasi — **to‘g‘ridan-to‘g‘ri murojaat** (random access): faylni boshidan o‘qib chiqmasdan, kerakli joyiga darhol o‘tish. Bu binar faylda ayniqsa oson, chunki har bir element bir xil — 4 bayt — joy egallaydi va `k`-elementning o‘rnini hisoblab topish mumkin: sarlavha (8 bayt) + `k * 4`.

**3-misol. Binar fayldagi** **`k`****-elementni o‘qish va o‘zgartirish**

```cpp
#include <fstream>
#include <iostream>
#include <stdexcept>
#include <vector>
using namespace std;

// Fayl formati (6.3-bo'lim): 8 bayt soni, keyin int elementlar
const long long SARLAVHA = sizeof(size_t);

int oqi(fstream& f, long long k) {
    f.seekg(SARLAVHA + k * sizeof(int));            // k-elementga o'tamiz
    int x;
    f.read(reinterpret_cast<char*>(&x), sizeof(x));
    if (!f) throw out_of_range("Bunday element yo'q: " + to_string(k));
    return x;
}

void yoz(fstream& f, long long k, int x) {
    f.seekp(SARLAVHA + k * sizeof(int));            // yozish joyini ko'chiramiz
    f.write(reinterpret_cast<const char*>(&x), sizeof(x));
    if (!f) throw runtime_error("Yozib bo'lmadi");
}

int main() {
    {   // 1000 ta elementli fayl tayyorlaymiz
        vector<int> v;
        for (int i = 0; i < 1000; i++) v.push_back(50 + i % 51);
        ofstream f("ballar.bin", ios::binary);
        size_t n = v.size();
        f.write(reinterpret_cast<const char*>(&n), sizeof(n));
        f.write(reinterpret_cast<const char*>(v.data()), n * sizeof(int));
    }

    fstream f("ballar.bin", ios::in | ios::out | ios::binary);
    if (!f) { cerr << "Ochilmadi" << endl; return 1; }

    f.seekg(0, ios::end);
    cout << "Fayl hajmi: " << f.tellg() << " bayt" << endl;

    cout << "500-element: " << oqi(f, 500) << endl;
    cout << "tellg() = " << f.tellg() << endl;       // 8 + 501 * 4

    yoz(f, 500, 100);                                // faqat 4 bayt o'zgaradi
    cout << "O'zgartirildi, 500-element: " << oqi(f, 500) << endl;

    try {
        oqi(f, 5000);
    } catch (const out_of_range& e) {
        cout << "Xato: " << e.what() << endl;
    }
    return 0;
}
```

Natija:

```text
Fayl hajmi: 4008 bayt
500-element: 91
tellg() = 2012
O'zgartirildi, 500-element: 100
Xato: Bunday element yo'q: 5000
```

**Tahlil:** fayl 2-misoldagi formatda yaratildi. `fstream` `ios::in | ios::out` rejimida ochildi, shuning uchun bitta oqim bilan ham o‘qish, ham yozish mumkin (3.3-bo‘lim). `oqi(f, 500)` o‘qish o‘rnini 8 + 500 × 4 = 2008-baytga ko‘chirdi va faqat shu 4 baytni o‘qidi: 50 + 500 % 51 = 91. O‘qishdan keyin `tellg()` 2012 ni ko‘rsatdi — o‘rin o‘qilgan baytlar soniga siljidi.

`yoz(f, 500, 100)` yozish o‘rnini xuddi shu joyga ko‘chirib, 4 baytni almashtirdi. Faylning qolgan 4004 bayti tegilmadi. Matn faylida bunday qilib bo‘lmaydi: 91 ni 100 ga almashtirish qatorni bitta belgiga uzaytiradi va undan keyingi barcha baytlarni siljitishni talab qiladi.

5000-element fayl chegarasidan tashqarida. `seekg` buni xato deb hisoblamaydi, lekin `read` birorta bayt o‘qiy olmaydi va oqim xato holatiga o‘tadi. `oqi` buni tekshirib, `out_of_range` otdi (13-mavzu).

**Apparat darajasida:** joriy o‘rin operatsion tizim yadrosida, ochiq fayl yozuvida saqlanadi. `seekg` va `seekp` uni `lseek` tizim chaqiruvi bilan o‘zgartiradi — diskka hech qanday murojaat bo‘lmaydi, yadrodagi bitta son almashtiriladi xolos. 3-misolni `strace` bilan kuzatsak:

```text
lseek(3, 0, SEEK_END)     = 4008
lseek(3, 2008, SEEK_SET)  = 2008
read(3, "[\0\0\0\\\0\0\0]\0\0\0...", 8191) = 2000
...
lseek(3, 2008, SEEK_SET)  = 2008
read(3, "d\0\0\0\\\0\0\0]\0\0\0...", 8191) = 2000
lseek(3, 20008, SEEK_SET) = 20008
read(3, "", 8191)         = 0
```

Birinchi qator fayl hajmini aniqladi. Keyin o‘rin 2008 ga ko‘chirildi va `read` aynan shu joydan boshladi: `[` belgisining kodi 0x5b = 91. Oqim 4 bayt so‘ragan bo‘lsa ham, kutubxona buferni to‘ldirish uchun fayl oxirigacha qolgan 2000 baytni o‘qidi (2-bob). Yozishdan keyingi o‘qishda birinchi bayt `d` (0x64 = 100) — yangi qiymat haqiqatan faylga tushgan. Oxirida 20008-baytdan o‘qish 0 bayt qaytardi: fayl oxiridan keyin ma’lumot yo‘q.

Matn faylida to‘g‘ridan-to‘g‘ri murojaat qiyinroq: qatorlar uzunligi turlicha, shuning uchun `k`-qatorning o‘rnini hisoblab bo‘lmaydi. Uni faqat oldindan eslab qo‘yish mumkin.

**4-misol. Matn faylidagi qatorlar o‘rnini eslab qolish**

```cpp
#include <fstream>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ifstream f("talabalar.txt");
    if (!f) { cerr << "talabalar.txt ochilmadi" << endl; return 1; }

    // 1) Bir marta o'qib, har bir qator boshlanadigan o'rinni yozib olamiz
    vector<streampos> boshi;
    string qator;
    while (true) {
        streampos p = f.tellg();                     // qator boshlanadigan bayt
        if (!getline(f, qator)) break;
        boshi.push_back(p);
        cout << boshi.size() << "-qator " << p << "-baytdan: " << qator << endl;
    }

    // 2) Endi istalgan qatorga to'g'ridan-to'g'ri o'tamiz
    f.clear();                                       // eof holatini tozalaymiz!
    f.seekg(boshi[2]);
    getline(f, qator);
    cout << "3-qatorga qaytildi: " << qator << endl;
    return 0;
}
```

Natija:

```text
1-qator 0-baytdan: Aliyev Ali;85;Toshkent
2-qator 23-baytdan: Karimova Gulnora;94;Samarqand
3-qator 53-baytdan: Rustamov Bobur;72;Buxoro
3-qatorga qaytildi: Rustamov Bobur;72;Buxoro
```

**Tahlil:** har bir `getline` dan oldin `tellg()` qator boshlanadigan o‘rinni berdi. “Aliyev Ali;85;Toshkent” 22 belgi va `\n` — jami 23 bayt, shuning uchun ikkinchi qator 23-baytdan boshlanadi; 23 + 29 + 1 = 53. Bunday o‘rinlar ro‘yxati **indeks** deyiladi: u bir marta tuziladi, keyin istalgan qatorga darhol o‘tish mumkin. Ma’lumotlar bazalari katta fayllarda aynan shu g‘oyadan foydalanadi.

**Diqqat:** o‘qish sikli fayl oxiriga yetganda oqimda `eofbit` va `failbit` o‘rnatiladi (4.1-bo‘lim). Xato holatidagi oqim hech qanday amalni bajarmaydi, `seekg` ni ham. Shuning uchun fayl oxiridan keyin orqaga qaytishdan oldin `f.clear()` chaqirish shart. 4-misoldan `f.clear()` qatorini olib tashlasangiz, oxirgi `getline` hech narsa o‘qimaydi.

**Eslatma:** `seekg` ga faqat `tellg()` qaytargan qiymatni yoki binar faylda hisoblab topilgan o‘rinni bering. Windows da matn rejimida `\r\n` aylantirilgani uchun belgilar soni bilan baytlar soni mos kelmasligi mumkin (6.1-bo‘lim).

### 6.5. Nimani baytma-bayt yozib bo‘lmaydi?

`int`, `double`, `char` va ularning massivlari o‘z qiymatini to‘liq o‘zida saqlaydi. `string` va `vector` esa boshqacha: ular ma’lumotning o‘zini uyumda saqlaydi, o‘zida esa faqat **ko‘rsatkich** va o‘lchamni ushlaydi (11 va 12-mavzular).

**5-misol.** **`string`** **obyektini baytma-bayt yozish**

```cpp
#include <fstream>
#include <iomanip>
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "Toshkent axborot texnologiyalari universiteti";
    cout << "sizeof(string) = " << sizeof(s) << ", s.size() = " << s.size() << endl;

    // XATO: string obyektining o'zini baytma-bayt yozish
    ofstream f("satr.bin", ios::binary);
    f.write(reinterpret_cast<const char*>(&s), sizeof(s));
    f.close();

    ifstream k("satr.bin", ios::binary);
    unsigned char b[sizeof(string)];
    k.read(reinterpret_cast<char*>(b), sizeof(b));
    cout << "Faylga yozilgan " << k.gcount() << " bayt:" << endl;
    for (size_t i = 0; i < sizeof(b); i++)
        cout << hex << setw(2) << setfill('0') << (int)b[i] << (i % 8 == 7 ? '\n' : ' ');
    cout << dec;
    cout << "s.data() manzili: " << (const void*)s.data() << endl;
    return 0;
}
```

Natija:

```text
sizeof(string) = 32, s.size() = 45
Faylga yozilgan 32 bayt:
b0 72 88 a6 ad 55 00 00
2d 00 00 00 00 00 00 00
2d 00 00 00 00 00 00 00
00 00 00 00 00 00 00 00
s.data() manzili: 0x55ada68872b0
```

**Tahlil:** 45 belgili satr o‘rniga faylga 32 bayt yozildi va ular orasida birorta harf yo‘q. Birinchi 8 bayt `b0 72 88 a6 ad 55 00 00` — little-endian tartibda yozilgan `0x55ada68872b0` manzili, ya’ni uyumdagi satr matniga ko‘rsatkich. Keyingi 8 bayt — satr uzunligi `0x2d` = 45, undan keyingisi — sig‘imi (bu GCC kutubxonasidagi `string` tuzilishi). Faylga matn emas, **matn qayerda turganining manzili** yozildi.

Bu faylni boshqa ishga tushirishda o‘qib, `string` o‘zgaruvchiga joylashtirsak, ko‘rsatkich endi mavjud bo‘lmagan xotirani ko‘rsatadi: dastur yo axlat qiymat chiqaradi, yo segmentatsiya xatosi bilan to‘xtaydi. Har ishga tushirishda manzil boshqacha bo‘ladi: operatsion tizim xavfsizlik uchun uyumni har safar boshqa joyga joylashtiradi.

**Muhim:** faqat o‘z ichida ko‘rsatkich saqlamaydigan turlarni baytma-bayt yozish mumkin. `string` ni binar faylga yozishning to‘g‘ri usuli — avval uzunligini, keyin belgilarning o‘zini yozish: `size_t n = s.size(); f.write((const char*)&n, sizeof n); f.write(s.data(), n);`. `vector<string>` uchun buni har bir element uchun takrorlash kerak.

### 6.6. Qaysi formatni tanlash kerak?

Bu kurs doirasidagi dasturlar uchun tavsiya oddiy: **matn faylini tanlang**, agar binar formatga aniq sabab bo‘lmasa. Matn faylini ko‘zda tekshirish, qo‘lda tuzatish va boshqa dasturlarda ochish mumkin, xatoni topish oson. Binar format quyidagi hollarda o‘zini oqlaydi:

- ma’lumot hajmi juda katta va tezlik muhim (millionlab o‘lchov natijalari, rasmlar, audio);
- `double` qiymatlarni hech qanday yaxlitlashsiz saqlash kerak;
- fayl formati allaqachon binar deb belgilangan (PNG, MP3, ZIP va boshqalar).

**Diqqat: keng tarqalgan xatolar**

- Binar faylni `ios::binary` siz ochish. Linux da farq sezilmaydi, Windows da esa `0x0a` baytlari `0x0d 0x0a` ga aylanib, fayl buziladi.
- Binar faylni `<<` va `>>` bilan yozish va o‘qish. Ular baribir matn formatida ishlaydi.
- `write` ga `sizeof(v)` berish. Bu vektor obyektining o‘lchami (24 bayt), elementlarning emas. To‘g‘risi — `v.size() * sizeof(int)`.
- `string`, `vector` yoki ko‘rsatkich saqlovchi ma’lumotni baytma-bayt yozish. Faylga manzillar tushadi.
- Binar faylni boshqa arxitekturali kompyuterda yoki boshqa kompilyator bilan o‘qish va natija bir xil bo‘ladi deb kutish.
- `read` dan keyin oqim holatini tekshirmaslik. Fayl qisqa bo‘lsa, qolgan baytlar eski qiymatida qoladi.
- Fayl oxiriga yetgan oqimda `clear()` chaqirmasdan `seekg` qilish. Oqim xato holatida qoladi va hech narsa o‘qilmaydi.

### Bob bo‘yicha xulosa

Matn faylida barcha baytlar belgilarni bildiradi: son yozilganda uning o‘nlik raqamlari yoziladi va o‘qilganda qaytadan songa aylantiriladi. Binar faylda esa qiymat xotirada qanday bo‘lsa, shunday baytlar bilan yoziladi: `write` va `read` metodlari `reinterpret_cast<char*>` orqali berilgan manzildan baytlarni nusxalaydi. Binar fayl ixcham va tez, `double` ni aniq saqlaydi, lekin uni inson o‘qiy olmaydi va u bayt tartibi hamda turlar o‘lchamiga bog‘liq. Ichida ko‘rsatkich saqlovchi turlarni (`string`, `vector`) baytma-bayt yozib bo‘lmaydi: faylga ma’lumot o‘rniga manzil tushadi. `seekg`, `seekp` va `tellg` faylning joriy o‘rnini boshqaradi: bir xil o‘lchamli yozuvlardan iborat binar faylda `k`-yozuvga darhol o‘tish va uni joyida o‘zgartirish mumkin, matn faylida esa buning uchun qatorlar o‘rnini oldindan eslab qolish kerak. Kundalik masalalarda matn formati afzal, binar format esa hajm, tezlik yoki aniqlik muhim bo‘lgandagina tanlanadi.

### Nazorat savollari

1. 12345 soni matn faylida va binar faylda necha bayt egallaydi? Nega?
2. 1-misolda nega `son.bin` dagi 12345 `39 30 00 00` ko‘rinishida yozilgan?
3. `write` va `read` ga nima uchun `reinterpret_cast<char*>` kerak?
4. 2-misolda nega elementlar sonini faylning boshida saqlash kerak bo‘ldi?
5. 3-misolda 500-elementni o‘qish uchun o‘rin qanday hisoblandi? Nega matn faylida `k`-qatorning o‘rnini hisoblab bo‘lmaydi? 5-misolda faylga aynan nima yozildi? Nega bu faylni keyinroq o‘qib bo‘lmaydi?
6. Matn va binar formatlarning har biri qaysi holatlarda afzal?

### Amaliy topshiriqlar

**1-topshiriq.** 1-misolga `short`, `long long`, `char` va manfiy `int` (−1) qo‘shing. Har birining binar ko‘rinishini oldindan qog‘ozda hisoblab, natija bilan solishtiring.

**2-topshiriq.** Bir million tasodifiy `double` qiymatni matn va binar fayllarga yozing. Fayllar hajmini, yozish va o‘qish vaqtini o‘lchang. Matn faylidan o‘qilgan qiymatlar asl qiymatlarga tengmi? (`setprecision` bilan ham sinab ko‘ring.)

**3-topshiriq.** `void satr_yoz(ostream& f, const string& s)` va `string satr_oqi(istream& f)` funksiyalarini 6.5-bo‘limdagi “uzunlik + belgilar” usulida yozing. Ular yordamida `vector<string>` ni binar faylga saqlab, qayta yuklang.

**4-topshiriq.** 1-bobdagi 2-misol yaratgan `ballar.txt` faylini 1-misoldagi `baytlar` funksiyasi bilan chiqaring va har bir baytni izohlang.

**5-topshiriq.** Ikkita fayl nomini qabul qilib, ularni baytma-bayt solishtiradigan dastur yozing: fayllar bir xil bo‘lsa “Bir xil”, aks holda birinchi farq qilgan bayt o‘rnini chiqarsin. Fayllarni `ios::binary` rejimida oching.

**6-topshiriq.** 2-misoldagi `yukla` funksiyasini ishonchliroq qiling: avval fayl hajmini aniqlang, keyin o‘qilgan `n` fayl hajmiga mos kelishini (`8 + n * 4`) tekshiring va mos kelmasa, istisno oting. Faylning oxirgi baytini o‘chirib sinab ko‘ring.

**7-topshiriq.** 3-misoldagi `oqi` va `yoz` funksiyalaridan foydalanib, binar fayldagi barcha elementlarni faylning o‘zida, vektorga yuklamasdan teskari tartibga keltiring: 0-element bilan oxirgisini, 1-element bilan oxiridan ikkinchisini va hokazo almashtiring.

## 7-bob. Kompleks amaliy loyiha: “Bank hisobi” ma’lumotlarini saqlash va qayta yuklash

### Bobning maqsadi

13-mavzuning 8-bobidagi “Bank hisobi” dasturi barcha xatolarni to‘g‘ri qayta ishlardi, lekin uning bitta katta kamchiligi bor edi: dastur yopilishi bilan barcha hisoblar yo‘qolardi. Ushbu bobda dasturga fayl bilan ishlash qo‘shiladi: hisoblar har bir o‘zgarishdan keyin matn fayliga saqlanadi va dastur qayta ishga tushganda fayldan yuklanadi. Asosiy e’tibor ma’lumotni hech qanday holatda — buzilgan fayl, saqlash paytidagi xato, dasturchining xatosi — yo‘qotmaslikka qaratiladi.

Bob yakunida talaba ma’lumotlar uchun matn fayli formatini loyihalay olishi, fayl yo‘qligi va fayl buzilganligi holatlarini ajrata olishi, faylni “hammasi yoki hech narsa” tamoyili bilan xavfsiz yuklay va saqlay olishi, vaqtinchalik fayl va `rename` usulining ma’nosini tushuntira olishi hamda fayl bilan bog‘liq tipik xatolarni topib tuzata olishi kerak.

### 7.1. Loyiha masalasi va talablar

13-mavzudagi menyu va bank amallari o‘zgarmaydi: hisob ochish, pul qo‘yish, yechish, o‘tkazma va ro‘yxat. Yangi talablar:

- hisoblar `bank.txt` matn faylida saqlanadi;
- dastur ishga tushganda fayl mavjud bo‘lsa, barcha hisoblar undan yuklanadi; fayl yo‘q bo‘lsa, bo‘sh bank bilan boshlanadi;
- har bir muvaffaqiyatli o‘zgarishdan (1–4-bandlar) keyin ma’lumot darhol faylga saqlanadi: dastur qulasa yoki kompyuter o‘chsa ham, oxirgi bajarilgan amalgacha bo‘lgan holat saqlanib qoladi;
- fayl buzilgan bo‘lsa, dastur aniq xabar berib to‘xtaydi va faylga **tegmaydi**;
- saqlash paytida xato yuz bersa, eski fayl buzilmasligi kerak.

### 7.2. Fayl formatini loyihalash

Format sifatida 4-bobdagi ajratuvchili matn tanlanadi. Har bir hisob — alohida qator, maydonlari `;` bilan ajratilgan:

```text
Ali;350000
Vali;400000
```

Tanlovning sabablari:

- **matn, binar emas** — faylni ko‘zda tekshirish va kerak bo‘lsa qo‘lda tuzatish mumkin; `string` turidagi ismlarni binar saqlash qo‘shimcha ish talab qiladi (6.5-bo‘lim);
- **bir qator — bir hisob** — xato topilganda qator raqamini aniq ko‘rsatish mumkin;
- **`;`** **ajratuvchi** — ismlarda kamdan-kam uchraydi.

Ajratuvchi tanlangandan keyin formatning yangi cheklovi paydo bo‘ladi: **ismda** **`;`** **bo‘lishi mumkin emas**, aks holda yozilgan qatorni qaytadan to‘g‘ri bo‘lib bo‘lmaydi. Shuning uchun `hisob_och` funksiyasiga yangi tekshiruv qo‘shiladi. Bu tekshiruv bo‘lmasa nima bo‘lishini 7.7-bo‘limda ko‘ramiz.

### 7.3. Xavfsiz yuklash

`yukla` funksiyasi uch xil natija berishi mumkin:

| Holat         | Natija                                      | `main` nima qiladi                |
| ------------- | ------------------------------------------- | --------------------------------- |
| Fayl yo‘q     | `false` qaytaradi                           | bo‘sh bank bilan boshlaydi        |
| Fayl to‘g‘ri  | `true` qaytaradi, vektorlar to‘ldirilgan    | yuklangan hisoblar bilan ishlaydi |
| Fayl buzilgan | qator raqami bilan `invalid_argument` otadi | xabar beradi va to‘xtaydi         |

Fayl yo‘qligi xato emas: dastur birinchi marta ishga tushganda fayl bo‘lmasligi tabiiy. Shuning uchun bu holat istisno bilan emas, qaytarish qiymati bilan bildiriladi (13-mavzu, 6.4-bo‘lim: “kutilgan natija — istisno emas”).

**Eslatma:** `yukla` faylni ocha olmaganda `false` qaytaradi, lekin buning sababi faqat fayl yo‘qligi bo‘lmasligi mumkin: fayl bor, lekin uni o‘qishga ruxsat yo‘q bo‘lishi ham mumkin. Ikkinchi holatda bo‘sh bank bilan boshlab, keyin saqlash eski ma’lumotni yo‘qotadi. C++17 dagi `<filesystem>` kutubxonasi bu holatlarni ajratishga yordam beradi:

```cpp
#include <filesystem>
namespace fs = std::filesystem;

if (!fs::exists(nom)) return false;              // fayl yo'q: birinchi ishga tushirish
ifstream f(nom);
if (!f) throw runtime_error(nom + " bor, lekin ochib bo'lmadi");
```

`fs::exists` faylni ochmasdan, faqat uning mavjudligini operatsion tizimdan so‘raydi. Shu kutubxonada `fs::file_size` (fayl hajmi), `fs::remove` va `fs::rename` kabi funksiyalar ham bor. Ular keyingi kurslarda batafsil o‘rganiladi.

Funksiya yana ikki muhim qarorga asoslangan:

1. **Tekshiruvlar qayta ishlatiladi.** Fayldan o‘qilgan har bir qator `hisob_och` orqali qo‘shiladi. Natijada fayldagi ma’lumot foydalanuvchi kiritgan ma’lumot kabi tekshiriladi: bo‘sh ism, takroriy ism, manfiy balans, `;` li ism — barchasi aniqlanadi. Istisno ushlanib, xabariga fayl nomi va qator raqami qo‘shiladi va qayta otiladi.
2. **Hammasi yoki hech narsa.** Qatorlar avval vaqtinchalik `e` va `b` vektorlariga o‘qiladi. Faqat butun fayl muvaffaqiyatli o‘qilgandan keyin ular asl vektorlarga ko‘chiriladi. Xato bo‘lsa, asl vektorlar o‘zgarmaydi. Bu 13-mavzudagi “avval tekshir, keyin o‘zgartir” qoidasining fayllardagi ko‘rinishi.

### 7.4. Xavfsiz saqlash: vaqtinchalik fayl va `rename`

Saqlashning eng oddiy usuli — `ofstream f("bank.txt");` bilan faylni ochib, barcha hisoblarni yozish. Lekin 3-bobdan bilamizki, bu qator bajarilishi bilan eski fayl tozalanadi. Agar shundan keyin yozish tugamasdan dastur qulasa, disk to‘lsa yoki elektr o‘chsa, eski ma’lumot allaqachon o‘chgan, yangisi esa to‘liq yozilmagan bo‘ladi: barcha hisoblar yo‘qoladi.

Ishonchli usul uch qadamdan iborat:

1. Ma’lumotni **vaqtinchalik faylga** (`bank.txt.tmp`) yozish. Eski `bank.txt` bu vaqtda tegilmaydi.
2. Vaqtinchalik faylni yopib, yozish muvaffaqiyatli bo‘lganini tekshirish.
3. `rename("bank.txt.tmp", "bank.txt")` (`<cstdio>`) bilan vaqtinchalik faylni asl fayl o‘rniga qo‘yish.

Agar 1–2-qadamlarda xato bo‘lsa, eski fayl butun qoladi. 3-qadamni esa operatsion tizim **bo‘linmas** (atomar) amal sifatida bajaradi.

Valining hisobiga 5000 so‘m qo‘yilgandan keyin saqlashda bajarilgan tizim chaqiruvlari (`strace` natijasi):

```text
openat(AT_FDCWD, "bank.txt.tmp", O_WRONLY|O_CREAT|O_TRUNC, 0666) = 3
write(3, "Ali;350000\nVali;405000\n", 23) = 23
close(3)                                = 0
rename("bank.txt.tmp", "bank.txt")      = 0
```

**Apparat darajasida:** fayl tizimida fayl nomi va fayl ma’lumotlari alohida saqlanadi. Papka — bu “nom → fayl ma’lumotlari joylashgan joy” juftliklari jadvali. `rename` ma’lumot baytlarini ko‘chirmaydi: u papka jadvalidagi `bank.txt` yozuvini yangi faylni ko‘rsatadigan qilib o‘zgartiradi, eski fayl ma’lumotlari esa bo‘shatiladi. Linux da (POSIX standarti) bu almashtirish bo‘linmas: boshqa har qanday dastur `bank.txt` ni ochsa, yo eski faylni, yo yangisini to‘liq ko‘radi — oraliq holat yo‘q. Ma’lumotlar bazalari, matn muharrirlari va o‘yinlar saqlash fayllarini aynan shu usulda yozadi.

**Eslatma:** Windows da `rename` maqsad fayl mavjud bo‘lsa muvaffaqiyatsiz tugaydi va `saqla` istisno otadi. U yerda asl faylni avval `remove` bilan o‘chirish yoki `std::filesystem::rename` ishlatish kerak bo‘ladi. Elektr uzilishidan to‘liq himoyalanish uchun esa ma’lumotni sahifa keshidan diskka majburan yuborish ham kerak (2.3-bo‘lim); bu standart C++ oqimlari doirasidan tashqarida.

### 7.5. Loyihaning to‘liq kodi

13-mavzudagi koddan farqlar: `songa` funksiyasi `son_sora` dan ajratib olindi (fayldan o‘qilgan matnni ham songa aylantirish uchun), `hisob_och` ga `;` tekshiruvi qo‘shildi, `yukla` va `saqla` funksiyalari yozildi, `main` da yuklash va har bir o‘zgarishdan keyin saqlash qo‘shildi. Yangi qismlar izohlarda “YANGI” deb belgilangan.

```cpp
#include <algorithm>    // find
#include <cstdio>       // rename
#include <fstream>
#include <iomanip>
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>
using namespace std;

// ---------- Kiritish (13-mavzu, 8-bob) ----------
string satr_sora(const string& sorov) {
    cout << sorov;
    string s;
    if (!getline(cin, s))
        throw runtime_error("Kiritish tugadi");
    return s;
}

// Satrni butun songa aylantiradi; satr to'liq son bo'lmasa istisno otadi
long long songa(const string& s) {
    size_t pos;
    long long n;
    try {
        n = stoll(s, &pos);
    } catch (const exception&) {
        throw invalid_argument("\"" + s + "\" son emas");
    }
    if (pos != s.size())
        throw invalid_argument("\"" + s + "\" son emas");
    return n;
}

long long son_sora(const string& sorov) {
    return songa(satr_sora(sorov));
}

// ---------- Bank amallari (13-mavzu, 8-bob) ----------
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
    if (ism.find(';') != string::npos)                       // YANGI: fayl formati uchun
        throw invalid_argument("Ismda ';' belgisi bo'lmasligi kerak");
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
    int a = hisob_top(egalar, kimdan);
    int b = hisob_top(egalar, kimga);
    if (a == b)
        throw invalid_argument("O'z hisobiga o'tkazib bo'lmaydi");
    pul_yech(balans, a, summa);
    balans[b] += summa;
}

void royxat(const vector<string>& egalar, const vector<long long>& balans) {
    if (egalar.empty()) { cout << "Hisoblar yo'q" << endl; return; }
    for (size_t i = 0; i < egalar.size(); i++)
        cout << setw(3) << i + 1 << ". " << left << setw(10) << egalar[i]
             << right << setw(12) << balans[i] << " so'm" << endl;
}

// ---------- Fayl bilan ishlash (YANGI) ----------
// Fayl formati: har qatorda "ism;balans"
// Fayl yo'q bo'lsa false qaytaradi; fayl buzilgan bo'lsa istisno otadi.
bool yukla(const string& nom, vector<string>& egalar, vector<long long>& balans) {
    ifstream f(nom);
    if (!f) return false;                                    // birinchi ishga tushirish

    vector<string> e;                                        // avval vaqtinchalik
    vector<long long> b;                                     // vektorlarga o'qiymiz
    string qator;
    int raqam = 0;
    while (getline(f, qator)) {
        raqam++;
        try {
            size_t nuqta = qator.find(';');
            if (nuqta == string::npos)
                throw invalid_argument("';' topilmadi");
            hisob_och(e, b, qator.substr(0, nuqta), songa(qator.substr(nuqta + 1)));
        } catch (const invalid_argument& x) {                // qator raqamini qo'shib
            throw invalid_argument(nom + ", " + to_string(raqam) + "-qator: " + x.what());
        }
    }
    egalar = e;                                              // hammasi to'g'ri bo'lsagina
    balans = b;                                              // asl ma'lumotga o'tkazamiz
    return true;
}

// Avval vaqtinchalik faylga yozadi, keyin uni asl fayl o'rniga qo'yadi
void saqla(const string& nom, const vector<string>& egalar, const vector<long long>& balans) {
    string vaqtinchalik = nom + ".tmp";
    ofstream f(vaqtinchalik);
    if (!f)
        throw runtime_error("Faylni yozish uchun ochib bo'lmadi: " + vaqtinchalik);
    for (size_t i = 0; i < egalar.size(); i++)
        f << egalar[i] << ';' << balans[i] << '\n';
    f.close();                                               // buferni diskka yuboramiz
    if (!f)
        throw runtime_error("Faylga yozishda xato: " + vaqtinchalik);
    if (rename(vaqtinchalik.c_str(), nom.c_str()) != 0)
        throw runtime_error("Faylni almashtirib bo'lmadi: " + nom);
}

// ---------- Asosiy dastur ----------
int main() {
    const string FAYL = "bank.txt";
    vector<string> egalar;
    vector<long long> balans;

    try {
        if (yukla(FAYL, egalar, balans))
            cout << FAYL << " dan " << egalar.size() << " ta hisob yuklandi" << endl;
        else
            cout << FAYL << " topilmadi, yangi bank ochildi" << endl;
    } catch (const exception& e) {
        cout << "Ma'lumotlarni yuklab bo'lmadi: " << e.what() << endl;
        cout << "Fayl o'zgartirilmadi. Uni tekshirib, dasturni qayta ishga tushiring." << endl;
        return 1;                                            // buzuq faylni ustidan yozmaymiz!
    }

    bool ishla = true;
    while (ishla) {
        cout << "\n1-Hisob ochish 2-Pul qo'yish 3-Pul yechish 4-O'tkazma 5-Ro'yxat 0-Chiqish" << endl;
        bool ozgardi = false;
        try {
            long long tanlov = son_sora("Tanlov: ");
            switch (tanlov) {
                case 1: {
                    string ism = satr_sora("Ism: ");
                    long long s = son_sora("Boshlang'ich summa: ");
                    hisob_och(egalar, balans, ism, s);
                    cout << "Hisob ochildi" << endl;
                    ozgardi = true;
                    break;
                }
                case 2: {
                    int k = hisob_top(egalar, satr_sora("Ism: "));
                    pul_qoy(balans, k, son_sora("Summa: "));
                    cout << "Balans: " << balans[k] << " so'm" << endl;
                    ozgardi = true;
                    break;
                }
                case 3: {
                    int k = hisob_top(egalar, satr_sora("Ism: "));
                    pul_yech(balans, k, son_sora("Summa: "));
                    cout << "Balans: " << balans[k] << " so'm" << endl;
                    ozgardi = true;
                    break;
                }
                case 4: {
                    string a = satr_sora("Kimdan: ");
                    string b = satr_sora("Kimga: ");
                    otkazma(egalar, balans, a, b, son_sora("Summa: "));
                    cout << "O'tkazma bajarildi" << endl;
                    ozgardi = true;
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
            if (cin.eof()) ishla = false;
        }

        if (ozgardi) {                                       // har bir o'zgarishdan keyin
            try {
                saqla(FAYL, egalar, balans);
            } catch (const exception& e) {
                cout << "DIQQAT: o'zgarish faylga saqlanmadi: " << e.what() << endl;
            }
        }
    }
    cout << "Xayr!" << endl;
    return 0;
}
```

`main` da saqlash xatosi alohida `try`–`catch` bilan ushlanadi. Amal xotirada bajarilgan, lekin faylga yozilmagan: foydalanuvchiga buni aniq aytish kerak. Bu xatoni “Amal bajarilmadi” deb ko‘rsatish noto‘g‘ri bo‘lardi.

### 7.6. Dasturni sinash va natijalar

Dastur `-Wall -Wextra -fsanitize=address` bayroqlari bilan ogohlantirishlarsiz kompilyatsiya qilindi va sinov davomida AddressSanitizer xato topmadi. Sinov uch ishga tushirishdan iborat. Menyu qatori har safar chiqadi, bu yerda tushirib qoldirilgan.

**1-ishga tushirish.** `bank.txt` hali yo‘q:

```text
bank.txt topilmadi, yangi bank ochildi
Tanlov: 1
Ism: Ali
Boshlang'ich summa: 500000
Hisob ochildi
Tanlov: 1
Ism: Vali
Boshlang'ich summa: 100000
Hisob ochildi
Tanlov: 1
Ism: Ali;Vali
Boshlang'ich summa: 1000
Noto'g'ri ma'lumot: Ismda ';' belgisi bo'lmasligi kerak
Tanlov: 2
Ism: Ali
Summa: 150000
Balans: 650000 so'm
Tanlov: 0
Xayr!
```

Dasturdan keyin `bank.txt`:

```text
Ali;650000
Vali;100000
```

**2-ishga tushirish.** Dastur oldingi holatni yuklaydi:

```text
bank.txt dan 2 ta hisob yuklandi
Tanlov: 5
  1. Ali             650000 so'm
  2. Vali            100000 so'm
Tanlov: 4
Kimdan: Ali
Kimga: Vali
Summa: 300000
O'tkazma bajarildi
Tanlov: 5
  1. Ali             350000 so'm
  2. Vali            400000 so'm
Tanlov: 0
Xayr!
```

Dasturdan keyin `bank.txt`:

```text
Ali;350000
Vali;400000
```

**3-ishga tushirish.** Fayl qo‘lda tahrirlanib, Valining balansi `400 000` deb (bo‘shliq bilan) yozildi:

```text
Ma'lumotlarni yuklab bo'lmadi: bank.txt, 2-qator: "400 000" son emas
Fayl o'zgartirilmadi. Uni tekshirib, dasturni qayta ishga tushiring.
```

**Tahlil:** birinchi ishga tushirishda fayl yo‘qligi xato deb hisoblanmadi. `;` li ism rad etildi va faylga tushmadi. Ikkinchi ishga tushirishda ikkala hisob o‘z balanslari bilan yuklandi va o‘tkazmadan keyin fayl yangilandi: Ali 650 000 − 300 000 = 350 000, Vali 100 000 + 300 000 = 400 000. Uchinchi ishga tushirishda dastur buzilgan qatorni aniq ko‘rsatdi va ishlashdan bosh tortdi. Fayl tarkibi o‘zgarmadi: foydalanuvchi bo‘shliqni o‘chirib, dasturni qayta ishga tushirsa, hech narsa yo‘qolmaydi.

### 7.7. Xatolarni qasddan chaqirib ko‘rish va ularni topish

Har bir tajribada asl koddan bitta o‘zgartirish qilinadi. Tajribalardan oldin `bank.txt` da 2-ishga tushirishdan keyingi ikki hisob bor.

**1-tajriba. Faylni “oldindan” ochib qo‘yish**

`main` ning boshiga, yuklashdan oldin bitta qator qo‘shildi:

```cpp
ofstream chiqish(FAYL);         // XATO: "saqlash uchun faylni oldindan ochib qo'yamiz"
```

Natija:

```text
bank.txt dan 0 ta hisob yuklandi
Tanlov: 5
Hisoblar yo'q
Tanlov: 0
Xayr!
```

Dasturdan keyin `bank.txt` ning hajmi — 0 bayt.

**Tahlil:** dastur hech qanday xato xabari bermadi, lekin barcha hisoblar yo‘qoldi. `ofstream` faylni sukut bo‘yicha `ios::out` rejimida ochdi va uni darhol tozaladi (3.4-bo‘lim). `yukla` bo‘sh faylni muvaffaqiyatli o‘qidi va 0 ta hisob qaytardi. Bu eng xavfli turdagi xato: kompilyator ham, AddressSanitizer ham, dasturning o‘zi ham hech narsa sezmaydi. Undan saqlanish qoidasi — faylni yozish uchun faqat yozish paytida va faqat bir marta ochish. Asl kodda `ofstream` faqat `saqla` ichida, faqat vaqtinchalik fayl uchun yaratiladi.

**2-tajriba.** **`while (!f.eof())`** **bilan yuklash**

`yukla` dagi sikl 4.2-bo‘limdagi noto‘g‘ri ko‘rinishga o‘zgartirildi:

```cpp
while (!f.eof()) {                  // XATO: eof() ni o'qishdan oldin tekshirish
    getline(f, qator);
    raqam++;
```

Natija:

```text
Ma'lumotlarni yuklab bo'lmadi: bank.txt, 3-qator: ';' topilmadi
Fayl o'zgartirilmadi. Uni tekshirib, dasturni qayta ishga tushiring.
```

**Tahlil:** faylda faqat ikki qator bor, lekin dastur 3-qatorda xato topdi. Ikkinchi `getline` `Vali;400000` ni va uning oxiridagi `\n` ni o‘qidi, lekin fayl oxiriga hali urilmadi. Sikl uchinchi marta bajarildi, `getline` hech narsa o‘qiy olmadi va `qator` bo‘sh satr bo‘lib qoldi. Bo‘sh satrda `;` topilmadi. To‘g‘ri fayl buzilgan deb topildi va dastur ishga tushmay qoldi. Xayriyatki, asl kodning “buzilgan faylga tegmaslik” qoidasi tufayli ma’lumot yo‘qolmadi: siklni tuzatish kifoya.

**3-tajriba. Ajratuvchi belgini tekshirmaslik**

`hisob_och` dan `;` tekshiruvi olib tashlandi. Birinchi ishga tushirishda `Ali;Vali` nomli hisob ochildi:

```text
bank.txt dan 2 ta hisob yuklandi
Tanlov: 1
Ism: Ali;Vali
Boshlang'ich summa: 1000
Hisob ochildi
Tanlov: 0
Xayr!
```

Dasturdan keyin `bank.txt`:

```text
Ali;350000
Vali;400000
Ali;Vali;1000
```

Ikkinchi ishga tushirish:

```text
Ma'lumotlarni yuklab bo'lmadi: bank.txt, 3-qator: "Vali;1000" son emas
Fayl o'zgartirilmadi. Uni tekshirib, dasturni qayta ishga tushiring.
```

**Tahlil:** hisob muvaffaqiyatli ochildi va saqlandi, chunki saqlashda hech qanday muammo yo‘q: `<<` ismni qanday bo‘lsa shunday yozdi. Muammo keyingi ishga tushirishda paydo bo‘ldi: `yukla` qatorni birinchi `;` dan bo‘ldi, natijada ism `Ali`, balans esa `Vali;1000` bo‘lib chiqdi. Bitta noto‘g‘ri ism tufayli butun bank ishga tushmay qoldi. Xulosa: yozuvchi va o‘quvchi kod bir-biriga mos bo‘lishi kerak — faylga yozilgan har qanday ma’lumot qaytadan aynan shunday o‘qilishi kafolatlanishi lozim. Format cheklovlari ma’lumot faylga yozilishidan oldin, kiritish paytida tekshiriladi.

### 7.8. Loyihani takomillashtirish yo‘nalishlari

- **Amallar jurnali.** Har bir amalni sana va natija bilan `ios::app` rejimidagi `jurnal.txt` ga yozib borish (3-bob).
- **Zaxira nusxa.** Saqlashdan oldin eski `bank.txt` ni `bank.bak` nomi bilan saqlab qo‘yish.
- **Format versiyasi.** Faylning birinchi qatoriga `BANK 1` kabi sarlavha yozish. Kelajakda format o‘zgarsa, dastur eski formatdagi fayllarni ajrata oladi.
- **Buzilgan qatorlarni o‘tkazib yuborish rejimi.** Foydalanuvchi roziligi bilan buzilgan qatorlarni tashlab, qolgan hisoblarni yuklash va buzilgan qatorlarni alohida faylga saqlash.
- **Bitta tuzilma.** Keyingi kurslarda `struct Hisob` va `vector<Hisob>` ishlatilganda `yukla` va `saqla` bitta hisobni o‘qiydigan va yozadigan funksiyalarga bo‘linadi.

### 7.9. Mustaqil kompleks topshiriqlar

**1-topshiriq. Amallar jurnali**

Har bir muvaffaqiyatli va rad etilgan amal uchun `jurnal.txt` ga bitta qator qo‘shing, masalan `3;Vali;250000;rad etildi: Mablag' yetarli emas`. Jurnal `ios::app` rejimida yozilsin va har bir yozuvdan keyin `flush` qilinsin. Menyuga “6-Jurnal” bandini qo‘shing: u jurnalning oxirgi 10 qatorini ko‘rsatsin.

**2-topshiriq. Zaxira nusxa**

`saqla` funksiyasini shunday o‘zgartiringki, `rename` dan oldin mavjud `bank.txt` `bank.bak` nomi bilan saqlansin. Dastur ishga tushganda `bank.txt` buzilgan bo‘lsa, foydalanuvchiga zaxiradan yuklashni taklif qiling.

**3-topshiriq. Format sarlavhasi**

Fayl formatiga birinchi qator sifatida `BANK 1` va ikkinchi qator sifatida hisoblar sonini qo‘shing. `yukla` sarlavhani va haqiqiy qatorlar soni ikkinchi qatordagi songa mosligini tekshirsin. Fayl qisqarib qolgan (oxiri kesilgan) holatni shu tekshiruv bilan aniqlab ko‘rsating.

**4-topshiriq. Binar format**

`saqla_binar` va `yukla_binar` funksiyalarini yozing: hisoblar soni, keyin har bir hisob uchun ism uzunligi, ism belgilari va `long long` balans (6.5-bo‘lim). 1000 ta hisob uchun matn va binar fayllar hajmini solishtiring. Binar faylni matn muharririda ochib ko‘ring.

**5-topshiriq. Saqlash xatosini sinash**

Dastur ishlab turganda papkani yozishdan himoyalang (Linux da `chmod a-w .`, root bo‘lmagan foydalanuvchi bilan) va pul qo‘yib ko‘ring. Dastur qanday xabar berdi? Xotiradagi ma’lumot saqlandimi? Ruxsatni qaytarib (`chmod u+w .`), keyingi amaldan keyin fayl yangilanadimi?

**6-topshiriq. Eksport**

Menyuga “7-Hisobot” bandini qo‘shing: barcha hisoblar va jami balans foydalanuvchi kiritgan nomdagi faylga 1-bobdagi `ostream&` usulida, `royxat` bilan bir xil ko‘rinishda yozilsin. Agar bunday fayl mavjud bo‘lsa, ustidan yozishdan oldin tasdiq so‘ralsin.

### 7.10. Yakuniy nazorat savollari

1. Nega fayl yo‘qligi istisno bilan emas, `yukla` ning qaytarish qiymati bilan bildirildi, fayl buzilganligi esa istisno bilan?
2. `yukla` nega fayldan o‘qilgan qatorlarni avval vaqtinchalik vektorlarga yozadi?
3. Fayl buzilgan bo‘lsa, nega dastur bo‘sh bank bilan davom etmasdan to‘xtaydi?
4. Vaqtinchalik fayl va `rename` usuli qaysi xavfdan himoya qiladi? `rename` fayl tizimida nima qiladi?
5. 1-tajribadagi xato nega hech qanday xabar bermadi? Uni sinov yordamida qanday topish mumkin edi?
6. 3-tajribadan qanday umumiy qoida kelib chiqadi? U fayl formatini loyihalashga qanday ta’sir qiladi?

### Bob bo‘yicha xulosa

“Bank hisobi” dasturiga fayl bilan ishlash qo‘shilib, u dastur yopilgandan keyin ham ma’lumotni saqlaydigan to‘liq ilovaga aylandi. Ma’lumot oddiy, ko‘zda o‘qiladigan matn formatida saqlandi: bir qator — bir hisob, maydonlar `;` bilan ajratilgan. Yuklash “hammasi yoki hech narsa” tamoyiliga amal qiladi: har bir qator foydalanuvchi kiritishi kabi tekshiriladi, xato fayl nomi va qator raqami bilan bildiriladi va dastur xotiradagi ma’lumotni faqat butun fayl to‘g‘ri o‘qilgandagina yangilaydi. Saqlash vaqtinchalik faylga yozish va `rename` bilan almashtirish orqali bajariladi, shuning uchun saqlash paytidagi har qanday xato eski faylni buzmaydi.

Qasddan kiritilgan xatolar fayl bilan ishlashning uch asosiy xavfini ko‘rsatdi. Faylni yozish uchun bevaqt ochish uni indamay tozalab yuboradi. Fayl oxirini o‘qishdan oldin tekshirish mavjud bo‘lmagan qatorni o‘qishga olib keladi. Format cheklovlarini kiritish paytida tekshirmaslik esa saqlangan ma’lumotni qaytadan o‘qib bo‘lmaydigan qilib qo‘yadi. Shuning uchun fayllar bilan to‘g‘ri ishlash — `ifstream` va `ofstream` sintaksisini bilishdan ko‘ra, fayl formatini, xatolar yuz bergandagi xatti-harakatni va ma’lumot qaysi paytda qayerda turganini oldindan loyihalashdir.
