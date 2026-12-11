<template>
    <figure class="flow">
        <svg
            class="flow-svg"
            viewBox="0 0 722 392"
            role="img"
            :aria-label="t.ariaLabel"
        >
            <defs>
                <marker
                    id="boa-arch-arrow"
                    viewBox="0 0 10 10"
                    refX="9"
                    refY="5"
                    markerWidth="7"
                    markerHeight="7"
                    orient="auto-start-reverse"
                >
                    <path
                        class="arrowhead"
                        d="M0 0 L10 5 L0 10 z"
                    />
                </marker>
            </defs>

            <!-- 左：來源 -->
            <rect
                class="node"
                x="0"
                y="44"
                width="150"
                height="76"
                rx="10"
            />
            <text
                class="node-title"
                x="75"
                y="78"
            >
                {{ t.users }}
            </text>
            <text
                class="node-sub"
                x="75"
                y="102"
            >
                {{ t.browser }}
            </text>

            <rect
                class="node"
                x="0"
                y="226"
                width="150"
                height="76"
                rx="10"
            />
            <text
                class="node-title"
                x="75"
                y="260"
            >
                {{ t.mail }}
            </text>
            <text
                class="node-sub"
                x="75"
                y="284"
            >
                {{ t.mailSub }}
            </text>

            <!-- 中：Nuxt on Vercel -->
            <rect
                class="node accent"
                x="190"
                y="8"
                width="330"
                height="376"
                rx="12"
            />
            <text
                class="group-title"
                x="208"
                y="36"
            >
                Nuxt 4 · Vercel
            </text>

            <rect
                class="node inner"
                x="208"
                y="52"
                width="294"
                height="60"
                rx="8"
            />
            <text
                class="inner-title"
                x="224"
                y="80"
            >
                {{ t.workbench }}
            </text>
            <text
                class="inner-sub"
                x="224"
                y="100"
            >
                Vue · Vuetify · SSR
            </text>

            <rect
                class="node inner"
                x="208"
                y="128"
                width="294"
                height="240"
                rx="8"
            />
            <text
                class="inner-title"
                x="224"
                y="156"
            >
                API · Nitro
            </text>
            <text
                v-for="(module, i) in t.modules"
                :key="module"
                class="module"
                x="224"
                :y="188 + i * 34"
            >
                {{ module }}
            </text>

            <!-- 右：外部服務 -->
            <rect
                class="node"
                x="560"
                y="44"
                width="162"
                height="76"
                rx="10"
            />
            <text
                class="node-title"
                x="641"
                y="78"
            >
                OpenAI API
            </text>
            <text
                class="node-sub"
                x="641"
                y="102"
            >
                Structured Outputs
            </text>

            <rect
                class="node"
                x="560"
                y="208"
                width="162"
                height="112"
                rx="10"
            />
            <text
                class="node-title"
                x="641"
                y="242"
            >
                PostgreSQL
            </text>
            <text
                class="node-sub"
                x="641"
                y="266"
            >
                Neon · Drizzle
            </text>
            <text
                class="node-sub"
                x="641"
                y="300"
            >
                {{ t.dbSub }}
            </text>

            <!-- 連線 -->
            <line
                class="edge"
                x1="152"
                y1="82"
                x2="204"
                y2="82"
                marker-end="url(#boa-arch-arrow)"
            />
            <line
                class="edge"
                x1="152"
                y1="264"
                x2="204"
                y2="264"
                marker-end="url(#boa-arch-arrow)"
            />
            <line
                class="edge"
                x1="355"
                y1="114"
                x2="355"
                y2="124"
                marker-end="url(#boa-arch-arrow)"
            />
            <polyline
                class="edge"
                points="504,160 532,160 532,82 556,82"
                marker-end="url(#boa-arch-arrow)"
            />
            <line
                class="edge"
                x1="504"
                y1="264"
                x2="556"
                y2="264"
                marker-start="url(#boa-arch-arrow)"
                marker-end="url(#boa-arch-arrow)"
            />
        </svg>

        <figcaption class="flow-caption">
            {{ t.caption }}
        </figcaption>
        <FlowNotes :notes="t.notes" />
    </figure>
</template>

<script lang="ts" setup>
import FlowNotes, { type FlowNote } from '~/components/ui/FlowNotes.vue';

const { locale } = useI18n();

