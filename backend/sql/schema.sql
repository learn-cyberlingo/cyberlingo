PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS levels (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  stage TEXT NOT NULL CHECK (stage IN ('basic', 'intermediate', 'advanced')),
  description TEXT NOT NULL,
  order_index INTEGER NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS levels_i18n (
  level_id INTEGER NOT NULL,
  lang TEXT NOT NULL CHECK (lang IN ('en', 'pt', 'es')),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  PRIMARY KEY (level_id, lang),
  FOREIGN KEY(level_id) REFERENCES levels(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS topics (
  id INTEGER PRIMARY KEY,
  category TEXT NOT NULL,
  name TEXT NOT NULL UNIQUE,
  summary TEXT NOT NULL,
  lessons_count INTEGER NOT NULL DEFAULT 0,
  difficulty_focus TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS topics_i18n (
  topic_id INTEGER NOT NULL,
  lang TEXT NOT NULL CHECK (lang IN ('en', 'pt', 'es')),
  category TEXT NOT NULL,
  name TEXT NOT NULL,
  summary TEXT NOT NULL,
  difficulty_focus TEXT NOT NULL,
  PRIMARY KEY (topic_id, lang),
  FOREIGN KEY(topic_id) REFERENCES topics(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS lessons (
  id INTEGER PRIMARY KEY,
  topic_id INTEGER NOT NULL,
  level_id INTEGER NOT NULL,
  lesson_index INTEGER NOT NULL CHECK (lesson_index BETWEEN 1 AND 3),
  slug TEXT NOT NULL UNIQUE,
  xp INTEGER NOT NULL DEFAULT 10,
  estimated_minutes INTEGER NOT NULL DEFAULT 5,
  FOREIGN KEY(topic_id) REFERENCES topics(id) ON DELETE CASCADE,
  FOREIGN KEY(level_id) REFERENCES levels(id) ON DELETE CASCADE,
  UNIQUE (topic_id, level_id, lesson_index)
);

CREATE TABLE IF NOT EXISTS lessons_i18n (
  lesson_id INTEGER NOT NULL,
  lang TEXT NOT NULL CHECK (lang IN ('en', 'pt', 'es')),
  title TEXT NOT NULL,
  PRIMARY KEY (lesson_id, lang),
  FOREIGN KEY(lesson_id) REFERENCES lessons(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS challenge_questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  topic_key TEXT NOT NULL CHECK (topic_key IN (
    'programming_languages',
    'operating_systems',
    'network',
    'databases',
    'cryptography',
    'system_architecture'
  )),
  level_no INTEGER NOT NULL CHECK (level_no BETWEEN 1 AND 6),
  question_index INTEGER NOT NULL CHECK (question_index BETWEEN 1 AND 3),
  cid_dimension TEXT NOT NULL CHECK (cid_dimension IN ('confidentiality', 'integrity', 'availability')),
  question_text TEXT NOT NULL,
  option_a TEXT NOT NULL,
  option_b TEXT NOT NULL,
  option_c TEXT NOT NULL,
  option_d TEXT NOT NULL,
  correct_option_index INTEGER NOT NULL CHECK (correct_option_index BETWEEN 0 AND 3),
  xp INTEGER NOT NULL DEFAULT 40,
  UNIQUE (topic_key, level_no, question_index)
);

CREATE TABLE IF NOT EXISTS challenge_questions_i18n (
  question_id INTEGER NOT NULL,
  lang TEXT NOT NULL CHECK (lang IN ('en', 'pt', 'es')),
  question_text TEXT NOT NULL,
  option_a TEXT NOT NULL,
  option_b TEXT NOT NULL,
  option_c TEXT NOT NULL,
  option_d TEXT NOT NULL,
  PRIMARY KEY (question_id, lang),
  FOREIGN KEY(question_id) REFERENCES challenge_questions(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_lessons_topic_id ON lessons(topic_id);
CREATE INDEX IF NOT EXISTS idx_lessons_level_id ON lessons(level_id);
CREATE INDEX IF NOT EXISTS idx_levels_i18n_lang ON levels_i18n(lang);
CREATE INDEX IF NOT EXISTS idx_topics_i18n_lang ON topics_i18n(lang);
CREATE INDEX IF NOT EXISTS idx_lessons_i18n_lang ON lessons_i18n(lang);
CREATE INDEX IF NOT EXISTS idx_challenge_questions_topic_level ON challenge_questions(topic_key, level_no);
CREATE INDEX IF NOT EXISTS idx_challenge_questions_i18n_lang ON challenge_questions_i18n(lang);

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS user_stats (
  user_id INTEGER PRIMARY KEY,
  xp INTEGER NOT NULL DEFAULT 0,
  levels_completed INTEGER NOT NULL DEFAULT 0,
  streak INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_user_stats_xp ON user_stats(xp DESC);

CREATE TABLE IF NOT EXISTS user_preferences (
  user_id INTEGER PRIMARY KEY,
  active_language TEXT NOT NULL DEFAULT 'en' CHECK (active_language IN ('en', 'pt', 'es')),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS user_challenge_completions (
  user_id INTEGER NOT NULL,
  question_id INTEGER NOT NULL,
  completed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, question_id),
  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY(question_id) REFERENCES challenge_questions(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_user_challenge_completions_user ON user_challenge_completions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_challenge_completions_question ON user_challenge_completions(question_id);

CREATE TABLE IF NOT EXISTS user_level_completions (
  user_id INTEGER NOT NULL,
  level_no INTEGER NOT NULL CHECK (level_no BETWEEN 1 AND 6),
  completed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, level_no),
  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_user_level_completions_user ON user_level_completions(user_id);

CREATE TABLE IF NOT EXISTS sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  revoked_at INTEGER,
  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);
