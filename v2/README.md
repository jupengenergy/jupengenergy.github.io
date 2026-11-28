# 聚鵬能源 × 星曜翔能源 — 公司網站

依據 `intro.pptx` 介紹內容實作的靜態公司網站，可架設於 **GitHub Pages**。

## 功能

- 響應式設計（手機／平板／桌面）
- 互動式**租金試算器**（20 年收益概估 + 柱狀圖，模型與 PPT 第 19 頁試算表一致：線性衰減、6–15% 租金回饋）
- 服務流程、屋頂雙層防護結構、ESG、智慧維運、施工流程（浪板平鋪型／RC 鋼構型分頁）、實務案例、FAQ 手風琴
- SEO meta、Open Graph、`robots.txt`、`sitemap.xml`、404 頁面

## 架設到 GitHub Pages

1. 將本資料夾推送到 GitHub repository（例如 `jpenergy-local`）：

   ```bash
   git init
   git add -A
   git commit -m "Initial company website"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/jpenergy-local.git
   git push -u origin main
   ```

2. 到 GitHub repository → **Settings** → **Pages**：
   - *Build and deployment* → Source 選 **Deploy from a branch**
   - Branch 選 `main`，Folder 選 `/ (root)`，按 Save

3. 約一分鐘後網站即上線：
   `https://<你的帳號>.github.io/jpenergy-local/`

> 若想使用自訂網域（如 `www.jpenergy.com.tw`），在 Pages 設定中填入 *Custom domain*，
> 並到 DNS 加 `CNAME` 紀錄指向 `<你的帳號>.github.io`。

## 上線前請替換的佔位內容

| 位置 | 說明 |
|---|---|
| `index.html` → 聯繫我們區塊 | 服務專線、電子信箱（目前為佔位） |
| `js/main.js` → `CONTACT_EMAIL` | 正式聯絡信箱（表單預設以 mailto 送出） |
| `js/main.js` → `FORM_ENDPOINT` | 若要用免後端表單服務（如 [Formspree](https://formspree.io)），填入 endpoint 即自動改用 POST 送出 |
| `robots.txt` / `sitemap.xml` / `index.html` og:image | 正式網址 |

## 目錄結構

```
├── index.html          # 主頁面（單頁式）
├── 404.html            # GitHub Pages 404 頁
├── css/style.css       # 樣式
├── js/main.js          # 互動腳本（導覽、試算器、表單）
├── assets/img/         # 圖片（由 intro.pptx 抽出並縮小）
├── favicon.svg
├── robots.txt
└── sitemap.xml
```
