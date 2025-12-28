export default function TodoItem({ todo, onToggle, onDeleteTodo }) {
  const { text, id, completed } = todo;

  return (
    <li className="group flex justify-between items-center bg-white/90 backdrop-blur-sm p-5 shadow-md hover:shadow-xl rounded-xl border border-gray-100 transition-all duration-200 hover:border-indigo-200 hover:-translate-y-0.5">
      <div className="flex items-center flex-1 min-w-0">
        <input
          className="accent-indigo-600 mr-4 w-5 h-5 cursor-pointer flex-shrink-0"
          type="checkbox"
          checked={completed}
          onChange={() => onToggle(id)}
        />
        <span className={`text-gray-800 text-lg break-words ${completed ? "line-through text-gray-400" : ""}`}>
          {text}
        </span>
      </div>
      <button
        className="ml-4 text-gray-400 text-2xl rounded-full bg-red-50 hover:bg-red-500 hover:text-white w-9 h-9 flex items-center justify-center leading-none transition-all duration-200 flex-shrink-0 shadow-sm hover:shadow-md transform hover:scale-110 active:scale-95"
        onClick={() => onDeleteTodo(id)}
      >
        &times;
      </button>
    </li>
  );
}
