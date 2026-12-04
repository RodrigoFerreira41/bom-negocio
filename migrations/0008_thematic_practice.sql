CREATE TABLE IF NOT EXISTS academy_thematic_practices (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL, course_id TEXT NOT NULL, edition TEXT NOT NULL,
 response TEXT NOT NULL, created_at INTEGER NOT NULL,
 grade REAL CHECK(grade BETWEEN 0 AND 100), rubric_json TEXT, feedback TEXT,
 critical_failure INTEGER CHECK(critical_failure IN (0,1)), reviewer_id TEXT REFERENCES users(id), reviewed_at INTEGER,
 FOREIGN KEY(user_id,course_id,edition) REFERENCES academy_thematic_enrollments(user_id,course_id,edition) ON DELETE CASCADE
);
CREATE UNIQUE INDEX IF NOT EXISTS academy_thematic_one_pending_practice
 ON academy_thematic_practices(user_id,course_id,edition) WHERE reviewed_at IS NULL;
INSERT OR IGNORE INTO academy_schema(version,applied_at) VALUES('0008_thematic_practice',unixepoch());
