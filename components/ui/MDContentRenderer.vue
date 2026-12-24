<template>
    <ImageGallery
        v-if="images?.length"
        class="mb-8"
        :images="images"
        :work-title="content.title"
    />

    <ContentRenderer class="content-md" :value="content"/>

    <!-- Image Gallery -->
    <section v-if="images?.length" class="mt-16">
        <h2 class="eyebrow text-secondary rule-top pt-4 mb-5">{{ copy.ui.imagesHeading }}</h2>
        <ImageGallery :images="images" :work-title="content.title"/>
    </section>
</template>

<script lang="ts" setup>
import ImageGallery from './ImageGallery.vue';

const props = defineProps<{
    content: {
        title?: string;
        images?: string[];
    }
}>();

const copy = useCopy();
const images = computed(() => props.content.images);
</script>
