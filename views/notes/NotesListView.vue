<template>
    <section class="notes-list">
        <v-container :max-width="1200" class="mx-auto px-6 px-md-16">
            <p class="eyebrow text-secondary mb-4">
                Notes
            </p>
            <h1 class="display-title mb-6">
                筆記
            </h1>
            <p class="text-h6 font-weight-regular text-lightgrey mb-12" :style="{ maxWidth: '720px', lineHeight: 1.7 }">
                做需求拆解、系統開發與接案過程中，想通的事。
            </p>

            <article
                v-for="note in notes"
                :key="note.slug"
                class="rule-top py-6"
            >
                <v-row no-gutters class="align-baseline">
                    <v-col cols="12" sm="2">
                        <time class="text-body-1 text-lightgrey" :datetime="note.date">{{ note.date }}</time>
                    </v-col>
                    <v-col cols="12" sm="10">
                        <p class="eyebrow text-secondary mb-1">
                            {{ note.category }}
                        </p>
                        <h2 class="text-h6 font-weight-bold mb-2">
                            <NuxtLink :to="localePath(`/notes/${note.slug}`)" class="note-title text-primary text-decoration-none">
                                {{ note.title }}
                            </NuxtLink>
                        </h2>
                        <p class="text-body-2 text-lightgrey">
                            {{ note.description }}
                        </p>
                    </v-col>
                </v-row>
            </article>
            <div class="rule-top" />
        </v-container>
    </section>
</template>

<script setup lang="ts">
import type { Note } from '~/types';

const localePath = useLocalePath();

const { data: notes } = await useAsyncData('notes', () =>
    queryContent<Note>('/notes')
        .where({ _locale: 'zh-TW' })
        .sort({ date: -1 })
        .find(),
);
</script>

<style scoped>
.notes-list {
    padding-top: 100px;
    padding-bottom: 96px;
}

@media (min-width: 600px) {
    .notes-list {
        padding-top: 140px;
    }
}

.note-title {
    transition: color 0.2s;
}

.note-title:hover {
    color: rgb(var(--v-theme-secondary)) !important;
}
</style>
