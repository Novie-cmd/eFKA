import React from 'react';
import { Transaction, OPD } from '../types';
import { OPDS } from '../constants';
import { formatCurrency, cn } from '../lib/utils';
import { motion } from 'motion/react';
import { ArrowRight, Filter, Download } from 'lucide-react';
import { ImportExcelButton } from './ImportExcelButton';

interface TransactionTableProps {
  selectedOPD: string;
  transactions: Transaction[];
  onImport: (data: Transaction[]) => void;
}

export const TransactionTable: React.FC<TransactionTableProps> = ({ selectedOPD, transactions, onImport }) => {
  const filteredData = selectedOPD === 'all' 
    ? transactions 
    : transactions.filter(t => t.opdId === selectedOPD);

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight">Riwayat Transaksi Keuangan</h3>
          <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest mt-1">Log aktivitas pengeluaran dan pendapatan</p>
        </div>
        <div className="flex items-center gap-3">
          <ImportExcelButton onImport={onImport} label="Import Transaksi" />
          <button className="flex items-center gap-2 px-4 py-2 text-[10px] font-bold text-white/70 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 uppercase tracking-widest transition-all">
            <Filter size={16} />
            Filter
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 text-[10px] font-extrabold text-[#0f2027] bg-[#00f2fe] rounded-xl hover:bg-cyan-400 shadow-lg shadow-cyan-500/20 uppercase tracking-widest transition-all">
            <Download size={16} />
            Export CSV
          </button>
        </div>
      </div>

      <div className="glass-panel overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1000px]">
          <thead>
            <tr className="bg-white/5 border-b border-white/10">
              <th className="px-6 py-5 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Tanggal / Deskripsi</th>
              <th className="px-6 py-5 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">SKPD / Program</th>
              <th className="px-6 py-5 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] text-right">Jumlah (Rp)</th>
              <th className="px-6 py-5 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] text-center">Tipe</th>
              <th className="px-6 py-5 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((tx, idx) => {
              const opd = OPDS.find(o => o.id === tx.opdId);
              
              return (
                <motion.tr 
                  key={tx.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group hover:bg-white/5 transition-all border-b border-white/5 last:border-0"
                >
                  <td className="px-6 py-5">
                    <div>
                      <p className="text-sm font-bold text-white group-hover:text-[#00f2fe] transition-colors">{tx.description}</p>
                      <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider">{tx.date}</p>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col gap-1">
                      <p className="text-xs text-white/70 font-bold">{opd?.name || 'UMUM'}</p>
                      <p className="text-[9px] text-[#00f2fe] font-mono opacity-60 uppercase tracking-tighter truncate max-w-[200px]" title={tx.category}>
                        {tx.category}
                      </p>
                    </div>
                  </td>
                  <td className={cn(
                    "px-6 py-5 text-right font-mono text-xs font-bold whitespace-nowrap",
                    tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                  )}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter border",
                      tx.type === 'income' 
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" 
                        : "bg-rose-500/10 border-rose-500/30 text-rose-400"
                    )}>
                      {tx.type === 'income' ? 'Income' : 'Realized'}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <button className="p-2 text-white/20 hover:text-[#00f2fe] hover:bg-white/10 rounded-lg transition-all border border-transparent hover:border-white/10">
                      <ArrowRight size={18} />
                    </button>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
        
        {filteredData.length === 0 && (
          <div className="py-24 text-center">
            <p className="text-white/30 font-bold uppercase tracking-[0.3em] text-xs">No transaction records found</p>
          </div>
        )}
      </div>
    </div>
  );
};
