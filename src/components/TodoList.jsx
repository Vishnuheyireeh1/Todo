import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteTodo, toggleTodo, editTodo } from '../features/todos/todoSlice';

const TodoList = () => {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const handleSaveEdit = () => {
    if (editItem.text.trim()) {
      dispatch(editTodo({ id: editItem.id, newText: editItem.text }));
      setEditItem(null);
    }
  };

  return (
    <div className="mt-4">
      <ul className="divide-y divide-gray-100">
        {todos.length === 0 && (
          <div className="text-center py-10">
            <p className="text-gray-400 text-sm">No todo's yet. Add one above to get started!</p>
          </div>
        )}

        {todos.map((todo) => (
          <li key={todo.id} className="group flex items-center justify-between py-4 px-2 hover:bg-gray-50 rounded-lg transition-colors">
            <div className="flex items-center gap-3 flex-1">
              {/* Checkbox Toggle */}
              <input 
                type="checkbox" 
                checked={todo.completed}
                onChange={() => dispatch(toggleTodo(todo.id))}
                className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              
              <div className="flex flex-col">
                <span className={`text-sm font-medium transition-all ${todo.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                  {todo.text}
                </span>
                <span className={`text-[10px] font-bold uppercase tracking-tight ${todo.completed ? 'text-green-500' : 'text-amber-500'}`}>
                  {todo.completed ? "Completed" : "Pending"}
                </span>
              </div>
            </div>

            <div className="flex gap-2 ">
              <button 
                onClick={() => setEditItem({ id: todo.id, text: todo.text })}
                className="p-1.5  text-blue-600 bg-blue-50 cursor-pointer rounded-md transition-all"
              >
                Edit
              </button>
              <button 
                onClick={() => setDeleteId(todo.id)}
                className="p-1.5 text-red-600 bg-red-50 rounded-md cursor-pointer transition-all"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* --- SIMPLE CLEAN MODALS --- */}
      {(editItem || deleteId) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-[2px] p-4">
          <div className="bg-white w-full max-w-sm rounded-xl shadow-xl border border-gray-100 p-6">
            
            {editItem ? (
              <>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Edit Task</h3>
                <input 
                  type="text"
                  className="w-full border border-gray-200 rounded-lg p-2.5 text-sm mb-4 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  value={editItem.text}
                  onChange={(e) => setEditItem({ ...editItem, text: e.target.value })}
                  autoFocus
                />
                <div className="flex justify-end gap-2">
                  <button onClick={() => setEditItem(null)} className="px-4 py-2 text-sm text-gray-500 cursor-pointer hover:bg-gray-100 rounded-lg">Cancel</button>
                  <button onClick={handleSaveEdit} className="px-4 py-2 text-sm bg-blue-600 cursor-pointer text-white rounded-lg hover:bg-blue-700 font-medium">Save Changes</button>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Delete Task?</h3>
                <p className="text-sm text-gray-500 mb-6">Are you sure? This cannot be undone.</p>
                <div className="flex justify-end gap-2">
                  <button onClick={() => setDeleteId(null)} className="px-4 py-2 text-sm text-gray-500 cursor-pointer hover:bg-gray-100 rounded-lg">Cancel</button>
                  <button 
                    onClick={() => { dispatch(deleteTodo(deleteId)); setDeleteId(null); }} 
                    className="px-4 py-2 text-sm bg-red-600 cursor-pointer text-white rounded-lg hover:bg-red-700 font-medium"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoList;