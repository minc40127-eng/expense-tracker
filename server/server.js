require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const accountRoutes = require('./routes/accounts');

const app = express();

app.use(cors());
app.use(express.json());

// API 路由
app.use('/api/auth', authRoutes);
app.use('/api/accounts', accountRoutes);

// 連線 MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB 連線成功'))
  .catch((err) => console.error('❌ MongoDB 連線失敗：', err.message));

// 生產環境：把 React build 出來的靜態檔案一起服務
// 這樣 Render 上只需要部署這一個 Web Service，前後端同源，不用處理跨域問題
const clientBuildPath = path.join(__dirname, '..', 'client', 'build');
app.use(express.static(clientBuildPath));

app.get('*', (req, res) => {
  // 任何非 /api 開頭的路徑都導回 React 的 index.html，讓前端 router 接手
  res.sendFile(path.join(clientBuildPath, 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 伺服器啟動，監聽埠號 ${PORT}`);
});