const zh = {
    ariaLabel: '系統架構：業務與主管透過瀏覽器使用詢價工作台，詢價信件經 Webhook 或人工建單進入 API；部署在 Vercel 的 Nuxt 4 包含詢價工作台與 Nitro API，API 呼叫 OpenAI 做結構化擷取與唯讀的背景簡報，並讀寫 Neon 上的 PostgreSQL',
    users: '業務／主管',
    browser: '瀏覽器',
    mail: '詢價信件',
    mailSub: 'Webhook／人工建單',
    workbench: '詢價工作台',
    dbSub: '需求 · 報價 · 歷程',
    caption: '單一 Nuxt 專案同時提供詢價工作台與 API；擷取與背景簡報交給 OpenAI，所有狀態與歷程存在 PostgreSQL。',
    modules: [
        '權限與客戶歸屬',
        '擷取與格式驗證',
        '產品匹配與歷史價格',
        '業務規則與缺漏（可設定）',
        '報價草稿、核准與通知',
        'Audit Log',
    ],
    notes: [
        {
            title: '詢價工作台',
            points: ['依身分顯示可做的操作：業務確認推測值與產品匹配、建立報價草稿，主管核准、指派負責業務、調整規則', '詳情頁分原始需求、AI 整理、業務處理三欄，點欄位可對照原文'],
        },
        {
            title: 'API',
            points: [
                '所有權限在伺服器端檢查；讀不到別人客戶的單（404），越權操作回 403 並記錄',
                '狀態轉換帶前置狀態條件，併發時不互相覆蓋',
                '外部 API 有逾時與有限次數重試，最終失敗可手動重試',
                'AI 背景簡報只能呼叫三個綁定該詢價的唯讀工具，不寫入任何資料',
            ],
        },
        {
            title: 'PostgreSQL',
            points: [
                '來源 ID、每筆詢價的報價單、聯絡窗口 Email 皆有唯一性約束',
                '報價草稿、規則設定以版本號防止同時修改互相覆蓋',
                '狀態機以 TLA+ 模型驗證',
            ],
        },
    ] as FlowNote[],
};

const en: typeof zh = {
    ariaLabel: 'System architecture: sales and managers use the RFQ workbench in a browser; inquiry emails enter the API through a webhook or manual entry; the Nuxt 4 app on Vercel contains the workbench and the Nitro API, which calls OpenAI for structured extraction and a read-only background briefing, and reads and writes PostgreSQL on Neon',
    users: 'Sales / Manager',
    browser: 'Browser',
    mail: 'RFQ emails',
    mailSub: 'Webhook / manual entry',
    workbench: 'RFQ workbench',
    dbSub: 'Requests · quotes · history',
    caption: 'A single Nuxt project provides both the RFQ workbench and the API; extraction and the background briefing go to OpenAI, and all state and history live in PostgreSQL.',
    modules: [
        'Permissions and customer ownership',
        'Extraction and format validation',
        'Product matching and price history',
        'Business rules and gaps (configurable)',
        'Quote drafts, approval and notifications',
        'Audit Log',
    ],
    notes: [
        {
            title: 'RFQ workbench',
            points: ['Shows actions by role: sales confirm inferred values and product matches and create quote drafts; managers approve, assign owners and adjust rules', 'The detail page has three columns — original request, AI summary and sales handling — and clicking a field shows the source text'],
        },
        {
            title: 'API',
            points: [
                'All permissions are checked on the server; other customers’ requests cannot be read (404), and unauthorized actions return 403 and are logged',
                'State transitions carry preconditions, so concurrent updates do not overwrite each other',
                'External API calls have timeouts and a limited number of retries, and a final failure can be retried manually',
                'The AI background briefing can only call three read-only tools bound to that inquiry, and never writes any data',
            ],
        },
        {
            title: 'PostgreSQL',
            points: [
                'Source ID, the quotation per inquiry and the contact email are all protected by uniqueness constraints',
                'Quote drafts and rule settings use version numbers to stop concurrent edits from overwriting each other',
                'The state machine is verified with a TLA+ model',
            ],
        },
    ],
};

const t = computed(() => (locale.value === 'en' ? en : zh));
</script>

<style scoped>
.flow {
    margin: 24px 0 32px;
    padding: 20px 20px 24px;
    border: 1px solid var(--hairline);
    background: rgb(var(--v-theme-surface));
}

.flow-svg {
    display: block;
    width: 100%;
    height: auto;
    font-family: 'Inter', 'Noto Sans TC', sans-serif;
}

.node {
    fill: rgb(var(--v-theme-background));
    stroke: rgb(var(--v-theme-lightgrey));
    stroke-width: 1.4;
}

.node.accent {
    fill: rgb(var(--v-theme-secondary));
    fill-opacity: 0.08;
    stroke: rgb(var(--v-theme-secondary));
    stroke-width: 2;
}

.node.inner {
    fill: rgb(var(--v-theme-surface));
}

.node-title {
    fill: rgb(var(--v-theme-primary));
    font-size: 19px;
    font-weight: 700;
    text-anchor: middle;
}

.node-sub {
    fill: rgb(var(--v-theme-lightgrey));
    font-size: 13px;
    text-anchor: middle;
}

.group-title {
    fill: rgb(var(--v-theme-secondary));
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.06em;
}

.inner-title {
    fill: rgb(var(--v-theme-primary));
    font-size: 18px;
    font-weight: 700;
}

.inner-sub {
    fill: rgb(var(--v-theme-lightgrey));
    font-size: 13px;
}

.module {
    fill: rgb(var(--v-theme-primary));
    font-size: 15px;
}

.edge {
    fill: none;
    stroke: rgb(var(--v-theme-secondary));
    stroke-width: 1.8;
}

.arrowhead {
    fill: rgb(var(--v-theme-secondary));
}

.flow-caption {
    margin: 12px 0 0;
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.875rem;
}
</style>
