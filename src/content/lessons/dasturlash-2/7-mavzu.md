---
title: "Abstrakt classlar va Interfeyslar orqali dastur dizaynini qurish"
course: "dasturlash-2"
kind: "mavzu"
number: 7
slug: "7-mavzu"
notionId: "305bf1d8-d31f-8002-b346-ff06d194c4c1"
updated: "2026-12-16T12:37:00.000Z"
---

> **Abstrakt klasslar va Toza (Pure) virtual funksiyalar** - bu OYDning (Obyektga Yo‘naltirilgan Dasturlash) "arxitektura" qismi hisoblanadi. Agar avvalgi mavzular kod yozish haqida bo'lsa, bu mavzu **tizimni loyihalash** haqida.

## Abstraksiya falsafasi va ehtiyoj

### 1.1. Abstraksiya nima? (Sodda tushuntirish)

Tasavvur qiling, siz universitet rektori sifatida buyruq beryapsiz: _"Barcha_ _**foydalanuvchilar**_ _tizimga kirishda o‘z parolini tasdiqlasin!"_.

Bu yerda "Foydalanuvchi" (User) tushunchasi - bu **abstraksiya**.

- Haqiqiy hayotda siz ko‘chada shunchaki "Foydalanuvchi"ni uchratmaysiz.
- Siz yoki **Talaba**ni, yoki **O‘qituvchi**ni uchratasiz.
- "Foydalanuvchi" - bu umumiy g'oya, xolos. Uning vazifasi hamma uchun umumiy bo'lgan qoidalarni (masalan: ism, familiya, login) belgilab berishdir.

### 1.2. Nega bizga "noma'lum" klasslar kerak?

Sizda savol tug‘ilishi mumkin: _"Nega darrov Student klassini yozib qo‘ya qolmaymiz?"_.

**Sababi:** Agar bizda `User` degan umumiy tushuncha bo‘lmasa, biz har bir yangi turdagi odam (masalan, Admin, Mehmon, Kutubxonachi) uchun hamma narsani boshidan yozishimiz kerak bo‘ladi.

Abstrakt klass bizga **"Shartnoma"** vazifasini o‘taydi. U aytadi: _"Agar sen ushbu universitet tizimida foydalanuvchi bo'lmoqchi bo'lsang, isming bo'lishi shart va albatta profil ma'lumotlarini ko'rsata olishing (info) shart!"_. Lekin u ma'lumotlar qanday ko'rinishda chiqishini o'zi belgilamaydi, buni farzandlariga qoldiradi.

### 1.3. Real hayotiy misol: Geometrik shakllar

Bu mavzuni tushunish uchun eng klassik misol - **Shakl** (Shape).

