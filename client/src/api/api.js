// 因為前後端部署在同一個 Render 服務上（同源），API 路徑直接用相對路徑 /api/...
// 本機開發時，React 開發伺服器(3000)會透過 package.json 的 "proxy" 設定轉發到後端(5000)
const API_BASE = '/api';

function getToken() {
  return localStorage.getItem('token');
}

async function request(path, { method = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await res.json();
  } catch (e) {
    // 沒有 body 也沒關係
  }

  if (!res.ok) {
    const error = new Error((data && data.message) || '發生未知錯誤');
    error.status = res.status;
    throw error;
  }

  return data;
}

export const api = {
  register: (username, password) =>
    request('/auth/register', { method: 'POST', body: { username, password } }),
  login: (username, password) =>
    request('/auth/login', { method: 'POST', body: { username, password } }),
  getAccounts: () => request('/accounts'),
  addAccount: (payload) => request('/accounts', { method: 'POST', body: payload }),
  deleteAccount: (id) => request(`/accounts/${id}`, { method: 'DELETE' }),
};
