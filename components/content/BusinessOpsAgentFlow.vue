<template>
    <figure class="flow">
        <svg
            class="flow-svg"
            viewBox="0 0 722 372"
            role="img"
            :aria-label="t.ariaLabel"
        >
            <defs>
                <marker
                    id="boa-flow-arrow"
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

            <!-- 五個步驟 -->
            <g
                v-for="(stage, i) in t.stages"
                :key="stage.no"
            >
                <text
                    class="stage-no"
                    :x="nodeX(i) + nodeW / 2"
                    y="24"
                >
                    {{ stage.no }}
                </text>
                <rect
                    class="node"
                    :class="{ accent: stage.accent }"
                    :x="nodeX(i)"
                    y="34"
                    :width="nodeW"
                    height="62"
                    rx="10"
                />
                <text
                    class="node-title"
                    :x="nodeX(i) + nodeW / 2"
                    y="66"
                >
                    {{ stage.title }}
                </text>
                <text
                    class="node-actor"
                    :x="nodeX(i) + nodeW / 2"
                    y="86"
                >
                    {{ stage.actor }}
                </text>
                <line
                    v-if="i < t.stages.length - 1"
                    class="edge"
                    :x1="nodeX(i) + nodeW + 3"
                    y1="65"
                    :x2="nodeX(i + 1) - 3"
                    y2="65"
                    marker-end="url(#boa-flow-arrow)"
                />
            </g>

            <!-- 格式驗證、業務規則 → 需人工處理 -->
            <g
                v-for="i in [2, 3]"
                :key="`back-${i}`"
            >
                <line
                    class="edge alert-edge"
                    :x1="nodeX(i) + nodeW / 2"
                    y1="98"
                    :x2="nodeX(i) + nodeW / 2"
                    y2="168"
                    marker-end="url(#boa-flow-arrow)"
                />
                <text
                    class="edge-label"
                    :x="nodeX(i) + nodeW / 2 + 8"
                    y="140"
                >
                    {{ t.fail }}
                </text>
            </g>

            <!-- 需人工處理 -->
            <rect
                class="node alert"
                :x="nodeX(1)"
                y="172"
                :width="nodeX(3) + nodeW - nodeX(1)"
                height="64"
                rx="10"
            />
            <text
                class="band-title"
                :x="nodeX(1) + 20"
                y="202"
            >
                {{ t.pending }}
            </text>
            <text
                class="band-note"
                :x="nodeX(1) + 20"
                y="224"
            >
                {{ t.pendingNote }}
            </text>

            <!-- 主管核准 → 正式報價單 -->
            <line
                class="edge accent-edge"
                :x1="nodeX(4) + nodeW / 2"
                y1="98"
                :x2="nodeX(4) + nodeW / 2"
                y2="168"
                marker-end="url(#boa-flow-arrow)"
            />
            <rect
                class="node accent"
                :x="nodeX(4)"
                y="172"
                :width="nodeW"
                height="64"
                rx="10"
            />
            <text
                class="node-title"
                :x="nodeX(4) + nodeW / 2"
                y="210"
            >
                {{ t.quote }}
            </text>

            <!-- Audit Log -->
            <rect
                class="node"
                x="0"
                y="270"
                width="722"
                height="56"
                rx="10"
            />
            <text
                class="band-title"
                x="24"
                y="304"
            >
                Audit Log
            </text>
            <text
                class="band-note"
                x="150"
                y="304"
            >
                {{ t.auditNote }}
            </text>
        </svg>

        <figcaption class="flow-caption">
            {{ t.caption }}
        </figcaption>
        <FlowNotes :notes="t.notes" />
    </figure>
</template>

<script lang="ts" setup>
import FlowNotes, { type FlowNote } from '~/components/ui/FlowNotes.vue';

const nodeW = 124;
const nodeX = (i: number) => i * 149.5;

const { locale } = useI18n();

const zh = {
    ariaLabel: 'AI 報價需求處理流程：收件、AI 擷取、格式驗證、匹配與規則、主管核准五個步驟；格式不通過或有推測、缺漏、規則違反時轉待補資料，由負責業務確認或修正後重新檢查；業務建立報價草稿送審，主管核准後才成為正式報價單；每一步都寫入 Audit Log',
    fail: '不通過',
    pending: '待補資料／需人工處理',
    pendingNote: '業務確認推測值、產品匹配與缺漏，修正後重新檢查',
    quote: '報價單',
    auditNote: '每次狀態變更、人工修正、匹配確認、核准與越權嘗試都會記錄',
    caption: 'AI 只負責讀懂詢價並標示推測與缺漏；匹配、規則由程式檢查，報價單一定經過主管核准才成立。',
    stages: [
        {
            no: '01', title: '收件', actor: '系統', accent: false,
        },
        {
            no: '02', title: 'AI 擷取', actor: 'LLM', accent: false,
        },
        {
            no: '03', title: '格式驗證', actor: 'Zod', accent: false,
        },
        {
            no: '04', title: '匹配與規則', actor: '程式', accent: false,
        },
        {
            no: '05', title: '主管核准', actor: '人員', accent: true,
        },
    ],
    notes: [
        {
            title: '01 收件',
            points: ['Email、Webhook、人工貼上的 LINE／電話文字或截圖都進同一條流程，以來源 ID 去重', '依寄件者 Email 對應客戶聯絡窗口與負責業務'],
            value: '同一筆詢價不會被處理兩次',
        },
        {
            title: '02 AI 擷取',
            points: ['以 Structured Outputs 輸出客戶、料號、數量、交期、幣別', '每個欄位標示確認／推測／缺漏，並附原文依據'],
            value: '非結構化內容變成可檢查的欄位，推測值不會被當成事實',
        },
        {
            title: '03 格式驗證',
            points: ['數量需為正整數、日期與 Email 格式正確、至少一個品項', '模型拒答或輸出被截斷時同樣轉人工'],
            value: '格式錯的資料不會流進後續流程',
        },
        {
            title: '04 匹配與規則',
            points: ['依料號、客戶別名、關鍵字匹配產品，只有料號與規格完全相符才自動接受', '檢查必要規格缺漏、最低訂購量、價格底線、交期、新客戶、幣別等規則'],
            value: '能不能報價由明確規則判斷，可重現、可測試；缺的資料變成待辦與澄清草稿',
        },
        {
            title: '05 主管核准',
            points: ['業務建立報價草稿（建議價、歷史價參考），偏離要填原因，送審前再檢查一次', '主管核准採用送審價格；送審者與修正者不得核准'],
            value: '正式報價一定經過人員確認，重複核准也只會有一張報價單',
        },
    ] as FlowNote[],
};

