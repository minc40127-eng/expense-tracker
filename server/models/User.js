const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 3,
    },
    password: {
      type: String,
      required: true, // 這裡存的是 bcrypt 雜湊後的字串，絕對不是明文
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
