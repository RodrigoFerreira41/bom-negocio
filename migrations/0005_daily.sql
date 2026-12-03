CREATE TABLE IF NOT EXISTS academy_daily_progress (
 user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, course_id TEXT NOT NULL,
 pages_json TEXT NOT NULL DEFAULT '[]', best_grade REAL, attempts INTEGER NOT NULL DEFAULT 0,
 certificate_requested_at INTEGER, certificate_fee_cents INTEGER NOT NULL DEFAULT 3000,
 updated_at INTEGER NOT NULL, PRIMARY KEY(user_id,course_id)
);
INSERT OR IGNORE INTO academy_schema(version,applied_at) VALUES('0005_daily',unixepoch());
