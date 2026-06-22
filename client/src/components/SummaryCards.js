import React, { useMemo } from 'react';
import './SummaryCards.css';

function formatMoney(n) {
  return n.toLocaleString('zh-Hant-TW');
}

export default function SummaryCards({ accounts }) {
  const { totalIncome, totalExpense, balance } = useMemo(() => {
    let income = 0;
    let expense = 0;
    for (const a of accounts) {
      if (a.type === 'income') income += a.amount;
      else expense += a.amount;
    }
    return { totalIncome: income, totalExpense: expense, balance: income - expense };
  }, [accounts]);

  return (
    <div className="summary-grid">
      <div className="summary-card">
        <span className="summary-label">總收入</span>
        <span className="summary-value summary-value--income">
          $ {formatMoney(totalIncome)}
        </span>
      </div>
      <div className="summary-card">
        <span className="summary-label">總支出</span>
        <span className="summary-value summary-value--expense">
          $ {formatMoney(totalExpense)}
        </span>
      </div>
      <div className="summary-card summary-card--balance">
        <span className="summary-label">資產剩餘金額</span>
        <span className={`summary-value ${balance >= 0 ? 'summary-value--income' : 'summary-value--expense'}`}>
          $ {formatMoney(balance)}
        </span>
      </div>
    </div>
  );
}
