-- Migração aditiva. Nenhuma conta, configuração ou dado existente é substituído.
CREATE TABLE IF NOT EXISTS academy_schema (version TEXT PRIMARY KEY, applied_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS academy_enrollments (
 user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, course_id TEXT NOT NULL, edition TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','suspended')), origin TEXT NOT NULL,
 certificate_right INTEGER NOT NULL DEFAULT 0 CHECK(certificate_right IN (0,1)), created_at INTEGER NOT NULL,
 PRIMARY KEY(user_id,course_id,edition)
);
CREATE TABLE IF NOT EXISTS academy_progress (
 user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, course_id TEXT NOT NULL, edition TEXT NOT NULL,
 lesson_id TEXT NOT NULL, completed INTEGER NOT NULL DEFAULT 0 CHECK(completed IN (0,1)), note TEXT NOT NULL DEFAULT '',
 revision INTEGER NOT NULL DEFAULT 1, updated_at INTEGER NOT NULL, PRIMARY KEY(user_id,course_id,edition,lesson_id)
);
CREATE TABLE IF NOT EXISTS academy_activities (
 user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, course_id TEXT NOT NULL, edition TEXT NOT NULL,
 module_id TEXT NOT NULL, response TEXT NOT NULL, revision INTEGER NOT NULL DEFAULT 1, updated_at INTEGER NOT NULL,
 PRIMARY KEY(user_id,course_id,edition,module_id)
);
CREATE TABLE IF NOT EXISTS academy_banks (
 id TEXT PRIMARY KEY, course_id TEXT NOT NULL, edition TEXT NOT NULL, questions_json TEXT NOT NULL,
 reviewer_id TEXT REFERENCES users(id) ON DELETE SET NULL, created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS academy_exams (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, course_id TEXT NOT NULL,
 edition TEXT NOT NULL, bank_id TEXT NOT NULL REFERENCES academy_banks(id), questions_json TEXT NOT NULL,
 created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL, submitted_at INTEGER,
 answers_json TEXT, grade REAL CHECK(grade >= 0 AND grade <= 100)
);
CREATE INDEX IF NOT EXISTS academy_exam_owner ON academy_exams(user_id,course_id,edition);
CREATE TABLE IF NOT EXISTS academy_practices (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, course_id TEXT NOT NULL,
 edition TEXT NOT NULL, response TEXT NOT NULL, created_at INTEGER NOT NULL, reviewed_at INTEGER,
 reviewer_id TEXT REFERENCES users(id) ON DELETE SET NULL, rubric_json TEXT, feedback TEXT, grade REAL,
 critical_failure INTEGER NOT NULL DEFAULT 0 CHECK(critical_failure IN (0,1))
);
CREATE TABLE IF NOT EXISTS academy_tickets (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, category TEXT NOT NULL,
 subject TEXT NOT NULL, message TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'open', reply TEXT,
 created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS academy_commerce (
 id TEXT PRIMARY KEY, kind TEXT NOT NULL, data_json TEXT NOT NULL, revision INTEGER NOT NULL DEFAULT 1,
 updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS academy_orders (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, items_json TEXT NOT NULL,
 total_cents INTEGER NOT NULL CHECK(total_cents >= 0), status TEXT NOT NULL, created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS academy_certificates (
 id TEXT PRIMARY KEY, code TEXT NOT NULL UNIQUE, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 course_id TEXT NOT NULL, edition TEXT NOT NULL, snapshot_json TEXT NOT NULL, issued_at INTEGER NOT NULL,
 revoked_at INTEGER, revocation_reason TEXT, UNIQUE(user_id,course_id,edition)
);
CREATE TABLE IF NOT EXISTS academy_audit (
 id TEXT PRIMARY KEY, actor_id TEXT REFERENCES users(id) ON DELETE SET NULL, action TEXT NOT NULL,
 resource TEXT NOT NULL, created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS academy_admin_sessions (
 token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 session_hash TEXT NOT NULL, expires_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS academy_mfa_used (
 user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, step INTEGER NOT NULL,
 PRIMARY KEY(user_id,step)
);
CREATE TABLE IF NOT EXISTS academy_roles (
 user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
 role TEXT NOT NULL CHECK(role IN ('instructor','support'))
);
CREATE TABLE IF NOT EXISTS academy_mfa (
 user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, encrypted_secret TEXT NOT NULL,
 active INTEGER NOT NULL DEFAULT 0 CHECK(active IN (0,1)), issued_at INTEGER NOT NULL, session_hash TEXT NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS academy_practice_pending ON academy_practices(user_id,course_id,edition) WHERE reviewed_at IS NULL;
INSERT INTO academy_schema(version,applied_at) VALUES('0002_academy',unixepoch()) ON CONFLICT(version) DO NOTHING;
