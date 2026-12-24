<template>
    <section class="work-detail">
        <v-container :max-width="1200" class="mx-auto px-6 px-md-16">
            <v-row no-gutters>
                <!-- 左側 meta（3 欄） -->
                <v-col
                    cols="12"
                    md="3"
                    class="pe-md-6 mb-8 mb-md-0"
                >
                    <div class="meta-sticky">
                        <v-btn
                            variant="text"
                            color="primary"
                            :to="localePath('/works')"
                            prepend-icon="mdi-arrow-left"
                            class="text-none px-0 mb-4"
                            :ripple="false"
                        >
                            {{ copy.works.detail.back }}
                        </v-btn>

                        <div class="meta-card soft-card">
                            <dl class="meta-list">
                                <div v-if="typeLabel" class="meta-item is-half">
                                    <dt>{{ copy.works.detail.projectType }}</dt>
                                    <dd>{{ typeLabel }}</dd>
                                </div>
                                <div class="meta-item is-half">
                                    <dt>{{ work.period ? copy.works.detail.period : copy.works.detail.year }}</dt>
                                    <dd>{{ work.period ?? work.year }}</dd>
                                </div>
                                <div v-if="work.industry" class="meta-item">
                                    <dt>{{ copy.works.detail.industry }}</dt>
                                    <dd>{{ work.industry }}</dd>
                                </div>
                                <div v-if="work.roles?.length" class="meta-item">
                                    <dt>{{ copy.works.detail.role }}</dt>
                                    <dd>
                                        <ul class="meta-tags">
                                            <li v-for="role in work.roles" :key="role">
                                                {{ role }}
                                            </li>
                                        </ul>
                                    </dd>
                                </div>
                                <div class="meta-item">
                                    <dt>{{ copy.works.detail.builtWith }}</dt>
                                    <dd>
                                        <ul class="meta-tags">
                                            <li v-for="tech in work.tech" :key="tech">
                                                {{ tech }}
                                            </li>
                                        </ul>
                                    </dd>
                                </div>
                            </dl>

                            <div v-if="work.github || work.url" class="meta-links">
                                <v-btn
                                    v-if="work.url"
                                    prepend-icon="mdi-open-in-new"
                                    variant="outlined"
                                    size="small"
                                    :href="work.url"
                                    target="_blank"
                                    color="primary"
                                    class="text-none"
                                >
                                    {{ copy.works.detail.website }}
                                </v-btn>
                                <v-btn
                                    v-if="work.github"
                                    prepend-icon="mdi-github"
                                    variant="outlined"
                                    size="small"
                                    :href="work.github"
                                    target="_blank"
                                    color="primary"
                                    class="text-none"
                                >
                                    {{ copy.works.detail.github }}
                                </v-btn>
                            </div>
                        </div>
                    </div>
                </v-col>

                <!-- 右側內容（9 欄） -->
                <v-col
                    cols="12"
                    md="9"
                    class="work-main"
                >
                    <header class="work-card soft-card">
                        <h1 class="display-title mb-3" :style="{ fontSize: 'clamp(1.375rem, 2.4vw, 1.75rem)' }">
                            {{ work.title }}
                        </h1>
                        <p class="text-body-2 text-lightgrey mb-0">
                            {{ work.description }}
                        </p>
                    </header>

                    <div class="work-content work-card soft-card mt-4">
                        <MDContentRenderer :content="work" />
                    </div>

                    <!-- 中文版：案例到入口的路徑 -->
                    <div
                        v-if="isZh"
                        class="work-cta soft-card mt-4"
                    >
                        <p class="text-subtitle-1 font-weight-bold mb-2">
                            有類似的流程問題？先從健檢開始
                        </p>
                        <p class="text-body-2 text-lightgrey mb-4">
                            一至兩週盤點一個部門的作業流程，報告歸你。
                        </p>
                        <div class="d-flex flex-wrap ga-3">
                            <v-btn
                                :to="localePath('/health-check')"
                                color="secondary"
                                variant="flat"
                                class="text-none"
                            >
                                看健檢內容
                            </v-btn>
                            <v-btn
                                :to="localePath('/contact?type=health-check')"
                                color="primary"
                                variant="outlined"
                                class="text-none"
                            >
                                申請健檢
                            </v-btn>
                        </div>
                    </div>

                    <!-- Related Works -->
                    <div v-if="relatedWorks?.length" class="mt-16">
                        <p class="eyebrow text-secondary mb-4">
                            {{ copy.works.detail.related }}
                        </p>
                        <v-row>
                            <v-col
                                v-for="relatedWork in relatedWorks"
                                :key="relatedWork.slug"
                                cols="12"
                                sm="6"
                                class="pa-2"
                            >
                                <WorkCard :work="relatedWork" />
                            </v-col>
                        </v-row>
                    </div>
                </v-col>
            </v-row>
        </v-container>
    </section>
