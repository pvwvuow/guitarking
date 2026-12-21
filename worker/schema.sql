CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,name TEXT NOT NULL,email TEXT UNIQUE NOT NULL,pass_hash TEXT NOT NULL,salt TEXT NOT NULL,role TEXT NOT NULL DEFAULT 'user',created INTEGER NOT NULL,email_verified INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES users(id),expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS user_data(user_id TEXT PRIMARY KEY REFERENCES users(id),data TEXT NOT NULL,updated INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS auth_attempts(k TEXT NOT NULL,ts INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS idx_auth_attempts ON auth_attempts(k,ts);
-- One-time email-verification / password-reset tokens, SHA-256 hashed.
-- The deployed D1 gets this table plus users.email_verified from the
-- Worker's idempotent ensureSchema() (existing accounts grandfathered
-- as verified); this file is the fresh-install shape.
CREATE TABLE IF NOT EXISTS auth_tokens(token_hash TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES users(id),purpose TEXT NOT NULL,expires INTEGER NOT NULL,created INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS idx_auth_tokens_user ON auth_tokens(user_id,purpose);
