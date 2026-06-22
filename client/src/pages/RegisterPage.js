import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/api';
import './AuthPages.css';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    // 加分項：前端密碼長度限制，少於 6 個字直接擋下，不送出請求
    if (password.length < 6) {
      setError('密碼長度至少需要 6 個字，請重新輸入');
      return;
    }

    if (password !== confirmPassword) {
      setError('兩次輸入的密碼不一致');
      return;
    }

    setLoading(true);
    try {
      await api.register(username, password);
      setSuccess('註冊成功！正在前往登入頁…');
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setError(err.message || '註冊失敗，請再試一次');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <p className="auth-eyebrow">記帳本 · LEDGER</p>
        <h1 className="auth-title">建立新帳本</h1>
        <p className="auth-subtitle">註冊一個帳號，開始記錄你的收入與支出</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label className="auth-label">
            帳號
            <input
              className="auth-input"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              minLength={3}
              autoComplete="username"
              placeholder="至少 3 個字元"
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
              autoComplete="new-password"
              placeholder="至少 6 個字元"
            />
          </label>

          <label className="auth-label">
            確認密碼
            <input
              className="auth-input"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              autoComplete="new-password"
              placeholder="再輸入一次密碼"
            />
          </label>

          {error && <p className="auth-error" role="alert">{error}</p>}
          {success && <p className="auth-success" role="status">{success}</p>}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? '註冊中…' : '註冊'}
          </button>
        </form>

        <p className="auth-footer">
          已經有帳號了？<Link to="/login" className="auth-link">前往登入</Link>
        </p>
      </div>
    </div>
  );
}
