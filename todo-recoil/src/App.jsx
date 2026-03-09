import { RecoilRoot } from 'recoil';
import { TodoInput } from './components/TodoInput';
import { FilterButtons } from './components/FilterButtons';
import { TodoList } from './components/TodoList';
import './App.css';

function App() {
  return (
    <RecoilRoot>
      <div className="app-container">
        <h1>Lista de Tarefas com Recoil</h1>
        <TodoInput />
        <FilterButtons />
        <TodoList />
      </div>
    </RecoilRoot>
  );
}

export default App;