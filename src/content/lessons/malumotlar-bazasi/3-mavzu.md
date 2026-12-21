---
title: "ER-modellashtirish"
course: "malumotlar-bazasi"
kind: "mavzu"
number: 3
slug: "3-mavzu"
notionId: "3c1bf1d8-d31f-80ed-9486-c8f7dd7ab5dd"
updated: "2026-12-18T08:14:00.000Z"
---

---

**10 daq — Nima uchun modellashtirish:** sxema — bu qaror, kod emas; kodni refaktoring qilish oson, 10 million qatorli jadvalni — yo'q

**20 daq — Mohiyat va atributlar:** mohiyat (entity); tip va nusxa; oddiy, kompozit, ko'p qiymatli, hosilaviy atribut; kalit atribut

**25 daq — Bog'lanishlar:** bog'lanish (relationship); bog'lanish darajasi; kardinallik 1:1, 1:M, M:M; to'liq va qisman ishtirok (total/partial); bog'lanish atributi

**15 daq — Maxsus konstruksiyalar:** kuchsiz mohiyat; identifikatsiyalovchi bog'lanish; qisman kalit; ISA ierarxiya; generalizatsiya va spetsializatsiya

**10 daq — Metodologiya:** konseptual, mantiqiy, fizik model; Crow's Foot notatsiyasi

**Ko'nikma:** yarim sahifalik matnli tavsifdan ER diagramma chiza olish; M:M bog'lanishni aniqlay olish.

---

## **Ma'ruza maqsadi**

Ma'ruza oxirida talaba:

1. nima uchun MB loyihasi koddan oldin modeldan boshlanishini tushuntira oladi;
2. matnli tavsifdan mohiyatlar, atributlar va bog'lanishlarni ajrata oladi;
3. atribut turlarini (oddiy, kompozit, ko'p qiymatli, hosilaviy, kalit) farqlaydi;
4. bog'lanish kardinalligi va ishtirok turini aniqlab, Crow's Foot belgilari bilan chiza oladi;
5. kuchsiz mohiyat va ISA ierarxiyasini qachon ishlatishni biladi;
6. konseptual, mantiqiy va fizik model farqini ko'rsatib, ER diagrammani jadvallarga o'tkazishning asosiy qoidalarini qo'llay oladi.

**Asosiy tushunchalar**

| Atama                          | Qisqa ta'rif                                                                                                   |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| ER model (Entity–Relationship) | Predmet sohani mohiyatlar, atributlar va bog'lanishlar orqali tasvirlovchi konseptual model (Peter Chen, 1976) |
| Mohiyat (entity)               | Alohida ajraladigan va ma'lumoti saqlanadigan real yoki abstrakt obyekt: talaba, fan, buyurtma                 |
| Mohiyat tipi                   | Bir xil xususiyatli mohiyatlar sinfi (TALABA); mohiyat nusxasi — bitta aniq talaba                             |
| Atribut                        | Mohiyat yoki bog'lanish xususiyati: ism, tug'ilgan sana                                                        |
| Bog'lanish (relationship)      | Mohiyatlar orasidagi aloqa: talaba fanga _yoziladi_                                                            |
| Kardinallik                    | Bitta mohiyat nusxasi boshqa tomonning nechta nusxasi bilan bog'lanishi: 1:1, 1:M, M:M                         |
| Ishtirok (participation)       | Mohiyatning bog'lanishda qatnashishi majburiymi (to'liq) yoki ixtiyoriymi (qisman)                             |
| Kuchsiz mohiyat                | O'z kaliti yo'q, egasi orqali aniqlanadigan mohiyat                                                            |
| ISA ierarxiya                  | "... bu ... ning bir turi" munosabati: O'QITUVCHI ISA XODIM                                                    |

---

## **Nima uchun modellashtirish kerak**

Dastur kodini o'zgartirish arzon: funksiya qayta yoziladi, test o'tadi, yangi versiya chiqadi. MB sxemasini o'zgartirish esa qimmat: jadvalda millionlab qatorlar bor, unga o'nlab ilova va hisobotlar bog'langan, o'zgarish vaqtida tizim ishlab turishi kerak.

