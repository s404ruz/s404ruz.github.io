---
title: "DDL va fizik sxema"
course: "malumotlar-bazasi"
kind: "mavzu"
number: 5
slug: "5-mavzu"
notionId: "3c1bf1d8-d31f-808c-b342-de88b20bcc1b"
updated: "2026-12-18T08:15:00.000Z"
---

---

**15 daq — Ma'lumot tiplari:** son, matn, sana-vaqt, katta obyektlar (LOB); to'g'ri tip tanlash — birinchi cheklov

**15 daq — DDL:** CREATE TABLE, ALTER TABLE, DROP TABLE, TRUNCATE; DELETE / TRUNCATE / DROP farqi; schema

**25 daq — Cheklovlar:** PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, CHECK, DEFAULT; nomlangan cheklov; ON DELETE CASCADE / RESTRICT / SET NULL; ON UPDATE siyosati

> Bu blokning asosiy g'oyasi: **cheklov bezak emas, biznes qoidasining oxirgi himoya chizig'i.** Ilova kodidagi tekshiruvni ikkinchi ilova, cron skript yoki qo'lda yozilgan UPDATE chetlab o'tadi — CHECK esa yo'q.

**15 daq — Hisoblanuvchi ustun va JSON:** hisoblanuvchi (generated / virtual) ustun; identity ustun; JSON tipi va uni tekshirish

**10 daq — Fizik sxema:** mantiqiy sxemadan fizik sxemaga o'tish; nomlash qoidalari; DDL skriptni fayl sifatida saqlash

**Ko'nikma:** ER diagramma va normallashtirilgan sxemani to'liq DDL skriptga aylantira olish; har bir biznes qoidasini mos cheklov bilan ifodalay olish.

---

## **Ma'ruza maqsadi**

Ma'ruza oxirida talaba:

1. har bir atribut uchun mos ma'lumot tipini tanlab, tanlovini asoslay oladi;
2. `CREATE`, `ALTER`, `DROP`, `TRUNCATE` buyruqlarini yozadi va `DELETE` / `TRUNCATE` / `DROP` farqini tushuntira oladi;
3. biznes qoidalarini `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL`, `UNIQUE`, `CHECK`, `DEFAULT` cheklovlari bilan ifodalaydi;
4. ota yozuv o'chirilganda nima bo'lishini (`ON DELETE`) loyiha talabiga qarab tanlaydi;
5. identity, hisoblanuvchi (virtual) ustun va JSON ustunini qo'llay oladi;
6. 4-ma'ruzadagi mantiqiy sxemani to'liq, qayta ishga tushiriladigan DDL skriptga aylantira oladi.

**Asosiy tushunchalar**

