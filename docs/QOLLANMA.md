# Saytni yuritish qo'llanmasi

[← README](../README.md)

- [Notion bilan bog'lash](#notion-bilan-boglash-bir-marta)
- [Kompyuterda ishlatish](#kompyuterda-ishlatish)
- [Notion sahifalari qanday tanlanadi](#notion-sahifalari-qanday-tanlanadi)
- [Testlar](#testlar)
- [Internetdagi sayt](#internetdagi-sayt)

## Notion bilan bog'lash (bir marta)

1. https://www.notion.so/profile/integrations sahifasida **New integration** → turi *Internal*, nomi masalan "Darsliklar sayti". Ruxsatlardan faqat **Read content** yetarli.
2. Integration tokenini nusxalang.
3. Loyiha papkasida `.env.example` faylini `.env` nomi bilan nusxalang va `NOTION_TOKEN=` dan keyin tokenni yozing. Bu fayl hech kimga yuborilmaydi va gitga tushmaydi.
4. Notion'da uchta kurs sahifasining har birida: `•••` → **Connections** → yaratgan integrationingizni qo'shing (ichki darslar avtomatik ulashiladi):
   - Dasturlash 1
   - Dasturlash 2
   - Dasturlash asoslari

## Kompyuterda ishlatish

```powershell
npm install       # bir marta: kerakli paketlarni o'rnatish
npm run sync      # Notion'dan darslar va testlarni yuklab olish
npm run dev       # http://localhost:4321 da ko'rish
npm run build     # dist/ papkasiga tayyor sayt
```

Notion'da darsni o'zgartirsangiz, `npm run sync` va `npm run build` ni qayta ishga tushiring.

## Notion sahifalari qanday tanlanadi

- `4-mavzu: Sarlavha. izoh` ko'rinishidagi sahifalar dars bo'ladi (eski `4-dars. ...` yozuvi ham tushuniladi). Sayt manzili sahifa nomidan olinadi: `/dasturlash-1/4-mavzu/`. Birinchi `:` yoki `.` dan keyingi qism izoh sifatida chiqadi.
- `Deadline 1`, `Topshiriqlar` — topshiriqlar.
- Nomida `(eski)` yoki `(eski variant)` bor sahifalar va raqamsiz sahifalar o'tkazib yuboriladi; `(yangi variant)` nomdan olib tashlanadi.
- Bir xil raqamli ikki dars bo'lsa, sarlavhasi to'liqrog'i olinadi.

Kurs nomlari, tavsiflari va muallif ma'lumotlari: `src/data/site.json`.

## Testlar

Har bir kursning o'z test bazasi bor. U Notion'da kurs sahifasining ichida turadi, shuning uchun integratsiyaga alohida ulash shart emas:

| Kurs | Notion bazasi |
|---|---|
| Dasturlash 1 | Testlar — Dasturlash 1 |
| Dasturlash 2 | Testlar — Dasturlash 2 |
| Dasturlash asoslari | Testlar — Dasturlash asoslari |

Bazalar manzili `src/data/site.json` da (`courses[].testsDatabaseId`). `npm run sync` barcha bazalardagi savollarni `src/data/tests.json` ga yozadi. Bitta baza o'qilmay qolsa, o'sha kursning eski savollari saytda qoladi.

| Ustun | Nima yoziladi |
|---|---|
| Savol | Savol matni |
| Dars | Dars yoki mavzu raqami (masalan 4) |
| A, B, C, D | Variantlar, kamida ikkitasi |
| Javob | To'g'ri variant(lar). Bitta harf — bitta javobli, bir nechta — ko'p javobli savol |
| Izoh | Javobdan keyin chiqadigan tushuntirish (ixtiyoriy) |
| Kod | Savolga tegishli kod parchasi (ixtiyoriy) |
| Holat | Saytga faqat **Tayyor** savollar chiqadi |

Matnda Notion'ning `kod` belgisi bilan yozilgan so'zlar saytda ham kod bo'lib chiqadi.

Test har doim alohida sahifada yechiladi (`/dasturlash-1/4-mavzu/test/`). Unga dars oxiridagi "Testni boshlash" tugmasi yoki menyudagi **Testlar** bo'limi (`/testlar/`) orqali o'tiladi. `/testlar/` sahifasida kurs va mavzu tanlanadi. Kurs bo'yicha aralash test: `/dasturlash-1/testlar/`. Natijalar faqat talabaning brauzerida (localStorage) saqlanadi.

Faqat test savollarini yangilash (darslarsiz, tezroq): `npm run sync:testlar`.

**Yangi savol saytga chiqishi uchun:** Notion'da Holat'ni **Tayyor** qiling, so'ng kunlik yangilanishni kuting yoki pastdagi "Darhol yangilash" usulidan foydalaning (taxminan 7 daqiqa).

## Internetdagi sayt

Sayt GitHub Pages'da turadi: https://megabit.uz (repozitoriy: `s404ruz/s404ruz.github.io`; eski manzil https://s404ruz.github.io avtomatik megabit.uz ga yo'naltiradi).

Domen DNS'i ahost.uz da: `megabit.uz` uchun GitHub Pages'ning 4 ta A yozuvi (185.199.108–111.153) va `www` uchun `s404ruz.github.io` ga CNAME. Domen GitHub'da tasdiqlangan (`_github-pages-challenge-s404ruz` TXT yozuvi) — bu yozuvni o'chirmang.

- [deploy.yml](../.github/workflows/deploy.yml) saytni Notion'dan yangilab, qayta quradi: har kuni soat 05:00 da (Toshkent), kod GitHub'ga yuklanganda va qo'lda ishga tushirilganda. Avtomatik ishga tushirish GitHub navbati tufayli bir necha soat kechikishi mumkin.
- Darhol yangilash: GitHub'da repozitoriy → **Actions** → **Saytni yangilash** → **Run workflow**.
- Notion tokeni GitHub'da `NOTION_TOKEN` nomli maxfiy o'zgaruvchida (Settings → Secrets and variables → Actions) saqlanadi.
- Notion ishlamay qolsa ham sayt quriladi: repozitoriydagi oxirgi darslar nusxasi ishlatiladi.
- GitHub repozitoriyda 60 kun hech o'zgarish bo'lmasa, kunlik avtomatik ishga tushirishni o'chirib qo'yadi. Unda Actions sahifasida uni qayta yoqish kerak.
