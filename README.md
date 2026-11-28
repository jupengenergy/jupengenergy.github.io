# 聚鵬能源 × 星曜翔能源官網

繁體中文靜態網站。網站入口為 `docs/index.html`，圖片與樣式位於 `docs/assets/`。無須編譯或安裝套件。

## 本機預覽

在儲存庫根目錄執行 `python3 -m http.server 8000 --directory docs`，再開啟 <http://localhost:8000>。

## GitHub Pages

正式網址為 <http://jpenergy.com.tw/>。發布時將 `docs/` 的內容放在 Pages 網站根目錄，讓首頁、`robots.txt` 與 `sitemap.xml` 都可直接存取。

## SEO 維護

- `docs/index.html` 包含搜尋摘要、canonical、社群分享資訊及 JSON-LD，公司資料依兩家公司各自的統編標記。分享圖 `docs/assets/social-preview.jpg` 裁自首頁示意圖。
- `docs/sitemap.xml` 列出正式首頁，`docs/robots.txt` 提供網站地圖位置。若正式網址變更，同步更新 canonical、社群連結、JSON-LD、網站地圖與 robots.txt。
- 部署後，使用正式網址的 Search Console 資源提交 `sitemap.xml`，再用網址審查確認首頁可檢索並查看索引狀態。

## 內容來源

太陽光電服務、團隊沿革、屋頂出租說明與施工案例取自 `intro.pptx`。施工相片取自簡報中的「屋頂平鋪型施工照」及「RC地面鋼構型施工照」。頁首標誌取自簡報中的「太陽能智慧維運服務」，瀏覽器分頁圖示取自簡報封面的金色齒輪徽記。首頁背景為示意圖，兩家公司的登記資訊取自下列公開資料。

- [聚鵬能源有限公司商工登記](https://findbiz.nat.gov.tw/fts/company/50915036)
- [星曜翔能源有限公司商工登記](https://findbiz.nat.gov.tw/fts/company/91016282)
- [經濟部公司設立登記事業項目清冊](https://serv.gcis.nat.gov.tw/pub/cmpy/reportAction.do?fileName=376570000Asetup11008.pdf&method=report&reportClass=cmpyCityItem&subPath=11008)

## 設計與接手筆記

### 品牌與版面

- 依簡報並列「聚鵬能源 × 星曜翔能源」，聚鵬在前。網站標題、首頁、頁尾使用雙品牌名稱，頁首使用簡報的雙品牌字標。公司資訊使用兩家公司的完整登記名稱。
- 單頁以太陽光電規劃與建置為主。首頁按鈕帶到屋頂出租評估，主選單連到公司沿革、光電服務、施工案例、屋頂出租及公司資訊。
- 視覺採白底頁首、深綠底色與淺黃綠按鈕。首頁大圖搭配深色漸層以保留文字對比。服務、案例、出租與登記資訊在窄螢幕改為單欄，選單可以換行。
- 公司資訊各自列出設立日期、登記地區與統編。聚鵬為 `50915036`，星曜翔為 `91016282`。兩個官方查詢連結皆以 `target="_blank"` 與 `rel="noopener"` 在新分頁開啟。

### 編輯位置與素材

| 檔案 | 用途 |
| --- | --- |
| `docs/index.html` | 文案、導覽錨點、圖片替代文字、商工登記連結 |
| `docs/assets/site.css` | 色彩、版面、行動版斷點與鍵盤焦點樣式 |
| `docs/assets/jupeng-logo.png` | 白底頁首上的深綠雙品牌字標 |
| `docs/assets/favicon.png` | 64 × 64 透明 PNG，截自封面金色齒輪徽記，保留深綠「聚」字 |
| `docs/assets/hero.webp` | 首頁太陽光電示意圖 |
| `docs/assets/roof-installation.jpg`、`steel-installation.jpg` | 簡報中的浪板平鋪與 RC 鋼構施工照片 |

`intro.pptx` 共 21 頁，主要內容嵌在圖片裡。若下一個 session 需要重新擷取，可用 `unzip -l intro.pptx` 查看檔案，再透過 `ppt/slides/_rels/slideN.xml.rels` 確認各頁對應的 `ppt/media/` 素材。現用分頁圖示取自 `image1.png`，頁首字標取自 `image12.jpg`，施工照取自 `image16.jpg` 和 `image18.jpg`。暫存裁切檔不在專案裡。

### 後續調整與驗證

- 修改內容時可直接編輯 HTML。屋頂出租以簡報的 20 年合作方案為基礎，實際租金、維護與期滿拆除依個案合約約定。若要刊登量化效益、聯絡方式或新增案例，先取得可公開引用的資料。
- 改版後用本機預覽檢查桌面與手機寬度、導覽錨點、圖片、FAQ 展開操作及鍵盤焦點。若更換分頁圖示，檢查 16 × 16 像素下的辨識度，並以無痕視窗避免瀏覽器沿用舊圖示。
- 在一般瀏覽器點開兩家商工登記，確認各自開新分頁並進入正確統編。先前的自動查詢收到 403，資料已用官方設立清冊核對。部署狀態以 GitHub Pages 設定及發布結果為準。
