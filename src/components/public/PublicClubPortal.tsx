import React from 'react';
import {
  Globe,
  Calendar,
  Sparkles,
  MapPin,
  ExternalLink,
  Mail,
  Camera,
  Award,
  ArrowRight,
} from 'lucide-react';
import { ClubEvent } from '../../types';

interface PublicClubPortalProps {
  events: ClubEvent[];
  onOpenRegister: () => void;
}

export const PublicClubPortal: React.FC<PublicClubPortalProps> = ({ events, onOpenRegister }) => {
  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 bg-[#160B28] rounded-3xl border border-white/10 shadow-2xl text-white pb-24 space-y-8">
      {/* Hero Showcase Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-teal-500/30 bg-gradient-to-br from-[#2E1A47] via-[#1A0C2F] to-[#10121B] p-8 sm:p-12 text-center space-y-4 shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-950/80 border border-teal-500/30 text-teal-400 text-xs font-mono font-bold">
          <Globe className="w-3.5 h-3.5" /> Official Public Portal • IIST Indore
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Samarg Samutkarsh Club
        </h1>
        <p className="text-sm sm:text-base text-white/70 max-w-2xl mx-auto leading-relaxed">
          The premier collegiate technology, creative arts, and leadership student collective of Indore Institute of Science and Technology.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={onOpenRegister}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] font-black text-xs shadow-xl transition active:scale-95 flex items-center gap-2"
          >
            <span>Register as Student Volunteer</span> <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href="mailto:contact.samarg@iist.edu.in"
            className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition flex items-center gap-2"
          >
            <Mail className="w-4 h-4" /> Contact Club Desk
          </a>
        </div>
      </div>

      {/* Flagship Events Showcase */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-teal-400" /> Upcoming Campus Events & Fests
          </h3>
          <span className="text-xs font-mono text-white/50">Verified Sanctioned Schedule</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((evt) => (
            <div
              key={evt.id}
              className="rounded-3xl border border-white/10 bg-[#1C0E34] p-6 space-y-4 hover:border-teal-400/40 transition group"
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-teal-400 font-bold uppercase">{evt.category} Track</span>
                <span className="text-amber-400 font-semibold">{evt.date}</span>
              </div>

              <div>
                <h4 className="text-xl font-black text-white group-hover:text-teal-300 transition">
                  {evt.name}
                </h4>
                <div className="text-xs text-white/60 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-white/40" /> {evt.venue}
                </div>
              </div>

              <p className="text-xs text-white/80 leading-relaxed bg-[#24133F] p-3.5 rounded-xl border border-white/5">
                {evt.summary}
              </p>

              <div className="pt-2 flex items-center justify-between text-xs text-white/60">
                <span>Leads: {evt.leads.president} & {evt.leads.secretary}</span>
                <span className="text-teal-300 font-bold">Open to All Branches</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Official Collegiate Badges & Accreditation */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10 text-center">
        <div className="p-4 rounded-2xl bg-[#1C0E34] border border-white/5">
          <Award className="w-6 h-6 text-amber-400 mx-auto mb-2" />
          <div className="text-xs font-bold text-white">Dean Verified Governance</div>
          <div className="text-[10px] text-white/50 mt-0.5">IIST Indore Student Affairs Council</div>
        </div>

        <div className="p-4 rounded-2xl bg-[#1C0E34] border border-white/5">
          <Sparkles className="w-6 h-6 text-teal-400 mx-auto mb-2" />
          <div className="text-xs font-bold text-white">Digital Passport System</div>
          <div className="text-[10px] text-white/50 mt-0.5">Cryptographic QR Certified Hours</div>
        </div>

        <div className="p-4 rounded-2xl bg-[#1C0E34] border border-white/5">
          <Camera className="w-6 h-6 text-purple-400 mx-auto mb-2" />
          <div className="text-xs font-bold text-white">Creative Arts & Media Corps</div>
          <div className="text-[10px] text-white/50 mt-0.5">4K Stage Production & Coverage</div>
        </div>
      </div>
    </div>
  );
};
