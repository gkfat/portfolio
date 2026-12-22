---
title: EIP 內部簽核系統（MVP）
slug: 2026-eip-mvp
description: 依規格書挑出最核心、能完整跑通的功能做成的企業內部入口 MVP：員工登入、組織部門與職稱職等、可調整的角色權限、循序簽核的簽呈流程與站內通知，並附操作紀錄。
tech:
  - Nuxt
  - Vue
  - TypeScript
  - Vuetify
  - Nitro
  - Firestore
  - Firebase
  - Zod
year: 2026
type: side_project
images:
  - /images/works/2026-eip-mvp/1.jpg
  - /images/works/2026-eip-mvp/2.jpg
  - /images/works/2026-eip-mvp/3.jpg
  - /images/works/2026-eip-mvp/4.jpg
  - /images/works/2026-eip-mvp/5.jpg
  - /images/works/2026-eip-mvp/6.jpg
  - /images/works/2026-eip-mvp/7.jpg
  - /images/works/2026-eip-mvp/8.jpg
  - /images/works/2026-eip-mvp/9.jpg
  - /images/works/2026-eip-mvp/10.jpg
  - /images/works/2026-eip-mvp/11.jpg
  - /images/works/2026-eip-mvp/12.jpg
  - /images/works/2026-eip-mvp/13.jpg
  - /images/works/2026-eip-mvp/14.jpg
industry: "企業內部管理（EIP）"
roles:
  - "需求分析"
  - "系統設計"
  - "全端開發"
  - "部署"
---

## Overview

- **專案類型**：Personal Project／MVP，示範資料皆為虛構。
- **範圍**：依《EIP 第一期規格書》挑最簡單、又能完整跑通的核心功能：登入與帳號、組織部門、角色權限、簽呈建立與循序簽核、站內通知。
- **技術**：Nuxt 4（SPA）＋ Vuetify 3，後端為 Nitro API，資料存放於 Firestore（無 ORM）。

## Discovery

- **角色**：一般員工（申請簽呈、簽核被指派的單據）、主管（簽核、查看人員與組織）、管理員（維護人員與組織、角色權限、可看全部簽呈）、superadmin（全部權限）
- **刻意不做（留待正式版）**：附件上傳、Excel 匯入匯出、會簽／轉簽、條件分流與多套流程設定、流程版本、多部門任職、離職移交、Email／Teams 通知、SSO、列印／PDF。

## Proposed Solution

把簽呈做成一條由組織結構自動推導的循序簽核流程，並讓權限可在後台即時調整。

### 功能導覽

操作畫面見下方圖片列表（依序為登入、儀表板、建立簽呈、簽核欄、核准後換關、待處理事項、全部簽呈、組織樹狀圖、職稱職等、職員管理、個人權限、角色權限矩陣、操作紀錄、首次變更密碼）。

- 登入與帳號
  - 員工編號＋密碼登入（scrypt 雜湊、httpOnly cookie、8 小時）；首次登入強制變更初始密碼
  - 同一 IP 連續失敗 3 次鎖定 30 分鐘，狀態存在資料庫；登入與登出皆有紀錄；停用帳號無法登入
- 儀表板與待處理事項
  - 待我簽核、我申請中、我申請已核准的數量，以及最近通知
  - 右側「待處理事項」彙整待簽核的單據、未讀通知與帳號安全提示（例如仍在使用初始密碼）
- 簽呈
  - 建立簽呈（編號為 `SP`＋日期＋流水號），送出後依「直屬主管逐級向上 → 部門主管 → superadmin」自動產生簽核欄，跳過本人與重複的人，沒有簽核人就禁止送出
  - 簽核欄顯示每一關的狀態與意見；輪到的人可填意見後核准或退回，申請人可撤回；有權限者可代簽
  - 列表分為我申請的、待我簽核、全部簽呈，並支援關鍵字與編號查詢；一般使用者只看得到自己申請或參與簽核的單據
- 站內通知：送簽、輪到下一關、核准、退回、撤回時自動通知相關的人，首頁顯示未讀數與通知列表
- 組織部門：部門樹狀圖（可收合展開、點節點看詳情，顯示子部門數、本部門與含下級職員數），可切換列表；部門刪除為軟刪除，所屬職員改為無部門、子部門改接上一層，歷史簽呈保留原部門名稱
- 職稱職等：維護職稱、職等與主管職標示，顯示在職人數，供職員表單選用
- 職員管理：新增與編輯、重設密碼、部門、直屬主管、角色、職稱；職員狀態分未到職／在職／離職（未到職與離職無法登入、不排入簽核路徑）；列表顯示到職日與年資、最後登入，並可依狀態、部門、職稱篩選
- 角色權限：superadmin／admin／manager／user 四個角色與權限碼組成的矩陣，依分組呈現，每個權限可自行開關並即時生效（superadmin 鎖定，避免把自己鎖死）；單一職員可另外設定「繼承角色／強制允許／強制拒絕」，有效權限＝角色＋允許－拒絕
- 操作紀錄：記錄部門、職員、職稱、角色權限與簽呈的異動與操作者，可依類型與關鍵字查詢，預設 admin 以上可看

## Architecture

- `app/`：Nuxt SPA（pages、layouts、middleware、composables）
- `server/api/`：Nitro API（auth、users、departments、roles、petitions、dashboard、notifications）
- `server/utils/`：Firestore 資料層、密碼與 token、權限檢查、Zod 驗證、登入限流
- 資料存放於 Firestore：唯一性（員編、Email、部門代碼、職稱）以索引文件在 transaction 內檢查；通知存放於使用者底下的子集合；簽呈的簽核關卡與事件內嵌在簽呈文件內
- 沒有 JOIN：列表由伺服器讀入職員、部門、職稱、角色等小型集合後在記憶體組合，以數百人規模為前提

## Implementation

- 所有寫入 API 的內容都經 Zod 驗證，簽呈內容上限 5000 字；後端對每個 API 逐項檢查權限，不信任前端
- 登入限流依來源 IP 計算；部署在反向代理後需設定可信代理層數，否則所有人會被當成同一個 IP
- 測試以集合名稱前綴隔離，與正式資料互不干擾，並附清理腳本
- 部署於 Firebase App Hosting，閒置時縮到零

## Challenges & Trade-offs

- **直接使用 Firestore、不用 ORM**：沒有 JOIN 與跨集合約束，唯一性要以索引文件在 transaction 內自行維護，列表由伺服器在記憶體組合，只適合數百人的規模。
- **搜尋範圍有上限**：有關鍵字條件時，操作紀錄只搜尋最近 2000 筆、全部簽呈只搜尋最近 1000 筆。
- **循序簽核、不做條件分流**：路徑由組織結構自動推導，無法依金額或類型設定不同流程（列為正式版再加）。

## Evaluation & Results

- 尚未量測：沒有真實使用者或量化數據；目前僅為示範用 MVP。

## Demo

- 管理後台需登入，目前沒有公開的 Demo 網址。
- 示範流程：員工建立簽呈 → 資訊主管簽核 → 總經理簽核 → 結案，申請人會收到站內通知。
