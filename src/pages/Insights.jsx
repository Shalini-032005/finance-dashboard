import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid,
} from 'recharts';
import { useInsights, useMonthlyTrend, useCategoryBreakdown } from '../hooks';
import { formatCurrency } from '../utils';
import { CATEGORY_COLORS } from '../data/transactions';
import { Lightbulb, TrendingUp, TrendingDown, Award } from 'lucide-react';

function InsightCard({ text, icon: Icon, color }) {
  return (
    <div className={`flex items-start gap-3 p-4 rounded-xl border ${color} animate-slide-up`}>
      <Icon className="w-5 h-5 mt-0.5 shrink-0" />
      <p className="text-sm leading-relaxed">{text}</p>
    </div>
  );
}

const insightColors = [
  'border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-300',
  'border-sky-200  dark:border-sky-800  bg-sky-50  dark:bg-sky-900/20  text-sky-800  dark:text-sky-300',
  'border-violet-200 dark:border-violet-800 bg-violet-50 dark:bg-violet-900/20 text-violet-800 dark:text-violet-300',
];

const insightIcons = [Lightbulb, TrendingUp, TrendingDown];

function CustomBarTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-3 shadow-xl text-xs">
      <p className="font-semibold text-gray-700 dark:text-gray-200 mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.fill }}>{p.name}: {formatCurrency(p.value)}</p>
      ))}
    </div>
  );
}

export default function Insights() {
  const { highest, insights } = useInsights();
  const monthly = useMonthlyTrend();
  const categories = useCategoryBreakdown();

  return (
    <div className="p-4 md:p-6 space-y-6 animate-fade-in">
      {/* Auto insights */}
      <div>
        <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-amber-500" /> Smart Insights
        </h2>
        {insights.length === 0 ? (
          <p className="text-sm text-gray-400">Not enough data yet.</p>
        ) : (
          <div className="space-y-2">
            {insights.map((text, i) => (
              <InsightCard key={i} text={text} icon={insightIcons[i % insightIcons.length]} color={insightColors[i % insightColors.length]} />
            ))}
          </div>
        )}
      </div>

      {/* Top spending category */}
      {highest && (
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800 shadow-sm">
          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <Award className="w-4 h-4 text-brand-500" /> Highest Spending Category
          </h2>
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-lg"
              style={{ background: CATEGORY_COLORS[highest.name] }}
            >
              {highest.name[0]}
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{highest.name}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-mono">{formatCurrency(highest.value)} total spent</p>
            </div>
          </div>
        </div>
      )}

      {/* Monthly income vs expense bar chart */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800 shadow-sm">
        <h2 className="text-base font-bold text-gray-900 dark:text-white mb-4">Monthly Income vs Expenses</h2>
        {monthly.length === 0 ? (
          <div className="h-40 flex items-center justify-center text-gray-400">No data</div>
        ) : (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthly} margin={{ top: 4, right: 8, bottom: 0, left: 8 }} barCategoryGap="35%">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.5} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomBarTooltip />} />
              <Legend />
              <Bar dataKey="income"  fill="#22c55e" radius={[6,6,0,0]} name="Income"   />
              <Bar dataKey="expense" fill="#ef4444" radius={[6,6,0,0]} name="Expenses" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Category breakdown list */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800 shadow-sm">
        <h2 className="text-base font-bold text-gray-900 dark:text-white mb-4">Category Breakdown</h2>
        {categories.length === 0 ? (
          <p className="text-sm text-gray-400">No expense data.</p>
        ) : (
          <div className="space-y-3">
            {categories.sort((a,b)=>b.value-a.value).map(cat => {
              const total = categories.reduce((s,c)=>s+c.value,0);
              const pct = Math.round((cat.value / total) * 100);
              return (
                <div key={cat.name}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: cat.color }} />
                      {cat.name}
                    </span>
                    <span className="font-mono text-gray-500 dark:text-gray-400">{formatCurrency(cat.value)} <span className="text-gray-400">({pct}%)</span></span>
                  </div>
                  <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%`, background: cat.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
