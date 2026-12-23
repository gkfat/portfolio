<template>
    <nav
        class="series soft-card mt-10"
        :aria-label="`系列：${series.name}`"
    >
        <p class="eyebrow text-secondary mb-1">
            系列
        </p>
        <p class="series-title">
            {{ series.name }}
            <span class="series-progress">第 {{ series.index }} / {{ series.total }} 篇</span>
        </p>

        <div class="series-links">
            <NuxtLink
                v-if="series.prev"
                :to="localePath(`/notes/${series.prev.slug}`)"
                class="series-link"
            >
                <span class="series-dir">← 上一篇</span>
                <span class="series-name">{{ series.prev.title }}</span>
            </NuxtLink>
            <span v-else />

            <NuxtLink
                v-if="series.next"
                :to="localePath(`/notes/${series.next.slug}`)"
                class="series-link is-next"
            >
                <span class="series-dir">下一篇 →</span>
                <span class="series-name">{{ series.next.title }}</span>
            </NuxtLink>
        </div>
    </nav>
</template>

<script setup lang="ts">
import type { NoteSeriesNav } from '~/types';

defineProps<{ series: NoteSeriesNav }>();

const localePath = useLocalePath();
</script>

<style scoped>
.series {
    padding: 20px 22px;
}

.series-title {
    margin: 0 0 14px;
    font-size: 1.0625rem;
    font-weight: 700;
}

.series-progress {
    margin-left: 8px;
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.875rem;
    font-weight: 500;
}

.series-links {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
}

@media (min-width: 600px) {
    .series-links {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.series-link {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 12px 14px;
    border: 1px solid var(--hairline);
    border-radius: var(--radius-control);
    color: rgb(var(--v-theme-primary));
    text-decoration: none;
    transition: border-color 0.2s;
}

.series-link:hover {
    border-color: rgb(var(--v-theme-secondary));
}

.series-link.is-next {
    text-align: right;
}

.series-dir {
    color: rgb(var(--v-theme-secondary));
    font-size: 0.8125rem;
    font-weight: 600;
}

.series-name {
    font-size: 0.9375rem;
    font-weight: 600;
    line-height: 1.5;
}
</style>
