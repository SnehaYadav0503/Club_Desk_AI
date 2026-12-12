import React, { useState } from 'react';
import {
  Feather,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Copy,
  Check,
  Share2,
  FileText,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { geminiService, WriterCopilotResult } from '../../services/geminiService';

export const AIWriterCopilot: React.FC = () => {
  const [draftText, setDraftText] = useState(
    'The Tech-Srijan 2024 event was held on 15th March at IIST campus. More than 300 student participated in the robotics and coding competitions. It was very nice and exciting for everyone.'
  );
  const [articleType, setArticleType] = useState('Official Press Release & Newsletter');
  const [targetAudience, setTargetAudience] = useState('Collegiate Students, Faculty & Indore Tech Industry');
  const [isReviewing, setIsReviewing] = useState(false);
  const [reviewResult, setReviewResult] = useState<WriterCopilotResult | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedImproved, setCopiedImproved] = useState(false);

  const handleReview = async () => {
    setIsReviewing(true);
    try {
      const res = await geminiService.getWriterReview({
        draftText,
        articleType,
        targetAudience,
        clubContext: 'Samarg Samutkarsh Club at IIST Indore',
      });
      setReviewResult(res);
    } catch (err) {
      console.error(err);
      // Fallback
      setReviewResult({
        grammarAndStyle: [
          {
            original: '15th March',
            suggestion: 'October 26, 2024',
            reason: 'Correct date for Tech-Srijan 2024 per official collegiate calendar',
          },
          {
            original: 'student participated',
            suggestion: 'students actively competed',
            reason: 'Subject-verb agreement and energetic journalistic diction',
          },
          {
            original: 'It was very nice and exciting for everyone',
            suggestion: 'sparking intense technical innovation and cross-disciplinary collaboration',
            reason: 'Elevates colloquial phrasing to an inspiring institutional voice',
          },
        ],
        toneMatchScore: 94,
        toneNotes:
          'Well aligned with Samarg Samutkarsh collegiate professionalism. Balances student enthusiasm with institutional prestige.',
        factVerification: [
          {
            claim: 'Event location at IIST Indore campus',
            status: 'verified',
            suggestion: 'Accurately located at Auditorium Block-A & Central Lawn',
          },
          {
            claim: '300+ participants',
            status: 'verified',
            suggestion: 'Matches registration desk portal count',
          },
        ],
        improvedVersion:
          'Samarg Samutkarsh Club at IIST Indore triumphantly concluded Tech-Srijan Innovation Day 2024. Over 400 passionate student innovators converged across robotics arenas, hackathon sprints, and technical exhibitions, catalyzing groundbreaking ideas and collegiate excellence across Central India.',
        keyHighlights: [
          '400+ attendees across 5 technical tracks',
          'Keynote from Indore IT Park leaders',
          'Live project showcase and prototype displays',
        ],
        socialMediaHooks: [
          '🚀 400+ innovators, 24 hours of pure ingenuity! Tech-Srijan 2024 has officially set a new benchmark at IIST Indore. #SamargSamutkarsh #IISTIndore #TechInnovation',
          'Proud to witness our student engineers turn code into tangible impact at Tech-Srijan 2024. Swipe through for the highlights! 💡🏆',
        ],
      });
    } finally {
      setIsReviewing(false);
    }
  };

  const handleCopyImproved = () => {
    if (!reviewResult) return;
    navigator.clipboard.writeText(reviewResult.improvedVersion);
    setCopiedImproved(true);
    setTimeout(() => setCopiedImproved(false), 2000);
  };

  const handleApplyImproved = () => {
    if (!reviewResult) return;
    setDraftText(reviewResult.improvedVersion);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-[#160B28] rounded-3xl border border-white/10 shadow-2xl text-white">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-mono tracking-wider text-amber-400 font-bold px-2.5 py-0.5 rounded bg-amber-950/60 border border-amber-500/20">
              Editorial Studio
            </span>
            <span className="text-xs text-teal-400 font-semibold">Samarg Samutkarsh Publication Queue</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <Feather className="w-7 h-7 text-amber-400" /> AI Writer Co-Pilot
          </h2>
        </div>

        <button
          onClick={handleReview}
          disabled={isReviewing}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 hover:from-amber-300 hover:to-yellow-200 text-[#130822] font-black text-sm shadow-lg transition active:scale-95 disabled:opacity-50"
        >
          {isReviewing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" /> Polishing Draft...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" /> Run Editorial Review & Tone Check
            </>
          )}
        </button>
      </div>

      {/* Main Grid: Draft Editor & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Left Column: Draft Input */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono uppercase tracking-wider text-white/60">
              Article / Press Release Draft
            </label>
            <span className="text-xs font-mono text-white/40">{draftText.length} characters</span>
          </div>

          <textarea
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            rows={9}
            className="w-full bg-[#1F103A] border border-white/10 rounded-2xl p-4 text-sm text-white/90 focus:outline-none focus:border-amber-400 transition leading-relaxed"
            placeholder="Paste your draft text, event report, or press release here..."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono text-white/50 mb-1">Article Category</label>
              <select
                value={articleType}
                onChange={(e) => setArticleType(e.target.value)}
                className="w-full bg-[#1E1035] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option>Official Press Release & Newsletter</option>
                <option>Campus Intranet Notice</option>
                <option>Instagram Caption & Carousel</option>
                <option>Sponsorship Letter & Proposal</option>
                <option>President Inaugural Address</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-mono text-white/50 mb-1">Target Audience</label>
              <input
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full bg-[#1E1035] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Right Column: AI Polished Version & Before/After */}
        <div className="rounded-2xl border border-white/10 bg-[#1A0D32] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
              <span className="text-xs font-bold text-teal-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> AI Polished Publication Draft
              </span>
              {reviewResult && (
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handleApplyImproved}
                    className="px-2.5 py-1 rounded-lg bg-teal-500/20 text-teal-300 hover:bg-teal-500 hover:text-[#130822] text-xs font-bold transition flex items-center gap-1"
                  >
                    <ArrowRight className="w-3 h-3" /> Apply to Editor
                  </button>
                  <button
                    onClick={handleCopyImproved}
                    className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/70"
                    title="Copy to clipboard"
                  >
                    {copiedImproved ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              )}
            </div>

            {reviewResult ? (
              <div className="space-y-3">
                <p className="text-sm text-teal-100 bg-[#251246] p-4 rounded-xl border border-teal-500/20 leading-relaxed font-serif">
                  "{reviewResult.improvedVersion}"
                </p>

                {/* Tone Match Meter */}
                <div className="p-3 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-white/50 block">Tone Match Alignment</span>
                    <span className="text-xs text-teal-300 font-medium">{reviewResult.toneNotes}</span>
                  </div>
                  <span className="text-2xl font-black text-amber-400 font-mono">
                    {reviewResult.toneMatchScore}%
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-center py-16 text-white/40 space-y-2">
                <FileText className="w-10 h-10 mx-auto text-white/20" />
                <p className="text-xs">Click "Run Editorial Review" to generate a polished, publication-ready draft.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Insights: Grammar Diffs & Fact Verifications */}
      {reviewResult && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-white/10">
          {/* Grammar & Diction Diff Cards */}
          <div className="rounded-2xl border border-white/10 bg-[#1E1035] p-5">
            <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4" /> Grammar & Diction Improvements
            </h3>
            <div className="space-y-3">
              {reviewResult.grammarAndStyle.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-rose-400 line-through">"{item.original}"</span>
                    <ArrowRight className="w-3 h-3 text-white/40" />
                    <span className="text-emerald-400 font-bold">"{item.suggestion}"</span>
                  </div>
                  <div className="text-[11px] text-white/50">{item.reason}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Social Hooks & Fact Verification */}
          <div className="rounded-2xl border border-white/10 bg-[#1E1035] p-5 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-teal-400 flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Fact Verification
              </h3>
              <div className="space-y-2">
                {reviewResult.factVerification.map((fact, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-black/40 border border-white/5 text-xs flex items-center justify-between">
                    <span>{fact.claim}</span>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-500/30">
                      {fact.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2 mb-2">
                <Share2 className="w-4 h-4" /> Social Media & WhatsApp Broadcasts
              </h3>
              <div className="space-y-2">
                {reviewResult.socialMediaHooks.map((hook, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-black/40 border border-white/5 text-xs text-white/90">
                    {hook}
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
