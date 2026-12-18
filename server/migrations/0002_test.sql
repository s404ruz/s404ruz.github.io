-- 2-bosqich: dars paytidagi test.

-- Notion'dan ko'chirilgan savollar. source: 'mashq' (saytda ham ochiq) yoki 'nazorat' (faqat shu bazada).
CREATE TABLE questions (
  id     TEXT PRIMARY KEY,
  source TEXT NOT NULL CHECK (source IN ('mashq', 'nazorat')),
  course TEXT NOT NULL,
  lesson INTEGER NOT NULL,
  data   TEXT NOT NULL,               -- JSON: question, code, options, answer, explanation
  run    INTEGER NOT NULL             -- oxirgi yangilash; unda uchramagan savollar o'chiriladi
);
CREATE INDEX questions_pick ON questions (source, course, lesson);

-- Holat alohida saqlanmaydi: started_at yo'q = kutilmoqda, ends_at o'tgan = yakunlangan.
CREATE TABLE exams (
  id           INTEGER PRIMARY KEY,
  code         TEXT NOT NULL UNIQUE,
  group_id     INTEGER NOT NULL REFERENCES groups (id) ON DELETE CASCADE,
  title        TEXT NOT NULL,
  source       TEXT NOT NULL,
  duration     INTEGER NOT NULL,      -- soniya
  show_answers INTEGER NOT NULL,      -- yakunlangach to'g'ri javoblar ko'rinsinmi
  questions    TEXT NOT NULL,         -- savollar nusxasi: Notion'dagi keyingi o'zgarish natijani buzmaydi
  created_at   INTEGER NOT NULL,
  started_at   INTEGER,
  ends_at      INTEGER
);
CREATE INDEX exams_group ON exams (group_id);

CREATE TABLE attempts (
  id           INTEGER PRIMARY KEY,
  exam_id      INTEGER NOT NULL REFERENCES exams (id) ON DELETE CASCADE,
  student_id   INTEGER NOT NULL REFERENCES students (id) ON DELETE CASCADE,
  token_hash   TEXT UNIQUE,           -- testni ochgan qurilma
  pass_hash    TEXT,                  -- telefonsiz talaba uchun bir martalik kod
  answers      TEXT NOT NULL DEFAULT '{}',  -- {"savol raqami": ["A"]}
  joined_at    INTEGER,
  submitted_at INTEGER,
  UNIQUE (exam_id, student_id)        -- bitta urinish
);
CREATE INDEX attempts_student ON attempts (student_id);
