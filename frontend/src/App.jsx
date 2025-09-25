import { useState } from "react";

function App() {
  const [messages, setMessages] = useState([{ text: "Hello! I’m your chatbot 🤖", from: "bot" }]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { text: input, from: "user" }];
    setMessages(newMessages);
    setInput("");

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input })
    });
    const data = await res.json();

    setMessages([...newMessages, { text: data.reply, from: "bot" }]);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <div className="flex-1 p-4 overflow-y-auto">
        {messages.map((msg, idx) => (
          <div key={idx} className={`my-2 p-2 rounded-lg w-fit ${msg.from === "user" ? "ml-auto bg-blue-500 text-white" : "mr-auto bg-gray-300"}`}>
            {msg.text}
          </div>
        ))}
      </div>
      <div className="p-4 flex bg-white shadow">
        <input
          className="flex-1 border rounded-lg px-3 py-2 mr-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
        />
        <button onClick={sendMessage} className="bg-blue-500 text-white px-4 py-2 rounded-lg">Send</button>
      </div>
    </div>
  );
}

export default App;

