/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface OPD {
  id: string;
  name: string;
  code: string;
}

export interface Budget {
  id: string;
  opdId: string;
  category: string;
  total: number;
  realized: number;
  year: number;
}

export interface Transaction {
  id: string;
  opdId: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
}

export type View = 'dashboard' | 'budget' | 'transactions' | 'reports';
