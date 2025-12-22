import { useState } from "react";

function Boolean({ onToggle }) {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    const newValue = !isOn;
    setIsOn(newValue);
    onToggle(newValue);   // send value to App.jsx
  };

  return (
    <div>
      <h2>Status: {isOn ? "True" : "False"}</h2>
      <button onClick={handleToggle}>Toggle Status</button>
    </div>
  );
}

export default Boolean;
