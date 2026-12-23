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
                            class="text-none px-0 mb-6"
                            :ripple="false"
                        >
                            {{ copy.works.detail.back }}
                        </v-btn>

                        <template v-if="typeLabel">
                            <p class="eyebrow text-lightgrey mb-1">
                                {{ copy.works.detail.projectType }}
                            </p>
                            <p class="text-body-1 mb-5">
                                {{ typeLabel }}
                            </p>
                        </template>

                        <p class="eyebrow text-lightgrey mb-1">
                            {{ work.period ? copy.works.detail.period : copy.works.detail.year }}
                        </p>
                        <p class="text-body-1 mb-5">
                            {{ work.period ?? work.year }}
                        </p>

                        <template v-if="work.industry">
                            <p class="eyebrow text-lightgrey mb-1">
                                {{ copy.works.detail.industry }}
                            </p>
                            <p class="text-body-2 mb-5">
                                {{ work.industry }}
                            </p>
                        </template>

                        <template v-if="work.roles?.length">
                            <p class="eyebrow text-lightgrey mb-1">
                                {{ copy.works.detail.role }}
                            </p>
                            <p class="text-body-2 mb-5">
                                {{ work.roles.join(' · ') }}
                            </p>
                        </template>

                        <p class="eyebrow text-lightgrey mb-1">
                            {{ copy.works.detail.builtWith }}
                        </p>
                        <p class="text-body-2 mb-5">
                            {{ work.tech.join(' · ') }}
                        </p>

                        <div v-if="work.github || work.url" class="d-flex flex-column ga-2">
                            <v-btn
                                v-if="work.url"
                                prepend-icon="mdi-open-in-new"
                                variant="outlined"
                                :href="work.url"
                                target="_blank"
                                color="primary"
                                class="text-none justify-start"
                            >
                                {{ copy.works.detail.website }}
                            </v-btn>
                            <v-btn
                                v-if="work.github"
                                prepend-icon="mdi-github"
                                variant="outlined"
                                :href="work.github"
                                target="_blank"
                                color="primary"
                                class="text-none justify-start"
                            >
                                {{ copy.works.detail.github }}
                            </v-btn>
                        </div>
                    </div>
                </v-col>

                <!-- 右側內容（9 欄） -->
                <v-col
                    cols="12"
                    md="9"
                    class="rule-top pt-8 pt-md-10"
                >
                    <h1 class="display-title mb-6" :style="{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }">
                        {{ work.title }}
                    </h1>
                    <p class="text-h6 font-weight-regular text-lightgrey mb-10" :style="{ maxWidth: '720px', lineHeight: 1.7 }">
                        {{ work.description }}
                    </p>

                    <div class="work-content" :style="{ maxWidth: '760px' }">
                        <MDContentRenderer :content="work" />
                    </div>

                    <!-- 中文版：案例到入口的路徑 -->
                    <div
                        v-if="isZh"
                        class="work-cta soft-card mt-16"
                        :style="{ maxWidth: '760px' }"
                    >
                        <p class="text-subtitle-1 font-weight-bold mb-2">
                            有類似的流程問題？先從健檢開始
                        </p>
                        <p class="text-body-2 text-lightgrey mb-4">
                            一至兩週盤點一個部門、最多三條流程，報告歸你。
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
    .meta-sticky {
        position: sticky;
        top: 96px;
    }
}

/* Case Study 章節標題：Swiss 風格 eyebrow + 分隔線 */
.work-content :deep(h2) {
    border-top: 1px solid var(--hairline);
    padding-top: 1rem;
    margin: 2.5rem 0 1rem;
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: rgb(var(--v-theme-secondary));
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
