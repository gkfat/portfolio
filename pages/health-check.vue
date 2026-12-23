<template>
    <HealthCheckView />
</template>

<script setup lang="ts">
import HealthCheckView from '~/views/site/HealthCheckView.vue';

// 中文版獨立頁面，不產生 /en/health-check
defineI18nRoute({ locales: ['zh-TW'] });

useSeo({ key: 'healthCheck' });
</script>
