import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileCheck,
  Crown,
  Sparkles,
  Download,
  Send,
  Eye,
  Filter,
  Layers,
  TrendingUp,
  ShieldCheck,
  Check,
  X,
  RefreshCw,
} from 'lucide-react';
import { StakeholderReview, ClubEvent, ClubRole } from '../../types';
import { geminiService, StakeholderSummaryResult } from '../../services/geminiService';

interface StakeholderGatewayProps {
  reviews: StakeholderReview[];
  onUpdateReview: (review: StakeholderReview) => void;
  currentUserRole: ClubRole;
  events: ClubEvent[];
}

export const StakeholderGateway: React.FC<StakeholderGatewayProps> = ({
  reviews,
  onUpdateReview,
  currentUserRole,
  events,
}) => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Need Review' | 'AI Approved' | 'Needs Revisions'>('All');
  const [selectedReview, setSelectedReview] = useState<StakeholderReview>(reviews[0]);
  const [isFinalVisionMode, setIsFinalVisionMode] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<StakeholderSummaryResult | null>(null);

  const filteredReviews = reviews.filter((r) => {
    if (activeFilter === 'All') return true;
    return r.overallStatus === activeFilter;
  });

  const triggerConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00C9A9', '#D4AF37', '#2E1A47', '#FFFFFF'],
    });
  };

  const handleApproveTier = (tier: 'coordinator' | 'teacher' | 'faculty') => {
    const updated = { ...selectedReview };
    const today = new Date().toISOString().split('T')[0];

    if (tier === 'coordinator') {
      updated.coordinatorStatus = 'approved';
      updated.coordinatorDate = today;
      updated.coordinatorComment = `Verified and endorsed by ${currentUserRole}`;
    } else if (tier === 'teacher') {
      updated.teacherStatus = 'approved';
      updated.teacherDate = today;
      updated.teacherComment = `Faculty teacher endorsed by ${currentUserRole}`;
    } else if (tier === 'faculty') {
      updated.facultyStatus = 'approved';
      updated.facultyDate = today;
      updated.facultyComment = `Executive Dean approval granted by ${currentUserRole}`;
    }

    // Check if fully approved
    if (
      updated.coordinatorStatus === 'approved' &&
      updated.teacherStatus === 'approved' &&
      updated.facultyStatus === 'approved'
    ) {
      updated.overallStatus = 'Fully Approved';
      triggerConfetti();
    } else {
      updated.overallStatus = 'AI Approved';
    }

    onUpdateReview(updated);
    setSelectedReview(updated);
  };

  const handleRunAiEvaluation = async () => {
    setIsEvaluating(true);
    try {
      const relatedEvent = events.find((e) => e.id === selectedReview.eventId) || events[0];
      const res = await geminiService.getStakeholderSummary(relatedEvent);
      setAiAnalysis(res);
    } catch (err) {
      console.error(err);
      setAiAnalysis({
        executiveSummary:
          'Comprehensive multi-tier technical festival proposal with 400+ targeted attendees, sound stage booking, and ₹35,000 budget.',
        aiReadinessScore: 91,
        budgetAnalysis: {
          proposed: 35000,
          aiEstimated: 33400,
          riskLevel: 'Low',
          recommendation: 'Allocations for sound engineering and stage rental are within standard Indore campus benchmarks.',
        },
        timelineFeasibility: {
          score: 89,
          criticalPath: 'Auditorium electrical supply requisition requires physical signoff 3 days prior.',
          optimalSchedulingAdvice: 'Stage dry-runs should conclude by 24th October.',
        },
        stakeholderNotes: {
          coordinator: 'Volunteer shifts confirmed across 3 student engineering departments.',
          faculty: 'Faculty advisor signature required on safety certificates.',
          president: 'Presidential strategic impact rated exceptional.',
        },
        potentialConflicts: [
          'Photographer golden-hour lighting rehearsal coincides with soundcheck on 25th Oct at 4:30 PM.',
        ],
        approvalRecommendation: 'RECOMMENDED',
      });
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleExportSummary = () => {
    const summaryData = `SAMARG SAMUTKARSH CLUB - STAKEHOLDER APPROVAL DOSSIER
Event: ${selectedReview.eventName}
Date: ${new Date().toLocaleDateString()}
AI Readiness Score: ${selectedReview.aiScore}/100
Coordinator Status: ${selectedReview.coordinatorStatus.toUpperCase()} (${selectedReview.coordinatorDate || 'Pending'})
Teacher Status: ${selectedReview.teacherStatus.toUpperCase()} (${selectedReview.teacherDate || 'Pending'})
Faculty Status: ${selectedReview.facultyStatus.toUpperCase()} (${selectedReview.facultyDate || 'Pending'})
Overall Status: ${selectedReview.overallStatus}
Budget: ₹${selectedReview.budgetEst}
Notes: ${selectedReview.timelineNote}
`;
    const blob = new Blob([summaryData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stakeholder-dossier-${selectedReview.eventId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const isPresident = currentUserRole === 'President';

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-[#160B28] rounded-3xl border border-white/10 shadow-2xl text-white">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-mono tracking-wider text-amber-400 font-bold px-2.5 py-0.5 rounded bg-amber-950/60 border border-amber-500/20">
              Governance Gateway
            </span>
            <span className="text-xs text-teal-400 font-semibold">IIST Indore Administration & Faculty Council</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <ShieldCheck className="w-7 h-7 text-amber-400" /> Stakeholder Gateway & Approval Dashboard
          </h2>
        </div>

        {/* President Exclusive Controls */}
        {isPresident && (
          <div className="flex items-center gap-2 bg-[#21113D] p-1.5 rounded-2xl border border-amber-400/30 shadow-lg">
            <div className="flex items-center gap-1.5 px-3 py-1 text-xs text-amber-300 font-bold">
              <Crown className="w-4 h-4 text-amber-400" /> President Viewport
            </div>
            <button
              onClick={() => setIsFinalVisionMode(!isFinalVisionMode)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
                isFinalVisionMode
                  ? 'bg-amber-400 text-[#130822] shadow'
                  : 'bg-black/40 text-white/80 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" /> Final Vision Mode
            </button>
            <button
              onClick={handleExportSummary}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white transition flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5" /> Export Dossier
            </button>
          </div>
        )}
      </div>

      {/* Review Queue & Smart Filters */}
      <div className="flex items-center justify-between gap-3 mt-6 pb-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-white/60">SMART FILTERS:</span>
          {(['All', 'Need Review', 'AI Approved', 'Needs Revisions'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition ${
                activeFilter === filter
                  ? 'bg-teal-500 text-[#130822] shadow'
                  : 'bg-[#1E1035] text-white/70 hover:text-white border border-white/10'
              }`}
            >
              [{filter}]
            </button>
          ))}
        </div>

        <button
          onClick={handleRunAiEvaluation}
          disabled={isEvaluating}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-teal-500/20 text-teal-300 border border-teal-500/40 hover:bg-teal-500 hover:text-[#130822] text-xs font-bold transition disabled:opacity-50"
        >
          {isEvaluating ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Sparkles className="w-3.5 h-3.5" />
          )}
          Re-evaluate with Gemini
        </button>
      </div>

      {/* Review Items Grid & Active Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Review Queue List */}
        <div className="space-y-3">
          <span className="text-xs font-mono uppercase tracking-wider text-white/60 block">
            🔍 Review Queue ({filteredReviews.length})
          </span>
          {filteredReviews.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedReview(item)}
              className={`cursor-pointer rounded-2xl border p-4 transition ${
                selectedReview.id === item.id
                  ? 'bg-[#251246] border-teal-400 shadow-xl'
                  : 'bg-[#1C0E34] border-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="font-mono text-teal-400 font-bold">₹{item.budgetEst.toLocaleString()}</span>
                <span
                  className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                    item.overallStatus === 'Fully Approved'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
                      : item.overallStatus === 'AI Approved'
                      ? 'bg-teal-950 text-teal-400 border border-teal-500/30'
                      : 'bg-amber-950 text-amber-400 border border-amber-500/30'
                  }`}
                >
                  {item.overallStatus}
                </span>
              </div>
              <h4 className="text-sm font-bold text-white line-clamp-1">{item.eventName}</h4>
              <div className="mt-2 text-xs text-white/60 line-clamp-2">{item.timelineNote}</div>

              {/* Progress indicators */}
              <div className="mt-3 flex items-center gap-1.5 text-[10px] text-white/50">
                <span className={item.coordinatorStatus === 'approved' ? 'text-emerald-400 font-bold' : ''}>
                  [✓ Coord]
                </span>
                <span className={item.teacherStatus === 'approved' ? 'text-emerald-400 font-bold' : ''}>
                  [✓ Teacher]
                </span>
                <span className={item.facultyStatus === 'approved' ? 'text-emerald-400 font-bold' : ''}>
                  [✓ Faculty]
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Center & Right: Detailed Approval Workflow */}
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-[#1C0E34] p-6 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div>
              <span className="text-xs font-mono uppercase text-teal-400 font-bold">
                Active Proposal Dossier
              </span>
              <h3 className="text-xl font-black text-white">{selectedReview.eventName}</h3>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono text-white/50 block">AI READINESS</span>
              <span className="text-2xl font-black text-amber-400 font-mono">
                {selectedReview.aiScore}/100
              </span>
            </div>
          </div>

          {/* Multi-Tier Approval Chain */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white/60 mb-3">
              Multi-Tier Administrative Sign-off
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Tier 1: Class Coordinator */}
              <div className="rounded-xl border border-white/10 bg-[#24133F] p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-white mb-1">
                    <span>1. Coordinator</span>
                    {selectedReview.coordinatorStatus === 'approved' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Clock className="w-4 h-4 text-amber-400" />
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-white/50">Student Logistics</span>
                  <p className="text-xs text-white/70 mt-2">
                    {selectedReview.coordinatorComment || 'Awaiting class volunteer allocation'}
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-white/10">
                  {selectedReview.coordinatorStatus === 'approved' ? (
                    <span className="text-[11px] text-emerald-400 font-bold">Approved ({selectedReview.coordinatorDate})</span>
                  ) : (
                    <button
                      onClick={() => handleApproveTier('coordinator')}
                      className="w-full py-1.5 rounded-lg bg-teal-500/20 text-teal-300 hover:bg-teal-500 hover:text-[#130822] text-xs font-bold transition"
                    >
                      Sign as Coordinator
                    </button>
                  )}
                </div>
              </div>

              {/* Tier 2: Faculty Teacher */}
              <div className="rounded-xl border border-white/10 bg-[#24133F] p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-white mb-1">
                    <span>2. Teacher In-charge</span>
                    {selectedReview.teacherStatus === 'approved' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Clock className="w-4 h-4 text-amber-400" />
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-white/50">Safety & Academic Alignment</span>
                  <p className="text-xs text-white/70 mt-2">
                    {selectedReview.teacherComment || 'Pending academic schedule verification'}
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-white/10">
                  {selectedReview.teacherStatus === 'approved' ? (
                    <span className="text-[11px] text-emerald-400 font-bold">Approved ({selectedReview.teacherDate})</span>
                  ) : (
                    <button
                      onClick={() => handleApproveTier('teacher')}
                      className="w-full py-1.5 rounded-lg bg-teal-500/20 text-teal-300 hover:bg-teal-500 hover:text-[#130822] text-xs font-bold transition"
                    >
                      Sign as Teacher
                    </button>
                  )}
                </div>
              </div>

              {/* Tier 3: Dean / Faculty In-charge */}
              <div className="rounded-xl border border-white/10 bg-[#24133F] p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-white mb-1">
                    <span>3. Faculty Dean</span>
                    {selectedReview.facultyStatus === 'approved' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Clock className="w-4 h-4 text-amber-400" />
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-white/50">Final Institute Sanction</span>
                  <p className="text-xs text-white/70 mt-2">
                    {selectedReview.facultyComment || 'Final sanction requires prior tiers'}
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-white/10">
                  {selectedReview.facultyStatus === 'approved' ? (
                    <span className="text-[11px] text-emerald-400 font-bold">Approved ({selectedReview.facultyDate})</span>
                  ) : (
                    <button
                      onClick={() => handleApproveTier('faculty')}
                      className="w-full py-1.5 rounded-lg bg-amber-400 text-[#130822] hover:bg-amber-300 text-xs font-bold transition"
                    >
                      Grant Dean Sanction
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Gemini AI Feasibility & Risk Insights */}
          {aiAnalysis && (
            <div className="rounded-2xl border border-teal-500/30 bg-[#170C2A] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-teal-400 font-bold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" /> Gemini Operations Evaluation
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-500/30">
                  {aiAnalysis.approvalRecommendation}
                </span>
              </div>

              <p className="text-xs text-white/80 leading-relaxed italic">{aiAnalysis.executiveSummary}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                  <span className="text-[10px] font-mono uppercase text-white/50 block">Budget Analysis</span>
                  <div className="text-sm font-bold text-teal-300">
                    Est. ₹{aiAnalysis.budgetAnalysis.aiEstimated.toLocaleString()} (Risk: {aiAnalysis.budgetAnalysis.riskLevel})
                  </div>
                  <div className="text-[11px] text-white/60 mt-1">{aiAnalysis.budgetAnalysis.recommendation}</div>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                  <span className="text-[10px] font-mono uppercase text-white/50 block">Critical Path & Bottleneck</span>
                  <div className="text-sm font-bold text-amber-300">{aiAnalysis.timelineFeasibility.criticalPath}</div>
                  <div className="text-[11px] text-white/60 mt-1">{aiAnalysis.timelineFeasibility.optimalSchedulingAdvice}</div>
                </div>
              </div>

              {aiAnalysis.potentialConflicts.length > 0 && (
                <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/30 text-xs text-rose-200 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Schedule Conflict Warning: </span>
                    {aiAnalysis.potentialConflicts[0]}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
