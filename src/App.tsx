import { useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from './store';
import type { Note } from './features/notes/notesSlice';
import { NoteForm } from './components/NoteForm';
import NoteList from './components/NoteList';

export default function App() {
  const items = useSelector((state: RootState) => state.notes.items);
  const [editingNote, setEditingNote] = useState<Note | undefined>();

  function handleEdit(id: string) {
    setEditingNote(items.find((n) => n.id === id));
  }

  function handleSaveDone() {
    setEditingNote(undefined);
  }

  return (
    <main className="app">
      <header className="app__header">
        <h1>Notes App</h1>
      </header>

      <section className="app__form">
        <NoteForm editingNote={editingNote} onSaveDone={handleSaveDone} />
      </section>

      <section className="app__list">
        <NoteList onEdit={handleEdit} />
      </section>
    </main>
  );
}
