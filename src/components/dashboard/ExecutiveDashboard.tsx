import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Users,
  DollarSign,
  TrendingUp,
  ShieldCheck,
  Layers,
  ArrowRight,
  RefreshCw,
  FileText,
  Activity,
  PlusCircle,
  ExternalLink,
  Crown,
} from 'lucide-react';
import { ClubEvent, ClubRole, ClubTask, StakeholderReview, TeamMember, VaultRecord } from '../../types';
import { geminiService } from '../../services/geminiService';

interface ExecutiveDashboardProps {
  events: ClubEvent[];
  tasks: ClubTask[];
  teamMembers: TeamMember[];
  reviews: StakeholderReview[];
  vaultRecords: VaultRecord[];
  currentUserRole: ClubRole;
  onNavigate: (module: string) => void;
  onSelectTask: (task: ClubTask) => void;
  onSelectEvent: (event: ClubEvent) => void;
  onOpenEventWizard: () => void;
}

export const ExecutiveDashboard: React.FC<ExecutiveDashboardProps> = ({
  events,
  tasks,
  teamMembers,
  reviews,
  vaultRecords,
  currentUserRole,
  onNavigate,
  onSelectTask,
  onSelectEvent,
  onOpenEventWizard,
}) => {
  const [briefing, setBriefing] = useState<string>(
    `Good afternoon, ${currentUserRole}! Three initiatives require operational attention, one event proposal awaits administrative sanction, and the creative team has uploaded the latest hexagonal tech emblem.`
  );
  const [isRefreshingBriefing, setIsRefreshingBriefing] = useState(false);

  // Time-based greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  // Metrics
  const totalEvents = events.length;
  const upcomingEvents = events.filter((e) => e.status === 'planning').length;
  const liveEvents = events.filter((e) => e.status === 'live').length;
  const completedEvents = events.filter((e) => e.status === 'completed').length;

  const pendingApprovals = reviews.filter((r) => r.overallStatus !== 'Fully Approved').length;
  const activeMembersCount = teamMembers.filter((m) => m.isOnline).length;
  const pendingTasks = tasks.filter((t) => t.status !== 'completed').length;
  const overdueTasks = tasks.filter(
    (t) => t.status !== 'completed' && new Date(t.dueDate) < new Date()
  ).length;

  const totalBudgetApproved = events.reduce((sum, e) => sum + e.budgetApproved, 0);
  const totalBudgetSpent = events.reduce((sum, e) => sum + (e.actualSpent || 24700), 0);

  // Refresh AI Briefing from backend
  const handleRefreshBriefing = async () => {
    setIsRefreshingBriefing(true);
    try {
      const res = await geminiService.getDailyBriefing({
        role: currentUserRole,
        pendingTasks,
        upcomingEvents,
        pendingApprovals,
      });
      setBriefing(res);
    } catch (err) {
      console.error(err);
      setBriefing(
        `${getGreeting()}, ${currentUserRole}! ${pendingTasks} initiatives are actively moving forward across Samarg Samutkarsh Club. ${pendingApprovals} proposals are queued in Stakeholder Gateway, and all audio/visual resources are checked in.`
      );
    } finally {
      setIsRefreshingBriefing(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 space-y-6 text-white pb-20">
      {/* Top Welcome & AI Daily Briefing Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#1E0D36] via-[#160B28] to-[#120722] p-6 sm:p-8 shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-teal-400 font-bold px-2.5 py-0.5 rounded-full bg-teal-950/80 border border-teal-500/30">
                Executive Briefing
              </span>
              <span className="text-xs text-amber-400 font-semibold flex items-center gap-1">
                <Crown className="w-3.5 h-3.5" /> {currentUserRole} Workspace
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {getGreeting()}, {currentUserRole}!
            </h2>

            {/* AI Generated Briefing Quote */}
            <div className="p-4 rounded-2xl bg-black/40 border border-teal-500/20 text-xs sm:text-sm text-teal-100 leading-relaxed font-sans shadow-inner">
              <span className="text-teal-400 font-bold mr-1">ClubDesk Intelligence:</span>
              "{briefing}"
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={handleRefreshBriefing}
              disabled={isRefreshingBriefing}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#24133F] hover:bg-[#2F1855] border border-white/10 text-xs font-bold text-teal-300 transition active:scale-95 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingBriefing ? 'animate-spin' : ''}`} />
              Update AI Briefing
            </button>
            <button
              onClick={onOpenEventWizard}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-300 hover:from-amber-300 text-[#130822] text-xs font-black shadow-lg transition active:scale-95"
            >
              <PlusCircle className="w-4 h-4" /> Plan 7-Stage Event
            </button>
          </div>
        </div>

        {/* Ambient subtle glow */}
        <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Events Card */}
        <div
          onClick={() => onNavigate('events')}
          className="cursor-pointer rounded-2xl border border-white/10 bg-[#1A0C2F] p-4 sm:p-5 hover:border-teal-400/50 transition group"
        >
          <div className="flex items-center justify-between text-xs text-white/60 mb-2">
            <span className="font-mono uppercase">Total Events</span>
            <Calendar className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white group-hover:text-teal-300 transition">
            {totalEvents}
          </div>
          <div className="mt-2 flex items-center gap-2 text-[11px] text-white/50">
            <span className="text-emerald-400 font-semibold">{upcomingEvents} upcoming</span>
            <span>•</span>
            <span>{completedEvents} archived</span>
          </div>
        </div>

        {/* Pending Approvals */}
        <div
          onClick={() => onNavigate('stakeholder')}
          className="cursor-pointer rounded-2xl border border-white/10 bg-[#1A0C2F] p-4 sm:p-5 hover:border-amber-400/50 transition group"
        >
          <div className="flex items-center justify-between text-xs text-white/60 mb-2">
            <span className="font-mono uppercase">Pending Approvals</span>
            <ShieldCheck className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-400">
            {pendingApprovals}
          </div>
          <div className="mt-2 text-[11px] text-white/50">
            Coordinator, Teacher & Faculty sign-offs
          </div>
        </div>

        {/* Tasks & Deliverables */}
        <div
          onClick={() => onNavigate('canvas')}
          className="cursor-pointer rounded-2xl border border-white/10 bg-[#1A0C2F] p-4 sm:p-5 hover:border-teal-400/50 transition group"
        >
          <div className="flex items-center justify-between text-xs text-white/60 mb-2">
            <span className="font-mono uppercase">Active Initiatives</span>
            <Layers className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white group-hover:text-teal-300 transition">
            {pendingTasks}
          </div>
          <div className="mt-2 flex items-center gap-2 text-[11px]">
            <span className="text-teal-400 font-semibold">Synced in 3D Canvas</span>
            {overdueTasks > 0 && (
              <span className="text-rose-400 font-bold">• {overdueTasks} urgent</span>
            )}
          </div>
        </div>

        {/* Budget Health */}
        <div
          onClick={() => onNavigate('budget')}
          className="cursor-pointer rounded-2xl border border-white/10 bg-[#1A0C2F] p-4 sm:p-5 hover:border-emerald-400/50 transition group"
        >
          <div className="flex items-center justify-between text-xs text-white/60 mb-2">
            <span className="font-mono uppercase">Budget Utilization</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">
            ₹{totalBudgetSpent.toLocaleString()}
          </div>
          <div className="mt-2 text-[11px] text-white/50">
            of ₹{totalBudgetApproved.toLocaleString()} approved cap
          </div>
        </div>
      </div>

      {/* Main Grid: Active Initiatives & Quick Launch Modules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Active Flagship Event & Tasks */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Event Banner */}
          {events[0] && (
            <div className="rounded-3xl border border-white/10 bg-[#18092B] p-6 shadow-xl">
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase text-teal-400 font-bold tracking-wider">
                    Current Flagship Operation
                  </span>
                  <h3 className="text-xl font-black text-white mt-0.5">{events[0].name}</h3>
                </div>
                <button
                  onClick={() => onSelectEvent(events[0])}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-teal-500/20 text-teal-300 hover:bg-teal-500 hover:text-[#130822] text-xs font-bold transition"
                >
                  Manage Event <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs mb-4">
                <div className="p-3 rounded-xl bg-black/30 border border-white/5">
                  <span className="text-[10px] font-mono text-white/50 block">Target Date</span>
                  <span className="font-bold text-white">{events[0].date}</span>
                </div>
                <div className="p-3 rounded-xl bg-black/30 border border-white/5">
                  <span className="text-[10px] font-mono text-white/50 block">Venue</span>
                  <span className="font-bold text-white truncate block">{events[0].venue}</span>
                </div>
                <div className="p-3 rounded-xl bg-black/30 border border-white/5">
                  <span className="text-[10px] font-mono text-white/50 block">Approved Budget</span>
                  <span className="font-bold text-amber-400 font-mono">₹{events[0].budgetApproved.toLocaleString()}</span>
                </div>
                <div className="p-3 rounded-xl bg-black/30 border border-white/5">
                  <span className="text-[10px] font-mono text-white/50 block">AI Readiness</span>
                  <span className="font-bold text-teal-400 font-mono">{events[0].aiReadinessScore}%</span>
                </div>
              </div>

              {/* High-priority tasks preview */}
              <div className="space-y-2.5">
                <span className="text-xs font-mono uppercase text-white/60 tracking-wider block">
                  Priority Deliverables
                </span>
                {tasks.slice(0, 4).map((task) => (
                  <div
                    key={task.id}
                    onClick={() => onSelectTask(task)}
                    className="cursor-pointer p-3 rounded-xl bg-[#20103B] hover:bg-[#28144A] border border-white/5 hover:border-teal-500/40 transition flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          task.priority === 'urgent'
                            ? 'bg-rose-400'
                            : task.priority === 'high'
                            ? 'bg-amber-400'
                            : 'bg-teal-400'
                        }`}
                      />
                      <div>
                        <div className="text-xs font-bold text-white">{task.title}</div>
                        <div className="text-[10px] text-white/50">
                          {task.assigneeRole} ({task.assigneeName}) • Due {task.dueDate}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold text-teal-300">{task.progress}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quick Ecosystem Hub Links */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'control_room', label: 'Live Control Room', icon: Activity, desc: 'Real-time operations' },
              { id: 'vault', label: 'Memory Vault', icon: FileText, desc: 'Past archives & audits' },
              { id: 'twin', label: 'Club Digital Twin', icon: TrendingUp, desc: 'Interactive graph' },
              { id: 'volunteers', label: 'Volunteer Passport', icon: Users, desc: 'QR check-ins & certs' },
            ].map((mod) => {
              const Icon = mod.icon;
              return (
                <button
                  key={mod.id}
                  onClick={() => onNavigate(mod.id)}
                  className="p-4 rounded-2xl border border-white/10 bg-[#1A0C2F] hover:bg-[#231140] hover:border-teal-400/40 text-left transition group"
                >
                  <Icon className="w-5 h-5 text-teal-400 group-hover:scale-110 transition mb-2" />
                  <div className="text-xs font-bold text-white">{mod.label}</div>
                  <div className="text-[10px] text-white/50 mt-0.5">{mod.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Live Team Presence & Recent Audits */}
        <div className="space-y-6">
          {/* Active Team Workload */}
          <div className="rounded-3xl border border-white/10 bg-[#18092B] p-5 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <Users className="w-4 h-4 text-teal-400" /> Active Team Presence
              </span>
              <span className="text-[10px] font-mono text-teal-400 font-bold px-2 py-0.5 rounded bg-teal-950 border border-teal-500/20">
                {activeMembersCount} Online
              </span>
            </div>

            <div className="space-y-3">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="relative">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-700 to-teal-500 text-white font-bold text-xs flex items-center justify-center">
                        {member.avatar}
                      </div>
                      {member.isOnline && (
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-teal-400 border-2 border-[#18092B]" />
                      )}
                    </div>
                    <div>
                      <div className="font-bold text-white">{member.name}</div>
                      <div className="text-[10px] text-amber-400">{member.role}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-white/50">
                    {member.skills[0]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Institutional Vault Spotlight */}
          <div className="rounded-3xl border border-white/10 bg-[#18092B] p-5 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                <FileText className="w-4 h-4" /> Club Knowledge Spotlight
              </span>
              <button
                onClick={() => onNavigate('vault')}
                className="text-[11px] text-teal-400 hover:underline"
              >
                View Vault
              </button>
            </div>

            <div className="space-y-2.5">
              {vaultRecords.slice(0, 2).map((item) => (
                <div key={item.id} className="p-3 rounded-xl bg-black/30 border border-white/5 text-xs">
                  <div className="font-bold text-white">{item.title}</div>
                  <div className="text-[10px] text-teal-300 font-mono mt-0.5">{item.academicYear}</div>
                  <p className="text-[11px] text-white/60 mt-1 line-clamp-2">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
