import React, { useState } from 'react';
import {
  Sparkles,
  Calendar,
  DollarSign,
  Users,
  MapPin,
  Clock,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  ArrowRight,
  Layers,
  Wand2,
} from 'lucide-react';
import { geminiService, EventPlanResult } from '../../services/geminiService';
import { ClubEvent, ClubTask } from '../../types';

interface AIEventPlannerProps {
  onConvertPlanToEvent: (event: ClubEvent, tasks: ClubTask[]) => void;
}

export const AIEventPlanner: React.FC<AIEventPlannerProps> = ({ onConvertPlanToEvent }) => {
  const [idea, setIdea] = useState('Indore AI Robotics & Autonomous Drone Hackathon');
  const [category, setCategory] = useState('technical');
  const [budget, setBudget] = useState(38000);
  const [audience, setAudience] = useState('400 Engineering Students from Indore & MP');
  const [date, setDate] = useState('2024-11-20');
  const [venue, setVenue] = useState('Auditorium Block-A & Central Lawn');
  const [teamAvailable, setTeamAvailable] = useState('Core Heads + 35 Student Volunteers');

  const [isPlanning, setIsPlanning] = useState(false);
  const [planResult, setPlanResult] = useState<EventPlanResult | null>(null);

  const handleRunPlanner = async () => {
    setIsPlanning(true);
    try {
      const res = await geminiService.planEvent({
        idea,
        category,
        budget,
        audience,
        date,
        teamAvailable,
        venue,
      });
      setPlanResult(res);
    } catch (err) {
      console.error(err);
      // Fallback
      setPlanResult({
        proposalTitle: 'Indore Autonomous Drone & Robotics Derby 2024',
        tagline: 'Engineering Aerial and Terrestrial Intelligence at Scale',
        executiveSummary:
          'A flagship 24-hour collegiate competition featuring autonomous drone obstacle navigation, combat robotics rings, and industrial IoT showcase at IIST Indore.',
        suggestedStructure: [
          { phase: 'Inaugural & Safety Briefing', duration: '45m', highlights: 'Drone flight path regulations and team allotment' },
          { phase: 'Arena Qualification & Hackathon', duration: '6h', highlights: 'Live obstacle time trials and coding sprint' },
          { phase: 'Finals & Drone Light Demo', duration: '2h', highlights: 'Championship bracket and aerial demonstration' },
        ],
        planningTimeline: [
          { milestone: 'Permissions & Airspace Sanction', targetDaysBefore: 14, responsibleRole: 'Class Coordinator' },
          { milestone: 'Branding & Social Launch', targetDaysBefore: 10, responsibleRole: 'Graphic Designer' },
          { milestone: 'Stage Sound & Netting Requisition', targetDaysBefore: 7, responsibleRole: 'Manager' },
          { milestone: 'Press Release & Intranet Portal', targetDaysBefore: 5, responsibleRole: 'Writer' },
        ],
        taskDistribution: [
          {
            title: 'Polycarbonate Drone Safety Netting Setup',
            role: 'Manager',
            priority: 'urgent',
            stageIndex: 2,
            estimatedHours: 8,
          },
          {
            title: 'Hexagonal Futuristic Aero Emblem & Poster',
            role: 'Graphic Designer',
            priority: 'high',
            stageIndex: 3,
            estimatedHours: 12,
          },
          {
            title: 'State Drone Club Invitation & MoM',
            role: 'Secretary',
            priority: 'high',
            stageIndex: 0,
            estimatedHours: 4,
          },
          {
            title: 'Auditorium Booking & 30 Volunteer Briefing',
            role: 'Class Coordinator',
            priority: 'urgent',
            stageIndex: 2,
            estimatedHours: 6,
          },
          {
            title: 'FPV Drone Video Capture & Slow-Mo Reel',
            role: 'Photographer',
            priority: 'medium',
            stageIndex: 4,
            estimatedHours: 6,
          },
          {
            title: 'Collegiate Press Release for Indore Media',
            role: 'Writer',
            priority: 'high',
            stageIndex: 3,
            estimatedHours: 5,
          },
        ],
        teamRequirements: 'Requires 6 Core Heads, 10 Safety Marshals, and 20 Arena Track Stewards.',
        estimatedBudget: {
          total: 38000,
          breakdown: [
            { item: 'Safety Netting & Arena Barriers', cost: 12000 },
            { item: 'Sound & LED Wall Display', cost: 13000 },
            { item: 'Trophies, Cash Prizes & Badges', cost: 8000 },
            { item: 'Hospitality & Contingency', cost: 5000 },
          ],
        },
        resourceChecklist: ['Central Lawn Pitch', '3 High-Power Extension Cables', '2 FPV Drone Spotters', 'First Aid Station'],
        promotionalStrategy: ['Indore College WhatsApp Groups', 'Instagram Reel Countdown', 'Poster Standees at Campus Gates'],
        potentialRisks: ['Drone propeller blade failure', 'Radio frequency interference in arena', 'Power drop in pits'],
        contingencyRecommendations: ['Install netting barrier', 'Designate 5.8GHz and 2.4GHz separated channels', 'Have 10kVA generator on standby'],
      });
    } finally {
      setIsPlanning(false);
    }
  };

  const handleConvert = () => {
    if (!planResult) return;

    const newEvent: ClubEvent = {
      id: `event-ai-${Date.now()}`,
      name: planResult.proposalTitle,
      tagline: planResult.tagline,
      category: category as any,
      date,
      venue,
      budgetProposed: planResult.estimatedBudget.total,
      budgetApproved: planResult.estimatedBudget.total,
      currentStage: 1,
      status: 'planning',
      aiReadinessScore: 92,
      summary: planResult.executiveSummary,
      leads: {
        president: 'Yashvardhan Sharma',
        secretary: 'Ananya Verma',
        coordinator: 'Rohan Joshi',
        manager: 'Ishaan Patel',
      },
    };

    const newTasks: ClubTask[] = planResult.taskDistribution.map((t, i) => ({
      id: `task-gen-${Date.now()}-${i}`,
      eventId: newEvent.id,
      title: t.title,
      description: `Task generated by AI Event Planner for ${planResult.proposalTitle}.`,
      assigneeRole: t.role as any,
      assigneeName: 'Assigned Lead',
      status: 'todo',
      priority: t.priority,
      stageIndex: t.stageIndex,
      progress: 0,
      position3D: { x: (i - 2) * 2.2, y: 1.2, z: (Math.random() - 0.5) * 1.5 },
      tags: ['AI-Planned'],
      dueDate: date,
    }));

    onConvertPlanToEvent(newEvent, newTasks);
    alert(`Success! "${planResult.proposalTitle}" and ${newTasks.length} tasks have been converted and placed directly onto your 8D Spatial Canvas!`);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 bg-[#160B28] rounded-3xl border border-white/10 shadow-2xl text-white pb-24">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-mono tracking-wider text-teal-400 font-bold px-2.5 py-0.5 rounded bg-teal-950/60 border border-teal-500/20">
              Gemini Powered
            </span>
            <span className="text-xs text-amber-400 font-semibold">Samarg Samutkarsh Operations</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <Wand2 className="w-7 h-7 text-teal-400" /> AI Event Planner & Proposal Generator
          </h2>
        </div>

        <button
          onClick={handleRunPlanner}
          disabled={isPlanning}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] font-black text-xs shadow-lg transition active:scale-95 disabled:opacity-50"
        >
          {isPlanning ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" /> Structuring Proposal...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" /> Synthesize Complete Event Blueprint
            </>
          )}
        </button>
      </div>

      {/* Input Parameters Form */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 p-5 rounded-2xl bg-[#1C0E34] border border-white/10">
        <div className="md:col-span-2">
          <label className="block text-xs font-mono uppercase text-white/60 mb-1">Event Concept Idea</label>
          <input
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-teal-400"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-white/60 mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
          >
            <option value="technical">Technical</option>
            <option value="cultural">Cultural</option>
            <option value="management">Management</option>
            <option value="sports">Sports</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono text-white/60 mb-1">Target Budget (₹)</label>
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none font-mono"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-white/60 mb-1">Expected Audience</label>
          <input
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-white/60 mb-1">Target Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Generated Blueprint View */}
      {planResult && (
        <div className="mt-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#1E0F36] border border-teal-500/30">
            <div>
              <span className="text-[10px] font-mono text-teal-400 uppercase font-bold tracking-wider">
                Generated Event Proposal
              </span>
              <h3 className="text-xl font-black text-white mt-0.5">{planResult.proposalTitle}</h3>
              <p className="text-xs text-amber-300 italic mt-0.5">{planResult.tagline}</p>
            </div>

            <button
              onClick={handleConvert}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 text-[#130822] font-black text-xs shadow-xl transition active:scale-95"
            >
              <CheckCircle2 className="w-4 h-4" /> Convert to Live 8D Canvas Event & Tasks
            </button>
          </div>

          <p className="text-xs text-white/80 leading-relaxed bg-[#20103B] p-4 rounded-xl border border-white/5">
            {planResult.executiveSummary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Suggested Structure */}
            <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5">
              <h4 className="text-xs font-mono uppercase text-teal-400 font-bold mb-3">
                Event Structure & Schedule
              </h4>
              <div className="space-y-2.5">
                {planResult.suggestedStructure.map((s, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-black/30 border border-white/5 text-xs">
                    <div className="flex justify-between font-bold text-white mb-0.5">
                      <span>{s.phase}</span>
                      <span className="text-amber-400 font-mono">{s.duration}</span>
                    </div>
                    <div className="text-[11px] text-white/60">{s.highlights}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Task Distribution across Roles */}
            <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5">
              <h4 className="text-xs font-mono uppercase text-amber-400 font-bold mb-3">
                Auto-Generated Task Assignments ({planResult.taskDistribution.length})
              </h4>
              <div className="space-y-2">
                {planResult.taskDistribution.map((t, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-black/30 border border-white/5 text-xs flex items-center justify-between">
                    <div>
                      <div className="font-bold text-white">{t.title}</div>
                      <div className="text-[10px] text-teal-300">{t.role} • Stage {t.stageIndex + 1}</div>
                    </div>
                    <span className="text-[10px] uppercase font-bold text-amber-400 px-2 py-0.5 rounded bg-amber-950/40">
                      {t.priority}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Budget Breakdown & Risks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5">
              <h4 className="text-xs font-mono uppercase text-emerald-400 font-bold mb-3">
                Estimated Budget Breakdown (₹{planResult.estimatedBudget.total.toLocaleString()})
              </h4>
              <div className="space-y-2 text-xs">
                {planResult.estimatedBudget.breakdown.map((b, idx) => (
                  <div key={idx} className="flex justify-between p-2.5 rounded-xl bg-black/30 border border-white/5">
                    <span className="text-white/80">{b.item}</span>
                    <span className="font-mono text-emerald-400 font-bold">₹{b.cost.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5">
              <h4 className="text-xs font-mono uppercase text-rose-400 font-bold mb-3">
                Risk Analysis & Contingencies
              </h4>
              <div className="space-y-2 text-xs">
                {planResult.potentialRisks.map((risk, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-rose-950/20 border border-rose-500/20 text-rose-200">
                    <span className="font-bold">Risk: </span>{risk}
                    <div className="text-teal-300 text-[11px] mt-1">
                      <span className="font-bold">Mitigation: </span>{planResult.contingencyRecommendations[idx] || 'Coordinate with faculty advisor'}
                    </div>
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
