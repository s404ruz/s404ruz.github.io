---
title: "Kirish"
subtitle: "MB va MBBT tushunchasi"
course: "malumotlar-bazasi"
kind: "mavzu"
number: 1
slug: "1-mavzu"
notionId: "3c1bf1d8-d31f-8097-a03d-cae89982e82c"
updated: "2026-12-18T08:14:00.000Z"
---

---

**10 daq — Kirish:** ma'lumot, axborot, bilim; ma'lumotlar bazasi; MBBT (DBMS); database va DBMS farqi; MB tizimi tarkibi

**15 daq — Nima uchun MBBT kerak:** fayl tizimi muammolari — ortiqchalik (redundancy), nomuvofiqlik (inconsistency), ma'lumotga bog'liqlik (data dependence); yaxlitlik, atomarlik, parallel kirish, xavfsizlik

**25 daq — Uch bosqichli arxitektura:** ANSI-SPARC; tashqi, konseptual, ichki bosqichlar; mantiqiy ma'lumot mustaqilligi; fizik ma'lumot mustaqilligi; metama'lumot; ma'lumotlar lug'ati

**15 daq — MBBT vazifalari:** so'rovlarni qayta ishlash; tranzaksiyalarni boshqarish; kirishni nazorat qilish; zaxira nusxa va tiklash

**15 daq — Landshaft:** relyatsion MBBT (Oracle, PostgreSQL, MySQL, SQL Server); NoSQL va analitik MBBT; server va o'rnatilgan (embedded) MBBT farqi — SQLite; client–server modeli; DBA, data engineer, data analyst, backend developer rollari

**Ko'nikma:** MBBTga ulana olish, bo'sh sxemada jadval yaratish; berilgan vaziyat uchun fayl yoki baza kerakligini asoslay olish.

---

## **Ma'ruza maqsadi**

Ma'ruza oxirida talaba:

1. ma'lumot, axborot va bilim farqini misol bilan tushuntira oladi;
2. fayllarda ma'lumot saqlash muammolarini sanab, ularni MBBT qanday hal qilishini aytib bera oladi;
3. ma'lumotlar bazasi (MB) va MBBT tushunchalarini farqlaydi;
4. ANSI-SPARC uch bosqichli arxitekturasini chizib, har bir darajani izohlay oladi;
5. mantiqiy va fizik ma'lumot mustaqilligiga misol keltira oladi;
6. asosiy MBBT turlarini va ma'lumotlar bilan ishlovchi to'rt kasb rolini biladi.

**Asosiy tushunchalar**

| Atama                   | Qisqa ta'rif                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------ |
| Ma'lumot (data)         | Qayd etilgan, hali izohlanmagan faktlar: son, matn, sana, rasm                       |
| Axborot (information)   | Kontekst berilgan, qaror qabul qilishga yaraydigan ma'lumot                          |
| Ma'lumotlar bazasi (MB) | O'zaro bog'langan ma'lumotlarning tartiblangan, birgalikda foydalaniladigan to'plami |
| MBBT (DBMS)             | MBni yaratish, saqlash, so'rash, o'zgartirish va himoya qilish uchun dasturiy tizim  |
| Sxema                   | MB tuzilishining tavsifi; kam o'zgaradi                                              |
| Instans (holat)         | Ma'lum bir vaqtda MBda turgan ma'lumotlar; tez-tez o'zgaradi                         |
| Ma'lumot mustaqilligi   | Bir darajadagi sxemani yuqori darajani buzmasdan o'zgartirish imkoniyati             |
| Metadata (katalog)      | Ma'lumot haqidagi ma'lumot: jadvallar, ustunlar, tiplar, cheklovlar ro'yxati         |

---

## **Ma'lumot (Data), axborot (Information) va bilim (Knowledge)**

**Ma'lumot (Data):** Bular quruq, ishlov berilmagan, alohida olinganda ma'no bermaydigan faktlar va raqamlar. Masalan: _39_, _Sardor_.

**Axborot (Information):** Ma'lumotlarga qandaydir ma'no yoki kontekst qo'shilgan holat. Masalan: _Sardorning isitmasi 39 gradus_.

**Bilim (Knowledge):** Axborotni tushunish va uning asosida harakat qilish, tajribaga tayanib qaror qabul qilish. Masalan: _Tana harorati 39 gradus bo'lsa, tezroq isitma tushiruvchi dori ichish va shifokorga ko'rinish kerakligini bilish_.

> Sodda formula: **axborot = ma'lumot + kontekst (ma'no)**.

**DIKW piramidasi.** Bu zanjir axborotshunoslikda Data → Information → Knowledge → Wisdom (donolik) ko'rinishida ifodalanadi. Universitet misolida:

| Pog'ona  | Savol                 | Misol                                                                                  |
| -------- | --------------------- | -------------------------------------------------------------------------------------- |
| Ma'lumot | Nima qayd etilgan?    | `Aliyev`, `56`, `MB`                                                                   |
| Axborot  | Bu nima degani?       | Aliyev "Ma'lumotlar bazasi" fanidan 56 ball oldi                                       |
| Bilim    | Qanday qonuniyat bor? | Amaliyotlarga qatnashmagan talabalar o'rtacha 20 ball kam oladi                        |
| Donolik  | Nima qilish kerak?    | Amaliyotga qatnashishni majburiy qilish va qoldirganlarga qo'shimcha mashg'ulot berish |

MB piramidaning pastki ikki pog'onasini saqlaydi va beradi. Yuqori pog'onalarga SQL so'rovlari, hisobotlar va tahlil orqali chiqiladi. Shu sababli noto'g'ri saqlangan ma'lumotdan to'g'ri bilim chiqmaydi.

---

## **Ma'lumotlar bazasi (Database) va MBBT (DBMS)**

