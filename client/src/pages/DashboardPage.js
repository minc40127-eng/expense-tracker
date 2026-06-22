import React, { useEffect, useState, useCallback } from 'react';
import { api } from '../api/api';
import { useAuth } from '../context/AuthContext';
import SummaryCards from '../components/SummaryCards';
import AccountForm from '../components/AccountForm';
import AccountList from '../components/AccountList';
import './DashboardPage.css';

export default function DashboardPage() {
  const { username, logout } = useAuth();
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const loadAccounts = useCallback(async () => {
    setError('');
    try {
      const data = await api.getAccounts();
      setAccounts(data);
    } catch (err) {
      if (err.status === 401) {
        // token 過期或無效，導回登入頁（這是雙重防護之一，後端也會擋）
        logout();
      } else {
        setError('讀取記錄失敗，請重新整理再試一次');
      }
    } finally {
      setLoading(false);
    }
  }, [logout]);

  useEffect(() => {
    loadAccounts();
  }, [loadAccounts]);

  // 新增：成功後直接把新項目插入現有 state，畫面局部更新，不重新整理頁面
  async function handleAdd(payload) {
    const created = await api.addAccount(payload);
    setAccounts((prev) => [created, ...prev]);
  }

  // 刪除：成功後直接從 state 移除，畫面局部更新
  async function handleDelete(id) {
    setDeletingId(id);
    try {
      await api.deleteAccount(id);
      setAccounts((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      setError(err.message || '刪除失敗，請再試一次');
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">記帳本 · LEDGER</p>
          <h1 className="dashboard-title">{username} 的帳本</h1>
        </div>
        <button type="button" className="logout-btn" onClick={logout}>
          登出
        </button>
      </header>

      <main className="dashboard-main">
        <SummaryCards accounts={accounts} />

        <section className="dashboard-section">
          <h2 className="section-title">新增一筆</h2>
          <AccountForm onAdd={handleAdd} />
        </section>

        <section className="dashboard-section">
          <h2 className="section-title">所有記錄</h2>
          {error && <p className="dashboard-error" role="alert">{error}</p>}
          {loading ? (
            <p className="dashboard-loading">載入中…</p>
          ) : (
            <AccountList
              accounts={accounts}
              onDelete={handleDelete}
              deletingId={deletingId}
            />
          )}
        </section>
      </main>
    </div>
  );
}
