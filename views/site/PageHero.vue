<template>
    <section class="page-hero">
        <v-container :max-width="1200" class="mx-auto px-6 px-md-16">
            <p v-if="eyebrow" class="eyebrow text-secondary mb-4">
                {{ eyebrow }}
            </p>
            <h1 class="display-title mb-6">
                {{ title }}
            </h1>
            <p
                v-if="lead"
                class="text-h6 font-weight-regular text-lightgrey mb-0"
                :style="{ maxWidth: '760px', lineHeight: 1.8 }"
            >
                {{ lead }}
            </p>
            <slot />
        </v-container>
    </section>
</template>

<script setup lang="ts">
defineProps<{
    title: string;
    eyebrow?: string;
    lead?: string;
}>();
</script>

<style scoped>
.page-hero {
    padding-top: 100px;
    padding-bottom: 32px;
}

@media (min-width: 600px) {
    .page-hero {
        padding-top: 140px;
    }
}
</style>
