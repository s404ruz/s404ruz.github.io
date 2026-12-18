<div align="center">

# Megabit.uz

**Dasturlashni bosqichma-bosqich o'rganish uchun o'quv qo'llanmalar va testlar**

[![Sayt](https://img.shields.io/badge/sayt-megabit.uz-0056d6?style=flat-square)](https://megabit.uz)
[![Saytni yangilash](https://github.com/s404ruz/s404ruz.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/s404ruz/s404ruz.github.io/actions/workflows/deploy.yml)
[![Astro](https://img.shields.io/badge/Astro-static-ff5d01?style=flat-square&logo=astro&logoColor=white)](https://astro.build)

[**Saytni ochish →**](https://megabit.uz)

</div>

## Saytda nimalar bor

- **Darslar** — har bir mavzu bo'yicha matn, kod namunalari (rangli belgilash bilan) va rasmlar.
- **Testlar** — har bir mavzu bo'yicha o'z-o'zini tekshirish testi hamda kurs bo'yicha aralash test. Natijalar talabaning brauzerida saqlanadi.
- **Qidiruv** — barcha darslar bo'yicha.
- **Telefonga moslashgan** ko'rinish.

## Qanday ishlaydi

Darsliklar va test savollari Notion'da yoziladi. Sayt ulardan avtomatik quriladi va har kuni yangilanadi.

```mermaid
flowchart LR
    A["Notion<br/>darslar va testlar"] -->|har kuni 05:00| B["GitHub Actions<br/>sinxronlash"]
    B --> C["Astro<br/>statik sayt"]
    C --> D["GitHub Pages"]
    D --> E(["megabit.uz"])
```

## Loyiha tuzilmasi

```text
├── scripts/sync-notion.mjs     Notion'dan darslar va testlarni yuklash
├── src/
│   ├── content/lessons/        darslar (sinxronlashda avtomatik yoziladi)
│   ├── data/site.json          kurslar, tavsiflar, muallif
│   ├── data/tests.json         test savollari (avtomatik yoziladi)
│   ├── pages/                  sayt sahifalari
│   ├── scripts/quiz.ts         test yechish mantiqi
│   └── styles/global.css       ko'rinish
├── public/notion/              darslardagi rasmlar
├── server/                     talabalar hisobi serveri (Cloudflare Workers)
└── .github/workflows/          kunlik yangilash va joylash
```

## Ishga tushirish

```powershell
npm install
npm run sync      # Notion'dan yuklash (NOTION_TOKEN kerak)
npm run dev       # http://localhost:4321
```

Notion'ni ulash, test bazasi ustunlari, domen va avtomatik yangilanish haqida batafsil: **[docs/QOLLANMA.md](docs/QOLLANMA.md)**. Talabalar hisobi va guruhlar serveri: **[docs/SERVER.md](docs/SERVER.md)**.

## Muallif

**Shohruz Turgunaliev** — darsliklar muallifi.

## Litsenziya

- **Dastur kodi** — [MIT](LICENSE).
- **Darslik matnlari, rasmlar va test savollari** — [CC BY-NC 4.0](LICENSE-CONTENT.md): manbani ko'rsatib, tijoratsiz maqsadda erkin foydalanish mumkin.
