import { createSlice} from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
export interface Note {
    id:string,
    title:string,
    text:string
}
interface NotesState {
    items:Note[]
}

const STORAGE_KEY = 'notes-items';

function loadInitialNotes(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // первый запуск — мок-данные
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    // битый JSON или недоступный localStorage — начинаем с пустого списка
    return [];
  }
} 
const initialState:NotesState = {
    items:loadInitialNotes()
}
const NotesSlice = createSlice({
    name:'notes',
    initialState,
    reducers:{
        noteAdded(state,action:PayloadAction<{title:string,text:string}>){
            const newId = state.items.length > 0 ? Math.max(...state.items.map((n)=> Number(n.id) +1)):1
            state.items.push({id:String(newId),...action.payload})},
        noteUpdated(state,action:PayloadAction<Note>){
            const index = state.items.findIndex((n) => n.id === action.payload.id)
            if(index != -1){
                state.items[index]= action.payload
            }
        },
        noteRemoved(state,action:PayloadAction<string>){
            state.items = state.items.filter((n)=> n.id !== action.payload)
        }

}})
export const {noteAdded, noteUpdated, noteRemoved} = NotesSlice.actions
export default NotesSlice.reducer