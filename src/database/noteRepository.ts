import { db } from './schema';

export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[]; // Simpan sebagai JSON string di DB
  color: string;
  is_synced: boolean;
  created_at: number;
  updated_at: number;
}

export const insertNote = (note : Omit<Note, 'is_synced'>) => {
    const statement = db.prepareSync(`
        INSERT INTO notes (id, title, content, tags, color, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, 0, ?, ?, ?)
    `); 
    
    try {
        statement.executeSync([
            note.id,
            note.title,
            note.content,
            note.tags,
            note.color,
            note.created_at,
            note.updated_at
        ]);
    } finally {        statement.finalizeSync();
    }
};

export const getAllNotes = (): Note[] => {
  return db.getAllSync<Note>('SELECT * FROM notes ORDER BY updated_at DESC'); 
};

export const searchNotes = (query: string): Note[] => {
  return db.getAllSync<Note>(
    'SELECT * FROM notes WHERE title LIKE ? OR content LIKE ?', 
    [`%${query}%`, `%${query}%`]
  ); 
};

export const updateNote = (id: string, title: string, content: string) => {
  db.runSync(
    'UPDATE notes SET title = ?, content = ?, updated_at = ?, is_synced = 0 WHERE id = ?',
    [title, content, Date.now(), id]
  );
};

export const deleteNote = (id: string) => {
  db.runSync('DELETE FROM notes WHERE id = ?', [id]);
};