</template>

<script setup lang="ts">
import MDContentRenderer from '~/components/ui/MDContentRenderer.vue';
import WorkCard from '~/components/ui/WorkCard.vue';
import type { Work } from '~/types';

const props = defineProps<{ work: Work }>();

const copy = useCopy();
const localePath = useLocalePath();

const typeLabel = computed(() => (props.work.type ? copy.value.cases.workTypes[props.work.type] : undefined));

// Query related works based on related_works slugs
const { locale } = useI18n();
const isZh = computed(() => locale.value === 'zh-TW');

const { data: allWorks } = await useAsyncData(`all-works-for-related-${locale.value}`, () =>
    queryContent<Work>('/works').where({ _locale: locale.value }).find(),
);

const relatedWorks = computed(() => {
    if (!props.work.related_works?.length || !allWorks.value) return [];

    return props.work.related_works
        .map(slug => allWorks.value!.find(work => work.slug === slug))
        .filter(Boolean) as Work[];
});
</script>

<style scoped>
.work-card {
    padding: 20px;
}

@media (min-width: 600px) {
    .work-card {
        padding: 32px 36px;
    }
}

/* 卡片內第一個章節標題不需要再畫分隔線 */
.work-content :deep(.content-md > h2:first-child) {
    margin-top: 0;
    padding-top: 0;
    border-top: 0;
}

.work-cta {
    padding: 24px 26px;
}

.work-detail {
    padding-top: 100px;
    padding-bottom: 96px;
}

@media (min-width: 600px) {
    .work-detail {
        padding-top: 140px;
    }
}

@media (min-width: 960px) {
    /* 與左側卡片頂端對齊：返回按鈕高度 36px + 間距 16px */
    /* 需高於 Vuetify no-gutters 對欄位 padding 的歸零 */
    .v-row > .work-main {
        padding-top: 52px;
    }

    .meta-sticky {
        position: sticky;
        top: 96px;
    }
}

.meta-card {
    padding: 20px;
}

.meta-list {
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
    column-gap: 12px;
}

.meta-item {
    grid-column: 1 / -1;
    padding: 12px 0;
    border-top: 1px solid var(--hairline);
}

.meta-item.is-half {
    grid-column: auto;
}

/* 第一列不需要分隔線 */
.meta-item:first-child,
.meta-item.is-half + .meta-item.is-half {
    padding-top: 0;
    border-top: 0;
}

.meta-item:first-child {
    padding-bottom: 12px;
}

.meta-item dt {
    margin-bottom: 4px;
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    white-space: nowrap;
    line-height: 1.6;
    text-transform: uppercase;
}

.meta-item dd {
    color: rgb(var(--v-theme-primary));
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.6;
}

.meta-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 2px 0 0;
    list-style: none;
}

.meta-tags li {
    padding: 2px 8px;
    border-radius: 6px;
    background: rgba(var(--v-theme-dark), 0.6);
    font-size: 0.8125rem;
}

.meta-links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding-top: 16px;
    border-top: 1px solid var(--hairline);
}

.meta-links .v-btn {
    flex: 1 1 auto;
}

/* Case Study 章節標題：霧藍色條 + 深色大字，上方分隔線區隔段落 */
.work-content :deep(h2) {
    display: flex;
    align-items: center;
    gap: 10px;
    border-top: 1px solid var(--hairline);
    padding-top: 1.5rem;
    margin: 2.5rem 0 1rem;
    font-size: 1.1875rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    line-height: 1.4;
    text-transform: uppercase;
    /* 圖片列表標題帶 text-secondary（!important），需一併覆寫 */
    color: rgb(var(--v-theme-primary)) !important;
}

.work-content :deep(h2)::before {
    content: '';
    flex: none;
    width: 4px;
    height: 1.1em;
    border-radius: 2px;
    background: rgb(var(--v-theme-secondary));
}

.work-content :deep(h3) {
    font-size: 1.05rem;
    font-weight: 700;
}

.work-content :deep(p),
.work-content :deep(li) {
    line-height: 1.8;
}
</style>
