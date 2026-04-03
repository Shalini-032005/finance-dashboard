import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import {
  computeSummary,
  computeMonthlyTrend,
  computeCategoryBreakdown,
  getHighestSpendingCategory,
  getMonthlyInsights,
  applyFilters,
} from '../utils';

export function useSummary() {
  const { state } = useFinance();
  return useMemo(() => computeSummary(state.transactions), [state.transactions]);
}

export function useMonthlyTrend() {
  const { state } = useFinance();
  return useMemo(() => computeMonthlyTrend(state.transactions), [state.transactions]);
}

export function useCategoryBreakdown() {
  const { state } = useFinance();
  return useMemo(() => computeCategoryBreakdown(state.transactions), [state.transactions]);
}

export function useInsights() {
  const { state } = useFinance();
  return useMemo(() => ({
    highest: getHighestSpendingCategory(state.transactions),
    insights: getMonthlyInsights(state.transactions),
  }), [state.transactions]);
}

export function useFilteredTransactions() {
  const { state } = useFinance();
  return useMemo(() => applyFilters(state.transactions, state.filters), [state.transactions, state.filters]);
}
