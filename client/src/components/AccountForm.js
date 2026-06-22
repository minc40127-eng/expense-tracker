import React, { useState } from 'react';
import { CATEGORIES } from './categories';
import './AccountForm.css';

export default function AccountForm({ onAdd }) {
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('餐飲');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const numericAmount = Number(amount);
    if (!amount || Number.isNaN(numericAmount) || numericAmount <= 0) {
      setError('請輸入大於 0 的金額');
      return;
    }

    setSubmitting(true);
    try {
      await onAdd({ type, category, amount: numericAmount, note });
      // 成功後重置表單，方便連續輸入
      setAmount('');
      setNote('');
    } catch (err) {
      setError(err.message || '新增失敗，請再試一次');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="account-form" onSubmit={handleSubmit}>
      <div className="form-type-toggle" role="radiogroup" aria-label="收支類型">
        <button
          type="button"
          className={`type-btn ${type === 'expense' ? 'type-btn--active type-btn--expense' : ''}`}
          onClick={() => setType('expense')}
          aria-pressed={type === 'expense'}
        >
          支出
        </button>
        <button
          type="button"
          className={`type-btn ${type === 'income' ? 'type-btn--active type-btn--income' : ''}`}
          onClick={() => setType('income')}
          aria-pressed={type === 'income'}
        >
          收入
        </button>
      </div>

      <div className="form-row">
        <label className="form-field">
          <span className="form-field-label">分類</span>
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </label>

        <label className="form-field">
          <span className="form-field-label">金額</span>
          <input
            className="form-input"
            type="number"
            min="1"
            step="1"
            inputMode="decimal"
            placeholder="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>
      </div>

      <label className="form-field">
        <span className="form-field-label">備註（選填）</span>
        <input
          className="form-input"
          type="text"
          placeholder="例如：和朋友吃飯"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={60}
        />
      </label>

      {error && <p className="form-error" role="alert">{error}</p>}

      <button className="form-submit" type="submit" disabled={submitting}>
        {submitting ? '新增中…' : '＋ 新增一筆'}
      </button>
    </form>
  );
}
