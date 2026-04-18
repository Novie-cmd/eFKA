/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { OPD, Budget, Transaction } from './types';

export const OPDS: OPD[] = [
  { id: 'all', name: 'SELURUH OPD', code: '0.0.0' },
  { id: 'disdik', name: 'Dinas Pendidikan', code: '1.0.1' },
  { id: 'dinkes', name: 'Dinas Kesehatan', code: '1.0.2' },
  { id: 'pupr', name: 'Dinas PUPR', code: '1.0.3' },
  { id: 'dishub', name: 'Dinas Perhubungan', code: '1.0.4' },
  { id: 'sekretariat', name: 'Sekretariat Daerah', code: '1.0.0' },
];

export const BUDGET_CATEGORIES = [
  'Belanja Pegawai',
  'Belanja Barang & Jasa',
  'Belanja Modal',
  'Belanja Tidak Terduga',
  'Belanja Transfer',
];

export const MOCK_BUDGETS: Budget[] = [
  { id: 'b1', opdId: 'disdik', category: 'Belanja Pegawai', total: 50000000000, realized: 25000000000, year: 2026 },
  { id: 'b2', opdId: 'disdik', category: 'Belanja Barang & Jasa', total: 15000000000, realized: 6000000000, year: 2026 },
  { id: 'b3', opdId: 'dinkes', category: 'Belanja Pegawai', total: 40000000000, realized: 20000000000, year: 2026 },
  { id: 'b4', opdId: 'pupr', category: 'Belanja Modal', total: 120000000000, realized: 45000000000, year: 2026 },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', opdId: 'disdik', date: '2026-04-01', description: 'Gaji Pegawai April', amount: 4500000000, type: 'expense', category: 'Belanja Pegawai' },
  { id: 't2', opdId: 'pupr', date: '2026-04-05', description: 'Pembangunan Jembatan', amount: 12000000000, type: 'expense', category: 'Belanja Modal' },
  { id: 't3', opdId: 'dinkes', date: '2026-04-10', description: 'Pengadaan Vaksin', amount: 2500000000, type: 'expense', category: 'Belanja Barang & Jasa' },
  { id: 't4', opdId: 'sekretariat', date: '2026-04-12', description: 'Operasional Kantor', amount: 500000000, type: 'expense', category: 'Belanja Barang & Jasa' },
  { id: 't5', opdId: 'all', date: '2026-04-15', description: 'Pendapatan PAD', amount: 25000000000, type: 'income', category: 'Pendapatan' },
];
