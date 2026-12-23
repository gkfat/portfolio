<template>
    <WebsiteView />
</template>

<script setup lang="ts">
import WebsiteView from '~/views/site/WebsiteView.vue';

// 中文版獨立頁面，不產生 /en/website
defineI18nRoute({ locales: ['zh-TW'] });

useSeo({ key: 'website' });
</script>
