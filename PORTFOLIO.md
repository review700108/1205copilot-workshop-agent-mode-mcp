![工作坊完成徽章](https://img.shields.io/badge/GitHub_Copilot_實戰工作坊-已完成-1F883D?style=for-the-badge&logo=githubcopilot&logoColor=white)
# 待辦清單 Web App

這是一個在 GitHub Copilot 實戰工作坊中完成的純前端待辦清單 Web App。專案以簡潔、易操作的介面提供待辦事項的新增、管理與篩選，並透過瀏覽器儲存使用者資料。

## 線上展示

https://review700108.github.io/1205copilot-workshop-agent-mode-mcp/

## 功能

- 新增待辦事項，空白內容會阻止送出
- 標記待辦事項為完成或未完成
- 個別刪除待辦事項
- 依「全部」「未完成」「已完成」篩選事項
- 顯示目前未完成事項數量
- 一次清除所有已完成事項；沒有已完成項目時停用按鈕，刪除前會顯示確認對話框
- 切換淺色與深色主題，並記住主題選擇
- 透過瀏覽器的 `localStorage` 保存待辦事項與主題設定
- 支援鍵盤操作與互動元素的無障礙標籤

## 技術

- 純 HTML、CSS 與原生 JavaScript
- 不使用任何前端框架或第三方套件
- 使用 `localStorage` 保存資料，無需後端服務
- 使用 CSS 變數維持淺色與深色主題一致的色彩設定
- 透過 DOM 操作動態更新待辦清單與畫面數字

## 開發方式

本專案於 GitHub Copilot 實戰工作坊中以 Agent Mode 進行開發。透過自然語言描述需求，讓 Copilot 協助閱讀專案、定位相關檔案、提出修改內容並執行程式變更。

開發流程也使用 MCP 讀取 GitHub Issue 與議題討論內容，再依需求進行修正。專案中的 `.github/prompts/fix-issue.prompt.md` 定義了修復 Issue 的 agentic workflow，協助確認需求、檢查現有程式、進行最小範圍修改及驗證結果。

## 我學到什麼

- 學會以 Issue 的需求與討論內容作為修正功能的依據
- 熟悉使用 GitHub Copilot Agent Mode 完成跨檔案的程式修改
- 理解 MCP 如何讓 AI 開發工具讀取與操作 GitHub 工作資訊
- 練習撰寫與使用 `.github/prompts` 建立可重複的 agentic workflow
- 認識純前端應用中資料持久化、畫面更新與無障礙互動的基本實作