> **Ma'lumotlar bazasi (Database)** — bu ma'lumotlar ma'lum bir tartibda (jadvallar, maydonlar va yozuvlar ko'rinishida) saqlanadigan raqamli "ombor" yoki konteynerdir. Undagi ma'lumotlar o'zaro bog'langan: masalan, universitet MBsida baho ma'lum talabaga va ma'lum fanga tegishli.

**MBBT (DBMS)** — bu ushbu ma'lumotlar bazasini yaratish, tahrirlash, qidirish, zaxiralash va xavfsizligini ta'minlash uchun xizmat qiladigan dasturlar majmuasidir (masalan, Oracle, MySQL, PostgreSQL). Foydalanuvchi va ilova MBga to'g'ridan-to'g'ri emas, MBBT orqali murojaat qiladi.

> 💡 **O'xshatish:** MB — bu kutubxonadagi kitoblar, MBBT esa kutubxonachi. Siz kitobni javondan o'zingiz qidirmaysiz: kutubxonachiga nima kerakligini aytasiz, u topib beradi, kim olganini yozib qo'yadi va yo'qolishiga yo'l qo'ymaydi.

**Ma'lumotlar bazasi tizimi** to'rt qismdan iborat: (1) ma'lumotlarning o'zi (MB); (2) MBBT; (3) ilovalar (HEMIS veb-sayti, mobil ilova, hisobot tizimi); (4) foydalanuvchilar (talaba, o'qituvchi, dekanat xodimi, DBA). Talaba HEMIS'da bahosini ochganda zanjir shunday ishlaydi: foydalanuvchi → ilova → SQL so'rovi → MBBT → diskdagi ma'lumot → MBBT → ilova → ekrandagi jadval.

Kundalik hayotdan misollar: telefondagi kontaktlar (SQLite), Telegram xabarlari, bank kartasi tranzaksiyalari, [my.gov.uz](http://my.gov.uz/) davlat xizmatlari, universitetning HEMIS tizimi.

---

## **Zamonaviy dasturlashda ma'lumotlar bazasining o'rni**

Bugungi kunda har qanday zamonaviy dasturiy ta'minot (veb-saytlar, mobil ilovalar, sun'iy intellekt tizimlari yoki bank dasturlari) ulkan hajmdagi ma'lumotlar bilan ishlaydi. Dasturlashda ma'lumotlar bazasining o'rni beqiyosdir:

- **Ma'lumotlarni xavfsiz va tizimli saqlash**: Ma'lumotlar shunchaki vaqtinchalik xotirada (RAM) emas, balki doimiy xotirada ma'lum bir tartibda saqlanadi.
- **Tezkor qidiruv va qayta ishlash**: Millionlab qatorlar ichidan kerakli ma'lumotni soniyaning ulushlarida topib berish (indekslash mexanizmlari yordamida).
- **Ko'p foydalanuvchili muhitni boshqarish**: Bir vaqtning o'zida minglab foydalanuvchilar bir xil ma'lumotni o'qishi yoki o'zgartirishi jarayonida hech qanday ziddiyat yuzaga kelmasligini ta'minlash.

Agar ma'lumotlar bazalari va ularni boshqarish tizimlari (MBBT) bo'lmaganida, dasturchilar ma'lumotlarni oddiy fayllarda saqlashga majbur bo'lar edilar. Bu esa dasturlash tarixida juda ko'p muammolarga sabab bo'lgan **"Fayl tizimi" (File System)** yondashuvidir.

---

## **Nima uchun MBBT kerak: fayl tizimi muammolari**

Kompyuter texnologiyalarining dastlabki davrlarida ma'lumotlar oddiy fayllarda (masalan, matnli yoki jadval ko'rinishidagi fayllar) saqlangan. Bugun ham bu holat Excel jadvallarida takrorlanadi. Ammo tizimlar kengayishi bilan bu usul o'zini oqlamadi. MBBT ushbu muammolarni hal qilish uchun yaratilgan. Keling, ushbu muammolarni alohida tahlil qilamiz:

**A. Ortiqchalik (Data Redundancy) — ma'lumotlarning takrorlanishi**

- **Muammo mohiyati**: Fayl tizimida har bir dastur yoki tashkilot bo'limi o'ziga kerakli ma'lumotlarni alohida fayllarda saqlaydi. Natijada, ayni bir xil ma'lumotlar tizimning turli burchaklarida qayta-qayta yoziladi va saqlanadi.
- **Hayotiy misol**: Universitetda "Kutubxona bo'limi" va "Talabalar bo'limi" mavjud. Fayl tizimida har bir bo'lim alohida fayl ishlatadi. Kutubxona faylida ham talaba **`Aliyev Vali`**ning ismi, telefon raqami va manzili yozilgan. Talabalar bo'limi faylida ham xuddi shu ma'lumotlar mavjud. Ma'lumot ikki marta saqlanmoqda.
- **Oqibati**: Kompyuter xotirasi (hard drive) keraksiz band bo'ladi, resurslar isrof qilinadi va keyingi muammo — nomuvofiqlikka yo'l ochiladi.
- **MBBT qanday hal qiladi**: MBBT ma'lumotlarni markazlashtiradi. **Normallashtirish (Normalization)** qoidalari orqali ma'lumotlar faqat bir marta (bitta jadvalda) saqlanadi. Boshqa jadvallar esa unga havola (kalitlar) orqali bog'lanadi.

**B. Nomuvofiqlik (Data Inconsistency) — ma'lumotlarning mos kelmasligi**

