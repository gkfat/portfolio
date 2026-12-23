<template>
    <section :style="{ paddingBottom: '96px' }">
        <v-container :max-width="1200" class="mx-auto px-6 px-md-16">
            <!-- 分類篩選 -->
            <div class="d-flex ga-6 mb-6">
                <button
                    v-for="type in types"
                    :key="type.value"
                    type="button"
                    class="eyebrow filter-btn pb-2"
                    :class="selectedType === type.value ? 'text-secondary is-active' : 'text-lightgrey'"
                    @click="selectedType = type.value"
                >
                    {{ type.label }}
                </button>
            </div>

            <v-row>
                <v-col
                    v-for="work in filteredWorks"
                    :key="work.slug"
                    cols="12"
                    sm="6"
                    lg="4"
                >
                    <WorkCard :work="work" />
                </v-col>
            </v-row>
        </v-container>
    </section>
</template>

<script setup lang="ts">
import WorkCard from '~/components/ui/WorkCard.vue';
import type {
    Work, WorkType,
} from '~/types';

const copy = useCopy();

const allTypes = computed<{ value: WorkType; label: string }[]>(() => [
    {
        value: 'work', label: copy.value.works.filters.work,
    },
    {
        value: 'poc', label: copy.value.works.filters.poc,
    },
    {
        value: 'side_project', label: copy.value.works.filters.side_project,
    },
]);

const selectedType = ref<WorkType>('work');

const { locale } = useI18n();

const { data: works } = await useAsyncData(`works-${locale.value}`, () =>
    queryContent<Work>('/works')
        .where({ _locale: locale.value })
        .sort({ year: -1 })
        .find(),
);

const DEFAULT_ORDER = 999;

// 與目標客群最相關的合作專案置頂（CNC MES、派車整合、EIP 簽核），其餘依年份
const PRIORITY_SLUGS: ReadonlyArray<string> = [
    '2024-cnc-mes',
    '2024-welcabin-admin',
    '2021-asink-eip',
];

const priorityOf = (slug: string): number => {
    const index = PRIORITY_SLUGS.indexOf(slug);

    return index === -1 ? PRIORITY_SLUGS.length : index;
};

// 只顯示有作品的類型，避免出現空的篩選分頁（例如尚無 POC 時）
const types = computed(() =>
    allTypes.value.filter(type => (works.value ?? []).some(work => (work.type || 'work') === type.value)),
);

// 精選案例優先；其餘年份新到舊，同年度依 front matter 的 order（小的在前），未設定者維持原本順序
const filteredWorks = computed(() =>
    (works.value ?? [])
        .filter(work => (work.type || 'work') === selectedType.value)
        .sort((a, b) => priorityOf(a.slug) - priorityOf(b.slug)
            || Number(b.year) - Number(a.year)
            || (a.order ?? DEFAULT_ORDER) - (b.order ?? DEFAULT_ORDER)),
);
</script>

<style scoped>
.filter-btn {
    border-bottom: 2px solid transparent;
    cursor: pointer;
}

.filter-btn.is-active {
    border-bottom-color: rgb(var(--v-theme-secondary));
}
</style>
