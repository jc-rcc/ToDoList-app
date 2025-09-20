import React, { useState } from "react";


export default function App() {
return (
<main className="app-container">
<h1>Todo List</h1>
<TodoApp />
</main>
);
}


function TodoApp() {
const [task, setTask] = useState("");
const [todos, setTodos] = useState([]);


const addTask = () => {
if (task.trim() === "") return; // prevent empty tasks
setTodos([...todos, task]);
setTask("");
};


const deleteTask = (index) => {
const updated = todos.filter((_, i) => i !== index);
setTodos(updated);
};


return (
<div className="todo-card">
<div className="input-container">
<input
type="text"
value={task}
onChange={(e) => setTask(e.target.value)}
placeholder="Enter a task..."
/>
<button onClick={addTask} className="add-btn">Add</button>
</div>


<ul className="todo-list">
{todos.map((todo, index) => (
<li key={index} className="todo-item">
<span>{todo}</span>
<button onClick={() => deleteTask(index)} className="delete-btn">Delete</button>
</li>
))}
</ul>
</div>
);
}