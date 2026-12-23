<template>
    <!-- 中文版：個人定位首頁（我是誰 → 做了什麼 → 能幫你做什麼） -->
    <div v-if="isZh">
        <SectionBlock :id="'hero'">
            <HomeIntro />
        </SectionBlock>

        <SectionBlock
            :id="'cases'"
            title="做過的現場"
            subtitle="Cases"
        >
            <HomeCases />
        </SectionBlock>

        <SectionBlock
            :id="'entries'"
            title="我能幫你做什麼"
            subtitle="Services"
        >
            <HomeOffer />
        </SectionBlock>

        <SectionBlock
            :id="'principles'"
            title="我怎麼做判斷"
            subtitle="Principles"
        >
            <HomePrinciples />
        </SectionBlock>

        <SectionBlock :id="'contact'">
            <PageCta
                title="有想解決的問題嗎？"
                lead="無論是流程卡住、想導入 AI，還是已有系統要整合，先來聊聊你的情況。不確定先做什麼，可以從健檢開始；已經很明確，直接談專案。通常 24 小時內回覆。"
            >
                <v-btn
                    :to="localePath('/contact')"
                    color="primary"
                    variant="outlined"
                    size="large"
                    class="text-none"
                >
                    聊聊你的問題
                </v-btn>
                <v-btn
                    :to="localePath('/contact?type=health-check')"
                    color="secondary"
                    variant="flat"
                    size="large"
                    class="text-none"
                >
                    申請企業流程健檢
                </v-btn>
            </PageCta>
        </SectionBlock>
    </div>

    <!-- 英文版維持原本結構 -->
    <div v-else>
        <!-- Hero -->
        <SectionBlock :id="'hero'">
            <HeroView />
        </SectionBlock>

        <!-- What I Solve -->
        <SectionBlock
            :id="'solutions'"
            :title="copy.sections.solutions.title"
            :subtitle="copy.sections.solutions.subtitle"
        >
            <ProblemsView />
        </SectionBlock>

        <!-- How I Work + Engineering Principles -->
        <SectionBlock
            :id="'process'"
            :title="copy.sections.process.title"
            :subtitle="copy.sections.process.subtitle"
        >
            <HowIWorkView />
        </SectionBlock>

        <!-- Featured Case Studies -->
        <SectionBlock
            :id="'cases'"
            :title="copy.sections.cases.title"
            :subtitle="copy.sections.cases.subtitle"
        >
            <CaseStudiesView />
        </SectionBlock>

        <!-- Capabilities -->
        <SectionBlock
            :id="'capabilities'"
            :title="copy.sections.capabilities.title"
            :subtitle="copy.sections.capabilities.subtitle"
        >
            <CapabilitiesView />
        </SectionBlock>

        <!-- About -->
        <SectionBlock
            :id="'about'"
            :title="copy.sections.about.title"
            :subtitle="copy.sections.about.subtitle"
        >
            <AboutView />
        </SectionBlock>

        <!-- Contact -->
        <SectionBlock
            :id="'contact'"
            :title="copy.sections.contact.title"
            :subtitle="copy.sections.contact.subtitle"
        >
            <ContactView />
        </SectionBlock>
    </div>
</template>

<script setup lang="ts">
import ContactView from '~/views/home/ContactView.vue';
import ProblemsView from '~/views/home/ProblemsView.vue';
import CaseStudiesView from '~/views/home/CaseStudiesView.vue';
import HowIWorkView from '~/views/home/HowIWorkView.vue';
import CapabilitiesView from '~/views/home/CapabilitiesView.vue';
import HeroView from '~/views/home/HeroView.vue';
import SectionBlock from '~/views/layout/SectionBlock.vue';
import AboutView from '~/views/home/AboutView.vue';
import HomeCases from '~/views/home/zh/HomeCases.vue';
import HomeIntro from '~/views/home/zh/HomeIntro.vue';
import HomeOffer from '~/views/home/zh/HomeOffer.vue';
import HomePrinciples from '~/views/home/zh/HomePrinciples.vue';
import PageCta from '~/views/site/PageCta.vue';

const copy = useCopy();
const { locale } = useI18n();
const localePath = useLocalePath();
const router = useRouter();

const isZh = computed(() => locale.value === 'zh-TW');

// 舊首頁錨點對應到新結構（hash 不會送到 server，只能在 client 端轉址）
const LEGACY_HASH_TARGETS: Record<string, string> = {
    '#solutions': '#entries',
    '#process': '/collaboration',
    '#about': '/about',
    '#capabilities': '/about',
};

onMounted(() => {
    if (!isZh.value) return;

    const target = LEGACY_HASH_TARGETS[window.location.hash];
    if (!target) return;

    if (target.startsWith('#')) {
        document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });

        return;
    }

    router.replace(localePath(target));
});

// SEO 設定
useSeo({ key: 'home' });
</script>
