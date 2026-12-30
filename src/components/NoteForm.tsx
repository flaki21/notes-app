import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { noteAdded, noteUpdated } from '../features/notes/notesSlice';
import type { Note } from '../features/notes/notesSlice';

interface NoteFormProps {
  editingNote: Note | undefined;
  onSaveDone: () => void;
}

export function NoteForm({ editingNote, onSaveDone }: NoteFormProps) {
  const [title, setTitle] = useState(editingNote?.title ?? '');
  const [text, setText] = useState(editingNote?.text ?? '');
  const dispatch = useDispatch();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !text.trim()) return;

    if (editingNote) {
      dispatch(noteUpdated({ ...editingNote, title, text }));
      onSaveDone();
    } else {
      dispatch(noteAdded({ title, text }));
      setTitle('');
      setText('');
    }
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <h2>{editingNote ? 'Редактирование заметки' : 'Новая заметка'}</h2>

      <input
        type="text"
        className="note-form__title"
        placeholder="Заголовок"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="note-form__text"
        placeholder="Текст заметки"
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="note-form__buttons">
        <button type="submit">{editingNote ? 'Сохранить' : 'Добавить'}</button>
        {editingNote && (
          <button type="button" onClick={onSaveDone}>Отмена</button>
        )}
      </div>
    </form>
  );
}