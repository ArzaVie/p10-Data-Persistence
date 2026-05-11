import * as SQLite from 'expo-sqlite';

export const db = SQLite.openDatabaseSync('noteapp.db'); 
export const initDatabase = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS notes (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      content TEXT DEFAULT '',
      tags TEXT DEFAULT '[]',
      color TEXT DEFAULT '#FFFFFF',
      is_synced INTEGER DEFAULT 0,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
  `); 
  db.execSync('CREATE INDEX IF NOT EXISTS idx_notes_updated ON notes (updated_at DESC);');
};