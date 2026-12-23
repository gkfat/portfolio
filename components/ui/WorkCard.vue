<template>
    <v-hover>
        <template #default="{ isHovering, props }">
            <v-card
                v-bind="props"
                class="h-100 d-flex flex-column"
                color="surface"
                rounded="xl"
                variant="flat"
                :style="{
                    border: `1px solid ${isHovering ? 'rgb(var(--v-theme-secondary))' : 'var(--hairline)'}`,
                    boxShadow: isHovering ? 'var(--shadow-card-hover)' : 'var(--shadow-card)',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                }"
            >
                <!-- 封面僅作視覺入口，鍵盤與螢幕閱讀器使用下方標題連結 -->
                <NuxtLink
                    :to="localePath(`/works/${work.slug}`)"
                    class="card-cover d-flex align-center justify-center text-decoration-none"
                    :title="work.title"
                    tabindex="-1"
                    aria-hidden="true"
                >
                    <ScreenshotFrame v-if="cover" bare>
                        <NuxtImg
                            :src="cover"
                            alt=""
                            loading="lazy"
                            width="600"
                            class="card-cover-image"
                        />
                    </ScreenshotFrame>
                    <v-icon
                        v-else
                        size="40"
                        class="text-lightgrey"
                    >
                        mdi-briefcase-outline
                    </v-icon>
                </NuxtLink>

                <div class="pa-5 d-flex flex-column flex-grow-1">
                    <div class="card-head d-flex align-center mb-4">
                        <span class="eyebrow text-lightgrey">
                            {{ work.year }}<template v-if="typeLabel"> · {{ typeLabel }}</template>
                        </span>
                        <v-spacer />
                        <v-btn
                            v-if="work.github"
                            variant="plain"
                            target="_blank"
                            color="primary"
                            icon="mdi-github"
                            size="small"
                            :href="work.github"
                            :ripple="false"
                            :aria-label="`${work.title} GitHub`"
                        />
                        <v-btn
                            v-if="work.url"
                            variant="plain"
                            target="_blank"
                            color="primary"
                            icon="mdi-open-in-new"
                            size="small"
                            :href="work.url"
                            :ripple="false"
                            :aria-label="`${work.title} ${copy.works.websiteAria}`"
                        />
                    </div>

                    <NuxtLink
                        :to="localePath(`/works/${work.slug}`)"
                        class="text-decoration-none"
                    >
                        <h3
                            class="text-h6 font-weight-bold mb-3"
                            :class="isHovering ? 'text-secondary' : 'text-primary'"
                            :style="{ transition: 'color 0.2s' }"
                        >
                            {{ work.title }}
                        </h3>
                    </NuxtLink>
                    <p class="text-body-2 text-lightgrey">
                        {{ work.description }}
                    </p>
                </div>
            </v-card>
        </template>
    </v-hover>
</template>

<script lang="ts" setup>
import ScreenshotFrame from '~/components/ui/ScreenshotFrame.vue';
import type { Work } from '~/types';

// 不命名為 props，避免與 v-hover slot 的 props 衝突
const cardProps = defineProps<{
    work: Work
}>();

const copy = useCopy();
const localePath = useLocalePath();

const typeLabel = computed(() => (cardProps.work.type ? copy.value.cases.workTypes[cardProps.work.type] : undefined));
const cover = computed(() => cardProps.work.featured?.mockup.desktop ?? cardProps.work.images?.[0]);
</script>

<style scoped>
.card-cover {
    width: 100%;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    border-bottom: 1px solid var(--hairline);
    background: var(--hairline);
}

.card-cover-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
}

/* 頁首列高度固定（等同圖示按鈕高度），避免有無連結造成標題位置不一 */
.card-head {
    min-height: 40px;
}
</style>
