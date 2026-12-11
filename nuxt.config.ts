import {
    readdirSync, readFileSync, 
} from 'node:fs';
import { siteConfig } from './config/config';

// 作品詳細頁：列表未必連到每一件（例如僅外連的作品），因此從 front matter 的 slug 明確列出，確保全部預渲染
// 各語系只預渲染該語系實際有檔案的作品，避免 /en 缺檔時產生 404 而使 generate 失敗
const workRoutesOf = (dir: string, prefix: string): string[] => readdirSync(`./content/${dir}/works`)
    .filter(file => file.endsWith('.md'))
    .flatMap((file) => {
        const slug = /^slug:\s*["']?([^"'\s]+)["']?\s*$/m.exec(readFileSync(`./content/${dir}/works/${file}`, 'utf-8'))?.[1];

        return slug ? [`${prefix}/works/${slug}`] : [];
    });

const workRoutes: string[] = [...workRoutesOf('zh-TW', ''), ...workRoutesOf('en', '/en')];

// Cloudflare 部署（CF_PAGES 為 Pages build 環境變數）：靜態輸出不執行 sharp/ipx
const isCloudflare = Boolean(process.env.CF_PAGES) || Boolean(process.env.NITRO_PRESET?.includes('cloudflare'));

export default defineNuxtConfig({
    compatibilityDate: '2026-06-14',

    // 禁用自動添加尾隨斜線
    site: {
        url: siteConfig.domain,
        name: siteConfig.siteName,
        trailingSlash: false,
    },

    // `/` 於 server 端 301 到 /home（不依賴 client JS，爬蟲可直接跟隨）
    routeRules: {
        '/': {
            redirect: {
                to: '/home', statusCode: 301, 
            },
        },
        '/en': {
            redirect: {
                to: '/en/home', statusCode: 301,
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
            // `/` 為 redirect，爬蟲從 /home 起算；作品詳細頁以 workRoutes 明確列入
            routes: [
                '/home',
                '/works',
                '/en/home',
                '/en/works',
                ...workRoutes,
                '/sitemap.xml',
                '/robots.txt',
            ],
            crawlLinks: true,
        },
        // 效能優化
        minify: true,
        compressPublicAssets: true,
        // 代碼分割優化
        rollupConfig: { output: { manualChunks: { 'vuetify-vendor': ['vuetify'] } } },
    },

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
        highlight: { theme: 'github-dark' },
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
        // `/` 為 redirect，不納入 sitemap
        exclude: ['/'],
        sources: ['/api/__sitemap__/urls'],
    },
});
