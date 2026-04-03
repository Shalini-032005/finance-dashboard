import { CATEGORY_COLORS } from '../data/transactions';

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });
}

export function getMonthLabel(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
}

export function computeSummary(transactions) {
  const totalIncome  = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  return {
    totalIncome,
    totalExpense,
    totalBalance: totalIncome - totalExpense,
  };
}

export function computeMonthlyTrend(transactions) {
  const map = {};
  transactions.forEach(t => {
    const key = getMonthLabel(t.date);
    if (!map[key]) map[key] = { month: key, income: 0, expense: 0, balance: 0 };
    if (t.type === 'income')  map[key].income  += t.amount;
    if (t.type === 'expense') map[key].expense += t.amount;
  });
  return Object.values(map).map(m => ({ ...m, balance: m.income - m.expense }));
}

export function computeCategoryBreakdown(transactions) {
  const map = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    map[t.category] = (map[t.category] || 0) + t.amount;
  });
  return Object.entries(map).map(([name, value]) => ({
    name, value: Math.round(value * 100) / 100,
    color: CATEGORY_COLORS[name] || '#6b7280',
  }));
}

export function getHighestSpendingCategory(transactions) {
  const breakdown = computeCategoryBreakdown(transactions);
  if (!breakdown.length) return null;
  return breakdown.reduce((a, b) => (a.value > b.value ? a : b));
}

export function getMonthlyInsights(transactions) {
  const months = computeMonthlyTrend(transactions);
  const latest = months[months.length - 1];
  const prev   = months[months.length - 2];
  const insights = [];

  if (latest) {
    const highest = getHighestSpendingCategory(
      transactions.filter(t => getMonthLabel(t.date) === latest.month)
    );
    if (highest) insights.push(`You spent the most on ${highest.name} (${formatCurrency(highest.value)}) this month.`);
    if (latest.expense > latest.income) {
      insights.push(`⚠️ Your expenses exceeded income by ${formatCurrency(latest.expense - latest.income)} this month.`);
    } else {
      insights.push(`✅ You saved ${formatCurrency(latest.income - latest.expense)} this month.`);
    }
    if (prev && latest.expense > prev.expense) {
      insights.push(`📈 Spending increased by ${formatCurrency(latest.expense - prev.expense)} vs last month.`);
    } else if (prev) {
      insights.push(`📉 Spending decreased by ${formatCurrency(prev.expense - latest.expense)} vs last month.`);
    }
  }
  return insights;
}

export function applyFilters(transactions, filters) {
  let result = [...transactions];
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(t =>
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    );
  }
  if (filters.category && filters.category !== 'All') {
    result = result.filter(t => t.category === filters.category);
  }
  result.sort((a, b) => {
    const dir = filters.sortDir === 'asc' ? 1 : -1;
    if (filters.sortBy === 'amount') return (a.amount - b.amount) * dir;
    return (new Date(a.date) - new Date(b.date)) * dir;
  });
  return result;
}

export function exportCSV(transactions) {
  const header = 'Date,Description,Category,Type,Amount\n';
  const rows = transactions.map(t =>
    `${t.date},"${t.description}",${t.category},${t.type},${t.amount}`
  ).join('\n');
  const blob = new Blob([header + rows], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'transactions.csv';
  a.click();
  URL.revokeObjectURL(url);
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}
