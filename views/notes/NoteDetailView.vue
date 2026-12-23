<template>
    <article class="note-detail">
        <v-container :max-width="1160" class="mx-auto px-6">
            <div class="note-layout" :class="{ 'has-aside': hasToc }">
                <div class="note-main">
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

                    <h1 class="display-title mb-4" :style="{ fontSize: 'clamp(1.625rem, 3.6vw, 2.375rem)' }">
                        {{ note.title }}
                    </h1>
                    <p class="text-body-2 text-lightgrey mb-10">
                        <time :datetime="note.date">{{ note.date }}</time> · {{ note.category }} · 約 {{ minutes }} 分鐘
                    </p>

                    <NoteToc
                        v-if="hasToc"
                        :links="tocLinks"
                        class="d-lg-none"
                    />

                    <div class="note-content rule-top pt-6">
                        <MDContentRenderer :content="note" />
                    </div>

                    <NoteSeriesNavBlock v-if="series" :series="series" />

                    <NoteShare :title="note.title" />

                    <NoteAuthor />

                    <NoteCta :group="group" />

                    <RelatedNotes :notes="related" />
                </div>

                <aside v-if="hasToc" class="note-aside d-none d-lg-block">
                    <NoteTocAside :links="tocLinks" />
                </aside>
            </div>
        </v-container>
    </article>
</template>

<script setup lang="ts">
import MDContentRenderer from '~/components/ui/MDContentRenderer.vue';
import NoteAuthor from '~/views/notes/NoteAuthor.vue';
import NoteCta from '~/views/notes/NoteCta.vue';
import NoteSeriesNavBlock from '~/views/notes/NoteSeriesNav.vue';
import NoteShare from '~/views/notes/NoteShare.vue';
import NoteToc from '~/views/notes/NoteToc.vue';
import NoteTocAside from '~/views/notes/NoteTocAside.vue';
import RelatedNotes from '~/views/notes/RelatedNotes.vue';
import type {
    Note, NoteDetail, NoteSeriesNav,
} from '~/types';

const props = defineProps<{
    note: NoteDetail; related: Note[]; series: NoteSeriesNav | null;
}>();

const localePath = useLocalePath();

const minutes = computed(() => readingMinutes(props.note.body.children));
const group = computed(() => noteGroupOf(props.note.category));

const tocLinks = computed(() => props.note.body.toc?.links ?? []);
const hasToc = computed(() => countTocLinks(tocLinks.value) >= MIN_TOC_LINKS);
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

/* 窄螢幕單欄置中；桌機（lg，1280px）起右側多一欄 sticky 目錄 */
.note-main {
    max-width: 808px;
    margin-inline: auto;
}

@media (min-width: 1280px) {
    .note-layout.has-aside {
        display: grid;
        grid-template-columns: minmax(0, 808px) 240px;
        gap: 56px;
        justify-content: center;
    }

    .note-layout.has-aside .note-main {
        margin-inline: 0;
    }

    .note-aside {
        position: sticky;
        top: 96px;
        align-self: start;
        max-height: calc(100vh - 128px);
        overflow-y: auto;
    }
}

.note-content :deep(h2),
.note-content :deep(h3) {
    scroll-margin-top: 88px;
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
