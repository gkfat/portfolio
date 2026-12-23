<template>
    <AboutView />
</template>

<script setup lang="ts">
import AboutView from '~/views/site/AboutView.vue';

// 中文版獨立頁面，不產生 /en/about
defineI18nRoute({ locales: ['zh-TW'] });

useSeo({ key: 'about' });
</script>
