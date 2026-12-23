<template>
    <ContactView />
</template>

<script setup lang="ts">
import ContactView from '~/views/site/ContactView.vue';

// 中文版獨立頁面，不產生 /en/contact
defineI18nRoute({ locales: ['zh-TW'] });

useSeo({ key: 'contact' });
</script>