| Atama                          | Qisqa ta'rif                                                                                             |
| ------------------------------ | -------------------------------------------------------------------------------------------------------- |
| DDL (Data Definition Language) | MB obyektlarini yaratuvchi, o'zgartiruvchi va o'chiruvchi buyruqlar: CREATE, ALTER, DROP, TRUNCATE       |
| Ma'lumot tipi                  | Ustun qanday qiymatlarni saqlashi va ular ustida qanday amallar mumkinligini belgilaydi                  |
| Cheklov (constraint)           | MBBT har bir o'zgarishda avtomatik tekshiradigan qoida                                                   |
| Nomlangan cheklov              | `CONSTRAINT nom ...` bilan nom berilgan cheklov; xato xabari va keyingi o'zgarishlar uchun qulay         |
| Referensial harakat            | Ota yozuv o'chirilganda yoki o'zgarganda bola yozuvlar bilan nima qilinishi: CASCADE, SET NULL, RESTRICT |
| Identity ustun                 | MBBT avtomatik raqam beradigan ustun (surrogat kalit uchun)                                              |
| Hisoblanuvchi (virtual) ustun  | Qiymati boshqa ustunlardan formula bilan hisoblanadigan ustun                                            |
| Sxema (schema)                 | Bitta egaga tegishli obyektlar (jadval, ko'rinish, indeks) to'plami; Oracle'da sxema = foydalanuvchi     |
| Fizik sxema                    | Aniq MBBT uchun tiplar, cheklovlar, nomlar va saqlash parametrlari bilan yozilgan sxema                  |

---

## **Ma'lumot tiplari**

To'g'ri tanlangan tip — **birinchi cheklov**. `DATE` ustuniga "31-fevral" yozib bo'lmaydi, `NUMBER(3)` ga 5000 sig'maydi. Sanani matn sifatida saqlagan jadvalda esa "2026-09-01", "01.09.2026" va "1 sentabr" yonma-yon turadi, ularni na solishtirish, na saralash mumkin.

**Asosiy tiplar (Oracle va boshqa MBBTlar)**

| Guruh                         | Oracle                                                  | MySQL / PostgreSQL                | Qachon ishlatiladi                                        |
| ----------------------------- | ------------------------------------------------------- | --------------------------------- | --------------------------------------------------------- |
| Butun son                     | `NUMBER(10)`, `INTEGER`                                 | `INT`, `BIGINT`                   | ID, soni, kredit                                          |
| Aniq kasr son                 | `NUMBER(12,2)`                                          | `DECIMAL(12,2)` / `NUMERIC(12,2)` | Pul, ball, foiz — aniqlik muhim joyda                     |
| Taqribiy son                  | `BINARY_DOUBLE`                                         | `DOUBLE` / `DOUBLE PRECISION`     | Ilmiy o'lchovlar, koordinatalar                           |
| O'zgaruvchan uzunlikdagi matn | `VARCHAR2(100)`                                         | `VARCHAR(100)`                    | Ism, email, nom                                           |
| Qat'iy uzunlikdagi matn       | `CHAR(2)`                                               | `CHAR(2)`                         | Mamlakat kodi "UZ"                                        |
| Sana                          | `DATE` (sana + soat:daqiqa:soniya)                      | `DATE` (faqat sana)               | Tug'ilgan kun, buyruq sanasi                              |
| Vaqt belgisi                  | `TIMESTAMP`, `TIMESTAMP WITH TIME ZONE`                 | `TIMESTAMP` / `TIMESTAMPTZ`       | Kirish vaqti, tranzaksiya vaqti                           |
| Katta matn                    | `CLOB`                                                  | `TEXT` / `LONGTEXT`               | Maqola, izoh                                              |
| Ikkilik ma'lumot              | `BLOB`                                                  | `BLOB` / `BYTEA`                  | Rasm, PDF (ko'pincha faylni tashqarida saqlash yaxshiroq) |
| Mantiqiy                      | `BOOLEAN` (Oracle 23ai dan), oldin `NUMBER(1)`  • CHECK | `BOOLEAN`                         | Faol/faol emas                                            |
| JSON                          | `JSON` (Oracle 21c dan)                                 | `JSON` / `JSONB`                  | Moslashuvchan tuzilmali ma'lumot                          |

**Tip tanlashning besh qoidasi**

