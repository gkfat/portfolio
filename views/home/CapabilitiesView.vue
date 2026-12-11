<template>
    <div class="cards">
        <section
            v-for="group in copy.capabilities.groups"
            :key="group.title"
            class="card"
        >
            <h3 class="card-title">
                {{ group.title }}
            </h3>
            <div class="items">
                <p
                    v-for="item in group.items"
                    :key="item"
                    class="item"
                >
                    {{ item }}
                </p>
                <p
                    v-for="item in group.experiments"
                    :key="item"
                    class="item experiment"
                >
                    <span>{{ item }}</span>
                    <span class="tag">{{ copy.capabilities.experimentTag }}</span>
                </p>
            </div>
        </section>
    </div>
</template>
<script lang="ts" setup>
const copy = useCopy();
</script>

<style scoped>
.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
    gap: 20px;
}

.card {
    padding: 24px 26px 14px;
    border: 1px solid var(--hairline);
    border-radius: var(--radius-card);
    background: rgb(var(--v-theme-surface));
    box-shadow: var(--shadow-card);
}

.card-title {
    margin: 0 0 8px;
    color: rgb(var(--v-theme-secondary));
    font-size: 0.8125rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
}

.item {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 10px;
    margin: 0;
    padding: 11px 0;
    border-top: 1px solid var(--hairline);
    color: rgb(var(--v-theme-primary));
    font-size: 1rem;
    line-height: 1.5;
}

.experiment {
    color: rgb(var(--v-theme-lightgrey));
}

.tag {
    padding: 0 7px;
    border: 1px solid var(--hairline);
    border-radius: 6px;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    line-height: 1.7;
}
</style>
