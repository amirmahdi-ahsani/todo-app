import { useState } from "react";

export default function Header({ onUpdateTodos }) {
  const [query, setQuery] = useState("");

  function handleAddTodo() {
    if (!query.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: query,
      completed: false,
    };
    onUpdateTodos(newTodo);
    setQuery("");
  }

  function handleKeyDown(e) {
    if (e.code === "Enter") handleAddTodo();
  }

  return (
    <div className="mb-8">
      <h1 className="text-5xl font-extrabold mb-2 text-center bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
        Todo App
      </h1>
      <p className="text-center text-gray-500 mb-6 text-sm">Stay organized and productive</p>

      <div className="flex gap-2 shadow-lg rounded-xl overflow-hidden">
        <input
          className="flex-1 border-0 bg-gray-50 px-5 py-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:bg-white transition-all duration-200"
          type="text"
          placeholder="What needs to be done?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
          onClick={handleAddTodo}
        >
          Add
        </button>
      </div>
    </div>
  );
}
