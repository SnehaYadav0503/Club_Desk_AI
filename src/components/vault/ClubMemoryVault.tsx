import React, { useState } from 'react';
import {
  FileText,
  Search,
  Filter,
  Download,
  Calendar,
  Tag,
  PlusCircle,
  Sparkles,
  BookOpen,
  DollarSign,
  Users,
} from 'lucide-react';
import { VaultRecord } from '../../types';

interface ClubMemoryVaultProps {
  records: VaultRecord[];
  onAddRecord: (record: VaultRecord) => void;
  onOpenKnowledgeAI: () => void;
}

export const ClubMemoryVault: React.FC<ClubMemoryVaultProps> = ({
  records,
  onAddRecord,
  onOpenKnowledgeAI,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedRecord, setSelectedRecord] = useState<VaultRecord | null>(records[0] || null);

  // New Record State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<VaultRecord['category']>('event_report');
  const [academicYear, setAcademicYear] = useState('2024-2025');
  const [summary, setSummary] = useState('');
  const [lessonsText, setLessonsText] = useState('');

  const filteredRecords = records.filter((r) => {
    const matchesCategory = categoryFilter === 'all' || r.category === categoryFilter;
    const matchesSearch =
      searchQuery === '' ||
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleCreateRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newRecord: VaultRecord = {
      id: `vault-${Date.now()}`,
      title: title.trim(),
      category,
      academicYear,
      summary: summary.trim(),
      keyLessons: lessonsText.split('\n').filter((l) => l.trim().length > 0),
      tags: ['CollegiateArchive'],
    };

    onAddRecord(newRecord);
    setSelectedRecord(newRecord);
    setTitle('');
    setSummary('');
    setLessonsText('');
    setIsModalOpen(false);
  };

  const downloadRecordText = (rec: VaultRecord) => {
    const content = `SAMARG SAMUTKARSH CLUB - ARCHIVAL DOSSIER
=====================================================
Title: ${rec.title}
Category: ${rec.category}
Academic Year: ${rec.academicYear}
Summary:
${rec.summary}

Key Lessons Learned:
${rec.keyLessons.map((l) => `• ${l}`).join('\n')}

Tags: ${rec.tags.join(', ')}
=====================================================`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${rec.title.replace(/\s+/g, '_')}.txt`;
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
              Institutional Memory
            </span>
            <span className="text-xs text-amber-400 font-semibold">Permanent Knowledge Archive</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <BookOpen className="w-7 h-7 text-amber-400" /> Club Memory Vault
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenKnowledgeAI}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] text-xs font-black shadow transition active:scale-95"
          >
            <Sparkles className="w-4 h-4" /> Ask Club Knowledge AI
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 text-[#130822] text-xs font-black shadow transition"
          >
            <PlusCircle className="w-4 h-4" /> Deposit Archive
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {['all', 'event_report', 'budget_record', 'vendor_list', 'poster_archive'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition ${
                categoryFilter === cat
                  ? 'bg-teal-500 text-[#130822] shadow'
                  : 'bg-[#1E1035] text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {cat.replace('_', ' ')}
            </button>
          ))}
        </div>

        <div className="relative w-64">
          <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search documents or lessons..."
            className="w-full bg-[#1C0E34] border border-white/10 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white focus:outline-none focus:border-teal-400"
          />
        </div>
      </div>

      {/* Documents Grid and Selected Inspection */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Document List */}
        <div className="space-y-3">
          <span className="text-xs font-mono uppercase text-white/50 tracking-wider block">
            Archived Records ({filteredRecords.length})
          </span>
          {filteredRecords.map((rec) => (
            <div
              key={rec.id}
              onClick={() => setSelectedRecord(rec)}
              className={`cursor-pointer rounded-2xl border p-4 transition ${
                selectedRecord?.id === rec.id
                  ? 'bg-[#251246] border-teal-400 shadow-xl'
                  : 'bg-[#1C0E34] border-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-teal-400 font-mono font-bold">{rec.academicYear}</span>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-black/40 text-amber-300">
                  {rec.category.replace('_', ' ')}
                </span>
              </div>
              <h4 className="text-sm font-bold text-white line-clamp-1">{rec.title}</h4>
              <p className="text-xs text-white/60 mt-1 line-clamp-2">{rec.summary}</p>
            </div>
          ))}
        </div>

        {/* Selected Record Detail Inspection */}
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-[#1C0E34] p-6 space-y-5">
          {selectedRecord ? (
            <>
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <span className="text-xs font-mono text-teal-400 font-bold uppercase">
                    {selectedRecord.academicYear} • {selectedRecord.category.replace('_', ' ')}
                  </span>
                  <h3 className="text-xl font-black text-white mt-0.5">{selectedRecord.title}</h3>
                </div>
                <button
                  onClick={() => downloadRecordText(selectedRecord)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition"
                >
                  <Download className="w-3.5 h-3.5" /> Download Dossier
                </button>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase text-white/50 mb-1">Archival Summary</h4>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed bg-[#24133F] p-4 rounded-xl border border-white/5">
                  {selectedRecord.summary}
                </p>
              </div>

              {selectedRecord.keyLessons.length > 0 && (
                <div>
                  <h4 className="text-xs font-mono uppercase text-amber-400 font-bold mb-2">
                    Key Lessons & Institutional Insights
                  </h4>
                  <div className="space-y-2 text-xs">
                    {selectedRecord.keyLessons.map((lesson, i) => (
                      <div key={i} className="p-3 rounded-xl bg-black/30 border border-white/5 text-white/80 flex items-start gap-2">
                        <span className="text-teal-400 font-bold">•</span>
                        <span>{lesson}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedRecord.vendorNames && selectedRecord.vendorNames.length > 0 && (
                <div className="pt-3 border-t border-white/10">
                  <h4 className="text-xs font-mono uppercase text-white/50 mb-1.5">Contracted Vendors</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedRecord.vendorNames.map((v, i) => (
                      <span key={i} className="text-xs px-2.5 py-1 rounded-lg bg-teal-950/60 text-teal-300 border border-teal-500/20 font-semibold">
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20 text-white/40">Select a document to inspect archives.</div>
          )}
        </div>
      </div>

      {/* Deposit Archive Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-[#170C2A] border border-white/15 rounded-3xl p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white">Deposit to Memory Vault</h3>
            <form onSubmit={handleCreateRecord} className="space-y-3">
              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Document Title</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="E.g. Aarohan Cultural Night Debrief..."
                  className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-white/60 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-[#24133F] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none"
                  >
                    <option value="event_report">Event Report</option>
                    <option value="budget_record">Budget Record</option>
                    <option value="vendor_list">Vendor List</option>
                    <option value="poster_archive">Poster Archive</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono text-white/60 mb-1">Academic Year</label>
                  <input
                    value={academicYear}
                    onChange={(e) => setAcademicYear(e.target.value)}
                    className="w-full bg-[#24133F] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Summary Overview</label>
                <textarea
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  rows={3}
                  className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Key Lessons (1 per line)</label>
                <textarea
                  value={lessonsText}
                  onChange={(e) => setLessonsText(e.target.value)}
                  rows={3}
                  placeholder="Enter lessons for future leadership..."
                  className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-white transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#130822] text-xs font-black shadow transition"
                >
                  Archive Permanently
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
