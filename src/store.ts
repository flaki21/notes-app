import { configureStore } from "@reduxjs/toolkit";
import noteReducer from './features/notes/notesSlice'
const STORAGE_KEY = 'notes-items';
export const store = configureStore({
    reducer:{
        notes:noteReducer
    }
})
export type RootState = ReturnType<typeof store.getState>;
store.subscribe(() => {
  try {
    const items = store.getState().notes.items;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // хранилище недоступно или переполнено — приложение продолжает работать
  }
});