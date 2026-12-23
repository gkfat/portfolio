<template>
    <CollaborationView />
</template>

<script setup lang="ts">
import CollaborationView from '~/views/site/CollaborationView.vue';

// 中文版獨立頁面，不產生 /en/collaboration
defineI18nRoute({ locales: ['zh-TW'] });

useSeo({ key: 'collaboration' });
</script>
