import React from "react";

function Child({ message, changeMessage }) {
  return (
    <div className="child-card">
      <h3>Child Component</h3>
      <p>Message from Parent: {message}</p>
      <button onClick={changeMessage}>Change Parent Message</button>
    </div>
  );
}

export default Child;