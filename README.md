# 今日同款｜人寵穿搭與出遊原型

以鼠尾草綠與奶油白呈現的靜態網站，包含互動原型與穿搭筆記。

## 頁面

- `index.html`：品牌首頁，包含價值主張、四步流程、穿搭筆記與試用入口。
- `prototype/index.html`：獨立互動原型。
- `journal/index.html`：穿搭筆記列表。
- `journal/matching-outfits-with-dogs/index.html`：森林咖啡日穿搭文章。
- `journal/city-gentleman/index.html`：城市散步日穿搭文章。

## 功能範圍

原型的對話、真人回覆、同框圖、訂位及預購均為示範，不收款、不建立真實預約，沒有後端回饋收集。收藏只儲存在使用者的瀏覽器；自行上傳的毛孩照片只在當次原型介面使用。

文章圖像為 AI 生成示意，不代表品牌合作、顧客實拍或服務成效。文章內附來源、署名及審閱狀態。

## 本機預覽

執行 `python3 -m http.server 4174`，開啟 `http://localhost:4174/`。

## 發布

GitHub Pages 從 `main` 分支的根目錄發布，無需安裝依賴或建置。

## App 介紹

`app-tour/index.html`：五頁手機 Mockup，支援分頁按鈕、上／下一頁、鍵盤方向鍵及直接連結。首頁主按鈕可進入介紹；最後連到 `prototype/index.html`。

服務目前為示範原型：對話、真人回覆、AI 預覽與訂位皆非正式連線服務。
