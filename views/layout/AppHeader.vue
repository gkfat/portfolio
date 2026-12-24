<template>
    <v-fade-transition>
        <v-app-bar
            v-show="show"
            app
            flat
            color="background"
            class="rule-bottom"
        >
            <v-container fluid>
                <v-row no-gutters class="align-center flex-nowrap">
                    <v-col cols="auto">
                        <Logo />
                    </v-col>
    
                    <v-spacer />
    
                    <v-col
                        v-if="!copy.header.menu"
                        class="header-nav d-none d-md-flex align-center flex-nowrap"
                        cols="auto"
                    >
                        <v-btn
                            v-for="item of navigation"
                            :key="item.anchor"
                            variant="plain"
                            class="px-2 text-none"
                            :ripple="false"
                            @click="onNavClick(item.anchor)"
                        >
                            <span class="text-primary">{{ item.name }}</span>
                        </v-btn>

                        <!-- 獨立頁面與首頁段落錨點以分隔線區隔 -->
                        <div class="header-group ml-4 pl-4 d-flex align-center ga-1">
                            <v-btn
                                v-if="copy.header.notes"
                                variant="text"
                                class="text-none px-2"
                                color="primary"
                                :to="localePath('/notes')"
                            >
                                {{ copy.header.notes }}
                            </v-btn>

                            <v-btn
                                variant="text"
                                class="text-none px-2"
                                color="primary"
                                :to="localePath('/works')"
                            >
                                {{ copy.header.allWorks }}
                            </v-btn>
                        </div>

                        <!-- 語系與主題屬於工具列，與導覽連結以分隔線區隔 -->
                        <div class="header-group ml-4 pl-4 d-flex align-center ga-1">
                            <v-btn
                                variant="text"
                                class="px-2 text-none"
                                :height="40"
                                :ripple="false"
                                :to="otherLocalePath"
                                :aria-label="copy.header.languageLabel"
                                :lang="otherLocale.code"
                            >
                                <v-icon start>
                                    mdi-translate
                                </v-icon>
                                {{ otherLocale.label }}
                            </v-btn>

                            <v-btn
                                icon
                                variant="text"
                                :width="40"
                                :height="40"
                                :ripple="false"
                                :aria-label="isDark ? copy.header.themeToLight : copy.header.themeToDark"
                                @click="toggleTheme"
                            >
                                <v-icon>{{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}</v-icon>
                            </v-btn>
                        </div>

                        <v-btn
                            color="secondary"
                            variant="flat"
                            class="text-none ml-4"
                            v-bind="ctaProps"
                        >
                            {{ copy.header.cta }}
                        </v-btn>
                    </v-col>

                    <!-- 精簡 header（中文版）：漢堡在所有尺寸都顯示 -->
                    <v-col
                        class="d-flex align-center ga-2 pr-1 pr-md-3"
                        :class="{ 'd-md-none': !copy.header.menu }"
                        cols="auto"
                    >
                        <MenuBtn />
                    </v-col>
                </v-row>
            </v-container>
        </v-app-bar>
    </v-fade-transition>

    <!-- 中文版：全螢幕分組選單 -->
    <MenuOverlay
        v-if="copy.header.menu"
        :menu="copy.header.menu"
        :cta="copy.header.cta"
        :cta-to="copy.header.ctaTo"
    >
        <template #tools>
            <v-btn
                variant="text"
                class="px-2 text-none"
                :ripple="false"
                :to="otherLocalePath"
                :aria-label="copy.header.languageLabel"
                :lang="otherLocale.code"
                @click="toggleMobileMenu(false)"
            >
                <v-icon start>
                    mdi-translate
                </v-icon>
                {{ otherLocale.label }}
            </v-btn>
            <v-btn
                icon
                variant="text"
                :ripple="false"
                :aria-label="isDark ? copy.header.themeToLight : copy.header.themeToDark"
                @click="toggleTheme"
            >
                <v-icon>{{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}</v-icon>
            </v-btn>
        </template>
    </MenuOverlay>

    <!-- Mobile Navigation Sheet（英文版） -->
    <v-sheet
        v-else
        class="w-75 position-fixed top-0 right-0 bottom-0 mobile-nav-sheet"
        color="background"
        :style="{
            transform: drawer ? '' : 'translateX(100%)',
            transition: 'all 0.3s',
            overflowY: 'auto',
        }"
    >
        <v-list class="fill-height">
            <v-container>
                <div class="py-10">
                    <v-list-item
                        v-for="item of navigation"
                        :key="item.anchor"
                        variant="plain"
                        :ripple="false"
                        class="opacity-100 text-primary my-3"
                        @click="onNavClick(item.anchor)"
                    >
                        <p class="text-center">{{ item.name }}</p>
                    </v-list-item>
                        
                    <v-divider class="w-50 mx-auto my-10" color="secondary" />

                    <v-list-item
                        v-if="copy.header.notes"
                        :title="copy.header.notes"
                        :to="localePath('/notes')"
                        :ripple="false"
                        variant="outlined"
                        rounded
                        class="text-center my-3"
                        @click="toggleMobileMenu(false)"
                    />

                    <v-list-item
                        :title="copy.header.allWorks"
                        :to="localePath('/works')"
                        :ripple="false"
                        variant="outlined"
                        rounded
                        class="text-center my-3"
                        @click="toggleMobileMenu(false)"
                    />

                    <v-divider class="w-50 mx-auto my-10" color="secondary" />

                    <v-list-item
                        :title="otherLocale.label"
                        prepend-icon="mdi-translate"
                        :to="otherLocalePath"
                        :lang="otherLocale.code"
                        :ripple="false"
                        class="text-center my-3"
                        @click="toggleMobileMenu(false)"
                    />

                    <v-list-item
                        :title="isDark ? copy.header.themeToLight : copy.header.themeToDark"
                        :prepend-icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'"
                        :ripple="false"
                        class="text-center my-3"
                        @click="toggleTheme"
                    />
                </div>
            </v-container>
        </v-list>
    </v-sheet>
</template>

<script setup lang="ts">
import { useDisplay } from 'vuetify';
import Logo from '~/components/ui/Logo.vue';
import MenuBtn from '~/components/ui/MenuBtn.vue';
import MenuOverlay from '~/views/layout/MenuOverlay.vue';

const {
    drawer, navigation, onNavClick, toggleMobileMenu,
} = useNavigator();
const { mdAndUp } = useDisplay();
const copy = useCopy();
const localePath = useLocalePath();
const switchLocalePath = useSwitchLocalePath();
const { locale } = useI18n();

// 切換按鈕顯示「另一個」語言，以該語言自己的文字標示
const otherLocale = computed(() => (locale.value === 'en'
    ? {
        code: 'zh-TW' as const, label: '中文',
    }
    : {
        code: 'en' as const, label: 'EN',
    }));
// 僅有單一語系的頁面（/notes）沒有對應網址，改回該語系首頁
const otherLocalePath = computed(() => switchLocalePath(otherLocale.value.code)
    || localePath('/', otherLocale.value.code));

const {
    isDark, toggleTheme,
} = useThemeMode();

// 主要按鈕：有站內連結時直接前往，否則（英文版）捲到聯絡區
const ctaProps = computed(() => (copy.value.header.ctaTo
    ? { to: localePath(copy.value.header.ctaTo) }
    : { onClick: () => onNavClick('#contact') }));

// 儲存原始滾動位置
let scrollPosition = 0;

// 監聽 drawer 狀態來控制背景模糊和滾動
watch(drawer, (isOpen) => {
    if (isOpen) {
        // 記錄當前滾動位置
        scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
        
        // 強制禁止滾動的多重方式
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.top = `-${scrollPosition}px`;
        document.body.style.width = '100%';
        document.documentElement.style.overflow = 'hidden';
        
        // 為頁面內容添加模糊效果，排除 header 和 nav sheet
        const mainContent = document.querySelector<HTMLElement>('main, .v-main, [data-app-main]');
        if (mainContent) {
            mainContent.style.filter = 'blur(3px)';
            mainContent.style.transition = 'filter 0.3s ease';
            mainContent.style.pointerEvents = 'none';
        }
        
        // 為其他可能的內容容器添加模糊
        const layouts = document.querySelectorAll<HTMLElement>('.layout:not(.mobile-nav-sheet), .page-content');
        layouts.forEach(element => {
            element.style.filter = 'blur(3px)';
            element.style.transition = 'filter 0.3s ease';
            element.style.pointerEvents = 'none';
        });
    } else {
        // 恢復滾動並移除模糊
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.documentElement.style.overflow = '';
        
        // 恢復滾動位置
        window.scrollTo(0, scrollPosition);
        
        const mainContent = document.querySelector<HTMLElement>('main, .v-main, [data-app-main]');
        if (mainContent) {
            mainContent.style.filter = '';
            mainContent.style.pointerEvents = '';
        }
        
        const layouts = document.querySelectorAll<HTMLElement>('.layout:not(.mobile-nav-sheet), .page-content');
        layouts.forEach(element => {
            element.style.filter = '';
            element.style.pointerEvents = '';
        });
    }
});

// 組件卸載時清理
onUnmounted(() => {
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    document.documentElement.style.overflow = '';
    
    const mainContent = document.querySelector<HTMLElement>('main, .v-main, [data-app-main]');
    if (mainContent) {
        mainContent.style.filter = '';
        mainContent.style.pointerEvents = '';
    }
    const layouts = document.querySelectorAll<HTMLElement>('.layout:not(.mobile-nav-sheet), .page-content');
    layouts.forEach(element => {
        element.style.filter = '';
        element.style.pointerEvents = '';
    });
});

const show = ref(true);
const lastScrollY = ref(0);
const SCROLL_THRESHOLD = 10;

const handleScroll = () => {
    // Mobile 始終顯示
    if (!mdAndUp.value) return;

    const currentScrollY = window.scrollY;
    const scrollDiff = Math.abs(currentScrollY - lastScrollY.value);
    
    // 滾動差距小於閾值時不處理
    if (scrollDiff < SCROLL_THRESHOLD) return;
    
    if (currentScrollY > lastScrollY.value && currentScrollY > 100) {
        // 往下滾動且超過 100px 時隱藏
        show.value = false;
    } else if (currentScrollY < lastScrollY.value) {
        // 往上滾動時顯示
        show.value = true;
    }
    
    // 當滾動到頂部時始終顯示
    if (currentScrollY <= 50) {
        show.value = true;
    }
    
    lastScrollY.value = currentScrollY;
};

onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
/* 導覽與工具列固定同一列，空間不足時整體縮小間距而不換行 */
.header-nav {
    flex-wrap: nowrap;
    white-space: nowrap;
}

.header-nav > * {
    flex: none;
}

@media (max-width: 1100px) {
    .header-nav :deep(.v-btn.px-2) {
        padding-inline: 4px !important;
    }

    .header-group {
        margin-left: 8px !important;
        padding-left: 8px !important;
    }
}

/* 導覽分組（首頁錨點／獨立頁面／工具列）之間的分隔線 */
.header-group {
    border-left: 1px solid var(--hairline);
}

/* 確保 header 在最高層級，不被模糊影響 */
:deep(.v-app-bar) {
    filter: none !important;
}

/* Mobile nav sheet 確保不被模糊效果影響 */
.mobile-nav-sheet {
    z-index: 1000 !important;
    filter: none !important;
}

/* 防止 nav sheet 內部元素被模糊 */
:deep(.mobile-nav-sheet *) {
    filter: none !important;
}
</style>
