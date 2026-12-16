---
title: "Deadline 1"
course: "dasturlash-2"
kind: "topshiriq"
number: 1
slug: "topshiriq-1"
notionId: "318bf1d8-d31f-80de-8c21-d89427b6f16d"
updated: "2026-03-03T06:53:00.000Z"
---

Jadvaldagi o’rningizga mos o’rindagi masalani yeching. Dastur kodini va natijani screenshot ko’rinishida hisobot fayliga joylang.

## Satrlar bilan ishlash

### **1.** “abcde” matnini yarating. Har bir harfni push_back() bilan yangi satrga qo‘shib, keyin teskari tartibda pop_back() bilan chiqaring (har bir qadamni ko‘rsating).

### **2.** Foydalanuvchi matn kiritadi. Agar matn “C++” bilan boshlansa, “Dasturlash tili!” deb chiqaring, aks holda matnni katta harflarga aylantirmasdan (faqat toupper emas, oddiy usul) chiqaring.

### **3.** “Geeks” va “ForGeeks” satrlarini yarating. Birinchisini ikkinchisiga insert(0, ...) bilan qo‘shib, “GeeksForGeeks” hosil qiling.

### **4.** Foydalanuvchi ism kiritadi. Ismning har bir harfini alohida qatorga chiqaring (range-based for) va ism uzunligini size() bilan qavs ichida ko‘rsating.

### **5.** “I love C++” matnida “love” so‘zini erase() bilan o‘chirib, o‘rniga “like” qo‘ying (insert()). Natijani chiqaring.

### **6.** Foydalanuvchi 2 ta so‘z kiritadi. Ikkalasini + bilan birlashtirib, orasiga bo‘sh joy qo‘shing. Keyin birlashtirilgan matnni clear() bilan tozalab, “Tozalandi!” deb xabar bering.

### **7.** “Programming” so‘zini yarating. 5-indeksdan boshlab 4 ta belgini erase() bilan o‘chiring. Natijani chiqaring (qaysi so‘z qolishi kerak? – mantiqiy tekshirish).

### **8.** Foydalanuvchi biror jumla kiritadi. Dastur jumladagi birinchi 5 ta belgini substr(0,5) bilan, oxirgi 5 ta belgini esa substr(jumla.length()-5) bilan alohida o‘qib chiqarsin.

### **9.** “GeeksForGeeks” matnida “For” so‘zi qaysi indeksdan boshlanishini find() bilan toping. Agar topilsa – indeksni, topilmasa “Topilmadi” deb chiqaring.

### **10.** Ikki ismni alohida kiritishni so‘rang. compare() metodi yordamida qaysi ism alifbo tartibida oldin kelishini aniqlang va shunga mos xabar chiqaring.

### **11.** “I like dogs.” matnida “dogs” so‘zini “cats” ga replace() bilan almashtiring. Keyin natijani chiqaring.

### **12.** Foydalanuvchi biror matn kiritadi. Agar matn uzunligi 10 dan katta bo‘lsa, oxirgi 3 ta belgini o‘chirib, oxiriga “!!!” qo‘shing (erase() + append()). Aks holda “Qisqa matn” deb chiqaring.

### **13.** “Apple” va “Banana” so‘zlarini yarating. Ularni swap() metodi bilan o‘zaro almashtiring va har ikkalasini ham ekranga chiqaring.

### **14.** Foydalanuvchi ism kiritadi. Dastur ismning har bir harfini alohida qatorga chiqarsin (range-based for sikli yordamida) va harflar sonini size() bilan hisoblasin.

### **15.** “Hello, World!” matnini yarating. Undan “World” qismini substr() bilan ajratib oling, keyin bu qismni “C++” ga replace() bilan almashtiring va yangi matnni chiqaring.

### **16.** Foydalanuvchi biror jumla kiritadi. Dastur jumla ichida “C++” so‘zi bor-yo‘qligini find() bilan tekshirsin. Agar bo‘lsa – “Dasturlash tili topildi!”, bo‘lmasa – “Boshqa mavzu” deb chiqarsin. Keyin butun jumlani clear() bilan tozalab, “Matn tozalandi” deb xabar bersin.

## Struct bilan ishlash

**1-masala: "Avtomobil tanlovi" (Solishtirish va tahlil)**
Shart: Car nomli struktura yarating. Unda model (string), yil (int) va narx (double) bo‘lsin.
• 3 ta avtomobil ma’lumotlarini kiriting.
• Dastur eng arzon avtomobil modelini chiqarsin.
• Mantiqiy topshiriq: if operatori yordamida 3 ta narxni o‘zaro solishtirib eng kichigini toping.

**2-masala: "Kitoblar kutubxonasi" (O‘rtacha hisoblash)**
Shart: Book strukturasi: nomi (string), muallif (string), sahifalar soni (int).
• 4 ta kitob ma’lumotlarini kiriting.
• Barcha kitoblarning o‘rtacha sahifa sonini hisoblang va chiqaring.
• Mantiqiy savol: Eng ko‘p sahifali kitobni topib “Eng uzun kitob: [nomi]” deb chiqaring.

**3-masala: "Xodim bonuslari" (Shartli hisob)**
Shart: Employee strukturasi: ism (string), asosiy maosh (double), tajriba yillari (int).
• 3 ta xodim ma’lumotlarini kiriting.
• Tajribasi 5 yildan ortiq bo‘lsa 20% bonus qo‘shing va har birining umumiy maoshini chiqaring.
• Mantiqiy savol: Jami qancha xodim bonus oldi va umumiy bonus summasi nechaga teng?

