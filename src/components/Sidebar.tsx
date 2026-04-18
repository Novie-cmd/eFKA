import React from 'react';
import { LayoutDashboard, FileText, Landmark, BarChart3, Settings, LogOut } from 'lucide-react';
import { View } from '../types';
import { cn } from '../lib/utils';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'budget', label: 'Anggaran', icon: Landmark },
    { id: 'transactions', label: 'Transaksi', icon: FileText },
    { id: 'reports', label: 'Laporan', icon: BarChart3 },
  ];

  return (
    <aside className="w-[240px] glass-panel m-5 flex flex-col overflow-hidden">
      <div className="p-8">
        <div className="flex flex-col gap-1">
          <h1 className="font-extrabold text-2xl leading-none text-[#00f2fe] tracking-tighter italic">SIK v4.0</h1>
          <p className="text-[10px] text-white/50 font-bold uppercase tracking-[0.2em]">Financial Intelligence</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id as View)}
              className={cn(
                "w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300 group text-sm font-semibold",
                isActive 
                  ? "bg-white/10 border-l-4 border-[#00f2fe] text-white shadow-xl shadow-black/20" 
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              <Icon size={18} className={isActive ? "text-[#00f2fe]" : "group-hover:text-[#00f2fe]"} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-8 border-t border-white/5">
        <button className="flex items-center gap-3 text-white/40 hover:text-red-400 transition-colors text-xs font-bold uppercase tracking-widest">
          <LogOut size={16} />
          Logout System
        </button>
      </div>
    </aside>
  );
};
