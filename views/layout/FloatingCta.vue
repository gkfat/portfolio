<template>
    <v-btn
        v-if="visible"
        :to="localePath(copy.header.ctaTo ?? '/contact')"
        color="secondary"
        variant="flat"
        rounded="pill"
        size="large"
        class="floating-cta text-none"
        append-icon="mdi-arrow-top-right"
    >
        {{ copy.header.cta }}
    </v-btn>
</template>

<script setup lang="ts">
const copy = useCopy();
const localePath = useLocalePath();
const route = useRoute();
const { drawer } = useNavigator();

// 已在聯絡頁或選單展開時不顯示
const visible = computed(() => Boolean(copy.value.header.ctaTo)
    && !drawer.value
    && !/^\/contact(\/|$)/.test(route.path));
</script>

<style scoped>
.floating-cta {
    position: fixed;
    z-index: 999;
    right: 24px;
    bottom: 24px;
    box-shadow: 0 8px 20px rgba(47, 95, 134, 0.32) !important;
}
</style>
