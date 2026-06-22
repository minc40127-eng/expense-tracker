const jwt = require('jsonwebtoken');

// 這個中介層會檢查請求是否帶有有效的 JWT token
// 沒有 token 或 token 無效/過期 -> 一律回傳 401，並擋下請求（不會往下執行）
function auth(req, res, next) {
  const authHeader = req.headers.authorization; // 格式應為 "Bearer <token>"

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: '未登入或缺少授權資訊，請重新登入' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId; // 把解出來的使用者 id 存到 req，後續路由可以用
    next();
  } catch (err) {
    return res.status(401).json({ message: '登入已過期或 token 無效，請重新登入' });
  }
}

module.exports = auth;
