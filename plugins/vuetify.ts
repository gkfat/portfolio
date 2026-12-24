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
                    // 莫蘭迪色系：低彩度暖灰底 + 單一霧藍 accent；token 語意——
                    // primary = 主文字、secondary = 唯一強調色（主要 CTA、連結、focus）、
                    // lightgrey = 次要文字、dark = 稍亮的底（區塊/chip）、white = 前景色
                    light: {
                        dark: false,
                        colors: {
                            white: '#3A3734',
                            primary: '#3A3734',
                            secondary: '#4F6877',
                            dark: '#E1DAD0',
                            lightgrey: '#635D57',
                            warning: '#8C5852',
                            background: '#EDE9E3',
                            surface: '#F8F6F2',
                            success: '#546751',
                        },
                    },
                    dark: {
                        dark: true,
                        colors: {
                            white: '#DDD7CD',
                            primary: '#DDD7CD',
                            secondary: '#9FB4BF',
                            dark: '#41403C',
                            lightgrey: '#B0AAA0',
                            warning: '#C9A09A',
                            background: '#2A2928',
                            surface: '#343331',
                            success: '#A6B49D',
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