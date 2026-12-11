<template>
    <div>
        <p class="text-body-1 text-lightgrey mb-10" :style="{ maxWidth: '720px' }">
            {{ copy.process.intro }}
        </p>

        <div class="tracks">
            <section
                v-for="track in copy.process.tracks"
                :key="track.key"
                class="track"
            >
                <header class="track-head">
                    <p class="track-tag">
                        {{ track.tag }}
                    </p>
                    <h3 class="track-title">
                        {{ track.title }}
                    </h3>
                    <p class="text-body-2 text-lightgrey mb-0">
                        {{ track.desc }}
                    </p>
                </header>

                <!-- 卡片之間以連接線串起來，順序本身就是資訊 -->
                <ol class="chain">
                    <li
                        v-for="chunk in chunksOf(track.steps)"
                        :key="chunk.items[0].step.title"
                        v-reveal="0"
                        class="link"
                        :class="{ 'is-loop': chunk.loop }"
                    >
                        <div
                            class="group"
                            :class="{ 'loop-group': chunk.loop }"
                        >
                            <p
                                v-if="chunk.loop"
                                class="loop-label"
                            >
                                {{ copy.process.loopLabel }}
                            </p>
                            <template
                                v-for="(item, j) in chunk.items"
                                :key="item.step.title"
                            >
                                <p
                                    v-if="j > 0"
                                    class="inner-arrow"
                                    aria-hidden="true"
                                >
                                    ↓
                                </p>
                                <div class="step soft-card">
                                    <div class="d-flex align-center flex-wrap ga-2 mb-1">
                                        <span class="eyebrow text-secondary">
                                            {{ String(item.index + 1).padStart(2, '0') }}
                                        </span>
                                        <span
                                            v-for="lens in item.step.lenses"
                                            :key="lens"
                                            class="lens"
                                        >{{ lens }}</span>
                                    </div>
                                    <h4 class="step-title">
                                        {{ item.step.title }}
                                    </h4>
                                    <p class="step-desc">
                                        {{ item.step.desc }}
                                    </p>
                                    <ul class="deliverables">
                                        <li
                                            v-for="deliverable in item.step.deliverables"
                                            :key="deliverable"
                                        >
                                            {{ deliverable }}
                                        </li>
                                    </ul>
                                </div>
                            </template>
                            <span
                                v-if="chunk.loop"
                                class="loop-return"
                                aria-hidden="true"
                            />
                        </div>
                    </li>
                </ol>
            </section>
        </div>

        <div class="trust soft-card">
            <h3 class="trust-title">
                {{ copy.process.trustTitle }}
            </h3>
            <ul class="trust-list">
                <li
                    v-for="item in copy.process.trust"
                    :key="item.label"
                >
                    <strong>{{ item.label }}</strong>
                    <span>{{ item.desc }}</span>
                </li>
            </ul>
        </div>

        <section class="start">
            <p class="eyebrow text-secondary mb-3">
                {{ copy.process.startTitle }}
            </p>
            <ol class="start-list">
                <li
                    v-for="step in copy.process.startSteps"
                    :key="step"
                >
                    {{ step }}
                </li>
            </ol>
        </section>
    </div>
</template>

<script lang="ts" setup>
import type { ProcessStep } from '~/i18n/copy/types';

const copy = useCopy();

type Chunk = {
    loop: boolean;
    items: { step: ProcessStep; index: number }[];
};

// 連續標記 loop 的步驟合成一組，畫成「反覆進行」的迴圈框
const chunksOf = (steps: ProcessStep[]): Chunk[] => steps.reduce<Chunk[]>((chunks, step, index) => {
    const isLoop = Boolean(step.loop);
    const last = chunks[chunks.length - 1];

    if (isLoop && last?.loop) {
        last.items.push({
            step, index,
        });

        return chunks;
    }

    chunks.push({
        loop: isLoop,
        items: [
            {
                step, index,
            },
        ],
    });

    return chunks;
}, []);
</script>

<style scoped>
.tracks {
    display: grid;
    grid-template-columns: 1fr;
    gap: 48px;
}

@media (min-width: 960px) {
    .tracks {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 32px;
        align-items: start;
    }
}

.track-head {
    margin-bottom: 20px;
}

