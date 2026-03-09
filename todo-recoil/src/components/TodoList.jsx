import { useRecoilValue } from 'recoil';
import { filteredTodoListSelector } from '../selectors/filteredTodoListSelector';
import { TodoItem } from './TodoItem';

export const TodoList = () => {
  const todoList = useRecoilValue(filteredTodoListSelector);

  return (
    <ul className="todo-list">
      {todoList.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
};