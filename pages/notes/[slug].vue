<template>
    <NoteDetailView :note="note" :related="related" />
</template>

<script setup lang="ts">
import NoteDetailView from '~/views/notes/NoteDetailView.vue';
import { siteConfig } from '~/config/config';
import type {
    Note, NoteDetail,
} from '~/types';

// 文章目前只有中文版，不產生 /en/notes
defineI18nRoute({ locales: ['zh-TW'] });

const route = useRoute();
const slug = route.params.slug as string;

const note = await queryContent<NoteDetail>('/notes').where({
    slug, _locale: 'zh-TW',
}).findOne();

if (!note) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Note not found',
    });
}

const { data: related } = await useAsyncData(`note-related-${slug}`, async () => {
    const all = await queryContent<Note>('/notes')
        .where({ _locale: 'zh-TW' })
        .only([
            'slug',
            'title',
            'date',
            'category',
            'description',
        ])
        .sort({ date: -1 })
        .find();

    return pickRelatedNotes(note, all);
}, { default: () => [] });

useSeo({
    key: 'note',
    contentData: note,
});

useSchemaOrg([
    {
        '@type': 'Article',
        headline: note.title,
        description: note.description,
        datePublished: note.date,
        inLanguage: 'zh-TW',
        author: {
            '@type': 'Person',
            name: siteConfig.siteName,
        },
    },
]);
</script>
