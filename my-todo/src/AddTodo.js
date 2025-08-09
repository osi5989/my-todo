import { useState } from "react";
import "./AddTodo.css";

//קומפוננטה שאחראית על הקלט מהמשתמש
function AddTodo({ onAdd }) {
  const [task, setTask] = useState("");

  const handleAdd = () => {
    if (task.trim() === "") return;
    onAdd(task);
    setTask("");
  };

  return (
    <div className="todo-logic-box">
      <input
        className="todo-input"
        type="text"
        placeholder="I need to..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button className="add-btn" onClick={handleAdd}>+</button>
    </div>
  );
}

export default AddTodo;