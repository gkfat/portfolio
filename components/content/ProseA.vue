<template>
    <NuxtLink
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
</script>
