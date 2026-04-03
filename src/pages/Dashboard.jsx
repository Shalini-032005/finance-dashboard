import { useSummary } from '../hooks';
import SummaryCard from '../components/SummaryCard';
import BalanceChart from '../components/BalanceChart';
import SpendingChart from '../components/SpendingChart';

export default function Dashboard() {
  const { totalBalance, totalIncome, totalExpense } = useSummary();

  return (
    <div className="p-4 md:p-6 space-y-6 animate-fade-in">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard type="balance" value={totalBalance} />
        <SummaryCard type="income"  value={totalIncome}  />
        <SummaryCard type="expense" value={totalExpense} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        <div className="xl:col-span-3">
          <BalanceChart />
        </div>
        <div className="xl:col-span-2">
          <SpendingChart />
        </div>
      </div>
    </div>
  );
}
