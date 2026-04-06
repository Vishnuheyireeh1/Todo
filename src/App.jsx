import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';

function App() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white border border-gray-100 shadow-sm rounded-3xl p-8">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Workspace</h1>
          <p className="text-sm text-gray-500">Manage Todo's efficiently.</p>
        </header>
        
        <AddTodo />
        <div className="mt-8 border-t border-gray-50 pt-6">
          <TodoList />
        </div>
      </div>
    </div>
  );
}

export default App;