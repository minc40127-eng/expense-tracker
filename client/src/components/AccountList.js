import React from 'react';
import { getCategoryMark } from './categories';
import './AccountList.css';

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

function formatMoney(n) {
  return n.toLocaleString('zh-Hant-TW');
}

export default function AccountList({ accounts, onDelete, deletingId }) {
  if (accounts.length === 0) {
    return (
      <div className="account-list-empty">
        <p className="empty-title">還沒有任何記錄</p>
        <p className="empty-subtitle">用上面的表單新增第一筆收入或支出吧</p>
      </div>
    );
  }

  return (
    <ul className="account-list">
      {accounts.map((a) => (
        <li key={a._id} className="account-row">
          <span className={`account-mark account-mark--${a.type}`}>
            {getCategoryMark(a.category)}
          </span>

          <div className="account-info">
            <span className="account-category">{a.category}</span>
            {a.note && <span className="account-note">{a.note}</span>}
          </div>

          <span className="account-date">{formatDate(a.date)}</span>

          <span className={`account-amount account-amount--${a.type}`}>
            {a.type === 'income' ? '+' : '−'} ${formatMoney(a.amount)}
          </span>

          <button
            type="button"
            className="account-delete"
            onClick={() => onDelete(a._id)}
            disabled={deletingId === a._id}
            aria-label={`刪除這筆 ${a.category} ${a.amount} 元的記錄`}
          >
            {deletingId === a._id ? '…' : '刪除'}
          </button>
        </li>
      ))}
    </ul>
  );
}
