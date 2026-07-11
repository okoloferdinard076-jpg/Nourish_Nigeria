/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Heart, 
  ShieldAlert, 
  Sparkles, 
  Loader, 
  HelpCircle, 
  MessageSquareCode,
  CheckCircle2
} from 'lucide-react';
import { Page, UserProfile, Message, Language } from '../types';

interface ChatAssistantViewProps {
  user: UserProfile;
  setCurrentPage: (page: Page) => void;
  language?: Language;
}

const STARTER_QUESTIONS = [
  "Can I eat Jollof rice if I have Type 2 Diabetes?",
  "What is the best low-salt swallow for hypertension?",
  "Is unripe plantain Amala safer than normal yam flour?",
  "What local herbs can substitute salt in soup?"
];

export default function ChatAssistantView({ user, setCurrentPage, language = 'en' }: ChatAssistantViewProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      sender: 'assistant',
      text: `Hello ${user.name || 'there'}! I am your Nourish Assistant, calibrated to help you optimize traditional Nigerian cuisine for chronic conditions like Type 2 Diabetes and Hypertension.\n\nAsk me anything about local portion sizes, swallow preparation, market ingredient swaps, or healthy recipes!`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: Message = {
      id: `msg-${Date.now()}-user`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          history: messages.map(m => ({ sender: m.sender, text: m.text })),
          profile: user
        })
      });

      const data = await response.json();
      
      const botMsg: Message = {
        id: `msg-${Date.now()}-bot`,
        sender: 'assistant',
        text: data.reply || "I apologize, I'm having minor technical difficulties. Please repeat your question shortly.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error("Chat proxy error:", err);
      const errMsg: Message = {
        id: `msg-${Date.now()}-err`,
        sender: 'assistant',
        text: "I had trouble connecting to the Nourish server. Please check your internet connection and try again.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in bg-cream min-h-screen py-6 sm:py-10">
      <div className="max-w-4xl mx-auto px-4 space-y-6">
        
        {/* Chat Title / Heading */}
        <div className="bg-cream-light p-6 rounded-2xl border border-primary-dark/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-primary-dark/10 text-primary-dark rounded-xl">
              <MessageSquareCode className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display font-bold text-lg text-primary-dark flex items-center gap-1.5">
                <span>Nourish AI Ally Chat</span>
                <span className="bg-emerald-100 text-emerald-800 text-[9px] font-mono font-semibold px-2 py-0.5 rounded-full">Server Secured</span>
              </h1>
              <p className="text-xs text-charcoal/60">Real-time lifestyle guidance, aligned with local diet limits</p>
            </div>
          </div>

          <button 
            onClick={() => setCurrentPage('dashboard')}
            className="text-xs text-primary-dark font-semibold hover:underline bg-primary-dark/5 px-3 py-1.5 rounded-lg border border-primary-dark/10"
          >
            ← Back to Dashboard
          </button>
        </div>

        {/* Outer Chat Container */}
        <div className="bg-cream-light border border-primary-dark/10 rounded-3xl h-[550px] flex flex-col overflow-hidden shadow-xs relative">
          
          {/* Top disclaimer inside chat */}
          <div className="bg-amber-50/60 border-b border-amber-100 px-5 py-3 text-[11px] text-amber-900 leading-normal flex items-start gap-2 select-none">
            <ShieldAlert className="h-4.5 w-4.5 text-amber-700 shrink-0 mt-0.5" />
            <span>
              <strong>Wellness Advisor Disclaimer:</strong> Nourish does <strong>not</strong> substitute clinical medical consults, prescription drug therapies, or diagnostics. Always collaborate with your doctor regarding specific diagnoses or treatment plans.
            </span>
          </div>

          {/* Messages Log area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 font-sans text-xs sm:text-sm">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div 
                  key={msg.id} 
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}
                >
                  <div className={`max-w-[85%] rounded-2xl p-4 leading-relaxed ${
                    isUser 
                      ? 'bg-primary-dark text-cream rounded-tr-xs' 
                      : 'bg-cream border border-forest/10 text-charcoal rounded-tl-xs whitespace-pre-line'
                  }`}>
                    {/* Message Meta */}
                    <div className="flex justify-between items-center text-[9px] opacity-60 mb-1">
                      <span className="font-mono font-bold uppercase">{isUser ? 'You' : 'Nourish Ally'}</span>
                      <span>{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <div>{msg.text}</div>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-cream border border-forest/10 rounded-2xl p-4 rounded-tl-xs flex items-center gap-2 text-xs text-charcoal/60">
                  <Loader className="h-4 w-4 animate-spin text-terracotta" />
                  <span>Thinking in Nigerian Cuisine...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Starter Suggestions */}
          {messages.length === 1 && !loading && (
            <div className="p-4 border-t border-forest/5 bg-cream/30 space-y-2">
              <span className="text-[10px] font-mono text-charcoal/50 uppercase block font-semibold">Suggested questions to ask:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                {STARTER_QUESTIONS.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(q)}
                    className="text-left bg-cream border border-forest/10 p-2.5 rounded-xl hover:bg-forest/5 text-charcoal/90 transition-all font-sans font-medium hover:border-primary-dark/20"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chat Input Area */}
          <div className="p-4 border-t border-forest/10 bg-cream/90 backdrop-blur-md">
            {/* Disclaimer adjacent to input */}
            <div className="text-[10px] text-charcoal/50 text-center mb-2 leading-tight">
              Privacy Protected. HIPAA Secured. Nourish does not prescribe, diagnose or treat medical conditions.
            </div>

            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
              className="flex gap-2"
            >
              <input
                type="text"
                placeholder="Ask about portions (e.g. 'How much plantain swallow should I eat?')..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-cream border border-charcoal/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-dark"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-primary-dark hover:bg-primary-hover disabled:bg-primary-dark/40 text-cream px-5 rounded-xl transition-all flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Send className="h-4.5 w-4.5" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
