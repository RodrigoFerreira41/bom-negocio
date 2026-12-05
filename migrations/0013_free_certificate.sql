-- Uma gratuidade por CPF, independente de matrículas e pagamentos.
CREATE TABLE IF NOT EXISTS academy_free_certificates (
 cpf_hash TEXT PRIMARY KEY,
 user_id TEXT NOT NULL UNIQUE REFERENCES users(id),
 course_id TEXT NOT NULL,
 edition TEXT NOT NULL,
 granted_at INTEGER NOT NULL
);
INSERT OR IGNORE INTO academy_schema(version,applied_at) VALUES('0013_free_certificate',unixepoch());
