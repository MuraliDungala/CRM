import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Smile } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { Button } from '../UI/Button';

export function ChatMessage({ message, isOwn }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={clsx('flex gap-3', isOwn && 'justify-end')}
    >
      {!isOwn && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          A
        </div>
      )}

      <div
        className={clsx(
          'max-w-xs md:max-w-md px-4 py-3 rounded-2xl',
          isOwn
            ? 'bg-primary-600 text-white rounded-br-none'
            : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white rounded-bl-none'
        )}
      >
        <p className="text-sm leading-relaxed">{message.text}</p>
        <p
          className={clsx(
            'text-xs mt-1 opacity-70',
            isOwn ? 'text-white' : 'text-neutral-600 dark:text-neutral-400'
          )}
        >
          {message.time}
        </p>
      </div>

      {isOwn && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary-500 to-primary-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          Y
        </div>
      )}
    </motion.div>
  );
}

export function ChatInterface({ title, messages = [], onSendMessage }) {
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage?.(input);
      setInput('');
    }
  };

  return (
    <div className="flex flex-col h-full rounded-2xl overflow-hidden bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
      {/* Header */}
      <div className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-700">
        <h3 className="font-semibold text-neutral-900 dark:text-white">
          {title}
        </h3>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.map((msg, idx) => (
          <ChatMessage key={idx} message={msg} isOwn={msg.isOwn} />
        ))}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-2 items-end"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center" />
            <div className="flex gap-1.5">
              <motion.span
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 0.6, repeat: Infinity }}
                className="w-2 h-2 bg-primary-500 rounded-full"
              />
              <motion.span
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: 0.1 }}
                className="w-2 h-2 bg-primary-500 rounded-full"
              />
              <motion.span
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                className="w-2 h-2 bg-primary-500 rounded-full"
              />
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-6 py-4 border-t border-neutral-200 dark:border-neutral-700">
        <div className="flex gap-3">
          <button className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg transition-colors text-neutral-600 dark:text-neutral-400">
            <Paperclip size={18} />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className={clsx(
              'flex-1 px-4 py-2 rounded-xl border-2',
              'bg-neutral-50 dark:bg-neutral-700',
              'text-neutral-900 dark:text-white',
              'placeholder-neutral-400 dark:placeholder-neutral-500',
              'border-neutral-200 dark:border-neutral-600',
              'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
              'transition-all duration-300'
            )}
          />
          <button className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg transition-colors text-neutral-600 dark:text-neutral-400">
            <Smile size={18} />
          </button>
          <Button
            onClick={handleSend}
            disabled={!input.trim()}
            size="sm"
            icon={Send}
            iconPosition="right"
          >
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}