**4-masala: "To‘rtburchak maydoni" (Matematik mantiq)**
Shart: Rectangle strukturasi: eni (double), bo‘yi (double).
• 2 ta to‘rtburchak obyektini yarating.
• Har birining yuzasini (eni * bo‘yi) va perimetrini (2 * (eni + bo‘yi)) hisoblang.
• Mantiqiy topshiriq: Qaysi to‘rtburchak kattaroq yuzaga ega ekanligini aniqlang.

**5-masala: "Vaqt qo‘shish" (Vaqt bilan ishlash)**
Shart: Time strukturasi: soat (int), minut (int).
• 2 ta vaqt obyektini kiriting.
• Ularni qo‘shib, umumiy vaqtni (soat va minut) chiqaring (minut 60 dan oshsa soatga o‘tkazing).
• Mantiqiy savol: Natijaviy vaqt 24 soatdan oshsa “Keyingi kun” deb ogohlantirish chiqaring.

**6-masala: "Bank hisobi" (Balans tahlili)**
Shart: Account strukturasi: hisob raqami (string), balans (double).
• 3 ta hisob ma’lumotlarini kiriting.
• Har biriga 50000 so‘m qo‘shing va yangi balansni chiqaring.
• Mantiqiy topshiriq: Balansi salbiy bo‘lgan hisob bor-yo‘qligini tekshiring.

**7-masala: "Film reytingi" (Filtrlash)**
Shart: Movie strukturasi: nomi (string), reyting (double 0-10), davomiylik (int minut).
• 5 ta film ma’lumotlarini kiriting.
• Reytingi 8.0 dan yuqori filmlarning nomlarini ro‘yxatlab chiqaring.
• Mantiqiy savol: Barcha filmlarning o‘rtacha reytingini hisoblang va “O‘rtacha reyting: X” deb chiqaring.

**8-masala: "Shaxs yoshi" (Eng katta topish)**
Shart: Person strukturasi: ism (string), yosh (int), shahar (string).
• 4 ta shaxs ma’lumotlarini kiriting.
• Eng katta yoshdagisini toping.
• Mantiqiy topshiriq: Eng yosh va eng katta yosh farqini hisoblang.

**9-masala: "Mahsulot zaxirasi" (Umumiy qiymat)**
Shart: Product strukturasi: nomi (string), narx (double), miqdor (int).
• 3 ta mahsulot kiriting.
• Har bir mahsulotning umumiy qiymatini (narx * miqdor) va barcha mahsulotlarning jami qiymatini hisoblang.
• Mantiqiy savol: Qaysi mahsulot eng qimmat umumiy qiymatga ega?

**10-masala: "Talaba o‘rtachasi" (O‘rtacha ball)**
Shart: Student strukturasi: ism (string), matematika (int), ingliz (int), informatika (int).
• 4 ta talaba ma’lumotlarini kiriting.
• Har bir talabaning o‘rtacha ballini hisoblang va chiqaring.
• Mantiqiy topshiriq: O‘rtacha balli 80 dan yuqori talabalarni “A’lochi” deb belgilang.

**11-masala: "Sportchi natijasi" (Rekord topish)**
Shart: Athlete strukturasi: ism (string), sport turi (string), natija (double – soniya).
• 5 ta sportchi kiriting.
• Eng yaxshi (eng kichik) natijani toping.
• Mantiqiy savol: Eng yaxshi natija qancha foizga boshqalardan yaxshiroq ekanligini hisoblang.

**12-masala: "Futbol o‘yinchilari reytingi" (Eng yaxshisini topish)**
Shart: FootballPlayer nomli struktura yarating. Unda ism (string), klub (string) va gollar soni (int) bo‘lsin.
• 5 ta futbolchi ma’lumotlarini kiriting.
• Dastur eng ko‘p gol urgan o‘yinchining ismi va gollar sonini chiqarsin.
• Mantiqiy topshiriq: if operatori yordamida barcha gollar sonini solishtirib, eng kattasini toping va “Eng yaxshi to‘purar: [ism] – [gollar] ta gol” deb chiqaring.

**13-masala: "Telefon raqamlari" (Qidiruv)**
Shart: Contact strukturasi: ism (string), telefon (string).
• 4 ta kontakt kiriting.
• Foydalanuvchi ism kiritganda shu ismga mos telefon raqamini topib chiqaring.
• Mantiqiy savol: “Topilmadi” holatini if bilan boshqaring.

**14-masala: "Do‘kon chegirmasi" (Shartli chegirma)**
Shart: Item strukturasi: nomi (string), narx (double), miqdor (int).
• 3 ta tovar kiriting.
• Miqdori 5 tadan ortiq bo‘lsa 10% chegirma qo‘llang.
• Mantiqiy topshiriq: Jami chegirma summasini hisoblang.

**15-masala: "Ob-havo ma’lumoti" (Kunlik o‘rtacha)**
Shart: Weather strukturasi: kun (string), harorat (double), namlik (int %).
• 7 kunlik ma’lumot kiriting.
• Haftalik o‘rtacha haroratni hisoblang.
• Mantiqiy savol: Harorati 30°C dan yuqori bo‘lgan kunlarni sanang.
