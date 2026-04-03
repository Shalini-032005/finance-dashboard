import { LayoutDashboard, ArrowLeftRight, Lightbulb, ChevronRight } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

const navItems = [
  { id: 'dashboard',    label: 'Dashboard',    icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights',     label: 'Insights',     icon: Lightbulb },
];

export default function Sidebar({ mobile = false, onClose }) {
  const { state, dispatch } = useFinance();

  function navigate(id) {
    dispatch({ type: 'SET_PAGE', payload: id });
    if (onClose) onClose();
  }

  return (
    <aside className={`${mobile ? 'w-full' : 'w-64 hidden lg:flex'} flex-col bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 h-full`}>
      {/* Logo */}
      <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center">
            <span className="text-white font-black text-sm">F</span>
          </div>
          <span className="font-bold text-lg text-gray-900 dark:text-white tracking-tight">Fintrack</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ id, label, icon: Icon }) => {
          const active = state.activePage === id;
          return (
            <button
              key={id}
              onClick={() => navigate(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 group ${
                active
                  ? 'bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? 'text-brand-500' : 'text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300'}`} />
              <span className="flex-1 text-left">{label}</span>
              {active && <ChevronRight className="w-4 h-4 text-brand-400" />}
            </button>
          );
        })}
      </nav>

      {/* Role badge */}
      <div className="px-5 py-4 border-t border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs font-bold">
            {state.role === 'admin' ? 'A' : 'V'}
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 capitalize">{state.role}</p>
            <p className="text-[10px] text-gray-400">{state.role === 'admin' ? 'Full access' : 'Read only'}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
