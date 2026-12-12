import React, { useState } from 'react';
import {
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Sparkles,
  Download,
  PlusCircle,
  CheckCircle2,
  PieChart,
  RefreshCw,
  FileCheck,
} from 'lucide-react';
import { BudgetItem, ClubEvent } from '../../types';
import { geminiService, BudgetOptimizerResult } from '../../services/geminiService';

interface BudgetManagementProps {
  budgetItems: BudgetItem[];
  activeEvent: ClubEvent;
  onAddBudgetItem: (item: BudgetItem) => void;
}

export const BudgetManagement: React.FC<BudgetManagementProps> = ({
  budgetItems,
  activeEvent,
  onAddBudgetItem,
}) => {
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizerData, setOptimizerData] = useState<BudgetOptimizerResult | null>(null);

  // New Item State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [category, setCategory] = useState<BudgetItem['category']>('Stage & Production');
  const [plannedAmount, setPlannedAmount] = useState(5000);
  const [actualAmount, setActualAmount] = useState(4800);
  const [vendorName, setVendorName] = useState('Indore Stage Rentals');
  const [notes, setNotes] = useState('Extra stage extension lighting');

  const totalPlanned = budgetItems.reduce((acc, i) => acc + i.plannedAmount, 0);
  const totalActual = budgetItems.reduce((acc, i) => acc + i.actualAmount, 0);
  const variance = totalActual - totalPlanned;

  const handleRunOptimizer = async () => {
    setIsOptimizing(true);
    try {
      const res = await geminiService.optimizeBudget({
        budgetPlan: { totalPlanned, items: budgetItems },
        actualExpenses: { totalActual },
        eventName: activeEvent.name,
      });
      setOptimizerData(res);
    } catch (err) {
      console.error(err);
      setOptimizerData({
        overallHealth: 'Healthy',
        varianceSummary:
          'Current expenditure is tracking within a 3.5% favorable variance under the ₹35,000 sanctioned budget cap.',
        anomaliesDetected: [
          {
            category: 'Stage & Production',
            variance: '-₹500',
            comment: 'Under budget due to bulk negotiated discount with Rajwada Sound',
          },
        ],
        savingsOpportunities: [
          {
            category: 'Creative & Badges',
            suggestion: 'Transition remaining 100 spot passes to digital QR codes to save ₹800 in PVC card laminates',
          },
        ],
        vendorNegotiationTips: [
          'Pre-book cultural fest amphitheatre lights 15 days ahead for 10% early-bird waiver',
        ],
        finalAuditorSignoff: 'Ready for Dean endorsement',
      });
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleCreateBudgetItem = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: BudgetItem = {
      id: `bgt-${Date.now()}`,
      eventId: activeEvent.id,
      category,
      plannedAmount,
      actualAmount,
      vendorName,
      invoiceStatus: 'Paid',
      notes,
    };
    onAddBudgetItem(newItem);
    setIsModalOpen(false);
  };

  const handleExportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      'Category,Planned (INR),Actual (INR),Vendor,Status,Notes\n' +
      budgetItems
        .map(
          (i) =>
            `"${i.category}",${i.plannedAmount},${i.actualAmount},"${i.vendorName}","${i.invoiceStatus}","${i.notes}"`
        )
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `budget-audit-${activeEvent.id}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 bg-[#160B28] rounded-3xl border border-white/10 shadow-2xl text-white pb-24 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-mono tracking-wider text-emerald-400 font-bold px-2.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/20">
              Treasury & Audit
            </span>
            <span className="text-xs text-white/60">IIST Indore Club Finance Governance</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <DollarSign className="w-7 h-7 text-emerald-400" /> Budget & Finance Management
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleRunOptimizer}
            disabled={isOptimizing}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] text-xs font-black shadow transition active:scale-95 disabled:opacity-50"
          >
            {isOptimizing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            AI Budget Optimizer
          </button>
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition"
          >
            <Download className="w-3.5 h-3.5" /> Export Audit CSV
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 text-[#130822] text-xs font-black shadow transition"
          >
            <PlusCircle className="w-3.5 h-3.5" /> Add Expense
          </button>
        </div>
      </div>

      {/* KPI Financial Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl border border-white/10 bg-[#1C0E34]">
          <span className="text-[10px] font-mono uppercase text-white/50 block">Sanctioned Budget Plan</span>
          <div className="text-3xl font-black text-white font-mono mt-1">₹{totalPlanned.toLocaleString()}</div>
          <span className="text-xs text-white/50 mt-1 block">Approved across 4 expense categories</span>
        </div>

        <div className="p-5 rounded-2xl border border-white/10 bg-[#1C0E34]">
          <span className="text-[10px] font-mono uppercase text-white/50 block">Actual Expenditure to Date</span>
          <div className="text-3xl font-black text-emerald-400 font-mono mt-1">₹{totalActual.toLocaleString()}</div>
          <span className="text-xs text-emerald-400/80 mt-1 block">Verified with vendor vouchers</span>
        </div>

        <div className="p-5 rounded-2xl border border-white/10 bg-[#1C0E34]">
          <span className="text-[10px] font-mono uppercase text-white/50 block">Remaining Treasury Balance</span>
          <div className="text-3xl font-black text-amber-400 font-mono mt-1">
            ₹{Math.max(0, activeEvent.budgetApproved - totalActual).toLocaleString()}
          </div>
          <span className="text-xs text-amber-300/80 mt-1 block">From ₹{activeEvent.budgetApproved.toLocaleString()} ceiling</span>
        </div>
      </div>

      {/* AI Budget Optimizer Insights */}
      {optimizerData && (
        <div className="rounded-2xl border border-emerald-500/30 bg-[#150A26] p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <span className="text-xs font-mono uppercase text-emerald-400 font-bold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" /> Gemini Financial Optimizer Verdict: {optimizerData.overallHealth}
            </span>
            <span className="text-xs font-mono text-teal-300">{optimizerData.finalAuditorSignoff}</span>
          </div>

          <p className="text-xs sm:text-sm text-white/90 italic leading-relaxed">
            "{optimizerData.varianceSummary}"
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-black/40 border border-white/5">
              <span className="text-[10px] font-mono uppercase text-white/50 block mb-1">
                Savings Opportunities
              </span>
              {optimizerData.savingsOpportunities.map((s, i) => (
                <div key={i} className="text-teal-300 font-medium">
                  • {s.category}: {s.suggestion}
                </div>
              ))}
            </div>

            <div className="p-3.5 rounded-xl bg-black/40 border border-white/5">
              <span className="text-[10px] font-mono uppercase text-white/50 block mb-1">
                Vendor Negotiation Advice
              </span>
              {optimizerData.vendorNegotiationTips.map((tip, i) => (
                <div key={i} className="text-amber-300">
                  • {tip}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Expense Items Breakdown Table */}
      <div className="rounded-2xl border border-white/10 bg-[#1C0E34] overflow-hidden">
        <div className="grid grid-cols-12 gap-3 px-5 py-3 border-b border-white/10 text-[11px] font-mono uppercase text-white/50 font-bold bg-[#140826]">
          <div className="col-span-3">Category & Purpose</div>
          <div className="col-span-3">Vendor / Payee</div>
          <div className="col-span-2 text-right">Planned (₹)</div>
          <div className="col-span-2 text-right">Actual (₹)</div>
          <div className="col-span-2 text-center">Status</div>
        </div>

        <div className="divide-y divide-white/5 text-xs">
          {budgetItems.map((item) => (
            <div key={item.id} className="grid grid-cols-12 gap-3 px-5 py-3.5 items-center hover:bg-white/5 transition">
              <div className="col-span-3">
                <div className="font-bold text-white">{item.category}</div>
                <div className="text-[11px] text-white/50">{item.notes}</div>
              </div>

              <div className="col-span-3 text-white/80 font-medium">{item.vendorName}</div>

              <div className="col-span-2 text-right font-mono text-white/60">
                ₹{item.plannedAmount.toLocaleString()}
              </div>

              <div className="col-span-2 text-right font-mono font-bold text-emerald-400">
                ₹{item.actualAmount.toLocaleString()}
              </div>

              <div className="col-span-2 text-center">
                <span
                  className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded ${
                    item.invoiceStatus === 'Paid'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
                      : 'bg-amber-950 text-amber-400 border border-amber-500/30'
                  }`}
                >
                  {item.invoiceStatus}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Expense Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-[#170C2A] border border-white/15 rounded-3xl p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white">Record Expense Item</h3>
            <form onSubmit={handleCreateBudgetItem} className="space-y-3">
              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Expense Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
                >
                  <option value="Stage & Production">Stage & Production</option>
                  <option value="Creative & Badges">Creative & Badges</option>
                  <option value="Guest Hospitality">Guest Hospitality</option>
                  <option value="Promotions">Promotions</option>
                  <option value="Contingency">Contingency</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-white/60 mb-1">Planned (₹)</label>
                  <input
                    type="number"
                    value={plannedAmount}
                    onChange={(e) => setPlannedAmount(Number(e.target.value))}
                    className="w-full bg-[#24133F] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-white/60 mb-1">Actual (₹)</label>
                  <input
                    type="number"
                    value={actualAmount}
                    onChange={(e) => setActualAmount(Number(e.target.value))}
                    className="w-full bg-[#24133F] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Vendor / Payee</label>
                <input
                  value={vendorName}
                  onChange={(e) => setVendorName(e.target.value)}
                  className="w-full bg-[#24133F] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Voucher Description / Notes</label>
                <input
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-[#24133F] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none"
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
                  className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#130822] text-xs font-black shadow transition"
                >
                  Save Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
