# Server: hisoblar va guruhlar

Server talabalarning Telegram orqali kirishi va guruhlar ro'yxati uchun kerak. Kodi `server/` papkasida, Cloudflare Workers va D1 bazasida bepul ishlaydi. Server ishlamay qolsa ham darslar va mashq testlari ochiq turaveradi.

## Birinchi marta ulash

1. [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up) da hisob oching. Bepul tarif yetadi, karta kerak emas.
2. Telegram'da [@BotFather](https://t.me/BotFather) ga `/newbot` yozing, botga nom va username bering. U token beradi.
3. `server/.env` faylini yarating va tokenni yozing:

   ```
   BOT_TOKEN=123456:ABC...
   ```

   Bu fayl git'ga tushmaydi. Tokenni hech kimga yubormang.
4. `server` papkasida:

   ```powershell
   npm install
   npx wrangler login
   npm run ulash
   ```

   `wrangler login` brauzerda Cloudflare ruxsatini so'raydi. `npm run ulash` botga xabar yozishingizni kutadi va o'qituvchi huquqini shu hisobga beradi. Cloudflare birinchi marta `workers.dev` manzili uchun nom so'rashi mumkin.
5. `src/data/site.json` va `server/wrangler.toml` o'zgarishlarini GitHub'ga yuboring. Shundan keyin saytda **Hisobim** bo'limi paydo bo'ladi.

## Guruh ochish

1. Saytda **Hisobim** orqali kiring va **O'qituvchi paneli** ni oching.
2. Guruh yarating, talabalar ro'yxatini har qatorga bitta ismdan qo'ying.
3. Guruh kodini talabalarga bering. Ular **Hisobim** sahifasida Telegram orqali kirib, kodni yozadi va o'z ismini tanlaydi.
4. Panelda so'rovlarni tasdiqlang.

Talaba Telegram hisobini almashtirsa, panelda uning yonidagi **Uzish** ni bosing: ism bo'shaydi va yangi hisobdan qayta tanlanadi.

## Yana bitta o'qituvchi qo'shish

O'qituvchi botga `/id` yozadi va raqamini oladi. Raqamni `server/.env` dagi `TEACHER_IDS` ga vergul bilan qo'shing va `npm run ulash` ni qayta ishga tushiring.

## Kodni o'zgartirganda

| Buyruq (`server/` ichida) | Nima qiladi |
| --- | --- |
| `npm run dev` | Serverni kompyuterda ishga tushiradi. Oldin `.dev.vars.example` dan `.dev.vars` nusxa oling |
| `npm test` | Serverni vaqtinchalik baza bilan to'liq tekshiradi |
| `npm run check` | TypeScript xatolarini tekshiradi |
| `npm run deploy` | Yangi kodni internetga chiqaradi |

## Nima saqlanadi

Telegram ID, Telegram'dagi ism, guruh va ro'yxatdagi ism-familiya. Telefon raqami va username saqlanmaydi. Talabalar ro'yxati faqat D1 bazasida turadi, GitHub'ga tushmaydi.
