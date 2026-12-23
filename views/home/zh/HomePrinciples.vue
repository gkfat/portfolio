<template>
    <ol class="principles">
        <li
            v-for="(item, i) in principles"
            :key="item.text"
            v-reveal="i * 40"
            class="soft-card principle"
        >
            <p class="eyebrow text-secondary mb-2">
                {{ String(i + 1).padStart(2, '0') }}
            </p>
            <p class="text-body-1 mb-2">
                {{ item.text }}
            </p>
            <NuxtLink
                v-if="item.link"
                :to="localePath(item.link.to)"
                class="principle-link"
            >
                {{ item.link.label }} →
            </NuxtLink>
        </li>
    </ol>
</template>

<script setup lang="ts">
const localePath = useLocalePath();

const principles = [
    {
        text: 'AI 只做整理與草擬，價格、核准等關鍵決定交給規則與人。',
        link: {
            label: '看案例：Orderflow', to: '/works/2026-business-ops-agent',
        },
    },
    { text: '不為了用 AI 而用 AI。小工具、試算表改造，甚至不做，都會寫進建議裡。' },
    { text: '需求不叫客戶自己講清楚。拆解、排優先順序、定義驗收，是我的工作。' },
];
</script>

<style scoped>
.principles {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
    margin: 0;
    padding: 0;
    list-style: none;
}

@media (min-width: 960px) {
    .principles {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}

.principle {
    padding: 24px 26px;
}

.principle-link {
    color: rgb(var(--v-theme-secondary));
    font-size: 0.9375rem;
    font-weight: 600;
    text-decoration: none;
}

.principle-link:hover {
    text-decoration: underline;
}
</style>
