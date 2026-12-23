<template>
    <div>
        <section class="about-hero">
            <v-container :max-width="1200" class="mx-auto px-6 px-md-16">
                <v-row no-gutters class="align-center">
                    <v-col
                        cols="12"
                        md="8"
                        class="pe-md-10"
                    >
                        <h1 class="display-title mb-6">
                            我是 Gk Wang
                        </h1>
                        <p class="text-h6 font-weight-regular text-lightgrey mb-0" :style="{ maxWidth: '640px', lineHeight: 1.8 }">
                            外部 PM＋工程師。從設計、行銷、文案走到軟體開發，陪企業把複雜需求釐清、做成能運作的系統，也陪上線之後。
                        </p>
                    </v-col>
                    <v-col
                        cols="12"
                        md="4"
                        class="mt-8 mt-md-0"
                    >
                        <v-img
                            alt="Gk Wang 個人照片"
                            :src="AvatarImg"
                            aspect-ratio="1"
                            cover
                            :max-width="260"
                            class="avatar-photo ms-md-auto"
                        />
                    </v-col>
                </v-row>
            </v-container>
        </section>

        <SectionBlock
            id="story"
            title="經歷"
            subtitle="Story"
        >
            <div class="story">
                <section
                    v-for="item in story"
                    :key="item.title"
                    class="rule-top py-6"
                >
                    <h3 class="text-h6 font-weight-bold mb-2">
                        {{ item.title }}
                    </h3>
                    <p class="text-body-1 text-lightgrey mb-2" :style="{ maxWidth: '760px' }">
                        {{ item.desc }}
                    </p>
                    <NuxtLink
                        v-if="item.link"
                        :to="localePath(item.link.to)"
                        class="inline-link"
                    >
                        {{ item.link.label }} →
                    </NuxtLink>
                </section>
                <div class="rule-top" />
            </div>
        </SectionBlock>

        <SectionBlock
            id="principles"
            title="工作原則"
            subtitle="Principles"
        >
            <ul class="principles">
                <li
                    v-for="item in principles"
                    :key="item.title"
                    class="soft-card"
                >
                    <strong>{{ item.title }}</strong>
                    <span>{{ item.desc }}</span>
                </li>
            </ul>
        </SectionBlock>

        <SectionBlock
            id="skills"
            title="能力清單"
            subtitle="Skills"
        >
            <div class="skills">
                <section
                    v-for="group in skillGroups"
                    :key="group.title"
                    class="soft-card skill"
                >
                    <h3 class="skill-title">
                        {{ group.title }}
                    </h3>
                    <p class="text-body-2 mb-3">
                        {{ group.purpose }}
                    </p>
                    <p class="text-body-2 text-lightgrey mb-0">
                        {{ group.items.join('、') }}
                    </p>
                </section>
            </div>
            <p class="text-body-2 text-lightgrey mt-6 mb-0">
                近期常用：{{ recentSkills.join('、') }}
            </p>
        </SectionBlock>

        <SectionBlock
            id="info"
            title="基本資訊"
            subtitle="Info"
        >
            <ul class="info">
                <li>所在地：台灣</li>
                <li>服務方式：遠端為主，需要到場請來信說明</li>
                <li>
                    <a
                        :href="`mailto:${contactInfo.email}`"
                    >{{ contactInfo.email }}</a>
                </li>
                <li
                    v-for="link in socialLinks"
                    :key="link.name"
                >
                    <a
                        :href="link.url"
                        target="_blank"
                        rel="noopener noreferrer"
                    >{{ link.name }}</a>
                </li>
            </ul>
            <div class="d-flex flex-wrap ga-3 mt-8">
                <v-btn
                    :to="localePath('/contact?type=health-check')"
                    color="secondary"
                    variant="flat"
                    size="large"
                    class="text-none"
                >
                    申請健檢
                </v-btn>
                <v-btn
                    :to="localePath('/works')"
                    color="primary"
                    variant="outlined"
                    size="large"
                    class="text-none"
                >
                    看案例
                </v-btn>
            </div>
        </SectionBlock>
    </div>
