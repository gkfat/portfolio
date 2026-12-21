<template>
    <article class="note-detail">
        <v-container :max-width="808" class="mx-auto px-6">
            <v-btn
                variant="text"
                color="primary"
                :to="localePath('/notes')"
                prepend-icon="mdi-arrow-left"
                class="text-none px-0 mb-6"
                :ripple="false"
            >
                全部筆記
            </v-btn>

            <h1 class="display-title mb-4" :style="{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }">
                {{ note.title }}
            </h1>
            <p class="text-body-2 text-lightgrey mb-10">
                <time :datetime="note.date">{{ note.date }}</time> · {{ note.category }}
            </p>

            <div class="note-content rule-top pt-6">
                <MDContentRenderer :content="note" />
            </div>
        </v-container>
    </article>
</template>

<script setup lang="ts">
import MDContentRenderer from '~/components/ui/MDContentRenderer.vue';
import type { Note } from '~/types';

defineProps<{ note: Note }>();

const localePath = useLocalePath();
</script>

<style scoped>
.note-detail {
    padding-top: 100px;
    padding-bottom: 96px;
}

@media (min-width: 600px) {
    .note-detail {
        padding-top: 140px;
    }
}

.note-content :deep(h2) {
    margin: 2.5rem 0 1rem;
    font-size: 1.375rem;
    font-weight: 700;
    line-height: 1.4;
}

.note-content :deep(h3) {
    margin: 2rem 0 0.75rem;
    font-size: 1.125rem;
    font-weight: 700;
}

.note-content :deep(p) {
    margin-bottom: 1.25rem;
    line-height: 1.9;
}

.note-content :deep(ul),
.note-content :deep(ol) {
    margin-bottom: 1.25rem;
    padding-left: 1.4rem;
}

.note-content :deep(ol > li) {
    list-style: decimal;
}

.note-content :deep(blockquote) {
    margin-bottom: 1.25rem;
    padding-left: 1rem;
    border-left: 3px solid var(--hairline);
    color: rgb(var(--v-theme-lightgrey));
}

.note-content :deep(pre) {
    margin-bottom: 1.25rem;
    padding: 1rem;
    overflow-x: auto;
    border-radius: var(--radius-control);
    background: #24292e; /* github-dark 底色 */
    color: #e1e4e8;
    font-size: 0.875rem;
    line-height: 1.6;
}

.note-content :deep(pre code *) {
    margin-bottom: 0;
}

.note-content :deep(:not(pre) > code) {
    padding: 0.1em 0.35em;
    border-radius: 4px;
    background: var(--hairline);
    font-size: 0.9em;
    overflow-wrap: anywhere;
}

.note-content :deep(img) {
    max-width: 100%;
    height: auto;
    border-radius: var(--radius-control);
}

.note-content :deep(table) {
    display: block;
    margin-bottom: 1.25rem;
    overflow-x: auto;
    border-collapse: collapse;
}

.note-content :deep(th),
.note-content :deep(td) {
    padding: 0.4rem 0.75rem;
    border: 1px solid var(--hairline);
}
</style>
