import { useState, useCallback } from 'react';
import { chatAPI } from '../utils/api';

const WELCOME = {
  id: 'welcome',
  role: 'assistant',
  content: '',
  isWelcome: true,
  suggestedProducts: [],
};

export function useChat() {
  const [messages, setMessages] = useState([WELCOME]);
  const [loading, setLoading] = useState(false);

  const send = useCallback(async (text) => {
    if (!text.trim() || loading) return;

    const userMsg = { id: `u_${Date.now()}`, role: 'user', content: text.trim(), suggestedProducts: [] };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const history = [...messages, userMsg]
        .filter(m => !m.isWelcome)
        .map(m => ({ role: m.role, content: m.content }));

      const data = await chatAPI.send(history);

      const botMsg = {
        id: `b_${Date.now()}`,
        role: 'assistant',
        content: data.message,
        suggestedProducts: data.suggestedProducts || [],
      };
      setMessages(prev => [...prev, botMsg]);
    } catch {
      setMessages(prev => [...prev, {
        id: `e_${Date.now()}`,
        role: 'assistant',
        content: "Sorry, I couldn't connect to the server. Please check that the backend is running.",
        suggestedProducts: [],
        isError: true,
      }]);
    } finally {
      setLoading(false);
    }
  }, [messages, loading]);

  const clear = useCallback(() => setMessages([WELCOME]), []);

  return { messages, loading, send, clear };
}
