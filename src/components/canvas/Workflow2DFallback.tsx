import React, { useState } from 'react';
import {
  Camera,
  Feather,
  Palette,
  Briefcase,
  Crown,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  ChevronRight,
  Filter,
  List,
  Columns3,
  Calendar as CalendarIcon,
  Layers,
  Search,
} from 'lucide-react';
import { ClubTask, ClubRole } from '../../types';
import { STAGES } from '../../data/initialData';

interface Workflow2DFallbackProps {
  tasks: ClubTask[];
  onSelectTask: (task: ClubTask) => void;
  onNudgeTask: (taskId: string) => void;
  selectedRoleFilter: ClubRole | 'All';
  currentUserRole: ClubRole;
}

export const Workflow2DFallback: React.FC<Workflow2DFallbackProps> = ({
  tasks,
  onSelectTask,
  onNudgeTask,
  selectedRoleFilter,
  currentUserRole,
}) => {
  const [subView, setSubView] = useState<'stage' | 'kanban' | 'list' | 'calendar'>('stage');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTasks = tasks.filter((t) => {
    const matchesRole = selectedRoleFilter === 'All' || t.assigneeRole === selectedRoleFilter;
    const matchesSearch =
      searchQuery === '' ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.assigneeName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRole && matchesSearch;
  });

  const getRoleIcon = (role: ClubRole, isShootReady?: boolean, needsDraftReview?: boolean) => {
    switch (role) {
      case 'Photographer':
        return (
          <div className="relative flex items-center justify-center">
            <Camera className={`w-4 h-4 ${isShootReady ? 'text-teal-400 animate-bounce' : 'text-teal-300'}`} />
          </div>
        );
      case 'Writer':
        return (
          <div className="relative flex items-center justify-center">
            <Feather className={`w-4 h-4 ${needsDraftReview ? 'text-amber-400 animate-pulse' : 'text-amber-300'}`} />
          </div>
        );
      case 'Graphic Designer':
        return <Palette className="w-4 h-4 text-purple-400" />;
      case 'Manager':
        return <Briefcase className="w-4 h-4 text-sky-400" />;
      case 'President':
        return <Crown className="w-4 h-4 text-yellow-400" />;
      default:
        return <CheckCircle2 className="w-4 h-4 text-teal-300" />;
    }
  };

  const isLeadRole =
    currentUserRole === 'President' ||
    currentUserRole === 'Secretary' ||
    currentUserRole === 'Class Coordinator' ||
    currentUserRole === 'Manager';

  return (
    <div className="w-full h-full overflow-y-auto p-4 sm:p-6 bg-[#130822] text-white pb-28">
      {/* Top Header & Sub-View Switcher Bar */}
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-mono tracking-wider text-teal-400 font-bold px-2.5 py-0.5 rounded bg-teal-950/60 border border-teal-500/20">
              Multiview Workflow
            </span>
            <span className="text-xs text-white/60">Fully synchronized with 8D Spatial Canvas</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1">Operational Task Engine</h2>
        </div>

        {/* View Switchers: 7 Stages | Kanban | List | Calendar */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter tasks..."
              className="bg-[#1A0C2F] border border-white/10 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white focus:outline-none focus:border-teal-400 w-40 sm:w-52"
            />
          </div>

          <div className="flex items-center gap-1 bg-[#1E1035] p-1 rounded-xl border border-white/10 text-xs font-bold">
            <button
              onClick={() => setSubView('stage')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition ${
                subView === 'stage' ? 'bg-teal-500 text-[#130822] shadow' : 'text-white/70 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" /> 7 Stages
            </button>
            <button
              onClick={() => setSubView('kanban')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition ${
                subView === 'kanban' ? 'bg-teal-500 text-[#130822] shadow' : 'text-white/70 hover:text-white'
              }`}
            >
              <Columns3 className="w-3.5 h-3.5" /> Kanban
            </button>
            <button
              onClick={() => setSubView('list')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition ${
                subView === 'list' ? 'bg-teal-500 text-[#130822] shadow' : 'text-white/70 hover:text-white'
              }`}
            >
              <List className="w-3.5 h-3.5" /> List
            </button>
            <button
              onClick={() => setSubView('calendar')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition ${
                subView === 'calendar' ? 'bg-teal-500 text-[#130822] shadow' : 'text-white/70 hover:text-white'
              }`}
            >
              <CalendarIcon className="w-3.5 h-3.5" /> Calendar
            </button>
          </div>
        </div>
      </div>

      {/* Main Workspace Display */}
      <div className="max-w-7xl mx-auto mt-6">
        {/* VIEW 1: 7 STAGES SWIMLANES */}
        {subView === 'stage' && (
          <div className="space-y-6">
            {STAGES.map((stageName, stageIdx) => {
              const stageTasks = filteredTasks.filter((t) => t.stageIndex === stageIdx);
              return (
                <div
                  key={stageIdx}
                  className="rounded-2xl border border-white/10 bg-[#1B0D30]/90 p-5 shadow-lg backdrop-blur"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center text-xs font-mono font-bold">
                        {stageIdx + 1}
                      </div>
                      <h3 className="text-base font-bold text-white tracking-wide">{stageName}</h3>
                    </div>
                    <span className="text-xs font-mono text-white/50">{stageTasks.length} initiatives</span>
                  </div>

                  {stageTasks.length === 0 ? (
                    <div className="text-xs text-white/40 italic py-4 text-center">
                      No initiatives assigned for this stage yet.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {stageTasks.map((task) => (
                        <div
                          key={task.id}
                          onClick={() => onSelectTask(task)}
                          className={`group cursor-pointer rounded-xl border p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${
                            task.status === 'completed'
                              ? 'bg-white/5 border-emerald-500/30 opacity-75'
                              : 'bg-[#24133F] border-white/10 hover:border-teal-400/50'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-black/40 border border-white/10 text-xs">
                              {getRoleIcon(task.assigneeRole, task.isShootReady, task.needsDraftReview)}
                              <span className="font-semibold text-white/90">{task.assigneeRole}</span>
                            </div>
                            <span
                              className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                                task.priority === 'urgent'
                                  ? 'bg-rose-900/60 text-rose-300 border border-rose-500/30'
                                  : task.priority === 'high'
                                  ? 'bg-amber-900/60 text-amber-300 border border-amber-500/30'
                                  : 'bg-teal-900/60 text-teal-300 border border-teal-500/30'
                              }`}
                            >
                              {task.priority}
                            </span>
                          </div>

                          <h4 className="text-sm font-bold text-white group-hover:text-teal-300 transition line-clamp-1">
                            {task.title}
                          </h4>
                          <p className="text-xs text-white/60 mt-1 line-clamp-2">{task.description}</p>

                          {/* Progress bar */}
                          <div className="mt-3">
                            <div className="flex items-center justify-between text-[11px] text-white/60 mb-1">
                              <span>Progress</span>
                              <span className="font-mono text-teal-400 font-bold">{task.progress}%</span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-teal-400 to-amber-400 rounded-full"
                                style={{ width: `${task.progress}%` }}
                              />
                            </div>
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs">
                            <span className="text-white/50 text-[11px]">Due {task.dueDate}</span>
                            {isLeadRole && task.status !== 'completed' && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onNudgeTask(task.id);
                                }}
                                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/40 hover:bg-teal-500 hover:text-[#130822] text-[11px] font-bold transition"
                                title="Nudge task progress forward"
                              >
                                <Sparkles className="w-3 h-3" /> Nudge +25%
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* VIEW 2: KANBAN BOARD */}
        {subView === 'kanban' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {(['todo', 'in-progress', 'review', 'completed'] as const).map((status) => {
              const statusTasks = filteredTasks.filter((t) => t.status === status);
              const statusLabels = {
                todo: 'To Do',
                'in-progress': 'In Progress',
                review: 'Under Review',
                completed: 'Completed',
              };
              return (
                <div key={status} className="rounded-2xl border border-white/10 bg-[#1B0D30]/90 p-4">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                    <h3 className="text-sm font-bold text-white capitalize">{statusLabels[status]}</h3>
                    <span className="text-xs font-mono text-white/50">{statusTasks.length}</span>
                  </div>
                  <div className="space-y-3">
                    {statusTasks.map((task) => (
                      <div
                        key={task.id}
                        onClick={() => onSelectTask(task)}
                        className="cursor-pointer rounded-xl border border-white/10 bg-[#24133F] p-3.5 hover:border-teal-400/50 transition hover:-translate-y-0.5"
                      >
                        <div className="flex items-center justify-between text-[11px] mb-1.5">
                          <span className="text-teal-400 font-bold">{task.assigneeRole}</span>
                          <span className="text-white/40">Stage {task.stageIndex + 1}</span>
                        </div>
                        <h4 className="text-xs font-bold text-white line-clamp-2">{task.title}</h4>
                        <div className="mt-2.5 flex items-center justify-between text-[10px] text-white/50 pt-2 border-t border-white/10">
                          <span>{task.assigneeName}</span>
                          <span className="font-mono text-amber-400">{task.progress}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* VIEW 3: LINEAR-INSPIRED DENSE LIST VIEW */}
        {subView === 'list' && (
          <div className="rounded-2xl border border-white/10 bg-[#1B0D30] overflow-hidden">
            <div className="grid grid-cols-12 gap-3 px-4 py-3 border-b border-white/10 text-[11px] font-mono uppercase text-white/50 font-bold bg-[#140826]">
              <div className="col-span-5">Initiative Title</div>
              <div className="col-span-2">Assignee & Role</div>
              <div className="col-span-2">Stage & Status</div>
              <div className="col-span-1">Priority</div>
              <div className="col-span-1">Due Date</div>
              <div className="col-span-1 text-right">Progress</div>
            </div>

            <div className="divide-y divide-white/5 text-xs">
              {filteredTasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => onSelectTask(task)}
                  className="grid grid-cols-12 gap-3 px-4 py-3.5 items-center hover:bg-white/5 cursor-pointer transition"
                >
                  <div className="col-span-5 flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        task.status === 'completed'
                          ? 'bg-emerald-400'
                          : task.status === 'in-progress'
                          ? 'bg-teal-400'
                          : 'bg-amber-400'
                      }`}
                    />
                    <span className="font-bold text-white truncate">{task.title}</span>
                  </div>

                  <div className="col-span-2 text-white/70 truncate">
                    <span className="text-amber-400 font-semibold">{task.assigneeRole}: </span>
                    <span>{task.assigneeName}</span>
                  </div>

                  <div className="col-span-2 flex items-center gap-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 text-teal-300">
                      Stage {task.stageIndex + 1}
                    </span>
                    <span className="capitalize text-white/60 text-[11px]">{task.status}</span>
                  </div>

                  <div className="col-span-1">
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                        task.priority === 'urgent'
                          ? 'text-rose-400'
                          : task.priority === 'high'
                          ? 'text-amber-400'
                          : 'text-teal-400'
                      }`}
                    >
                      {task.priority}
                    </span>
                  </div>

                  <div className="col-span-1 text-[11px] text-white/60 font-mono">{task.dueDate}</div>

                  <div className="col-span-1 text-right font-mono font-bold text-teal-300">
                    {task.progress}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 4: CALENDAR SPREAD */}
        {subView === 'calendar' && (
          <div className="rounded-2xl border border-white/10 bg-[#1B0D30] p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-teal-400" /> October - November 2024 Schedule
              </h3>
              <span className="text-xs text-white/50">{filteredTasks.length} milestones mapped</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTasks
                .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
                .map((task) => (
                  <div
                    key={task.id}
                    onClick={() => onSelectTask(task)}
                    className="p-4 rounded-xl bg-[#23123E] border border-white/10 hover:border-teal-400 transition cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-mono text-amber-400 font-bold flex items-center gap-1">
                          <CalendarIcon className="w-3.5 h-3.5" /> {task.dueDate}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 text-teal-300">
                          Stage {task.stageIndex + 1}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white line-clamp-2">{task.title}</h4>
                      <p className="text-xs text-white/60 mt-1 line-clamp-2">{task.description}</p>
                    </div>

                    <div className="mt-4 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs text-white/70">
                      <span>{task.assigneeName}</span>
                      <span className="font-mono text-teal-400 font-bold">{task.progress}%</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
