import React, { useState } from "react";
import Chat from "./Chat";

export default function App() {
  const [name, setName] = useState("");
  const [userId, setUserId] = useState(null);

  const handleStart = () => {
    if (!name.trim()) return alert("Please enter your name");
    const newUserId = `${name.trim()}_${Date.now()}`;
    setUserId(newUserId);
  };

  if (!userId) { //user needs to enter name before chatting
    return (
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        background: "#f4f4f4",
        width:"100vw"
      }}>
        <h1>Welcome to Global Chat</h1>
        <p>Enter your name to join the conversation:</p>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "10px",
            fontSize: "16px",
            marginTop: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        />
        <button
          onClick={handleStart}
          style={{
            marginTop: "15px",
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "5px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            cursor: "pointer"
          }}
        >
          Join Chat
        </button>
      </div>
    );
  }

  return ( 
  <div style={{width:"80vw",marginLeft:"10%"}}>
    <Chat userId={userId} name={name} />
  </div>  
    );
}
