<template>
    <v-hover>
        <template #default="{ isHovering, props }">
            <v-card
                v-bind="props"
                class="h-100 pa-5 d-flex flex-column"
                color="surface"
                rounded="xl"
                variant="flat"
                :style="{
                    border: `1px solid ${isHovering ? 'rgb(var(--v-theme-secondary))' : 'var(--hairline)'}`,
                    boxShadow: isHovering ? 'var(--shadow-card-hover)' : 'var(--shadow-card)',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                }"
            >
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
            </v-card>
        </template>
    </v-hover>
</template>

<script lang="ts" setup>
import type { Work } from '~/types';

// 不命名為 props，避免與 v-hover slot 的 props 衝突
const cardProps = defineProps<{
    work: Work
}>();

const copy = useCopy();
const localePath = useLocalePath();

const typeLabel = computed(() => (cardProps.work.type ? copy.value.cases.workTypes[cardProps.work.type] : undefined));
</script>

<style scoped>
/* 頁首列高度固定（等同圖示按鈕高度），避免有無連結造成標題位置不一 */
.card-head {
    min-height: 40px;
}
</style>
