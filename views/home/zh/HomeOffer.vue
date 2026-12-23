<template>
    <div>
        <div class="abilities">
            <section
                v-for="(ability, i) in abilities"
                :key="ability.title"
                v-reveal="i * 40"
                class="soft-card ability"
            >
                <h3 class="text-h6 font-weight-bold mb-2">
                    {{ ability.title }}
                </h3>
                <p class="text-body-2 text-lightgrey mb-0">
                    {{ ability.desc }}
                </p>
            </section>
        </div>

        <h3 class="text-h6 font-weight-bold mt-14 mb-2">
            三項服務，依你的起點選
        </h3>
        <p class="text-body-2 text-lightgrey mb-6" :style="{ maxWidth: '720px' }">
            常見的切入點：詢價靠資深同事記價格、工單靠人工回報、簽核靠訊息追人——這類跨人、跨系統的交接問題，通常就是起點。
        </p>

        <div class="entries">
            <section
                v-for="entry in entries"
                :key="entry.title"
                v-reveal="0"
                class="soft-card entry"
                :class="{ 'is-featured': entry.primary }"
            >
                <p v-if="entry.badge" class="entry-badge">
                    {{ entry.badge }}
                </p>
                <h4 class="entry-title">
                    {{ entry.title }}
                </h4>
                <p class="entry-sub">
                    {{ entry.sub }}
                </p>

                <p class="entry-price">
                    <span class="entry-amount">{{ entry.amount }}</span>
                    <span v-if="entry.unit" class="entry-unit">{{ entry.unit }}</span>
                </p>

                <v-btn
                    :to="localePath(entry.to)"
                    :variant="entry.primary ? 'flat' : 'outlined'"
                    :color="entry.primary ? 'secondary' : 'primary'"
                    block
                    size="large"
                    class="text-none entry-btn"
                >
                    {{ entry.button }}
                </v-btn>

                <ul class="entry-features">
                    <li
                        v-for="feature in entry.features"
                        :key="feature"
                    >
                        <v-icon
                            icon="mdi-check"
                            size="18"
                            color="secondary"
                            class="me-2"
                        />{{ feature }}
                    </li>
                </ul>
            </section>
        </div>
    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath();

const abilities = [
    {
        title: '釐清需求與流程',
        desc: '把散在信件、會議、試算表與不同部門的想法，拆成範圍、優先順序與驗收方式；或先做一次企業流程健檢，判斷哪些流程值得改。',
    },
    {
        title: 'AI 工作流與流程自動化',
        desc: '讓 AI 負責整理、分類與草擬，價格、核准等關鍵決定交給規則與人；重複、跨系統的人工流程變成可追蹤的工作流。',
    },
    {
        title: '系統開發與整合',
        desc: '從 Prototype 到正式上線，串接既有系統與資料，兼顧權限、稽核與錯誤處理。',
    },
    {
        title: '長期維護與迭代',
        desc: '上線後持續監控、維護與擴充，交付附文件與交接，問題直接找同一個人。',
    },
];

const entries = [
    {
        title: '企業流程健檢',
        sub: '還不確定先做什麼，從這裡開始',
        badge: '建議起點',
        amount: 'NT$38,000',
        unit: '固定價・7–10 個工作天',
        features: [
            '盤點一個部門、最多三條流程',
            '8–12 頁報告＋90 天路線圖',
            '60 分鐘說明會',
            '報告歸你，可拿去找其他廠商報價',
            '不綁後續建置',
        ],
        button: '看健檢內容',
        to: '/health-check',
        primary: true,
    },
    {
        title: '網站建置',
        sub: '企業官網、活動網站或客製化網站',
        amount: '依範圍報價',
        features: [
            '需求釐清到上線由同一人負責',
            '響應式切版，各裝置確認呈現',
            '搜尋與社群分享設定',
            '附使用說明與交接文件',
            '可自行維護，或請我持續協助',
        ],
        button: '看網站建置',
        to: '/website',
        primary: false,
    },
    {
        title: '系統整合與維運',
        sub: '已有系統要串接或持續迭代',
        amount: '依範圍報價',
        features: [
            'ERP、CRM、LINE 等系統串接',
            '帳號、權限與稽核紀錄',
            '監控、告警與錯誤處理',
            '操作與維護文件、教育訓練',
            '上線後長期維護與迭代',
        ],
        button: '看系統整合與維運',
        to: '/integration',
        primary: false,
    },
];
</script>

<style scoped>
.abilities {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
}

@media (min-width: 600px) {
    .abilities {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

/* 桌機一列四張，不換行 */
@media (min-width: 960px) {
    .abilities {
        grid-template-columns: repeat(4, minmax(0, 1fr));
    }
}

.ability {
    padding: 22px 22px;
}

.entries {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
}

@media (min-width: 960px) {
    .entries {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}

.entry {
    display: flex;
    flex-direction: column;
    position: relative;
    padding: 28px 28px 26px;
}

.entry.is-featured {
    border-color: rgb(var(--v-theme-secondary));
    box-shadow: var(--shadow-card-hover);
}

.entry-badge {
    position: absolute;
    top: -12px;
    left: 28px;
    margin: 0;
    padding: 2px 12px;
    border-radius: 999px;
    background: rgb(var(--v-theme-secondary));
    color: #fff;
    font-size: 0.8125rem;
    font-weight: 600;
    line-height: 1.7;
}

.entry-title {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 700;
}

.entry-sub {
    min-height: 3.4em;
    margin: 4px 0 16px;
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.9375rem;
    line-height: 1.7;
}

.entry-price {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-height: 4.5rem;
    margin: 0 0 20px;
}

.entry-amount {
    font-size: 2rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.3;
}

.entry-unit {
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.9375rem;
}

.entry-btn {
    margin-bottom: 24px;
}

.entry-features {
    margin: 0;
    padding: 20px 0 0;
    border-top: 1px solid var(--hairline);
    list-style: none;
}

.entry-features li {
    display: flex;
    align-items: flex-start;
    margin-bottom: 10px;
    font-size: 0.9375rem;
    line-height: 1.6;
}

.entry-features .v-icon {
    margin-top: 3px;
}
</style>
