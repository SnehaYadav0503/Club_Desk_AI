import React, { useState } from 'react';
import {
  Clock,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Calendar,
  CheckCircle2,
  Layers,
  ArrowRight,
  ShieldCheck,
  Crown,
} from 'lucide-react';
import { EventJourneyLog, ClubEvent } from '../../types';

interface EventReplayProps {
  journeyLogs: EventJourneyLog[];
  activeEvent: ClubEvent;
}

export const EventReplay: React.FC<EventReplayProps> = ({ journeyLogs, activeEvent }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(journeyLogs.length - 1);
  const [isPlaying, setIsPlaying] = useState(false);

  // Playback timer simulation
  React.useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev >= journeyLogs.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, journeyLogs.length]);

  const activeLog = journeyLogs[currentStepIndex] || journeyLogs[0];

  return (
    <div className="w-full max-w-5xl mx-auto p-4 sm:p-6 bg-[#160B28] rounded-3xl border border-white/10 shadow-2xl text-white pb-24 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-mono tracking-wider text-teal-400 font-bold px-2.5 py-0.5 rounded bg-teal-950/60 border border-teal-500/20">
              Historical Journey
            </span>
            <span className="text-xs text-amber-400 font-semibold">{activeEvent.name}</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <Clock className="w-7 h-7 text-amber-400" /> Event Replay & Chronological Audit
          </h2>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2 bg-[#1E0F36] p-1.5 rounded-2xl border border-white/10">
          <button
            onClick={() => setCurrentStepIndex(0)}
            className="p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition"
            title="Reset to beginning"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-500 text-[#130822] text-xs font-black shadow transition active:scale-95"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pause' : 'Replay Journey'}
          </button>
        </div>
      </div>

      {/* Interactive Progress Scrubber Slider */}
      <div className="p-6 rounded-2xl bg-[#1C0E34] border border-white/10 space-y-4">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-white/60">Milestone {currentStepIndex + 1} of {journeyLogs.length}</span>
          <span className="text-teal-400 font-bold">{activeLog?.timestamp}</span>
        </div>

        <input
          type="range"
          min="0"
          max={journeyLogs.length - 1}
          value={currentStepIndex}
          onChange={(e) => {
            setIsPlaying(false);
            setCurrentStepIndex(Number(e.target.value));
          }}
          className="w-full accent-teal-400 cursor-pointer"
        />

        {/* Dots labels */}
        <div className="flex items-center justify-between text-[11px] font-mono text-white/40 pt-1">
          {journeyLogs.map((log, i) => (
            <button
              key={log.id}
              onClick={() => {
                setIsPlaying(false);
                setCurrentStepIndex(i);
              }}
              className={`hover:text-white transition ${
                currentStepIndex === i ? 'text-teal-400 font-bold' : ''
              }`}
            >
              Step {i + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Active Milestone Card Focus */}
      {activeLog && (
        <div className="rounded-3xl border border-teal-500/30 bg-gradient-to-br from-[#1E0D36] via-[#160B28] to-[#120722] p-8 shadow-2xl space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase text-teal-400 font-bold px-3 py-1 rounded-xl bg-teal-950 border border-teal-500/30">
              {activeLog.stageName}
            </span>
            <span className="text-xs font-mono text-amber-400 font-bold">
              Action: {activeLog.actionType.toUpperCase().replace('_', ' ')}
            </span>
          </div>

          <h3 className="text-2xl font-black text-white">{activeLog.description}</h3>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
            <div>
              <span>Recorded Actor: </span>
              <strong className="text-amber-300 font-semibold">{activeLog.actorRole}</strong>
            </div>
            <div className="font-mono text-teal-300">{activeLog.timestamp}</div>
          </div>
        </div>
      )}
    </div>
  );
};
