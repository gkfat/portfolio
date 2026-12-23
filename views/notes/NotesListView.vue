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
                做需求拆解、系統開發與接案過程中，想通的事。寫給正在評估 AI 導入與流程改善的人，也寫給同行。
            </p>

            <!-- 精選：給第一次來的讀者的起點 -->
            <section
                v-if="featuredNotes.length"
                class="mb-14"
                aria-labelledby="notes-featured-heading"
            >
                <h2 id="notes-featured-heading" class="eyebrow text-secondary mb-4">
                    精選
                </h2>
                <v-row>
                    <v-col
                        v-for="note in featuredNotes"
                        :key="note.slug"
                        cols="12"
                        md="4"
                    >
                        <NuxtLink
                            :to="localePath(`/notes/${note.slug}`)"
                            class="featured-card soft-card d-block h-100 pa-5 text-decoration-none"
                        >
                            <p class="eyebrow text-secondary mb-2">
                                {{ note.category }}
                            </p>
                            <h3 class="text-subtitle-1 font-weight-bold text-primary mb-2">
                                {{ note.title }}
                            </h3>
                            <p class="featured-desc text-body-2 text-lightgrey mb-0">
                                {{ note.description }}
                            </p>
                        </NuxtLink>
                    </v-col>
                </v-row>
            </section>

            <div
                role="group"
                aria-label="文章分類"
                class="d-flex flex-wrap ga-2 mb-6"
            >
                <v-btn
                    v-for="option in filterOptions"
                    :key="option.key"
                    size="small"
                    rounded="pill"
                    class="text-none"
                    :color="selected === option.key ? 'secondary' : 'primary'"
                    :variant="selected === option.key ? 'flat' : 'outlined'"
                    :aria-pressed="selected === option.key"
                    @click="selected = option.key"
                >
                    {{ option.label }}
                    <span class="ms-2 filter-count">{{ option.count }}</span>
                </v-btn>
            </div>

            <article
                v-for="note in visibleNotes"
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

type FilterKey = 'all' | NoteLayer;

const localePath = useLocalePath();

const { data: notes } = await useAsyncData('notes', () =>
    queryContent<Note>('/notes')
        .where({ _locale: 'zh-TW' })
        .only([
            'slug',
            'title',
            'date',
            'category',
            'description',
            'featured',
        ])
        .sort({ date: -1 })
        .find(),
);

const allNotes = computed(() => notes.value ?? []);
const featuredNotes = computed(() => allNotes.value.filter(note => note.featured));

// 預設只看實作筆記；早期的技術學習紀錄收在「學習存檔」，不佔第一印象
const selected = ref<FilterKey>('practice');

const filterOptions = computed(() => [
    ...NOTE_LAYERS.map(layer => ({
        key: layer.key as FilterKey,
        label: layer.label,
        count: allNotes.value.filter(note => noteLayerOf(note.category) === layer.key).length,
    })).filter(option => option.count > 0), {
        key: 'all' as FilterKey, label: '全部', count: allNotes.value.length,
    },
]);

const visibleNotes = computed(() => (selected.value === 'all'
    ? allNotes.value
    : allNotes.value.filter(note => noteLayerOf(note.category) === selected.value)));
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

.featured-card {
    transition: border-color 0.2s, box-shadow 0.2s;
}

.featured-card:hover {
    border-color: rgb(var(--v-theme-secondary));
    box-shadow: var(--shadow-card-hover);
}

.featured-desc {
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
}

.filter-count {
    opacity: 0.7;
    font-size: 0.8125rem;
}
</style>
