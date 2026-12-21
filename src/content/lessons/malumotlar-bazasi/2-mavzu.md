---
title: "Relyatsion model va kalitlar"
course: "malumotlar-bazasi"
kind: "mavzu"
number: 2
slug: "2-mavzu"
notionId: "3c1bf1d8-d31f-8062-b3cb-d58bbc9ea5f4"
updated: "2026-12-18T08:14:00.000Z"
---

---

**20 daq — Struktura:** relyatsiya, kortej, atribut, domen; relyatsiya sxemasi va nusxasi; daraja (degree), quvvat (cardinality)

**15 daq — Deklarativlik:** SQL nima uchun "qanday olish"ni emas, "nima kerakligi"ni yozadi; to'plamlar mantiqi va sikl mantiqi farqi _(kursning eng muhim g'oyalaridan biri)_

**25 daq — Kalitlar:** super kalit; potensial kalit; asosiy kalit (PK); alternativ kalit; kompozit kalit; tashqi kalit (FK); tabiiy va surrogat kalit

**10 daq — Yaxlitlik:** mohiyat yaxlitligi, murojaat yaxlitligi, domen yaxlitligi

**10 daq — NULL:** NULL nima va nima emas; uch qiymatli mantiq

**Ko'nikma:** berilgan jadvalda barcha potensial kalitlarni topa olish va PK ni asosli tanlash; tabiiy va surrogat kalit orasida qaror qila olish.

---

## **Ma'ruza maqsadi**

Ma'ruza oxirida talaba:

1. relyatsion modelning asosiy tushunchalarini (relyatsiya, kortej, atribut, domen) jadval misolida ko'rsata oladi;
2. relyatsiya sxemasi va nusxasini, daraja va quvvatni farqlaydi;
3. SQL ning deklarativ til ekanini va bu nimani anglatishini sikl bilan solishtirib tushuntira oladi;
4. berilgan jadvalda super kalit, potensial kalit, asosiy va alternativ kalitlarni topa oladi;
5. tabiiy va surrogat kalit orasida asosli tanlov qiladi;
6. uch turdagi yaxlitlik qoidasini va ularni buzadigan amallarni misol bilan ko'rsata oladi;
7. NULL va uch qiymatli mantiq natijasini oldindan ayta oladi.

**Asosiy tushunchalar**

