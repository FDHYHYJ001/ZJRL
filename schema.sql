CREATE TABLE IF NOT EXISTS watch_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tmdb_id INTEGER,
  media_type TEXT,
  title TEXT,
  season INTEGER,
  episode INTEGER,
  watched_at INTEGER,
  progress REAL,
  source TEXT
);
CREATE TABLE IF NOT EXISTS sync_tokens (
  provider TEXT PRIMARY KEY,
  access_token TEXT,
  refresh_token TEXT,
  expires_at INTEGER,
  last_sync_at INTEGER
);
