import React, { useState } from 'react';
import {
  Sparkles,
  Bot,
  Video,
  Layers,
  ShieldCheck,
  Palette,
  Feather,
  Lightbulb,
  Search,
  Bell,
  ChevronDown,
  Calendar,
  Activity,
  DollarSign,
  Users,
  Building,
  BookOpen,
  Crown,
  Sun,
  Moon,
  Globe,
  Compass,
  FileText,
  Clock,
} from 'lucide-react';
import { ClubEvent, ClubRole, TeamMember } from '../../types';

interface HeaderProps {
  currentEvent: ClubEvent;
  events: ClubEvent[];
  onSelectEvent: (event: ClubEvent) => void;
  currentUserRole: ClubRole;
  onSelectRole: (role: ClubRole) => void;
  teamMembers: TeamMember[];
  activeView: string;
  onSelectView: (view: string) => void;
  onOpenChat: () => void;
  onOpenMediaStudio: () => void;
  onOpenEventWizard: () => void;
  onOpenCommandCenter: () => void;
  onOpenNotifications: () => void;
  unreadNotificationCount: number;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentEvent,
  events,
  onSelectEvent,
  currentUserRole,
  onSelectRole,
  teamMembers,
  activeView,
  onSelectView,
  onOpenChat,
  onOpenMediaStudio,
  onOpenEventWizard,
  onOpenCommandCenter,
  onOpenNotifications,
  unreadNotificationCount,
  theme,
  onToggleTheme,
}) => {
  const [showEventDropdown, setShowEventDropdown] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showModulesMenu, setShowModulesMenu] = useState(false);

  const roles: ClubRole[] = [
    'President',
    'Secretary',
    'Class Coordinator',
    'Graphic Designer',
    'Writer',
    'Manager',
    'Photographer',
  ];

  const moduleCategories = [
    {
      title: 'Core & Workspace',
      items: [
        { id: 'dashboard', label: 'Executive Dashboard', icon: Crown },
        { id: 'canvas', label: '8D Spatial Canvas Workspace', icon: Layers },
      ],
    },
    {
      title: 'AI Intelligence Suite',
      items: [
        { id: 'planner', label: 'AI Event Planner', icon: Sparkles },
        { id: 'design', label: 'AI Creative Studio', icon: Palette },
        { id: 'writer', label: 'AI Writer Co-Pilot', icon: Feather },
        { id: 'meeting', label: 'AI Meeting Assistant (MoM)', icon: FileText },
        { id: 'knowledge', label: 'Club Knowledge AI', icon: BookOpen },
      ],
    },
    {
      title: 'Operations & Logistics',
      items: [
        { id: 'control_room', label: 'Live Control Room', icon: Activity },
        { id: 'resources', label: 'Venue & Equipment', icon: Building },
        { id: 'budget', label: 'Budget & Finance', icon: DollarSign },
        { id: 'volunteers', label: 'Volunteers & Passports', icon: Users },
      ],
    },
    {
      title: 'Governance & Institutional',
      items: [
        { id: 'stakeholder', label: 'Stakeholder Gateway', icon: ShieldCheck },
        { id: 'chat', label: 'Ideas Chat Board', icon: Lightbulb },
        { id: 'vault', label: 'Memory Vault', icon: BookOpen },
        { id: 'twin', label: 'Club Digital Twin', icon: Layers },
        { id: 'replay', label: 'Event Journey Replay', icon: Clock },
        { id: 'handover', label: 'Leadership Handover', icon: Crown },
        { id: 'portal', label: 'Public Showcase Portal', icon: Globe },
      ],
    },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#1A0C2F]/95 backdrop-blur-md border-b border-white/10 px-3 lg:px-6 py-2">
      <div className="flex items-center justify-between gap-3">
        {/* Brand & Club Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onSelectView('dashboard')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-900 via-teal-600 to-amber-400 p-0.5 shadow-lg flex items-center justify-center shrink-0 group-hover:scale-105 transition">
              <div className="w-full h-full bg-[#18092B] rounded-[14px] flex items-center justify-center">
                <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-amber-300 text-sm tracking-wider">
                  SS
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-black text-white tracking-tight leading-none group-hover:text-teal-300 transition">
                  ClubDesk
                </h1>
                <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded-full bg-teal-950/80 text-teal-400 border border-teal-500/30 font-bold hidden sm:inline-block">
                  IIST Indore
                </span>
              </div>
              <p className="text-[11px] text-white/50 leading-tight">
                Samarg Samutkarsh Club
              </p>
            </div>
          </button>
        </div>

        {/* Primary View Switcher Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#120722] p-1 rounded-2xl border border-white/10">
          <button
            onClick={() => onSelectView('dashboard')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              activeView === 'dashboard'
                ? 'bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] shadow'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Crown className="w-3.5 h-3.5" /> Dashboard
          </button>
          <button
            onClick={() => onSelectView('canvas')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              activeView === 'canvas'
                ? 'bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] shadow'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> 8D Canvas
          </button>
          <button
            onClick={() => onSelectView('planner')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              activeView === 'planner'
                ? 'bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] shadow'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" /> AI Planner
          </button>
          <button
            onClick={() => onSelectView('stakeholder')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              activeView === 'stakeholder'
                ? 'bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] shadow'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Approvals
          </button>
          <button
            onClick={() => onSelectView('control_room')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              activeView === 'control_room'
                ? 'bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] shadow'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Activity className="w-3.5 h-3.5" /> Live Room
          </button>

          {/* All 28 Modules Megamenu Trigger */}
          <div className="relative">
            <button
              onClick={() => setShowModulesMenu(!showModulesMenu)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                showModulesMenu
                  ? 'bg-white/15 text-white'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Compass className="w-3.5 h-3.5 text-teal-400" />
              <span>All Modules</span>
              <ChevronDown className="w-3 h-3 text-white/50" />
            </button>

            {showModulesMenu && (
              <div className="absolute left-0 mt-2 w-[520px] rounded-3xl bg-[#170B2B] border border-white/20 p-4 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="grid grid-cols-2 gap-4">
                  {moduleCategories.map((cat, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <span className="text-[10px] font-mono uppercase text-teal-400 tracking-wider font-bold block px-2">
                        {cat.title}
                      </span>
                      <div className="space-y-0.5">
                        {cat.items.map((item) => {
                          const Icon = item.icon;
                          const isActive = activeView === item.id;
                          return (
                            <button
                              key={item.id}
                              onClick={() => {
                                onSelectView(item.id);
                                setShowModulesMenu(false);
                              }}
                              className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs transition text-left ${
                                isActive
                                  ? 'bg-teal-500/20 text-teal-300 font-bold'
                                  : 'text-white/80 hover:bg-white/5 hover:text-white'
                              }`}
                            >
                              <Icon className="w-3.5 h-3.5 shrink-0 text-white/60" />
                              <span className="truncate">{item.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right CTA Utilities */}
        <div className="flex items-center gap-2">
          {/* Global Command Center Search Trigger (⌘K) */}
          <button
            onClick={onOpenCommandCenter}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[#21113D] hover:bg-[#2B144E] border border-white/10 text-xs text-white/70 hover:text-white transition"
            title="Open Universal Command Palette (Cmd+K)"
          >
            <Search className="w-3.5 h-3.5 text-teal-400" />
            <span className="hidden md:inline text-[11px] font-mono text-white/50">
              ⌘K
            </span>
          </button>

          {/* Active Event Selector */}
          <div className="relative hidden xl:block">
            <button
              onClick={() => setShowEventDropdown(!showEventDropdown)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#21113D] border border-white/10 text-xs text-white/90 hover:border-teal-400 transition"
            >
              <Calendar className="w-3.5 h-3.5 text-teal-400" />
              <span className="max-w-[120px] truncate font-semibold">{currentEvent.name}</span>
              <ChevronDown className="w-3 h-3 text-white/50" />
            </button>
            {showEventDropdown && (
              <div className="absolute right-0 mt-1.5 w-64 rounded-2xl bg-[#1C0E34] border border-white/15 p-2 shadow-2xl z-50">
                <span className="text-[10px] font-mono uppercase text-white/50 px-2 py-1 block">
                  Select Club Event
                </span>
                {events.map((evt) => (
                  <button
                    key={evt.id}
                    onClick={() => {
                      onSelectEvent(evt);
                      setShowEventDropdown(false);
                    }}
                    className={`w-full text-left p-2 rounded-xl text-xs font-medium transition ${
                      currentEvent.id === evt.id
                        ? 'bg-teal-500/20 text-teal-300 font-bold'
                        : 'text-white/80 hover:bg-white/5'
                    }`}
                  >
                    <div>{evt.name}</div>
                    <div className="text-[10px] text-white/40">{evt.venue}</div>
                  </button>
                ))}
                <div className="pt-2 border-t border-white/10 mt-1">
                  <button
                    onClick={() => {
                      setShowEventDropdown(false);
                      onOpenEventWizard();
                    }}
                    className="w-full py-1.5 rounded-xl bg-teal-500/20 text-teal-300 text-xs font-bold hover:bg-teal-500 hover:text-[#130822] transition text-center"
                  >
                    + New 7-Stage Event
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Notification Hub Trigger with Live Badge */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-xl bg-[#21113D] hover:bg-[#2B144E] border border-white/10 text-white/80 hover:text-white transition"
            title="Notification Center"
          >
            <Bell className="w-3.5 h-3.5" />
            {unreadNotificationCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-gradient-to-r from-teal-400 to-emerald-400 text-[#130822] text-[9px] font-black flex items-center justify-center animate-pulse">
                {unreadNotificationCount}
              </span>
            )}
          </button>

          {/* Theme Mode Switch */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-xl bg-[#21113D] hover:bg-[#2B144E] border border-white/10 text-amber-300 hover:text-amber-200 transition"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-indigo-300" />
            )}
          </button>

          {/* Media Studio Launcher */}
          <button
            onClick={onOpenMediaStudio}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#251346] hover:bg-[#2D1655] border border-white/10 text-xs font-bold text-amber-300 transition"
            title="Generate AI Images & Videos"
          >
            <Video className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden xl:inline">Studio</span>
          </button>

          {/* Role Switcher Avatar */}
          <div className="relative ml-1">
            <button
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
              className="flex items-center gap-1.5 pl-2 pr-1.5 py-1 rounded-full bg-[#20103B] border border-white/10 hover:border-amber-400/50 transition"
            >
              <div className="text-right hidden sm:block">
                <div className="text-[11px] font-bold text-white leading-tight">{currentUserRole}</div>
                <div className="text-[9px] font-mono text-teal-400">Samarg Core</div>
              </div>
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-400 to-teal-400 text-[#130822] font-black text-xs flex items-center justify-center shadow">
                {currentUserRole.slice(0, 2)}
              </div>
            </button>

            {showRoleDropdown && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-[#1C0E34] border border-white/15 p-2 shadow-2xl z-50">
                <span className="text-[10px] font-mono uppercase text-white/50 px-2 py-1 block">
                  Switch Active Role
                </span>
                {roles.map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      onSelectRole(r);
                      setShowRoleDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition flex items-center justify-between ${
                      currentUserRole === r
                        ? 'bg-amber-400 text-[#130822]'
                        : 'text-white/80 hover:bg-white/5'
                    }`}
                  >
                    <span>{r}</span>
                    {currentUserRole === r && <span className="text-[10px] uppercase font-mono">Active</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
