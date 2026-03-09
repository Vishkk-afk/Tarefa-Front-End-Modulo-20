import { useSetRecoilState } from 'recoil';
import { todoListState } from '../atoms/todoAtom';

export const TodoItem = ({ todo }) => {
  const setTodoList = useSetRecoilState(todoListState);

  const toggleCompletion = () => {
    setTodoList(oldList =>
      oldList.map(item =>
        item.id === todo.id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const removeTodo = () => {
    setTodoList(oldList => oldList.filter(item => item.id !== todo.id));
  };

  return (
    <li className="todo-item">
      <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
        {todo.text}
      </span>
      <button onClick={toggleCompletion}>
        {todo.completed ? 'Desmarcar' : 'Concluir'}
      </button>
      <button onClick={removeTodo}>Remover</button>
    </li>
  );
};