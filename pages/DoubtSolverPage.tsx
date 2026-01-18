
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';

const SendIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>;

interface Message {
  role: 'user' | 'model';
  text: string;
}

const DoubtSolverPage: React.FC = () => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize chat with env variable
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const newChat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: 'You are a friendly and expert doubt solver for students. Explain concepts clearly and concisely.',
      },
    });
    setChat(newChat);
    setMessages([]);
  }, []);
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !chat) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const response = await chat.sendMessage({ message: input });
      if (response.text) {
          const modelMessage: Message = { role: 'model', text: response.text };
          setMessages((prev) => [...prev, modelMessage]);
      }
    } catch (err) {
      setError('Sorry, something went wrong. Please check your network connection.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="flex flex-col h-[calc(100vh-120px)]">
      <h1 className="text-2xl font-bold text-text-primary border-b border-gray-700 pb-4">AI Doubt Solver</h1>
      <div className="flex-grow overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xl px-4 py-2 rounded-lg ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-gray-700 text-text-primary'}`}>
              <p className="whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-700 text-text-primary px-4 py-2 rounded-lg flex items-center">
              <Spinner size="sm" className="mr-2" /> Typing...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      {error && <p className="text-red-500 px-4 text-sm">{error}</p>}
      <div className="p-4 border-t border-gray-700 flex gap-4">
        <Input
          type="text"
          placeholder="Ask a question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !loading && handleSend()}
          disabled={loading || !chat}
        />
        <Button onClick={handleSend} disabled={loading || !input.trim() || !chat}>
          <SendIcon />
        </Button>
      </div>
    </Card>
  );
};

export default DoubtSolverPage;
