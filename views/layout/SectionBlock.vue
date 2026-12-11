<template>
    <section
        :id="id"
        class="section-block"
    >
        <v-container :max-width="1200" class="mx-auto px-6 px-md-16">
            <!-- 無標題（Hero）：滿版 -->
            <slot v-if="!title" />

            <template v-else>
                <FlowDivider class="mb-10" />

                <header class="section-header mb-8">
                    <FlowMark />
                    <h2 class="section-title">
                        {{ title }}
                    </h2>
                    <span
                        v-if="subtitle"
                        class="section-subtitle"
                    >
                        {{ subtitle }}
                    </span>
                </header>

                <slot />
            </template>
        </v-container>
    </section>
</template>

<script setup lang="ts">
import FlowDivider from '~/components/ui/FlowDivider.vue';
import FlowMark from '~/components/ui/FlowMark.vue';

defineProps<{
    id?: string;
    title?: string;
    subtitle?: string;
}>();
</script>

<style scoped>
.section-block {
    padding-top: 56px;
    padding-bottom: 8px;
}

@media (min-width: 600px) {
    .section-block {
        padding-top: 80px;
        padding-bottom: 16px;
    }
}

.section-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 16px;
}
</style>
