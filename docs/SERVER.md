# Server: hisoblar, guruhlar va dars testlari

Server talabalarning Telegram orqali kirishi, guruhlar ro'yxati va dars paytidagi testlar uchun kerak. Kodi `server/` papkasida, Cloudflare Workers va D1 bazasida bepul ishlaydi. Server ishlamay qolsa ham darslar va mashq testlari ochiq turaveradi.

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

## Dars testi

**Bir marta:** Notion'da **Nazorat savollari** sahifasini saytning integratsiyasiga ulang (••• → Connections) va `server` papkasida `npm run ulash` ni ishga tushiring. U loyiha papkasidagi `.env` dan `NOTION_TOKEN` ni olib, Cloudflare'ga maxfiy qiymat qilib yozadi.

**Testdan oldin:** O'qituvchi paneli → **Dars testlari**. Kurs va manbani tanlang (Mashq yoki Nazorat), **Savollarni Notion'dan yangilash** ni bosing, mavzularni, savollar soni va vaqtni belgilab, testni oching.

**Darsda:**

1. Ekranda QR kod va test kodini ko'rsating. Talabalar kirganda ro'yxatda "Kirdi" belgisi chiqadi.
2. **Testni boshlash** ni bosing. Savollar hammada bir vaqtda ochiladi, vaqt umumiy. Kechikkan talaba qolgan vaqtda yechadi.
3. Kim nechta savolga javob berganini jonli ko'rasiz. Kerak bo'lsa vaqt qo'shing yoki testni erta yakunlang.
4. Yakunlangach ballar chiqadi. Talaba o'z natijasini ko'radi; to'g'ri javoblar faqat ochishda belgilangan bo'lsa ko'rinadi.

Telefoni yoki Telegram'i yo'q talabaga ro'yxatdan **Shaxsiy kod** bering: u istalgan kompyuterda megabit.uz/test sahifasida test kodi va shaxsiy kodni yozadi. Kod bir marta ishlaydi.

Savollar va variantlar tartibi har bir talabada har xil. Javoblar belgilangan zahoti saqlanadi: internet uzilsa yoki sahifa yopilsa, qayta kirib davom ettirish mumkin. To'g'ri javoblar test yakunlanguncha talabaning brauzeriga yuborilmaydi.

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

Telegram ID, Telegram'dagi ism, guruh, ro'yxatdagi ism-familiya va dars testlaridagi javoblar. Telefon raqami va username saqlanmaydi. Talabalar ro'yxati, natijalar va Nazorat savollari faqat D1 bazasida turadi, GitHub'ga tushmaydi. Talaba ro'yxatdan yoki test paneldan o'chirilsa, natijalari ham o'chadi.
