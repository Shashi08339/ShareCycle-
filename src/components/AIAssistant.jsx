import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Sparkles, Send, X, HelpCircle } from 'lucide-react';

export default function AIAssistant({ isOpen, onToggle, triggerEvent }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: "Hello! I am your ShareCycle AI assistant. How can I help you support verified NGOs or offset carbon emissions today?",
      time: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const faqPrompts = [
    { text: 'How does matching work?', value: 'How is the AI matching score calculated?' },
    { text: 'Carbon savings metrics', value: 'Tell me about the carbon savings index calculation.' },
    { text: 'Why is there no login?', value: 'Why do donors not need to log in?' }
  ];

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSendMessage = textToSend => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');

    // Trigger event log
    triggerEvent('ai-matching', `Chatbot queries: "${query.slice(0, 30)}..."`, 'info');

    // Simulate typing
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      let replyText = "I'm processing that question. ShareCycle X uses vector semantic search to match item tags directly with real-time NGO urgency reports.";
      
      const cleanQ = query.toLowerCase();
      if (cleanQ.includes('matching') || cleanQ.includes('score')) {
        replyText = "The AI matching score coefficients combine: 1) location proximity (w1), 2) item need matches (w2), 3) NGO urgency lists (w3), 4) historical acceptance rates (w4), and 5) priority ranking (w5). Toggling disaster relief adds an immediate +40% boost for relief camps.";
      } else if (cleanQ.includes('carbon') || cleanQ.includes('savings') || cleanQ.includes('offset')) {
        replyText = "Carbon metrics are predicted using industry life-cycle models: clothing saves ~2.5kg CO₂ per item, electronics save ~45kg CO₂ per device, and books save ~0.5kg CO₂. This is logged to your digital Passport.";
      } else if (cleanQ.includes('login') || cleanQ.includes('account')) {
        replyText = "Donors should not face barriers to giving! When you submit a donation, we map your phone number to a custom Donation Passport ID (e.g. SC-2026-0002). You can use your phone number and ID to track progress anytime, just like an e-commerce order.";
      } else if (cleanQ.includes('accept') || cleanQ.includes('status')) {
        replyText = "You can view your active delivery status by keying your Tracking ID in the tracking card on the main deck. Suresh and other local logistics volunteers update statuses in real time.";
      }

      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: replyText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      triggerEvent('ai-matching', 'Dispatched chatbot reply.', 'success');
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="w-[360px] h-[480px] bg-white border border-brand-border rounded-[20px] shadow-premium-hover mb-4 flex flex-col overflow-hidden scale-in">
          {/* Header */}
          <div className="px-4 py-3.5 bg-gradient-to-r from-brand-primary to-green-700 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-brand-accent animate-pulse" />
              </div>
              <div>
                <h3 className="text-xs font-bold leading-tight">ShareCycle AI Assistant</h3>
                <span className="text-[9px] opacity-75">Active · Smart Core v2.0</span>
              </div>
            </div>
            <button onClick={onToggle} className="p-1 hover:bg-white/10 rounded-lg transition">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {messages.map(m => (
              <div
                key={m.id}
                className={`max-w-[80%] flex flex-col gap-1 p-3 rounded-2xl text-xs ${
                  m.sender === 'ai'
                    ? 'bg-brand-light text-brand-dark self-start rounded-tl-none'
                    : 'bg-brand-primary text-white self-end rounded-tr-none'
                }`}
              >
                <div>{m.text}</div>
                <span className={`text-[8px] self-end mt-0.5 opacity-60 ${
                  m.sender === 'ai' ? 'text-brand-muted' : 'text-white/80'
                }`}>
                  {m.time}
                </span>
              </div>
            ))}
            {isTyping && (
              <div className="bg-brand-light text-brand-muted self-start rounded-2xl rounded-tl-none p-3 text-xs flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-muted animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-muted animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-muted animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestion Chips */}
          {messages.length === 1 && (
            <div className="px-4 py-2 border-t border-brand-border flex flex-wrap gap-2 bg-brand-light/40 shrink-0">
              {faqPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(p.value)}
                  className="text-[9px] font-semibold text-brand-primary bg-white border border-brand-border/60 hover:border-brand-primary/40 px-2.5 py-1 rounded-full shadow-sm transition"
                >
                  {p.text}
                </button>
              ))}
            </div>
          )}

          {/* Input Panel */}
          <div className="p-3 border-t border-brand-border flex gap-2 items-center bg-white shrink-0">
            <input
              type="text"
              className="flex-1 bg-brand-light border-0 outline-none text-xs rounded-xl px-3.5 py-2.5 text-brand-dark placeholder:text-brand-muted"
              placeholder="Ask anything about the platform..."
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
            />
            <button
              onClick={() => handleSendMessage()}
              className="p-2.5 rounded-xl bg-brand-primary text-white hover:bg-green-600 transition shadow-primary-glow"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={onToggle}
        className="w-12 h-12 rounded-full bg-brand-primary text-white flex items-center justify-center shadow-premium hover:scale-105 hover:-translate-y-0.5 transition-all duration-200"
      >
        {isOpen ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5 animate-pulse" />}
      </button>
    </div>
  );
}
