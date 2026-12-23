import {
    readdirSync, readFileSync, 
} from 'node:fs';
import { siteConfig } from './config/config';

// 作品詳細頁：列表未必連到每一件（例如僅外連的作品），因此從 front matter 的 slug 明確列出，確保全部預渲染
// 各語系只預渲染該語系實際有檔案的作品，避免 /en 缺檔時產生 404 而使 generate 失敗
const contentRoutesOf = (dir: string, section: 'works' | 'notes', prefix: string): string[] => readdirSync(`./content/${dir}/${section}`)
    .filter(file => file.endsWith('.md'))
    .flatMap((file) => {
        const slug = /^slug:\s*["']?([^"'\s]+)["']?\s*$/m.exec(readFileSync(`./content/${dir}/${section}/${file}`, 'utf-8'))?.[1];

        return slug ? [`${prefix}/${section}/${slug}`] : [];
    });

const workRoutes: string[] = [...contentRoutesOf('zh-TW', 'works', ''), ...contentRoutesOf('en', 'works', '/en')];
// 文章目前只有中文版
const noteRoutes: string[] = contentRoutesOf('zh-TW', 'notes', '');

// Cloudflare 部署（CF_PAGES 為 Pages build 環境變數）：靜態輸出不執行 sharp/ipx
const isCloudflare = Boolean(process.env.CF_PAGES) || Boolean(process.env.NITRO_PRESET?.includes('cloudflare'));

