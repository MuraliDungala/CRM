import React, { useState, useRef, useEffect } from 'react';
import { Send, AlertCircle, CheckCircle, Clock, Zap, X, MoreVertical, Loader2, Sparkles } from 'lucide-react';
import { aiService } from '../services/aiService';

const ChatMessage = ({ message, isCurrentUser }) => {
  const userName = message.user ? `${message.user.firstName} ${message.user.lastName}` : 'System';
  return (
    <div className={`flex flex-col ${isCurrentUser ? 'items-end' : 'items-start'} mb-4`}>
      <span className="text-[10px] text-neutral-500 mb-1 px-1">{userName}</span>
      <div className={`max-w-[80%] px-4 py-2 rounded-2xl shadow-sm ${
          isCurrentUser
            ? 'bg-primary-600 text-white rounded-tr-none'
            : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white rounded-tl-none'
        }`}>
        <p className="text-sm whitespace-pre-wrap">{message.message}</p>
        <span className={`text-[10px] mt-1 block opacity-70`}>
          {new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
};

const TicketDetail = ({ ticket, onClose, onSendMessage, onStatusChange }) => {
  const [messageContent, setMessageContent] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [showActions, setShowActions] = useState(false);
  const messagesEndRef = useRef(null);
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(() => { scrollToBottom() }, [ticket?.messages]);

  const handleSuggest = async () => {
    try {
      setIsSuggesting(true);
      const lastMsg = ticket.messages?.filter(m => !m.isInternal).pop();
      const prompt = `Ticket Subject: ${ticket.subject}\nLast Message: ${lastMsg?.message || ticket.description}\n\nSuggest a professional response.`;
      const suggestion = await aiService.suggestResponse(prompt);
      setMessageContent(suggestion);
    } catch (e) {
      console.error('AI suggest error:', e);
    } finally {
      setIsSuggesting(false);
    }
  };

  if (!ticket) return (
    <div className="flex items-center justify-center h-full bg-neutral-50/50 dark:bg-neutral-900/50 rounded-2xl border-2 border-dashed border-neutral-200 dark:border-neutral-800">
      <div className="text-center text-neutral-400">
        <AlertCircle className="w-12 h-12 mx-auto mb-2 opacity-20" />
        <p className="text-sm">Select a ticket to join the conversation</p>
      </div>
    </div>
  );

  const handleSend = async (e) => {
    e.preventDefault();
    if (!messageContent.trim() || isSending) return;
    setIsSending(true);
    try {
      await onSendMessage(ticket.id, messageContent);
      setMessageContent('');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-neutral-900 rounded-2xl shadow-xl overflow-hidden border border-neutral-200 dark:border-neutral-800">
      {/* Header */}
      <div className="bg-primary-600 dark:bg-primary-700 p-4 text-white flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 text-xs font-bold opacity-80 uppercase tracking-wider mb-1">
            <span>Ticket #{ticket.ticketNumber}</span>
            <span>•</span>
            <span>{ticket.status}</span>
          </div>
          <h2 className="text-lg font-bold truncate">{ticket.subject}</h2>
        </div>
        <div className="flex items-center gap-2">
           <div className="relative">
            <button onClick={() => setShowActions(!showActions)} className="p-2 hover:bg-white/10 rounded-lg transition-colors"><MoreVertical className="w-5 h-5" /></button>
            {showActions && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white rounded-xl shadow-2xl z-20 overflow-hidden border border-neutral-200 dark:border-neutral-700">
                {['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'].map(s => (
                  <button key={s} onClick={() => { onStatusChange(ticket.id, s); setShowActions(false); }} className="w-full text-left px-4 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 text-sm">{s}</button>
                ))}
              </div>
            )}
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors"><X className="w-5 h-5" /></button>
        </div>
      </div>

      {/* Info Bar */}
      <div className="px-4 py-2 bg-neutral-50 dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 flex gap-4 text-[10px] font-bold text-neutral-500 uppercase">
        <span>Client: {ticket.client?.companyName}</span>
        <span>Priority: <span className={ticket.priority === 'HIGH' ? 'text-red-500' : 'text-blue-500'}>{ticket.priority}</span></span>
        <span>SLA: {ticket.dueDate ? new Date(ticket.dueDate).toLocaleDateString() : 'N/A'}</span>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-4 bg-neutral-50/50 dark:bg-neutral-900/50">
        <div className="mb-8 p-4 bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm">
          <p className="text-[10px] font-bold text-neutral-400 uppercase mb-2">Problem Description</p>
          <p className="text-sm text-neutral-700 dark:text-neutral-300">{ticket.description}</p>
        </div>
        
        {ticket.messages?.map((m, i) => (
          <ChatMessage key={m.id || i} message={m} isCurrentUser={m.userId === currentUser.id} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      {ticket.status !== 'CLOSED' && (
        <form onSubmit={handleSend} className="p-4 bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800">
          <div className="flex flex-col gap-2">
            <div className="flex gap-2">
              <button type="button" onClick={handleSuggest} disabled={isSuggesting} className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-all" title="AI Suggest Reply">
                {isSuggesting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              </button>
              <textarea
                value={messageContent}
                onChange={(e) => setMessageContent(e.target.value)}
                placeholder="Type your reply..."
                rows="2"
                className="flex-1 px-4 py-2 border-2 border-neutral-200 dark:border-neutral-700 rounded-xl focus:ring-2 focus:ring-primary-500 bg-transparent text-sm resize-none outline-none transition-all"
              />
              <button type="submit" disabled={!messageContent.trim() || isSending} className="p-2 bg-primary-600 text-white rounded-xl hover:bg-primary-700 disabled:opacity-50 transition-all flex items-center justify-center min-w-[44px]">
                {isSending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};

export default TicketDetail;
