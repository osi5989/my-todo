import "./TodoList.css";

//קומפוננטה שאחראית על
function TodoList({ todos, toggleTodo, deleteTodo }) {
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className={`todo-item ${todo.completed ? "completed" : ""}`}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)} />
          <span>{todo.text}</span>
          <button onClick={() => deleteTodo(todo.id)}>🗑️</button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;


