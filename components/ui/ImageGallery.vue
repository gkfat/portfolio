<template>
    <div v-if="images?.length">
        <!-- 小圖輪播：滑鼠停留、聚焦、觸控或預覽開啟時暫停 -->
        <ul
            ref="track"
            class="strip"
            @mouseenter="paused = true"
            @mouseleave="paused = false"
            @focusin="paused = true"
            @focusout="paused = false"
            @touchstart.passive="paused = true"
            @touchend.passive="paused = false"
            @touchcancel.passive="paused = false"
        >
            <li
                v-for="(img, index) in images"
                :key="img"
                class="slide"
            >
                <button
                    type="button"
                    class="thumb"
                    :aria-label="copy.ui.gallery.zoom.replace('{alt}', altFor(index))"
                    @click="open(index)"
                >
                    <ScreenshotFrame ratio="16 / 10">
                        <LazyImage
                            :src="img"
                            :alt="altFor(index)"
                        />
                    </ScreenshotFrame>
                </button>
            </li>
        </ul>

        <v-dialog
            v-model="viewerOpen"
            max-width="1400"
            scrim="black"
            :aria-label="copy.ui.gallery.previewLabel.replace('{title}', workTitle || copy.ui.gallery.defaultTitle)"
        >
            <div class="viewer">
                <div class="viewer-bar">
                    <span
                        v-if="images.length > 1"
                        class="viewer-count"
                    >{{ current + 1 }} / {{ images.length }}</span>
                    <v-spacer />
                    <v-btn
                        icon="mdi-close"
                        variant="text"
                        color="white"
                        :aria-label="copy.ui.gallery.close"
                        @click="viewerOpen = false"
                    />
                </div>

                <div class="viewer-stage">
                    <v-btn
                        v-if="images.length > 1"
                        class="viewer-nav prev"
                        icon="mdi-chevron-left"
                        variant="tonal"
                        color="white"
                        :aria-label="copy.ui.gallery.prev"
                        @click="step(-1)"
                    />
                    <img
                        :src="images[current]"
                        :alt="altFor(current)"
                        class="viewer-image"
                    >
                    <v-btn
                        v-if="images.length > 1"
                        class="viewer-nav next"
                        icon="mdi-chevron-right"
                        variant="tonal"
                        color="white"
                        :aria-label="copy.ui.gallery.next"
                        @click="step(1)"
                    />
                </div>
            </div>
        </v-dialog>
    </div>
</template>

<script lang="ts" setup>
import LazyImage from './LazyImage.vue';
import ScreenshotFrame from './ScreenshotFrame.vue';

const props = defineProps<{
    images: string[]
    workTitle?: string  // 用於生成 alt 文字
}>();

const copy = useCopy();

const AUTOPLAY_INTERVAL_MS = 3000;

const viewerOpen = ref(false);
const current = ref(0);
const paused = ref(false);
const track = ref<HTMLUListElement | null>(null);
let timer: ReturnType<typeof setInterval> | undefined;

// 每次往後捲一張，到底後回到開頭
function advance(): void {
    const el = track.value;

    if (!el || paused.value || viewerOpen.value) return;

    const [first, second] = el.children;

    if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return;

    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;

    el.scrollTo({
        left: atEnd ? 0 : el.scrollLeft + second.offsetLeft - first.offsetLeft,
        behavior: 'smooth',
    });
}

onMounted(() => {
    // 使用者偏好減少動態時不自動輪播，仍可手動捲動
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    timer = setInterval(advance, AUTOPLAY_INTERVAL_MS);
});

function altFor(index: number): string {
    const { gallery } = copy.value.ui;
    const title = props.workTitle || gallery.defaultTitle;

    return props.images.length === 1
        ? gallery.screenshot.replace('{title}', title)
        : gallery.screenshotN.replace('{title}', title).replace('{index}', String(index + 1));
}

function open(index: number): void {
    current.value = index;
    viewerOpen.value = true;
}

// 循環切換：最後一張的下一張回到第一張
function step(delta: number): void {
    const count = props.images.length;

    current.value = (current.value + delta + count) % count;
}

// 方向鍵切換；對話框的焦點不一定在內容上，所以只在預覽開啟期間監聽 window
function onKeydown(event: KeyboardEvent): void {
    if (props.images.length < 2) return;
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
}

watch(viewerOpen, (isOpen) => {
    if (isOpen) window.addEventListener('keydown', onKeydown);
    else window.removeEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
    clearInterval(timer);
    window.removeEventListener('keydown', onKeydown);
});
</script>

<style scoped>
.strip {
    display: flex;
    gap: 12px;
    margin: 0;
    padding: 4px 0 12px;
    overflow-x: auto;
    list-style: none;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
}

.slide {
    flex: 0 0 180px;
    margin: 0;
    list-style: none;
    scroll-snap-align: start;
}

.thumb {
    display: block;
    width: 100%;
    padding: 0;
    border: 0;
    background: none;
    cursor: zoom-in;
    transition: opacity 0.15s;
}

.thumb:hover {
    opacity: 0.85;
}

.thumb:focus-visible {
    outline: 2px solid rgb(var(--v-theme-secondary));
    outline-offset: -2px;
}

.viewer {
    display: flex;
    flex-direction: column;
}

.viewer-bar {
    display: flex;
    align-items: center;
    min-height: 48px;
}

.viewer-count {
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.875rem;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.08em;
}

.viewer-stage {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
}

.viewer-image {
    display: block;
    max-width: 100%;
    max-height: 85vh;
    object-fit: contain;
}

.viewer-nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
}

.viewer-nav.prev {
    left: 8px;
}

.viewer-nav.next {
    right: 8px;
}
</style>
