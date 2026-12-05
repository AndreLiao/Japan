# 東京散策 PWA

純前端、免建置工具的東京旅行儀表板，可部署至 GitHub Pages。行程、花費與行李清單保存在使用者自己的瀏覽器；不需要伺服器或 API 金鑰。

每日天氣預報透過 Open-Meteo 在開啟頁面時自動更新，並暫存在本機瀏覽器；離線或更新失敗時會顯示內建的最近一次預報快照。預報可能隨時間變動。

每日行程也包含交通路線與成人 IC 票價概算、可勾選並本機保存的分日購物清單，以及以內嵌 SVG 繪製的景點小插圖。交通班次與票價可能調整，卡片提供即時地圖查詢連結。

跑步頁使用 OpenStreetMap 底圖疊加 GPX 完整 GPS 軌跡，包含皇居外苑環線、淺草小貓、晴空塔與隅田川路線，並提供原始 GPX 下載。底圖圖磚需連線載入；離線時仍可查看完整軌跡和已快取的 GPX 檔。

## 部署到 GitHub Pages

1. 將這個資料夾內容推送到 GitHub repository 的 `main` 分支。
2. 在 repository 開啟 **Settings → Pages**，將 **Build and deployment → Source** 設為 **GitHub Actions**。
3. 推送到 `main` 後，`Deploy static PWA to GitHub Pages` 工作流程會自動部署。也可以在 **Actions** 頁面手動執行。
4. 等待部署完成，從 **Settings → Pages** 開啟網站網址。

此網站使用相對路徑，因此支援 `https://<帳號>.github.io/<repository>/` 這類 project pages 網址。若 repository 的預設分支不是 `main`，請同步修改 `.github/workflows/deploy-pages.yml` 中觸發部署的分支名稱。

## 本機預覽

需透過本機 HTTP 伺服器預覽（PWA 離線功能不支援直接以 `file://` 開啟）。在專案資料夾執行：

```powershell
python -m http.server 8000
```

接著開啟 <http://localhost:8000>。

## 專案結構

- `index.html`、`styles.css`：繁體中文響應式介面
- `app.js`、`data.js`、`storage.js`：互動、預設行程與本機儲存
- `routes/`：皇居外苑、淺草小貓、晴空塔與隅田川完整 GPX 路線
- `manifest.webmanifest`、`icons/`：PWA 安裝資訊與圖示
- `sw.js`：Service Worker 與離線快取
- `.github/workflows/deploy-pages.yml`：GitHub Pages 自動部署
