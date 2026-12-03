CREATE TABLE IF NOT EXISTS academy_thematic_attempts (
 id TEXT PRIMARY KEY,
 user_id TEXT NOT NULL, course_id TEXT NOT NULL, edition TEXT NOT NULL,
 module INTEGER NOT NULL CHECK(module BETWEEN 1 AND 10),
 grade INTEGER NOT NULL CHECK(grade IN(0,2,4,6,8,10)), submitted_at INTEGER NOT NULL,
 FOREIGN KEY(user_id,course_id,edition)
 REFERENCES academy_thematic_enrollments(user_id,course_id,edition) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS academy_thematic_attempts_lookup
 ON academy_thematic_attempts(user_id,course_id,edition,module);
INSERT OR IGNORE INTO academy_schema(version,applied_at) VALUES('0007_thematic_assessment',unixepoch());
