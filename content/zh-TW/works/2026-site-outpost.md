---
title: SiteOutpost 網站監控後台
slug: 2026-site-outpost
description: 只讀公開訊號的 outside-in 網站監控工具：不需安裝 plugin 或取得管理權限，即可檢查可用性、SSL、SEO 與 PageSpeed，並整合 GSC、GA4 與 Cloudflare 流量數據。
tech:
  - Python
  - SQLite
  - Nuxt
  - Vue
  - TypeScript
  - Vuetify
  - Firebase
  - Docker
  - Cloudflare Pages
year: 2026
type: side_project
images:
  - /images/works/2026-site-outpost/1.jpg
  - /images/works/2026-site-outpost/2.jpg
  - /images/works/2026-site-outpost/3.jpg
  - /images/works/2026-site-outpost/4.jpg
  - /images/works/2026-site-outpost/5.jpg
  - /images/works/2026-site-outpost/6.jpg
  - /images/works/2026-site-outpost/7.jpg
  - /images/works/2026-site-outpost/8.jpg
  - /images/works/2026-site-outpost/9.jpg
  - /images/works/2026-site-outpost/10.jpg
  - /images/works/2026-site-outpost/11.jpg
  - /images/works/2026-site-outpost/12.jpg
  - /images/works/2026-site-outpost/13.jpg
  - /images/works/2026-site-outpost/14.jpg
  - /images/works/2026-site-outpost/15.jpg
industry: "網站營運監控"
roles:
  - "架構設計"
  - "程式開發"
  - "自動化部署建置"
---

## Overview

SiteOutpost 是 outside-in 的網站監控工具：只讀取公開訊號，不需要在被監控的網站安裝 plugin，也不需要管理權限。由 Python worker 負責排程檢查，Nuxt 管理後台負責呈現。

## Proposed Solution

- 通用模式自動偵測 WordPress、Nuxt、Next.js、Astro、Shopify 等平台，WordPress 站額外顯示主題、外掛與內容量
- Uptime 每 5 分鐘檢查（連續 2 次失敗才告警），深度檢查每日一次
- 深度檢查涵蓋 SSL、安全標頭、robots、sitemap、首頁 title/meta 竄改與抽查頁 SEO，並彙整為健康分數
- 串接 PageSpeed Insights、Google Search Console、GA4 與 Cloudflare Analytics，每日同步流量與搜尋數據
- 後台即時顯示 worker 進度（SSE）、30 天健康與 SEO 走勢，並可下載中文月報

### 功能導覽

操作畫面見下方圖片列表（依序為儀表板、站台列表、站台詳情各分頁、Worker 狀態、憑證）。

- 儀表板
  - KPI 卡片：監控中網站數、疑似掛掉、被阻擋／HTTP 錯誤、平均健康分數、平均可用率、平均回應時間
  - 網站表格依群組分組，顯示狀態、SEO、憑證剩餘天數，以及 GA 工作階段、搜尋曝光／點擊、轉換的迷你走勢
  - 需注意清單與最近事件（如首頁 title／meta 變更）
- 監控中的網站
  - 貼上網址並勾選「我擁有或有權監控此網站」即可加入並立即檢查
  - 列表顯示平台（Nuxt、Astro、WordPress、Static 等）、GSC／GA4／CF 資料來源是否接通、健康、SEO、Google 索引比例、可用率、檢查次數與 SSL 剩餘天數
  - 可依群組篩選、多選批次操作
- 站台詳情
  - 頂部：健康分數、SEO 分數、可用率、首頁回應、SSL 剩餘、Sitemap URL 數，並可手動「執行深度檢查」
  - 概覽：首頁 Meta 預覽與 Open Graph／Twitter Card 設定
  - 健康評估：可用性、SSL、安全標頭、robots.txt、Sitemap、Title／Meta 的得分、扣分與改善建議
  - SEO 評分報告：結合內建技術檢查與 PageSpeed 的綜合分數，涵蓋 Title、Meta description、H1、Canonical、Open Graph、可被索引、HTTPS、Viewport、JSON-LD、圖片 alt
  - 效能與體驗：PageSpeed Insights 四項分數、LCP／CLS／TBT 等指標與改善機會、未通過項目
  - 檢查與事件：故障紀錄、內容變更事件、每 5 分鐘一筆的 uptime 檢查歷史
  - 流量與搜尋：GSC、GA4、Cloudflare 的 KPI、近 28 天走勢（可切換指標）、熱門查詢與頁面
  - Google 索引問題網址（URL Inspection）：可隨機檢查 20 個網址或檢查全部 sitemap 網址，並附「到 GSC 要求索引」捷徑
  - 設定：群組、GSC／GA4／Cloudflare 資料來源（含「立即同步」與每日同步開關）、關鍵頁面、維護時段與刪除監控
- Worker 狀態：uptime 間隔、深度檢查間隔、抽查頁數、24 小時檢查次數、佇列與進行中任務、排程清單，以及活動 log（SSE 即時連線）
- 憑證：全域 Google 授權（Search Console + GA4）、PageSpeed Insights API key、Cloudflare API Token，只顯示遮罩狀態與 API 存取權限檢查

## Architecture

- `workers/`：Python 3.10+，僅使用標準函式庫（金鑰加密才用 `cryptography`），內含 HTTP server、排程迴圈、SQLite 與 SSE
- `admin/`：Nuxt 3（SPA）+ Vuetify 管理後台，部署於 Cloudflare Pages
- worker 以 Docker 容器化，資料與金鑰檔放在 volume

## Implementation

- 所有對外請求經由單一 HTTP client，內建 SSRF 防護：拒絕 private／loopback 位址，轉址逐跳檢查
- 登入採 Firebase Auth（Google），worker 以 email allowlist 驗證並發出 session；SSE 以單次 ticket 連線，token 不放在 URL
- 第三方金鑰集中由單一模組存取，加密存放，不進資料庫、報告與 log，API 只回傳遮罩狀態
- 不繞過登入、WAF 或 CAPTCHA，被擋的項目記為「無法檢測」，未接通的數據顯示「未接通」而非 0
- uptime 明細保留 90 天後彙總為每日資料，控制資料量
- CI 於每次 push 執行 worker 單元測試與 admin 建置

## Evaluation & Results

- 尚未量測：目前沒有可追溯的量化數據。

## Demo

- 管理後台需 Google 登入，無公開 Demo。
