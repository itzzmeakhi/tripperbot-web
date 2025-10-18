import React, { useState } from "react";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    const userMessage = { sender: "user", message: input };
    setMessages([...messages, userMessage]);

    const response = await fetch("http://localhost:5005/webhooks/rest/webhook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sender: "user", message: input })
    });

    const data = await response.json();
    const botMessages = data.map((msg) => ({
      sender: "bot",
      message: msg.text,
    }));
    setMessages([...messages, userMessage, ...botMessages]);
    setInput("");
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h2>TripperBot 🇮🇳</h2>
      <div style={{ border: "1px solid #ccc", padding: "10px", height: "300px", overflowY: "auto" }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ margin: "5px", textAlign: msg.sender === "user" ? "right" : "left" }}>
            <b>{msg.sender === "user" ? "You" : "Bot"}:</b> {msg.message}
          </div>
        ))}
      </div>
      <input
        style={{ width: "80%", marginTop: "10px" }}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your message..."
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;
