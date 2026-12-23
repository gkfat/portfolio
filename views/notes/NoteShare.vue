<template>
    <div class="note-share rule-top pt-5 mt-10 d-flex flex-wrap align-center ga-2">
        <span class="text-body-2 text-lightgrey me-2">分享這篇</span>
        <v-btn
            v-for="target in targets"
            :key="target.label"
            :href="target.href"
            :prepend-icon="target.icon"
            target="_blank"
            rel="noopener noreferrer"
            size="small"
            variant="outlined"
            color="primary"
            class="text-none"
        >
            {{ target.label }}
        </v-btn>
        <v-btn
            size="small"
            variant="outlined"
            color="primary"
            class="text-none"
            :prepend-icon="copyState === 'copied' ? 'mdi-check' : 'mdi-link-variant'"
            @click="copyLink"
        >
            複製連結
        </v-btn>
        <span class="text-body-2 text-lightgrey" role="status">
            <template v-if="copyState === 'copied'">已複製</template>
            <template v-else-if="copyState === 'failed'">無法複製，請手動複製網址列</template>
        </span>
    </div>
</template>

<script setup lang="ts">
import { siteConfig } from '~/config/config';

const props = defineProps<{ title: string }>();

const route = useRoute();

// 與 canonical 一致：正式網域 + 無尾斜線的路徑
const url = computed(() => `${siteConfig.domain}${route.path.replace(/\/$/, '')}`);

const targets = computed(() => {
    const encoded = encodeURIComponent(url.value);

    return [
        {
            label: 'Facebook',
            icon: 'mdi-facebook',
            href: `https://www.facebook.com/sharer/sharer.php?u=${encoded}`,
        }, {
            label: 'LinkedIn',
            icon: 'mdi-linkedin',
            href: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`,
        },
    ];
});

type CopyState = 'idle' | 'copied' | 'failed';

const copyState = ref<CopyState>('idle');
let resetTimer: ReturnType<typeof setTimeout> | undefined;

const copyLink = async () => {
    clearTimeout(resetTimer);

    try {
        await navigator.clipboard.writeText(url.value);
        copyState.value = 'copied';
    } catch (error) {
        console.error(`複製連結失敗：${props.title}`, error);
        copyState.value = 'failed';
    }

    resetTimer = setTimeout(() => {
        copyState.value = 'idle';
    }, 3000);
};

onBeforeUnmount(() => clearTimeout(resetTimer));
</script>
