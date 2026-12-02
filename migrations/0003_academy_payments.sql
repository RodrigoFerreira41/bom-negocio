-- Additive preparation only. Deployment does not apply this migration or activate sales.
CREATE TABLE IF NOT EXISTS academy_payment_intents (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 course_id TEXT NOT NULL, edition TEXT NOT NULL, total_cents INTEGER NOT NULL CHECK(total_cents=49900),
 currency TEXT NOT NULL CHECK(currency='BRL'), live_mode INTEGER NOT NULL CHECK(live_mode IN(0,1)),
 idempotency_key TEXT NOT NULL, status TEXT NOT NULL, preference_id TEXT UNIQUE, checkout_url TEXT,
 created_at INTEGER NOT NULL, UNIQUE(user_id,idempotency_key)
);
CREATE TABLE IF NOT EXISTS academy_provider_payments (
 id TEXT PRIMARY KEY,intent_id TEXT NOT NULL REFERENCES academy_payment_intents(id) ON DELETE CASCADE,
 status TEXT NOT NULL,active INTEGER NOT NULL CHECK(active IN(0,1)),terminal INTEGER NOT NULL CHECK(terminal IN(0,1)),provider_updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS academy_entitlements (
 user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,course_id TEXT NOT NULL,edition TEXT NOT NULL,
 payment_id TEXT PRIMARY KEY REFERENCES academy_provider_payments(id) ON DELETE CASCADE,active INTEGER NOT NULL CHECK(active IN(0,1))
);
CREATE INDEX IF NOT EXISTS academy_entitlements_owner ON academy_entitlements(user_id,course_id,edition,active);
INSERT INTO academy_schema(version,applied_at) VALUES('0003_academy_payments',unixepoch()) ON CONFLICT DO NOTHING;
