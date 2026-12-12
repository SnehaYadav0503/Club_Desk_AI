import React, { useState } from 'react';
import {
  Sparkles,
  Bot,
  Send,
  X,
  ChevronUp,
  Maximize2,
  Wand2,
  Video,
  FileText,
  ShieldCheck,
  RefreshCw,
  Compass,
} from 'lucide-react';
import { geminiService } from '../../services/geminiService';
import { ClubRole } from '../../types';

interface GlobalAIFloatingWidgetProps {
  currentUserRole: ClubRole;
  activeEventName: string;
  onOpenFullChat: () => void;
  onOpenMediaStudio: () => void;
  onNavigate: (module: string) => void;
}

export const GlobalAIFloatingWidget: React.FC<GlobalAIFloatingWidgetProps> = ({
  currentUserRole,
  activeEventName,
  onOpenFullChat,
  onOpenMediaStudio,
  onNavigate,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);

  const presets = [
    { label: 'Check Stage 3 Readiness', query: `What are the critical checklist items needed to approve Stage 3 venue & logistics for ${activeEventName}?` },
    { label: 'Draft Volunteer Announcement', query: `Draft an urgent broadcast to 35 student volunteers regarding tomorrow's technical dry run.` },
    { label: 'Recommend Budget Cuts', query: `Review our ₹35,000 budget and recommend areas to optimize without compromising sound quality.` },
  ];

  const handleAsk = async (textToAsk?: string) => {
    const q = textToAsk || input;
    if (!q.trim()) return;
    setIsLoading(true);
    setAiAnswer(null);

    try {
      const res = await geminiService.queryGlobalAssistant({
        query: q,
        currentContext: { role: currentUserRole, event: activeEventName },
      });
      setAiAnswer(res.reply);
      setInput('');
    } catch (e: any) {
      setAiAnswer(`Could not connect to Gemini AI: ${e.message || 'Network error'}. Please verify connection.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-teal-500 via-indigo-600 to-amber-400 text-white font-black text-xs shadow-2xl shadow-teal-500/30 hover:shadow-teal-500/50 hover:scale-105 active:scale-95 transition-all border border-white/20"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-300"></span>
          </span>
          <Bot className="w-4 h-4 text-white" />
          <span className="hidden sm:inline font-mono tracking-wide">ClubDesk AI</span>
        </button>
      )}

      {/* Expanded Floating Assistant Flyout */}
      {isOpen && (
        <div className="relative w-80 sm:w-96 bg-[#170B2B] border border-teal-500/30 rounded-3xl shadow-2xl overflow-hidden text-white flex flex-col animate-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="p-3.5 bg-gradient-to-r from-[#210D3D] to-[#160829] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs font-black text-white">Global AI Assistant</h4>
                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-teal-900/60 text-teal-300 border border-teal-500/30">
                    {currentUserRole}
                  </span>
                </div>
                <p className="text-[10px] text-white/50 truncate max-w-[180px]">{activeEventName}</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenFullChat();
                }}
                title="Expand to Fullscreen Dialog"
                className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Quick Shortcuts Bar */}
          <div className="p-2 bg-[#120623] border-b border-white/5 flex items-center justify-around text-[10px] font-mono text-white/60">
            <button
              onClick={() => {
                setIsOpen(false);
                onNavigate('design');
              }}
              className="flex items-center gap-1 hover:text-teal-300 transition"
            >
              <Wand2 className="w-3 h-3 text-teal-400" /> Design
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                onNavigate('writer');
              }}
              className="flex items-center gap-1 hover:text-amber-300 transition"
            >
              <FileText className="w-3 h-3 text-amber-400" /> Writer
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenMediaStudio();
              }}
              className="flex items-center gap-1 hover:text-emerald-300 transition"
            >
              <Video className="w-3 h-3 text-emerald-400" /> Media
            </button>
          </div>

          {/* Body Content */}
          <div className="p-3 max-h-72 overflow-y-auto space-y-3 text-xs">
            {aiAnswer ? (
              <div className="p-3 rounded-2xl bg-[#230F3F] border border-teal-500/20 text-white/90 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-teal-400">
                  <span>Gemini Intelligence</span>
                  <button
                    onClick={() => setAiAnswer(null)}
                    className="hover:text-white underline"
                  >
                    Clear
                  </button>
                </div>
                <p className="text-[11px] leading-relaxed whitespace-pre-wrap">{aiAnswer}</p>
              </div>
            ) : (
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase text-white/40 block">
                  Quick Prompt Actions
                </span>
                <div className="space-y-1.5">
                  {presets.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAsk(p.query)}
                      className="w-full text-left p-2 rounded-xl bg-white/5 hover:bg-teal-500/10 border border-white/5 hover:border-teal-500/30 text-[11px] text-white/80 transition"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isLoading && (
              <div className="flex items-center justify-center gap-2 p-3 text-teal-400 text-xs">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span className="font-mono">Consulting Gemini Model...</span>
              </div>
            )}
          </div>

          {/* Prompt Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk();
            }}
            className="p-2 bg-[#120623] border-t border-white/10 flex items-center gap-1.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything or command action..."
              className="flex-1 bg-[#1E0C36] px-3 py-2 rounded-xl text-xs text-white placeholder-white/30 border border-white/10 focus:outline-none focus:border-teal-400"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] font-black disabled:opacity-40 transition active:scale-95"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
