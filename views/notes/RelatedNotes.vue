<template>
    <section
        v-if="notes.length"
        class="mt-14"
        aria-labelledby="related-notes-heading"
    >
        <h2 id="related-notes-heading" class="eyebrow text-secondary mb-2">
            相關文章
        </h2>
        <article
            v-for="note in notes"
            :key="note.slug"
            class="rule-top py-4"
        >
            <h3 class="text-subtitle-1 font-weight-bold mb-1">
                <NuxtLink :to="localePath(`/notes/${note.slug}`)" class="related-title text-primary text-decoration-none">
                    {{ note.title }}
                </NuxtLink>
            </h3>
            <p class="text-body-2 text-lightgrey mb-0">
                <time :datetime="note.date">{{ note.date }}</time> · {{ note.category }}
            </p>
        </article>
        <div class="rule-top" />
    </section>
</template>

<script setup lang="ts">
import type { Note } from '~/types';

defineProps<{ notes: Note[] }>();

const localePath = useLocalePath();
</script>

<style scoped>
.related-title {
    transition: color 0.2s;
}

.related-title:hover {
    color: rgb(var(--v-theme-secondary)) !important;
}
</style>
