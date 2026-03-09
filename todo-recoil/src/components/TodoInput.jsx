import { useState } from 'react';
import { useSetRecoilState } from 'recoil';
import { todoListState } from '../atoms/todoAtom';

let nextId = 0;

export const TodoInput = () => {
  const [inputValue, setInputValue] = useState('');
  const setTodoList = useSetRecoilState(todoListState);

  const addTodo = () => {
    if (inputValue.trim() === '') return;
    setTodoList(oldList => [
      ...oldList,
      {
        id: nextId++,
        text: inputValue,
        completed: false,
      },
    ]);
    setInputValue('');
  };

  return (
    <div className="todo-input-container">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Digite uma nova tarefa..."
      />
      <button onClick={addTodo}>Adicionar</button>
    </div>
  );
};