1. **Pul hech qachon** `FLOAT`**/**`DOUBLE`**da emas.** `0.1 + 0.2` ikkilik sanoqda aniq ifodalanmaydi; millionlab operatsiyada tiyinlar "yo'qoladi". Faqat `NUMBER(p,s)` / `DECIMAL`.
2. **Sana — sana tipida.** Matnda emas. Shunda `tugilgan_sana &lt; DATE '2006-01-01'` ishlaydi va noto'g'ri sana kiritilmaydi.
3. **Telefon, pasport, indeks — matn.** Ular ustida arifmetika qilinmaydi, boshida nol yoki `+` bo'lishi mumkin: `VARCHAR2(13)`.
4. **Uzunlik real talabga mos.** `VARCHAR2(4000)` "har ehtimolga" emas: uzunlik ham hujjat va ham cheklov.
5. **Oracle'ning o'ziga xosliklari:** `DATE` vaqtni ham saqlaydi (`WHERE sana = DATE '2026-09-01'` soati 00:00 bo'lmagan qatorlarni topmaydi); bo'sh satr `''` NULL ga aylanadi (2-ma'ruza).

---

## **DDL buyruqlari**

**CREATE TABLE**

```sql
CREATE TABLE fan (
    fan_kodi   VARCHAR2(10)   NOT NULL,
    nomi       VARCHAR2(100)  NOT NULL,
    kredit     NUMBER(2)      NOT NULL,
    CONSTRAINT fan_pk PRIMARY KEY (fan_kodi)
);
```

**ALTER TABLE** — mavjud jadval tuzilishini o'zgartirish:

```sql
ALTER TABLE fan ADD (izoh VARCHAR2(500));                -- ustun qo'shish
ALTER TABLE fan MODIFY (nomi VARCHAR2(150));             -- tip yoki uzunlikni o'zgartirish
ALTER TABLE fan RENAME COLUMN izoh TO tavsif;            -- nomini o'zgartirish
ALTER TABLE fan DROP COLUMN tavsif;                      -- ustunni o'chirish
ALTER TABLE fan ADD CONSTRAINT fan_kredit_ck CHECK (kredit BETWEEN 1 AND 10);
ALTER TABLE fan RENAME TO kurs;                          -- jadval nomini o'zgartirish
```

**DROP TABLE** — jadvalni tuzilishi, ma'lumoti, indekslari va cheklovlari bilan o'chiradi. Oracle'da jadval avval "savat"ga (recycle bin) tushadi va `FLASHBACK TABLE fan TO BEFORE DROP` bilan qaytarilishi mumkin; `PURGE` bilan o'chirilsa, qaytmaydi. Agar jadvalga FK orqali boshqa jadval havola qilsa, `DROP TABLE guruh CASCADE CONSTRAINTS` kerak bo'ladi.

**TRUNCATE TABLE** — barcha qatorlarni tezda o'chiradi, tuzilma qoladi.

**DELETE, TRUNCATE va DROP farqi**

| Mezon                      | `DELETE FROM t`                           | `TRUNCATE TABLE t`             | `DROP TABLE t`                        |
| -------------------------- | ----------------------------------------- | ------------------------------ | ------------------------------------- |
| Turi                       | DML                                       | DDL                            | DDL                                   |
| Nimani o'chiradi           | Tanlangan yoki barcha qatorlar            | Barcha qatorlar                | Jadvalning o'zini                     |
| `WHERE` bilan              | Ha                                        | Yo'q                           | Yo'q                                  |
| `ROLLBACK` bilan qaytadimi | Ha                                        | Oracle'da yo'q                 | Yo'q (faqat flashback / zaxira nusxa) |
| Tezlik                     | Har qatorni alohida, jurnal yozadi, sekin | Bloklarni bo'shatadi, juda tez | Tez                                   |
| Triggerlar ishlaydimi      | Ha                                        | Yo'q                           | Yo'q                                  |
| Tuzilma qoladimi           | Ha                                        | Ha                             | Yo'q                                  |

> 💡 **Muhim farq:** Oracle va MySQL'da har bir DDL buyrug'i oldin **yashirin COMMIT** bajaradi: tranzaksiya ichida `DELETE` qilib, keyin `CREATE TABLE` yozsangiz, `DELETE` ham qaytarib bo'lmaydigan bo'lib qoladi. PostgreSQL'da esa DDL tranzaksion: `BEGIN; DROP TABLE ...; ROLLBACK;` jadvalni qaytaradi (12-ma'ruza).

**Sxema (schema)**

Sxema — bir egaga tegishli obyektlar nomlar fazosi. Bir MBda `hr.employees` va `talaba_db.employees` nomli ikki xil jadval bo'lishi mumkin.

- **Oracle:** sxema = foydalanuvchi. `CREATE USER talaba_db ...` yaratilganda bir xil nomli sxema paydo bo'ladi. Live SQL dagi `HR` namuna sxemasi shunday.
- **PostgreSQL:** sxema foydalanuvchidan alohida: `CREATE SCHEMA universitet;`
- **MySQL:** "schema" va "database" sinonim.

Boshqa sxemadagi jadvalga to'liq nom bilan murojaat qilinadi: `SELECT * FROM hr.employees;`

---

## **Cheklovlar**

**Olti asosiy cheklov**

| Cheklov       | Qoida                                                               | Universitet misoli            |
| ------------- | ------------------------------------------------------------------- | ----------------------------- |
| `PRIMARY KEY` | Yagona + NOT NULL; jadvalda bitta                                   | `talaba_id`                   |
| `FOREIGN KEY` | Qiymat ota jadvalda mavjud yoki NULL                                | `talaba.guruh_id → guruh`     |
| `NOT NULL`    | Qiymat majburiy                                                     | Talabaning ismi               |
| `UNIQUE`      | Takrorlanmaydi (NULL lar bundan mustasno)                           | Pasport, email                |
| `CHECK`       | Mantiqiy shart TRUE yoki UNKNOWN bo'lishi kerak                     | `ball BETWEEN 0 AND 100`      |
| `DEFAULT`     | Qiymat berilmasa qo'yiladigan qiymat (qat'iy aytganda cheklov emas) | `qayd_sanasi DEFAULT SYSDATE` |

> 💡 **CHECK va NULL:** `CHECK` faqat FALSE bo'lganda xato beradi. `CHECK (ball BETWEEN 0 AND 100)` bo'lsa ham `ball = NULL` kiritiladi, chunki shart UNKNOWN. Qiymat majburiy bo'lsa, qo'shimcha `NOT NULL` kerak.

**Ustun darajasida va jadval darajasida yozish**

```sql
CREATE TABLE talaba (
    talaba_id  NUMBER        CONSTRAINT talaba_pk PRIMARY KEY,         -- ustun darajasida
    email      VARCHAR2(100) CONSTRAINT talaba_email_uk UNIQUE,
    fish       VARCHAR2(100) NOT NULL,
    guruh_id   NUMBER        NOT NULL,
    holat      VARCHAR2(10)  DEFAULT 'faol' NOT NULL,
    CONSTRAINT talaba_holat_ck CHECK (holat IN ('faol', 'akademik', 'chetlashgan')),
    CONSTRAINT talaba_guruh_fk FOREIGN KEY (guruh_id) REFERENCES guruh (guruh_id)  -- jadval darajasida
);
```

Bir nechta ustunga tegishli cheklov (kompozit PK, ikki ustunni solishtiruvchi CHECK) faqat jadval darajasida yoziladi:

```sql
CONSTRAINT semestr_sana_ck CHECK (tugash_sana > boshlanish_sana)
```

**Nomlangan cheklov — nima uchun kerak?** Nom berilmasa, Oracle `SYS_C0012345` kabi nom beradi. Xato xabarida `ORA-02290: check constraint (TALABA_DB.SYS_C0012345) violated` ko'rinadi va qaysi qoida buzilgani noma'lum. Nomlangan bo'lsa: `(TALABA_DB.TALABA_HOLAT_CK)` — darhol tushunarli. Shuningdek, cheklovni o'chirish yoki vaqtincha o'chirib qo'yish uchun ham nomi kerak:

```sql
ALTER TABLE talaba DISABLE CONSTRAINT talaba_holat_ck;   -- katta import vaqtida
ALTER TABLE talaba ENABLE  CONSTRAINT talaba_holat_ck;   -- qayta yoqilganda mavjud qatorlar tekshiriladi
```

Tavsiya etilgan nomlash: `jadval_ustun_tur`, bunda tur: `pk`, `fk`, `uk`, `ck`.

**Referensial harakatlar: ota yozuv o'chirilganda nima bo'ladi?**

| Variant                  | Ma'nosi                                            | Qachon tanlanadi                                                    | Oracle'da                                     |
| ------------------------ | -------------------------------------------------- | ------------------------------------------------------------------- | --------------------------------------------- |
| `RESTRICT` / `NO ACTION` | Bola yozuv bor ekan, ota o'chirilmaydi (ORA-02292) | Standart va eng xavfsiz: tasodifiy ommaviy o'chirishdan himoya      | Standart xatti-harakat; kalit so'z yozilmaydi |
| `ON DELETE CASCADE`      | Ota bilan birga barcha bolalar o'chadi             | Bola otasiz ma'nosiz: buyurtma → buyurtma qatorlari, bino → xonalar | Bor                                           |
| `ON DELETE SET NULL`     | Bolalarda FK NULL ga aylanadi                      | Bog'lanish ixtiyoriy: o'qituvchi ketdi, fan "o'qituvchisiz" qoladi  | Bor                                           |

```sql
CREATE TABLE qayd (
    talaba_id NUMBER       NOT NULL,
    fan_kodi  VARCHAR2(10) NOT NULL,
    semestr   NUMBER(1)    NOT NULL,
    ball      NUMBER(3),
    CONSTRAINT qayd_pk        PRIMARY KEY (talaba_id, fan_kodi, semestr),
    CONSTRAINT qayd_talaba_fk FOREIGN KEY (talaba_id) REFERENCES talaba (talaba_id) ON DELETE CASCADE,
    CONSTRAINT qayd_fan_fk    FOREIGN KEY (fan_kodi)  REFERENCES fan (fan_kodi),     -- RESTRICT
    CONSTRAINT qayd_ball_ck   CHECK (ball BETWEEN 0 AND 100)
);
```

Bu yerda talaba o'chirilsa, uning baholari ham o'chadi; lekin baholari bor fanni o'chirib bo'lmaydi.

> **CASCADE ehtiyotkorlik bilan:** bitta `DELETE FROM fakultet WHERE ...` zanjir bo'ylab guruhlar, talabalar, baholarni o'chirib yuborishi mumkin. Muhim ma'lumotlar uchun ko'pincha o'chirish o'rniga "yumshoq o'chirish" (`holat = 'chetlashgan'`) ishlatiladi.

**ON UPDATE siyosati.** SQL standarti, PostgreSQL va MySQL `ON UPDATE CASCADE` ni qo'llaydi: ota kaliti o'zgarsa, bolalardagi FK ham o'zgaradi. **Oracle'da ON UPDATE bandi yo'q**: PK ni yangilash, agar unga havola qiluvchi bola qatorlar bo'lsa, rad etiladi. Bu 2-ma'ruzadagi "PK barqaror bo'lishi kerak" qoidasining yana bir sababi: surrogat kalit hech qachon o'zgarmaydi, demak ON UPDATE kerak ham bo'lmaydi.

**Nima uchun cheklov ilova kodida emas, MBda?**

| Ilova kodidagi tekshiruv                                                                 | MB dagi cheklov                                                            |
| ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Faqat shu ilova orqali kelgan ma'lumotni tekshiradi                                      | Har qanday manbani: ikkinchi ilova, import skripti, qo'lda yozilgan UPDATE |
| Ikki parallel so'rov bir vaqtda tekshiruvdan o'tib ketishi mumkin (ikkita bir xil email) | UNIQUE parallel holatda ham kafolatlanadi                                  |
| Dasturchi almashsa, qoida unutilishi mumkin                                              | Qoida sxemada yozilgan va hujjatlashtirilgan                               |

Ilovada ham tekshirish kerak (foydalanuvchiga chiroyli xabar uchun), lekin **oxirgi himoya chizig'i** — MB.

---

## **Identity, hisoblanuvchi ustun va JSON**

**Identity ustun** (surrogat kalit uchun):

```sql
CREATE TABLE guruh (
    guruh_id    NUMBER GENERATED ALWAYS AS IDENTITY,      -- qiymatni faqat MBBT beradi
    nomi        VARCHAR2(20) NOT NULL,
    qabul_yili  NUMBER(4)    NOT NULL,
    CONSTRAINT guruh_pk      PRIMARY KEY (guruh_id),
    CONSTRAINT guruh_nomi_uk UNIQUE (nomi)
);
INSERT INTO guruh (nomi, qabul_yili) VALUES ('KI-24-01', 2024);   -- guruh_id = 1
```

- `GENERATED ALWAYS` — qo'lda qiymat berib bo'lmaydi (xato beradi);
- `GENERATED BY DEFAULT` — berilmasa avtomatik, berilsa o'sha qiymat (ma'lumot ko'chirishda qulay);
- Oracle 12c dan oldin `SEQUENCE` + trigger ishlatilgan; MySQL'da `AUTO_INCREMENT`.

**Hisoblanuvchi (virtual) ustun** — 3-ma'ruzadagi hosilaviy atributni saqlamasdan, lekin jadvalda ko'rsatish usuli:

```sql
CREATE TABLE kontrakt (
    talaba_id    NUMBER       PRIMARY KEY,
    summa        NUMBER(12,2) NOT NULL,
    chegirma_foiz NUMBER(3)   DEFAULT 0 NOT NULL CHECK (chegirma_foiz BETWEEN 0 AND 100),
    tolanadigan  NUMBER(12,2) GENERATED ALWAYS AS (summa * (100 - chegirma_foiz) / 100) VIRTUAL
);
SELECT summa, chegirma_foiz, tolanadigan FROM kontrakt;
```

`tolanadigan` diskda saqlanmaydi, har o'qishda hisoblanadi va hech qachon eskirmaydi. Unga indeks ham qo'yish mumkin. (MySQL va PostgreSQL'da `GENERATED ALWAYS AS (...) STORED` — hisoblab saqlanadigan variant ham bor.)

**JSON tipi** (4-ma'ruzadagi muhokamaning amaliy tomoni):

```sql
CREATE TABLE talaba_profil (
    talaba_id   NUMBER PRIMARY KEY REFERENCES talaba (talaba_id),
    sozlamalar  JSON                               -- Oracle 21c+; MBBT faqat to'g'ri JSON ni qabul qiladi
);

INSERT INTO talaba_profil VALUES (1, '{"til": "uz", "mavzu": "tungi"}');
INSERT INTO talaba_profil VALUES (2, '{til: uz');            -- xato: JSON noto'g'ri

SELECT talaba_id, JSON_VALUE(sozlamalar, '$.til') AS til
FROM   talaba_profil;
```

Eski Oracle versiyalarida: `sozlamalar CLOB CHECK (sozlamalar IS JSON)`. JSON ustuni ham sxemadagi bir qaror: unda nima saqlanishini hujjatlashtiring.

---

## **Mantiqiy sxemadan fizik sxemaga**

**O'tish bosqichlari**

1. Har bir mantiqiy jadval va atribut uchun tip va uzunlik tanlang.
2. PK larni belgilang: surrogat bo'lsa identity, tabiiy kalitlar UNIQUE.
3. Har bir 1:M va M:M dan FK larni yozing, `ON DELETE` harakatini tanlang.
4. Majburiy atributlar — `NOT NULL`; domen qoidalari — `CHECK`; standart qiymatlar — `DEFAULT`.
5. Hosilaviy atributlarni virtual ustun yoki so'rov sifatida qoldiring.
6. Nomlash qoidalarini qo'llang va skriptni faylga yozing.

**Nomlash qoidalari**

- `snake_case`, lotin harflari, apostrofsiz: `oqituvchi`, `tugilgan_sana`.
- Jadval nomlari bir xil uslubda (hammasi birlikda: `talaba`, `fan`, `qayd`).
- Kalitlar: `jadval_id`; FK ota jadvaldagi PK nomini takrorlaydi: `guruh_id`.
- Zaxiralangan so'zlardan qoching: `date`, `order`, `user`, `level`, `number`.
- Qo'shtirnoqli nomlardan qoching: Oracle'da `"Talaba"` deb yaratilgan jadvalga har safar aynan shunday murojaat qilish kerak bo'ladi; qo'shtirnoqsiz nomlar katta harfga aylantiriladi (`TALABA`).

**DDL skript fayl sifatida**

Sxema qo'lda, konsolda emas, **faylda** (`01_schema.sql`) yoziladi va Git'da saqlanadi. Skript boshidan oxirigacha qayta ishga tushirilishi kerak: avval bolalar o'chiriladi, keyin otalar; yaratish esa teskari tartibda.

```sql
-- 01_schema.sql : Universitet MB, Oracle 23ai (Live SQL / FreeSQL)
-- Oracle 23ai: IF EXISTS jadval hali yo'q bo'lsa xato bermaydi (eski versiyalarda bu qatorlarni olib tashlang)
DROP TABLE IF EXISTS qayd   CASCADE CONSTRAINTS PURGE;
DROP TABLE IF EXISTS talaba CASCADE CONSTRAINTS PURGE;
DROP TABLE IF EXISTS fan    CASCADE CONSTRAINTS PURGE;
DROP TABLE IF EXISTS guruh  CASCADE CONSTRAINTS PURGE;

CREATE TABLE guruh (
    guruh_id    NUMBER GENERATED ALWAYS AS IDENTITY,
    nomi        VARCHAR2(20)  NOT NULL,
    kurator     VARCHAR2(100) NOT NULL,
    qabul_yili  NUMBER(4)     NOT NULL,
    CONSTRAINT guruh_pk      PRIMARY KEY (guruh_id),
    CONSTRAINT guruh_nomi_uk UNIQUE (nomi),
    CONSTRAINT guruh_yil_ck  CHECK (qabul_yili BETWEEN 2000 AND 2100)
);

CREATE TABLE fan (
    fan_kodi  VARCHAR2(10)  NOT NULL,
    nomi      VARCHAR2(100) NOT NULL,
    kredit    NUMBER(2)     NOT NULL,
    CONSTRAINT fan_pk        PRIMARY KEY (fan_kodi),
    CONSTRAINT fan_kredit_ck CHECK (kredit BETWEEN 1 AND 10)
);

CREATE TABLE talaba (
    talaba_id      NUMBER GENERATED ALWAYS AS IDENTITY,
    pasport        VARCHAR2(9)   NOT NULL,
    email          VARCHAR2(100) NOT NULL,
    fish           VARCHAR2(100) NOT NULL,
    tugilgan_sana  DATE          NOT NULL,
    guruh_id       NUMBER        NOT NULL,
    holat          VARCHAR2(12)  DEFAULT 'faol' NOT NULL,
    CONSTRAINT talaba_pk         PRIMARY KEY (talaba_id),
    CONSTRAINT talaba_pasport_uk UNIQUE (pasport),
    CONSTRAINT talaba_email_uk   UNIQUE (email),
    CONSTRAINT talaba_email_ck   CHECK (email LIKE '%@%.%'),
    CONSTRAINT talaba_holat_ck   CHECK (holat IN ('faol', 'akademik', 'chetlashgan')),
    CONSTRAINT talaba_guruh_fk   FOREIGN KEY (guruh_id) REFERENCES guruh (guruh_id)
);

CREATE TABLE qayd (
    talaba_id    NUMBER       NOT NULL,
    fan_kodi     VARCHAR2(10) NOT NULL,
    semestr      NUMBER(1)    NOT NULL,
    ball         NUMBER(3),
    qayd_sanasi  DATE         DEFAULT SYSDATE NOT NULL,
    CONSTRAINT qayd_pk         PRIMARY KEY (talaba_id, fan_kodi, semestr),
    CONSTRAINT qayd_talaba_fk  FOREIGN KEY (talaba_id) REFERENCES talaba (talaba_id) ON DELETE CASCADE,
    CONSTRAINT qayd_fan_fk     FOREIGN KEY (fan_kodi)  REFERENCES fan (fan_kodi),
    CONSTRAINT qayd_semestr_ck CHECK (semestr BETWEEN 1 AND 8),
    CONSTRAINT qayd_ball_ck    CHECK (ball BETWEEN 0 AND 100)
);
```

**Natijani ma'lumotlar lug'atidan tekshirish** (1-ma'ruzadagi metama'lumot):

```sql
SELECT table_name, constraint_name, constraint_type, search_condition
FROM   user_constraints
WHERE  table_name IN ('GURUH', 'FAN', 'TALABA', 'QAYD')
ORDER  BY table_name, constraint_type;
-- constraint_type: P = PRIMARY KEY, R = FOREIGN KEY, U = UNIQUE, C = CHECK / NOT NULL
```

Ishlab turgan bazaga o'zgarishni qanday xavfsiz kiritish (migratsiya, sxemani versiyalash, "avval ustun qo'shish → to'ldirish → NOT NULL qilish" naqshi) 14-ma'ruzada ko'riladi.

---

## **Xulosa**

- To'g'ri ma'lumot tipi — birinchi cheklov: pul `NUMBER(p,s)` da, sana `DATE` da, telefon matnda.
- DDL: `CREATE`, `ALTER`, `DROP`, `TRUNCATE`. `DELETE` — DML va qaytariladi; `TRUNCATE` va `DROP` — DDL; Oracle'da DDL yashirin COMMIT qiladi.
- Olti cheklov (PK, FK, NOT NULL, UNIQUE, CHECK, DEFAULT) biznes qoidalarini MB darajasida kafolatlaydi; ularga nom bering.
- `ON DELETE`: standart RESTRICT, ehtiyotkorlik bilan CASCADE, ixtiyoriy bog'lanishda SET NULL. Oracle'da ON UPDATE yo'q — PK barqaror bo'lishi kerak.
- Identity — surrogat kalit uchun, virtual ustun — hosilaviy atribut uchun, JSON — moslashuvchan tuzilma uchun.
- Fizik sxema qayta ishga tushiriladigan, nomlash qoidalariga amal qilgan skript faylda saqlanadi.

## **Nazorat savollari**

1. Nima uchun to'g'ri tip tanlash "birinchi cheklov" deyiladi?
2. Pulni nima uchun `FLOAT` da saqlab bo'lmaydi?
3. Oracle'dagi `DATE` tipining boshqa MBBTlardan farqi nimada va bu qanday xatoga olib keladi?
4. `DELETE`, `TRUNCATE` va `DROP` farqini kamida to'rt mezon bo'yicha ayting.
5. "DDL yashirin COMMIT qiladi" nimani anglatadi?
6. Oracle, PostgreSQL va MySQL da "sxema" tushunchasi qanday farqlanadi?
7. Olti asosiy cheklovni sanang va har biriga misol keltiring.
8. `CHECK (ball BETWEEN 0 AND 100)` bo'lsa, NULL ball kiritiladimi? Nima uchun?
9. Cheklovga nom berish nima uchun foydali?
10. `ON DELETE CASCADE`, `SET NULL` va RESTRICT qachon tanlanadi? Har biriga misol keltiring.
11. Nima uchun Oracle'da ON UPDATE CASCADE kerak bo'lmaydi?
12. `GENERATED ALWAYS` va `GENERATED BY DEFAULT AS IDENTITY` farqi nimada?
13. Virtual ustun hosilaviy atributni saqlashdan nimasi bilan yaxshi?

## **Test savollari**

1. Pul summasini saqlash uchun eng to'g'ri tip qaysi? A) `FLOAT`   B) `NUMBER(12,2)`   C) `VARCHAR2(20)`   D) `BINARY_DOUBLE`
2. Telefon raqami uchun eng mos tip? A) `NUMBER(12)`   B) `VARCHAR2(13)`   C) `DATE`   D) `BLOB`
3. Qaysi buyruq DML hisoblanadi? A) `TRUNCATE`   B) `DROP`   C) `DELETE`   D) `ALTER`
4. Jadval tuzilishini saqlagan holda barcha qatorlarni eng tez o'chiradigan buyruq? A) `DELETE`   B) `TRUNCATE`   C) `DROP`   D) `ALTER`
5. Qaysi buyruqda `WHERE` ishlatish mumkin? A) `DELETE`   B) `TRUNCATE`   C) `DROP`   D) `CREATE`
6. Mavjud jadvalga ustun qo'shish buyrug'i? A) `UPDATE TABLE`   B) `ALTER TABLE ... ADD`   C) `INSERT COLUMN`   D) `MODIFY TABLE`
7. Qaysi cheklov ustunda takroriy qiymatlarni taqiqlaydi, lekin NULL ga ruxsat beradi? A) `PRIMARY KEY`   B) `UNIQUE`   C) `NOT NULL`   D) `CHECK`
8. `CHECK (ball &gt;= 0)` bo'lgan ustunga NULL kiritilsa nima bo'ladi? A) Xato   B) Qabul qilinadi   C) 0 ga aylanadi   D) Jadval bloklanadi
9. Ota yozuv o'chirilganda bolalari ham o'chishi uchun? A) `ON DELETE SET NULL`   B) `ON DELETE CASCADE`   C) `ON DELETE RESTRICT`   D) `DEFAULT`
10. Bola yozuvlari bor ota yozuvni o'chirishga urinish (standart holat) Oracle'da qanday xato beradi? A) ORA-00001   B) ORA-02291   C) ORA-02292   D) ORA-01400
11. Oracle'da qaysi referensial band mavjud emas? A) `ON DELETE CASCADE`   B) `ON DELETE SET NULL`   C) `ON UPDATE CASCADE`   D) `REFERENCES`
12. Qiymati boshqa ustunlardan formula bilan hisoblanadigan, diskda saqlanmaydigan ustun? A) Identity   B) Virtual ustun   C) Sequence   D) Indeks
13. `GENERATED ALWAYS AS IDENTITY` ustuniga qo'lda qiymat berilsa? A) Qabul qilinadi   B) Xato beradi   C) NULL bo'ladi   D) Keyingi raqam bilan almashtiriladi
14. Oracle'da sxema nima? A) Alohida fayl   B) Foydalanuvchiga tegishli obyektlar to'plami   C) Jadvaldagi ustunlar ro'yxati   D) Indeks turi
15. Cheklovga nom berishning asosiy foydasi? A) So'rov tezlashadi   B) Xato xabari tushunarli bo'ladi va uni boshqarish oson   C) Joy tejaladi   D) NULL ga ruxsat beradi
<details>
<summary>Javoblar (ko'rish uchun bosing)</summary>

1–B, 2–B, 3–C, 4–B, 5–A, 6–B, 7–B, 8–B, 9–B, 10–C, 11–C, 12–B, 13–B, 14–B, 15–B.

</details>

## **Mustaqil ish uchun topshiriq**

3–4-ma'ruzalardagi o'z modelingizni (yoki poliklinika misolini) to'liq DDL skriptga aylantiring: kamida 5 jadval, har birida nomlangan PK; kamida bitta kompozit PK, bitta identity, bitta virtual ustun; har bir FK uchun tanlangan `ON DELETE` harakati va uning izohi (skriptda `--` izoh bilan); kamida to'rtta biznes qoidasi `CHECK` orqali. Skriptni Oracle Live SQL da ikki marta ketma-ket ishga tushiring (qayta ishga tushirilishini tekshirish uchun), so'ng har bir cheklovni buzuvchi bittadan `INSERT` yozib, olingan xato kodlarini jadvalga yozing.

## **Adabiyotlar va manbalar**

1. Oracle Database SQL Language Reference. CREATE TABLE: [https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/CREATE-TABLE.html](https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/CREATE-TABLE.html)
2. Oracle Database SQL Language Reference. Data Types: [https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Data-Types.html](https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Data-Types.html)
3. Oracle Database SQL Language Reference. Constraint: [https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/constraint.html](https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/constraint.html)
4. Silberschatz A., Korth H., Sudarshan S. Database System Concepts, 7-nashr, 3-bob va 4.4-bo'lim (Integrity Constraints): [https://db-book.com/slides-dir/](https://db-book.com/slides-dir/)
5. Metanit. Oracle/SQL: jadvallar va cheklovlar: [https://metanit.com/sql/](https://metanit.com/sql/)
6. Beaulieu A. Learning SQL, 3-nashr, 2-bob (Creating and Populating a Database).
7. Allen Teylor. Boshlovchilar uchun SQL. Gold Print Press, 2026.