- Sizdan kimdir "Menga shakl chizib ber" deb so'rasa, siz to'xtab qolasiz. "Qanaqa shakl? Aylanami? Kvadratmi?".
- "Shakl" klassi o'z-o'zidan mavjud bo'la olmaydi. Siz shaklning yuzasini hisoblay olmaysiz, chunki uning formulasi yo'q.
- Lekin har qanday shaklning (aylana bo'ladimi, kvadratmi) **yuzasi bo'lishi kerakligi** aniq haqiqat.

### 1.4. Dasturlashdagi o‘rni

Abstrakt klasslar dastur arxitekturasini qurishda **poydevor** vazifasini bajaradi. Ular:

1. **Standart o‘rnatadi:** Hamma farzand klasslar bir xil metodlarga ega bo‘lishini ta’minlaydi.
2. **Xatolikdan asraydi:** Dasturchi adashib "umumiy foydalanuvchi" yaratib qo'ymasligini (chunki u hali kimligi aniq emas) ta'minlaydi.
3. **Tizimni kengaytiradi:** Keyinchalik yangi turdagi foydalanuvchi qo'shilsa, tizimning boshqa qismlarini o'zgartirish shart bo'lmaydi.

> 💡 Abstrakt klass - bu hali to‘liq bitmagan, lekin kelajakdagi barcha farzandlar amal qilishi kerak bo‘lgan **yo‘riqnoma**. U "Nima qilish kerak?" degan savolga javob beradi, lekin "Qanday qilishni?" farzandlarining o'ziga qo'yib beradi.

---

## Toza virtual funksiyalar (Pure Virtual Functions)

Oddiy virtual funksiya va toza virtual funksiyaning farqi shundaki, toza virtual funksiyaning **tanasi (body)** bo‘lmaydi. U shunchaki: "Shunday funksiya bo‘lishi shart!" degan talabdir.

### 2.1. Sintaksis: Nega aynan `= 0`?

C++ yaratuvchisi Bjarne Stroustrup yangi kalit so‘z qo‘shib tilni murakkablashtirmaslik uchun, funksiyani nolga tenglab qo‘yish usulini tanlagan. Bu kompilyatorga: "Bu funksiyaning manzili hozircha yo‘q (nol)", deb aytishning bir yo‘li.

**Umumiy sintaksis:**

```cpp
virtual qaytarish_turi funksiya_nomi(parametrlar) = 0;
```

### 2.2. "Majburiyat" tushunchasi

Toza virtual funksiya — bu ota klassning o‘z farzandlariga qo‘ygan **qatiy talabi**.

Tasavvur qiling, `User` klassida `login()` degan funksiya bor.

- **Talaba** login qilishi uchun ID-karta kerak.
- **O‘qituvchi** login qilishi uchun esa Face-ID yoki maxsus token kerak.
- `User` klassi hamma qanday login qilishini bilmaydi, shuning uchun u shunchaki: "Login funksiyasi bo‘lishi shart, uni har kim o‘zi uchun yozib olsin", deydi.

### 2.3. Amaliy kod: User klassi misolida

```cpp
#include <iostream>
using namespace std;

// Bu klass endi "Abstrakt" hisoblanadi
class User {
public:
    string name;

    // Toza virtual funksiya (Pure virtual function)
    virtual void login() = 0; 

    void logout() { // Oddiy funksiya ham bo'lishi mumkin
        cout << name << " tizimdan chiqdi." << endl;
    }
};

class Student : public User {
public:
    void login() override {
        cout << "Talaba ID-karta orqali tizimga kirdi." << endl;
    }
};

class Teacher : public User {
public:
    void login() override {
        cout << "O'qituvchi login va parol orqali tizimga kirdi." << endl;
    }
};
```

### 2.4. Kompilyator nazorati

Toza virtual funksiyaning eng zo‘r tomoni — bu uning **majburiyligidir**.
Agar siz `Student` klassini yaratib, lekin uning ichida `login()` funksiyasini yozishni (override qilishni) unutib qoldirsangiz, dastur **ishga tushmaydi**. Kompilyator sizga: _"Hoy, sen shartnomani buzyapsan! Student klassi login qila olmaydi!"_ deb xato beradi.

### 2.5. Nega undan obyekt olib bo'lmaydi?

Agar siz `User u1;` deb yozmoqchi bo'lsangiz, C++ bunga ruxsat bermaydi.
**Mantiqan o'ylab ko'ring:** Agar `u1.login()` deb chaqirsangiz, u nima qilishi kerak? Axir `User`ning ichida `login` funksiyasining kodi yo'q-ku! Shu sababli, toza virtual funksiyasi bor klassdan hech qachon obyekt yaratib bo'lmaydi.

---

## Abstrakt klasslar (Abstract Classes)

Agar klassning ichida kamida bitta **toza virtual funksiya** (`= 0`) bo‘lsa, u avtomatik ravishda **Abstrakt klass**ga aylanadi. Bu shunchaki "yarim tayyor" klass bo‘lib, u mustaqil yashay olmaydi.

### 3.1. Abstrakt klassning asosiy xususiyatlari

Abstrakt klasslarning o‘ziga xos "oltin qoidalari" mavjud:

- **Obyekt olib bo‘lmaydi:** Siz `User u;` deb yozsangiz, kompilyator xato beradi. Chunki u "tugallanmagan" chizmadir.
- **Ko‘rsatkich (Pointer) yaratish mumkin:** Garchi obyekt olib bo‘lmasa-da, `User* uPtr;` deb yozish mumkin. Bu polimorfizmning asosi hisoblanadi (eslang, 5-bobdagi VPTR).
- **Oddiy a'zolarga ega bo‘lishi mumkin:** Abstrakt klass faqat virtual funksiyalardan iborat bo‘lishi shart emas. Unda oddiy o‘zgaruvchilar (`string name`), konstruktorlar va oddiy metodlar bo‘lishi mumkin.

### 3.2. Abstrakt klass va Oddiy (Konkret) klass farqi

Keling, ularni bir-biriga solishtiramiz:

| **Xususiyat**             | **Abstrakt Klass**                | **Oddiy (Konkret) Klass**         |
| ------------------------- | --------------------------------- | --------------------------------- |
| **Obyekt yaratish**       | Taqiqlangan                       | Ruxsat etilgan                    |
| **Toza virtual funksiya** | Kamida bitta bo'lishi shart       | Bo'lmaydi                         |
| **Vorislik (Meros)**      | Asosan meros berish uchun         | Ham meros beradi, ham ishlatiladi |
| **Maqsad**                | Umumiy qolip (shartnoma) yaratish | To'liq funksionallikni ta'minlash |

### 3.3. Nega abstrakt klassda o'zgaruvchilar bo'lishi mumkin?

Tasavvur qiling, bizda `Student` va `Teacher` bor. Ularning ikkalasida ham `ism` va `yosh` degan ma'lumotlar bor. Biz bu ma'lumotlarni har birida alohida yozib o'tirmaslik uchun abstrakt `User` klassiga joylashtiramiz.

> **Muhim eslatma:** Abstrakt klass o'zining "farzandlari" uchun umumiy ma'lumotlarni saqlaydigan **omborxona** vazifasini ham bajaradi.

### 3.4. Abstrakt klass konstruktori

Savol tug‘iladi: _"Agar abstrakt klassdan obyekt olib bo‘lmasa, unga konstruktor nega kerak?"_
Javob oddiy: Farzand klass (`Student`) yaratilayotgan vaqtda, u o‘zining ota klassidagi o‘zgaruvchilarni (masalan, `name`) initsializatsiya qilishi uchun ota klass konstruktori baribir chaqiriladi.

```cpp
class User {
public:
    string name;
    User(string n) : name(n) {} // Konstruktor mavjud
    virtual void login() = 0;   // Toza virtual funksiya
};

class Student : public User {
public:
    // Otaning konstruktorini chaqirish
    Student(string n) : User(n) {} 
    
    void login() override {
        cout << name << " talaba sifatida kirdi." << endl;
    }
};
```

> 💡 Abstrakt klass — bu loyihaning **arxitekturasi**. U nima bo‘lishi kerakligini belgilaydi, lekin "qanday" bo‘lishini farzandlariga topshiradi.

---

## Vorislik va majburiyatlar 

Abstrakt klass bilan ishlashda vorislik (inheritance) shunchaki xususiyatlarni ko‘chirib olish emas, balki **mas’uliyatni bo‘yinga olish** hisoblanadi.

### 4.1. "Shartnomani imzolash" qoidasi

Dasturlash tilida aytganda: Agar biror klass abstrakt klassdan meros olsa, u ota klassdagi **barcha** toza virtual funksiyalarni qayta yozishi (implement/override qilishi) shart.

Buni real hayotdagi litsenziya shartnomasiga o'xshatish mumkin. Agar siz "Universitet Foydalanuvchisi" bo'lmoqchi bo'lsangiz, tizim qo'ygan "Login qilish" va "Profilni ko'rsatish" talablarini bajarishingiz shart. Agar birortasini bajarmasangiz, sizga "Foydalanuvchi" maqomi berilmaydi.

### 4.2. Majburiyat bajarilmasa nima bo'ladi?

Agar farzand klass ota klassdagi toza virtual funksiyani qayta yozmasa, u ham **abstrakt klass** bo'lib qolaveradi. Bu degani, o'sha farzand klassdan ham obyekt olib bo'lmaydi.

**Misol:**

```cpp
class User { // Abstrakt
public:
    virtual void login() = 0;
    virtual void showRole() = 0;
};

class Student : public User { 
public:
    void login() override {
        cout << "Talaba login qildi." << endl;
    }
    // DIQQAT: showRole() funksiyasi yozilmadi!
};

// ... main ichida ...
// Student s; // Xatolik! Student ham abstrakt klass hisoblanadi.
```

### 4.3. Zanjirsimon abstraksiya

Ba'zan iyerarxiya bir necha bosqichdan iborat bo'lishi mumkin. Masalan:

1. **User** (Abstrakt) — `login()` va `showRole()` talablari bor.
2. **BaseStudent** (Abstrakt) — `login()` ni yozdi, lekin `showRole()` ni yozmadi.
3. **BachelorStudent** (Konkret) — nihoyat `showRole()` ni ham yozdi.

Faqatgina eng oxirgi, barcha majburiyatlarni bajargan klassdan obyekt olish mumkin bo'ladi.

### 4.4. `override` kalit so'zining o'rni

Majburiyatlarni bajarayotgan vaqtda `override` so'zidan foydalanish juda muhim. U kompilyatorga: "Men hozir ota klassdagi o'sha toza virtual funksiyani bajaryapman, tekshirib ko'r", deydi. Agar siz funksiya nomini yoki parametrini ozgina bo'lsa ham xato yozsangiz, kompilyator darrov xato beradi va sizni "shartnomani buzishdan" asraydi.

> 💡 Farzand klass ota klassning talablarini bajargandan keyin, u "Konkret klass"ga aylanadi va biz undan bemalol foydalanishimiz, obyektlar yaratishimiz mumkin bo'ladi.

---

## C++ da Interfeyslar (Interfaces)

C++ tilida boshqa tillardan (masalan, Java yoki C#) farqli o'laroq, `interface` degan maxsus kalit so'z mavjud emas. Biroq, biz **Abstrakt klasslar** yordamida interfeys tushunchasini mukammal darajada amalga oshira olamiz.

### 5.1. Interfeys nima? (Eng oliy darajadagi abstraksiya)

Interfeys — bu shunday klasski, unda:

1. Barcha funksiyalar **toza virtual** (`= 0`) bo'ladi.
2. Hech qanday o'zgaruvchi (field) bo'lmaydi (faqat metodlar).
3. Hech qanday funksiyaning tanasi (body) bo'lmaydi.

Interfeys — bu shunchaki **"Xulq-atvor qolipi"**. U obyektning "kim" ekanligini emas, balki "nima qila olishini" belgilaydi.

### 5.2. Nega C++ da interfeys kalit so'zi yo'q?

C++ yaratuvchilari tilni ortiqcha murakkablashtirmaslikka qaror qilishgan. Abstrakt klasslar mexanizmi shunchalik kuchliki, u interfeys vazifasini ham bemalol bajara oladi. Shuning uchun C++ dasturchilari interfeys klasslarining nomini ko'pincha **"I"** harfi bilan boshlashadi (masalan, `IPayment`, `IDatabase`).

### 5.3. Amaliy misol: To'lov tizimi (IPayment)

Tasavvur qiling, sizning dasturingiz turli to'lov tizimlari (Payme, Click, Visa) bilan ishlashi kerak. Sizga har bir tizim uchun alohida kod yozish shart emas, bitta umumiy interfeys kifoya.

```cpp
#include <iostream>
#include <string>
using namespace std;

// INTERFEYS
class IPayment {
public:
    virtual void pay(double amount) = 0; // To'lov qilish majburiyati
    virtual string getStatus() = 0;      // Holatni tekshirish majburiyati
    virtual ~IPayment() {}               // Virtual destruktor shart!
};

// Realizatsiya: Payme
class PaymeProvider : public IPayment {
public:
    void pay(double amount) override {
        cout << amount << " so'm Payme orqali to'landi." << endl;
    }
    string getStatus() override {
        return "Payme: To'lov muvaffaqiyatli.";
    }
};

// Realizatsiya: Click
class ClickProvider : public IPayment {
public:
    void pay(double amount) override {
        cout << amount << " so'm Click orqali o'tkazildi." << endl;
    }
    string getStatus() override {
        return "Click: SMS tasdiqlash kutilmoqda.";
    }
};
```

### 5.4. Interfeyslarning afzalliklari

- **Mustaqillik (Decoupling):** Asosiy dastur `Payme` yoki `Click` qanday ishlashini bilishi shart emas. U faqat `IPayment` interfeysidagi `pay()` funksiyasini chaqirishni bilsa kifoya.
- **Oson kengayish:** Ertaga yana bitta yangi to'lov tizimi (masalan, UzumPay) qo'shilsa, asosiy kodni o'zgartirmasdan, shunchaki yangi klass qo'shish yetarli bo'ladi.
- **Ko'p tomonlama meros (Multiple Inheritance):** C++ da bir nechta interfeysdan meros olish mumkin. Masalan, bir klass ham `IPayment`, ham `ILoggable` (log yozuvchi) bo'lishi mumkin.

### Interfeys va Abstrakt klass farqi (Nozik chegara)

- **Abstrakt klassda** ba'zi funksiyalar tayyor kodga ega bo'lishi mumkin.
- **Interfeysda** esa hech qanday tayyor kod bo'lmaydi — faqat "quruq" talablar.

## Amaliy loyiha — "Universitet xizmatlari”

Ushbu bobda biz o‘rgangan barcha nazariy bilimlarimizni (abstrakt klasslar, toza virtual funksiyalar va polimorfizm) bitta butun tizimga jamlaymiz. Tasavvur qiling, biz universitetning raqamli infratuzilmasi uchun xizmatlar platformasini yaratyapmiz.

### 6.1. Arxitektura: `BaseService` abstrakt klassi

Har qanday universitet xizmati (kutubxona, oshxona, IT-yordam) uchun umumiy bo'lgan qoidalarni belgilab olamiz. Bu bizning "shartnomamiz" bo'ladi.

```cpp
#include <iostream>
#include <vector>
#include <string>

using namespace std;

// ABSTRAKT KLASS (Interfeys vazifasini bajaradi)
class BaseService {
protected:
    string serviceName;
public:
    BaseService(string name) : serviceName(name) {}

    // Toza virtual funksiyalar - har bir xizmat buni o'zicha bajarishi shart!
    virtual void executeAction() = 0; 
    virtual void showStatus() = 0;

    // Virtual destruktor - xotira xavfsizligi uchun
    virtual ~BaseService() {
        cout << serviceName << " xizmati yopildi." << endl;
    }

    string getName() { return serviceName; }
};
```

### 6.2. Xizmatlarni amalga oshirish (Realizatsiya)

Endi ushbu "qolip"dan foydalanib, ikkita aniq xizmatni yaratamiz:

```cpp
// 1. Kutubxona xizmati
class LibraryService : public BaseService {
public:
    LibraryService() : BaseService("Kutubxona") {}

    void executeAction() override {
        cout << "[Kutubxona]: Kitob ijaraga berildi." << endl;
    }

    void showStatus() override {
        cout << "[Status]: Kutubxonada 5000 ta kitob mavjud." << endl;
    }
};

// 2. Oshxona xizmati
class CafeteriaService : public BaseService {
public:
    CafeteriaService() : BaseService("Oshxona") {}

    void executeAction() override {
        cout << "[Oshxona]: Talaba tushlik sotib oldi." << endl;
    }

    void showStatus() override {
        cout << "[Status]: Oshxona ochiq. Menyu: Palov, Sho'rva." << endl;
    }
};
```

### 6.3. Polimorfizmning kuchi: Xizmatlarni boshqarish

Endi bizda turli xizmatlar bor. Biz ularni bitta ro‘yxatga (massivga) yig‘ib, bir xil buyruq orqali boshqara olamiz. Dastur ularning ichida aynan qaysi xizmat turganini o‘zi aniqlab oladi.

```cpp
int main() {
    // Turli xizmatlarni bitta ko'rsatkichlar massiviga yig'amiz
    vector<BaseService*> universityServices;

    universityServices.push_back(new LibraryService());
    universityServices.push_back(new CafeteriaService());

    cout << "--- Universitet xizmatlari ishga tushdi ---" << endl;

    for (BaseService* service : universityServices) {
        cout << "\nXizmat nomi: " << service->getName() << endl;
        service->showStatus();   // Dinamik polimorfizm
        service->executeAction(); // Dinamik polimorfizm
    }

    cout << "\n--- Xizmatlarni tozalash ---" << endl;
    for (BaseService* service : universityServices) {
        delete service; // Virtual destruktor ishga tushadi
    }

    return 0;
}
```

### 6.4. Nega bu yondashuv eng yaxshisi?

1. **Kengayuvchanlik:** Agar ertaga "Sport kompleksi" xizmatini qo'shmoqchi bo'lsangiz, `main` funksiyasidagi kodga deyarli tegmasdan, shunchaki yangi klass qo'shasiz.
2. **Xatolardan himoya:** Siz adashib `BaseService`dan obyekt yarata olmaysiz (chunki u abstrakt).
3. **Yagona interfeys:** Barcha xizmatlar `executeAction()` funksiyasiga ega ekanligi kafolatlangan.

### Talabalar uchun topshiriq:

> Yuqoridagi kodga `ITSupportService` klassini qo'shing. U ham `BaseService`dan meros olsin va o'zining "Kompyuterlarni sozlash" funksiyasini bajarsin.
