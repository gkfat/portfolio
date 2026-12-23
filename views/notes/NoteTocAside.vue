<template>
    <nav class="toc-aside" aria-label="目錄">
        <p class="eyebrow text-secondary mb-3">
            目錄
        </p>
        <NoteTocList :links="links" :active-id="activeId" />
    </nav>
</template>

<script setup lang="ts">
import NoteTocList from '~/views/notes/NoteTocList.vue';
import type { TocLink } from '~/types';

const props = defineProps<{ links: TocLink[] }>();

const flatten = (links: TocLink[]): TocLink[] => links.flatMap(link => [link, ...flatten(link.children ?? [])]);

const activeId = ref<string>();

// 目前閱讀的標題 = 最後一個已捲過頂部門檻線的標題
const THRESHOLD_PX = 120;

let headings: HTMLElement[] = [];
let frame = 0;

const update = () => {
    frame = 0;

    const passed = headings.filter(heading => heading.getBoundingClientRect().top <= THRESHOLD_PX);

    activeId.value = passed.at(-1)?.id;
};

// 捲動事件合併到每個 animation frame 計算一次
const onScroll = () => {
    if (frame) return;

    frame = requestAnimationFrame(update);
};

onMounted(() => {
    headings = flatten(props.links)
        .map(link => document.getElementById(link.id))
        .filter((heading): heading is HTMLElement => heading !== null);

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
});

onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll);
    cancelAnimationFrame(frame);
});
</script>

<style scoped>
.toc-aside {
    font-size: 0.9375rem;
}
</style>
