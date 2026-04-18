/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { BudgetTable } from './components/BudgetTable';
import { TransactionTable } from './components/TransactionTable';
import { View, Budget, Transaction } from './types';
import { MOCK_BUDGETS, MOCK_TRANSACTIONS, OPDS } from './constants';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedOPD, setSelectedOPD] = useState<string>('all');
  
  const [budgets, setBudgets] = useState<Budget[]>(MOCK_BUDGETS);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);

  const getTitle = () => {
    switch (currentView) {
      case 'dashboard': return 'Ringkasan Eksekutif';
      case 'budget': return 'Pengelolaan Anggaran';
      case 'transactions': return 'Riwayat Transaksi';
      case 'reports': return 'Laporan Keuangan';
      default: return 'Sistem Informasi Keuangan';
    }
  };

  const handleImportBudgets = (data: any[]) => {
    const mappedData: Budget[] = data.map((item, idx) => {
      // Find OPD ID by code from Excel
      const opdMatch = OPDS.find(o => o.code === item['Kode SKPD']);
      
      return {
        id: `imp-b-${Date.now()}-${idx}`,
        opdId: opdMatch ? opdMatch.id : (item['Kode SKPD'] || 'all'),
        category: item['Nama Sub Kegiatan'] || item['Nama Kegiatan'] || item['Nama Program'] || item['category'] || 'Belanja',
        total: Number(item['Jumlah']) || Number(item['total']) || 0,
        realized: Number(item['realized']) || 0,
        year: 2026,
        skpdCode: item['Kode SKPD'],
        skpdName: item['Nama SKPD'],
        programCode: item['Kode Program'],
        programName: item['Nama Program'],
        kegiatanCode: item['Kode Kegiatan'],
        kegiatanName: item['Nama Kegiatan'],
        subKegiatanCode: item['Kode Sub Kegiatan'],
        subKegiatanName: item['Nama Sub Kegiatan'],
        rekeningCode: item['Kode Rekening'],
        rekeningName: item['Nama Rekening'],
      };
    });
    setBudgets(prev => [...mappedData, ...prev]);
  };

  const handleImportTransactions = (data: any[]) => {
    const mappedData: Transaction[] = data.map((item, idx) => {
      const opdMatch = OPDS.find(o => o.code === item['Kode SKPD']);
      
      return {
        id: `imp-t-${Date.now()}-${idx}`,
        opdId: opdMatch ? opdMatch.id : (item['Kode SKPD'] || item['opdId'] || 'all'),
        date: item['Tanggal'] || item['date'] || new Date().toISOString().split('T')[0],
        description: item['Nama Rekening'] || item['Nama Sub Kegiatan'] || item['description'] || 'Transaksi Baru',
        amount: Number(item['Jumlah']) || Number(item['amount']) || 0,
        type: item['tipe'] === 'income' ? 'income' : 'expense',
        category: item['Nama Rekening'] || item['category'] || 'Umum'
      };
    });
    setTransactions(prev => [...mappedData, ...prev]);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard selectedOPD={selectedOPD} budgets={budgets} transactions={transactions} />;
      case 'budget':
        return <BudgetTable selectedOPD={selectedOPD} budgets={budgets} onImport={handleImportBudgets} />;
      case 'transactions':
        return <TransactionTable selectedOPD={selectedOPD} transactions={transactions} onImport={handleImportTransactions} />;
      case 'reports':
        return (
          <div className="flex items-center justify-center min-h-[60vh] text-slate-400">
            <div className="text-center italic">
              Modul Laporan sedang dalam pengembangan...
            </div>
          </div>
        );
      default:
        return <Dashboard selectedOPD={selectedOPD} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden font-sans selection:bg-cyan-500/30 selection:text-white p-2">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <Header 
          selectedOPD={selectedOPD} 
          onOPDChange={setSelectedOPD} 
          title={getTitle()} 
        />
        
        <main className="flex-1 overflow-y-auto px-5 py-5 scrollbar-hide">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentView}-${selectedOPD}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="min-h-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
