import { useState } from "react";
function App() {
  const [todoList, setTodo] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const handleChange = (event) => {
    setInput(event.target.value);
  };
  const handleAddTodo = () => {
    if (input === "") return;
    if (editId !== null) {
      setTodo(
        todoList.map((todo) =>
          todo.id === editId ? { ...todo, value: input } : todo
        )
      );
      setEditId(null);
    } else {
      setTodo([
        ...todoList,
        {
          id: todoList.length + 1,
          value: input,
        },
      ]);
    }
    setInput("");
  };
  const handleDelete = (id) => {
    setTodo(todoList.filter((todo) => todo.id !== id));
  };
  const handleEdit = (todo) => {
    setInput(todo.value);
    setEditId(todo.id);
  };
  return (
    <div>
      <h1>Todo List</h1>
      <input
        type="text"
        value={input}
        onChange={handleChange}
        placeholder="Enter todo"
      />
      <button onClick={handleAddTodo}>
        {editId !== null ? "Update Todo" : "Add"}
      </button>
      <button onClick={() => setTodo([])}>Delete All</button>
      <button onClick={() => setInput("")}>Clear Input</button>

      <ul>
        {todoList.map((todo) => (
          <li key={todo.id}>
            {todo.value} <button onClick={() => handleEdit(todo)}>Edit</button>{" "}
            <button onClick={() => handleDelete(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;
