import React, { useState } from 'react';
import {
  Share2,
  Activity,
  Layers,
  Crown,
  Calendar,
  Users,
  DollarSign,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { ClubEvent, ClubTask, TeamMember } from '../../types';

interface ClubDigitalTwinProps {
  events: ClubEvent[];
  tasks: ClubTask[];
  teamMembers: TeamMember[];
}

export const ClubDigitalTwin: React.FC<ClubDigitalTwinProps> = ({
  events,
  tasks,
  teamMembers,
}) => {
  const [selectedNode, setSelectedNode] = useState<{
    id: string;
    title: string;
    category: string;
    health: string;
    metrics: string[];
    description: string;
  }>({
    id: 'council-core',
    title: 'Samarg Samutkarsh Council',
    category: 'Executive Node',
    health: '96% Optimal',
    metrics: [
      `${events.length} Active Events`,
      `${tasks.length} Tracked Deliverables`,
      `${teamMembers.length} Core Members`,
    ],
    description:
      'The central operational intelligence node governing college fests, inter-branch student coordination, and administrative approvals at IIST Indore.',
  });

  const nodes = [
    {
      id: 'council-core',
      title: 'Council Core',
      role: 'Central Hub',
      category: 'Executive Node',
      color: 'from-amber-400 to-yellow-300',
      icon: Crown,
      health: '96% Optimal',
      metrics: [`${events.length} Active Events`, `${tasks.length} Tracked Deliverables`],
      description: 'Central operational intelligence node governing college fests and governance.',
    },
    {
      id: 'event-flagship',
      title: events[0]?.name || 'Tech-Srijan 2024',
      role: 'Stage 3/7 Active',
      category: 'Event Node',
      color: 'from-teal-400 to-emerald-400',
      icon: Calendar,
      health: '88% Ready',
      metrics: [`Date: ${events[0]?.date}`, `Budget: ₹${events[0]?.budgetApproved.toLocaleString()}`],
      description: 'Annual inter-college technology festival featuring 24-hr hackathons and robotics arenas.',
    },
    {
      id: 'creative-studio',
      title: 'Creative Studio',
      role: 'Brand & Posters',
      category: 'Sub-Team Node',
      color: 'from-purple-400 to-indigo-400',
      icon: Layers,
      health: '92% On-Track',
      metrics: ['Hexagonal Brand Suite', 'Instagram Carousel Queued'],
      description: 'Led by Tanvi Saxena; responsible for visual identity, typography, and 3D badges.',
    },
    {
      id: 'editorial-corps',
      title: 'Editorial Corps',
      role: 'Writing & Media',
      category: 'Sub-Team Node',
      color: 'from-sky-400 to-blue-400',
      icon: Users,
      health: '90% On-Track',
      metrics: ['2 Press Releases', 'Daily Recap Newsletter'],
      description: 'Led by Aarav Choudhary; publishing official releases and faculty communications.',
    },
    {
      id: 'media-cinema',
      title: 'Media & Cinematography',
      role: 'Photography & Drone',
      category: 'Sub-Team Node',
      color: 'from-teal-400 to-cyan-400',
      icon: Activity,
      health: '95% On-Track',
      metrics: ['Sony A7IV Cinema Rig', 'Drone Flight Plan Permitted'],
      description: 'Led by Divyansh Sen; coverage for keynote stages and viral reel compilation.',
    },
    {
      id: 'logistics-ops',
      title: 'Logistics & Requisition',
      role: 'Stage & Venue Booking',
      category: 'Operations Node',
      color: 'from-amber-400 to-orange-400',
      icon: DollarSign,
      health: '94% On-Track',
      metrics: ['Auditorium Block-A Reserved', 'Rajwada Sound Contracted'],
      description: 'Led by Ishaan Patel & Rohan Joshi; stage line arrays, 4K projector, and 40 volunteers.',
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 bg-[#160B28] rounded-3xl border border-white/10 shadow-2xl text-white pb-24 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-mono tracking-wider text-teal-400 font-bold px-2.5 py-0.5 rounded bg-teal-950/60 border border-teal-500/20">
              Live Network Graph
            </span>
            <span className="text-xs text-amber-400 font-semibold">IIST Indore Real-time Organization Map</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <Share2 className="w-7 h-7 text-teal-400" /> Club Digital Twin
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-[#1E0F36] border border-white/10 flex items-center gap-3">
            <span className="text-xs font-mono text-white/50">Overall Health Score:</span>
            <span className="text-lg font-black text-emerald-400 font-mono">94.8% Optimal</span>
          </div>
        </div>
      </div>

      {/* Interactive Node Graph Canvas Preview */}
      <div className="relative min-h-[420px] rounded-3xl border border-white/10 bg-[#140824] p-8 flex flex-col items-center justify-center overflow-hidden">
        {/* Subtle grid lines */}
        <div className="absolute inset-0 bg-[radial-gradient(#00C9A9_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

        {/* Central Hub Node */}
        <div className="relative z-10 flex flex-col items-center">
          <div
            onClick={() => setSelectedNode(nodes[0])}
            className={`cursor-pointer w-28 h-28 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 text-[#130822] p-1 shadow-2xl transition transform hover:scale-105 flex items-center justify-center ${
              selectedNode.id === 'council-core' ? 'ring-4 ring-teal-400 ring-offset-4 ring-offset-[#140824]' : ''
            }`}
          >
            <div className="w-full h-full rounded-full bg-[#1A0B2C] flex flex-col items-center justify-center text-center p-2 text-white">
              <Crown className="w-6 h-6 text-amber-400 mb-1" />
              <span className="text-xs font-black leading-tight">Council Core</span>
              <span className="text-[9px] text-teal-300 font-mono">IIST Indore</span>
            </div>
          </div>
        </div>

        {/* Satellite Nodes Ring */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-5 gap-4 sm:gap-8 mt-12 w-full max-w-4xl">
          {nodes.slice(1).map((node) => {
            const Icon = node.icon;
            const isSelected = selectedNode.id === node.id;
            return (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className={`cursor-pointer rounded-2xl border p-4 transition text-center flex flex-col items-center justify-between ${
                  isSelected
                    ? 'bg-[#24133F] border-teal-400 shadow-xl shadow-teal-500/10 scale-105'
                    : 'bg-[#1C0E34] border-white/10 hover:border-white/30'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-2xl bg-gradient-to-tr ${node.color} text-[#130822] flex items-center justify-center mb-2 shadow`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold text-white line-clamp-1">{node.title}</div>
                <div className="text-[10px] text-teal-300 font-mono mt-0.5">{node.role}</div>
                <div className="text-[9px] text-emerald-400 font-bold mt-2 font-mono">{node.health}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Node Detailed Telemetry */}
      {selectedNode && (
        <div className="rounded-2xl border border-teal-500/30 bg-[#1C0E34] p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div>
              <span className="text-xs font-mono uppercase text-teal-400 font-bold">
                {selectedNode.category}
              </span>
              <h3 className="text-xl font-black text-white mt-0.5">{selectedNode.title}</h3>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-bold px-3 py-1 rounded-xl bg-emerald-950 border border-emerald-500/30">
              Health: {selectedNode.health}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">{selectedNode.description}</p>

          <div className="pt-2">
            <span className="text-[10px] font-mono uppercase text-white/50 block mb-2">
              Synchronized Telemetry Metrics:
            </span>
            <div className="flex flex-wrap gap-2">
              {selectedNode.metrics.map((m, i) => (
                <div key={i} className="px-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs font-mono text-amber-300">
                  {m}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
