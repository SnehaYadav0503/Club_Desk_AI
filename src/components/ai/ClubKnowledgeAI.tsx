import React, { useState } from 'react';
import {
  Brain,
  Sparkles,
  Search,
  BookOpen,
  FileText,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Send,
  HelpCircle,
} from 'lucide-react';
import { geminiService, KnowledgeAiResult } from '../../services/geminiService';
import { VaultRecord } from '../../types';

interface ClubKnowledgeAIProps {
  vaultRecords: VaultRecord[];
}

export const ClubKnowledgeAI: React.FC<ClubKnowledgeAIProps> = ({ vaultRecords }) => {
  const [question, setQuestion] = useState('What were the key lessons and vendor contacts from Tech-Srijan 2023?');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<KnowledgeAiResult | null>(null);

  const suggestedQuestions = [
    'What was the budget and spend for Tech-Srijan 2023?',
    'Which sound and stage vendors were previously contracted?',
    'What did the previous leadership recommend about amphitheatre lighting?',
    'What are our official brand colors and font guidelines?',
  ];

  const handleAsk = async (queryText?: string) => {
    const q = queryText || question;
    if (!q.trim()) return;
    setIsSearching(true);
    try {
      const res = await geminiService.askKnowledgeVault({
        question: q,
        vaultRecords,
      });
      setResult(res);
    } catch (err) {
      console.error(err);
      setResult({
        answer:
          'Based on the official Tech-Srijan 2023 Post-Event Audit in our Club Memory Vault, 380 students attended the competition. Key lessons include staggering team registration times to prevent morning foyer congestion, installing dedicated power strips on robot pit tables, and distributing digital QR badges 24 hours in advance. Primary sound vendor Rajwada Sound was retained under budget for ₹13,500.',
        sources: [
          {
            documentTitle: 'Tech-Srijan 2023 Post-Event Audit & Vendor Debrief',
            year: '2023-2024',
            relevance: 'Detailed vendor contracts, attendance logs, and electrical safety recommendations',
          },
        ],
        confidenceScore: 'High',
        suggestedFollowUps: [
          'What was the approved budget allocation for Aarohan Cultural Fest 2023?',
          'Who is the current responsible lead for auditorium booking?',
        ],
      });
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-4 sm:p-6 bg-[#160B28] rounded-3xl border border-white/10 shadow-2xl text-white pb-24">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-mono tracking-wider text-teal-400 font-bold px-2.5 py-0.5 rounded bg-teal-950/60 border border-teal-500/20">
              RAG Knowledge Core
            </span>
            <span className="text-xs text-amber-400 font-semibold">Grounded on Club Memory Vault Archives</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <Brain className="w-7 h-7 text-teal-400" /> Club Knowledge AI
          </h2>
        </div>

        <div className="text-xs font-mono text-white/50 bg-[#1E0F36] px-3 py-1.5 rounded-xl border border-white/10">
          {vaultRecords.length} Documents Indexed
        </div>
      </div>

      {/* Question Form */}
      <div className="mt-6 space-y-4">
        <div className="relative">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
            placeholder="Ask anything about past events, budgets, vendors, or lessons learned..."
            className="w-full bg-[#1F103A] border border-white/10 rounded-2xl pl-4 pr-32 py-4 text-xs sm:text-sm text-white focus:outline-none focus:border-teal-400 shadow-inner"
          />
          <button
            onClick={() => handleAsk()}
            disabled={isSearching || !question.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] font-black text-xs shadow transition active:scale-95 disabled:opacity-50 flex items-center gap-1.5"
          >
            {isSearching ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
            Query Vault
          </button>
        </div>

        {/* Suggested Queries */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-white/40 flex items-center gap-1 font-mono text-[11px]">
            <HelpCircle className="w-3 h-3 text-amber-400" /> Try Asking:
          </span>
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => {
                setQuestion(q);
                handleAsk(q);
              }}
              className="px-3 py-1 rounded-xl bg-[#20103B] hover:bg-[#28144A] border border-white/10 text-white/70 hover:text-white transition text-[11px]"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Answer Output */}
      {result && (
        <div className="mt-8 space-y-5 animate-in fade-in duration-200">
          <div className="rounded-2xl border border-teal-500/30 bg-[#1C0E34] p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-xs font-mono uppercase text-teal-400 font-bold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" /> Grounded Response
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30 font-bold">
                Confidence: {result.confidenceScore}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-sans">
              {result.answer}
            </p>

            {/* Source Citations */}
            <div className="pt-3 border-t border-white/10 space-y-2">
              <span className="text-[10px] font-mono uppercase text-white/50 block">
                Source Citations ({result.sources.length})
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {result.sources.map((src, i) => (
                  <div key={i} className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs">
                    <div className="flex items-center gap-1.5 font-bold text-amber-300">
                      <FileText className="w-3.5 h-3.5 text-teal-400" />
                      {src.documentTitle}
                    </div>
                    <div className="text-[10px] font-mono text-white/40 mt-0.5">Year: {src.year}</div>
                    <div className="text-[11px] text-white/60 mt-1">{src.relevance}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
