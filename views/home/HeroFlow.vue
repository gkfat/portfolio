<template>
    <figure
        class="hero-flow soft-card"
        :aria-label="copy.heroFlow.ariaLabel"
    >
        <ol class="steps">
            <li
                v-for="(step, i) in copy.heroFlow.steps"
                :key="step.title"
                class="step"
            >
                <span
                    class="node"
                    :class="{ filled: i === copy.heroFlow.steps.length - 1 }"
                />
                <div>
                    <p class="step-title">
                        {{ step.title }}
                        <span
                            v-if="step.lens"
                            class="lens"
                        >{{ step.lens }}</span>
                    </p>
                    <p class="step-desc">
                        {{ step.desc }}
                    </p>
                </div>
            </li>
        </ol>
        <figcaption class="caption">
            {{ copy.heroFlow.caption }}
        </figcaption>
    </figure>
</template>

<script lang="ts" setup>
const copy = useCopy();
</script>

<style scoped>
.hero-flow {
    margin: 0;
    padding: 28px 28px 22px;
}

.steps {
    position: relative;
    margin: 0;
    padding: 0;
    list-style: none;
}

/* 節點之間的連線 */
.steps::before {
    content: '';
    position: absolute;
    top: 12px;
    bottom: 12px;
    left: 7px;
    width: 1px;
    background: var(--hairline);
}

.step {
    position: relative;
    display: flex;
    gap: 18px;
    padding-bottom: 26px;
}

.step:last-child {
    padding-bottom: 0;
}

.node {
    position: relative;
    flex: none;
    width: 15px;
    height: 15px;
    margin-top: 6px;
    border: 1.5px solid rgb(var(--v-theme-secondary));
    border-radius: 50%;
    background: rgb(var(--v-theme-surface));
}

.node.filled {
    background: rgb(var(--v-theme-secondary));
}

.step-title {
    margin: 0;
    font-size: 1.0625rem;
    font-weight: 700;
    line-height: 1.6;
}

.lens {
    margin-left: 8px;
    padding: 1px 8px;
    border-radius: 6px;
    background: rgb(var(--v-theme-secondary));
    color: rgb(var(--v-theme-surface));
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    vertical-align: 2px;
}

.step-desc {
    margin: 2px 0 0;
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.9375rem;
    line-height: 1.6;
}

.caption {
    margin-top: 22px;
    padding-top: 14px;
    border-top: 1px solid var(--hairline);
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.8125rem;
    line-height: 1.6;
}
</style>
