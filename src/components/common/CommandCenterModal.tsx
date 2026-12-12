import React, { useState, useEffect } from 'react';
import {
  Search,
  Calendar,
  Layers,
  Sparkles,
  Bot,
  FileText,
  DollarSign,
  Activity,
  Users,
  Building,
  Crown,
  BookOpen,
  ArrowRight,
  X,
} from 'lucide-react';
import { ClubEvent, ClubTask, TeamMember } from '../../types';

interface CommandCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (module: string) => void;
  events: ClubEvent[];
  tasks: ClubTask[];
  teamMembers: TeamMember[];
}

export const CommandCenterModal: React.FC<CommandCenterModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  events,
  tasks,
  teamMembers,
}) => {
  const [query, setQuery] = useState('');

  // Global keyboard shortcut listener for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickNav = [
    { id: 'dashboard', label: 'Executive Dashboard', icon: Crown, cat: 'View' },
    { id: 'canvas', label: '8D Spatial Canvas Workspace', icon: Layers, cat: '3D Space' },
    { id: 'planner', label: 'AI Event Planner & Proposals', icon: Sparkles, cat: 'AI Suite' },
    { id: 'design', label: 'AI Creative Studio & Logo Maker', icon: Sparkles, cat: 'AI Suite' },
    { id: 'writer', label: 'AI Writer Co-Pilot', icon: FileText, cat: 'AI Suite' },
    { id: 'meeting', label: 'AI Meeting Assistant (MoM)', icon: FileText, cat: 'Admin' },
    { id: 'stakeholder', label: 'Stakeholder Approval Gateway', icon: Crown, cat: 'Governance' },
    { id: 'chat', label: 'Collaborative Ideas Chat Board', icon: Users, cat: 'Team' },
    { id: 'control_room', label: 'Live Event Control Room', icon: Activity, cat: 'Operations' },
    { id: 'resources', label: 'Resource & Venue Management', icon: Building, cat: 'Logistics' },
    { id: 'budget', label: 'Budget & Finance Treasury', icon: DollarSign, cat: 'Finance' },
    { id: 'volunteers', label: 'Volunteer Management & Passport', icon: Users, cat: 'Community' },
    { id: 'vault', label: 'Club Memory Vault', icon: BookOpen, cat: 'Archives' },
    { id: 'twin', label: 'Club Digital Twin', icon: Layers, cat: 'Intelligence' },
    { id: 'replay', label: 'Event Replay & Journey Audit', icon: Calendar, cat: 'Archives' },
    { id: 'handover', label: 'Smart Leadership Handover', icon: Crown, cat: 'Governance' },
    { id: 'portal', label: 'Public Club Portal', icon: Building, cat: 'Showcase' },
  ];

  const filteredNav = quickNav.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.cat.toLowerCase().includes(query.toLowerCase())
  );

  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(query.toLowerCase())
  );

  const filteredEvents = events.filter((e) =>
    e.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150">
      <div className="relative w-full max-w-2xl bg-[#170C2A] border border-white/20 rounded-3xl shadow-2xl overflow-hidden text-white">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/10 bg-[#1E0F36]">
          <Search className="w-5 h-5 text-teal-400 mr-3" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, search events, tasks, or modules (Esc to close)..."
            className="flex-1 bg-transparent text-sm text-white placeholder-white/40 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[420px] overflow-y-auto p-3 space-y-4 text-xs">
          {/* Navigation Commands */}
          <div>
            <span className="text-[10px] font-mono uppercase text-white/40 px-3 py-1 block">
              Modules & Workspaces
            </span>
            <div className="space-y-1">
              {filteredNav.slice(0, 7).map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#251246] transition group text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-bold text-white group-hover:text-teal-300">
                        {item.label}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-white/40 px-2 py-0.5 rounded bg-black/40">
                      {item.cat}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Matched Events */}
          {filteredEvents.length > 0 && query && (
            <div>
              <span className="text-[10px] font-mono uppercase text-white/40 px-3 py-1 block">
                Matched Events
              </span>
              <div className="space-y-1">
                {filteredEvents.map((evt) => (
                  <button
                    key={evt.id}
                    onClick={() => {
                      onNavigate('events');
                      onClose();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#251246] text-left text-xs"
                  >
                    <span className="font-semibold text-white">{evt.name}</span>
                    <span className="text-[10px] font-mono text-teal-400">{evt.date}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Matched Tasks */}
          {filteredTasks.length > 0 && query && (
            <div>
              <span className="text-[10px] font-mono uppercase text-white/40 px-3 py-1 block">
                Matched Tasks
              </span>
              <div className="space-y-1">
                {filteredTasks.slice(0, 4).map((task) => (
                  <button
                    key={task.id}
                    onClick={() => {
                      onNavigate('canvas');
                      onClose();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#251246] text-left text-xs"
                  >
                    <span className="text-white/90 truncate">{task.title}</span>
                    <span className="text-[10px] text-amber-400 font-mono">{task.assigneeRole}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Shortcut Helper */}
        <div className="px-4 py-2 border-t border-white/10 bg-[#140826] flex items-center justify-between text-[10px] font-mono text-white/40">
          <span>Navigate with arrows or click</span>
          <span>Shortcut: ⌘K or Ctrl+K</span>
        </div>
      </div>
    </div>
  );
};
