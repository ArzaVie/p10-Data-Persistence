import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TextInput } from 'react-native';
import { getAllNotes, searchNotes, Note } from '../database/noteRepository'; 

const NoteList = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Fungsi untuk memuat data
  const loadNotes = () => {
    if (searchQuery.length > 0) {
      // Implementasi pencarian sesuai Tugas 9.1 poin 3 
      const filteredData = searchNotes(searchQuery); 
      setNotes(filteredData);
    } else {
      // Ambil semua data dari SQLite [cite: 107]
      const data = getAllNotes();
      setNotes(data);
    }
  };

  useEffect(() => {
    loadNotes();
  }, [searchQuery]); // Reload setiap kali mengetik di pencarian

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Notes</Text>
      
      {/* Input Pencarian (Tugas 9.1 poin 3)  */}
      <TextInput
        style={styles.searchBar}
        placeholder="Cari catatan..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {notes.length === 0 ? (
        <Text style={styles.empty}>
          {searchQuery ? 'Hasil tidak ditemukan' : 'Belum ada catatan. Yuk tambah!'}
        </Text>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.noteItem}>
              <Text style={styles.title}>{item.title}</Text>
              {/* Menampilkan isi konten  */}
              <Text numberOfLines={2} style={styles.contentSnippet}>{item.content}</Text>
              <Text style={styles.date}>
                {new Date(item.created_at).toLocaleDateString()} 
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  searchBar: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  empty: { textAlign: 'center', marginTop: 50, color: 'gray' },
  noteItem: {
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2, // Tambah shadow sedikit
    borderLeftWidth: 5,
    borderLeftColor: '#007AFF',
  },
  title: { fontSize: 18, fontWeight: '600' },
  contentSnippet: { fontSize: 14, color: '#666', marginTop: 4 },
  date: { fontSize: 10, color: 'gray', marginTop: 8 },
});

export default NoteList;