const en: typeof zh = {
    ariaLabel: 'AI-assisted RFQ handling flow in five steps: intake, AI extraction, format validation, matching and rules, and manager approval. When the format fails, or there are inferred values, gaps or rule violations, the request goes to “needs info” for the owning sales rep to confirm or fix and re-check; sales create a quote draft for review, and only manager approval makes it an official quotation; every step is written to the audit log',
    fail: 'Fail',
    pending: 'Needs info / manual handling',
    pendingNote: 'Sales confirm inferred values, product matches and gaps, then re-check after fixing',
    quote: 'Quotation',
    auditNote: 'Every status change, manual fix, match confirmation, approval and unauthorized attempt is recorded',
    caption: 'AI only reads the request and flags what is inferred or missing; matching and rules are checked by code, and a quotation exists only after a manager approves it.',
    stages: [
        {
            no: '01', title: 'Intake', actor: 'System', accent: false,
        },
        {
            no: '02', title: 'AI extraction', actor: 'LLM', accent: false,
        },
        {
            no: '03', title: 'Validation', actor: 'Zod', accent: false,
        },
        {
            no: '04', title: 'Match & rules', actor: 'Code', accent: false,
        },
        {
            no: '05', title: 'Approval', actor: 'Human', accent: true,
        },
    ],
    notes: [
        {
            title: '01 Intake',
            points: ['Emails, webhooks, and pasted LINE / phone text or screenshots all enter the same flow and are de-duplicated by source ID', 'The sender’s email maps to the customer contact and the owning sales rep'],
            value: 'The same inquiry is never processed twice',
        },
        {
            title: '02 AI extraction',
            points: ['Structured Outputs return customer, part number, quantity, delivery date and currency', 'Each field is marked confirmed / inferred / missing, with the supporting source text'],
            value: 'Unstructured text becomes checkable fields, and inferred values are never treated as fact',
        },
        {
            title: '03 Format validation',
            points: ['Quantity must be a positive integer, dates and emails valid, and at least one line item', 'If the model refuses or its output is truncated, the request also goes to a human'],
            value: 'Badly formatted data never flows downstream',
        },
        {
            title: '04 Match & rules',
            points: ['Products are matched by part number, customer alias and keywords, and only an exact part number and spec match is accepted automatically', 'Rules check missing required specs, minimum order quantity, price floor, delivery date, new customers, currency and more'],
            value: 'Whether something can be quoted is decided by explicit rules that are reproducible and testable; missing data becomes a to-do and a clarification draft',
        },
        {
            title: '05 Manager approval',
            points: ['Sales create a quote draft (suggested price, historical price for reference), give a reason for any deviation, and the draft is checked again before submission', 'The manager approves the submitted price; the submitter and the editor cannot approve'],
            value: 'An official quotation always has human sign-off, and approving twice still yields only one quotation',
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

.stage-no {
    fill: rgb(var(--v-theme-secondary));
    font-size: 17px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-anchor: middle;
}

.node {
    fill: rgb(var(--v-theme-background));
    stroke: rgb(var(--v-theme-lightgrey));
    stroke-width: 1.4;
}

.node.accent {
    fill: rgb(var(--v-theme-secondary));
    fill-opacity: 0.14;
    stroke: rgb(var(--v-theme-secondary));
    stroke-width: 2;
}

.node.alert {
    stroke-dasharray: 6 4;
}

.node-title {
    fill: rgb(var(--v-theme-primary));
    font-size: 21px;
    font-weight: 700;
    text-anchor: middle;
}

.node-actor {
    fill: rgb(var(--v-theme-lightgrey));
    font-size: 14px;
    text-anchor: middle;
}

.band-title {
    fill: rgb(var(--v-theme-primary));
    font-size: 20px;
    font-weight: 700;
}

.band-note {
    fill: rgb(var(--v-theme-lightgrey));
    font-size: 15px;
}

.edge-label {
    fill: rgb(var(--v-theme-lightgrey));
    font-size: 13px;
}

.edge {
    stroke: rgb(var(--v-theme-lightgrey));
    stroke-width: 1.8;
}

.accent-edge {
    stroke: rgb(var(--v-theme-secondary));
    stroke-width: 2.2;
}

.alert-edge {
    stroke-dasharray: 5 4;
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
