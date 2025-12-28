import TodoItem from "./TodoItem";

export default function TodoList({ todos, onToggle, onDeleteTodo }) {
  return (
    <ul className="space-y-3">
      {todos.map((todo) => (
        <TodoItem
          todo={todo}
          key={todo.id}
          onToggle={onToggle}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </ul>
  );
}