export default defineNuxtConfig({
    compatibilityDate: '2026-06-14',

    // build / generate 與 dev 共用 .nuxt 時，正式建置的伺服器檔會蓋掉 dev 的，造成 dev 壞掉（HMR 失效）。
    // 正式建置的 script 以 NUXT_PROD_BUILD_DIR 指定另一個目錄，dev 維持 .nuxt
    buildDir: process.env.NUXT_PROD_BUILD_DIR || '.nuxt',

    // 禁用自動添加尾隨斜線
    site: {
        url: siteConfig.domain,
        name: siteConfig.siteName,
        trailingSlash: false,
    },

    routeRules: {
        // 舊首頁網址 301 到根路徑。目的地須帶 query：瀏覽器可能仍快取舊的 `/` → `/home` 301，
        // 導回不帶 query 的 `/` 會形成 redirect loop
        '/home': {
            redirect: {
                to: '/?ref=home', statusCode: 301,
            },
        },
        '/en/home': {
            redirect: {
                to: '/en?ref=home', statusCode: 301,
            },
        },
        // 派車系統 LIFF 與後台合併為同一個作品，舊網址 301 到合併後的頁面
        '/works/2024-welcabin-liff': {
            redirect: {
                to: '/works/2024-welcabin-admin', statusCode: 301,
            },
        },
    },

    // SSG：全站於建置時預渲染成靜態檔，由 Cloudflare Pages CDN 直接提供（無 Worker）
    // cloudflare-pages-static 會把 routeRules 的 redirect 輸出成 dist/_redirects（真正的 301）
    nitro: { 
        preset: 'cloudflare-pages-static',
        prerender: { 
            // 作品詳細頁以 workRoutes 明確列入
            routes: [
                '/',
                '/works',
                '/en',
                '/en/works',
                '/health-check',
                '/website',
                '/integration',
                '/collaboration',
                '/about',
                '/contact',
                '/notes',
                ...workRoutes,
                ...noteRoutes,
                '/sitemap.xml',
                '/robots.txt',
            ],
            crawlLinks: true,
            // 輸出 works.html 而非 works/index.html：Cloudflare Pages 會把目錄型網址 308 到帶尾斜線版本，
            // 與 sitemap、canonical（無尾斜線）不一致
            autoSubfolderIndex: false,
        },
        // 效能優化
        minify: true,
        compressPublicAssets: true,
        // 代碼分割優化
        rollupConfig: { output: { manualChunks: { 'vuetify-vendor': ['vuetify'] } } },
    },

    // 公開設定（會編進靜態檔）：Web3Forms 的 public access key，由 NUXT_PUBLIC_WEB3FORMS_KEY 覆寫
    runtimeConfig: { public: { web3formsKey: '' } },

    typescript: {
        strict: true,
        typeCheck: false,
    },

    css: [
        '@/assets/css/index.scss',
        '@/assets/css/markdown.scss',
        'vuetify/lib/styles/main.sass',
        '@mdi/font/css/materialdesignicons.min.css',
    ],

    // 模組
    modules: [
        '@nuxt/content',
        '@nuxt/eslint',
        '@nuxtjs/seo',
        '@nuxt/image',
        '@nuxt/fonts',
        '@nuxtjs/i18n',
    ],

    // 多語系：中文無前綴、英文 /en；不做瀏覽器語言自動導向（SSG 無 server 端偵測，改由 hreflang 與切換器處理）
    i18n: {
        strategy: 'prefix_except_default',
        defaultLocale: 'zh-TW',
        locales: [
            {
                code: 'zh-TW', language: 'zh-TW', name: '繁體中文',
            }, {
                code: 'en', language: 'en-US', name: 'English',
            },
        ],
        detectBrowserLanguage: false,
        baseUrl: siteConfig.domain,
        vueI18n: './i18n/i18n.config.ts',
    },

    // 字型自架 + preload + 尺寸對齊的 fallback，避免 Inter 載入前後版面重排（FOUT / CLS）
    fonts: {
        families: [
            {
                name: 'Inter',
                provider: 'google',
                weights: ['300 800'],
                styles: ['normal'],
                subsets: ['latin'],
                preload: true,
            },
        ],
    },
    
    // @nuxt/image 配置
    image: {
        format: [
            'avif',
            'webp',
            'jpg',
        ],
        screens: {
            xs: 320,
            sm: 640,
            md: 768,
            lg: 1024,
            xl: 1280,
        },
        // Cloudflare Pages 無法執行 ipx(sharp)，改為直接輸出原圖
        ...(isCloudflare ? { provider: 'none' } : {}),
        quality: 80,
        densities: [1, 2],
        providers: { static: { provider: 'ipx' } },
    },

    // Content 模組設定
    content: {
        // 資料夾第一層為語系（content/zh-TW/…、content/en/…）：_path 會去掉語系前綴，並以 _locale 區分
        locales: ['zh-TW', 'en'],
        defaultLocale: 'zh-TW',
        highlight: {
            theme: 'github-dark',
            // 預設語言之外，筆記用到的 dockerfile 需另外載入
            langs: [
                'js',
                'ts',
                'json',
                'bash',
                'yaml',
                'html',
                'css',
                'vue',
                'md',
                'dockerfile',
            ],
        },
        markdown: {
            anchorLinks: false,
            toc: {
                depth: 3,
                searchDepth: 3,
            },
        },
    },

    // SEO 和 meta 設定
    app: {
        head: {
            charset: 'utf-8',
            viewport: 'width=device-width, initial-scale=1',
            htmlAttrs: { lang: 'zh-TW' },
            link: [
                {
                    rel: 'icon', type: 'image/x-icon', href: '/favicon.ico', 
                }, {
                    rel: 'manifest', href: '/manifest.json', 
                },
            ],
            script: [
                {
                    src: 'https://www.googletagmanager.com/gtag/js?id=G-VR45SF9JFN',
                    async: true,
                }, {
                    innerHTML: `
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', 'G-VR45SF9JFN');
                    `,
                },
            ],
        },
    },

    // CSS 以 <link> 引入，不 inline 進 HTML：
    // 否則 Vuetify / mdi 樣式約 850KB 會排在 OG meta 之前，LinkedIn 等爬蟲讀不到預覽標籤
    features: { inlineStyles: false },

    // 效能優化
    experimental: { 
        treeshakeClientOnly: true,
        componentIslands: true,
    },

    // 建構優化
    build: { transpile: ['vuetify'] },

    // Vite 配置 (Vuetify + 效能優化)
    vite: {
        define: { __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false },
        ssr: { noExternal: ['vuetify'] },
        build: {
            // 最小化配置
            minify: 'esbuild',
            cssCodeSplit: true,
        },
    },

    sitemap: {
        zeroRuntime: true,
        sources: ['/api/__sitemap__/urls'],
    },
});
