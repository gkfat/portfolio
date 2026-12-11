<template>
    <div
        class="flow-divider"
        role="presentation"
    >
        <span class="dot" />
        <span class="line short" />
        <span class="dot" />
        <span class="line long" />
        <span class="dot filled" />
    </div>
</template>

<style scoped>
.flow-divider {
    display: flex;
    align-items: center;
    width: 100%;
    color: rgb(var(--v-theme-secondary));
}

.dot {
    flex: none;
    width: 9px;
    height: 9px;
    border: 1.5px solid currentColor;
    border-radius: 50%;
    background: rgb(var(--v-theme-background));
}

.dot.filled {
    background: currentColor;
}

.line {
    height: 1px;
    background: var(--hairline);
}

.line.short {
    flex: 0 0 clamp(48px, 10vw, 140px);
}

.line.long {
    flex: 1;
}
</style>
