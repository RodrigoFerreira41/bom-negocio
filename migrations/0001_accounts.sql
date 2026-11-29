PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS users (
 id TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE,
 password_hash TEXT NOT NULL, salt TEXT NOT NULL, recovery_hash TEXT NOT NULL,
 credits INTEGER NOT NULL DEFAULT 0 CHECK(credits >= 0), created_at INTEGER NOT NULL,
 terms_version TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
 token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_expiry ON sessions(expires_at);
CREATE TABLE IF NOT EXISTS workspaces (
 user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
 data TEXT NOT NULL, revision INTEGER NOT NULL DEFAULT 1, updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS attempts (
 bucket TEXT PRIMARY KEY, count INTEGER NOT NULL DEFAULT 0, expires_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS ai_requests (
 id TEXT PRIMARY KEY, user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
 request_hash TEXT NOT NULL, provider TEXT NOT NULL, model TEXT NOT NULL,
 created_at INTEGER NOT NULL, day TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'pending', result_json TEXT,
 input_tokens INTEGER NOT NULL DEFAULT 0, output_tokens INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS ai_requests_day ON ai_requests(day);
CREATE INDEX IF NOT EXISTS ai_requests_user ON ai_requests(user_id, created_at);
CREATE TRIGGER IF NOT EXISTS spend_credit AFTER INSERT ON ai_requests
 BEGIN UPDATE users SET credits = credits - 1 WHERE id = NEW.user_id; END;
CREATE TRIGGER IF NOT EXISTS erase_responses BEFORE DELETE ON users
 BEGIN UPDATE ai_requests SET result_json = NULL WHERE user_id = OLD.id; END;
CREATE TABLE IF NOT EXISTS credit_events (
 id TEXT PRIMARY KEY, actor_id TEXT REFERENCES users(id) ON DELETE SET NULL,
 user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
 amount INTEGER NOT NULL, created_at INTEGER NOT NULL
);
