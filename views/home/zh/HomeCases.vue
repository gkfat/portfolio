<template>
    <div>
        <p class="text-body-1 text-lightgrey mb-10" :style="{ maxWidth: '720px' }">
            產業不同，問題形狀很像——資訊散在不同管道、流程靠人追、關鍵判斷只存在資深同事腦中。
        </p>

        <div class="cases">
            <NuxtLink
                v-for="item in cases"
                :key="item.slug"
                v-reveal="0"
                :to="localePath(`/works/${item.slug}`)"
                class="case soft-card"
            >
                <p class="eyebrow text-secondary mb-2">
                    {{ item.industry }}
                </p>
                <h3 class="case-title">
                    {{ item.title }}
                </h3>
                <dl class="case-facts">
                    <dt>原本卡在哪</dt>
                    <dd>{{ item.problem }}</dd>
                    <dt>我做了什麼</dt>
                    <dd>{{ item.action }}</dd>
                    <dt>目前狀態</dt>
                    <dd>{{ item.status }}</dd>
                </dl>
                <div class="d-flex flex-wrap ga-2">
                    <v-chip
                        v-for="tag in item.tags"
                        :key="tag"
                        size="small"
                        variant="tonal"
                        color="secondary"
                        label
                    >
                        {{ tag }}
                    </v-chip>
                </div>
            </NuxtLink>
        </div>

        <div class="text-center pt-8">
            <v-btn
                :to="localePath('/works')"
                color="primary"
                size="large"
                variant="outlined"
                class="text-none"
                append-icon="mdi-arrow-right"
            >
                看全部案例
            </v-btn>
        </div>
    </div>
</template>

<script setup lang="ts">
type CaseCard = {
    slug: string;
    industry: string;
    title: string;
    problem: string;
    action: string;
    status: string;
    tags: string[];
};

const localePath = useLocalePath();

// 文案依個人網站分頁文案大綱 1-2；成效不得虛構，未量測者標示「尚未量測」
const cases: CaseCard[] = [
    {
        slug: '2024-cnc-mes',
        industry: '製造現場',
        title: 'CNC MES 系統',
        problem: '生產進度靠人工回報，管理端看不到每張工單的即時狀況。',
        action: '現場掃描 QR Code 登錄，工單進度即時追蹤，含帳號權限與管理後台。',
        status: '已導入現場使用；量化成效尚未量測（詳情頁說明）。',
        tags: ['流程自動化', '管理後台'],
    },
    {
        slug: '2024-welcabin-admin',
        industry: '長照交通',
        title: '無障礙派車接送服務系統整合',
        problem: '預約來自多個管道、資訊分散，車行難以集中管控與安排車趟。',
        action: 'LINE LIFF 預約串接管理後台，與電話接單集中調度，持續擴充排班與簽到。',
        status: '長期合作中，系統持續擴充。',
        tags: ['LINE LIFF', '系統整合'],
    },
    {
        slug: '2026-business-ops-agent',
        industry: '個人專案・模擬情境',
        title: 'Orderflow：AI 輔助詢價報價',
        problem: '規格缺漏來回追問、產品對不上料號、舊價格憑印象沿用。',
        action: 'LLM 擷取並標示推測與缺漏，產品匹配、價格規則與核准由程式與人決定。',
        status: 'Prototype，46 封模擬信件單次評估欄位正確率 100%；正式環境成效尚未量測。',
        tags: ['AI 工作流', '人工核准'],
    },
    {
        slug: '2026-eip-mvp',
        industry: '企業內部流程・個人專案',
        title: 'EIP 簽呈簽核系統',
        problem: '簽核路徑靠人判斷、人員異動就卡關、歷程散落難稽核。',
        action: '組織樹與權限自動推導簽核路徑，停留天數與催辦可見，歷程完整留痕。',
        status: 'MVP 已完成；示範資料皆為虛構。',
        tags: ['簽核流程', '權限'],
    },
];
</script>

<style scoped>
.cases {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
}

@media (min-width: 960px) {
    .cases {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.case {
    display: block;
    padding: 26px 28px;
    color: inherit;
    text-decoration: none;
    transition: border-color 0.2s, box-shadow 0.2s;
}

.case:hover {
    border-color: rgb(var(--v-theme-secondary));
    box-shadow: var(--shadow-card-hover);
}

.case-title {
    margin: 0;
    font-size: 1.375rem;
    font-weight: 700;
    line-height: 1.4;
}

.case-facts {
    margin: 14px 0 16px;
}

.case-facts dt {
    color: rgb(var(--v-theme-secondary));
    font-size: 0.8125rem;
    font-weight: 700;
    letter-spacing: 0.06em;
}

.case-facts dd {
    margin: 2px 0 10px;
    font-size: 0.9375rem;
    line-height: 1.7;
}
</style>
