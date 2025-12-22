import { useState } from "react";
import "./App.css";
// // import ItemList from "./itemfile";
// import Parent from "./parent";
// import Boolean from "./Boolean";
// import Count from "./count";
// // const name = "Developer";
// import Navbar from "./Components/Navbar.jsx";

// // const Stdnames = () => {
// //   const items = ["Adarsh", "Papu", "Saugat"];
// //   const [limit] = useState(3);
// //   const croppedItems = items.slice(0, limit);

// //   return (
// //     <div>
// //       <h3>Toppers</h3>
// //       <ul>
// //         {croppedItems.map((item, index) => (
// //           <li key={index}>{item}</li>
// //         ))}
// //       </ul>
// //     </div>
// //   );
// // };

// // function App() {

 

//   // 2. Define the toggle function
//   // const handleToggle = () => {
//   //   setIsOn((prevState) => !prevState);
//   // };
//   // const [count, setCount] = useState(0); // Initial value is 0

//   // // Function to handle decrement
//   // const decrement = () => {
//   //   setCount((prevState) => prevState - 1); // Decrease the count by 1
//   //   setCount((prevState) => prevState - 1);
//   // };
//   // const increment = () => {
//   //   setCount(count + 1); // Decrease the count by 1
//   // };
//   // return (
//   //   <div className={`${them?"bg-black text-white":"bg-white text-black"} h-screen`}>
//   //     {/* <h1>Hello, {name}</h1>
//   //     {/* <ItemList />
//   //     <Stdnames /> */}
//   //     <Parent />
//   //       <hr />
      
//   //     {/* 3. Display the current status */}
//   //     {/* <h2>Status: {isOn ? "True" : "False"}</h2> */}
      
//   //     {/* 4. Link the button to the function */}
//   //     {/* <button onClick={handleToggle}>Toggle Status</button> */}
     
      
//   //     <hr />
//   //     {/* <button onClick={decrement}>Decrement</button>
//   //     <h1>Current Count: {count}</h1>
//   //     <button onClick={increment}>Increment</button> */}
//   //     {/* Boolean component */}
//   //     <Boolean onToggle={setIsOn} />
//   //     <hr />
//   //     {/* Using the same toggle value */}
//   //     {/* <h3>Value in App.jsx: {isOn ? "True" : "False"}</h3> */}
//   //     <Count />
//   //     const [isOn, setIsOn] = useState("");
//   //     const [them,setThem]=useState(false);
//   //     <Navbar them={them} setThem={setThem} />
//   //   </div>
//   // );

// // }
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
            {todo.value}{" "}
            <button onClick={() => handleEdit(todo)}>Edit</button>{" "}
            <button onClick={() => handleDelete(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;