| Atama                           | Qisqa ta'rif                                                                            |
| ------------------------------- | --------------------------------------------------------------------------------------- |
| Ma'lumot modeli                 | Ma'lumot tuzilishi, u ustidagi amallar va qoidalarni tavsiflovchi tushunchalar to'plami |
| Relyatsiya (relation)           | Bir xil tuzilishdagi kortejlar to'plami; amalda — jadval                                |
| Kortej (tuple)                  | Relyatsiyadagi bitta yozuv; amalda — qator                                              |
| Atribut (attribute)             | Relyatsiyaning nomlangan ustuni                                                         |
| Domen (domain)                  | Atribut qabul qilishi mumkin bo'lgan qiymatlar to'plami                                 |
| Daraja (degree)                 | Relyatsiyadagi atributlar soni                                                          |
| Quvvat (cardinality)            | Relyatsiyadagi kortejlar soni                                                           |
| Super kalit                     | Har bir kortejni yagona aniqlaydigan atributlar to'plami                                |
| Potensial kalit (candidate key) | Minimal super kalit: birorta atributini olib tashlasak, yagonalik yo'qoladi             |
| Asosiy kalit (PK)               | Potensial kalitlardan tanlab olingan asosiy identifikator                               |
| Tashqi kalit (FK)               | Boshqa (yoki o'sha) relyatsiyaning kalitiga havola qiluvchi atribut                     |
| NULL                            | "Qiymat noma'lum yoki mavjud emas" belgisi; qiymat emas                                 |

---

## **Ma'lumot modeli va relyatsion model**

**Ma'lumot modeli** uch narsani belgilaydi: (1) **tuzilma** — ma'lumot qanday shaklda saqlanadi; (2) **amallar** — u ustida nima qilish mumkin; (3) **qoidalar** — qanday holat to'g'ri, qanday holat noto'g'ri. 1-ma'ruzada ko'rgan ierarxik va tarmoq modellarida tuzilma daraxt yoki graf edi va so'rov yozish uchun yozuvlar orasidagi "yo'l"ni bilish kerak edi.

1970-yilda **Edgar Codd** IBM'da "A Relational Model of Data for Large Shared Data Banks" maqolasini e'lon qildi. Uning g'oyasi oddiy edi: barcha ma'lumot **jadvallarda** saqlansin, jadvallar orasidagi bog'lanish esa ko'rsatkich (pointer) bilan emas, **qiymatlar orqali** (kalitlar) ifodalansin. Shu tufayli foydalanuvchi faqat "nima kerak"ni aytadi, qayerdan va qanday topishni tizim o'zi hal qiladi.

> Relyatsion model matematikadagi **to'plamlar nazariyasi** va **predikatlar mantiqi**ga asoslangan. Shuning uchun jadval ustidagi har bir amal (filtr, birlashtirish, guruhlash) natijasi yana jadval bo'ladi va amallarni ketma-ket ulash mumkin.

---

## **Relyatsion model tuzilmasi**

**Tushunchalar va ularning amaliy nomlari**

| Formal atama (nazariya) | SQL / MBBT atamasi      | Fayl tizimidagi o'xshashi |
| ----------------------- | ----------------------- | ------------------------- |
| Relyatsiya              | Jadval (table)          | Fayl                      |
| Kortej                  | Qator (row)             | Yozuv (record)            |
| Atribut                 | Ustun (column)          | Maydon (field)            |
| Domen                   | Ma'lumot tipi + cheklov | Maydon formati            |

**Misol:** `talaba` **relyatsiyasi**

| talaba_id | fish            | tugilgan_sana | guruh_id | telefon       |
| --------- | --------------- | ------------- | -------- | ------------- |
| 1         | Aliyev Vali     | 2006-03-14    | 10       | +998901234567 |
| 2         | Karimova Nodira | 2005-11-02    | 10       | NULL          |
| 3         | Rahimov Jasur   | 2006-07-21    | 11       | +998935550011 |
| 4         | Tosheva Malika  | 2006-01-09    | 11       | +998977771122 |

- **Atributlar:** `talaba_id`, `fish`, `tugilgan_sana`, `guruh_id`, `telefon`.
- **Kortej:** `(3, 'Rahimov Jasur', 2006-07-21, 11, '+998935550011')`.
- **Domen:** `tugilgan_sana` uchun "1950–2015 yillar orasidagi sanalar", `guruh_id` uchun "mavjud guruhlar raqamlari". Domen faqat tip emas: `NUMBER` tipi manfiy sonni ham qabul qiladi, lekin "guruh raqami" domeniga manfiy son kirmaydi.

**Relyatsiyaning to'rt xossasi** (Excel jadvalidan farqi aynan shunda):

1. **Qatorlar tartibi ahamiyatsiz.** Relyatsiya — to'plam, to'plamda "birinchi" element yo'q. Shuning uchun SQL da tartib kerak bo'lsa, `ORDER BY` yozish shart; usiz natija tartibi kafolatlanmaydi.
2. **Ustunlar tartibi ahamiyatsiz.** Ustunga raqami bilan emas, nomi bilan murojaat qilinadi.
3. **Takroriy kortejlar yo'q.** To'plamda ikkita bir xil element bo'lmaydi. Buni kalit ta'minlaydi.
4. **Har bir katakda bitta atomar qiymat.** `telefon` katagiga "901234567, 935550011" deb ikki raqam yozilmaydi (bu 4-ma'ruzadagi 1NF talabi).

> 💡 **Diqqat:** amaldagi SQL jadvallari nazariyadan biroz chetlashadi: kalit e'lon qilinmagan jadvalda takroriy qatorlar bo'lishi mumkin. Shuning uchun har bir jadvalga asosiy kalit berish odat emas, **qoida**.

**Sxema va nusxa (instans)**

- **Relyatsiya sxemasi** — nomi va atributlari ro'yxati: `TALABA(talaba_id, fish, tugilgan_sana, guruh_id, telefon)`. Kalit atributlar tagiga chiziladi yoki `PK` bilan belgilanadi.
- **Relyatsiya nusxasi** — ayni damdagi kortejlar to'plami (yuqoridagi 4 qator). Ertaga yangi talaba qo'shilsa, nusxa o'zgaradi, sxema esa yo'q.
- **MB sxemasi** — barcha relyatsiya sxemalari to'plami: `TALABA`, `GURUH`, `FAN`, `BAHO`.

**Daraja va quvvat**

- **Daraja (degree)** = atributlar soni. `talaba` ning darajasi 5. Daraja sxemaga bog'liq va kam o'zgaradi.
- **Quvvat (cardinality)** = kortejlar soni. Hozir 4, ertaga 5 bo'lishi mumkin. Quvvat nusxaga bog'liq.

> "Cardinality" so'zi 3-ma'ruzada boshqa ma'noda ham uchraydi: ER modelda bog'lanish turi (1:1, 1:M, M:M). Kontekstga qarab farqlang.

---

## **Deklarativlik: "nima kerak" va "qanday olish"**

Bu kursning eng muhim g'oyalaridan biri. Vazifa: **10-guruh talabalarining ismlarini alifbo tartibida chiqarish.**

**Imperativ yondashuv** (fayl bilan ishlaganda, Python'ga o'xshash psevdokod):

```python
natija = []
for qator in open("talaba.txt"):        # 1. faylni qatorma-qator o'qi
    maydonlar = qator.split(";")       # 2. maydonlarga ajrat
    if maydonlar[3] == "10":           # 3. shartni tekshir
        natija.append(maydonlar[1])    # 4. kerakli maydonni yig'
natija.sort()                          # 5. tartibla
print(natija)
```

Dasturchi **qanday** qilishni qadam-baqadam yozdi: qaysi tartibda o'qish, qaysi maydon nechanchi o'rinda, qanday saralash.

**Deklarativ yondashuv** (SQL):

```sql
SELECT fish
FROM   talaba
WHERE  guruh_id = 10
ORDER  BY fish;
```

Bu yerda faqat **natija qanday bo'lishi kerakligi** aytilgan. Qaysi diskdan o'qish, indeksdan foydalanish yoki butun jadvalni ko'rib chiqish, qaysi algoritm bilan saralash — bularni MBBT ning **optimizatori** o'zi tanlaydi (11-ma'ruza).

| Savol                                   | Imperativ (sikl)                              | Deklarativ (SQL)                    |
| --------------------------------------- | --------------------------------------------- | ----------------------------------- |
| Dasturchi nimani yozadi                 | Qadamlar ketma-ketligi                        | Kerakli natija shartlari            |
| Bir vaqtda nechta qator bilan ishlanadi | Bittadan                                      | Butun to'plam bilan                 |
| Jadvalga indeks qo'shilsa               | Kodni qayta yozish kerak                      | So'rov o'zgarmaydi, o'zi tezlashadi |
| Ma'lumot 1000 marta ko'paysa            | Algoritmni o'zgartirish kerak bo'lishi mumkin | Optimizator boshqa reja tanlaydi    |

> **To'plamlar mantiqi:** SQL bilan ishlaganda "har bir qator uchun nima qilaman" deb emas, **"qanday qatorlar to'plami kerak"** deb o'ylang. Kelajakda backend dasturchi sifatida siklda 51 ta so'rov yuborish o'rniga bitta JOIN yozish (7, 11, 14-ma'ruzalar) aynan shu fikrlashdan boshlanadi.

---

## **Kalitlar**

Kalit — relyatsiyadagi har bir kortejni boshqalaridan ajratib turadigan atribut yoki atributlar to'plami. Kalitlarni quyidagi kengaytirilgan jadval misolida ko'ramiz:

`TALABA(talaba_id, pasport, email, fish, tugilgan_sana, guruh_id)`

Biznes qoidalari: `talaba_id` — universitet beradigan raqam; `pasport` — har bir fuqaroda yagona; `email` — universitet pochtasi, har talabada bitta; ikki talabaning ismi va tug'ilgan sanasi bir xil bo'lishi mumkin.

**1. Super kalit (superkey)**

Qiymatlari har bir kortejda takrorlanmaydigan istalgan atributlar to'plami. Misollar: `{talaba_id}`, `{talaba_id, fish}`, `{pasport}`, `{pasport, email, guruh_id}`. Barcha atributlar to'plami har doim super kalit bo'ladi. Super kalitda "ortiqcha" atribut bo'lishi mumkin.

**2. Potensial kalit (candidate key)**

**Minimal** super kalit: undan bitta atribut olib tashlansa, yagonalik buziladi. Bizning misolda: `{talaba_id}`, `{pasport}`, `{email}`.

- `{talaba_id, fish}` — super kalit, lekin potensial emas: `fish` ni olib tashlasak ham yagonalik saqlanadi.
- `{fish, tugilgan_sana}` — umuman kalit emas: biznes qoidasiga ko'ra takrorlanishi mumkin.

> 💡 **Muhim:** kalitni jadvaldagi hozirgi ma'lumotga qarab emas, **biznes qoidasiga** qarab aniqlang. Bugun jadvalda ismlar takrorlanmasligi mumkin, lekin ertaga ikkinchi "Aliyev Vali" keladi.

**3. Asosiy kalit (primary key, PK)**

Potensial kalitlardan biri asosiy identifikator sifatida tanlanadi. Yaxshi PK mezonlari:

- **yagona** va **NULL emas** (MBBT buni majburiy qiladi);
- **barqaror** — vaqt o'tishi bilan o'zgarmaydi (pasport almashtiriladi, email o'zgaradi);
- **qisqa** — FK sifatida boshqa jadvallarda ko'p marta takrorlanadi va indekslanadi;
- shaxsiy ma'lumot bo'lmagani ma'qul (pasport raqami boshqa jadvallarga tarqalmasin).

Bizning misolda PK = `talaba_id`.

**4. Alternativ kalit (alternate key)**

PK sifatida tanlanmagan qolgan potensial kalitlar: `pasport` va `email`. Ular yagonaligini yo'qotmasligi uchun SQL da `UNIQUE` cheklovi bilan belgilanadi.

**5. Kompozit kalit (composite key)**

Bir nechta atributdan tashkil topgan kalit. Misol: `BAHO(talaba_id, fan_id, semestr, ball)`. Bitta talaba bitta fandan bitta semestrda bitta yakuniy baho oladi, shuning uchun kalit `{talaba_id, fan_id, semestr}`. Uchala atribut birgalikda yagona, alohida esa yo'q.

**6. Tashqi kalit (foreign key, FK)**

Bir relyatsiyadagi atribut boshqa relyatsiyaning PK (yoki UNIQUE) atributiga havola qiladi. `TALABA.guruh_id` → `GURUH.guruh_id`. FK qiymati yo havola qilingan jadvalda mavjud bo'lishi, yo NULL bo'lishi kerak. Relyatsion modelda jadvallar orasidagi barcha bog'lanishlar aynan FK orqali ifodalanadi.

FK o'sha jadvalning o'ziga ham havola qilishi mumkin: `XODIM.rahbar_id` → `XODIM.xodim_id` (ierarxiya, 9-ma'ruzadagi rekursiv so'rovlar uchun asos).

**Barcha kalitlar SQL da** (Oracle sintaksisi):

```sql
CREATE TABLE guruh (
    guruh_id   NUMBER        PRIMARY KEY,
    nomi       VARCHAR2(20)  NOT NULL UNIQUE          -- alternativ kalit
);

CREATE TABLE talaba (
    talaba_id     NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,  -- surrogat PK
    pasport       VARCHAR2(9)   NOT NULL UNIQUE,                    -- alternativ kalit
    email         VARCHAR2(100) NOT NULL UNIQUE,                    -- alternativ kalit
    fish          VARCHAR2(100) NOT NULL,
    tugilgan_sana DATE,
    guruh_id      NUMBER REFERENCES guruh (guruh_id)                -- tashqi kalit
);

CREATE TABLE baho (
    talaba_id  NUMBER REFERENCES talaba (talaba_id),
    fan_id     NUMBER,
    semestr    NUMBER(1),
    ball       NUMBER(3),
    CONSTRAINT baho_pk PRIMARY KEY (talaba_id, fan_id, semestr)     -- kompozit PK
);
```

**Tabiiy va surrogat kalit**

- **Tabiiy kalit (natural key)** — real dunyoda ma'noga ega atribut: pasport raqami, STIR (INN), avtomobil davlat raqami, ISBN.
- **Surrogat kalit (surrogate key)** — faqat identifikatsiya uchun MBBT yaratgan ma'nosiz son: `talaba_id = 1, 2, 3 ...`. Oracle'da `GENERATED AS IDENTITY` yoki `SEQUENCE`, MySQL'da `AUTO_INCREMENT`, PostgreSQL'da `GENERATED AS IDENTITY` (eski usul `SERIAL`).

| Mezon                  | Tabiiy kalit                          | Surrogat kalit                                                    |
| ---------------------- | ------------------------------------- | ----------------------------------------------------------------- |
| Ma'no                  | Bor, foydalanuvchi tushunadi          | Yo'q                                                              |
| Barqarorlik            | O'zgarishi mumkin (pasport almashadi) | Hech qachon o'zgarmaydi                                           |
| Hajm                   | Ko'pincha uzun matn                   | Qisqa son, tez JOIN                                               |
| Takrorlanishdan himoya | O'zi himoya qiladi                    | Qo'shimcha UNIQUE kerak, aks holda bir talaba ikki marta yoziladi |
| Shaxsiy ma'lumot       | Boshqa jadvallarga tarqaladi          | Tarqalmaydi                                                       |

> **Amaliy qoida:** ko'p hollarda PK sifatida **surrogat kalit** olinadi, tabiiy kalit esa **UNIQUE** cheklovi bilan saqlab qolinadi. Faqat surrogat kalit qo'yib, tabiiy kalitni unutish — eng ko'p uchraydigan xato: bitta odam bazada ikki xil `id` bilan paydo bo'ladi.

**Mashq (darsda birga yechiladi).** `XONA_BAND(bino, xona_raqami, sana, juftlik, guruh_id, oqituvchi_id)`. Qoidalar: bitta xona bitta vaqtda bitta guruhga beriladi; o'qituvchi bitta vaqtda bitta joyda bo'ladi; guruh ham bitta vaqtda bitta joyda bo'ladi.

<details>
<summary>Yechim</summary>

Potensial kalitlar: `{bino, xona_raqami, sana, juftlik}`, `{oqituvchi_id, sana, juftlik}`, `{guruh_id, sana, juftlik}`. PK sifatida surrogat `band_id` olinib, uchala potensial kalit `UNIQUE` bilan himoyalanishi mumkin. Shunda MBBT xonaning ikki marta band qilinishiga ham, o'qituvchining ikki joyda bo'lishiga ham yo'l qo'ymaydi.

</details>

---

## **Yaxlitlik qoidalari**

Yaxlitlik (integrity) — MBdagi ma'lumot real dunyoga mos va o'zaro ziddiyatsiz bo'lishi. Relyatsion model uch asosiy qoidani belgilaydi, MBBT esa ularni har bir `INSERT`, `UPDATE`, `DELETE` da avtomatik tekshiradi.

| Qoida                                       | Mazmuni                                      | Qanday ta'minlanadi                 | Buzilganda (Oracle xatosi)                             |
| ------------------------------------------- | -------------------------------------------- | ----------------------------------- | ------------------------------------------------------ |
| Mohiyat yaxlitligi (entity integrity)       | PK yagona va NULL bo'lmaydi                  | `PRIMARY KEY`                       | ORA-00001 (takror), ORA-01400 (NULL)                   |
| Murojaat yaxlitligi (referential integrity) | FK qiymati mavjud PK ga mos keladi yoki NULL | `FOREIGN KEY ... REFERENCES`        | ORA-02291 (ota yozuv yo'q), ORA-02292 (bola yozuv bor) |
| Domen yaxlitligi (domain integrity)         | Qiymat atribut domeniga tegishli             | Tip, `NOT NULL`, `CHECK`, `DEFAULT` | ORA-02290 (CHECK buzildi)                              |

**Har bir qoidani buzib ko'ramiz:**

```sql
INSERT INTO guruh VALUES (10, 'KI-24-01');
INSERT INTO guruh VALUES (10, 'KI-24-02');
-- ORA-00001: unique constraint violated  (mohiyat yaxlitligi: PK takrorlandi)

INSERT INTO talaba (pasport, email, fish, guruh_id)
VALUES ('AB1234567', 'vali@uni.uz', 'Aliyev Vali', 99);
-- ORA-02291: parent key not found  (murojaat yaxlitligi: 99-guruh yo'q)

DELETE FROM guruh WHERE guruh_id = 10;
-- 10-guruhda talaba bo'lsa: ORA-02292: child record found

ALTER TABLE baho ADD CONSTRAINT baho_ball_chk CHECK (ball BETWEEN 0 AND 100);
INSERT INTO baho VALUES (1, 5, 1, 150);
-- ORA-02290: check constraint violated  (domen yaxlitligi)
```

Ota yozuv o'chirilganda nima bo'lishi (`ON DELETE CASCADE`, `SET NULL`) 5-ma'ruzada batafsil ko'riladi.

> Yaxlitlik qoidasi ilova kodida emas, **MBning o'zida** e'lon qilinishi kerak. Bazaga bir necha ilova, skript va qo'lda yozilgan so'rovlar murojaat qiladi; ularning hammasi bitta qoidaga bo'ysunadigan yagona joy — MBBT.

---

## **NULL va uch qiymatli mantiq**

**NULL nima?** NULL — "qiymat noma'lum" yoki "qiymat qo'llanilmaydi" degan **belgi**. Masalan, Karimova Nodiraning telefoni bor, lekin bizga noma'lum; sirtqi talabada "yotoqxona xonasi" umuman qo'llanilmaydi.

**NULL nima emas?**

- NULL ≠ 0 (nol — aniq qiymat: "ball 0");
- NULL ≠ bo'sh satr `''` (umumiy SQL standartida). **Oracle'ning o'ziga xosligi:** Oracle bo'sh satrni NULL deb saqlaydi, MySQL va PostgreSQL esa yo'q;
- NULL ≠ "NULL" matni;
- NULL ≠ NULL: ikki noma'lum qiymat teng ekanini bilmaymiz.

**Uch qiymatli mantiq.** NULL ishtirok etgan taqqoslash TRUE ham, FALSE ham emas, **UNKNOWN** (noma'lum) natija beradi: `NULL = 5`, `NULL &lt;&gt; 5`, `NULL = NULL` — barchasi UNKNOWN.

| AND     | TRUE    | FALSE | UNKNOWN |
| ------- | ------- | ----- | ------- |
| TRUE    | TRUE    | FALSE | UNKNOWN |
| FALSE   | FALSE   | FALSE | FALSE   |
| UNKNOWN | UNKNOWN | FALSE | UNKNOWN |

| OR      | TRUE | FALSE   | UNKNOWN |
| ------- | ---- | ------- | ------- |
| TRUE    | TRUE | TRUE    | TRUE    |
| FALSE   | TRUE | FALSE   | UNKNOWN |
| UNKNOWN | TRUE | UNKNOWN | UNKNOWN |

`NOT UNKNOWN = UNKNOWN`. Eslab qolish usuli: UNKNOWN ni "TRUE ham, FALSE ham bo'lishi mumkin" deb o'ylang. `FALSE AND ?` har doim FALSE, `TRUE OR ?` har doim TRUE; qolgan hollarda javob noma'lum.

**Eng muhim oqibat:** `WHERE` faqat TRUE bo'lgan qatorlarni qaytaradi. FALSE va UNKNOWN qatorlar tashlab yuboriladi.

```sql
-- Telefoni yo'q talabalarni topish
SELECT fish FROM talaba WHERE telefon = NULL;      -- 0 ta qator! (NULL = NULL -> UNKNOWN)
SELECT fish FROM talaba WHERE telefon IS NULL;     -- to'g'ri: Karimova Nodira

-- Arifmetikada NULL "yuqumli"
SELECT 100 + NULL FROM dual;                        -- NULL

-- Telefoni +99890 bilan boshlanmaydiganlar
SELECT fish FROM talaba WHERE telefon NOT LIKE '+99890%';
-- Karimova Nodira natijaga KIRMAYDI: uning telefoni NULL, shart UNKNOWN
```

> 💡 **Amaliy maslahat:** NULL ni faqat `IS NULL` / `IS NOT NULL` bilan tekshiring. NULL o'rniga qiymat qo'yish kerak bo'lsa `COALESCE(telefon, 'yo''q')` (Oracle'da `NVL` ham bor). Agregat funksiyalar va `NOT IN` dagi NULL tuzoqlari 8 va 9-ma'ruzalarda ko'riladi.

**Qachon ustunga NULL ruxsat berish kerak?** Faqat qiymat haqiqatan bo'lmasligi mumkin bo'lsa. Majburiy atributlar (ism, guruh, PK) `NOT NULL` bo'lishi kerak. Ko'p NULL li ustunlar ko'pincha jadval noto'g'ri loyihalanganini bildiradi (3, 4-ma'ruzalar).

---

## **Xulosa**

- Relyatsion modelda barcha ma'lumot relyatsiyalarda (jadvallarda) saqlanadi, bog'lanishlar qiymatlar (kalitlar) orqali ifodalanadi.
- Relyatsiya — kortejlar to'plami: qatorlar tartibi yo'q, takror yo'q, har katakda bitta atomar qiymat.
- Sxema — tuzilma (daraja), nusxa — ayni damdagi ma'lumot (quvvat).
- SQL deklarativ: natija nima bo'lishini yozamiz, uni qanday olishni MBBT hal qiladi. SQL da to'plamlar bilan o'ylash kerak.
- Super kalit ⊇ potensial kalit (minimal) → bittasi PK, qolganlari alternativ kalit (UNIQUE). FK jadvallarni bog'laydi.
- Amalda PK — surrogat kalit, tabiiy kalit — UNIQUE.
- Mohiyat, murojaat va domen yaxlitligini MBBT o'zi nazorat qiladi.
- NULL — qiymat emas, belgi; u bilan taqqoslash UNKNOWN beradi; tekshirish faqat `IS NULL` bilan.

## **Nazorat savollari**

1. Ma'lumot modeli qaysi uch qismdan iborat?
2. Relyatsiya, kortej, atribut va domenni `fan` jadvali misolida ko'rsating.
3. Relyatsiyaning to'rt xossasini sanang. Nima uchun SQL da `ORDER BY` siz natija tartibi kafolatlanmaydi?
4. Daraja va quvvat farqi nimada? Qaysi biri sxemaga, qaysi biri nusxaga bog'liq?
5. Deklarativ va imperativ yondashuvni misol bilan solishtiring.
6. Super kalit va potensial kalit farqi nimada? Misol keltiring.
7. Yaxshi asosiy kalitga qanday talablar qo'yiladi?
8. Alternativ kalit SQL da qanday ifodalanadi?
9. Kompozit kalitga misol keltiring va nima uchun bitta atribut yetmasligini tushuntiring.
10. Tabiiy va surrogat kalitning afzallik va kamchiliklari.
11. Uch yaxlitlik qoidasini va ularni buzuvchi bittadan amalni ayting.
12. `WHERE telefon = NULL` nima uchun hech narsa qaytarmaydi?
13. `TRUE AND UNKNOWN`, `FALSE AND UNKNOWN`, `TRUE OR UNKNOWN` natijalari qanday?

## **Test savollari**

1. Relyatsion modelda jadval qatori formal ravishda qanday ataladi? A) Atribut   B) Kortej   C) Domen   D) Sxema
2. Atribut qabul qilishi mumkin bo'lgan qiymatlar to'plami qanday ataladi? A) Domen   B) Kortej   C) Kalit   D) Instans
3. Jadvalda 6 ustun va 200 qator bor. Uning darajasi nechaga teng? A) 200   B) 6   C) 1200   D) 206
4. Minimal super kalit qanday ataladi? A) Tashqi kalit   B) Potensial kalit   C) Surrogat kalit   D) Kompozit kalit
5. Asosiy kalitga qaysi talab qo'yilmaydi? A) Yagona bo'lishi   B) NULL bo'lmasligi   C) Barqaror bo'lishi   D) Matn tipida bo'lishi
6. Boshqa jadvalning asosiy kalitiga havola qiluvchi atribut qanday ataladi? A) Alternativ kalit   B) Super kalit   C) Tashqi kalit   D) Potensial kalit
7. Mavjud bo'lmagan `guruh_id` bilan talaba qo'shishni qaysi qoida to'sadi? A) Mohiyat yaxlitligi   B) Murojaat yaxlitligi   C) Domen yaxlitligi   D) Hech biri
8. "Ball 0 dan 100 gacha" qoidasi qaysi yaxlitlik turiga kiradi? A) Mohiyat   B) Murojaat   C) Domen   D) Tranzaksiya
9. PK qiymati NULL bo'lmasligi qaysi qoida? A) Mohiyat yaxlitligi   B) Murojaat yaxlitligi   C) Domen yaxlitligi   D) Normallashtirish
10. `NULL = NULL` taqqoslashi natijasi qanday? A) TRUE   B) FALSE   C) UNKNOWN   D) Xato
11. `TRUE OR UNKNOWN` natijasi? A) TRUE   B) FALSE   C) UNKNOWN   D) NULL
12. `FALSE AND UNKNOWN` natijasi? A) TRUE   B) FALSE   C) UNKNOWN   D) Xato
13. Oracle'da surrogat kalitni avtomatik hosil qilishning standart usuli qaysi? A) `GENERATED ... AS IDENTITY`   B) `AUTO_INCREMENT`   C) `SERIAL`   D) `UNIQUE`
14. Telefoni kiritilmagan talabalarni topishning to'g'ri usuli? A) `WHERE telefon = NULL`   B) `WHERE telefon IS NULL`   C) `WHERE telefon = 'NULL'`   D) `WHERE telefon == NULL`
15. SQL ning deklarativligi nimani anglatadi? A) Dasturchi har bir qator uchun sikl yozadi   B) Dasturchi kerakli natijani yozadi, uni qanday olishni MBBT hal qiladi   C) So'rov faqat bitta jadval bilan ishlaydi   D) SQL mashina kodiga kompilyatsiya qilinadi
<details>
<summary>Javoblar (ko'rish uchun bosing)</summary>

1–B, 2–A, 3–B, 4–B, 5–D, 6–C, 7–B, 8–C, 9–A, 10–C, 11–A, 12–B, 13–A, 14–B, 15–B.

</details>

## **Mustaqil ish uchun topshiriq**

Kutubxona uchun `KITOB(isbn, nomi, muallif, nashr_yili, nusxa_raqami, javon)` jadvali berilgan (bitta kitobning bir nechta nusxasi bor). (1) Barcha potensial kalitlarni toping va biznes qoidalari bilan asoslang. (2) PK ni tanlang: tabiiy yoki surrogat, nima uchun. (3) `OLINGAN_KITOB` jadvali uchun FK larni belgilang. (4) Oracle Live SQL da jadvallarni yaratib, har uch yaxlitlik qoidasini buzuvchi bittadan `INSERT` yozing va olingan xato kodlarini izohlang.

## **Adabiyotlar va manbalar**

1. Silberschatz A., Korth H., Sudarshan S. Database System Concepts, 7-nashr, 2-bob: [https://db-book.com/slides-dir/](https://db-book.com/slides-dir/)
2. Codd E. F. A Relational Model of Data for Large Shared Data Banks, 1970: [https://www.seas.upenn.edu/~zives/03f/cis550/codd.pdf](https://www.seas.upenn.edu/~zives/03f/cis550/codd.pdf)
3. Oracle Database Concepts. Data Integrity: [https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-integrity.html](https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-integrity.html)
4. GeeksforGeeks. Types of Keys in Relational Model: [https://www.geeksforgeeks.org/dbms/types-of-keys-in-relational-model-candidate-super-primary-alternate-and-foreign/](https://www.geeksforgeeks.org/dbms/types-of-keys-in-relational-model-candidate-super-primary-alternate-and-foreign/)
5. Beaulieu A. Learning SQL, 3-nashr, 1–2-boblar.
6. Моргунов Е. П. PostgreSQL. Основы языка SQL, 1-глава (relyatsion model va NULL).
7. Allen Teylor. Boshlovchilar uchun SQL. Gold Print Press, 2026.
