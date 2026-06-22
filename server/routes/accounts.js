const express = require('express');
const Account = require('../models/Account');
const auth = require('../middleware/auth');

const router = express.Router();

// 這個路由底下所有 API，都必須先通過 auth 驗證才能進來
// 沒登入 -> auth 中介層會直接回 401，不會執行到下面的邏輯
router.use(auth);

// 取得目前登入使用者的所有記帳資料（資料隔離：只查 user = req.userId 的資料）
router.get('/', async (req, res) => {
  try {
    const accounts = await Account.find({ user: req.userId }).sort({ date: -1 });
    res.json(accounts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: '伺服器錯誤，請稍後再試' });
  }
});

// 新增一筆記帳資料
router.post('/', async (req, res) => {
  try {
    const { type, category, amount, note, date } = req.body;

    if (!type || !amount) {
      return res.status(400).json({ message: '請提供類型與金額' });
    }
    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({ message: '類型必須是 income 或 expense' });
    }
    if (Number(amount) <= 0) {
      return res.status(400).json({ message: '金額必須大於 0' });
    }

    const newAccount = new Account({
      user: req.userId, // 綁定目前登入的使用者
      type,
      category: category || '其他',
      amount,
      note,
      date: date || Date.now(),
    });

    await newAccount.save();
    res.status(201).json(newAccount);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: '伺服器錯誤，請稍後再試' });
  }
});

// 刪除一筆記帳資料（只能刪除自己的，不能刪別人的）
router.delete('/:id', async (req, res) => {
  try {
    const account = await Account.findOne({ _id: req.params.id, user: req.userId });

    if (!account) {
      // 找不到，或這筆資料不屬於這個使用者 -> 一律回 404，避免洩漏其他使用者資料是否存在
      return res.status(404).json({ message: '找不到這筆資料' });
    }

    await Account.deleteOne({ _id: req.params.id });
    res.json({ message: '刪除成功' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: '伺服器錯誤，請稍後再試' });
  }
});

module.exports = router;
