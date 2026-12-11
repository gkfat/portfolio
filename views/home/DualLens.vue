<template>
    <div class="lenses">
        <section
            v-for="(lens, i) in copy.dualLens.lenses"
            :key="lens.tag"
            v-reveal="i * 40"
            class="lens-card soft-card"
        >
            <p class="lens-tag">
                {{ lens.tag }}
            </p>
            <h2 class="lens-title">
                {{ lens.title }}
            </h2>
            <ul class="lens-list">
                <li
                    v-for="point in lens.points"
                    :key="point.label"
                >
                    <strong>{{ point.label }}</strong>
                    <span>{{ point.desc }}</span>
                </li>
            </ul>
        </section>
    </div>
    <p class="lens-note text-body-2 text-lightgrey">
        {{ copy.dualLens.note }}
    </p>
</template>

<script lang="ts" setup>
const copy = useCopy();
</script>

<style scoped>
.lenses {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
}

@media (min-width: 960px) {
    .lenses {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.lens-card {
    padding: 28px 30px;
}

.lens-tag {
    display: inline-block;
    margin: 0 0 10px;
    padding: 2px 10px;
    border-radius: 6px;
    background: rgb(var(--v-theme-secondary));
    color: rgb(var(--v-theme-surface));
    font-size: 0.8125rem;
    font-weight: 700;
    letter-spacing: 0.06em;
}

.lens-title {
    margin: 0 0 14px;
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.4;
}

.lens-list {
    margin: 0;
    padding: 0;
    list-style: none;
}

.lens-list li {
    display: grid;
    gap: 2px;
    padding: 12px 0;
    border-top: 1px solid var(--hairline);
}

.lens-list strong {
    font-size: 1rem;
}

.lens-list span {
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.9375rem;
    line-height: 1.7;
}

.lens-note {
    margin: 16px 0 0;
}
</style>
