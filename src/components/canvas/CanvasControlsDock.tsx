import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Camera,
  Layers,
  Sparkles,
  PlusCircle,
  Eye,
  SlidersHorizontal,
  Compass,
} from 'lucide-react';
import { ClubRole } from '../../types';

interface CanvasControlsDockProps {
  currentPreset: string;
  onSelectPreset: (preset: string) => void;
  viewMode: '3d' | '2d';
  onToggleViewMode: (mode: '3d' | '2d') => void;
  onOpenCreateTask: () => void;
  selectedRoleFilter: ClubRole | 'All';
  onSelectRoleFilter: (role: ClubRole | 'All') => void;
}

export const CanvasControlsDock: React.FC<CanvasControlsDockProps> = ({
  currentPreset,
  onSelectPreset,
  viewMode,
  onToggleViewMode,
  onOpenCreateTask,
  selectedRoleFilter,
  onSelectRoleFilter,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const presets = [
    { id: 'overview', label: '8D Overview', icon: Compass },
    { id: 'stage1', label: 'Stage 1-2 (Kickoff)', icon: Layers },
    { id: 'stage4', label: 'Stage 3-5 (Creative)', icon: Sparkles },
    { id: 'stage7', label: 'Stage 6-7 (Live)', icon: Camera },
    { id: 'topdown', label: 'Top Matrix', icon: Eye },
  ];

  const roles: (ClubRole | 'All')[] = [
    'All',
    'President',
    'Secretary',
    'Class Coordinator',
    'Graphic Designer',
    'Writer',
    'Manager',
    'Photographer',
  ];

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-auto max-w-[min(940px,94vw)] w-full">
      {/* Collapse / Expand Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="mb-1.5 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide text-white/80 bg-[#1E1035] border border-white/15 hover:border-teal-400 hover:text-white transition shadow-lg"
      >
        {isCollapsed ? (
          <>
            <ChevronUp className="w-3.5 h-3.5 text-teal-400" /> Show Controls
          </>
        ) : (
          <>
            <ChevronDown className="w-3.5 h-3.5 text-teal-400" /> Hide Controls (Cinema)
          </>
        )}
      </button>

      {/* Main Dock Container */}
      {!isCollapsed && (
        <div className="w-full rounded-2xl border border-white/15 bg-[#1B0D30] p-2.5 shadow-2xl transition-all">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* View Mode Switcher (8D Hologram vs 2D Accessibility Workflow) */}
            <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/10">
              <button
                onClick={() => onToggleViewMode('3d')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  viewMode === '3d'
                    ? 'bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] shadow'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" /> 8D Holographic
              </button>
              <button
                onClick={() => onToggleViewMode('2d')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  viewMode === '2d'
                    ? 'bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] shadow'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" /> 2D Workflow
              </button>
            </div>

            {/* Camera Presets (Only applicable in 3D) */}
            {viewMode === '3d' && (
              <div className="hidden sm:flex items-center gap-1">
                {presets.map((preset) => {
                  const Icon = preset.icon;
                  const isActive = currentPreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => onSelectPreset(preset.id)}
                      className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                        isActive
                          ? 'bg-teal-500/20 text-teal-300 border border-teal-500/50'
                          : 'text-white/70 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Icon className="w-3 h-3 text-teal-400" />
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Role Filter & Add Task CTA */}
            <div className="flex items-center gap-2 ml-auto">
              {/* Role Dropdown */}
              <div className="flex items-center gap-1 bg-black/40 px-2 py-1 rounded-lg border border-white/10 text-xs">
                <SlidersHorizontal className="w-3 h-3 text-amber-400" />
                <select
                  value={selectedRoleFilter}
                  onChange={(e) => onSelectRoleFilter(e.target.value as any)}
                  className="bg-transparent text-white/90 text-xs font-medium focus:outline-none cursor-pointer"
                >
                  {roles.map((r) => (
                    <option key={r} value={r} className="bg-[#1E1035] text-white">
                      {r === 'All' ? 'All Roles' : r}
                    </option>
                  ))}
                </select>
              </div>

              {/* Add New Initiative Button */}
              <button
                onClick={onOpenCreateTask}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-[#130822] bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-300 hover:from-amber-300 hover:to-yellow-200 shadow-md transition transform active:scale-95"
              >
                <PlusCircle className="w-3.5 h-3.5" /> New Initiative
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
