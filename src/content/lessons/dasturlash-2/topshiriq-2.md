---
title: "Deadline 2"
course: "dasturlash-2"
kind: "topshiriq"
number: 2
slug: "topshiriq-2"
notionId: "31fbf1d8-d31f-80ca-9378-fd05f2ac53eb"
updated: "2026-03-16T09:12:00.000Z"
---

### 15 ta amaliyot topshiriqlari (C++ tilida)

1. **Bank hisobi sinfi**: BankAccount sinfini yarating. Private maydonlar: balans (double), ism (string). Public konstruktor balansni boshlang‘ich qiymat bilan o‘rnatadi. Getter/setter orqali balansni o‘qish va o‘zgartirish (balans salbiy bo‘lmasin). This ko‘rsatkichi yordamida setterda balansni yangilang. Test: Pul qo‘shish va yechish operatsiyalari.
2. **Talaba kartasi**: Student sinfini yarating. Private: ism, yosh, baho (double). Konstruktor ism va yoshni oladi. Getter/setter bahoni boshqaradi (bahoni 0-5 oraliqda cheklang). This yordamida konstruktor ichida bahoni 0 ga o‘rnating. Test: Bir nechta talaba obyekti yarating va baholarni o‘zgartiring.
3. **Kitob kutubxonasi**: Book sinfini yarating. Private: sarlavha, muallif, sahifalar soni. Konstruktor sarlavha va muallifni oladi. Getter/setter sahifalarni o‘zgartiradi (sahifalar 0 dan katta bo‘lsin). This ko‘rsatkichi bilan getterda qiymatni qaytaring. Test: Kutubxonada kitoblarni qo‘shish va o‘chirish.
4. **Mashina modeli**: Car sinfini yarating. Private: model, yil, tezlik (double). Konstruktor model va yilni oladi, tezlikni 0 ga o‘rnating (this bilan). Getter/setter tezlikni boshqaradi (tezlik 0-200 oraliqda). Test: Tezlikni oshirish va pasaytirish, real hayotdagi haydash simulyatsiyasi.
5. **Foydalanuvchi profili**: UserProfile sinfini yarating. Private: username, password (string), age (int). Konstruktor username va age ni oladi, password ni getter/setter orqali o‘rnating (password uzunligi 8+ bo‘lsin). This bilan setterda tekshiruv qo‘ying. Test: Registratsiya va login jarayoni.
6. **Mahsulot savati**: Product sinfini yarating. Private: nom, narx (double), miqdor. Konstruktor nom va narxni oladi. Getter/setter miqdorni boshqaradi (miqdor 0 dan katta). This ko‘rsatkichi bilan konstruktor ichida miqdorni 1 ga o‘rnating. Test: Onlayn do‘konda savatni boshqarish.
7. **Xodim maosh tizimi**: Employee sinfini yarating. Private: ism, lavozim, maosh (double). Konstruktor ism va lavozimni oladi. Getter/setter maoshni o‘zgartiradi (maoshni oshirish faqat 10% gacha). This bilan setterda eski maoshni saqlang. Test: Maoshni hisoblash va yangilash.
8. **O‘yin personaji**: Character sinfini yarating. Private: name, health (int), level. Konstruktor name ni oladi, health ni 100 ga o‘rnating (this bilan). Getter/setter level ni boshqaradi (level 1-10 oraliqda). Test: O‘yinda salomatlikni pasaytirish va level oshirish.
9. **Uy hayvonlari klinikasi**: Pet sinfini yarating. Private: type (string), age, weight (double). Konstruktor type va age ni oladi. Getter/setter weight ni boshqaradi (weight 0 dan katta). This ko‘rsatkichi bilan getterda qiymatni qaytaring. Test: Klinikada hayvonlarni ro‘yxatga olish.
10. **Ob-havo stansiyasi**: WeatherStation sinfini yarating. Private: location, temperature (double), humidity. Konstruktor location ni oladi, temperature ni 0 ga o‘rnating. Getter/setter humidity ni boshqaradi (0-100 oraliqda). This bilan setterda tekshiruv qo‘ying. Test: Real vaqt ob-havo ma’lumotlarini yangilash.
11. **Restoran menyusi**: MenuItem sinfini yarating. Private: name, price (double), category. Konstruktor name va price ni oladi. Getter/setter category ni o‘zgartiradi. This ko‘rsatkichi bilan konstruktor ichida category ni "Default" ga o‘rnating. Test: Restoranda menyuni boshqarish va narxlarni hisoblash.
12. **Sport jamoasi**: TeamMember sinfini yarating. Private: name, position, score (int). Konstruktor name va position ni oladi. Getter/setter score ni boshqaradi (score ni oshirish). This bilan getterda qiymatni qaytaring. Test: Jamoa natijalarini hisoblash.
13. **Onlayn kurs talabasi**: OnlineStudent sinfini yarating. Private: username, course, progress (double). Konstruktor username va course ni oladi. Getter/setter progress ni boshqaradi (0-100 oraliqda). This ko‘rsatkichi bilan setterda progress ni yangilang. Test: Kurs jarayonini kuzatish.
14. **Avtobus yo‘lovchisi**: Passenger sinfini yarating. Private: name, ticketNumber (int), seat. Konstruktor name ni oladi, ticketNumber ni avto-generatsiya qiling (this bilan). Getter/setter seat ni boshqaradi. Test: Avtobusda joylarni band qilish.
15. **Bank kartasi**: CreditCard sinfini yarating. Private: number (string), balance (double), limit. Konstruktor number va limit ni oladi. Getter/setter balance ni boshqaradi (balance limitdan oshmasin). This ko‘rsatkichi bilan balance ni yangilang. Test: Tranzaksiyalarni amalga oshirish va limitni tekshirish.
