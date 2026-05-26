import React, { useState, useRef, useEffect } from 'react';
import styles from './ChatTab.module.css';

const QUICK_QUESTIONS = [
  'What is Paracetamol used for?',
  'Side effects of Metformin?',
  'Can I take medicine on empty stomach?',
  'What are blood pressure medicines?',
  'Is it safe to take two medicines together?',
  'What is Vitamin D deficiency?',
];

const ANTHROPIC_API_KEY = process.env.REACT_APP_ANTHROPIC_API_KEY || '';

export default function ChatTab() {
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Namaste! 🙏 I am MediBot, your friendly medicine helper. Ask me anything about medicines — what they do, side effects, how to take them, or general health questions. I am here to help!',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setLoading(true);

    try {
      if (!ANTHROPIC_API_KEY) {
        throw new Error('NO_API_KEY');
      }

      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `You are MediBot, a warm and helpful medicine information assistant for patients in India, especially elderly users. 
Keep responses friendly, simple, and in 3-5 sentences. Use simple English words.
Always recommend consulting a doctor for personal medical decisions.
Start responses with a warm acknowledgment. Use relevant emojis occasionally.`,
          messages: [{ role: 'user', content: msg }],
        }),
      });

      const data = await res.json();
      const reply = data.content?.[0]?.text || 'Sorry, I could not get an answer. Please consult your doctor.';
      setMessages(prev => [...prev, { role: 'bot', text: reply }]);
    } catch (err) {
      let errorMsg =
        err.message === 'NO_API_KEY'
          ? '⚠️ API key not configured. Please add your Anthropic API key in the .env file (REACT_APP_ANTHROPIC_API_KEY). See README for instructions.'
          : '😔 Sorry, I could not connect right now. Please check your internet connection and try again.';
      setMessages(prev => [...prev, { role: 'bot', text: errorMsg }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.quickWrap}>
        <p className={styles.quickLabel}>Quick questions:</p>
        <div className={styles.chips}>
          {QUICK_QUESTIONS.map(q => (
            <button key={q} className={styles.chip} onClick={() => sendMessage(q)}>{q}</button>
          ))}
        </div>
      </div>

      <div className={styles.chatBox}>
        {messages.map((m, i) => (
          <div key={i} className={`${styles.msg} ${m.role === 'user' ? styles.user : styles.bot}`}>
            {m.role === 'bot' && <div className={styles.botLabel}>🤖 MediBot</div>}
            <div className={styles.bubble}>{m.text}</div>
          </div>
        ))}
        {loading && (
          <div className={`${styles.msg} ${styles.bot}`}>
            <div className={styles.botLabel}>🤖 MediBot</div>
            <div className={styles.bubble}>
              <div className={styles.typing}>
                <span /><span /><span />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className={styles.inputRow}>
        <input
          className={styles.input}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
          placeholder="Ask about any medicine..."
          disabled={loading}
        />
        <button className={styles.sendBtn} onClick={() => sendMessage()} disabled={loading || !input.trim()}>
          ➤
        </button>
      </div>
    </div>
  );
}
