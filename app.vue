<template>
    <NuxtLayout>
        <NuxtPage />
    </NuxtLayout>
</template>

<script setup lang="ts">
import { siteConfig } from '~/config/config';

// hreflang / og:locale / <html lang> 依語系輸出（canonical 由 useSeo 設定）
const localeHead = useLocaleHead({
    dir: false,
    seo: true,
});

// 全域 SEO 設定
useHead(() => ({
    htmlAttrs: localeHead.value.htmlAttrs,
    titleTemplate: `%s | ${siteConfig.siteName}`,
    meta: [
        ...(localeHead.value.meta ?? []),
        {
            name: 'author',
            content: siteConfig.siteName,
        },
        {
            property: 'og:type',
            content: 'website',
        },
        {
            name: 'twitter:card',
            content: 'summary_large_image',
        },
    ],
    link: [
        ...(localeHead.value.link ?? []), {
            rel: 'icon',
            type: 'image/x-icon',
            href: '/favicon.ico',
        },
    ],
}));
</script>
