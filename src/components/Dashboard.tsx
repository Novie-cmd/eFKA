import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';
import { TrendingUp, Wallet, ArrowDownRight, ArrowUpRight, DollarSign } from 'lucide-react';
import { Budget, Transaction } from '../types';
import { MOCK_BUDGETS, MOCK_TRANSACTIONS } from '../constants';
import { formatCurrency, cn } from '../lib/utils';
import { motion } from 'motion/react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

interface DashboardProps {
  selectedOPD: string;
  budgets: Budget[];
  transactions: Transaction[];
}

export const Dashboard: React.FC<DashboardProps> = ({ selectedOPD, budgets, transactions }) => {
  const filteredBudgets = selectedOPD === 'all' 
    ? budgets 
    : budgets.filter(b => b.opdId === selectedOPD);

  const filteredTransactions = selectedOPD === 'all'
    ? transactions
    : transactions.filter(t => t.opdId === selectedOPD);

  const totalBudget = filteredBudgets.reduce((acc, b) => acc + b.total, 0);
  const totalRealized = filteredBudgets.reduce((acc, b) => acc + b.realized, 0);
  const percentage = totalBudget > 0 ? (totalRealized / totalBudget) * 100 : 0;

  const chartData = filteredBudgets.map(b => ({
    name: b.category.split(' ').slice(1).join(' '),
    anggaran: b.total,
    realisasi: b.realized
  }));

  const pieData = filteredBudgets.map(b => ({
    name: b.category,
    value: b.total
  }));

  const expenseTotal = filteredTransactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  const incomeTotal = filteredTransactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="space-y-8 p-8 max-w-7xl mx-auto">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Pagu Anggaran" 
          value={formatCurrency(totalBudget)} 
          change="+2.5% Year"
          icon={<DollarSign className="text-white" size={20} />}
          color="white"
        />
        <StatCard 
          title="Realisasi Saat Ini" 
          value={formatCurrency(totalRealized)} 
          change={`${percentage.toFixed(1)}% Penyerapan`}
          icon={<Wallet className="text-[#00f2fe]" size={20} />}
          color="cyan"
        />
        <StatCard 
          title="Sisa Anggaran" 
          value={formatCurrency(totalBudget - totalRealized)} 
          change="Sesuai Target"
          icon={<TrendingUp className="text-white" size={20} />}
          color="white"
        />
        <StatCard 
          title="Realisasi Transaksi" 
          value={formatCurrency(expenseTotal)} 
          change={`Net: ${formatCurrency(incomeTotal - expenseTotal)}`}
          icon={<ArrowUpRight className="text-white" size={20} />}
          color="white"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 glass-panel p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">Perbandingan Anggaran vs Realisasi</h3>
              <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest mt-1">Belanja Utama Per OPD</p>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 0, right: 0, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10, fontWeight: 600 }}
                  tickFormatter={(val) => `${val / 1e9}M`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}
                  itemStyle={{ color: '#fff', fontSize: '12px' }}
                  labelStyle={{ color: '#00f2fe', fontWeight: 'bold', marginBottom: '4px' }}
                  formatter={(value: number) => [formatCurrency(value), '']}
                />
                <Bar dataKey="anggaran" fill="rgba(255,255,255,0.1)" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="realisasi" fill="#00f2fe" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart / Distribution */}
        <div className="glass-panel p-8">
          <h3 className="text-lg font-bold text-white mb-1">Struktur Anggaran</h3>
          <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest mb-8">Alokasi Dana Strategis</p>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={85}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 space-y-3">
            {pieData.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between text-[11px] font-bold">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }}></div>
                  <span className="text-white/70 truncate max-w-[140px]">{item.name}</span>
                </div>
                <span className="text-white">{((item.value / totalBudget) * 100).toFixed(0)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const PIE_COLORS = ['#00f2fe', 'rgba(255,255,255,0.4)', 'rgba(255,255,255,0.2)', '#00c3ff', '#4facfe'];

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: React.ReactNode;
  color: 'cyan' | 'white';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon, color }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-7 transition-all hover:translate-y-[-4px]"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 shadow-inner">
          {icon}
        </div>
        <span className={cn(
          "text-[9px] font-extrabold px-2 py-1 rounded-full uppercase tracking-tighter",
          color === 'cyan' ? 'text-[#00f2fe] bg-[#00f2fe]/10' : 'text-white/60 bg-white/5'
        )}>{change}</span>
      </div>
      <div>
        <p className="text-white/40 text-[10px] font-bold mb-1 uppercase tracking-[0.2em]">{title}</p>
        <h4 className={cn(
          "text-2xl font-bold tracking-tight",
          color === 'cyan' ? 'text-[#00f2fe]' : 'text-white'
        )}>{value}</h4>
      </div>
    </motion.div>
  );
};
