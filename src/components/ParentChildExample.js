import React, { useState } from "react";
import Child from "./Child";
import "./ParentChildExample.css";

function ParentChildExample() {
  const [message, setMessage] = useState("Hello from Parent!");

  const updateMessage = () => {
    setMessage("Message updated by Child!");
  };

  return (
    <div className="parent-container">
      <h2>Parent-Child Props Example</h2>
      <p className="parent-message">Parent Message: {message}</p>

      {/* Pass message and function as props */}
      <Child message={message} changeMessage={updateMessage} />
    </div>
  );
}

export default ParentChildExample;