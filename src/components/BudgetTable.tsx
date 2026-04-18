import React from 'react';
import { Budget, OPD } from '../types';
import { OPDS } from '../constants';
import { formatCurrency, cn } from '../lib/utils';
import { motion } from 'motion/react';
import { ArrowRight, Download, Filter } from 'lucide-react';
import { ImportExcelButton } from './ImportExcelButton';

interface BudgetTableProps {
  selectedOPD: string;
  budgets: Budget[];
  onImport: (data: Budget[]) => void;
}

export const BudgetTable: React.FC<BudgetTableProps> = ({ selectedOPD, budgets, onImport }) => {
  const filteredData = selectedOPD === 'all' 
    ? budgets 
    : budgets.filter(b => b.opdId === selectedOPD);

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight">Rincian Program & Kegiatan</h3>
          <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest mt-1">Audit Realisasi Anggaran Berjalan</p>
        </div>
        <div className="flex items-center gap-3">
          <ImportExcelButton onImport={onImport} label="Import Anggaran" />
          <button className="flex items-center gap-2 px-4 py-2 text-[10px] font-bold text-white/70 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 uppercase tracking-widest transition-all">
            <Filter size={16} />
            Filter
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 text-[10px] font-extrabold text-[#0f2027] bg-[#00f2fe] rounded-xl hover:bg-cyan-400 shadow-lg shadow-cyan-500/20 uppercase tracking-widest transition-all">
            <Download size={16} />
            Eksport Laporan
          </button>
        </div>
      </div>

      <div className="glass-panel overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1000px]">
          <thead>
            <tr className="bg-white/5 border-b border-white/10">
              <th className="px-6 py-5 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Klasifikasi / Rekening</th>
              <th className="px-6 py-5 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Program & Sub Kegiatan</th>
              <th className="px-6 py-5 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] text-right">Pagu Anggaran</th>
              <th className="px-6 py-5 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] text-right">Realisasi</th>
              <th className="px-6 py-5 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((budget, idx) => {
              const opd = OPDS.find(o => o.id === budget.opdId);
              const percentage = (budget.realized / budget.total) * 100;
              
              return (
                <motion.tr 
                  key={budget.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group hover:bg-white/5 transition-all border-b border-white/5 last:border-0"
                >
                  <td className="px-6 py-5 min-w-[300px]">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-[#00f2fe] bg-[#00f2fe]/10 px-1.5 py-0.5 rounded border border-[#00f2fe]/20">
                          {budget.rekeningCode || budget.skpdCode || 'NO CODE'}
                        </span>
                        <p className="text-sm font-bold text-white group-hover:text-[#00f2fe] transition-colors truncate max-w-[200px]" title={budget.rekeningName || budget.category}>
                          {budget.rekeningName || budget.category}
                        </p>
                      </div>
                      <p className="text-[9px] text-white/40 font-bold uppercase tracking-wider">
                        {budget.skpdName || opd?.name}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-5 min-w-[300px]">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] text-[#00f2fe]/70 font-mono">Prog:</span>
                        <p className="text-[11px] text-white/80 font-medium truncate max-w-[200px]" title={budget.programName}>
                          {budget.programName || '-'}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] text-[#00f2fe]/70 font-mono">Sub:</span>
                        <p className="text-[11px] text-white/60 font-medium truncate max-w-[200px]" title={budget.subKegiatanName}>
                          {budget.subKegiatanName || '-'}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right font-mono text-xs text-white/80 font-bold whitespace-nowrap">
                    {formatCurrency(budget.total)}
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex flex-col items-end gap-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-[#00f2fe] font-bold">{percentage.toFixed(1)}%</span>
                        <span className="text-[10px] text-white/30 font-mono">({formatCurrency(budget.realized)})</span>
                      </div>
                      <div className="h-1 w-[120px] bg-white/5 rounded-full overflow-hidden border border-white/5">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          className="h-full bg-[#00f2fe] shadow-[0_0_8px_#00f2fe]"
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className={cn(
                      "inline-flex items-center px-4 py-1 text-[9px] font-extrabold rounded-full uppercase tracking-tighter whitespace-nowrap",
                      percentage > 90 ? "text-emerald-400 bg-emerald-400/10 border border-emerald-400/40" : "text-[#00f2fe] bg-[#00f2fe]/10 border border-[#00f2fe]/40"
                    )}>
                      {percentage >= 100 ? 'Selesai' : percentage > 0 ? 'Proses' : 'Belum'}
                    </span>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
        
        {filteredData.length === 0 && (
          <div className="py-24 text-center">
            <p className="text-white/30 font-bold uppercase tracking-[0.3em] text-xs underline underline-offset-8">Data Vault Empty</p>
          </div>
        )}
      </div>
    </div>
  );
};
