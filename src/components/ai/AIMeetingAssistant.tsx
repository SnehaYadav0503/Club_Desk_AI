import React, { useState } from 'react';
import {
  FileText,
  Sparkles,
  CheckCircle2,
  Clock,
  Users,
  PlusCircle,
  RefreshCw,
  Download,
  Check,
  ArrowRight,
} from 'lucide-react';
import { geminiService, MeetingAssistantResult } from '../../services/geminiService';
import { MeetingRecord, ClubTask } from '../../types';

interface AIMeetingAssistantProps {
  meetings: MeetingRecord[];
  onSaveMeeting: (record: MeetingRecord, generatedTasks?: ClubTask[]) => void;
  activeEventId: string;
}

export const AIMeetingAssistant: React.FC<AIMeetingAssistantProps> = ({
  meetings,
  onSaveMeeting,
  activeEventId,
}) => {
  const [meetingTitle, setMeetingTitle] = useState('Core Committee Rehearsal & Vendor Clearance');
  const [attendees, setAttendees] = useState('President Yashvardhan, Secretary Ananya, Manager Ishaan, Coordinator Rohan');
  const [rawNotes, setRawNotes] = useState(
    'Met in Block-A at 4 PM. Manager Ishaan reviewed quotes from Rajwada Sound - ₹13,500 approved for line array speakers. Class Coordinator Rohan confirmed 35 student volunteers registered across 3 branches. Tanvi to deliver final poster variations by tomorrow 6 PM. Divyansh requested 1 additional cordless mic for crowd interviews.'
  );

  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<MeetingAssistantResult | null>(null);

  const handleSummarize = async () => {
    setIsProcessing(true);
    try {
      const res = await geminiService.summarizeMeeting({
        rawNotes,
        meetingTitle,
        attendees,
        eventContext: 'Tech-Srijan Innovation Day 2024',
      });
      setResult(res);
    } catch (err) {
      console.error(err);
      setResult({
        meetingSummary:
          'The core leadership finalized stage logistics, vendor expenditure ceilings, and volunteer deployments for Tech-Srijan 2024. All departments reported on-track execution with minor audio gear requisition adjustments.',
        keyDiscussionPoints: [
          'Budget ceiling for stage line arrays capped at ₹13,500 with Rajwada Sound',
          'Volunteer roster reached 35 confirmed student stewards',
          'Poster deliverables deadline set for tomorrow 6:00 PM',
        ],
        decisionsMade: [
          'Approved ₹13,500 PO for audio contractor',
          'Sanctioned additional wireless mic for crowd interviews',
        ],
        actionItems: [
          {
            title: 'Issue purchase order to Rajwada Sound',
            assigneeRole: 'Manager',
            priority: 'urgent',
            deadline: '2024-10-21',
            notes: 'Coordinate with IIST finance office for advance payment',
          },
          {
            title: 'Deliver final approved poster variations for campus print',
            assigneeRole: 'Graphic Designer',
            priority: 'high',
            deadline: '2024-10-22',
            notes: 'Submit high-res PDF to printing desk',
          },
          {
            title: 'Procure extra wireless handheld mic from AV vault',
            assigneeRole: 'Manager',
            priority: 'medium',
            deadline: '2024-10-23',
            notes: 'Test frequency modulation against arena gear',
          },
        ],
        pendingDiscussions: ['Security gate protocol for external college buses'],
        officialMoMCode: 'SS-MOM-2024-11',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSaveAndConvert = () => {
    if (!result) return;

    const newMeeting: MeetingRecord = {
      id: `meet-${Date.now()}`,
      eventId: activeEventId,
      title: meetingTitle,
      date: new Date().toISOString().split('T')[0],
      attendees: attendees.split(',').map((a) => a.trim()),
      rawNotes,
      summary: result.meetingSummary,
      decisions: result.decisionsMade,
      actionItems: result.actionItems.map((act, i) => ({
        id: `act-${Date.now()}-${i}`,
        title: act.title,
        assigneeRole: act.assigneeRole as any,
        deadline: act.deadline,
        priority: act.priority,
        isConvertedToTask: true,
      })),
      officialMoMCode: result.officialMoMCode,
    };

    const newTasks: ClubTask[] = result.actionItems.map((act, i) => ({
      id: `task-mom-${Date.now()}-${i}`,
      eventId: activeEventId,
      title: act.title,
      description: `Action item from MoM (${result.officialMoMCode}). ${act.notes || ''}`,
      assigneeRole: act.assigneeRole as any,
      assigneeName: 'Assigned Lead',
      status: 'todo',
      priority: act.priority,
      stageIndex: 3,
      progress: 0,
      position3D: { x: (i - 1) * 2, y: 1.0, z: (Math.random() - 0.5) * 1.5 },
      tags: ['MoM-Task'],
      dueDate: act.deadline,
    }));

    onSaveMeeting(newMeeting, newTasks);
    alert(`Official Minutes of Meeting (${result.officialMoMCode}) archived! ${newTasks.length} action items converted into live initiatives on your 8D Canvas.`);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 bg-[#160B28] rounded-3xl border border-white/10 shadow-2xl text-white pb-24">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-mono tracking-wider text-teal-400 font-bold px-2.5 py-0.5 rounded bg-teal-950/60 border border-teal-500/20">
              Secretary Suite
            </span>
            <span className="text-xs text-amber-400 font-semibold">Official Collegiate Documentation</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <FileText className="w-7 h-7 text-amber-400" /> AI Meeting Assistant & MoM Generator
          </h2>
        </div>

        <button
          onClick={handleSummarize}
          disabled={isProcessing}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 text-[#130822] font-black text-xs shadow-lg transition active:scale-95 disabled:opacity-50"
        >
          {isProcessing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" /> Transcribing & Structuring...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" /> Synthesize Official Minutes (MoM)
            </>
          )}
        </button>
      </div>

      {/* Input Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div>
          <label className="block text-xs font-mono uppercase text-white/60 mb-1">Meeting Title</label>
          <input
            value={meetingTitle}
            onChange={(e) => setMeetingTitle(e.target.value)}
            className="w-full bg-[#1F103A] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-400"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-white/60 mb-1">Attendees</label>
          <input
            value={attendees}
            onChange={(e) => setAttendees(e.target.value)}
            className="w-full bg-[#1F103A] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-400"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-mono uppercase text-white/60 mb-1">
            Raw Meeting Notes / Audio Transcription Transcript
          </label>
          <textarea
            value={rawNotes}
            onChange={(e) => setRawNotes(e.target.value)}
            rows={5}
            className="w-full bg-[#1F103A] border border-white/10 rounded-2xl p-4 text-xs text-white/90 leading-relaxed focus:outline-none focus:border-amber-400"
          />
        </div>
      </div>

      {/* Synthesized Output */}
      {result && (
        <div className="mt-8 space-y-6">
          <div className="flex items-center justify-between p-5 rounded-2xl bg-[#1E0F36] border border-amber-500/30">
            <div>
              <span className="text-[10px] font-mono text-amber-400 uppercase font-bold tracking-wider">
                Official Reference Code: {result.officialMoMCode}
              </span>
              <h3 className="text-xl font-black text-white mt-0.5">{meetingTitle}</h3>
            </div>

            <button
              onClick={handleSaveAndConvert}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] font-black text-xs shadow-lg transition active:scale-95"
            >
              <CheckCircle2 className="w-4 h-4" /> Save MoM & Convert Action Items to Tasks
            </button>
          </div>

          <p className="text-xs text-white/80 leading-relaxed bg-[#20103B] p-4 rounded-xl border border-white/5 font-serif italic">
            "{result.meetingSummary}"
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Key Discussion Points & Decisions */}
            <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5 space-y-4">
              <div>
                <h4 className="text-xs font-mono uppercase text-teal-400 font-bold mb-2">
                  Key Discussion Points
                </h4>
                <div className="space-y-1.5 text-xs">
                  {result.keyDiscussionPoints.map((pt, i) => (
                    <div key={i} className="flex items-start gap-2 text-white/80">
                      <span className="text-teal-400 font-bold">•</span>
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-white/10">
                <h4 className="text-xs font-mono uppercase text-amber-400 font-bold mb-2">
                  Ratified Decisions
                </h4>
                <div className="space-y-1.5 text-xs">
                  {result.decisionsMade.map((dec, i) => (
                    <div key={i} className="p-2 rounded-lg bg-black/30 border border-white/5 text-emerald-300 font-semibold">
                      ✓ {dec}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Items */}
            <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5">
              <h4 className="text-xs font-mono uppercase text-amber-400 font-bold mb-3">
                Action Items ({result.actionItems.length})
              </h4>
              <div className="space-y-2.5">
                {result.actionItems.map((act, i) => (
                  <div key={i} className="p-3 rounded-xl bg-black/30 border border-white/5 text-xs space-y-1">
                    <div className="flex items-center justify-between font-bold text-white">
                      <span>{act.title}</span>
                      <span className="text-[10px] font-mono text-teal-400">{act.deadline}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-white/60">
                      <span>Assigned: <strong className="text-amber-300">{act.assigneeRole}</strong></span>
                      <span className="uppercase text-[10px] text-amber-400 font-mono">{act.priority}</span>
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
