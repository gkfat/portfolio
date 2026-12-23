<template>
    <ol class="toc-list">
        <li v-for="link in links" :key="link.id">
            <a
                :href="`#${link.id}`"
                :class="{ 'is-active': link.id === activeId }"
                :aria-current="link.id === activeId ? 'location' : undefined"
            >{{ link.text }}</a>
            <ul v-if="link.children?.length">
                <li v-for="child in link.children" :key="child.id">
                    <a
                        :href="`#${child.id}`"
                        :class="{ 'is-active': child.id === activeId }"
                        :aria-current="child.id === activeId ? 'location' : undefined"
                    >{{ child.text }}</a>
                </li>
            </ul>
        </li>
    </ol>
</template>

<script setup lang="ts">
import type { TocLink } from '~/types';

defineProps<{
    links: TocLink[]; activeId?: string;
}>();
</script>

<style scoped>
.toc-list {
    margin: 0;
    padding-left: 1.4rem;
    line-height: 1.8;
}

.toc-list ul {
    padding-left: 1.2rem;
    list-style: disc;
}

.toc-list > li {
    list-style: decimal;
}

.toc-list a {
    color: rgb(var(--v-theme-primary));
    text-decoration: none;
}

.toc-list a:hover,
.toc-list a.is-active {
    color: rgb(var(--v-theme-secondary));
}

.toc-list a.is-active {
    font-weight: 700;
}

.toc-list a:hover {
    text-decoration: underline;
}
</style>
