const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// 註冊
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: '請輸入帳號與密碼' });
    }

    // 後端也做密碼長度檢查，雙重保險（前端也會擋）
    if (password.length < 6) {
      return res.status(400).json({ message: '密碼長度至少需要 6 個字' });
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(409).json({ message: '這個帳號已經被註冊過了' });
    }

    // 重點：密碼加密，絕對不能存明文
    // saltRounds = 10，bcrypt 雜湊後會是 $2a$ 或 $2b$ 開頭的 60 碼字串
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ username, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: '註冊成功，請登入' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: '伺服器錯誤，請稍後再試' });
  }
});

// 登入
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: '請輸入帳號與密碼' });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: '帳號或密碼錯誤' });
    }

    // 用 bcrypt.compare 比對明文密碼與資料庫中的雜湊值
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: '帳號或密碼錯誤' });
    }

    // 簽發 JWT token，內含使用者 id，7 天後過期
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    });

    res.json({
      message: '登入成功',
      token,
      username: user.username,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: '伺服器錯誤，請稍後再試' });
  }
});

module.exports = router;
