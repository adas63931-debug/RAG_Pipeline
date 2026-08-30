import React, { useRef, useEffect, useState } from 'react';
import { Send, Loader2 } from 'lucide-react';
import MessageBubble from './MessageBubble';

const ChatWindow = ({ messages, isTyping, onSendMessage }) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isTyping) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-dark-900">
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-500 animate-fade-in">
            <div className="w-16 h-16 mb-4 rounded-full bg-dark-800 flex items-center justify-center border border-white/5">
              <span className="text-2xl">📚</span>
            </div>
            <h3 className="text-xl font-medium text-gray-300 mb-2">Welcome to your Document Assistant</h3>
            <p className="text-sm">Upload a PDF and ask me anything about it.</p>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <MessageBubble key={idx} message={msg} />
          ))
        )}
        
        {isTyping && (
          <div className="flex items-center gap-3 animate-fade-in text-gray-400">
            <div className="w-8 h-8 rounded-full bg-emerald-600/20 flex items-center justify-center">
              <Loader2 size={16} className="animate-spin text-emerald-500" />
            </div>
            <span className="text-sm">Thinking...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-white/10 bg-dark-900/80 backdrop-blur-sm">
        <form onSubmit={handleSubmit} className="relative max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question about your documents..."
            disabled={isTyping}
            className="w-full bg-dark-800 text-white placeholder-gray-500 rounded-xl py-4 pl-4 pr-14 border border-white/10 focus:outline-none focus:border-primary-500/50 transition-colors disabled:opacity-50 shadow-lg"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="absolute right-2 top-2 bottom-2 aspect-square flex items-center justify-center rounded-lg bg-primary-600 hover:bg-primary-500 text-white disabled:opacity-50 disabled:hover:bg-primary-600 transition-colors"
          >
            <Send size={18} className={input.trim() && !isTyping ? "translate-x-[-1px] translate-y-[1px]" : ""} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;
