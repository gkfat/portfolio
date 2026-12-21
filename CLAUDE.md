# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # 開發伺服器 (http://localhost:3000)
pnpm build        # 建構（preset 同為 cloudflare-pages-static）
pnpm generate     # SSG 靜態生成，輸出至 dist/（部署用）
pnpm preview      # 預覽已建構的靜態站
pnpm lint         # ESLint 自動修正（pre-commit hook 也會執行）
pnpm cf:build     # Cloudflare Pages 建構腳本
```

Node.js >= 22 / pnpm 9.15.2（見 `.nvmrc`）。

## Architecture

**Nuxt 3 / SSG**（建置時預渲染成純靜態檔，無 Worker / Functions），部署於 Cloudflare Pages。UI 框架為 **Vuetify 3**，內容由 **@nuxt/content** 驅動（Markdown 檔案）。

### 目錄職責

| 路徑 | 說明 |
|------|------|
| `pages/` | 路由頁面（薄層，只做資料查詢與 SEO 設定） |
| `views/` | 各頁面的 section 元件，按功能分組（`home/`、`works/`、`layout/`） |
| `components/ui/` | 可重用的無業務邏輯 UI 元件 |
| `content/works/` | 每件作品一個 Markdown 檔，front matter 定義 `Work` 型別欄位 |
| `content/experience/` | 工作經歷 Markdown，front matter 對應 `Experience` 型別 |
| `content/hide/` | 不在公開列表顯示的作品 |
| `content/zh-TW/notes/` | `/notes` 文章（僅中文版），front matter 對應 `Note` 型別 |
| `config/config.ts` | 全站設定（`siteConfig`、`contactInfo`、`localeConfig`） |
| `seo/` | SEO 字典（`base.ts`、`i18n.ts`、`pages.ts`） |
| `types/index.ts` | 全域 TypeScript 型別 |

### 關鍵設計模式

**SEO**：透過 `composables/useSeo.ts` 統一管理。頁面呼叫 `useSeo({ key: 'home' })`，composable 從 `seo/i18n.ts` 取對應語系字典，支援 `{title}`、`{tech}` 等模板佔位符替換。

**Content 查詢**：作品頁（`pages/works/[slug].vue`）用 `queryContent('/works').where({ slug }).findOne()`；列表用 `queryContent('/works').find()`。首頁 Case Studies 由 `views/home/CaseStudiesView.vue` 查詢含 `featured` 欄位的作品，依 `featured.order` 排序。

**Vuetify**：透過 `plugins/vuetify.ts` 注冊，全域 Vite/Nuxt 設定皆已配置 transpile，直接使用 `v-*` 元件即可，無需 import。

### 新增作品流程

1. 在 `content/works/` 新增 Markdown 檔，front matter 需包含 `title`、`slug`、`year`、`description`、`tech[]`，可選 `url`、`github`、`type`（`work` / `poc` / `side_project`）、`period`、`industry`、`roles[]`、`images[]`。
   內文依 Case Study 模板的 h2 順序：Overview、Business Problem、Discovery、Proposed Solution、Architecture、Implementation、Challenges & Trade-offs、Evaluation & Results、Demo、Lessons Learned。尚未確認的段落不要放進 `content/`（草稿放在 gitignore 的 `local-notes/case-study-drafts/`），確認後才搬入；成果數據不得虛構，未量測者標示「尚未量測」。
2. 圖片放 `public/images/works/<slug>/`。
3. 若要列為首頁案例，在 front matter 加上 `featured`（`order`、`context`、`problem`、`outcome`、`capabilities[]`、`mockup.desktop` / `mockup.mobile`），型別見 `types/index.ts` 的 `FeaturedCase`。

### 新增文章流程

在 `content/zh-TW/notes/` 新增 Markdown 檔，front matter 需包含 `title`、`slug`、`date`（`YYYY-MM-DD`）、`category`、`description`；內文不放 h1。圖片放 `public/images/notes/<slug>/`。文章路由由 `nuxt.config.ts` 讀取 `slug` 列入預渲染。

### 部署

Cloudflare Pages 使用 `cf:build`（`nuxt generate`，SSG）建構：Nitro preset 為 `cloudflare-pages-static`，輸出至 `dist/`（含 `_redirects`、`_headers`，無 `_worker.js`），Pages 的 build output directory 須設為 `dist`。`CF_PAGES` 環境下 `@nuxt/image` 改用 `provider: 'none'`（靜態輸出無法執行 ipx/sharp）。首頁為 `/`（`pages/index.vue`）；舊網址 `/home` 以 `routeRules` 301 導向 `/?ref=home`（由 preset 輸出到 `_redirects`，query 用來避開瀏覽器快取的舊 `/` → `/home` 301）。網址一律不帶尾斜線（`nitro.prerender.autoSubfolderIndex: false`）。作品詳細頁路由由 `nuxt.config.ts` 讀取 `content/works/*.md` 的 `slug` 明確列入預渲染；新增作品後需重新 generate。
