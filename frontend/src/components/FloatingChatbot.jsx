import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader, Minimize2, Maximize2, Bot, User } from 'lucide-react';
import api from '../utils/secureApi';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const FloatingChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! 👋 I'm your CRM AI Assistant. I can help with:\n\n• Lead management & scoring\n• Ticket support\n• Client profiles\n• Analytics & reports\n\nWhat would you like to know?", sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages]);

  const handleSendMessage = async (text) => {
    const messageText = text || inputValue.trim();
    if (!messageText) return;

    const userMessage = { id: Date.now(), text: messageText, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const history = messages.filter(m => m.id !== 1).map(m => ({ role: m.sender === 'user' ? 'user' : 'assistant', content: m.text }));
      const response = await api.post(`${API_BASE}/ai/chat`, { message: messageText, history });
      setMessages(prev => [...prev, { id: Date.now() + 1, text: response.data.reply, sender: 'bot' }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { id: Date.now() + 1, text: "I'm having trouble right now. Please try again.", sender: 'bot' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestedQuestions = ['How do I add a lead?', 'Explain lead scoring', 'How to create a ticket', 'What analytics are available?'];

  return (
    <>
      {!isOpen && (
        <button onClick={() => setIsOpen(true)} className="fixed bottom-6 right-6 z-30 w-14 h-14 bg-gradient-to-br from-primary-600 to-secondary-600 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all flex items-center justify-center group" title="AI Assistant">
          <MessageCircle className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white animate-pulse"/>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 z-40 w-96 max-w-[calc(100vw-2rem)]">
          <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-700 overflow-hidden flex flex-col h-[520px]">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-4 py-3 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center"><Bot className="w-4 h-4"/></div>
                <div><h3 className="font-bold text-sm">AI Assistant</h3><p className="text-[10px] text-white/70 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"/>Online</p></div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => setIsMinimized(!isMinimized)} className="p-1.5 hover:bg-white/20 rounded-lg">{isMinimized ? <Maximize2 className="w-4 h-4"/> : <Minimize2 className="w-4 h-4"/>}</button>
                <button onClick={() => { setIsOpen(false); setIsMinimized(false) }} className="p-1.5 hover:bg-white/20 rounded-lg"><X className="w-4 h-4"/></button>
              </div>
            </div>

            {!isMinimized && (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-neutral-50 dark:bg-neutral-900/50">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} gap-2`}>
                      {message.sender === 'bot' && <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center flex-shrink-0 mt-1"><Bot className="w-3 h-3 text-white"/></div>}
                      <div className={`max-w-[80%] px-3 py-2 rounded-xl text-sm whitespace-pre-line ${message.sender === 'user' ? 'bg-primary-600 text-white rounded-br-sm' : 'bg-white dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 rounded-bl-sm shadow-sm border border-neutral-100 dark:border-neutral-700'}`}>
                        {message.text}
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex gap-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center"><Bot className="w-3 h-3 text-white"/></div>
                      <div className="bg-white dark:bg-neutral-800 px-4 py-2 rounded-xl rounded-bl-sm shadow-sm border border-neutral-100 dark:border-neutral-700">
                        <div className="flex gap-1"><span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce"/><span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{animationDelay:'150ms'}}/><span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{animationDelay:'300ms'}}/></div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {messages.length <= 2 && (
                  <div className="px-3 py-2 bg-white dark:bg-neutral-800 border-t border-neutral-100 dark:border-neutral-700">
                    <p className="text-[10px] font-semibold text-neutral-500 mb-1.5">Quick questions:</p>
                    <div className="flex flex-wrap gap-1">
                      {suggestedQuestions.map((q, i) => (
                        <button key={i} onClick={() => handleSendMessage(q)} className="px-2 py-1 text-[11px] rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 hover:bg-primary-100 dark:hover:bg-primary-900/40 transition-colors border border-primary-100 dark:border-primary-800">{q}</button>
                      ))}
                    </div>
                  </div>
                )}

                <form onSubmit={(e) => { e.preventDefault(); handleSendMessage() }} className="border-t border-neutral-200 dark:border-neutral-700 p-3 bg-white dark:bg-neutral-800 flex-shrink-0">
                  <div className="flex gap-2">
                    <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="Ask me anything..." className="flex-1 px-3 py-2 bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 rounded-xl text-sm text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500" disabled={isLoading}/>
                    <button type="submit" disabled={isLoading || !inputValue.trim()} className="px-3 py-2 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-xl hover:from-primary-500 hover:to-secondary-500 transition-all disabled:opacity-40 flex items-center justify-center"><Send className="w-4 h-4"/></button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingChatbot;
