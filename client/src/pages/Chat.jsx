import { useState } from 'react';
import axios from 'axios';

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const send = async (e) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', text: input };
    setMessages((m) => [...m, userMsg]);
    setLoading(true);

    try {
      // If the project is configured to use Google provider on the client (Vite env), send provider:'google'
  // Client provider selection: prefer Vertex if VITE_USE_VERTEX=true, otherwise Google if VITE_USE_GOOGLE=true
  const useVertex = import.meta.env.VITE_USE_VERTEX === 'true';
  const useGoogle = import.meta.env.VITE_USE_GOOGLE === 'true';
  const provider = useVertex ? 'vertex' : useGoogle ? 'google' : undefined;
  const res = await axios.post(`${API_BASE}/api/chat`, { message: input, provider });
      const reply = res.data.reply || 'No reply';
      setMessages((m) => [...m, { role: 'bot', text: reply }]);
      setInput('');
    } catch (err) {
      console.error('Chat send error', err);
      setMessages((m) => [...m, { role: 'bot', text: 'Error: could not get reply' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 760, margin: '40px auto', padding: 20 }}>
      <h2>Chatbot</h2>
      <div style={{ minHeight: 300, border: '1px solid #ddd', borderRadius: 6, padding: 12, overflowY: 'auto', background: '#fff' }}>
        {messages.length === 0 ? (
          <p style={{ color: '#666' }}>Say hi — try: "hello" or "summarize: This is a long text..."</p>
        ) : (
          messages.map((m, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 12, color: '#888', marginBottom: 4 }}>{m.role === 'user' ? 'You' : 'Bot'}</div>
              <div style={{ background: m.role === 'user' ? '#e9f7ef' : '#f1f3f5', padding: 10, borderRadius: 6 }}>{m.text}</div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={send} style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          style={{ flex: 1, padding: 10, borderRadius: 6, border: '1px solid #ccc' }}
        />
        <button type="submit" disabled={loading} style={{ padding: '10px 16px', borderRadius: 6 }}>
          {loading ? 'Sending...' : 'Send'}
        </button>
      </form>
    </div>
  );
};

export default Chat;
