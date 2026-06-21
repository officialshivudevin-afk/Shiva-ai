import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!message) return;

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();

    setChat([...chat, { user: message, bot: data.reply }]);
    setMessage("");
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h2>Shiva AI 🤖</h2>

      {chat.map((c, i) => (
        <div key={i} style={{ marginBottom: 10 }}>
          <p><b>You:</b> {c.user}</p>
          <p><b>AI:</b> {c.bot}</p>
        </div>
      ))}

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type message..."
        style={{ width: "70%", padding: 8 }}
      />
      <button onClick={sendMessage} style={{ padding: 8 }}>
        Send
      </button>
    </div>
  );
        }
