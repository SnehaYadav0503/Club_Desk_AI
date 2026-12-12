import React, { useState } from 'react';
import {
  Bell,
  CheckCircle2,
  Clock,
  ShieldCheck,
  AlertTriangle,
  FileText,
  DollarSign,
  X,
  ExternalLink,
  Trash2,
  Check,
} from 'lucide-react';
import { ClubNotification } from '../../types';

interface NotificationCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: ClubNotification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onClearNotifications: () => void;
  onNavigate: (module: string) => void;
}

export const NotificationCenterModal: React.FC<NotificationCenterModalProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onClearNotifications,
  onNavigate,
}) => {
  const [filter, setFilter] = useState<'all' | 'unread' | 'approval' | 'assignment' | 'deadline'>('all');

  if (!isOpen) return null;

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'unread') return !n.read;
    if (filter === 'approval') return n.category === 'approval';
    if (filter === 'assignment') return n.category === 'assignment';
    if (filter === 'deadline') return n.category === 'deadline';
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getCategoryIcon = (category: ClubNotification['category']) => {
    switch (category) {
      case 'approval':
        return <ShieldCheck className="w-4 h-4 text-emerald-400" />;
      case 'deadline':
        return <AlertTriangle className="w-4 h-4 text-amber-400" />;
      case 'finance':
        return <DollarSign className="w-4 h-4 text-teal-400" />;
      case 'assignment':
        return <CheckCircle2 className="w-4 h-4 text-indigo-400" />;
      default:
        return <Clock className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end pt-16 pr-4 sm:pr-8 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-md bg-[#180C2C] border border-white/20 rounded-3xl shadow-2xl overflow-hidden text-white flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-4 border-b border-white/10 bg-[#1F0E38] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-black text-white">Notification Hub</h3>
                {unreadCount > 0 && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-teal-400 text-[#130822] font-black">
                    {unreadCount} New
                  </span>
                )}
              </div>
              <p className="text-[10px] text-white/50">Real-time club alerts and approvals</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {unreadCount > 0 && (
              <button
                onClick={onMarkAllAsRead}
                title="Mark all as read"
                className="p-1.5 rounded-xl hover:bg-white/10 text-white/60 hover:text-white transition text-[11px] flex items-center gap-1"
              >
                <Check className="w-3.5 h-3.5 text-teal-400" />
                <span className="text-[10px]">Mark Read</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-white/50 hover:text-white hover:bg-white/10 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1 p-2 bg-[#120722] border-b border-white/10 overflow-x-auto text-[11px] font-bold">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-xl transition shrink-0 ${
              filter === 'all'
                ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                : 'text-white/60 hover:text-white'
            }`}
          >
            All ({notifications.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-3 py-1 rounded-xl transition shrink-0 ${
              filter === 'unread'
                ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Unread ({unreadCount})
          </button>
          <button
            onClick={() => setFilter('approval')}
            className={`px-3 py-1 rounded-xl transition shrink-0 ${
              filter === 'approval'
                ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Approvals
          </button>
          <button
            onClick={() => setFilter('deadline')}
            className={`px-3 py-1 rounded-xl transition shrink-0 ${
              filter === 'deadline'
                ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Deadlines
          </button>
        </div>

        {/* List Content */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {filteredNotifications.length === 0 ? (
            <div className="py-12 text-center text-white/40 space-y-2">
              <CheckCircle2 className="w-8 h-8 mx-auto text-white/20" />
              <p className="text-xs">No notifications in this filter.</p>
            </div>
          ) : (
            filteredNotifications.map((notif) => (
              <div
                key={notif.id}
                className={`p-3 rounded-2xl border transition relative ${
                  notif.read
                    ? 'bg-[#150A26] border-white/5 text-white/70'
                    : 'bg-[#220F3D] border-teal-500/30 text-white shadow-lg'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <div className="mt-0.5 p-1 rounded-lg bg-white/5 border border-white/10 shrink-0">
                      {getCategoryIcon(notif.category)}
                    </div>
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs">{notif.title}</span>
                        {!notif.read && (
                          <span className="w-2 h-2 rounded-full bg-teal-400"></span>
                        )}
                      </div>
                      <p className="text-[11px] text-white/70 leading-relaxed">
                        {notif.message}
                      </p>
                      <span className="text-[10px] font-mono text-white/40 block pt-0.5">
                        {notif.timestamp}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    {!notif.read && (
                      <button
                        onClick={() => onMarkAsRead(notif.id)}
                        className="text-[10px] text-teal-400 hover:text-teal-300 underline font-mono"
                      >
                        Mark Read
                      </button>
                    )}
                    {notif.actionTarget && (
                      <button
                        onClick={() => {
                          onNavigate(notif.actionTarget!);
                          onClose();
                        }}
                        className="p-1 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 transition"
                        title="Jump to module"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-white/10 bg-[#140826] flex items-center justify-between text-[11px]">
          <span className="text-white/40 font-mono text-[10px]">
            Samarg Samutkarsh Notification Engine
          </span>
          {notifications.length > 0 && (
            <button
              onClick={onClearNotifications}
              className="text-red-400/80 hover:text-red-300 flex items-center gap-1 text-[10px] font-mono transition"
            >
              <Trash2 className="w-3 h-3" /> Clear All
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
