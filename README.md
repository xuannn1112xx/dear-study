# Dear Study｜個人學習管理 Dashboard

這是一個以 **React + Tailwind CSS + shadcn/ui 元件結構**製作的個人學習管理網站。

## 最簡單的啟動方式（Windows）

1. 先確認已安裝 Node.js。
2. 將 ZIP 解壓縮。
3. 打開 `Dear_Study_Ready` 資料夾。
4. **雙擊 `啟動 Dear Study.bat`**。
5. 第一次啟動會自動安裝套件，完成後瀏覽器會開啟網站。

如果瀏覽器沒有自動開啟，請看黑色視窗顯示的網址，通常是 `http://localhost:5173`。黑色視窗要保持開啟，關閉它會停止本機網站。

## 功能

- Dashboard 學習統計與每週學習圖表
- 三個預設科目，可新增科目及切換
- 任務新增、編輯、刪除、完成狀態與篩選
- 番茄鐘：25 分鐘專注／5 分鐘休息，可開始、暫停、重設
- 筆記新增、編輯、刪除、關鍵字搜尋與科目篩選
- Light／Dark 深淺模式
- Responsive 桌機、平板、手機版面
- 任務、科目、筆記及主題儲存在瀏覽器 localStorage

## 技術

- React + Vite
- Tailwind CSS
- shadcn/ui 可修改元件模式（Button、Card、Badge、Input、Textarea、Tabs、Dialog）
- Radix UI primitives
- Lucide React icons

## 開發者指令（不需要一般使用者操作）

```bash
npm install
npm run dev
npm run build
```

## 部署

GitHub 儲存庫可連接 Vercel，Build Command 為 `npm run build`，Output Directory 為 `dist`。
