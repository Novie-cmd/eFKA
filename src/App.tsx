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
import { MOCK_BUDGETS, MOCK_TRANSACTIONS } from './constants';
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

  const handleImportBudgets = (data: Budget[]) => {
    // Add logic to validate or merge if needed
    setBudgets(prev => [...data, ...prev]);
  };

  const handleImportTransactions = (data: Transaction[]) => {
    setTransactions(prev => [...data, ...prev]);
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
