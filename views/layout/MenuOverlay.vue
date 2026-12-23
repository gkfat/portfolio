<template>
    <nav
        class="menu-overlay"
        :class="{ 'is-open': drawer }"
        :aria-hidden="!drawer"
        :inert="!drawer"
        aria-label="主選單"
    >
        <div class="menu-inner">
            <div class="menu-brand">
                <p class="menu-name">
                    Gk Wang
                </p>
                <p class="menu-tagline">
                    {{ menu.tagline }}
                </p>
            </div>

            <section
                v-for="group in menu.groups"
                :key="group.heading"
                class="menu-group"
            >
                <p class="menu-heading">
                    {{ group.heading }}
                </p>
                <ul class="menu-list">
                    <li
                        v-for="item in group.items"
                        :key="item.to"
                    >
                        <NuxtLink
                            :to="localePath(item.to)"
                            class="menu-link"
                            @click="toggleMobileMenu(false)"
                        >
                            {{ item.label }}
                        </NuxtLink>
                    </li>
                </ul>
            </section>

            <div class="menu-actions">
                <v-btn
                    v-if="ctaTo"
                    :to="localePath(ctaTo)"
                    color="secondary"
                    variant="flat"
                    size="large"
                    class="text-none"
                    @click="toggleMobileMenu(false)"
                >
                    {{ cta }}
                </v-btn>
                <div class="d-flex align-center ga-1">
                    <slot name="tools" />
                </div>
            </div>
        </div>
    </nav>
</template>

<script setup lang="ts">
import type { Copy } from '~/i18n/copy/types';

defineProps<{
    menu: NonNullable<Copy['header']['menu']>;
    cta: string;
    ctaTo?: string;
}>();

const {
    drawer, toggleMobileMenu, 
} = useNavigator();
const localePath = useLocalePath();
</script>

<style scoped>
/* 位於 app-bar（z-index 1004）之下，header 的漢堡按鈕仍可開關 */
.menu-overlay {
    position: fixed;
    z-index: 1000;
    inset: 0;
    overflow-y: auto;
    background: rgb(var(--v-theme-background));
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.25s ease, visibility 0.25s;
}

.menu-overlay.is-open {
    opacity: 1;
    visibility: visible;
}

.menu-inner {
    display: grid;
    grid-template-columns: 1fr;
    gap: 32px;
    max-width: 1200px;
    margin: 0 auto;
    padding: 104px 24px 48px;
}

@media (min-width: 960px) {
    .menu-inner {
        grid-template-columns: 1.5fr 1.4fr 1.4fr 0.8fr;
        gap: 48px;
        padding: 128px 64px 64px;
    }

    .menu-actions {
        grid-column: 1 / -1;
    }
}

.menu-name {
    margin: 0 0 8px;
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.3;
}

.menu-tagline {
    margin: 0;
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.9375rem;
    line-height: 1.7;
    white-space: pre-line;
}

.menu-heading {
    margin: 0 0 12px;
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.1em;
}

.menu-list {
    margin: 0;
    padding: 0;
    list-style: none;
}

.menu-list li {
    margin-bottom: 14px;
}

.menu-link {
    color: rgb(var(--v-theme-primary));
    font-size: 1.375rem;
    font-weight: 500;
    line-height: 1.5;
    text-decoration: none;
}

.menu-link:hover,
.menu-link.router-link-exact-active {
    color: rgb(var(--v-theme-secondary));
}

.menu-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px;
    padding-top: 24px;
    border-top: 1px solid var(--hairline);
}
</style>
