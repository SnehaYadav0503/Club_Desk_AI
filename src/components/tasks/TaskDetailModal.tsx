import React, { useState } from 'react';
import {
  X,
  Sparkles,
  CheckCircle2,
  Clock,
  User,
  Tag,
  ArrowRight,
  Move,
  Flame,
  Calendar,
  AlertCircle,
  Camera,
  Feather,
} from 'lucide-react';
import { ClubTask, ClubRole, TaskPriority, TaskStatus } from '../../types';
import { STAGES } from '../../data/initialData';

interface TaskDetailModalProps {
  task: ClubTask | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateTask: (updated: ClubTask) => void;
  onNudgeTask: (taskId: string) => void;
  currentUserRole: ClubRole;
}

export const TaskDetailModal: React.FC<TaskDetailModalProps> = ({
  task,
  isOpen,
  onClose,
  onUpdateTask,
  onNudgeTask,
  currentUserRole,
}) => {
  if (!isOpen || !task) return null;

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [status, setStatus] = useState<TaskStatus>(task.status);
  const [priority, setPriority] = useState<TaskPriority>(task.priority);
  const [progress, setProgress] = useState(task.progress);
  const [assigneeRole, setAssigneeRole] = useState<ClubRole>(task.assigneeRole);
  const [assigneeName, setAssigneeName] = useState(task.assigneeName);

  const handleSave = () => {
    const updated: ClubTask = {
      ...task,
      title,
      description,
      status,
      priority,
      progress,
      assigneeRole,
      assigneeName,
    };
    onUpdateTask(updated);
    onClose();
  };

  const handleNudgeLocal = () => {
    const nextProgress = Math.min(100, progress + 25);
    setProgress(nextProgress);
    const nextStatus = nextProgress === 100 ? 'completed' : 'in-progress';
    setStatus(nextStatus);
    onNudgeTask(task.id);
  };

  const isLead =
    currentUserRole === 'President' ||
    currentUserRole === 'Secretary' ||
    currentUserRole === 'Class Coordinator' ||
    currentUserRole === 'Manager';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#170C2A] border border-white/15 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-white">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#1E0F36]">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-teal-400 px-2.5 py-0.5 rounded bg-teal-950 border border-teal-500/20">
              Stage {task.stageIndex + 1}: {STAGES[task.stageIndex]?.split('. ')[1]}
            </span>
            <span className="text-xs text-white/40 font-mono">ID: {task.id}</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div>
            <label className="block text-xs font-mono uppercase text-white/60 mb-1">Initiative Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#20103B] border border-white/10 rounded-xl p-3 text-sm text-white font-bold focus:outline-none focus:border-teal-400"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-white/60 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full bg-[#20103B] border border-white/10 rounded-xl p-3 text-xs text-white/90 focus:outline-none focus:border-teal-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono uppercase text-white/60 mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full bg-[#20103B] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none"
              >
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="review">Under Review</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-white/60 mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as any)}
                className="w-full bg-[#20103B] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>

          {/* Progress Slider */}
          <div>
            <div className="flex items-center justify-between text-xs font-mono mb-1">
              <span className="text-white/60">Execution Progress</span>
              <span className="text-teal-400 font-bold">{progress}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="w-full accent-teal-400 cursor-pointer"
            />
          </div>

          {/* 3D Holographic Spatial Coordinates */}
          <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between text-xs font-mono">
            <span className="text-white/60 flex items-center gap-1.5">
              <Move className="w-3.5 h-3.5 text-amber-400" /> 8D Canvas Position:
            </span>
            <span className="text-teal-300">
              X: {task.position3D.x.toFixed(1)} | Y: {task.position3D.y.toFixed(1)} | Z: {task.position3D.z.toFixed(1)}
            </span>
          </div>

          {/* Role specific callouts */}
          {task.assigneeRole === 'Photographer' && (
            <div className="p-3 rounded-xl bg-teal-950/40 border border-teal-500/30 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-teal-400 animate-bounce" />
                <span className="font-semibold text-white">Photographer Shoot Checklist</span>
              </div>
              <span className="text-[11px] font-mono text-teal-300 font-bold">
                {task.isShootReady ? 'READY TO SHOOT' : 'PLANNING'}
              </span>
            </div>
          )}

          {task.assigneeRole === 'Writer' && (
            <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/30 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Feather className="w-4 h-4 text-amber-400 animate-pulse" />
                <span className="font-semibold text-white">Writer Editorial Draft</span>
              </div>
              <span className="text-[11px] font-mono text-amber-300 font-bold">
                {task.needsDraftReview ? 'NEEDS REVIEW' : 'APPROVED'}
              </span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-[#1E0F36] flex items-center justify-between">
          {isLead && status !== 'completed' ? (
            <button
              onClick={handleNudgeLocal}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-500/20 text-teal-300 border border-teal-500/40 hover:bg-teal-500 hover:text-[#130822] text-xs font-bold transition"
            >
              <Sparkles className="w-3.5 h-3.5" /> Nudge +25% in 3D
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-white transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-400 hover:from-teal-400 text-[#130822] text-xs font-black shadow transition active:scale-95"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
