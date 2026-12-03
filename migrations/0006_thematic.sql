CREATE TABLE IF NOT EXISTS academy_thematic_enrollments (
 user_id TEXT NOT NULL REFERENCES user_profiles(user_id) ON DELETE CASCADE,
 course_id TEXT NOT NULL, edition TEXT NOT NULL, enrolled_at INTEGER NOT NULL,
 PRIMARY KEY(user_id,course_id,edition)
);
CREATE TABLE IF NOT EXISTS academy_thematic_pages (
 user_id TEXT NOT NULL, course_id TEXT NOT NULL, edition TEXT NOT NULL,
 page INTEGER NOT NULL CHECK(page BETWEEN 1 AND 150), recorded_at INTEGER NOT NULL,
 PRIMARY KEY(user_id,course_id,edition,page),
 FOREIGN KEY(user_id,course_id,edition)
 REFERENCES academy_thematic_enrollments(user_id,course_id,edition) ON DELETE CASCADE
);
INSERT OR IGNORE INTO academy_schema(version,applied_at) VALUES('0006_thematic',unixepoch());
