<template>
    <div class="problems">
        <section
            v-for="(item, i) in copy.problems.items"
            :key="item.title"
            v-reveal="i * 40"
            class="problem soft-card"
        >
            <h3 class="text-h6 font-weight-bold mb-2">
                {{ item.title }}
            </h3>
            <p class="text-body-2 text-lightgrey mb-0">
                {{ item.desc }}
            </p>
            <NuxtLink
                v-if="item.withOrderflowCase"
                :to="localePath(ORDERFLOW_CASE_PATH)"
                class="case-link"
            >
                {{ copy.problems.caseLinkPrefix }}{{ copy.problems.orderflowTitle }} →
            </NuxtLink>
        </section>
    </div>
</template>

<script lang="ts" setup>
const ORDERFLOW_CASE_PATH = '/works/2026-business-ops-agent';

const copy = useCopy();
const localePath = useLocalePath();
</script>

<style scoped>
.problems {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
    padding-top: 0;
}

/* 4 項固定 2×2，避免 3+1 的孤行 */
@media (min-width: 600px) {
    .problems {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.case-link {
    display: inline-block;
    margin-top: 12px;
    color: rgb(var(--v-theme-secondary));
    font-size: 0.875rem;
    font-weight: 600;
    text-decoration: none;
}

.case-link:hover {
    text-decoration: underline;
}

.problem {
    padding: 24px 26px;
}
</style>