- **Muammo mohiyati**: Bu to'g'ridan-to'g'ri ortiqchalik (redundancy) tufayli yuzaga keladigan muammodir. Agar ayni bir ma'lumot bir nechta faylda takrorlansa va o'sha ma'lumot o'zgarganda faqat bitta faylda yangilanib, boshqasida unutilsa, ma'lumotlar bir-biriga zid bo'lib qoladi.
- **Hayotiy misol**: Yuqoridagi universitet misolida, talaba **`Aliyev Vali`** telefon raqamini o'zgartirdi va bu haqda talabalar bo'limiga ma'lum qildi. Talabalar bo'limi o'z faylini yangiladi. Ammo kutubxona bo'limi bundan bexabar qoldi va ularning faylida eski raqam qoldi. Endi tizimda bitta talaba uchun ikki xil telefon raqami mavjud.
- **Oqibati**: Tizim ishonchsiz bo'lib qoladi, ma'lumotlarning haqiqiyligi yo'qoladi. Qaysi raqam to'g'ri ekanini dastur ham, inson ham bila olmaydi.
- **MBBT qanday hal qiladi**: MBBT **ma'lumotlar yaxlitligini (Data Integrity)** kafolatlaydi. Ma'lumot markaziy bazada bir marta o'zgartirilishi bilan, unga bog'langan barcha bo'limlar avtomatik ravishda eng so'nggi va to'g'ri ma'lumotni ko'radi. Shuningdek, MBBT **tranzaksiyalar (ACID xususiyatlari)** orqali ma'lumotlar o'zgarishi paytida xatolik yuz bersa, tizimni eski barqaror holatiga qaytaradi.

**C. Ma'lumotga bog'liqlik (Data Dependence)**

- **Muammo mohiyati**: Fayl tizimida ma'lumotlarning jismoniy tuzilishi (fayl formati, ma'lumot turi, ustunlar ketma-ketligi va uzunligi) to'g'ridan-to'g'ri ularni o'qiydigan amaliy dastur kodining ichiga yozilgan bo'ladi.
- **Hayotiy misol**: Dasturingiz matnli fayldan talabalar ma'lumotini o'qiyotganda, "birinchi 20 ta belgi — ism, keyingi 10 ta belgi — telefon raqami" deb qat'iy dasturlangan. Agar ma'lumotlar formatida kichik o'zgarish bo'lsa (masalan, telefon raqami uchun 10 emas, 13 ta belgi kerak bo'lsa: +998…), dastur ma'lumotni to'g'ri o'qiy olmaydi va ishdan chiqadi.
- **Oqibati**: Agar ma'lumotlar saqlanish formatini o'zgartirmoqchi bo'lsangiz, shu fayl bilan ishlaydigan **barcha amaliy dasturlarni qaytadan yozish yoki o'zgartirish** kerak bo'ladi. Bu juda ko'p vaqt va xarajat talab qiladi.
- **MBBT qanday hal qiladi**: MBBT **ma'lumotlarning mustaqilligini (Data Independence)** ta'minlaydi. U ma'lumotlarning jismoniy saqlanish darajasini (fayl ko'rinishida diskda qanday turishi) dastur darajasidan to'liq ajratadi. Dasturchi SQL so'rovi orqali shunchaki so'raydi: **`SELECT ism, telefon FROM talabalar`**. Baza ichida ma'lumotlar qanday tartibda saqlanishi o'zgarsa ham, SQL so'rovi va dastur kodi o'zgarishsiz ishlayveradi.

**D. Boshqa muammolar**

| Muammo                        | Ma'nosi                                                                                    | Universitet misoli                                                                                 |
| ----------------------------- | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| Ma'lumotga kirish qiyinligi   | Har yangi savol uchun yangi dastur yoki qo'lda ishlov kerak                                | "GPA 4 dan yuqori, stipendiya olmaydigan talabalar" ro'yxati uchun ikki faylni qo'lda solishtirish |
| Ma'lumotlarning tarqoqligi    | Ma'lumotlar turli formatdagi turli fayllarda                                               | Biri Excel, biri Word, biri qog'ozda                                                               |
| Yaxlitlik muammolari          | Qoidalar ("ball 0 dan 100 gacha") har dasturda alohida yoziladi yoki umuman tekshirilmaydi | Faylga 150 ball yozib qo'yish mumkin                                                               |
| Atomarlik muammosi            | Amal yarmida uzilsa, ma'lumot chala qoladi                                                 | Pul bir hisobdan yechildi, lekin ikkinchisiga tushmay qoldi (svet o'chdi)                          |
| Parallel kirish anomaliyalari | Ikki kishi bir vaqtda o'zgartirsa, biri ikkinchisining ishini o'chirib yuboradi            | Ikki xodim bir faylni ochib saqladi, oxirgisining nusxasi qoldi                                    |
| Xavfsizlik                    | Faylga kirgan odam hamma narsani ko'radi                                                   | Stipendiya faylini har qanday xodim ko'chirib ketishi mumkin                                       |

**MBBT bu muammolarni qanday hal qiladi va ular qaysi ma'ruzada chuqurroq o'rganiladi:**

| Muammo                       | MBBT yechimi                                                                   | Ma'ruza |
| ---------------------------- | ------------------------------------------------------------------------------ | ------- |
| Ortiqchalik, nomuvofiqlik    | Ma'lumot bir joyda saqlanadi, boshqa jadvallar unga kalit orqali havola qiladi | 2, 4    |
| Kirish qiyinligi             | Deklarativ so'rov tili SQL                                                     | 6–9     |
| Yaxlitlik                    | Cheklovlar: PRIMARY KEY, FOREIGN KEY, CHECK                                    | 2, 5    |
| Atomarlik va parallel kirish | Tranzaksiyalar, ACID                                                           | 12      |
| Xavfsizlik                   | Rollar va huquqlar (GRANT/REVOKE)                                              | 13      |

