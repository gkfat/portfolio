<template>
    <div>
        <PageHero
            eyebrow="Integration & Operations"
            title="系統整合與維運"
            lead="已有 ERP、CRM、LINE 或內部系統，要串接、補上外圍流程，或需要有人長期維護與迭代。我負責從整合設計、開發上線到上線之後的監控與維護，問題直接找同一個人。"
        >
            <v-btn
                :to="localePath('/contact?type=project')"
                color="secondary"
                variant="flat"
                size="x-large"
                class="text-none mt-8"
            >
                專案洽談
            </v-btn>
        </PageHero>

        <SectionBlock
            id="fit"
            title="常見情境"
            subtitle="Scenarios"
        >
            <div class="cards">
                <section
                    v-for="item in scenarios"
                    :key="item.title"
                    v-reveal="0"
                    class="soft-card card"
                >
                    <h3 class="card-title">
                        {{ item.title }}
                    </h3>
                    <p class="text-body-2 text-lightgrey mb-0">
                        {{ item.desc }}
                    </p>
                </section>
            </div>
        </SectionBlock>

        <SectionBlock
            id="scope"
            title="做什麼、交付什麼"
            subtitle="Scope"
        >
            <div class="cards two">
                <section class="soft-card card">
                    <h3 class="card-title">
                        整合與開發
                    </h3>
                    <ul class="list">
                        <li
                            v-for="item in scope"
                            :key="item"
                        >
                            {{ item }}
                        </li>
                    </ul>
                </section>
                <section class="soft-card card">
                    <h3 class="card-title">
                        交付物
                    </h3>
                    <ul class="list">
                        <li
                            v-for="item in deliverables"
                            :key="item"
                        >
                            {{ item }}
                        </li>
                    </ul>
                </section>
            </div>
        </SectionBlock>

        <SectionBlock
            id="operations"
            title="上線之後"
            subtitle="Operations"
        >
            <ul class="ops">
                <li
                    v-for="item in operations"
                    :key="item.label"
                    class="soft-card"
                >
                    <strong>{{ item.label }}</strong>
                    <span>{{ item.desc }}</span>
                </li>
            </ul>
        </SectionBlock>

        <SectionBlock
            id="cases"
            title="相關案例"
            subtitle="Cases"
        >
            <CaseList :slugs="CASE_SLUGS" />
        </SectionBlock>

        <SectionBlock
            id="faq"
            title="合作條件"
            subtitle="FAQ"
        >
            <div>
                <div
                    v-for="item in faq"
                    :key="item.q"
                    class="rule-top py-5"
                >
                    <h3 class="text-subtitle-1 font-weight-bold mb-1">
                        {{ item.q }}
                    </h3>
                    <p class="text-body-2 text-lightgrey mb-0">
                        {{ item.a }}
                    </p>
                </div>
                <div class="rule-top" />
            </div>
        </SectionBlock>

        <SectionBlock id="apply">
            <PageCta
                title="先把現況告訴我"
                lead="說明現用的系統、想串接或改善的流程與時程，我會回覆可行性與建議的切入點。不確定從哪裡開始，也可以先做流程健檢。"
            >
                <v-btn
                    :to="localePath('/contact?type=project')"
                    color="secondary"
                    variant="flat"
                    size="large"
                    class="text-none"
                >
                    專案洽談
                </v-btn>
                <v-btn
                    :to="localePath('/health-check')"
                    color="primary"
                    variant="outlined"
                    size="large"
                    class="text-none"
                >
                    先看企業流程健檢
                </v-btn>
            </PageCta>
        </SectionBlock>
    </div>
</template>

<script setup lang="ts">
import SectionBlock from '~/views/layout/SectionBlock.vue';
import CaseList from '~/views/site/CaseList.vue';
import PageCta from '~/views/site/PageCta.vue';
import PageHero from '~/views/site/PageHero.vue';

const localePath = useLocalePath();

const CASE_SLUGS = [
    '2024-cnc-mes',
    '2024-welcabin-admin',
    '2021-asink-eip',
    '2025-boutique-brands-line-liff-system',
    '2025-bicycle-rental-system',
    '2025-ticket-vending-machine-interface',
] as const;

const scenarios = [
    {
        title: '串接既有系統',
        desc: 'ERP、CRM、LINE、Email 之間資料靠人複製貼上，想讓資料自動流動。',
    },
    {
        title: '補上外圍流程',
        desc: '核心系統不動，把預約、簽核、回報、派工這類外圍流程做成可追蹤的系統。',
    },
    {
        title: '持續迭代與維護',
        desc: '系統已經在跑，需要有人持續修正、擴充與監控，而不是做完就失聯。',
    },
];

const scope = [
    'API 與資料庫整合',
    '帳號、權限與稽核紀錄',
    '錯誤處理與重試機制',
    '管理後台與現場操作介面',
    'LINE LIFF 等外部服務串接',
];

const deliverables = [
    '上線的系統與部署環境',
    '操作與維護文件',
    '監控與告警設定',
    '教育訓練與交接',
    '後續維護與迭代方式',
];

const operations = [
    {
        label: '持續監控', desc: '上線後留意系統狀態與錯誤，問題先於使用者發現。',
    },
    {
        label: '小步迭代', desc: '依實際使用回饋，一次加一小塊並持續上線驗證。',
    },
    {
        label: '同一個窗口', desc: '從設計到維護都是同一個人，不需要重新交代背景。',
    },
];

const faq = [
    {
        q: '怎麼報價？',
        a: '範圍確認後固定報價，不用時薪開空白支票。長期維運的方式，會在範圍確認時一併討論。',
    },
    {
        q: '一定要整個重做嗎？',
        a: '不用。多數情況是保留既有系統，只做串接與補強。',
    },
    {
        q: '資料與帳號怎麼處理？',
        a: '遵守最小權限，可簽保密約定；開發階段可使用去識別化資料。',
    },
    {
        q: '目前可接案時間？',
        a: '專案排程請來信確認。',
    },
];
</script>

<style scoped>
.cards {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
}

@media (min-width: 960px) {
    .cards {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .cards.two {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.card {
    padding: 24px 26px;
}

.card-title {
    margin: 0 0 10px;
    font-size: 1.25rem;
    font-weight: 700;
}

.list {
    margin: 0;
    padding-left: 1.25em;
    line-height: 1.9;
}

.ops {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
    margin: 0;
    padding: 0;
    list-style: none;
}

@media (min-width: 960px) {
    .ops {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}

.ops li {
    padding: 20px 22px;
}

.ops strong {
    display: block;
}

.ops span {
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.9375rem;
}
</style>
