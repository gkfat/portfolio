<template>
    <NotesListView />
</template>

<script setup lang="ts">
import NotesListView from '~/views/notes/NotesListView.vue';

// 文章目前只有中文版，不產生 /en/notes
defineI18nRoute({ locales: ['zh-TW'] });

useSeo({ key: 'notes' });
</script>
