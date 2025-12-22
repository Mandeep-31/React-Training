import { useState } from "react";

const Count = () => {
  const [count, setCount] = useState(0);

  const decrement = () => {
    // Uses functional updates to decrease by 2
    setCount((prev) => prev - 1);
    setCount((prev) => prev - 1);
  };

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <div >
      <h2>Counter Component</h2>
      <button onClick={decrement}>Decrement (-2)</button>
      <h3>Current Count: {count}</h3>
      <button onClick={increment}>Increment (+1)</button>
    </div>
  );
};

export default Count;