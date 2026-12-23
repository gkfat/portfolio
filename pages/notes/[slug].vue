<template>
    <NoteDetailView
        :note="note"
        :related="related"
        :series="seriesNav"
    />
</template>

<script setup lang="ts">
import NoteDetailView from '~/views/notes/NoteDetailView.vue';
import { siteConfig } from '~/config/config';
import type {
    Note, NoteDetail, NoteSeriesNav,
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

// 系列導覽：同 series 的文章依 seriesOrder 排序，推導上一篇／下一篇
const { data: seriesNav } = await useAsyncData(`note-series-${slug}`, async (): Promise<NoteSeriesNav | null> => {
    if (!note.series) return null;

    const siblings = await queryContent<Note>('/notes')
        .where({
            _locale: 'zh-TW', series: note.series,
        })
        .only([
            'slug',
            'title',
            'seriesOrder',
        ])
        .find();
    const ordered = [...siblings].sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0));
    const index = ordered.findIndex(item => item.slug === slug);

    if (index === -1) return null;

    return {
        name: note.series,
        index: index + 1,
        total: ordered.length,
        prev: ordered[index - 1],
        next: ordered[index + 1],
    };
}, { default: () => null });

const noteUrl = `${siteConfig.domain}/notes/${slug}`;

useSeo({
    key: 'note',
    contentData: note,
    keywords: note.keywords?.join(', ') ?? '',
    type: 'article',
    publishedTime: note.date,
});

useSchemaOrg([
    {
        '@type': 'Article',
        'headline': note.title,
        'description': note.description,
        'url': noteUrl,
        'mainEntityOfPage': noteUrl,
        'image': `${siteConfig.domain}${siteConfig.defaultImageZh}`,
        'datePublished': note.date,
        'dateModified': note.updated ?? note.date,
        'inLanguage': 'zh-TW',
        'keywords': note.keywords?.join(', '),
        'author': {
            '@type': 'Person',
            'name': siteConfig.siteName,
            'url': `${siteConfig.domain}/about`,
        },
        'publisher': {
            '@type': 'Person',
            'name': siteConfig.siteName,
            'url': siteConfig.domain,
        },
        // 系列文章標示所屬系列
        ...(note.series ? {
            isPartOf: {
                '@type': 'CreativeWorkSeries',
                'name': note.series,
            },
        } : {}),
    },
]);
</script>
