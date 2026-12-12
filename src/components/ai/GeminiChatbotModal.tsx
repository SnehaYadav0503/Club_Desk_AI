import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Send,
  Bot,
  User,
  Sparkles,
  RefreshCw,
  Cpu,
  Layers,
  MessageSquare,
  Zap,
} from 'lucide-react';
import { geminiService } from '../../services/geminiService';
import { ClubRole } from '../../types';

interface MessageItem {
  id: string;
  role: 'user' | 'model';
  content: string;
  modelUsed?: string;
  timestamp: string;
}

interface GeminiChatbotModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUserRole: ClubRole;
}

export const GeminiChatbotModal: React.FC<GeminiChatbotModalProps> = ({
  isOpen,
  onClose,
  currentUserRole,
}) => {
  const [messages, setMessages] = useState<MessageItem[]>([
    {
      id: 'welcome',
      role: 'model',
      content: `Hello ${currentUserRole}! I am "ClubDesk Core", your operational AI strategist for Samarg Samutkarsh Club at IIST Indore. How can I help coordinate our timeline, brainstorm events, draft proposals, or review team deliverables today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      modelUsed: 'gemini-4-hydrogen',
    },
  ]);
  const [input, setInput] = useState('');
  const [selectedModel, setSelectedModel] = useState<
    'gemini-4-hydrogen' | 'gemini-4-carbon' | 'gemini-4-neon' | 'gemini-3.5-flash-lite'
  >('gemini-4-hydrogen');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput('');
    const userMsg: MessageItem = {
      id: `usr-${Date.now()}`,
      role: 'user',
      content: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updated = [...messages, userMsg];
    setMessages(updated);
    setIsLoading(true);

    try {
      const historyPayload = updated.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await geminiService.chat({
        messages: historyPayload,
        model: selectedModel,
        role: currentUserRole,
      });

      const modelMsg: MessageItem = {
        id: `ai-${Date.now()}`,
        role: 'model',
        content: res.text,
        modelUsed: res.modelUsed,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, modelMsg]);
    } catch (err: any) {
      console.error(err);
      const errMsg: MessageItem = {
        id: `err-${Date.now()}`,
        role: 'model',
        content: `Error: Unable to connect to Gemini API (${err.message || 'Check GEMINI_API_KEY'}).`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl h-[650px] max-h-[90vh] bg-[#170C2A] border border-white/15 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-white">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#1F1038]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-500 to-emerald-400 text-[#130822] flex items-center justify-center shadow-md">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-white">ClubDesk Core AI</h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-950/60 text-teal-400 border border-teal-500/30">
                  Role: {currentUserRole}
                </span>
              </div>
              <p className="text-xs text-white/50">Collegiate Operations & Creative Advisor</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Model Selector */}
            <div className="flex items-center gap-1 bg-black/40 px-2 py-1 rounded-xl border border-white/10">
              <Cpu className="w-3.5 h-3.5 text-amber-400" />
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value as any)}
                className="bg-transparent text-xs text-white font-medium focus:outline-none cursor-pointer"
              >
                <option value="gemini-4-hydrogen" className="bg-[#170C2A]">
                  gemini-4-hydrogen (General)
                </option>
                <option value="gemini-4-carbon" className="bg-[#170C2A]">
                  gemini-4-carbon (Deep Reasoning)
                </option>
                <option value="gemini-4-neon" className="bg-[#170C2A]">
                  gemini-4-neon (Complex Tasks)
                </option>
                <option value="gemini-3.5-flash-lite" className="bg-[#170C2A]">
                  gemini-3.5-flash-lite (Fast Lite)
                </option>
              </select>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'model' && (
                <div className="w-8 h-8 rounded-xl bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[80%] rounded-2xl p-4 text-xs leading-relaxed shadow-md ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] font-semibold rounded-tr-none'
                    : 'bg-[#21113D] border border-white/10 text-white/90 rounded-tl-none font-normal'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.content}</div>
                <div className="mt-1.5 flex items-center justify-between text-[10px] opacity-70">
                  <span>{msg.timestamp}</span>
                  {msg.modelUsed && <span className="font-mono">{msg.modelUsed}</span>}
                </div>
              </div>

              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/30 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                  {currentUserRole.slice(0, 2)}
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center shrink-0">
                <RefreshCw className="w-4 h-4 animate-spin" />
              </div>
              <div className="bg-[#21113D] border border-white/10 rounded-2xl p-3 text-xs text-teal-300 italic">
                ClubDesk Core is thinking with {selectedModel}...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-4 border-t border-white/10 bg-[#1A0D32] flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask ClubDesk Core anything as ${currentUserRole}...`}
            className="flex-1 bg-[#241344] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-teal-400 transition"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-400 hover:from-teal-400 hover:to-emerald-300 text-[#130822] font-black text-xs shadow-lg transition active:scale-95 disabled:opacity-50 flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" /> Send
          </button>
        </form>
      </div>
    </div>
  );
};
