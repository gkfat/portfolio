<template>
    <!-- 站內的筆記／案例連結以小卡片呈現 -->
    <NuxtLink
        v-if="cardLabel"
        :href="href"
        :target="target"
        class="link-card"
    >
        <span class="link-card-body">
            <span class="link-card-label">{{ cardLabel }}</span>
            <span class="link-card-title"><slot /></span>
        </span>
        <v-icon class="link-card-arrow" size="18">
            mdi-arrow-right
        </v-icon>
    </NuxtLink>

    <NuxtLink
        v-else
        :href="href"
        :target="isExternal ? '_blank' : target"
        :rel="isExternal ? 'noopener noreferrer' : undefined"
    >
        <slot />
    </NuxtLink>
</template>

<script lang="ts" setup>
const props = defineProps<{
    href?: string;
    target?: '_blank' | '_parent' | '_self' | '_top' | (string & object) | null;
}>();

// 外部網址（http/https）一律開新分頁；站內連結維持原行為
const isExternal = computed(() => /^https?:\/\//i.test(props.href ?? ''));

// 僅單篇內容頁（可帶語系前綴）顯示為卡片；列表頁與頁內錨點維持一般連結
const CONTENT_LINK = /^(?:\/en)?\/(notes|works)\/[\w-]+$/;

const { locale } = useI18n();

const cardLabel = computed(() => {
    const section = CONTENT_LINK.exec(props.href ?? '')?.[1];

    if (!section) return undefined;

    const isZh = locale.value === 'zh-TW';

    if (section === 'notes') return isZh ? '延伸閱讀' : 'Related note';

    return isZh ? '相關案例' : 'Related case';
});
</script>

<style scoped>
.link-card {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0.75rem 0;
    padding: 12px 16px;
    border: 1px solid var(--hairline);
    border-radius: var(--radius-control);
    background: rgb(var(--v-theme-surface));
    box-shadow: var(--shadow-card);
    color: rgb(var(--v-theme-primary));
    line-height: 1.5;
    text-decoration: none;
    transition: box-shadow 0.15s, border-color 0.15s;
}

.link-card:hover {
    border-color: rgb(var(--v-theme-secondary));
    box-shadow: var(--shadow-card-hover);
}

.link-card-body {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    margin: 0;
}

.link-card-label {
    margin: 0 0 2px;
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.75rem;
    letter-spacing: 0.06em;
}

.link-card-title {
    margin: 0;
    font-size: 0.9375rem;
    font-weight: 600;
}

.link-card-arrow {
    margin: 0;
    color: rgb(var(--v-theme-secondary));
}
</style>
