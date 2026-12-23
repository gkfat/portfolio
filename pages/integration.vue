<template>
    <IntegrationView />
</template>

<script setup lang="ts">
import IntegrationView from '~/views/site/IntegrationView.vue';

// 中文版獨立頁面，不產生 /en/integration
defineI18nRoute({ locales: ['zh-TW'] });

useSeo({ key: 'integration' });
</script>
