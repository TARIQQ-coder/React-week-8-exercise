import React, { useState } from "react";

const Counter = () => {
  // Declare state variable
  const [count, setCount] = useState(0);

  // Function to increase count
  const increaseCount = () => {
    setCount(count + 1);
  };

  return (
    <div style={{
      textAlign: "center",
      marginTop: "50px",
      fontFamily: "Arial, sans-serif"
    }}>
      <h2>Counter: {count}</h2>
      <button 
        onClick={increaseCount} 
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          borderRadius: "5px",
          border: "none",
          backgroundColor: "#4CAF50",
          color: "white"
        }}
      >
        Increase
      </button>
    </div>
  );
};

export default Counter;
