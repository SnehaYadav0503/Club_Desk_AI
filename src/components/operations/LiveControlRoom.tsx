import React, { useState } from 'react';
import {
  Activity,
  Radio,
  Send,
  AlertTriangle,
  Camera,
  CheckCircle2,
  Clock,
  Users,
  Volume2,
  Sparkles,
  ShieldAlert,
  PlusCircle,
} from 'lucide-react';
import {
  ClubEvent,
  ClubRole,
  ClubTask,
  LiveAnnouncement,
  LiveIncident,
  Volunteer,
} from '../../types';

interface LiveControlRoomProps {
  activeEvent: ClubEvent;
  tasks: ClubTask[];
  volunteers: Volunteer[];
  announcements: LiveAnnouncement[];
  incidents: LiveIncident[];
  onAddAnnouncement: (announcement: LiveAnnouncement) => void;
  onAddIncident: (incident: LiveIncident) => void;
  onResolveIncident: (incidentId: string) => void;
  currentUserRole: ClubRole;
}

export const LiveControlRoom: React.FC<LiveControlRoomProps> = ({
  activeEvent,
  tasks,
  volunteers,
  announcements,
  incidents,
  onAddAnnouncement,
  onAddIncident,
  onResolveIncident,
  currentUserRole,
}) => {
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [broadcastPriority, setBroadcastPriority] = useState<'normal' | 'urgent'>('normal');

  const [incidentTitle, setIncidentTitle] = useState('');
  const [incidentSeverity, setIncidentSeverity] = useState<'low' | 'medium' | 'high'>('medium');

  const liveTasks = tasks.filter((t) => t.stageIndex >= 4);
  const completedLiveTasks = liveTasks.filter((t) => t.status === 'completed').length;
  const liveProgress = liveTasks.length > 0 ? Math.round((completedLiveTasks / liveTasks.length) * 100) : 80;

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastMessage.trim()) return;

    const newAnnounce: LiveAnnouncement = {
      id: `anc-${Date.now()}`,
      eventId: activeEvent.id,
      title: broadcastTitle || 'Live Stage Broadcast',
      message: broadcastMessage.trim(),
      authorRole: currentUserRole,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      priority: broadcastPriority,
    };

    onAddAnnouncement(newAnnounce);
    setBroadcastTitle('');
    setBroadcastMessage('');
  };

  const handleReportIncident = (e: React.FormEvent) => {
    e.preventDefault();
    if (!incidentTitle.trim()) return;

    const newInc: LiveIncident = {
      id: `inc-${Date.now()}`,
      eventId: activeEvent.id,
      title: incidentTitle.trim(),
      severity: incidentSeverity,
      status: 'open',
      assignedTo: 'Stage Crew Lead',
      reportedTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    onAddIncident(newInc);
    setIncidentTitle('');
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 bg-[#160B28] rounded-3xl border border-white/10 shadow-2xl text-white pb-24 space-y-6">
      {/* Top Live Event Status Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-rose-950/80 text-rose-400 border border-rose-500/30">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" /> LIVE OPERATIONS
            </span>
            <span className="text-xs text-teal-400 font-semibold">{activeEvent.venue}</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <Activity className="w-7 h-7 text-rose-500" /> Live Event Control Room
          </h2>
        </div>

        {/* Live Stage Overall Progress */}
        <div className="flex items-center gap-4 bg-[#1E0F36] p-3 rounded-2xl border border-white/10">
          <div>
            <div className="text-[10px] font-mono uppercase text-white/50">Stage Operations Progress</div>
            <div className="text-xl font-black text-teal-400 font-mono">{liveProgress}% Finished</div>
          </div>
          <div className="w-24 h-2 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full bg-teal-400 rounded-full" style={{ width: `${liveProgress}%` }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Live Broadcasts & Announcements */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5 space-y-4">
            <h3 className="text-sm font-bold text-teal-400 flex items-center gap-2">
              <Radio className="w-4 h-4 text-rose-400" /> Send Live Team Broadcast
            </h3>
            <form onSubmit={handleSendBroadcast} className="space-y-3">
              <input
                type="text"
                value={broadcastTitle}
                onChange={(e) => setBroadcastTitle(e.target.value)}
                placeholder="Announcement Title..."
                className="w-full bg-[#24133F] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-400"
              />
              <textarea
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e.target.value)}
                rows={3}
                placeholder="Type urgent briefing for stage volunteers and leads..."
                className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-teal-400"
              />
              <div className="flex items-center justify-between">
                <select
                  value={broadcastPriority}
                  onChange={(e) => setBroadcastPriority(e.target.value as any)}
                  className="bg-[#24133F] border border-white/10 rounded-lg px-2 py-1 text-xs text-white focus:outline-none"
                >
                  <option value="normal">Normal Broadcast</option>
                  <option value="urgent">Urgent Stage Alert</option>
                </select>

                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] text-xs font-black shadow transition active:scale-95 flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" /> Broadcast Now
                </button>
              </div>
            </form>
          </div>

          {/* Broadcasts Feed */}
          <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5 space-y-3">
            <span className="text-xs font-mono uppercase text-white/50 tracking-wider block">
              Active Broadcast Stream ({announcements.length})
            </span>
            <div className="space-y-2.5 max-h-[300px] overflow-y-auto">
              {announcements.map((anc) => (
                <div
                  key={anc.id}
                  className={`p-3 rounded-xl border text-xs space-y-1 ${
                    anc.priority === 'urgent'
                      ? 'bg-rose-950/40 border-rose-500/40'
                      : 'bg-[#24133F] border-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white flex items-center gap-1">
                      {anc.priority === 'urgent' && <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />}
                      {anc.title}
                    </span>
                    <span className="text-[10px] text-white/40">{anc.timestamp}</span>
                  </div>
                  <p className="text-white/80 leading-relaxed text-[11px]">{anc.message}</p>
                  <div className="text-[10px] text-teal-400 font-mono">By {anc.authorRole}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center Column: Live Execution Tasks & Volunteers on Duty */}
        <div className="space-y-6">
          {/* Live Tasks Status */}
          <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5 space-y-3">
            <span className="text-xs font-mono uppercase text-teal-400 tracking-wider font-bold block">
              Live Stage Deliverables ({liveTasks.length})
            </span>
            <div className="space-y-2">
              {liveTasks.map((task) => (
                <div key={task.id} className="p-3 rounded-xl bg-[#24133F] border border-white/5 text-xs flex items-center justify-between">
                  <div>
                    <div className="font-bold text-white">{task.title}</div>
                    <div className="text-[10px] text-white/50">{task.assigneeRole} ({task.assigneeName})</div>
                  </div>
                  <span className="font-mono text-teal-300 font-bold">{task.progress}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Volunteers Checked In */}
          <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-amber-400 tracking-wider font-bold">
                Student Volunteers On Duty
              </span>
              <span className="text-xs font-mono text-teal-400 font-bold">{volunteers.length} Active</span>
            </div>
            <div className="space-y-2">
              {volunteers.map((vol) => (
                <div key={vol.id} className="p-2.5 rounded-xl bg-black/30 border border-white/5 text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center font-bold text-[10px]">
                      {vol.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-white">{vol.name}</div>
                      <div className="text-[10px] text-white/50">{vol.department}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">✓ Verified</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Incident & Issue Tracker */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5 space-y-4">
            <h3 className="text-sm font-bold text-rose-400 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" /> Report Operational Issue
            </h3>
            <form onSubmit={handleReportIncident} className="space-y-3">
              <input
                type="text"
                value={incidentTitle}
                onChange={(e) => setIncidentTitle(e.target.value)}
                placeholder="E.g. Audio feedback in auditorium left wing..."
                className="w-full bg-[#24133F] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-400"
              />
              <div className="flex items-center justify-between">
                <select
                  value={incidentSeverity}
                  onChange={(e) => setIncidentSeverity(e.target.value as any)}
                  className="bg-[#24133F] border border-white/10 rounded-lg px-2 py-1 text-xs text-white focus:outline-none"
                >
                  <option value="low">Low Severity</option>
                  <option value="medium">Medium Severity</option>
                  <option value="high">High Emergency</option>
                </select>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black shadow transition active:scale-95"
                >
                  Log Incident
                </button>
              </div>
            </form>
          </div>

          {/* Active Incidents List */}
          <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5 space-y-3">
            <span className="text-xs font-mono uppercase text-white/50 tracking-wider block">
              Active Issues ({incidents.filter((i) => i.status !== 'resolved').length})
            </span>
            <div className="space-y-2">
              {incidents.map((inc) => (
                <div key={inc.id} className="p-3 rounded-xl bg-[#24133F] border border-white/5 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{inc.title}</span>
                    <span
                      className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded ${
                        inc.status === 'resolved'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
                          : 'bg-rose-950 text-rose-400 border border-rose-500/30'
                      }`}
                    >
                      {inc.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-white/50">
                    <span>Assigned: {inc.assignedTo}</span>
                    <span>{inc.reportedTime}</span>
                  </div>
                  {inc.status !== 'resolved' && (
                    <button
                      onClick={() => onResolveIncident(inc.id)}
                      className="mt-1 w-full py-1 rounded bg-teal-500/20 text-teal-300 hover:bg-teal-500 hover:text-[#130822] text-[10px] font-bold transition"
                    >
                      Mark as Resolved
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
