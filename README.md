# 記帳本 Ledger

全端記帳網站，使用 React + Express + MongoDB + JWT 製作的單頁應用程式（SPA）。

## 功能

- 註冊 / 登入 / 登出（密碼使用 bcrypt 加密，JWT 驗證身份）
- 記帳：新增、刪除、只能看到自己的資料（帳號資料隔離）
- 自動計算總收入、總支出、資產剩餘金額
- 記帳可選擇分類標籤（餐飲、交通、娛樂、購物、醫療、薪資、其他）
- 註冊時密碼少於 6 個字會被前端擋下
- 新增 / 刪除記帳資料時畫面局部更新，不會整頁重新整理

## 技術架構

```
expense-tracker/
├── server/              後端 (Express + MongoDB + JWT)
│   ├── models/          User、Account 資料模型
│   ├── routes/          /api/auth、/api/accounts
│   ├── middleware/      JWT 驗證中介層
│   └── server.js        主程式入口
├── client/              前端 (React, SPA)
│   └── src/
│       ├── pages/       登入頁、註冊頁、記帳主頁
│       ├── components/  表單、列表、總覽卡片
│       ├── context/     全站登入狀態管理
│       └── api/         封裝對後端的 API 請求
└── package.json         根目錄指令，給 Render 部署用
```

---

## 第一步：本機測試（建議先做，確認沒問題再上傳）

### 1. 申請 MongoDB Atlas 免費資料庫

1. 前往 https://www.mongodb.com/cloud/atlas/register 申請帳號
2. 建立一個免費叢集（Free Tier / M0）
3. 在 "Database Access" 建立一個資料庫使用者，記下帳號密碼  webpage_20  1fwxvSMQIZpvqtcS
4. 在 "Network Access" 新增 `0.0.0.0/0`（允許所有 IP，方便 Render 連線）
5. 點選 "Connect" → "Drivers"，複製連線字串，格式像這樣：
   ```
   mongodb+srv://webpage_20:1fwxvSMQIZpvqtcS@xxxx.mongodb.net/?retryWrites=true&w=majority
   ```
   記得把 `<username>` 和 `<password>` 換成你剛剛建立的帳密，並在網址後面加上資料庫名稱，例如 `/expense-tracker`：
   ```
   mongodb+srv://myuser:mypassword@xxxx.mongodb.net/expense-tracker?retryWrites=true&w=majority
   ```

### 2. 設定後端環境變數

```bash
cd server
cp .env.example .env
```

打開 `server/.env`，貼上你的 MongoDB 連線字串，並設定一個 JWT 密鑰（隨意打一串夠長的亂碼字串）：

```
MONGO_URI=mongodb+srv://myuser:mypassword@xxxx.mongodb.net/expense-tracker?retryWrites=true&w=majority
JWT_SECRET=任意一段你自己想的長亂碼
PORT=5000
```

### 3. 安裝套件並啟動

開兩個終端機視窗：

**終端機 1（後端）：**
```bash
cd server
npm install
npm start
```
看到 `✅ MongoDB 連線成功` 和 `🚀 伺服器啟動，監聽埠號 5000` 就代表成功。

**終端機 2（前端）：**
```bash
cd client
npm install
npm start
```
瀏覽器會自動開啟 http://localhost:3000，這時就可以註冊帳號、登入、記帳測試了。

---

## 第二步：上傳到 GitHub（注意排除機密檔）

```bash
cd expense-tracker
git init
git add .
git status
```

執行 `git status` 後，**務必確認列表中沒有出現 `.env`、`node_modules`**。這個專案的 `.gitignore` 已經設定好排除規則，正常情況下不會看到它們。

確認沒問題後：

```bash
git commit -m "期末專題：記帳網站"
git branch -M main
git remote add origin <你的 GitHub 倉庫網址>
git push -u origin main
```

上傳後，再去 GitHub 網頁上檢查一次檔案列表，確保沒有 `.env` 和 `node_modules` 資料夾。

---

## 第三步：部署到 Render

1. 前往 https://render.com 註冊／登入（可用 GitHub 帳號登入）
2. 點選 "New +" → "Web Service"
3. 選擇你剛剛推上去的 GitHub 倉庫
4. 設定如下：

   | 項目 | 設定值 |
   |------|--------|
   | Name | 自己取一個名字，例如 `my-expense-tracker` |
   | Region | Singapore（離台灣較近） |
   | Branch | main |
   | Root Directory | 留空（不要填，因為根目錄的 package.json 會處理 server 和 client） |
   | Build Command | `npm run build` |
   | Start Command | `npm start` |
   | Instance Type | Free |

5. 點選 "Advanced" 展開，新增環境變數（Environment Variables）：

   | Key | Value |
   |-----|-------|
   | `MONGO_URI` | 你的 MongoDB Atlas 連線字串 |
   | `JWT_SECRET` | 你的 JWT 密鑰（跟本機 .env 一樣的內容或重新打一個都可以） |

   **不要設定 PORT**，Render 會自動指定，後端程式碼已經用 `process.env.PORT` 處理好了。

6. 點選 "Create Web Service"，等待幾分鐘讓它自動執行 build 並部署
7. 部署完成後，會拿到一個網址，格式像 `https://my-expense-tracker.onrender.com`
8. 打開這個網址，測試完整流程：註冊 → 登入 → 記帳 → 登出

> 小提醒：Render 免費方案的服務閒置一段時間會進入休眠，第一次打開網址時可能要等 30 秒到 1 分鐘才會喚醒，這是正常現象。

---

## 評分標準對應檢查清單

- [x] 密碼加密：bcrypt 雜湊，存入資料庫的密碼欄位是 `$2a$` 或 `$2b$` 開頭的 60 碼字串
- [x] 未登入安全攔截：直接訪問 `/api/accounts` 沒帶 token 會回傳 `401`
- [x] 帳號資料隔離：每筆記帳資料都綁定 `user` 欄位，查詢時只抓自己的資料
- [x] SPA 局部更新：新增/刪除都是用 React state 更新，沒有 `window.location.reload()`
- [x] GitHub 排除機密檔：`.gitignore` 已設定排除 `.env` 與 `node_modules`
- [x] 加分項【分類標籤】：記帳可選擇 餐飲/交通/娛樂/購物/醫療/薪資/其他
- [x] 加分項【自動計算】：總收入、總支出、資產剩餘金額即時計算顯示
- [x] 加分項【密碼長度限制】：註冊密碼少於 6 字前端會跳出警告並阻擋送出
