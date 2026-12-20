import { useState, useRef, useEffect } from "react";

const STARTERS = [
  "What is SampleSathi?",
  "What can Gauransh do?",
  "How do I contact him?",
];

export default function AskChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, loading]);

  const send = async (text) => {
    const q = (text || input).trim();
    if (!q || loading) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text: q }]);
    setLoading(true);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      let data = null;
      try {
        data = await res.json();
      } catch (parseError) {
        data = null;
      }
      if (!res.ok || !data || !data.answer) {
        throw new Error(
          (data && data.error) ||
            "The chat is not available right now. Please email Gauransh at gauranshkate.it@gmail.com."
        );
      }
      setMessages((m) => [...m, { role: "assistant", text: data.answer }]);
    } catch (e) {
      setMessages((m) => [...m, { role: "assistant", text: e.message || "Something went wrong." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button className="askFab" onClick={() => setOpen((o) => !o)} aria-label="Ask about Gauransh">
        {open ? "Close" : "Ask about my work"}
      </button>
      {open && (
        <div className="askPanel" role="dialog" aria-label="Ask about Gauransh">
          <div className="askHead">
            <strong>Ask about Gauransh</strong>
            <button onClick={() => setOpen(false)} aria-label="Close chat">x</button>
          </div>
          <div className="askBody" ref={listRef}>
            {messages.length === 0 && (
              <div className="askChips">
                {STARTERS.map((c) => (
                  <button key={c} onClick={() => send(c)}>{c}</button>
                ))}
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`askBubble ${m.role}`}>{m.text}</div>
            ))}
            {loading && <div className="askBubble assistant">Thinking...</div>}
          </div>
          <form className="askForm" onSubmit={(e) => { e.preventDefault(); send(); }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              maxLength={500}
              aria-label="Your question"
            />
            <button type="submit" disabled={loading || !input.trim()}>Send</button>
          </form>
        </div>
      )}
    </>
  );
}