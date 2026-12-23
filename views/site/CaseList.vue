<template>
    <v-row v-if="works.length">
        <v-col
            v-for="work in works"
            :key="work.slug"
            cols="12"
            sm="6"
            lg="4"
        >
            <WorkCard :work="work" />
        </v-col>
    </v-row>
</template>

<script setup lang="ts">
import WorkCard from '~/components/ui/WorkCard.vue';
import type { Work } from '~/types';

const props = defineProps<{
    slugs: readonly string[];
}>();

const { locale } = useI18n();

// 依傳入的 slug 順序顯示；查不到的 slug 直接略過
const { data } = await useAsyncData(`case-list-${locale.value}-${props.slugs.join('|')}`, () =>
    queryContent<Work>('/works')
        .where({
            _locale: locale.value, slug: { $in: [...props.slugs] },
        })
        .find(),
);

const works = computed(() => props.slugs
    .map(slug => (data.value ?? []).find(work => work.slug === slug))
    .filter((work): work is Work => Boolean(work)));
</script>
