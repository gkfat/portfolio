<template>
    <details class="note-toc soft-card mb-8">
        <summary class="note-toc-summary">
            目錄
        </summary>
        <NoteTocList :links="links" class="note-toc-list" />
    </details>
</template>

<script setup lang="ts">
import NoteTocList from '~/views/notes/NoteTocList.vue';
import type { TocLink } from '~/types';

// 窄螢幕用：收合在文章開頭。桌機改用側欄（NoteTocAside）
defineProps<{ links: TocLink[] }>();
</script>

<style scoped>
.note-toc {
    padding: 14px 20px;
}

.note-toc-summary {
    cursor: pointer;
    font-weight: 700;
}

.note-toc-list {
    margin-top: 12px;
}
</style>
