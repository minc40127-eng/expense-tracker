const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true, // 每筆記帳資料都綁定使用者，這是資料隔離的關鍵
    },
    type: {
      type: String,
      enum: ['income', 'expense'], // 收入或支出
      required: true,
    },
    category: {
      type: String,
      enum: ['餐飲', '交通', '娛樂', '購物', '醫療', '薪資', '其他'],
      default: '其他',
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    note: {
      type: String,
      trim: true,
      default: '',
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Account', accountSchema);