.track-tag {
    display: inline-block;
    margin: 0 0 6px;
    padding: 0 10px;
    border: 1.5px solid rgb(var(--v-theme-secondary));
    border-radius: 6px;
    color: rgb(var(--v-theme-secondary));
    font-size: 0.875rem;
    font-weight: 700;
}

.track-title {
    margin: 0 0 4px;
    font-size: 1.5rem;
    font-weight: 700;
}

/* 連接線：節點在左，線從節點往下接到下一張卡片 */
.chain {
    margin: 0;
    padding: 0;
    list-style: none;
}

.link {
    position: relative;
    padding: 0 0 20px 36px;
}

.link:last-child {
    padding-bottom: 0;
}

.link::before {
    content: '';
    position: absolute;
    top: 22px;
    left: 0;
    width: 13px;
    height: 13px;
    border: 1.5px solid rgb(var(--v-theme-secondary));
    border-radius: 50%;
    background: rgb(var(--v-theme-background));
}

.link:last-child::before {
    background: rgb(var(--v-theme-secondary));
}

.link:not(:last-child)::after {
    content: '';
    position: absolute;
    top: 36px;
    bottom: -22px;
    left: 6px;
    width: 1.5px;
    background: rgb(var(--v-theme-secondary));
    opacity: 0.45;
}

.step {
    padding: 18px 22px;
}

.step-title {
    margin: 0;
    font-size: 1.125rem;
    font-weight: 700;
    line-height: 1.5;
}

.step-desc {
    margin: 0 0 8px;
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.9375rem;
    line-height: 1.6;
}

.lens {
    padding: 0 8px;
    border-radius: 6px;
    background: rgb(var(--v-theme-secondary));
    color: rgb(var(--v-theme-surface));
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    line-height: 1.7;
}

/* 迴圈：虛線框把 03、04 圈在一起，右側回流箭頭由 04 指回 03 */
.loop-group {
    position: relative;
    padding: 28px 44px 16px 16px;
    border: 1.5px dashed rgb(var(--v-theme-secondary));
    border-radius: 18px;
}

.loop-label {
    position: absolute;
    top: -13px;
    left: 18px;
    margin: 0;
    padding: 0 10px;
    background: rgb(var(--v-theme-background));
    color: rgb(var(--v-theme-secondary));
    font-size: 0.8125rem;
    font-weight: 700;
    line-height: 26px;
}

.inner-arrow {
    margin: 4px 0;
    color: rgb(var(--v-theme-secondary));
    font-size: 1.125rem;
    font-weight: 700;
    line-height: 1;
    text-align: center;
}

.loop-return {
    position: absolute;
    top: 25%;
    right: 14px;
    bottom: 22%;
    width: 22px;
    border: 2px solid rgb(var(--v-theme-secondary));
    border-left: 0;
    border-radius: 0 14px 14px 0;
}

/* 箭頭朝左，指回上方的卡片 */
.loop-return::before {
    content: '';
    position: absolute;
    top: -6px;
    left: -2px;
    border-top: 5px solid transparent;
    border-right: 8px solid rgb(var(--v-theme-secondary));
    border-bottom: 5px solid transparent;
}

.deliverables {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin: 0;
    padding: 0;
    list-style: none;
}

.deliverables li {
    padding: 1px 10px;
    border: 1px solid var(--hairline);
    border-radius: 999px;
    font-size: 0.8125rem;
    line-height: 1.7;
}

.trust {
    margin-top: 56px;
    padding: 28px 30px;
}

.trust-title {
    margin: 0 0 8px;
    font-size: 1.25rem;
    font-weight: 700;
}

.trust-list {
    display: grid;
    grid-template-columns: 1fr;
    gap: 4px 32px;
    margin: 0;
    padding: 0;
    list-style: none;
}

@media (min-width: 960px) {
    .trust-list {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.trust-list li {
    display: grid;
    gap: 2px;
    padding: 12px 0;
    border-top: 1px solid var(--hairline);
}

.trust-list span {
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.9375rem;
    line-height: 1.7;
}

.start {
    margin-top: 32px;
}

.start-list {
    display: grid;
    gap: 8px;
    margin: 0;
    padding: 0 0 0 1.4rem;
}

.start-list li {
    list-style: decimal;
    padding-left: 4px;
}
</style>