</template>

<script setup lang="ts">
import { contactInfo } from '~/config/config';
import AvatarImg from '~/public/avatar.jpg';
import SectionBlock from '~/views/layout/SectionBlock.vue';

const localePath = useLocalePath();
const socialLinks = Object.values(contactInfo.socialLinks);

const story = [
    {
        title: '從設計、行銷、文案到工程',
        desc: '橫跨產品打造的多個角色，能理解需求、規劃流程、設計系統，也能和不同角色順暢溝通。',
    },
    {
        title: '做過的現場',
        desc: 'CNC 製造、長照派車、企業簽核、詢價報價——共同點是跨人、跨系統、靠訊息與試算表硬撐的流程。',
        link: {
            label: '看案例', to: '/works',
        },
    },
    {
        title: '現在的工作方式',
        desc: '一個人同時做 PM 與 RD，需求分析時就帶著技術可行性，方案規劃時就帶著範圍與優先順序。',
    },
];

const principles = [
    {
        title: 'AI 只做整理與草擬',
        desc: '價格、核准等關鍵決定交給規則與人。Orderflow 案例就是這樣設計的。',
    },
    {
        title: '不為了用 AI 而用 AI',
        desc: '小工具、試算表改造，甚至不做，都會寫進建議裡。',
    },
    {
        title: '需求不叫客戶自己講清楚',
        desc: '拆解、排優先順序、定義驗收，是我的工作。',
    },
    {
        title: '交付附文件與交接',
        desc: '架構、操作與維護方式都留下紀錄，不會只有我看得懂。',
    },
    {
        title: '誠實標示限制',
        desc: '未量測就寫「尚未量測」，模擬資料就標示為模擬。',
    },
];

const skillGroups = [
    {
        title: 'AI 工程',
        purpose: '讓 AI 負責擷取、分類與草擬，關鍵決定由規則與人確認。',
        items: [
            'LLM API 整合（Structured Outputs）',
            'LLM 評估（評估資料集與自動評分）',
            'AI 輔助開發（SDD 規格驅動開發）',
        ],
    },
    {
        title: '後端與系統整合',
        purpose: '把既有系統、資料與外部服務接起來，並守住權限與稽核。',
        items: [
            'RESTful API',
            '身分驗證 / RBAC',
            '第三方登入（Google / LINE / OTP）',
            'Firebase / Firestore',
            'PostgreSQL',
        ],
    },
    {
        title: '前端與產品',
        purpose: '把流程做成人真的會用的介面與管理後台。',
        items: [
            'Vue / Nuxt / TypeScript',
            '管理後台',
            'SaaS 架構（Monorepo）',
            'LINE LIFF',
        ],
    },
    {
        title: '部署與維運',
        purpose: '讓系統穩定上線，之後也能持續維護。',
        items: ['雲端部署', '自動化部署設定'],
    },
];

const recentSkills = [
    'JavaScript(ES6+)',
    'TypeScript',
    'Vue(3+)',
    'Angular(19+)',
    'React',
    'Node.js',
    'Claude',
];
</script>

<style scoped>
.about-hero {
    padding-top: 100px;
}

@media (min-width: 600px) {
    .about-hero {
        padding-top: 140px;
    }
}

.inline-link,
.info a {
    color: rgb(var(--v-theme-secondary));
    font-weight: 600;
    text-decoration: none;
}

.inline-link:hover,
.info a:hover {
    text-decoration: underline;
}

.principles {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
    margin: 0;
    padding: 0;
    list-style: none;
}

@media (min-width: 600px) {
    .principles {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.principles li {
    padding: 20px 22px;
}

.principles strong {
    display: block;
}

.principles span {
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.9375rem;
}

.skills {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
    gap: 20px;
}

.skill {
    padding: 24px 26px;
}

.skill-title {
    margin: 0 0 8px;
    color: rgb(var(--v-theme-secondary));
    font-size: 0.8125rem;
    font-weight: 700;
    letter-spacing: 0.1em;
}

.info {
    margin: 0;
    padding-left: 1.25em;
    line-height: 1.9;
}
</style>
