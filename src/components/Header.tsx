import React from 'react';
import { Search, Bell, ChevronDown, UserCircle } from 'lucide-react';
import { OPD } from '../types';
import { OPDS } from '../constants';

interface HeaderProps {
  selectedOPD: string;
  onOPDChange: (id: string) => void;
  title: string;
}

export const Header: React.FC<HeaderProps> = ({ selectedOPD, onOPDChange, title }) => {
  const currentOPD = OPDS.find(o => o.id === selectedOPD);

  return (
    <header className="h-[90px] glass-panel mx-5 mt-5 flex items-center justify-between px-8 sticky top-5 z-10">
      <div className="flex items-center gap-12">
        <h2 className="text-xl font-bold text-white border-l-4 border-[#00f2fe] pl-4">{title}</h2>
        
        {/* Custom Droplist OPD/SKPD */}
        <div className="relative group">
          <label className="absolute -top-7 left-0 text-[10px] font-bold text-white/50 uppercase tracking-[0.2em] pointer-events-none">Pilih OPD / SKPD Unit</label>
          <div className="flex items-center gap-3 bg-black/20 border border-white/20 rounded-xl px-4 py-2 hover:bg-black/30 transition-all min-w-[380px] cursor-pointer">
            <div className="flex-1">
              <p className="text-[10px] text-[#00f2fe] font-bold opacity-80">{currentOPD?.code}</p>
              <p className="text-sm font-bold text-white truncate">{currentOPD?.name}</p>
            </div>
            <ChevronDown size={18} className="text-white/40 group-hover:text-[#00f2fe]" />
            
            <select 
              value={selectedOPD}
              onChange={(e) => onOPDChange(e.target.value)}
              className="absolute inset-0 opacity-0 cursor-pointer"
            >
              {OPDS.map(opd => (
                <option key={opd.id} value={opd.id} className="bg-slate-800">{opd.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="relative hidden xl:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={16} />
          <input 
            type="text" 
            placeholder="Search Intelligence..." 
            className="pl-10 pr-4 py-2 bg-black/20 border border-white/20 text-white rounded-xl text-xs w-64 h-11 focus:outline-none focus:border-[#00f2fe]/50"
          />
        </div>
        
        <div className="flex items-center gap-4 pl-8 border-l border-white/10">
          <div className="text-right">
            <p className="text-sm font-bold text-white leading-tight">Admin Keuangan</p>
            <p className="text-[11px] text-[#00f2fe] font-bold opacity-70 tracking-wider">TA 2026/2027</p>
          </div>
          <div className="w-11 h-11 rounded-full border border-white/20 bg-white/10 flex items-center justify-center text-white/80 overflow-hidden shadow-lg">
            <UserCircle size={32} />
          </div>
        </div>
      </div>
    </header>
  );
};
