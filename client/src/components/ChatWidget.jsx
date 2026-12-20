import { useEffect, useRef, useState } from 'react';
import { API_URL } from '../config';
import Logo from './Logo';
const prompts = [
  'What projects has Arohi built?',
  'Summarize Arohi’s skills',
  'Tell me about her internship',
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hi! I’m Arohi’s AI assistant. Ask me about her skills, education, or projects.' },
  ]);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);

  const sendMessage = async (message) => {
    const question = message.trim();
    if (!question || loading) return;
    setMessages((value) => [...value, { role: 'user', text: question }]);
    setInput('');
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'The AI assistant could not answer.');
      setMessages((value) => [...value, { role: 'assistant', text: data.answer }]);
    } catch (error) {
      setMessages((value) => [...value, { role: 'assistant', text: error.message }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`chat-widget ${open ? 'open' : ''}`}>
      {open && (
        <section className="chat-panel" aria-label="Ask Arohi's AI">
          <header className="chat-header">
            <div className="chat-header-brand">
              <Logo size="sm" title="AS — Arohi Srivastava" />
              <span className="chat-status" />
              <strong>Ask Arohi's AI</strong>
            </div>
            <button type="button" aria-label="Close chat" onClick={() => setOpen(false)}>×</button>
          </header>
          <div className="chat-messages">
            {messages.map((message, index) => <div className={`chat-message ${message.role}`} key={index}>{message.text}</div>)}
            {loading && <div className="typing" aria-label="Assistant is typing"><i /><i /><i /></div>}
            <div ref={endRef} />
          </div>
          <div className="quick-prompts">
            {prompts.map((prompt) => <button type="button" key={prompt} onClick={() => sendMessage(prompt)}>{prompt}</button>)}
          </div>
          <form className="chat-input" onSubmit={(event) => { event.preventDefault(); sendMessage(input); }}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about Arohi..." aria-label="Chat message" />
            <button type="submit" aria-label="Send message">→</button>
          </form>
        </section>
      )}
      <button className="chat-toggle" type="button" aria-label={open ? 'Close AI assistant' : 'Open AI assistant'} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? '×' : <Logo size="sm" title="AS — Open Arohi's AI assistant" />}
      </button>
    </div>
  );
}
