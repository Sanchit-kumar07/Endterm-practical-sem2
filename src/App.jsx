import React, { useState } from "react";

function App() {
  
  const [name, setName] = useState("");

  return (
    <div>
      <h3>Enter your name:</h3>

      {/* input field */}
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {/* display name in real time */}
      <p>Your name is: {name}</p>
    </div>
  );
}

export default App;