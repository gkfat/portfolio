<template>
    <div class="page-cta soft-card">
        <h2 class="page-cta-title">
            {{ title }}
        </h2>
        <p
            v-if="lead"
            class="text-body-1 text-lightgrey mb-6"
            :style="{ maxWidth: '640px' }"
        >
            {{ lead }}
        </p>
        <div class="d-flex flex-wrap ga-3">
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    title: string;
    lead?: string;
}>();
</script>

<style scoped>
.page-cta {
    padding: 32px 28px;
}

@media (min-width: 960px) {
    .page-cta {
        padding: 44px 48px;
    }
}

.page-cta-title {
    margin: 0 0 12px;
    font-size: clamp(1.375rem, 2.5vw, 1.75rem);
    font-weight: 700;
    line-height: 1.3;
}
</style>
