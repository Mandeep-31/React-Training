import { useEffect, useState } from "react";
import "./App.css";
// import ItemList from "./itemfile";
// import Parent from "./parent";
// import Boolean from "./Boolean";
import Count from "./count";
// const Chname = "Developer";
// import Navbar from "./Components/Navbar.jsx";
//import TodoList from "./TodoList.jsx";
// const Stdnames = () => {
//   const items = ["Adarsh", "Papu", "Saugat"];
//   const [limit] = useState(3);
//   const croppedItems = items.slice(0, limit);

//   return (
//     <div>
//       <h3>Toppers</h3>
//       <ul>
//         {croppedItems.map((item, index) => (
//           <li key={index}>{item}</li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// function App() {

// 2. Define the toggle function
// const handleToggle = () => {
//   setIsOn((prevState) => !prevState);
// };
// const [count, setCount] = useState(0); // Initial value is 0

// Function to handle decrement
// const decrement = () => {
//   setCount((prevState) => prevState - 1); // Decrease the count by 1
//   setCount((prevState) => prevState - 1);
// };
// const increment = () => {
//   setCount(count + 1); // Decrease the count by 1
// };
// return (
//   <div className={`${them?"bg-black text-white":"bg-white text-black"} h-screen`}>
//     {/* <h1>Hello, {Chname}</h1>
//     {/* <ItemList />
//     <Stdnames /> */}
//     <Parent />
//       <hr />

//     {/* 3. Display the current status */}
//     {/* <h2>Status: {isOn ? "True" : "False"}</h2> */}

//     {/* 4. Link the button to the function */}
//     {/* <button onClick={handleToggle}>Toggle Status</button> */}

//     <hr />
//     {/* <button onClick={decrement}>Decrement</button>
//     <h1>Current Count: {count}</h1>
//     <button onClick={increment}>Increment</button> */}
//     {/* Boolean component */}
//     <Boolean onToggle={setIsOn} />
//     <hr />
//     {/* Using the same toggle value */}
//     {/* <h3>Value in App.jsx: {isOn ? "True" : "False"}</h3> */}
//     <Count />
//     const [isOn, setIsOn] = useState("");
//     const [them,setThem]=useState(false);
//     <Navbar them={them} setThem={setThem} />
//   </div>
// );

// }
// function App() {
//   const [Input, setInput] = useState("");
//   const type = (event) => {
//     setInput(event.target.value);
//     console.log(Input );
//   };
//   return (
//     <>
//       <h2>{Input}</h2>
//       <input type="text" onChange={type} />
//       <button onClick={() => setInput("")}>Reset</button>
//     </>
//   );
// }
// export default App;
// function App() {
//   const [todoList, setTodo] = useState([]);
//   const [input, setInput] = useState("");
//   const [editId, setEditId] = useState(null);
//   const handleChange = (event) => {
//     setInput(event.target.value);
//   };
//   const handleAddTodo = () => {
//     if (input === "") return;
//     if (editId !== null) {
//       setTodo(
//         todoList.map((todo) =>
//           todo.id === editId ? { ...todo, value: input } : todo
//         )
//       );
//       setEditId(null);
//     } else {
//       setTodo([
//         ...todoList,
//         {
//           id: todoList.length + 1,
//           value: input,
//         },
//       ]);
//     }
//     setInput("");
//   };
//   const handleDelete = (id) => {
//     setTodo(todoList.filter((todo) => todo.id !== id));
//   };
//   const handleEdit = (todo) => {
//     setInput(todo.value);
//     setEditId(todo.id);
//   };
//   return (
//     <div>
//       <h1>Todo List</h1>
//       <input
//         type="text"
//         value={input}
//         onChange={handleChange}
//         placeholder="Enter todo"
//       />
//       <button onClick={handleAddTodo}>
//         {editId !== null ? "Update Todo" : "Add"}
//       </button>
//       <button onClick={() => setTodo([])}>Delete All</button>
//       <button onClick={() => setInput("")}>Clear Input</button>

//       <ul>
//         {todoList.map((todo) => (
//           <li key={todo.id}>
//             {todo.value}{" "}
//             <button onClick={() => handleEdit(todo)}>Edit</button>{" "}
//             <button onClick={() => handleDelete(todo.id)}>Delete</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }
// export default App;

// function App() {
//   // state for counter
//   const [count, setCount] = useState(0);

//   // functions to change count
//   const increment = () => {
//     setCount(count + 1);
//   };

//   const decrement = () => {
//     setCount(count - 1);
//   };

//   return (
//     <div className="App">
//       <h1>React Demo App</h1>

//       {/* Counter Component */}
//       <Count
//         count={count}
//         increment={increment}
//         decrement={decrement}
//       />

//       <hr />

//       {/* Todo List Component */}
//       <TodoList />
//     </div>
//   );
// }

// export default App;
function App() {
  const [quotes, setQuotes] = useState([]);
  const [character, setCharacter] = useState("Luffy");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchQuote = async (e) => {
    try {
      e.preventDefault();
      setLoading(true);
      setError(null);

      const response = await fetch(
        `https://yurippe.vercel.app/api/quotes?character=${character}&random=5`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch quotes");
      }

      const data = await response.json();

      if (!data || data.length === 0) {
        throw new Error("No quotes found for this character");
      }

      setQuotes(data);
    } catch (err) {
      setError(err.message);
      setQuotes([]);
    } finally {
      setLoading(false);
    }
  };

  // Enter key handler
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchQuote();
    }
  };

  return (
    <div>
      <h1>Anime Quotes</h1>

      <label htmlFor="character">Character Name:</label>
      <input
        id="character"
        type="text"
        value={character}
        onChange={(e) => setCharacter(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Enter character name"
        disabled={loading}
      />

      {/* Button trigger */}
      <button onClick={fetchQuote} disabled={loading}>
        Get Quotes
      </button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ol>
        {quotes.map((quote, index) => (
          <li key={index}>
            <strong>Quote:</strong> {quote.quote}
            <br />
            <em>- {quote.author}</em>
          </li>
        ))}
      </ol>

      <Count />
    </div>
  );
}

export default App;
