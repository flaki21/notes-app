import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { noteRemoved } from '../features/notes/notesSlice';



interface NoteListProps {
  onEdit: (id: string) => void;
}

function NoteList({ onEdit }: NoteListProps) {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.notes.items);

  return (
    <ul className="notes-list">
      {items.map((el) => (
        <li className="note-card" key={el.id}>
          <div className="note-card__body">
            <h3 className="note-card__title">{el.title}</h3>
            <p className="note-card__text">{el.text}</p>
          </div>
          <div className="note-card__buttons">
            <button type="button" onClick={() => onEdit(el.id)}>Изменить</button>
            <button type="button" onClick={() => dispatch(noteRemoved(el.id))}>Удалить</button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default NoteList;


