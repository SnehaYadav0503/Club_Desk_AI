import React from 'react';
import {
  Crown,
  FileText,
  Users,
  Camera,
  Feather,
  Briefcase,
  Palette,
  CheckCircle2,
  DollarSign,
  Calendar,
  Sparkles,
  ShieldCheck,
  Send,
  Eye,
} from 'lucide-react';
import { ClubRole } from '../../types';

interface RoleQuickActionsProps {
  currentUserRole: ClubRole;
  onSelectAction: (actionKey: string) => void;
}

export const RoleQuickActions: React.FC<RoleQuickActionsProps> = ({
  currentUserRole,
  onSelectAction,
}) => {
  const getActionsForRole = () => {
    switch (currentUserRole) {
      case 'President':
        return [
          { key: 'approve-event', label: 'Approve Event', icon: ShieldCheck, color: 'text-amber-400' },
          { key: 'budget-review', label: 'Budget Review', icon: DollarSign, color: 'text-emerald-400' },
          { key: 'team-checkin', label: 'Team Check-in', icon: Users, color: 'text-teal-400' },
          { key: 'final-vision', label: 'Final Vision Mode', icon: Eye, color: 'text-amber-300' },
        ];
      case 'Secretary':
        return [
          { key: 'meeting-notes', label: 'Meeting Notes', icon: FileText, color: 'text-teal-400' },
          { key: 'document-approval', label: 'Document Approval', icon: CheckCircle2, color: 'text-emerald-400' },
          { key: 'calendar-sync', label: 'Calendar Sync', icon: Calendar, color: 'text-amber-400' },
        ];
      case 'Class Coordinator':
        return [
          { key: 'student-volunteers', label: 'Student Volunteers', icon: Users, color: 'text-teal-400' },
          { key: 'venue-booking', label: 'Venue Booking', icon: Calendar, color: 'text-amber-400' },
          { key: 'resource-allocation', label: 'Resource Allocation', icon: Briefcase, color: 'text-sky-400' },
        ];
      case 'Photographer':
        return [
          { key: 'shoot-brief', label: 'Shoot Brief', icon: Camera, color: 'text-teal-400' },
          { key: 'client-approval', label: 'Photo Approval', icon: CheckCircle2, color: 'text-amber-400' },
          { key: 'asset-upload', label: 'Asset Upload', icon: Sparkles, color: 'text-purple-400' },
        ];
      case 'Writer':
        return [
          { key: 'draft-review', label: 'Draft Review', icon: Feather, color: 'text-amber-400' },
          { key: 'content-calendar', label: 'Content Calendar', icon: Calendar, color: 'text-teal-400' },
          { key: 'publication-queue', label: 'Publication Queue', icon: Send, color: 'text-emerald-400' },
        ];
      case 'Manager':
        return [
          { key: 'vendor-coord', label: 'Vendor Coordination', icon: Briefcase, color: 'text-sky-400' },
          { key: 'logistics-tracker', label: 'Logistics Tracker', icon: CheckCircle2, color: 'text-teal-400' },
          { key: 'budget-updates', label: 'Budget Updates', icon: DollarSign, color: 'text-amber-400' },
        ];
      case 'Graphic Designer':
        return [
          { key: 'logo-helper', label: 'Logo Maker Helper', icon: Palette, color: 'text-purple-400' },
          { key: 'contrast-analysis', label: 'Contrast Analysis', icon: Sparkles, color: 'text-teal-400' },
          { key: 'poster-variations', label: 'Poster Variations', icon: FileText, color: 'text-amber-400' },
        ];
      default:
        return [];
    }
  };

  const actions = getActionsForRole();

  return (
    <div className="w-full bg-[#18092B] border-b border-white/10 px-4 lg:px-6 py-2 overflow-x-auto">
      <div className="flex items-center gap-2 min-w-max">
        <span className="text-[10px] font-mono uppercase tracking-wider text-white/50 font-bold flex items-center gap-1 mr-1">
          <Sparkles className="w-3 h-3 text-amber-400" /> {currentUserRole} Quick Actions:
        </span>
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <button
              key={act.key}
              onClick={() => onSelectAction(act.key)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white/90 hover:text-white transition active:scale-95"
            >
              <Icon className={`w-3.5 h-3.5 ${act.color}`} />
              {act.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