> Fayl tizimidan farqli o'laroq, **MBBT (DBMS)** dasturchiga ma'lumotlar xavfsizligi, yaxlitligi va tezkorligini o'ylamay, faqat biznes mantiqini (business logic) yozish imkonini beradi. MBBT yuqoridagi barcha muammolarni o'z zimmasiga oladi va zamonaviy dasturlashning eng muhim poydevori hisoblanadi.

---

## **MBBT qanday paydo bo'ldi: qisqa tarix**

| Davr             | Voqea                                                                                                            | Ahamiyati                                                                                                |
| ---------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 1960-yillar      | Fayl tizimlari; Charles Bachman'ning IDS tizimi (tarmoq modeli); IBM IMS (ierarxik model, Apollon dasturi uchun) | Birinchi MBBTlar paydo bo'ldi, lekin so'rov yozish uchun ma'lumotning fizik tuzilishini bilish kerak edi |
| 1970             | Edgar Codd relyatsion model haqidagi maqolasini e'lon qildi                                                      | Ma'lumot jadvallarda, so'rov esa "nima kerak"ni aytadi, "qanday topish"ni emas                           |
| 1970-yillar      | IBM System R (SQL tilining ajdodi SEQUEL) va Berkeley Ingres loyihalari                                          | Relyatsion model amalda ishlashi isbotlandi                                                              |
| 1979             | Oracle birinchi tijoriy SQL MBBTni chiqardi                                                                      | Relyatsion MBBT bozori shakllandi                                                                        |
| 1986             | SQL ANSI standarti qabul qilindi                                                                                 | Turli MBBTlar uchun umumiy til                                                                           |
| 1990-yillar      | Client–server arxitekturasi, ochiq kodli MySQL va PostgreSQL                                                     | MB kichik kompaniyalar va veb-saytlarga ham yetib keldi                                                  |
| 2000–2010-yillar | Google Bigtable, Amazon Dynamo, MongoDB, Cassandra (NoSQL)                                                       | Gorizontal masshtablash va moslashuvchan sxema                                                           |
| 2010–2020-yillar | Bulutli MBlar, analitik ustunli tizimlar, vektor qidiruv                                                         | MB xizmat sifatida (DBaaS) va sun'iy intellekt ilovalari                                                 |

Har bir yangi avlod oldingisining muammosini hal qilish uchun paydo bo'lgan. Relyatsion model 50 yildan ortiq vaqtdan beri asosiy model bo'lib qolmoqda.

---

## **Sxema va instans**

**Sxema** — MBning tuzilishi: qanday jadvallar, qanday ustunlar, qanday tiplar bor. U kam o'zgaradi. **Instans** — ayni damda MBda turgan ma'lumotlar. U har soniyada o'zgarishi mumkin. Dasturlashdan o'xshatish: `int yosh;` e'loni — sxema, `yosh = 19` — instans.

```sql
-- Sxema (tuzilish), Oracle sintaksisi
CREATE TABLE talaba (
    id        NUMBER PRIMARY KEY,
    fish      VARCHAR2(100) NOT NULL,
    guruh     VARCHAR2(20),
    telefon   VARCHAR2(20)
);

-- Instans (ayni damdagi ma'lumot)
INSERT INTO talaba VALUES (1, 'Aliyev Vali', 'KI-24-01', '+998901234567');
```

---

## **ANSI-SPARC uch bosqichli arxitekturasi**

Arxitekturaning ildizi 1971-yildagi CODASYL DBTG hisobotiga borib taqaladi: unda sxema va subsxemadan iborat ikki bosqichli yondashuv taklif etilgan. 1972-yilda ANSI (American National Standards Institute) huzuridagi SPARC (Standards Planning and Requirements Committee) qo'mitasi bu masala bo'yicha tadqiqot guruhini tuzdi va guruh 1975-yilgi oraliq hisobotida (yakuniy hisobot 1977-yil) hozirgi uch bosqichli modelni taklif qildi.

Ushbu arxitekturaning asosiy maqsadi foydalanuvchi ilovalarini fizik ma'lumotlar bazasidan ajratish hamda foydalanuvchilardan ma'lumotlarni saqlashning murakkab jismoniy tafsilotlarini yashirishdir. Arxitektura ma'lumotlarni turli abstraksiya darajalarida taqdim etuvchi uchta alohida bosqichdan (darajadan) iborat:

- **Tashqi daraja (External Level / View Level):**
    - Bu **foydalanuvchilarning ko'rinish darajasi** bo'lib, foydalanuvchi ma'lumotlar bazasini qanday tasavvur qilishini belgilaydi.
    - U butun bazani emas, balki aniq bir foydalanuvchi yoki guruh uchun kerakli bo'lgan qisminigina tavsiflaydi (bunga _tashqi sxema_ yoki _user view_ deyiladi). Bunday ko'rinishlar bir nechta bo'lishi mumkin.
    - **Misol:** Universitet moliya bo'limi xodimi faqat talabalarning to'lov kontraktlari haqidagi ma'lumotlarni ko'ra oladi, HR xodimi esa faqat xodimlarning oylik ish haqi fayllari bilan ishlaydi. Talaba esa faqat o'z baholarini ko'radi.
- **Konseptual daraja (Conceptual Level):**
    - Bu **jamoaviy ko'rinish darajasi** bo'lib, u tashqi va ichki darajalar o'rtasida joylashgan.
    - Unda ma'lumotlar bazasida saqlanadigan barcha ma'lumotlar va ularning o'zaro munosabatlari (aloqalari) tavsiflanadi.
    - Ushbu daraja ma'lumotlarning fizik saqlanish tafsilotlarini yashirgan holda, butun bazaning umumiy mantiqiy tuzilishi, mohiyatlar (entities), atributlar, aloqalar, ma'lumotlar turlari, cheklovlar, semantik ma'lumotlar hamda xavfsizlik va yaxlitlik qoidalarini ifodalaydi.
    - **Misol:** Talaba, Guruh, Fan, Baho jadvallari va ular orasidagi bog'lanishlar.
    - Konseptual model amaliy dasturiy ta'minotga ham, apparat vositalariga ham bog'liq emas. U foydalanilayotgan MBBT dasturiy ta'minotiga ham, jismoniy server apparaturasiga ham bo'ysunmaydi.
