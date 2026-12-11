CREATE TABLE IF NOT EXISTS shipsite_contact_messages (id TEXT PRIMARY KEY, path TEXT NOT NULL, payload TEXT NOT NULL, message TEXT NOT NULL, reply_to TEXT, created_at TEXT NOT NULL);
