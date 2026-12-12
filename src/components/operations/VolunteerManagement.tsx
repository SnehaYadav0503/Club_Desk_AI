import React, { useState } from 'react';
import {
  Users,
  QrCode,
  Award,
  CheckCircle2,
  Clock,
  Download,
  PlusCircle,
  Sparkles,
  ShieldCheck,
  Search,
} from 'lucide-react';
import { Volunteer, AttendanceRecord, Certificate, ClubEvent } from '../../types';

interface VolunteerManagementProps {
  volunteers: Volunteer[];
  attendance: AttendanceRecord[];
  certificates: Certificate[];
  activeEvent: ClubEvent;
  onAddVolunteer: (vol: Volunteer) => void;
  onCheckInVolunteer: (record: AttendanceRecord) => void;
  onIssueCertificate: (cert: Certificate) => void;
}

export const VolunteerManagement: React.FC<VolunteerManagementProps> = ({
  volunteers,
  attendance,
  certificates,
  activeEvent,
  onAddVolunteer,
  onCheckInVolunteer,
  onIssueCertificate,
}) => {
  const [activeTab, setActiveTab] = useState<'volunteers' | 'qr_scanner' | 'passport'>('volunteers');
  const [selectedVolunteer, setSelectedVolunteer] = useState<Volunteer>(volunteers[0]);
  const [searchQuery, setSearchQuery] = useState('');

  // New Volunteer Registration State
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('Computer Science (2nd Yr)');
  const [email, setEmail] = useState('');
  const [skillsText, setSkillsText] = useState('Stage AV, Registration, Crowd Logistics');

  const filteredVolunteers = volunteers.filter(
    (v) =>
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newVol: Volunteer = {
      id: `vol-${Date.now()}`,
      name: name.trim(),
      email: email.trim() || `${name.toLowerCase().replace(/\s+/g, '.')}@iist.edu.in`,
      department,
      year: '2024',
      skills: skillsText.split(',').map((s) => s.trim()),
      eventsParticipated: 1,
      hoursContributed: 8,
      attendanceVerified: true,
      passportId: `SS-VOL-2024-${Math.floor(Math.random() * 899 + 100)}`,
      avatar: name
        .split(' ')
        .map((p) => p[0])
        .join('')
        .slice(0, 2)
        .toUpperCase(),
    };

    onAddVolunteer(newVol);
    setSelectedVolunteer(newVol);
    setName('');
    setEmail('');
    setIsRegisterOpen(false);
  };

  const handleSimulateQRCheckIn = (vol: Volunteer) => {
    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}`,
      volunteerId: vol.id,
      volunteerName: vol.name,
      eventId: activeEvent.id,
      eventName: activeEvent.name,
      checkInTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'verified',
      qrVerificationCode: `QR-SS-${Math.floor(Math.random() * 89999 + 10000)}`,
    };
    onCheckInVolunteer(newRecord);
    alert(`Success! QR Verified Attendance for ${vol.name} logged into ${activeEvent.name}.`);
  };

  const handleGenerateCertificate = (vol: Volunteer) => {
    const newCert: Certificate = {
      id: `cert-${Date.now()}`,
      volunteerId: vol.id,
      recipientName: vol.name,
      eventName: activeEvent.name,
      roleTitle: `${vol.skills[0] || 'Operational'} Coordinator`,
      hoursRecognized: vol.hoursContributed,
      issueDate: new Date().toISOString().split('T')[0],
      verificationHash: `CERT-SS-2024-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
      authorizedSignatory: 'Yashvardhan Sharma (President)',
    };
    onIssueCertificate(newCert);
    alert(`Official Digital Certificate issued to ${vol.name} with hash ${newCert.verificationHash}!`);
  };

  const downloadCertText = (cert: Certificate) => {
    const certBody = `=====================================================
SAMARG SAMUTKARSH CLUB - IIST INDORE
CERTIFICATE OF OUTSTANDING SERVICE & CONTRIBUTION
=====================================================

This is officially certified that:
${cert.recipientName}

Has successfully rendered dedicated and verified volunteer service for:
${cert.eventName}

Recognized Contribution: ${cert.hoursRecognized} Hours
Official Role: ${cert.roleTitle}
Issue Date: ${cert.issueDate}
Cryptographic Verification Code: ${cert.verificationHash}
Authorized Signatory: ${cert.authorizedSignatory}

Verified by IIST Indore Collegiate Student Affairs & Samarg Samutkarsh Council.
=====================================================`;

    const blob = new Blob([certBody], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `certificate-${cert.recipientName.replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 bg-[#160B28] rounded-3xl border border-white/10 shadow-2xl text-white pb-24 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-mono tracking-wider text-teal-400 font-bold px-2.5 py-0.5 rounded bg-teal-950/60 border border-teal-500/20">
              Student Engagement
            </span>
            <span className="text-xs text-amber-400 font-semibold">Verified Hours & QR Attendance</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <Users className="w-7 h-7 text-teal-400" /> Volunteer Management & Digital Passport
          </h2>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-[#1E1035] p-1 rounded-xl border border-white/10 text-xs font-bold">
            <button
              onClick={() => setActiveTab('volunteers')}
              className={`px-3 py-1.5 rounded-lg transition ${
                activeTab === 'volunteers' ? 'bg-teal-500 text-[#130822] shadow' : 'text-white/70 hover:text-white'
              }`}
            >
              Roster ({volunteers.length})
            </button>
            <button
              onClick={() => setActiveTab('qr_scanner')}
              className={`px-3 py-1.5 rounded-lg transition ${
                activeTab === 'qr_scanner' ? 'bg-teal-500 text-[#130822] shadow' : 'text-white/70 hover:text-white'
              }`}
            >
              QR Desk
            </button>
            <button
              onClick={() => setActiveTab('passport')}
              className={`px-3 py-1.5 rounded-lg transition ${
                activeTab === 'passport' ? 'bg-teal-500 text-[#130822] shadow' : 'text-white/70 hover:text-white'
              }`}
            >
              Volunteer Passport
            </button>
          </div>

          <button
            onClick={() => setIsRegisterOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 text-[#130822] text-xs font-black shadow transition active:scale-95"
          >
            <PlusCircle className="w-4 h-4" /> Register Volunteer
          </button>
        </div>
      </div>

      {/* TAB 1: VOLUNTEER ROSTER */}
      {activeTab === 'volunteers' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="relative w-72">
              <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search volunteers by skill or branch..."
                className="w-full bg-[#1C0E34] border border-white/10 rounded-xl pl-8 pr-3 py-2 text-xs text-white focus:outline-none focus:border-teal-400"
              />
            </div>
            <span className="text-xs font-mono text-white/50">{filteredVolunteers.length} registered</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filteredVolunteers.map((vol) => (
              <div
                key={vol.id}
                onClick={() => {
                  setSelectedVolunteer(vol);
                  setActiveTab('passport');
                }}
                className="cursor-pointer rounded-2xl border border-white/10 bg-[#1C0E34] p-5 space-y-3 hover:border-teal-400/50 transition group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-700 to-teal-500 text-white font-bold text-sm flex items-center justify-center shadow">
                      {vol.avatar}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-teal-300 transition">
                        {vol.name}
                      </h4>
                      <div className="text-[10px] text-white/50">{vol.department}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-teal-400 px-2 py-0.5 rounded bg-teal-950 border border-teal-500/20">
                    {vol.hoursContributed} hrs
                  </span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {vol.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="text-[10px] px-2 py-0.5 rounded-md bg-black/40 text-amber-300 font-semibold"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] text-white/60">
                  <span>Passport: {vol.passportId}</span>
                  <span className="text-teal-300 font-semibold">View Passport →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: QR CHECK-IN DESK */}
      {activeTab === 'qr_scanner' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-6 text-center space-y-4">
            <h3 className="text-base font-bold text-white flex items-center justify-center gap-2">
              <QrCode className="w-5 h-5 text-teal-400" /> Event Fast Check-in Gate
            </h3>
            <p className="text-xs text-white/60 max-w-sm mx-auto">
              Scan student QR code or click below to simulate real-time attendance verification for {activeEvent.name}.
            </p>

            {/* Simulated QR Visual */}
            <div className="w-48 h-48 mx-auto rounded-2xl bg-white p-3 shadow-2xl flex items-center justify-center">
              <div className="w-full h-full border-4 border-dashed border-[#130822] rounded-xl flex flex-col items-center justify-center text-[#130822]">
                <QrCode className="w-20 h-20 text-[#130822]" />
                <span className="text-[10px] font-mono font-black mt-1">SCAN QR CODE</span>
              </div>
            </div>

            <div className="pt-4 space-y-2">
              <span className="text-xs font-mono text-white/50 block">Quick Check-in Test:</span>
              <div className="flex flex-wrap justify-center gap-2">
                {volunteers.map((vol) => (
                  <button
                    key={vol.id}
                    onClick={() => handleSimulateQRCheckIn(vol)}
                    className="px-3 py-1.5 rounded-xl bg-teal-500/20 text-teal-300 hover:bg-teal-500 hover:text-[#130822] text-xs font-bold transition"
                  >
                    + Check-in {vol.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Real-time Attendance Stream */}
          <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-sm font-bold text-white">Verified Attendance Logs ({attendance.length})</h3>
              <span className="text-xs font-mono text-emerald-400 font-bold">● Active Stream</span>
            </div>

            <div className="space-y-2.5 max-h-[380px] overflow-y-auto">
              {attendance.map((rec) => (
                <div key={rec.id} className="p-3 rounded-xl bg-[#24133F] border border-white/5 text-xs flex items-center justify-between">
                  <div>
                    <div className="font-bold text-white">{rec.volunteerName}</div>
                    <div className="text-[10px] text-white/50">{rec.qrVerificationCode} • {rec.eventName}</div>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-teal-300 font-bold block">{rec.checkInTime}</span>
                    <span className="text-[10px] text-emerald-400 font-bold">✓ Verified</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: DIGITAL VOLUNTEER PASSPORT & CERTIFICATE ISSUANCE */}
      {activeTab === 'passport' && selectedVolunteer && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-amber-400/30 bg-gradient-to-br from-[#1E0D36] via-[#160B28] to-[#120722] p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-amber-400 to-teal-400 text-[#130822] font-black text-2xl flex items-center justify-center shadow-xl">
                  {selectedVolunteer.avatar}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase text-amber-400 font-bold px-2 py-0.5 rounded bg-amber-950/60 border border-amber-500/20">
                      Official Collegiate Passport
                    </span>
                    <span className="text-xs font-mono text-teal-300">{selectedVolunteer.passportId}</span>
                  </div>
                  <h3 className="text-2xl font-black text-white mt-0.5">{selectedVolunteer.name}</h3>
                  <div className="text-xs text-white/60">{selectedVolunteer.department} • {selectedVolunteer.email}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-xs font-mono uppercase text-white/50">Verified Hours</div>
                  <div className="text-3xl font-black text-amber-400 font-mono">
                    {selectedVolunteer.hoursContributed} hrs
                  </div>
                </div>

                <button
                  onClick={() => handleGenerateCertificate(selectedVolunteer)}
                  className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-300 text-[#130822] font-black text-xs shadow-xl transition active:scale-95"
                >
                  <Award className="w-4 h-4" /> Issue Verified Certificate
                </button>
              </div>
            </div>
          </div>

          {/* Issued Certificates */}
          <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5 space-y-4">
            <h4 className="text-sm font-bold text-teal-400 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" /> Issued Verified Certificates
            </h4>

            {certificates.filter((c) => c.volunteerId === selectedVolunteer.id).length === 0 ? (
              <div className="text-xs text-white/40 italic py-6 text-center">
                No certificate issued yet. Click "Issue Verified Certificate" above to generate with cryptographic verification hash.
              </div>
            ) : (
              <div className="space-y-3">
                {certificates
                  .filter((c) => c.volunteerId === selectedVolunteer.id)
                  .map((cert) => (
                    <div
                      key={cert.id}
                      className="p-4 rounded-xl bg-[#24133F] border border-amber-400/30 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow"
                    >
                      <div>
                        <div className="font-bold text-white text-sm">{cert.eventName}</div>
                        <div className="text-amber-300 font-semibold">{cert.roleTitle} ({cert.hoursRecognized} Hours)</div>
                        <div className="text-[10px] font-mono text-white/50 mt-1">Hash: {cert.verificationHash}</div>
                      </div>

                      <button
                        onClick={() => downloadCertText(cert)}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" /> Download Certificate
                      </button>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Volunteer Registration Modal */}
      {isRegisterOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-[#170C2A] border border-white/15 rounded-3xl p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white">Register Student Volunteer</h3>
            <form onSubmit={handleRegister} className="space-y-3">
              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Full Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Student Name..."
                  className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Department / Branch</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
                >
                  <option value="Computer Science (2nd Yr)">Computer Science (2nd Yr)</option>
                  <option value="Computer Science (3rd Yr)">Computer Science (3rd Yr)</option>
                  <option value="Information Technology (2nd Yr)">Information Technology (2nd Yr)</option>
                  <option value="Electronics & Comm (3rd Yr)">Electronics & Comm (3rd Yr)</option>
                  <option value="Mechanical Eng (2nd Yr)">Mechanical Eng (2nd Yr)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Skills (Comma separated)</label>
                <input
                  value={skillsText}
                  onChange={(e) => setSkillsText(e.target.value)}
                  className="w-full bg-[#24133F] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsRegisterOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-white transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-[#130822] text-xs font-black shadow transition"
                >
                  Enroll Volunteer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
