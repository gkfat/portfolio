<template>
    <div class="device-mockup">
        <!-- Desktop -->
        <ScreenshotFrame ratio="16 / 10">
            <img
                :src="desktopSrc"
                :alt="copy.ui.desktopAlt.replace('{alt}', alt)"
                class="device-desktop-img"
                loading="lazy"
            >
        </ScreenshotFrame>

        <!-- Mobile -->
        <div
            v-if="mobileSrc"
            class="device-mobile"
        >
            <img
                :src="mobileSrc"
                :alt="copy.ui.mobileAlt.replace('{alt}', alt)"
                class="device-mobile-img"
                loading="lazy"
            >
        </div>
    </div>
</template>

<script lang="ts" setup>
import ScreenshotFrame from '~/components/ui/ScreenshotFrame.vue';

defineProps<{
    desktopSrc: string;
    mobileSrc?: string;
    alt: string;
}>();

const copy = useCopy();
</script>

<style scoped>
.device-mockup {
    position: relative;
    padding-bottom: 28px;
    padding-right: 28px;
}

.device-desktop-img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top left;
}

.device-mobile {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 24%;
    min-width: 88px;
    border: 4px solid rgb(var(--v-theme-background));
    outline: 1px solid var(--hairline);
    border-radius: 18px;
    box-shadow: var(--shadow-card);
    background: rgb(var(--v-theme-surface));
    overflow: hidden;
}

.device-mobile-img {
    display: block;
    width: 100%;
    aspect-ratio: 9 / 19;
    object-fit: cover;
    object-position: top;
}
</style>
