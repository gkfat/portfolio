<template>
    <div class="shot-frame" :class="{ 'is-bare': bare }">
        <div class="shot-bar" aria-hidden="true">
            <span class="shot-dot" />
            <span class="shot-dot" />
            <span class="shot-dot" />
        </div>
        <div class="shot-body" :style="ratio ? { aspectRatio: ratio } : undefined">
            <slot />
        </div>
    </div>
</template>

<script lang="ts" setup>
// 全站截圖共用外框：瀏覽器標題列 + 內容區。
// bare：不帶外框與陰影，用於已有自己邊框的卡片封面
defineProps<{
    ratio?: string; // CSS aspect-ratio，未提供時由內容或父層高度決定
    bare?: boolean;
}>();
</script>

<style scoped>
.shot-frame {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--hairline);
    border-radius: 12px;
    background: rgb(var(--v-theme-surface));
    box-shadow: var(--shadow-card);
}

.shot-frame.is-bare {
    height: 100%;
    border: 0;
    border-radius: 0;
    box-shadow: none;
}

.shot-bar {
    display: flex;
    flex: none;
    gap: 6px;
    padding: 8px 12px;
    border-bottom: 1px solid var(--hairline);
}

.shot-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--hairline);
}

.shot-body {
    flex: 1;
    min-height: 0;
    overflow: hidden;
}
</style>