> **Sxema — bu qaror, kod emas.** Kodni refaktoring qilish oson, 10 million qatorli jadvalni — yo'q. Shuning uchun MB loyihasi `CREATE TABLE` dan emas, model chizishdan boshlanadi.

**Noto'g'ri qarorning narxi (misol).** Dastlabki versiyada talabaning telefoni bitta ustunda saqlandi: `telefon VARCHAR2(20)`. Bir yildan keyin "talabaning ikkinchi raqami va ota-onasining raqami ham kerak" degan talab keldi. Endi: yangi jadval yaratish, 2 million qatorni ko'chirish, telefon bilan ishlaydigan barcha so'rovlarni topib o'zgartirish, mobil ilovani yangilash kerak. Model bosqichida "talabaning bir nechta telefoni bo'lishi mumkinmi?" degan bitta savol bu ishning hammasini tejardi.

**Model nima uchun kerak:**

- **muloqot vositasi** — buyurtmachi (dekanat xodimi) SQL ni bilmaydi, lekin to'rtburchak va chiziqlarni tushunadi va "yo'q, bir talaba ikki guruhda o'qimaydi" deb xatoni o'sha zahoti topadi;
- **talablarni tekshirish** — chizish jarayonida noaniq savollar chiqadi: "fanni bir nechta o'qituvchi o'qitadimi?";
- **hujjat** — yangi jamoa a'zosi bazani diagrammadan tushunadi;
- **jadvallarga o'tishning asosi** — to'g'ri chizilgan ER diagramma deyarli mexanik tarzda jadvallarga aylanadi.

---

## **Predmet sohani tahlil qilish**

Modellashtirish talablar matnidan boshlanadi. Butun ma'ruza davomida quyidagi tavsifdan foydalanamiz.

