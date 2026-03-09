import { atom } from 'recoil';

// Cada tarefa será um objeto com id, texto e concluída (boolean)
export const todoListState = atom({
  key: 'todoListState', // identificador único
  default: [],          // valor inicial (lista vazia)
});