- **Ichki daraja (Internal Level / Physical Level):**
    - Bu ma'lumotlarning ma'lumotlar bazasidagi **fizik (jismoniy) ifodalanishi** bo'lib, ma'lumotlar jismoniy xotira qurilmalarida qanday saqlanishini tavsiflaydi.
    - Ushbu daraja bevosita MBBT va operatsion tizim tushunchalari (fayllarni boshqarish va saqlash usullari) bilan hamkorlikda ishlaydi.
    - Unda xotira joyini ajratish, yozuvlarni joylashtirish tartibi, indekslar, ma'lumotlarni siqish va shifrlash kabi fizik masalalarga e'tibor qaratiladi.
    - **Misol:** `talaba` jadvali 8 KB lik sahifalarda (bloklarda) saqlanadi; `fish` ustunida B-tree indeks bor.
    - Ichki daraja **MBBT dasturiga bog'liq (software-dependent)** hisoblanadi (chunki MBBT o'zgarsa, ichki sxemani ham yangilash talab etiladi), lekin u jismoniy apparaturadan mustaqildir (hardware-independent).

Darajalar o'rtasida so'rovlar va natijalarni konvertatsiya qilish jarayoni **Mapping (bog'liqlikni proeksiyalash)** deb ataladi. Arxitekturada _tashqi–konseptual bog'liqlik_ (ko'rinishdagi ustun qaysi jadval ustuniga mos kelishi) va _konseptual–ichki bog'liqlik_ (jadval qaysi fayl va sahifalarda turishi) mavjud. Ularni MBBT avtomatik bajaradi.

![](https://miro.medium.com/v2/resize:fit:720/format:webp/1*N43sO8GwZ5SDq10SL4NHdg.png)

**Uch daraja SQL'da qanday ko'rinadi** (Oracle sintaksisi; boshqa relyatsion MBBTlarda ham deyarli bir xil):

```sql
-- Konseptual daraja: jadval va qoida
CREATE TABLE baho (
    talaba_id NUMBER,
    fan_id    NUMBER,
    ball      NUMBER(3) CONSTRAINT baho_ball_chk CHECK (ball BETWEEN 0 AND 100)
);

-- Tashqi daraja: buxgalteriya uchun ko'rinish
CREATE VIEW buxgalteriya_korinishi AS
SELECT fish, guruh FROM talaba;

-- Ichki daraja: indeks (foydalanuvchi buni ko'rmaydi, faqat tezlik o'zgaradi)
CREATE INDEX idx_talaba_fish ON talaba (fish);

-- Metama'lumot: MB o'z sxemasini ham saqlaydi (Oracle ma'lumotlar lug'ati)
SELECT column_name, data_type FROM user_tab_columns WHERE table_name = 'TALABA';
```

**Bir so'rovning uch daraja orqali yo'li.** Buxgalteriya xodimi ilovada "KI-24-01 guruhi talabalari" ro'yxatini ochdi:

1. **Tashqi daraja.** Ilova ko'rinishga so'rov yuboradi: `SELECT fish FROM buxgalteriya_korinishi WHERE guruh = 'KI-24-01'`. Xodim `telefon` ustuni borligini ham bilmaydi.
2. **Tashqi → konseptual.** MBBT ko'rinish ta'rifini ochib, so'rovni asosiy jadvalga aylantiradi: `SELECT fish FROM talaba WHERE guruh = 'KI-24-01'`.
3. **Konseptual → ichki.** MBBT katalogga qaraydi: jadval qaysi fayllarda, `guruh` ustunida indeks bormi. Indeks bo'lsa, faqat kerakli sahifalarni o'qiydi.
4. **Ichki daraja.** Diskdan kerakli bloklar xotiraga o'qiladi, qatorlar ajratiladi.
5. Natija teskari yo'l bilan qaytadi: faqat `fish` ustuni, xodimga ruxsat berilgan ko'rinishda.

Xodim jadval tuzilishini ham, diskdagi fayllarni ham bilishi shart emas. DBA ertaga indeks qo'shsa yoki jadvalni boshqa diskka ko'chirsa, xodimning so'rovi o'zgarmaydi. Bu keyingi bo'limdagi ma'lumot mustaqilligining o'zi.

---

## **Ma'lumotlarning mustaqilligi (Data Independence)**

Ma'lumotlar mustaqilligi — bu ma'lumotlar bazasi tizimining biror-bir quyi bosqichidagi sxemani o'zgartirganda, undan yuqori turgan bosqich sxemasini o'zgartirish talab etilmaslik xususiyatidir.

> 💡 **O'xshatish:** avtomobil haydovchisi rul, pedal va uzatmalar qutisi bilan ishlaydi. Dvigatel benzindan gazga o'tkazilsa ham, haydash usuli o'zgarmaydi. Haydovchi uchun "interfeys" bir xil qoladi.

**Mantiqiy ma'lumotlar mustaqilligi (Logical Data Independence):**

- Bu **konseptual sxemani o'zgartirganda, tashqi sxemalarni (yoki amaliy dasturlarni) o'zgartirmaslik** imkoniyatidir.
- **Misol uchun:** Konseptual darajaga yangi atributlar (ustunlar), yangi ob'ektlar (entities) yoki aloqalarni qo'shish, jadvallarni kengaytirish yoki qisqartirish, ikkita yozuvni bittaga birlashtirish yoki bitta yozuvni ikkiga bo'lish amallari tashqi foydalanuvchi ko'rinishlariga yoki ishlayotgan dasturlarga ta'sir qilmaydi. Masalan, `talaba` jadvaliga `email` ustuni qo'shildi — buxgalteriya ko'rinishi va hisobotlari avvalgidek ishlaydi.
- **Nima uchun erishish qiyin?** Mantiqiy mustaqillikka erishish fizik mustaqillikka qaraganda ancha murakkab. Chunki amaliy dasturlar mantiqiy ma'lumotlar formatiga juda qattiq bog'langan bo'ladi va konseptual tuzilmadagi o'zgarishlar ko'pincha yuqori darajadagi dastur kodini ham o'zgartirishni talab qilib qolishi mumkin. Masalan, jadval ikkiga bo'linsa, eski ilovalar ishlashi uchun VIEW yozish kerak bo'ladi.

**Fizik ma'lumotlar mustaqilligi (Physical Data Independence):**

- Bu **ichki (fizik) sxemani o'zgartirganda, konseptual sxemaga yoki amaliy dasturlar darajasiga ta'sir qilmaslik** imkoniyatidir.
- **Misol uchun:** Ma'lumotlar saqlanadigan yangi qattiq disklarni (HDD dan SSD ga o'tish), ma'lumotlarni saqlash fayl tuzilishini o'zgartirish, boshqa ma'lumotlar tuzilmasiga yoki kirish usullariga (access methods) o'tish, indekslarni o'zgartirish, ma'lumotlarni siqish (compression) yoki xeshlash (hashing) algoritmlarini yangilash, bazaning jismoniy joylashuvini bir diskdan ikkinchisiga (masalan, C diskdan D diskka) ko'chirish.
- Ushbu o'zgarishlarning barchasi jismoniy xotira darajasida amalga oshiriladi va yuqoridagi SQL so'rovlar yoki dastur mantiqini o'zgartirishni talab qilmaydi, shu sababli fizik mustaqillikka erishish mantiqan osonroq kechadi.

Fayl tizimida bunday mustaqillik yo'q: fayl formatiga bitta ustun qo'shilsa, uni o'qiydigan barcha dasturlarni qayta yozish kerak (yuqoridagi C-muammo).

---

**ANSI-SPARC va Data Independence tamoyillarining zamonaviy talqini**

- **Fizik mustaqillik (Physical Data Independence)**: Neon yoki Supabase kabi serverless ma'lumotlar bazalarida jismoniy xotira taqsimoti (ichki daraja) dasturchidan butunlay yashirilgan bo'lib, fizik mustaqillik eng yuqori darajaga yetgan.
- **Mantiqiy mustaqillik (Logical Data Independence)**: Oracle 23ai va MySQL'ning yangi versiyalaridagi JSON Duality Views tizimi bitta relyatsion ma'lumotni ilovaga JSON hujjat ko'rinishida beradi. Mantiqiy darajadagi jadvallar o'zgarganda ham ilova ko'radigan hujjat shakli saqlanib qolishi mumkin, bu esa dastur kodini qayta yozish muammolarini sezilarli darajada kamaytiradi.
- **Metadata va ma'lumotlar lug'ati (Data Dictionary)**: Zamonaviy tizimlarda ma'lumotlar lug'atidagi metama'lumotlar nafaqat MBBT, balki **AI agentlari** tomonidan relyatsion sxemalarni o'qib, xavfsiz va to'g'ri SQL so'rovlarini avtomatik yozish hamda schema o'zgarishlarini boshqarish uchun asosiy tayanch nuqtasi bo'lib xizmat qilmoqda. Shuning uchun jadval va ustunlarga tushunarli nom va izoh berish endi faqat odamlar uchun emas.

---

## **MBBT o'zi qanday aniq vazifalarni bajaradi?**

| Vazifa                                     | Ma'nosi                                                      | Misol                                             |
| ------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------- |
| Ma'lumotni aniqlash                        | Jadval, ustun, tip va qoidalarni yaratish                    | `CREATE TABLE talaba (...)`                       |
| So'rovlarni qayta ishlash                  | SQL so'rovini tahlil qilib, eng tez bajarish yo'lini tanlash | `SELECT` natijasi bir necha millisekundda qaytadi |
| Tranzaksiyalarni boshqarish                | Bir nechta amal yo hammasi bajariladi, yo hech biri          | Pul o'tkazmasi yarmida uzilmaydi                  |
| Parallel kirishni boshqarish               | Ko'p foydalanuvchi bir vaqtda xatosiz ishlaydi               | Mingta talaba bir vaqtda fanga yoziladi           |
| Kirishni nazorat qilish                    | Kim nimani ko'rishi va o'zgartirishi mumkinligini belgilash  | Talaba faqat o'z bahosini ko'radi                 |
| Zaxira nusxa va tiklash                    | Disk buzilsa yoki xato bo'lsa ma'lumotni qaytarish           | Kechagi holatga qaytarish                         |
| Katalogni (ma'lumotlar lug'atini) yuritish | MB o'z tuzilishi haqidagi ma'lumotni ham saqlaydi            | Qaysi jadvalda qaysi ustunlar borligi             |

---

## **MBBT landshafti**

Bugun yuzlab MBBT mavjud. Ularni bir necha mezon bo'yicha guruhlash mumkin.

**Ma'lumot modeli bo'yicha:**

| Model                      | Qisqacha                                         | Misollar                                                |
| -------------------------- | ------------------------------------------------ | ------------------------------------------------------- |
| Relyatsion (SQL)           | Ma'lumot jadvallarda, so'rov tili SQL            | Oracle, PostgreSQL, MySQL, Microsoft SQL Server, SQLite |
| Hujjatli (document)        | JSON-ga o'xshash hujjatlar                       | MongoDB                                                 |
| Kalit–qiymat (key-value)   | Juda tez, oddiy tuzilma, ko'pincha kesh sifatida | Redis                                                   |
| Keng ustunli (wide-column) | Katta hajm, ko'p serverga taqsimlangan           | Apache Cassandra                                        |
| Graf                       | Tugunlar va bog'lanishlar                        | Neo4j                                                   |
| Analitik (ustunli)         | Katta hisobotlar va tahlil uchun                 | ClickHouse, Snowflake                                   |

**Boshqa mezonlar:** ochiq kodli (PostgreSQL, MySQL) va tijoriy (Oracle, SQL Server); tranzaksion (OLTP) va analitik (OLAP) — bu farq 15-ma'ruzada batafsil o'rganiladi.

**Server va o'rnatilgan (embedded) MBBT:**

| Xususiyat        | Client–server MBBT                                                  | O'rnatilgan (embedded) MBBT                                    |
| ---------------- | ------------------------------------------------------------------- | -------------------------------------------------------------- |
| Qanday ishlaydi  | MBBT alohida serverda ishlaydi, ilovalar unga tarmoq orqali ulanadi | MBBT kutubxona sifatida ilova ichida ishlaydi, baza bitta fayl |
| Foydalanuvchilar | Yuzlab va minglab bir vaqtdagi ulanishlar                           | Odatda bitta ilova                                             |
| Misollar         | Oracle, PostgreSQL, MySQL, SQL Server                               | SQLite (Android va iOS ilovalari, brauzerlar)                  |
| Qachon tanlanadi | Ko'p foydalanuvchili tizimlar: HEMIS, bank, onlayn do'kon           | Mobil ilova, kichik desktop dastur, qurilma ichidagi ma'lumot  |

**Client–server modelida** mijoz (ilova, SQL Developer, brauzerdagi Live SQL) so'rov yuboradi, server (MBBT) uni bajaradi va natijani qaytaradi. Bulutli xizmatlar (Oracle Autonomous Database, Amazon RDS) ham shu modelda ishlaydi, faqat serverni provayder boshqaradi.

**Ommaboplik.** DB-Engines reytingida birinchi o'rinlarni Oracle, MySQL, Microsoft SQL Server va PostgreSQL egallab keladi — to'rttasi ham relyatsion. Reyting har oy yangilanadi, darsdan oldin [https://db-engines.com/en/ranking](https://db-engines.com/en/ranking) sahifasini ochib, joriy holatni ko'rsatish tavsiya etiladi.

**Bu fanda qaysi MBBT?** Ma'ruzalar bitta MBBTga bog'lanmagan: tushunchalar barcha relyatsion tizimlar uchun umumiy. SQL misollari Oracle sintaksisida beriladi, chunki amaliy mashg'ulotlar Oracle Live SQL (FreeSQL) da o'tadi; xavfsizlik va integratsiya amaliyotlari WSL dagi MySQL'da bajariladi. Eng ko'p uchraydigan farqlar: matn tipi Oracle'da `VARCHAR2`, boshqalarida `VARCHAR`/`TEXT`; birinchi N qator `FETCH FIRST n ROWS ONLY` va `LIMIT n`.

---

## **Ma'lumotlar bilan ishlovchi kasb rollari**

| Rol                                     | Asosiy vazifasi                                                                                                       | Vositalar                                                  | Fanning eng kerakli mavzulari |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ----------------------------- |
| DBA (ma'lumotlar bazasi administratori) | MBning uzluksiz, tez va xavfsiz ishlashi: o'rnatish, zaxira nusxa, tiklash, huquqlar, monitoring                      | Oracle, PostgreSQL, MySQL, zaxira va monitoring vositalari | 10–13-ma'ruzalar              |
| Data engineer                           | Ma'lumotlarni turli manbalardan yig'ib, tozalab, ombor yoki tahlil tizimiga yetkazadigan "quvurlar" (pipeline) qurish | SQL, Python, ETL vositalari, ClickHouse                    | 5, 9, 15-ma'ruzalar           |
| Data analyst                            | Ma'lumotlardan qonuniyat topish, hisobot va grafiklar orqali qaror uchun dalil berish                                 | SQL, Excel, BI vositalari                                  | 6–9-ma'ruzalar                |
| Backend developer                       | Ilovaning server qismini yozish; MB bilan ilova orqali ishlash, so'rovlarni optimallash                               | SQL, ORM, Python/Java/Go                                   | 5–7, 11, 12, 14-ma'ruzalar    |

> Barcha rollar uchun umumiy asosiy ko'nikma — **SQL**.

---

## **Xulosa**

- Ma'lumot — xom fakt, axborot — ma'noli ma'lumot, bilim — axborot asosidagi qaror.
- MB — bog'langan ma'lumotlar to'plami, MBBT — u bilan ishlash uchun dastur.
- Fayllarda saqlash ortiqchalik, nomuvofiqlik, ma'lumotga bog'liqlik, yaxlitlik, atomarlik, parallel kirish va xavfsizlik muammolariga olib keladi.
- ANSI-SPARC arxitekturasi MBni tashqi, konseptual va ichki darajalarga ajratadi; bu ajratish fizik va mantiqiy ma'lumot mustaqilligini beradi.
- MBBTlar relyatsion, NoSQL va analitik turlarga, client–server va embedded turlarga bo'linadi.

## **Nazorat savollari**

1. Ma'lumot, axborot va bilim farqini o'z misolingiz bilan tushuntiring.
2. MB va MBBT bir xil narsami? Farqini ayting.
3. Fayl tizimida ma'lumot saqlashning beshta muammosini sanang.
4. Ortiqchalik nima uchun nomuvofiqlikka olib keladi?
5. "Atomarlik muammosi"ga hayotiy misol keltiring.
6. Sxema va instans farqi nimada? Qaysi biri tez-tez o'zgaradi?
7. ANSI-SPARC arxitekturasining uch darajasini nomlang va har biriga universitet misolini keltiring.
8. Darajalar orasidagi bog'liqliklarni (mapping) kim bajaradi va nima uchun kerak?
9. Fizik va mantiqiy ma'lumot mustaqilligining farqi nimada? Nima uchun mantiqiy mustaqillikka erishish qiyinroq?
10. MBBT bajaradigan kamida beshta vazifani sanang.
11. Client–server va embedded MBBT farqi nimada? Har biriga misol keltiring.
12. Uchta relyatsion va uchta NoSQL MBBTni nomlang.
13. Data analyst va data engineer vazifalari qanday farqlanadi?

## **Test savollari**

1. Quyidagilardan qaysi biri **axborot**? A) 39   B) Sardor   C) "Sardorning isitmasi 39 gradus"   D) 2026-09-01
2. MBBT nima? A) Ma'lumotlar saqlanadigan qattiq disk   B) MBni yaratish va boshqarish uchun dasturiy tizim   C) Jadval ko'rinishidagi fayl   D) Dasturlash tili
3. Bir ma'lumotning bir nechta faylda takrorlanishi qanday ataladi? A) Atomarlik   B) Ortiqchalik   C) Mustaqillik   D) Instans
4. Pul bir hisobdan yechilib, ikkinchisiga tushmay qolishi qaysi muammoga misol? A) Xavfsizlik   B) Tarqoqlik   C) Atomarlik   D) Ortiqchalik
5. Fayl formati o'zgarganda uni o'qiydigan barcha dasturlarni qayta yozish kerak bo'lishi qanday ataladi? A) Ma'lumotga bog'liqlik   B) Nomuvofiqlik   C) Parallel kirish   D) Normallashtirish
6. ANSI-SPARC arxitekturasi nechta darajadan iborat? A) 2   B) 3   C) 4   D) 5
7. Ma'lumotning diskda qanday saqlanishini qaysi daraja tavsiflaydi? A) Tashqi   B) Konseptual   C) Ichki   D) Foydalanuvchi
8. Butun MBning mantiqiy tuzilishini qaysi daraja tavsiflaydi? A) Tashqi   B) Konseptual   C) Ichki   D) Fizik
9. Tashqi darajada nechta sxema bo'lishi mumkin? A) Faqat bitta   B) Ikkita   C) Bir nechta   D) Umuman bo'lmaydi
10. Ayni damda MBda turgan ma'lumotlar qanday ataladi? A) Sxema   B) Instans   C) Katalog   D) Model
11. Serverni HDD dan SSD ga ko'chirganda ilovalar o'zgarmadi. Bu nimaga misol? A) Mantiqiy mustaqillik   B) Fizik mustaqillik   C) Atomarlik   D) Ortiqchalik
12. Jadvalga yangi ustun qo'shilganda eski hisobotlar ishlashda davom etdi. Bu nimaga misol? A) Mantiqiy mustaqillik   B) Fizik mustaqillik   C) Parallel kirish   D) Yaxlitlik
13. Quyidagilardan qaysi biri relyatsion MBBT **emas**? A) PostgreSQL   B) MySQL   C) MongoDB   D) SQLite
14. Telefon ilovalarida ko'p ishlatiladigan, ilova ichiga o'rnatiladigan MBBT qaysi? A) Oracle   B) SQLite   C) Cassandra   D) SQL Server
15. Zaxira nusxa olish, tiklash va huquqlarni boshqarish kimning asosiy vazifasi? A) Data analyst   B) DBA   C) Dizayner   D) Data scientist
<details>
<summary>Javoblar (ko'rish uchun bosing)</summary>

1–C, 2–B, 3–B, 4–C, 5–A, 6–B, 7–C, 8–B, 9–C, 10–B, 11–B, 12–A, 13–C, 14–B, 15–B.

</details>

## **Mustaqil ish uchun topshiriq**

O'zingiz foydalanadigan bitta ilovani tanlang (Telegram, Payme, HEMIS va boshqalar). Unda qanday ma'lumotlar saqlanishini taxmin qiling va uch darajada tasvirlang: foydalanuvchi nimani ko'radi (tashqi), qanday "jadvallar" bo'lishi mumkin (konseptual), ma'lumot qayerda saqlanadi (ichki). Hajmi: 1 bet.

## **Adabiyotlar va manbalar**

1. Silberschatz A., Korth H., Sudarshan S. Database System Concepts, 7-nashr, 1-bob: [https://db-book.com/slides-dir/](https://db-book.com/slides-dir/)
2. GeeksforGeeks. The Three-Level ANSI-SPARC Architecture: [https://www.geeksforgeeks.org/dbms/the-three-level-ansi-sparc-architecture/](https://www.geeksforgeeks.org/dbms/the-three-level-ansi-sparc-architecture/)
3. DBMS Architecture and Data Independence (ma'ruza PDF): [https://www.gchamirpur.org/pdf/lectures4/Comp202Th-Lecture-5-DBMS-Architecture-and-Data-Independence.pdf](https://www.gchamirpur.org/pdf/lectures4/Comp202Th-Lecture-5-DBMS-Architecture-and-Data-Independence.pdf)
4. TutorialsPoint. Three Level Architecture of Database: [https://www.tutorialspoint.com/article/three-level-architecture-of-database](https://www.tutorialspoint.com/article/three-level-architecture-of-database)
5. DB-Engines Ranking: [https://db-engines.com/en/ranking/](https://db-engines.com/en/ranking/)
6. LearnSQL. Database career: [https://learnsql.com/blog/database-career/](https://learnsql.com/blog/database-career/)
7. Allen Teylor. Boshlovchilar uchun SQL. Gold Print Press, 2026.
