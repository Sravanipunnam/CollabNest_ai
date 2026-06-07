import { useState } from "react";
import api from "../services/api.js";

export default function Assistant() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! I'm your CollabNest AI assistant. Ask me to break down a project, prioritize tasks, or draft a summary." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send(e) {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = { role: "user", content: input };
    const history = messages;
    setMessages([...history, userMsg]);
    setInput(""); setLoading(true);
    try {
      const { data } = await api.post("/ai/chat", { message: input, history });
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setMessages((m) => [...m, { role: "assistant", content: "⚠️ " + (err?.response?.data?.message || "AI request failed") }]);
    } finally { setLoading(false); }
  }

  return (
    <div className="page chat-page">
      <h1>AI Assistant</h1>
      <div className="chat">
        {messages.map((m, i) => (
          <div key={i} className={`bubble ${m.role}`}>{m.content}</div>
        ))}
        {loading && <div className="bubble assistant">Thinking…</div>}
      </div>
      <form className="chat-input" onSubmit={send}>
        <input placeholder="Ask anything…" value={input} onChange={(e) => setInput(e.target.value)} />
        <button className="btn btn-primary" disabled={loading}>Send</button>
      </form>
    </div>
  );
}
