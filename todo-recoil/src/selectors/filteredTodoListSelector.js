import { selector } from 'recoil';
import { todoListState } from '../atoms/todoAtom';
import { filterState } from '../atoms/filterAtom';

export const filteredTodoListSelector = selector({
  key: 'filteredTodoListSelector',
  get: ({ get }) => {
    const list = get(todoListState);
    const filter = get(filterState);

    switch (filter) {
      case 'completed':
        return list.filter(todo => todo.completed === true);
      case 'pending':
        return list.filter(todo => todo.completed === false);
      default:
        return list; // 'all'
    }
  },
});