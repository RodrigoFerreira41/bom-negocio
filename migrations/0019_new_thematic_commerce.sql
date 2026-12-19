-- Separate thematic certificate orders. Existing SGI price constraints are preserved.
CREATE TABLE IF NOT EXISTS academy_new_thematic_payment_intents (
 id TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 course_id TEXT NOT NULL CHECK(course_id IN ('qsms-008','qsms-014','qsms-015','qsms-016','qsms-017','qsms-018','qsms-019','qsms-020','qsms-021','qsms-022')),edition TEXT NOT NULL CHECK(((course_id='qsms-008' AND edition='arvore-causas-2026-01') OR (course_id='qsms-014' AND edition='pareto-2026-01') OR (course_id='qsms-015' AND edition='histogram-2026-01') OR (course_id='qsms-016' AND edition='scatter-2026-01') OR (course_id='qsms-017' AND edition='control-2026-01') OR (course_id='qsms-018' AND edition='affinity-2026-01') OR (course_id='qsms-019' AND edition='relations-2026-01') OR (course_id='qsms-020' AND edition='tree-2026-01') OR (course_id='qsms-021' AND edition='matrix-2026-01') OR (course_id='qsms-022' AND edition='data-matrix-2026-01'))),
 total_cents INTEGER NOT NULL CHECK(total_cents=3000),currency TEXT NOT NULL CHECK(currency='BRL'),
 live_mode INTEGER NOT NULL CHECK(live_mode IN(0,1)),idempotency_key TEXT NOT NULL,status TEXT NOT NULL,
 preference_id TEXT UNIQUE,checkout_url TEXT,created_at INTEGER NOT NULL,UNIQUE(user_id,idempotency_key)
);
CREATE TABLE IF NOT EXISTS academy_new_thematic_provider_payments (
 id TEXT PRIMARY KEY,intent_id TEXT NOT NULL REFERENCES academy_new_thematic_payment_intents(id) ON DELETE CASCADE,
 status TEXT NOT NULL,active INTEGER NOT NULL CHECK(active IN(0,1)),terminal INTEGER NOT NULL CHECK(terminal IN(0,1)),provider_updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS academy_new_thematic_entitlements (
 user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,course_id TEXT NOT NULL,edition TEXT NOT NULL,
 payment_id TEXT PRIMARY KEY REFERENCES academy_new_thematic_provider_payments(id) ON DELETE CASCADE,active INTEGER NOT NULL CHECK(active IN(0,1))
);
CREATE INDEX IF NOT EXISTS academy_new_thematic_entitlements_owner ON academy_new_thematic_entitlements(user_id,course_id,edition,active);
INSERT OR IGNORE INTO academy_schema(version,applied_at) VALUES('0019_new_thematic_commerce',unixepoch());
