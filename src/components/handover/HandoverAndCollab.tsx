import React, { useState } from 'react';
import {
  Crown,
  Users,
  Award,
  CheckCircle2,
  FileCheck,
  Download,
  Share2,
  DollarSign,
  AlertTriangle,
  Building,
  PlusCircle,
} from 'lucide-react';
import { HandoverDossier, CollaborationRequest, ClubRole } from '../../types';

interface HandoverAndCollabProps {
  handover: HandoverDossier;
  collaborations: CollaborationRequest[];
  onAddCollaboration: (collab: CollaborationRequest) => void;
  currentUserRole: ClubRole;
}

export const HandoverAndCollab: React.FC<HandoverAndCollabProps> = ({
  handover,
  collaborations,
  onAddCollaboration,
  currentUserRole,
}) => {
  const [tab, setTab] = useState<'handover' | 'collab'>('handover');
  const [isCollabModalOpen, setIsCollabModalOpen] = useState(false);

  // New Collab Form State
  const [targetClub, setTargetClub] = useState('Google Developer Student Club (SGSITS)');
  const [collegeName, setCollegeName] = useState('SGSITS Indore');
  const [eventName, setEventName] = useState('Central India Inter-College Tech Symposium');
  const [proposedDate, setProposedDate] = useState('2024-12-15');
  const [sharedObjectives, setSharedObjectives] = useState('Joint AI hackathon tracks and mutual judge panels');

  const handleCreateCollab = (e: React.FormEvent) => {
    e.preventDefault();
    const newCollab: CollaborationRequest = {
      id: `collab-${Date.now()}`,
      targetClub,
      collegeName,
      eventName,
      proposedDate,
      sharedObjectives,
      sharedResources: ['Auditorium Block-A', 'Dual Timing Equipment'],
      status: 'sent',
    };
    onAddCollaboration(newCollab);
    setIsCollabModalOpen(false);
  };

  const downloadHandoverText = () => {
    const text = `SAMARG SAMUTKARSH CLUB - OFFICIAL LEADERSHIP HANDOVER
Academic Year: ${handover.academicYear}
Outgoing President: ${handover.outgoingPresident}
Incoming President: ${handover.incomingPresident}
Treasury Surplus: ₹${handover.financialSurplus.toLocaleString()}

Executive Summary:
${handover.executiveSummary}

Key Achievements:
${handover.achievements.map((a) => `• ${a}`).join('\n')}

Active Verified Vendors:
${handover.activeVendorContacts.map((v) => `• ${v}`).join('\n')}

Unresolved Issues & Advice for Successor:
${handover.unresolvedIssues.map((i) => `• ${i}`).join('\n')}

Signoff Status: ${handover.status.toUpperCase()} (${handover.approvedDate || 'Certified'})`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `leadership-handover-${handover.academicYear}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 bg-[#160B28] rounded-3xl border border-white/10 shadow-2xl text-white pb-24 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-mono tracking-wider text-amber-400 font-bold px-2.5 py-0.5 rounded bg-amber-950/60 border border-amber-500/20">
              Institutional Continuity
            </span>
            <span className="text-xs text-teal-400 font-semibold">Leadership Transition & Partnerships</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <Crown className="w-7 h-7 text-amber-400" /> Smart Leadership Handover & Inter-Club Hub
          </h2>
        </div>

        {/* Tab switch */}
        <div className="flex items-center gap-1 bg-[#1E1035] p-1 rounded-xl border border-white/10 text-xs font-bold">
          <button
            onClick={() => setTab('handover')}
            className={`px-3 py-1.5 rounded-lg transition ${
              tab === 'handover' ? 'bg-amber-400 text-[#130822] shadow' : 'text-white/70 hover:text-white'
            }`}
          >
            Leadership Handover
          </button>
          <button
            onClick={() => setTab('collab')}
            className={`px-3 py-1.5 rounded-lg transition ${
              tab === 'collab' ? 'bg-teal-500 text-[#130822] shadow' : 'text-white/70 hover:text-white'
            }`}
          >
            Inter-Club Collab ({collaborations.length})
          </button>
        </div>
      </div>

      {/* TAB 1: LEADERSHIP HANDOVER */}
      {tab === 'handover' && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-amber-400/30 bg-gradient-to-br from-[#1E0D36] via-[#160B28] to-[#120722] p-6 sm:p-8 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold">
                <span>Academic Session: {handover.academicYear}</span>
                <span>•</span>
                <span className="text-emerald-400">Ratified Handover</span>
              </div>
              <h3 className="text-2xl font-black text-white mt-1">
                {handover.outgoingPresident} → {handover.incomingPresident}
              </h3>
              <p className="text-xs text-white/70 mt-1 max-w-xl">{handover.executiveSummary}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="p-3 rounded-2xl bg-black/40 border border-white/10 text-right">
                <span className="text-[10px] font-mono uppercase text-white/50 block">Treasury Surplus</span>
                <span className="text-xl font-black text-emerald-400 font-mono">
                  ₹{handover.financialSurplus.toLocaleString()}
                </span>
              </div>
              <button
                onClick={downloadHandoverText}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 text-[#130822] font-black text-xs shadow-xl transition active:scale-95"
              >
                <Download className="w-4 h-4" /> Download Official Dossier
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Key Achievements */}
            <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5 space-y-3">
              <h4 className="text-xs font-mono uppercase text-teal-400 font-bold">
                Major Tenure Achievements
              </h4>
              <div className="space-y-2 text-xs">
                {handover.achievements.map((ach, i) => (
                  <div key={i} className="p-3 rounded-xl bg-black/30 border border-white/5 text-white/80 flex items-start gap-2">
                    <span className="text-teal-400 font-bold">✓</span>
                    <span>{ach}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Vendors & Advice */}
            <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5 space-y-4">
              <div>
                <h4 className="text-xs font-mono uppercase text-amber-400 font-bold mb-2">
                  Key Vendor Directory
                </h4>
                <div className="space-y-1.5 text-xs">
                  {handover.activeVendorContacts.map((v, i) => (
                    <div key={i} className="p-2 rounded-lg bg-black/30 border border-white/5 text-white/80 font-mono">
                      {v}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase text-rose-400 font-bold mb-2">
                  Unresolved Items & Advice for Successor
                </h4>
                <div className="space-y-1.5 text-xs">
                  {handover.unresolvedIssues.map((issue, i) => (
                    <div key={i} className="p-2.5 rounded-lg bg-rose-950/30 border border-rose-500/20 text-rose-200">
                      • {issue}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INTER-CLUB COLLABORATION */}
      {tab === 'collab' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-white/50">
              Active Inter-Collegiate Partnerships ({collaborations.length})
            </span>
            <button
              onClick={() => setIsCollabModalOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-500 text-[#130822] text-xs font-black shadow transition active:scale-95"
            >
              <PlusCircle className="w-4 h-4" /> Propose Joint Event
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {collaborations.map((collab) => (
              <div key={collab.id} className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-teal-400" />
                    <span className="text-xs font-bold text-white">{collab.targetClub}</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                    {collab.status}
                  </span>
                </div>

                <h4 className="text-base font-black text-white">{collab.eventName}</h4>
                <div className="text-xs text-white/60">{collab.collegeName} • Date: {collab.proposedDate}</div>
                <p className="text-xs text-white/80 bg-[#24133F] p-3 rounded-xl border border-white/5">
                  "{collab.sharedObjectives}"
                </p>

                <div className="pt-2 text-[11px] text-teal-300 font-mono">
                  Shared Resources: {collab.sharedResources.join(', ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Collab Modal */}
      {isCollabModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-[#170C2A] border border-white/15 rounded-3xl p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white">Propose Inter-Club Collaboration</h3>
            <form onSubmit={handleCreateCollab} className="space-y-3">
              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Target Club Name</label>
                <input
                  value={targetClub}
                  onChange={(e) => setTargetClub(e.target.value)}
                  className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Partner College Name</label>
                <input
                  value={collegeName}
                  onChange={(e) => setCollegeName(e.target.value)}
                  className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Joint Event Name</label>
                <input
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Proposed Date</label>
                <input
                  type="date"
                  value={proposedDate}
                  onChange={(e) => setProposedDate(e.target.value)}
                  className="w-full bg-[#24133F] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Shared Objectives</label>
                <textarea
                  value={sharedObjectives}
                  onChange={(e) => setSharedObjectives(e.target.value)}
                  rows={2}
                  className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCollabModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-white transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-[#130822] text-xs font-black shadow transition"
                >
                  Dispatch Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
