-- Dados pessoais cifrados; nenhum CPF é publicado na consulta de certificados.
CREATE TABLE IF NOT EXISTS user_profiles (
 user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
 email_hash TEXT NOT NULL UNIQUE, cpf_hash TEXT NOT NULL UNIQUE,
 full_name_cipher TEXT NOT NULL, email_cipher TEXT NOT NULL, cpf_cipher TEXT NOT NULL,
 terms_version TEXT NOT NULL, privacy_version TEXT NOT NULL, accepted_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS password_resets (
 token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 expires_at INTEGER NOT NULL, used_at INTEGER
);
CREATE INDEX IF NOT EXISTS password_resets_expiry ON password_resets(expires_at);
CREATE TABLE IF NOT EXISTS academy_subscriptions (
 user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
 active_until INTEGER NOT NULL, source TEXT NOT NULL
);
INSERT OR IGNORE INTO academy_schema(version,applied_at) VALUES('0004_identity',unixepoch());
