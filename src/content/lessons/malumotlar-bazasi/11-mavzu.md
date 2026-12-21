---
title: "Tranzaksiyalar va parallellik"
course: "malumotlar-bazasi"
kind: "mavzu"
number: 11
slug: "11-mavzu"
notionId: "3c1bf1d8-d31f-8076-9498-c25d6408cf85"
updated: "2026-12-18T08:15:00.000Z"
---

---

**15 daq — Tranzaksiya:** BEGIN, COMMIT, ROLLBACK, SAVEPOINT, autocommit

**15 daq — ACID:** atomarlik, izchillik, izolyatsiya, bardoshlilik

> Ramkani "pul o'tkazmasi" emas, **"ikkita foydalanuvchi bir vaqtda oxirgi joyni band qildi"** misolida bering — talabaning o'z loyihasiga yaqinroq.

**20 daq — Parallellik anomaliyalari:** yo'qolgan yangilanish (lost update); dirty read; non-repeatable read; phantom read

**15 daq — Izolyatsiya darajalari:** Read Uncommitted, Read Committed, Repeatable Read, Serializable — va har biri qaysi anomaliyani to'sadi _(jadval ko'rinishida bitta slaydda)_

**15 daq — Mexanizmlar:** blokirovka; shared va exclusive lock; blokirovka darajasi; deadlock; optimistik va pessimistik yondashuv; MVCC; WAL; recovery

**Ko'nikma:** deadlock nima uchun yuzaga kelishini tushuntira olish; loyihasi uchun izolyatsiya darajasini asosli tanlay olish.

_Amaliyotga:_ ikkita terminal, bitta satr — deadlock ni qo'lda hosil qilish.

---
