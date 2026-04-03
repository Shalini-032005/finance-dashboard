# Finance Dashboard UI

A production-quality Finance Dashboard built with **React + Vite + Tailwind CSS + Recharts**.

## Features

- **Dashboard Overview** — Summary cards (Balance, Income, Expenses), Balance trend line chart, Spending pie chart
- **Transactions** — Searchable, filterable, sortable table with add/edit/delete (Admin only)
- **Insights** — Smart auto-computed insights, category breakdown with progress bars, monthly bar chart
- **Role-Based UI** — Admin (full access) vs Viewer (read-only) toggle
- **Dark / Light Mode** — Toggle with persistence
- **Export CSV** — Download all transactions as a CSV file
- **localStorage Persistence** — Data survives page refreshes

## Tech Stack

| Layer         | Library                   |
|---------------|---------------------------|
| Framework     | React 18 + Vite 5         |
| Styling       | Tailwind CSS 3            |
| Charts        | Recharts 2                |
| Icons         | Lucide React              |
| State         | Context API + useReducer  |
| Persistence   | localStorage              |

## Folder Structure

```
src/
├── components/        # Reusable UI components
│   ├── BalanceChart.jsx
│   ├── Sidebar.jsx
│   ├── SpendingChart.jsx
│   ├── SummaryCard.jsx
│   ├── Topbar.jsx
│   └── TransactionModal.jsx
├── context/
│   └── FinanceContext.jsx   # Global state (Context API + useReducer)
├── data/
│   └── transactions.js      # 35 mock transactions + category config
├── hooks/
│   └── index.js             # Custom hooks (useSummary, useInsights, etc.)
├── pages/
│   ├── Dashboard.jsx
│   ├── Insights.jsx
│   └── Transactions.jsx
├── utils/
│   └── index.js             # formatCurrency, CSV export, compute helpers
├── App.jsx
├── main.jsx
└── index.css
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

## Role Switching

Use the **Admin / Viewer** dropdown in the top-right header:
- **Admin** — Can add, edit, and delete transactions
- **Viewer** — Read-only mode; add/edit/delete buttons are hidden

## Resetting Data

Open browser DevTools → Application → Local Storage → delete the `finance_dashboard_data` key and refresh to restore mock data.
