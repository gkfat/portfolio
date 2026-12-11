<template>
    <svg
        class="flow-mark"
        viewBox="0 0 36 12"
        width="36"
        height="12"
        aria-hidden="true"
    >
        <line
            x1="5"
            y1="6"
            x2="17"
            y2="6"
        />
        <line
            x1="19"
            y1="6"
            x2="30"
            y2="6"
        />
        <circle
            cx="4"
            cy="6"
            r="3"
            class="open"
        />
        <circle
            cx="18"
            cy="6"
            r="3"
            class="open"
        />
        <circle
            cx="31"
            cy="6"
            r="4"
            class="filled"
        />
    </svg>
</template>

<style scoped>
/* 輸入 → 處理 → 確認：與案例中的流程圖同一套語彙 */
.flow-mark {
    display: block;
    color: rgb(var(--v-theme-secondary));
}

line {
    stroke: currentColor;
    stroke-width: 1.5;
}

.open {
    fill: rgb(var(--v-theme-background));
    stroke: currentColor;
    stroke-width: 1.5;
}

.filled {
    fill: currentColor;
}
</style>
