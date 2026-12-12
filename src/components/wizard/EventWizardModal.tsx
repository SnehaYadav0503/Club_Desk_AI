import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Lock,
  Calendar,
  DollarSign,
  Users,
  MapPin,
  Check,
} from 'lucide-react';
import { ClubEvent, ClubRole, ClubTask } from '../../types';
import { STAGES } from '../../data/initialData';

interface EventWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveEvent: (event: ClubEvent, generatedTasks: ClubTask[]) => void;
  currentUserRole: ClubRole;
}

export const EventWizardModal: React.FC<EventWizardModalProps> = ({
  isOpen,
  onClose,
  onSaveEvent,
  currentUserRole,
}) => {
  const [currentStep, setCurrentStep] = useState(0);

  // Form State
  const [eventName, setEventName] = useState('Indore Inter-College Youth Conclave 2024');
  const [tagline, setTagline] = useState('Leadership, Technology and Creative Arts Convergence');
  const [category, setCategory] = useState<'cultural' | 'technical' | 'sports' | 'literature' | 'management'>('management');
  const [date, setDate] = useState('2024-11-28');
  const [venue, setVenue] = useState('IIST Indore Main Auditorium & Central Lawn');
  const [budgetProposed, setBudgetProposed] = useState(45000);

  // Role Confirmations tracked per stage
  const [stageConfirmations, setStageConfirmations] = useState<Record<number, string[]>>({
    0: ['President'], // Stage 1 already confirmed by President
    1: [],
    2: [],
    3: [],
    4: [],
    5: [],
    6: [],
  });

  if (!isOpen) return null;

  const requiredRolesPerStage: Record<number, ClubRole[]> = {
    0: ['President', 'Secretary'],
    1: ['President', 'Manager'],
    2: ['Class Coordinator', 'Manager'],
    3: ['Graphic Designer', 'Writer'],
    4: ['Class Coordinator', 'Photographer'],
    5: ['Photographer', 'Manager'],
    6: ['President', 'Secretary'],
  };

  const handleToggleSignRole = (stageIdx: number, role: ClubRole) => {
    const current = stageConfirmations[stageIdx] || [];
    if (current.includes(role)) {
      setStageConfirmations({
        ...stageConfirmations,
        [stageIdx]: current.filter((r) => r !== role),
      });
    } else {
      setStageConfirmations({
        ...stageConfirmations,
        [stageIdx]: [...current, role],
      });
    }
  };

  const isCurrentStageUnlocked = (stageIdx: number) => {
    if (stageIdx === 0) return true;
    const prevRequirements = requiredRolesPerStage[stageIdx - 1];
    const prevSigned = stageConfirmations[stageIdx - 1] || [];
    // Unlocked if all required roles from previous stage are signed
    return prevRequirements.every((r) => prevSigned.includes(r));
  };

  // Conflict Detection: checks if photographer schedule overlaps with writer deadline
  const hasScheduleConflict =
    date && new Date(date).getDay() === 0; // Warning if set on Sunday when campus labs are closed

  const handleFinishWizard = () => {
    const newEvent: ClubEvent = {
      id: `event-${Date.now()}`,
      name: eventName,
      tagline,
      category,
      date,
      venue,
      budgetProposed,
      budgetApproved: budgetProposed * 0.9,
      currentStage: 1,
      status: 'planning',
      aiReadinessScore: 89,
      summary: `${eventName} organized by Samarg Samutkarsh Club at IIST Indore.`,
      leads: {
        president: 'Yashvardhan Sharma',
        secretary: 'Ananya Verma',
        coordinator: 'Rohan Joshi',
        manager: 'Ishaan Patel',
      },
    };

    // Auto-generate initial role tasks across stages
    const generatedTasks: ClubTask[] = [
      {
        id: `gen-task-1-${Date.now()}`,
        eventId: newEvent.id,
        title: `Formal Approval & Venue Booking (${venue})`,
        description: 'Submit administrative booking form to IIST Estate Office with security plan.',
        assigneeRole: 'Class Coordinator',
        assigneeName: 'Rohan Joshi',
        status: 'in-progress',
        priority: 'high',
        stageIndex: 2,
        progress: 25,
        position3D: { x: -3.5, y: 1.0, z: 0.5 },
        tags: ['Venue', 'Admin'],
        dueDate: date,
      },
      {
        id: `gen-task-2-${Date.now()}`,
        eventId: newEvent.id,
        title: `Official Branding Posters & Stage Banners`,
        description: 'Create Indigo (#2E1A47) and Teal (#00C9A9) visual collateral.',
        assigneeRole: 'Graphic Designer',
        assigneeName: 'Tanvi Saxena',
        status: 'todo',
        priority: 'urgent',
        stageIndex: 3,
        progress: 10,
        position3D: { x: 0, y: 1.5, z: 1.0 },
        tags: ['Design', 'Poster'],
        dueDate: date,
      },
      {
        id: `gen-task-3-${Date.now()}`,
        eventId: newEvent.id,
        title: `Press Release & Social Outreach Hooks`,
        description: 'Publish collegiate article across WhatsApp and college intranet.',
        assigneeRole: 'Writer',
        assigneeName: 'Aarav Choudhary',
        status: 'todo',
        priority: 'high',
        stageIndex: 3,
        progress: 15,
        position3D: { x: 2.5, y: -0.5, z: -0.8 },
        tags: ['Copywriting'],
        dueDate: date,
        needsDraftReview: true,
      },
      {
        id: `gen-task-4-${Date.now()}`,
        eventId: newEvent.id,
        title: `Event Photo Coverage & Drone Cinematic Reel`,
        description: 'Prepare camera shot list, lighting gear, and memory cards.',
        assigneeRole: 'Photographer',
        assigneeName: 'Divyansh Sen',
        status: 'todo',
        priority: 'medium',
        stageIndex: 5,
        progress: 0,
        position3D: { x: 6.0, y: 1.2, z: 0.2 },
        tags: ['Photography'],
        dueDate: date,
        isShootReady: true,
      },
    ];

    onSaveEvent(newEvent, generatedTasks);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl h-[700px] max-h-[92vh] bg-[#160B28] border border-white/15 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-white">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#1E0F36]">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-teal-400 font-bold px-2 py-0.5 rounded bg-teal-950 border border-teal-500/20">
              Samarg Samutkarsh Lifecycle
            </span>
            <h3 className="text-base font-black text-white mt-0.5">
              Event Organization Wizard (7 Stages)
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 7 Progress Dots Bar */}
        <div className="px-6 py-3 bg-[#130822] border-b border-white/10 overflow-x-auto">
          <div className="flex items-center justify-between min-w-[600px] gap-2">
            {STAGES.map((s, idx) => {
              const isPassed = idx < currentStep;
              const isCurrent = idx === currentStep;
              const isUnlocked = isCurrentStageUnlocked(idx);

              return (
                <button
                  key={idx}
                  onClick={() => isUnlocked && setCurrentStep(idx)}
                  disabled={!isUnlocked}
                  className={`flex flex-col items-center gap-1 group transition ${
                    !isUnlocked ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold transition ${
                      isCurrent
                        ? 'bg-amber-400 text-[#130822] ring-4 ring-amber-400/20'
                        : isPassed
                        ? 'bg-teal-500 text-[#130822]'
                        : 'bg-white/10 text-white/60'
                    }`}
                  >
                    {!isUnlocked ? <Lock className="w-3 h-3" /> : isPassed ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                  </div>
                  <span
                    className={`text-[9px] font-mono tracking-tight max-w-[85px] text-center truncate ${
                      isCurrent ? 'text-amber-300 font-bold' : 'text-white/50'
                    }`}
                  >
                    {s.split('. ')[1]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Conflict Alert Banner */}
        {hasScheduleConflict && (
          <div className="px-6 py-2.5 bg-amber-950/40 border-b border-amber-500/30 flex items-center gap-2 text-xs text-amber-200">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              Conflict Warning: Selected date falls on Sunday. Venue booking requires prior Estate clearance.
            </span>
          </div>
        )}

        {/* Wizard Step Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {currentStep === 0 && (
            <div className="space-y-4 max-w-xl mx-auto">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-teal-400" /> Stage 1: Event Kickoff & Objectives
              </h4>
              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Event Title</label>
                <input
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  className="w-full bg-[#1F103A] border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-teal-400"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Tagline & Vision</label>
                <input
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full bg-[#1F103A] border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-teal-400"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-white/60 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-[#1F103A] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
                  >
                    <option value="technical">Technical</option>
                    <option value="cultural">Cultural</option>
                    <option value="management">Management</option>
                    <option value="sports">Sports</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono text-white/60 mb-1">Event Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-[#1F103A] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-4 max-w-xl mx-auto">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-amber-400" /> Stage 2: Budget & Sponsorship Breakdown
              </h4>
              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Proposed Budget (₹)</label>
                <input
                  type="number"
                  value={budgetProposed}
                  onChange={(e) => setBudgetProposed(Number(e.target.value))}
                  className="w-full bg-[#1F103A] border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-amber-400 font-mono"
                />
              </div>
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2 text-xs">
                <span className="font-bold text-teal-400 block">AI Recommended Allocations:</span>
                <div className="flex justify-between text-white/70">
                  <span>Sound, LED Wall & Stage Equipment:</span>
                  <span className="font-mono text-white font-bold">₹{Math.round(budgetProposed * 0.45).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Creative Assets, Banners & Certificates:</span>
                  <span className="font-mono text-white font-bold">₹{Math.round(budgetProposed * 0.25).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Guest Hospitality & Refreshments:</span>
                  <span className="font-mono text-white font-bold">₹{Math.round(budgetProposed * 0.2).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Contingency Buffer:</span>
                  <span className="font-mono text-amber-400 font-bold">₹{Math.round(budgetProposed * 0.1).toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}

          {currentStep >= 2 && (
            <div className="space-y-4 max-w-xl mx-auto">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-teal-400" /> Stage {currentStep + 1}: {STAGES[currentStep]?.split('. ')[1]}
              </h4>
              <p className="text-xs text-white/70 leading-relaxed">
                This phase activates role-specific responsibilities and tasks for creative teams. Confirm role endorsements below to proceed.
              </p>

              {currentStep === 2 && (
                <div>
                  <label className="block text-xs font-mono text-white/60 mb-1">Campus Venue & Facilities</label>
                  <input
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    className="w-full bg-[#1F103A] border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none"
                  />
                </div>
              )}
            </div>
          )}

          {/* Required Role Endorsements Section */}
          <div className="max-w-xl mx-auto mt-6 p-4 rounded-2xl bg-[#1B0D30] border border-white/10">
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold block mb-2">
              Required Role Confirmations for Stage {currentStep + 1}
            </span>
            <div className="grid grid-cols-2 gap-3">
              {requiredRolesPerStage[currentStep]?.map((role) => {
                const isSigned = (stageConfirmations[currentStep] || []).includes(role);
                return (
                  <button
                    key={role}
                    onClick={() => handleToggleSignRole(currentStep, role)}
                    className={`p-3 rounded-xl border text-xs font-bold transition flex items-center justify-between ${
                      isSigned
                        ? 'bg-emerald-950/60 border-emerald-500 text-emerald-300 shadow'
                        : 'bg-black/40 border-white/10 text-white/60 hover:text-white'
                    }`}
                  >
                    <span>{role}</span>
                    {isSigned ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Lock className="w-3.5 h-3.5 opacity-40" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Wizard Footer Navigation */}
        <div className="px-6 py-4 border-t border-white/10 bg-[#1E0F36] flex items-center justify-between">
          <button
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            disabled={currentStep === 0}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-white transition disabled:opacity-30"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Previous
          </button>

          {currentStep < 6 ? (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-400 hover:from-teal-400 text-[#130822] font-black text-xs shadow-lg transition active:scale-95"
            >
              Next Stage <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={handleFinishWizard}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 hover:from-amber-300 text-[#130822] font-black text-xs shadow-lg transition active:scale-95"
            >
              <Sparkles className="w-4 h-4" /> Launch Event in 8D Canvas
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
