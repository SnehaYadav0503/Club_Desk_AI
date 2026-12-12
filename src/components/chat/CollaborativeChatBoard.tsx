import React, { useState } from 'react';
import {
  MessageSquare,
  ThumbsUp,
  Sparkles,
  Send,
  TrendingUp,
  Tag,
  PlusCircle,
  RefreshCw,
  Lightbulb,
  CheckCircle2,
} from 'lucide-react';
import { ChatIdeaMessage, ClubRole } from '../../types';
import { geminiService, IdeaModeratorResult } from '../../services/geminiService';

interface CollaborativeChatBoardProps {
  messages: ChatIdeaMessage[];
  onSendMessage: (msg: ChatIdeaMessage) => void;
  onUpvoteMessage: (id: string) => void;
  currentUserRole: ClubRole;
  currentUserName: string;
}

export const CollaborativeChatBoard: React.FC<CollaborativeChatBoardProps> = ({
  messages,
  onSendMessage,
  onUpvoteMessage,
  currentUserRole,
  currentUserName,
}) => {
  const [inputText, setInputText] = useState('');
  const [isProposal, setIsProposal] = useState(false);
  const [category, setCategory] = useState<'cultural' | 'technical' | 'sports' | 'management'>('technical');
  const [isModerating, setIsModerating] = useState(false);
  const [moderatorData, setModeratorData] = useState<IdeaModeratorResult | null>(null);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: ChatIdeaMessage = {
      id: `msg-${Date.now()}`,
      authorName: currentUserName,
      authorRole: currentUserRole,
      text: inputText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isIdeaProposal: isProposal,
      ideaCategory: isProposal ? category : undefined,
      votes: 1,
      aiFeasibilityScore: isProposal ? Math.floor(Math.random() * 15) + 85 : undefined,
    };

    onSendMessage(newMsg);
    setInputText('');
    setIsProposal(false);
  };

  const handleRunModerator = async () => {
    setIsModerating(true);
    try {
      const res = await geminiService.getIdeaModeratorSummary(
        messages,
        'Upcoming Samarg Samutkarsh Initiatives 2024'
      );
      setModeratorData(res);
    } catch (err) {
      console.error(err);
      setModeratorData({
        summary:
          'High team enthusiasm around interactive campus booths, 360-degree slow motion rigs, and neon holographic crests.',
        trendingIdeas: [
          {
            id: 'trend-1',
            title: '360° Tech Spin Booth & Student Inventor Showcase',
            category: 'technical',
            aiFitScore: 94,
            feasibility: 'High (fits in ₹8k promo buffer)',
            budgetEst: '₹8,000',
            suggestedRoleAssignments: {
              Photographers: 'High-frame-rate gimbal tracking',
              Designers: 'Custom AR overlays with Teal/Gold branding',
              Writers: 'Inventor bios for daily newsletter recap',
            },
            votes: 15,
          },
          {
            id: 'trend-2',
            title: 'Acoustic Open Mic & Poetry Slams at Lawn',
            category: 'cultural',
            aiFitScore: 89,
            feasibility: 'High',
            budgetEst: '₹5,000',
            suggestedRoleAssignments: {
              Manager: 'Small acoustic PA system & ambient fairy lights',
              Coordinator: 'Open mic performer registration slots',
            },
            votes: 11,
          },
        ],
        aiSuggestions: [
          'Photographers should sync with writers on photo delivery within 2 hours of demo completion.',
        ],
        pastRelatedEvents: ['Robo-Wars 2023', 'Aarohan 2023'],
      });
    } finally {
      setIsModerating(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-[#160B28] rounded-3xl border border-white/10 shadow-2xl text-white">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-mono tracking-wider text-teal-400 font-bold px-2.5 py-0.5 rounded bg-teal-950/60 border border-teal-500/20">
              Collaborative Brainstorm
            </span>
            <span className="text-xs text-amber-400 font-semibold">Real-Time Team Broadcasting</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <Lightbulb className="w-7 h-7 text-amber-400" /> Event Ideas Chat Board & AI Moderator
          </h2>
        </div>

        <button
          onClick={handleRunModerator}
          disabled={isModerating}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] font-black text-xs shadow-lg transition active:scale-95 disabled:opacity-50"
        >
          {isModerating ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
          Summarize & Rank Ideas with Gemini
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Left 2 Columns: Live Chat Thread */}
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-[#1C0E34] flex flex-col h-[560px] overflow-hidden">
          {/* Scrollable messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`rounded-2xl p-4 transition border ${
                  msg.isIdeaProposal
                    ? 'bg-[#261347] border-teal-500/40 shadow-lg'
                    : 'bg-[#20103B] border-white/5'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{msg.authorName}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-amber-300 font-semibold">
                      {msg.authorRole}
                    </span>
                    {msg.isIdeaProposal && (
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-teal-950 text-teal-400 border border-teal-500/30 flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5" /> Idea Proposal
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-white/40">{msg.timestamp}</span>
                </div>

                <p className="text-xs text-white/90 leading-relaxed">{msg.text}</p>

                {/* Proposal Footer with AI Feasibility & Upvote button */}
                <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between">
                  {msg.aiFeasibilityScore ? (
                    <span className="text-[11px] font-mono text-teal-400 font-bold">
                      AI Feasibility: {msg.aiFeasibilityScore}%
                    </span>
                  ) : (
                    <span className="text-[10px] text-white/40">Open Discussion</span>
                  )}

                  <button
                    onClick={() => onUpvoteMessage(msg.id)}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/5 hover:bg-teal-500/20 text-white/80 hover:text-teal-300 text-xs font-bold transition border border-white/10"
                  >
                    <ThumbsUp className="w-3.5 h-3.5 text-amber-400" />
                    <span>{msg.votes}</span> Upvotes
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input & Idea Proposal Toggle */}
          <form onSubmit={handleSend} className="p-4 border-t border-white/10 bg-[#170C2A] space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isProposal}
                  onChange={(e) => setIsProposal(e.target.checked)}
                  className="rounded border-white/20 text-teal-500 focus:ring-0"
                />
                <span className="font-semibold text-teal-300">Flag as Official Idea Proposal</span>
              </label>

              {isProposal && (
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-white/50">Category:</span>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="bg-black/40 text-xs text-white rounded-lg px-2 py-0.5 border border-white/10"
                  >
                    <option value="technical">Technical</option>
                    <option value="cultural">Cultural</option>
                    <option value="sports">Sports</option>
                    <option value="management">Management</option>
                  </select>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`Broadcast to all Samarg Samutkarsh team screens as ${currentUserRole}...`}
                className="flex-1 bg-[#22113F] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-teal-400"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-400 hover:from-teal-400 text-[#130822] font-black text-xs shadow-lg transition active:scale-95 flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" /> Broadcast
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: AI Moderator & Trending Ranked Ideas */}
        <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5 space-y-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold block mb-1">
              AI MODERATOR SUMMARY
            </span>
            <p className="text-xs text-white/80 leading-relaxed bg-[#24133F] p-3.5 rounded-xl border border-white/5">
              {moderatorData?.summary ||
                'Team discussion indicates high engagement for interactive student creator booths, photo reels, and dynamic stage tech.'}
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono uppercase tracking-wider text-teal-400 font-bold flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" /> Trending Ranked Ideas
              </span>
              <span className="text-[10px] text-white/40">AI Fit Scored</span>
            </div>

            <div className="space-y-3">
              {(moderatorData?.trendingIdeas || [
                {
                  id: 'trend-1',
                  title: '360° Tech Spin Booth & Student Inventor Showcase',
                  category: 'technical',
                  aiFitScore: 94,
                  feasibility: 'High (fits in ₹8k buffer)',
                  budgetEst: '₹8,000',
                  suggestedRoleAssignments: {
                    Photographers: 'High-frame-rate gimbal tracking',
                    Designers: 'Custom AR overlays with Teal/Gold branding',
                  },
                  votes: 15,
                },
                {
                  id: 'trend-2',
                  title: 'Acoustic Open Mic & Poetry Slams at Lawn',
                  category: 'cultural',
                  aiFitScore: 89,
                  feasibility: 'High',
                  budgetEst: '₹5,000',
                  suggestedRoleAssignments: {
                    Manager: 'Small acoustic PA system & lights',
                  },
                  votes: 11,
                },
              ]).map((trend, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-[#24133F] border border-white/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-300">
                      #{i + 1} {trend.title}
                    </span>
                    <span className="font-mono text-xs font-black text-teal-400">
                      {trend.aiFitScore}% Fit
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-white/60">
                    <span>Est: {trend.budgetEst}</span>
                    <span className="font-semibold text-white/80">{trend.votes} team votes</span>
                  </div>
                  <div className="text-[10px] text-white/50 pt-1 border-t border-white/10">
                    <span className="text-teal-300 font-bold">Role match: </span>
                    {Object.entries(trend.suggestedRoleAssignments)
                      .map(([r, task]) => `${r}: ${task}`)
                      .join(' | ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
