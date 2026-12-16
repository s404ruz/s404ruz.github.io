---
title: "Deadline 4"
course: "dasturlash-2"
kind: "topshiriq"
number: 4
slug: "topshiriq-4"
notionId: "330bf1d8-d31f-805e-b65d-db99b2d84ba5"
updated: "2026-03-27T13:32:00.000Z"
---

### 1-topshiriq (Oson daraja): Geometrik shakllar

**Vazifa:** `Shape` nomli abstrakt klass yarating. Unda `calculateArea()` (yuzani hisoblash) va `draw()` (shakl nomini chiqarish) toza virtual funksiyalari bo‘lsin.

- `Circle` (Aylana), `Rectangle` (To‘rtburchak) va `Triangle` (Uchburchak) klasslarini `Shape`dan meros qilib oling.
- `main` funksiyasida `Shape*` turidagi massiv yarating va turli shakllar obyektlarini unga joylab, sikl yordamida har birining yuzasini hisoblang.

### 2-topshiriq (O‘rta daraja): Xodimlar ish haqi tizimi

**Vazifa:** `Employee` abstrakt klassini yarating. Unda xodimning ismi va ID raqami saqlansin.

- `calculateSalary()` toza virtual funksiyasini qo‘shing.
- `FullTimeEmployee` (Oylik maosh: fiksirlangan summa) va `ContractEmployee` (Oylik maosh: ishlagan soati * soatbay stavka) klasslarini yarating.
- `main` funksiyasida polimorfizm orqali barcha xodimlarning umumiy oylik xarajatlarini hisoblaydigan dastur yozing.

### 3-topshiriq (Murakkab daraja): Aqlli uy qurilmalari (Smart Home)

**Vazifa:** `ISmartDevice` interfeysini (faqat toza virtual funksiyalardan iborat klass) yarating. Unda `turnOn()`, `turnOff()` va `getDeviceStatus()` funksiyalari bo‘lsin.

- `Light` (Chiroq), `Thermostat` (Termostat) va `SecurityCamera` (Kamera) klasslarini yarating.
- Har bir klass o‘ziga xos xususiyatga ega bo‘lsin (masalan, Termostatda harorat, Kamerada yozib olish holati).
- `SmartHomeManager` klassini yarating. U o‘zida barcha qurilmalar ro‘yxatini saqlasin va bitta buyruq bilan barcha qurilmalarni o‘chiradigan yoki holatini ko‘rsatadigan funksiyalarga ega bo‘lsin.
