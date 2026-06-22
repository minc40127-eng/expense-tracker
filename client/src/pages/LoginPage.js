import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/api';
import { useAuth } from '../context/AuthContext';
import './AuthPages.css';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await api.login(username, password);
      login(data.token, data.username);
      navigate('/');
    } catch (err) {
      setError(err.message || '登入失敗，請再試一次');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <p className="auth-eyebrow">記帳本 · LEDGER</p>
        <h1 className="auth-title">歡迎回來</h1>
        <p className="auth-subtitle">登入你的帳本，繼續記錄每一筆收支</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label className="auth-label">
            帳號
            <input
              className="auth-input"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoComplete="username"
              placeholder="輸入你的帳號"
            />
          </label>

          <label className="auth-label">
            密碼
            <input
              className="auth-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              placeholder="輸入你的密碼"
            />
          </label>

          {error && <p className="auth-error" role="alert">{error}</p>}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? '登入中…' : '登入'}
          </button>
        </form>

        <p className="auth-footer">
          還沒有帳號？<Link to="/register" className="auth-link">前往註冊</Link>
        </p>
      </div>
    </div>
  );
}
