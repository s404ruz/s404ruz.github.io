-- 1-bosqich: Telegram orqali kirish, guruhlar va talabalar ro'yxati.
-- Vaqtlar Unix soniyada saqlanadi. Tokenlarning o'zi emas, SHA-256 xeshi saqlanadi.

CREATE TABLE accounts (
  telegram_id INTEGER PRIMARY KEY,
  first_name  TEXT NOT NULL,          -- Telegram'dagi ism, faqat o'qituvchiga tanish uchun
  created_at  INTEGER NOT NULL
);

-- Saytda "kirish" bosilganda ochiladi, 10 daqiqa yashaydi
CREATE TABLE login_requests (
  id          TEXT PRIMARY KEY,       -- t.me/<bot>?start=<id>
  secret_hash TEXT NOT NULL,          -- kirishni boshlagan brauzernigina taniydi
  telegram_id INTEGER,
  first_name  TEXT,
  code_hash   TEXT,
  attempts    INTEGER NOT NULL DEFAULT 0,
  expires_at  INTEGER NOT NULL
);
CREATE INDEX login_requests_expires ON login_requests (expires_at);

CREATE TABLE sessions (
  token_hash  TEXT PRIMARY KEY,
  telegram_id INTEGER NOT NULL REFERENCES accounts (telegram_id) ON DELETE CASCADE,
  expires_at  INTEGER NOT NULL
);
CREATE INDEX sessions_expires ON sessions (expires_at);

CREATE TABLE groups (
  id         INTEGER PRIMARY KEY,
  name       TEXT NOT NULL,
  join_code  TEXT NOT NULL UNIQUE,
  archived   INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);

CREATE TABLE students (
  id        INTEGER PRIMARY KEY,
  group_id  INTEGER NOT NULL REFERENCES groups (id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  UNIQUE (group_id, full_name)
);

-- Telegram hisobi <-> ro'yxatdagi talaba
CREATE TABLE links (
  id          INTEGER PRIMARY KEY,
  group_id    INTEGER NOT NULL REFERENCES groups (id) ON DELETE CASCADE,
  student_id  INTEGER NOT NULL REFERENCES students (id) ON DELETE CASCADE,
  telegram_id INTEGER NOT NULL REFERENCES accounts (telegram_id) ON DELETE CASCADE,
  status      TEXT NOT NULL CHECK (status IN ('pending', 'approved')),
  created_at  INTEGER NOT NULL,
  UNIQUE (group_id, telegram_id)      -- bir hisob bir guruhda bitta ism
);
CREATE UNIQUE INDEX links_one_approved ON links (student_id) WHERE status = 'approved';
CREATE INDEX links_student ON links (student_id);
CREATE INDEX links_telegram ON links (telegram_id);
