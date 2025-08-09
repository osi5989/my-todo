import "./TodoItem.css";

//קומפוננטה שאחראית על פריט אחד מתוך הרשימה
function TodoItem({ todo, onToggle, onDelete }) {
    return (
        <li>
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)} />
            <span>
                {todo.text}
            </span>
            <button className="btn" onClick={() => onDelete(todo.id)}>🗑️</button>
        </li>
    );
}

export default TodoItem;
