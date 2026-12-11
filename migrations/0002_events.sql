CREATE TABLE IF NOT EXISTS shipsite_events(id TEXT PRIMARY KEY,name TEXT,path TEXT,props TEXT,occurred_at TEXT,sid TEXT);
CREATE INDEX IF NOT EXISTS event_time ON shipsite_events(occurred_at);
