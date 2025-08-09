
import Title from "./Title";
import AddTodo from "./AddTodo";
import TodoList from "./TodoList";
import FilterToolBar from "./FilterToolBar";
import { useState } from "react";

//קומפוננטת אב= מכאן נקראות כל הקומפוננטות
function TodoApp() {
    const [todos, setTodos] = useState([]);
    const [filter, setFilter] = useState("all");

    //פונקציה שמופעלת כשמוסיפים משימה חדשה
    const handleAddTodo = (text) => {
        const newTodo = {
            id: Date.now(),
            text,
            completed: false,
        };
        setTodos([...todos, newTodo]);
    };

    //פונקציה שמסמנת/מבצעת ביטול ביצוע למשימה (כשהמשתמש מסמן תיבה)
    const toggleTodo = (id) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };
// פונקציה למחיקת משימה לפי id
    const deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    const filteredTodos = todos.filter((todo) => {
        if (filter === "active") return !todo.completed;
        if (filter === "completed") return todo.completed;
        return true;
    });

    return (
        <div className="wrapper">
            <Title />
            <AddTodo onAdd={handleAddTodo} />
            <FilterToolBar selected={filter} onSelectFilter={setFilter} />
            <TodoList
                todos={filteredTodos}
                toggleTodo={toggleTodo}
                deleteTodo={deleteTodo}
            />
        </div>
    );
}

export default TodoApp;
