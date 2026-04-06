import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../features/todos/todoSlice';

const AddTodo = () => {
  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const handleAdd = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch(addTodo(text));
    setText('');
  };

  return (
    <form onSubmit={handleAdd} className="flex gap-2">
      <input 
        type="text"
        className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new todo..."
      />
      <button className="bg-blue-600 cursor-pointer hover:bg-blue-700 text-white px-5 py-3 rounded-xl text-sm font-bold shadow-sm shadow-blue-200 transition-all active:scale-95">
        Add Task
      </button>
    </form>
  );
};

export default AddTodo;