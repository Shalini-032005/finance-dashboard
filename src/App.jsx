import { useFinance } from './context/FinanceContext';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Insights from './pages/Insights';

const pages = {
  dashboard:    Dashboard,
  transactions: Transactions,
  insights:     Insights,
};

export default function App() {
  const { state } = useFinance();
  const Page = pages[state.activePage] ?? Dashboard;

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-950 font-sans">
      {/* Sidebar — desktop only */}
      <Sidebar />

      {/* Main column */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto">
          <Page />
        </main>
      </div>
    </div>
  );
}