> 📄 **"Universitet" tizimi tavsifi.** Universitetda bir nechta fakultet bor, har bir fakultetning nomi va dekani bor. Fakultet tarkibida guruhlar ochiladi; guruhning nomi (masalan, KI-24-01) va qabul yili bor. Har bir talaba aniq bir guruhda o'qiydi. Talabaning ID raqami, ismi, tug'ilgan sanasi, manzili (viloyat, tuman, ko'cha) va bir yoki bir nechta telefon raqami saqlanadi. Talabalar semestr boshida fanlarga yoziladi; semestr oxirida har bir fan bo'yicha talabaga ball qo'yiladi. Fanning kodi, nomi va kredit soni bor. Har bir fanni bitta yoki bir nechta o'qituvchi o'qitadi. O'qituvchi va laborantlar universitet xodimlari hisoblanadi; har bir xodimning tabel raqami, ismi va lavozimi bor; o'qituvchining ilmiy darajasi, laborantning esa biriktirilgan laboratoriyasi saqlanadi. Har bir binoda raqamlangan xonalar bor; xona raqami faqat bino ichida yagona.

**Ot va fe'l usuli.** Matndagi **otlar** — mohiyat yoki atribut nomzodlari, **fe'llar** — bog'lanish nomzodlari.

| Matndan                                              | Turi                | Izoh                                                        |
| ---------------------------------------------------- | ------------------- | ----------------------------------------------------------- |
| fakultet, guruh, talaba, fan, xodim, bino, xona      | Mohiyat             | Har birining o'z atributlari va ko'p nusxasi bor            |
| nomi, dekani, qabul yili, ID, tug'ilgan sana, kredit | Atribut             | Boshqa narsani emas, mohiyatni tavsiflaydi                  |
| o'qiydi (guruhda), yoziladi (fanga), o'qitadi        | Bog'lanish          | Ikki mohiyatni bog'laydi                                    |
| ball                                                 | Bog'lanish atributi | Na talabaga, na fanga tegishli, aynan "yozilish"ga tegishli |

> 💡 **Mohiyatmi yoki atributmi?** Agar narsaning o'z xususiyatlari bo'lsa va u bir nechta joyda ishlatilsa, u mohiyat. "Dekan" hozir atribut sifatida ko'rinadi, lekin dekan ham xodim. Agar dekan haqida ma'lumot (telefon, xona) kerak bo'lsa, u FAKULTET ↔ XODIM bog'lanishiga aylanadi. Bu qaror buyurtmachi bilan kelishiladi.

---

## **Mohiyatlar va atributlar**

**Mohiyat tipi va nusxasi.** TALABA — mohiyat tipi (sinf), "Aliyev Vali, ID 1" — mohiyat nusxasi. Dasturlashdagi `class` va `object` farqiga o'xshaydi. ER diagrammada faqat tiplar chiziladi; keyinchalik tip — jadvalga, nusxa — qatorga aylanadi.

**Atribut turlari**

| Tur            | Ta'rif                        | Misol                                            | Chen belgisi                     | Jadvalga o'tganda                                      |
| -------------- | ----------------------------- | ------------------------------------------------ | -------------------------------- | ------------------------------------------------------ |
| Oddiy (atomar) | Bo'linmaydigan qiymat         | `tugilgan_sana`, `kredit`                        | Ellips                           | Bitta ustun                                            |
| Kompozit       | Mazmunli qismlarga bo'linadi  | `manzil` = viloyat + tuman + ko'cha              | Ellipsdan tarmoqlangan ellipslar | Har bir qism alohida ustun                             |
| Ko'p qiymatli  | Bir nusxada bir nechta qiymat | `telefon` (bir yoki bir nechta)                  | Qo'sh ellips                     | Alohida jadval: TALABA_TELEFON                         |
| Hosilaviy      | Boshqa atributdan hisoblanadi | `yosh` ← tugilgan_sana; guruhdagi talabalar soni | Uzuq chiziqli ellips             | Saqlanmaydi, so'rovda yoki virtual ustunda hisoblanadi |
| Kalit          | Nusxani yagona aniqlaydi      | `talaba_id`, `fan_kodi`                          | Tagiga chizilgan nom             | PRIMARY KEY                                            |

**Nima uchun hosilaviy atribut saqlanmaydi?** `yosh` ustuni saqlansa, uni har yili har bir talaba uchun yangilash kerak. Unutilsa, ma'lumot noto'g'ri bo'lib qoladi (1-ma'ruzadagi nomuvofiqlik). `tugilgan_sana` saqlanadi, yosh esa kerak bo'lganda hisoblanadi:

```sql
SELECT fish,
       TRUNC(MONTHS_BETWEEN(SYSDATE, tugilgan_sana) / 12) AS yosh
FROM   talaba;
```

**Ko'p qiymatli atribut** eng ko'p xato qilinadigan joy. "Telefonlar" ustuniga `'901234567, 935550011'` yozish 1NF ni buzadi (4-ma'ruza): raqam bo'yicha qidirish, bitta raqamni o'chirish qiyinlashadi. To'g'ri yechim — alohida mohiyat (jadval).

---

## **Bog'lanishlar**

**Bog'lanish** — ikki yoki undan ortiq mohiyat orasidagi ma'noli aloqa. U fe'l bilan nomlanadi va ikki tomondan o'qiladi: "GURUH talabalarni _o'z ichiga oladi_", "TALABA guruhda _o'qiydi_".

**Bog'lanish darajasi** — unda qatnashayotgan mohiyat tiplari soni:

- **unar (rekursiv)** — bitta mohiyat o'zi bilan: XODIM _rahbarlik qiladi_ XODIM; FAN _talab qiladi_ FAN (oldingi fan, prerequisite);
- **binar** — ikki mohiyat: TALABA — GURUH (eng keng tarqalgan);
- **ternar** — uch mohiyat: O'QITUVCHI — FAN — GURUH ("kim qaysi fanni qaysi guruhga o'qitadi"). Uni uchta binar bog'lanishga bo'lib bo'lmaydi: ma'lumot yo'qoladi.

**Kardinallik (maksimal son)**

| Tur | Ma'nosi                                                    | Universitet misoli       | Boshqa misol        |
| --- | ---------------------------------------------------------- | ------------------------ | ------------------- |
| 1:1 | Bir nusxaga ikkinchi tomondan ko'pi bilan bitta mos keladi | FAKULTET — DEKAN (xodim) | Fuqaro — pasport    |
| 1:M | Bir tomonning bitta nusxasiga ikkinchi tomondan ko'p nusxa | GURUH — TALABA           | Mijoz — buyurtmalar |
| M:M | Ikki tomondan ham ko'p                                     | TALABA — FAN             | Kitob — muallif     |

**Kardinallikni aniqlash usuli:** ikki savolni bering. "Bitta talaba nechta fanga yozilishi mumkin?" — ko'p. "Bitta fanga nechta talaba yozilishi mumkin?" — ko'p. Demak M:M. "Bitta talaba nechta guruhda o'qiydi?" — bitta. "Bitta guruhda nechta talaba?" — ko'p. Demak GURUH 1 : M TALABA.

**Ishtirok (minimal son)**

- **To'liq (total, majburiy)** — mohiyatning har bir nusxasi bog'lanishda qatnashishi shart. Har bir talaba albatta biror guruhda: TALABA ning "o'qiydi" bog'lanishidagi ishtiroki to'liq.
- **Qisman (partial, ixtiyoriy)** — qatnashmasligi ham mumkin. Yangi ochilgan guruhda hali talaba yo'q: GURUH ning ishtiroki qisman.

Jadvalga o'tganda to'liq ishtirok ko'pincha `NOT NULL` FK ga aylanadi: `talaba.guruh_id NUMBER NOT NULL`.

**Bog'lanish atributi.** TALABA va FAN orasidagi "yoziladi" bog'lanishida `ball` va `semestr` bor. Ball talabaga tegishli emas (talabaning ko'p bali bor), fanga ham emas (fanga ko'p ball qo'yilgan). U aynan "shu talaba shu fan bo'yicha" juftligiga tegishli. Bog'lanish atributlari odatda M:M bog'lanishlarda uchraydi.

---

## **Crow's Foot notatsiyasi**

Chen notatsiyasi (to'rtburchak, romb, ellips) o'qitish uchun qulay, lekin katta sxemada joy egallaydi. Sanoatda va [dbdiagram.io](http://dbdiagram.io/), [draw.io](http://draw.io/), MySQL Workbench, Oracle SQL Developer Data Modeler kabi vositalarda **Crow's Foot** ("qarg'a panjasi") notatsiyasi ishlatiladi: atributlar mohiyat to'rtburchagi ichida yoziladi, kardinallik va ishtirok esa chiziq uchidagi belgilar bilan ko'rsatiladi.

| Chiziq uchidagi belgi | Ma'nosi              | O'qilishi                    |
| --------------------- | -------------------- | ---------------------------- |
| Ikki tik chiziq       | Bitta va faqat bitta | majburiy, ko'pi bilan bitta  |
| Doira + tik chiziq    | Nol yoki bitta       | ixtiyoriy, ko'pi bilan bitta |
| Tik chiziq + panja    | Bitta yoki ko'p      | majburiy, ko'p               |
| Doira + panja         | Nol yoki ko'p        | ixtiyoriy, ko'p              |

Ichki belgi (chiziqqa yaqin) — **minimum** (doira = 0, chiziqcha = 1), tashqi belgi (to'rtburchakka yaqin) — **maksimum** (chiziqcha = 1, panja = ko'p).

**Universitet modelining konseptual diagrammasi** (Notion'da Mermaid orqali chizilgan, Crow's Foot belgilarida):

```mermaid
erDiagram
    FAKULTET ||--o{ GURUH : "tarkibida"
    GURUH ||--o{ TALABA : "o'qiydi"
    TALABA }o--o{ FAN : "yoziladi (ball, semestr)"
    OQITUVCHI }|--o{ FAN : "o'qitadi"
    BINO ||--|{ XONA : "ichida"
    TALABA ||--o{ TELEFON : "ega"
```

O'qilishi: "Har bir guruh aynan bitta fakultetga tegishli; fakultetda nol yoki ko'p guruh bo'lishi mumkin". "Har bir xona aynan bitta binoda; binoda kamida bitta xona bor".

---

## **Maxsus konstruksiyalar**

**Kuchsiz mohiyat va identifikatsiyalovchi bog'lanish**

Tavsifda: "xona raqami faqat bino ichida yagona". A binoda ham, B binoda ham 101-xona bor. Demak `xona_raqami` o'zi kalit bo'la olmaydi. XONA — **kuchsiz mohiyat**: u egasi (BINO) orqali aniqlanadi.

- **Ega mohiyat (owner)** — BINO, kuchli mohiyat, o'z kaliti `bino_kodi`.
- **Identifikatsiyalovchi bog'lanish** — BINO va XONA orasidagi "ichida" bog'lanishi; Chen notatsiyasida qo'sh romb bilan chiziladi. Kuchsiz mohiyatning unda ishtiroki doimo to'liq: binosiz xona bo'lmaydi.
- **Qisman kalit (discriminator)** — `xona_raqami`; tagiga uzuq chiziq tortiladi. Ega kaliti bilan birga to'liq kalit hosil qiladi: `{bino_kodi, xona_raqami}`.

Boshqa misollar: BUYURTMA — BUYURTMA_QATORI (qator raqami buyurtma ichida 1, 2, 3); XODIM — OILA_AZOSI.

```sql
CREATE TABLE xona (
    bino_kodi    VARCHAR2(5) REFERENCES bino (bino_kodi) ON DELETE CASCADE,
    xona_raqami  NUMBER(4),
    sigim        NUMBER(3),
    CONSTRAINT xona_pk PRIMARY KEY (bino_kodi, xona_raqami)   -- ega kaliti + qisman kalit
);
```

**ISA ierarxiya: generalizatsiya va spetsializatsiya**

Tavsifda o'qituvchi ham, laborant ham xodim; umumiy atributlar (tabel raqami, ism, lavozim) bor, har birining o'ziga xos atributi ham bor. Bu **ISA** ("is a" — "... bu ... ning bir turi") munosabati: O'QITUVCHI ISA XODIM, LABORANT ISA XODIM.

- **Spetsializatsiya** (yuqoridan pastga) — umumiy XODIM mohiyatidan kichik tiplarni ajratish, chunki ularning farqli atributlari yoki bog'lanishlari bor (faqat o'qituvchi fanni o'qitadi).
- **Generalizatsiya** (pastdan yuqoriga) — avval alohida ko'rilgan O'QITUVCHI va LABORANT ning umumiy qismini XODIM ga chiqarish.
- Kichik tip ota tipning barcha atributlari va bog'lanishlarini **meros** oladi.

Ierarxiya ikki savol bilan aniqlanadi:

| Savol                                                  | Variantlar                                              | Misol                                                              |
| ------------------------------------------------------ | ------------------------------------------------------- | ------------------------------------------------------------------ |
| Bitta nusxa bir nechta kichik tipda bo'lishi mumkinmi? | **Ajralgan (disjoint)** / **kesishuvchi (overlapping)** | Xodim bir vaqtda ham o'qituvchi, ham laborant bo'lmaydi → disjoint |
| Har bir nusxa albatta biror kichik tipga kiradimi?     | **To'liq (total)** / **qisman (partial)**               | Buxgalter na o'qituvchi, na laborant → qisman                      |

Jadvallarga o'tkazishning uch usuli: (1) bitta umumiy jadval + `turi` ustuni (sodda, lekin ko'p NULL); (2) ota jadval + har kichik tip uchun alohida jadval, umumiy PK bilan (eng moslashuvchan); (3) faqat kichik tiplar uchun jadvallar, umumiy atributlar takrorlanadi (ierarxiya to'liq va ajralgan bo'lsa).

---

## **Metodologiya: konseptual, mantiqiy va fizik model**

| Bosqich    | Savol                         | Tarkibi                                                                                              | Kim uchun              | MBBT ga bog'liqmi             |
| ---------- | ----------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------- | ----------------------------- |
| Konseptual | **Nima** saqlanadi?           | Mohiyatlar, bog'lanishlar, asosiy atributlar; M:M ochilmagan                                         | Buyurtmachi, tahlilchi | Yo'q                          |
| Mantiqiy   | Qanday **tuzilma**da?         | Jadvallar, barcha atributlar, PK, FK; M:M oraliq jadvalga aylangan; normallashtirilgan (4-ma'ruza)   | Loyihachi, dasturchi   | Yo'q (faqat relyatsion model) |
| Fizik      | Aniq **qaysi MBBT**da qanday? | Ma'lumot tiplari (`VARCHAR2`, `NUMBER`), cheklovlar, indekslar, nomlash qoidalari (5, 10-ma'ruzalar) | DBA, dasturchi         | Ha                            |

**ER diagramma tuzish bosqichlari**

1. Talablar matnidan mohiyatlarni ajrating (otlar).
2. Har bir mohiyatga kalit atribut tanlang; kaliti yo'qlari kuchsiz mohiyat nomzodi.
3. Atributlarni qo'shing, turini belgilang (kompozit, ko'p qiymatli, hosilaviy).
4. Bog'lanishlarni aniqlang (fe'llar), har biriga ikki tomondan kardinallik va ishtirok qo'ying.
5. Bog'lanish atributlarini toping (odatda M:M da).
6. Umumiy qismga ega mohiyatlar uchun ISA ierarxiyasini ko'ring.
7. Diagrammani buyurtmachi bilan matn ustida "o'qib" tekshiring.

**ER diagrammadan jadvallarga o'tish qoidalari** (mantiqiy model; to'liq jarayon 4–5-ma'ruzalarda davom etadi)

| ER elementi           | Relyatsion sxemada                                                                       |
| --------------------- | ---------------------------------------------------------------------------------------- |
| Kuchli mohiyat        | Jadval; kalit atribut — PK                                                               |
| Kompozit atribut      | Har bir qismi alohida ustun                                                              |
| Ko'p qiymatli atribut | Alohida jadval: (egasi PK, qiymat)                                                       |
| Hosilaviy atribut     | Saqlanmaydi (yoki virtual ustun)                                                         |
| 1:M bog'lanish        | "Ko'p" tomondagi jadvalga FK; to'liq ishtirok bo'lsa NOT NULL                            |
| 1:1 bog'lanish        | Istalgan tomonga FK + UNIQUE (odatda majburiy ishtirok etgan tomonga)                    |
| M:M bog'lanish        | Oraliq jadval: ikkala PK FK sifatida, birgalikda PK; bog'lanish atributlari shu jadvalga |
| Kuchsiz mohiyat       | Jadval; PK = ega PK + qisman kalit                                                       |
| ISA                   | Yuqoridagi uch usuldan biri                                                              |

**Universitet modelining mantiqiy ko'rinishi** (M:M "yoziladi" QAYD jadvaliga, ko'p qiymatli telefon TALABA_TELEFON jadvaliga aylandi):

```mermaid
erDiagram
    FAKULTET ||--o{ GURUH : ""
    GURUH ||--o{ TALABA : ""
    TALABA ||--o{ QAYD : ""
    FAN ||--o{ QAYD : ""
    TALABA ||--o{ TALABA_TELEFON : ""
    FAKULTET {
        number fakultet_id PK
        string nomi
    }
    GURUH {
        number guruh_id PK
        string nomi
        number qabul_yili
        number fakultet_id FK
    }
    TALABA {
        number talaba_id PK
        string fish
        date tugilgan_sana
        string viloyat
        string tuman
        string kocha
        number guruh_id FK
    }
    TALABA_TELEFON {
        number talaba_id PK
        string telefon PK
    }
    FAN {
        string fan_kodi PK
        string nomi
        number kredit
    }
    QAYD {
        number talaba_id PK
        string fan_kodi PK
        number semestr PK
        number ball
    }
```

> **M:M ni tanib olish** — bu ma'ruzaning asosiy ko'nikmasi. Relyatsion jadvalda M:M ni to'g'ridan-to'g'ri saqlab bo'lmaydi: TALABA jadvaliga `fan_kodi` qo'shsangiz, talaba faqat bitta fanga yozila oladi; FAN jadvaliga `talaba_id` qo'shsangiz, fanga faqat bitta talaba. Yagona to'g'ri yechim — oraliq jadval.

---

## **Tipik xatolar**

| Xato                                          | Belgisi                               | To'g'risi                      |
| --------------------------------------------- | ------------------------------------- | ------------------------------ |
| Ko'p qiymatli atributni bitta ustunda saqlash | `telefonlar = '90..., 93...'`         | Alohida jadval                 |
| M:M ni FK bilan ifodalash                     | Talaba faqat bitta fanga yozila oladi | Oraliq jadval                  |
| Bog'lanish atributini mohiyatga qo'yish       | `ball` TALABA jadvalida               | `ball` QAYD jadvalida          |
| Hosilaviy atributni saqlash                   | `yosh`, `talabalar_soni` ustunlari    | Hisoblash                      |
| Jadvalni hisobot shaklida loyihalash          | `ball_1sem, ball_2sem, ...` ustunlari | Semestr — qatorlar, ustun emas |
| Kardinallikni faqat bir tomondan so'rash      | 1:M deb belgilangan M:M               | Ikki tomondan ham savol berish |

---

## **Xulosa**

- MB loyihasi modeldan boshlanadi: sxemani keyin o'zgartirish koddan ko'ra ancha qimmat.
- ER model predmet sohani mohiyatlar, atributlar va bog'lanishlar orqali tasvirlaydi.
- Atributlar: oddiy, kompozit, ko'p qiymatli, hosilaviy, kalit. Ko'p qiymatli — alohida jadval, hosilaviy — saqlanmaydi.
- Bog'lanish kardinalligi (1:1, 1:M, M:M) maksimumni, ishtirok (to'liq/qisman) minimumni bildiradi; ikkalasi ham Crow's Foot belgilarida ko'rinadi.
- Kuchsiz mohiyat ega kaliti va qisman kalit orqali aniqlanadi; ISA ierarxiya umumiy va xususiy tiplarni ajratadi.
- Konseptual → mantiqiy → fizik: "nima" → "qanday tuzilmada" → "qaysi MBBTda qanday". M:M mantiqiy bosqichda oraliq jadvalga aylanadi.

## **Nazorat savollari**

1. Nima uchun "sxema — bu qaror, kod emas" deyiladi? Misol keltiring.
2. Mohiyat tipi va mohiyat nusxasi farqi nimada?
3. Besh xil atribut turini universitet misolida ayting.
4. Ko'p qiymatli atribut jadvalga qanday o'tkaziladi va nima uchun?
5. Nima uchun hosilaviy atribut odatda saqlanmaydi?
6. Bog'lanish darajasi nima? Unar va ternar bog'lanishga misol keltiring.
7. 1:1, 1:M va M:M kardinallikka bittadan misol keltiring.
8. Kardinallik va ishtirok farqi nimada? Crow's Foot'da ular qanday belgilanadi?
9. Bog'lanish atributi nima va u odatda qaysi turdagi bog'lanishda uchraydi?
10. Kuchsiz mohiyat, identifikatsiyalovchi bog'lanish va qisman kalitni bitta misolda tushuntiring.
11. Generalizatsiya va spetsializatsiya farqi nimada? Disjoint va overlapping ierarxiyaga misol keltiring.
12. Konseptual, mantiqiy va fizik modellar nimasi bilan farq qiladi?
13. M:M bog'lanish relyatsion sxemaga qanday o'tkaziladi?

## **Test savollari**

1. ER modelda ma'lumoti saqlanadigan, alohida ajraladigan obyekt qanday ataladi? A) Atribut   B) Mohiyat   C) Bog'lanish   D) Domen
2. "Yosh" tug'ilgan sanadan hisoblanadi. Bu qanday atribut? A) Kompozit   B) Ko'p qiymatli   C) Hosilaviy   D) Kalit
3. "Manzil = viloyat + tuman + ko'cha" qanday atribut? A) Kompozit   B) Ko'p qiymatli   C) Hosilaviy   D) Oddiy
4. Talabaning bir nechta telefon raqami qanday atribut? A) Oddiy   B) Ko'p qiymatli   C) Hosilaviy   D) Kalit
5. Har bir talaba bitta guruhda o'qiydi, guruhda ko'p talaba bor. Kardinallik qanday? A) 1:1   B) 1:M   C) M:M   D) Ternar
6. Talaba ko'p fanga yoziladi, fanga ko'p talaba yoziladi. Kardinallik qanday? A) 1:1   B) 1:M   C) M:M   D) Bog'lanish yo'q
7. "Har bir talaba albatta guruhga tegishli". Talabaning ishtiroki qanday? A) To'liq   B) Qisman   C) Rekursiv   D) Kesishuvchi
8. Talabaning fan bo'yicha bali qayerga joylashadi? A) TALABA mohiyatiga   B) FAN mohiyatiga   C) "Yoziladi" bog'lanishiga   D) GURUH mohiyatiga
9. O'z kaliti bo'lmagan, egasi orqali aniqlanadigan mohiyat qanday ataladi? A) Kuchli   B) Kuchsiz   C) Assotsiativ   D) Kompozit
10. Kuchsiz mohiyatni ega kaliti bilan birga aniqlaydigan atribut? A) Tashqi kalit   B) Qisman kalit   C) Super kalit   D) Surrogat kalit
11. Umumiy XODIM mohiyatidan O'QITUVCHI va LABORANT ni ajratish (yuqoridan pastga) qanday ataladi? A) Generalizatsiya   B) Spetsializatsiya   C) Normalizatsiya   D) Dekompozitsiya
12. Crow's Foot notatsiyasida "panja" belgisi nimani bildiradi? A) Bitta   B) Ko'p   C) Nol   D) Kalit
13. Crow's Foot notatsiyasida doira (O) belgisi nimani bildiradi? A) Majburiylik   B) Ko'plik   C) Nol, ya'ni ixtiyoriylik   D) Kalit
14. M:M bog'lanish relyatsion sxemada qanday ifodalanadi? A) Bir tomonga FK qo'shib   B) Oraliq (bog'lovchi) jadval orqali   C) Ko'p qiymatli ustun bilan   D) Ifodalab bo'lmaydi
15. Ma'lumot tiplari va indekslar qaysi modelda aniqlanadi? A) Konseptual   B) Mantiqiy   C) Fizik   D) Tashqi
<details>
<summary>Javoblar (ko'rish uchun bosing)</summary>

1–B, 2–C, 3–A, 4–B, 5–B, 6–C, 7–A, 8–C, 9–B, 10–B, 11–B, 12–B, 13–C, 14–B, 15–C.

</details>

## **Mustaqil ish uchun topshiriq**

O'zingiz tanlagan predmet soha uchun (kutubxona, poliklinika, onlayn do'kon, avtobus chiptalari yoki shaxsiy loyihangiz) yarim sahifalik talablar matnini yozing. Unda kamida 6 ta mohiyat, bitta M:M bog'lanish (atributi bilan), bitta ko'p qiymatli atribut va bitta kuchsiz mohiyat bo'lsin. [dbdiagram.io](http://dbdiagram.io/) yoki [draw.io](http://draw.io/) da Crow's Foot notatsiyasida konseptual diagramma chizing, so'ng uni yuqoridagi qoidalar bo'yicha mantiqiy modelga (jadvallar ro'yxati, PK, FK) o'tkazing. Bu model 4-ma'ruzada normallashtiriladi va 5-ma'ruzada DDL skriptga aylanadi.

## **Adabiyotlar va manbalar**

1. Silberschatz A., Korth H., Sudarshan S. Database System Concepts, 7-nashr, 6-bob (Database Design Using the E-R Model): [https://db-book.com/slides-dir/](https://db-book.com/slides-dir/)
2. Chen P. The Entity-Relationship Model — Toward a Unified View of Data, 1976.
3. GeeksforGeeks. Introduction of ER Model: [https://www.geeksforgeeks.org/dbms/introduction-of-er-model/](https://www.geeksforgeeks.org/dbms/introduction-of-er-model/)
4. Lucidchart. ER diagram symbols and notation (Crow's Foot): [https://www.lucidchart.com/pages/er-diagrams](https://www.lucidchart.com/pages/er-diagrams)
5. [dbdiagram.io](http://dbdiagram.io/) — ER diagramma chizish vositasi: [https://dbdiagram.io](https://dbdiagram.io/)
6. Beaulieu A. Learning SQL, 3-nashr, 2-bob.
7. Allen Teylor. Boshlovchilar uchun SQL. Gold Print Press, 2026.
