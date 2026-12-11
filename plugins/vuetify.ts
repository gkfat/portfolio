import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import {
    aliases, mdi, 
} from 'vuetify/iconsets/mdi';

export default defineNuxtPlugin({
    name: 'vuetify',
    setup(nuxtApp) {
        // SSR 無 viewport 資訊：依 UA 推估初始寬度，降低 hydration mismatch
        const userAgent = import.meta.server
            ? useRequestHeaders(['user-agent'])['user-agent'] ?? ''
            : '';
        const ssrClientWidth = /Mobi|Android|iPhone|iPad/i.test(userAgent) ? 390 : 1280;

        // 只在使用者主動切換後才會有 cookie；沒有時一律淺色
        const themeCookie = useCookie<'light' | 'dark'>('theme', { sameSite: 'lax' });
        const initialTheme = themeCookie.value === 'dark' ? 'dark' : 'light';

        const vuetify = createVuetify({
            components,
            directives,
        
            // 全站圓角與字體由 assets/css/index.scss 的 token 統一管理
            defaults: {
                global: { style: 'font-family: var(--font-sans);' },
                VBtn: { elevation: 0 },
            },

            // 主題配置：預設淺色，使用者切換後以 cookie 記住（SSR 讀得到，不閃爍）
            theme: {
                defaultTheme: initialTheme,
                themes: {
                    // 暖灰底 + 單一加深的灰藍 accent；token 語意——
                    // primary = 主文字、secondary = 唯一強調色（主要 CTA、連結、focus）、
                    // lightgrey = 次要文字、dark = 稍亮的底（區塊/chip）、white = 前景色
                    light: {
                        dark: false,
                        colors: {
                            white: '#2E2B28',
                            primary: '#2E2B28',
                            secondary: '#2F5F86',
                            dark: '#E8E2D8',
                            lightgrey: '#6B665E',
                            warning: '#A5594F',
                            background: '#F5F1EA',
                            surface: '#FFFFFF',
                            success: '#4F7A4C',
                        },
                    },
                    dark: {
                        dark: true,
                        colors: {
                            white: '#E8E2D8',
                            primary: '#E8E2D8',
                            secondary: '#7FA6C6',
                            dark: '#34322E',
                            lightgrey: '#B5B0A5',
                            warning: '#C4968F',
                            background: '#22211F',
                            surface: '#2B2A27',
                            success: '#9DB39A',
                        },
                    },
                },
            },
    
            // 圖標配置
            icons: {
                defaultSet: 'mdi',
                aliases,
                sets: { mdi },
            },
    
            // 顯示選項
            display: {
                mobileBreakpoint: 'sm',
                thresholds: {
                    xs: 0,
                    sm: 600,
                    md: 960,
                    lg: 1280,
                    xl: 1920,
                },
            },
            // SSR 配置
            ssr: import.meta.server ? { clientWidth: ssrClientWidth } : true,
        });

        nuxtApp.vueApp.use(vuetify);
    },
});