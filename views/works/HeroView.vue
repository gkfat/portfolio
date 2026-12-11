<template>
    <section class="works-hero">
        <v-container :max-width="1200" class="mx-auto px-6 px-md-16">
            <p class="eyebrow text-secondary mb-4">
                {{ copy.works.eyebrow }}
            </p>
            <h1 class="display-title mb-6">
                {{ copy.works.title }}
            </h1>
            <p class="text-h6 font-weight-regular text-lightgrey" :style="{ maxWidth: '720px', lineHeight: 1.7 }">
                {{ copy.works.lead }}
            </p>
        </v-container>
    </section>
</template>

<script setup lang="ts">
const copy = useCopy();
</script>

<style scoped>
.works-hero {
    padding-top: 100px;
    padding-bottom: 48px;
}

@media (min-width: 600px) {
    .works-hero {
        padding-top: 140px;
    }
}
</style>
