<template>
    <div>
        <PageHero
            title="三種開始方式，依你的起點選"
            lead="不確定問題在哪，先健檢；流程已明確，先做 Pilot 驗證；系統已在跑，需要串接或長期迭代，直接談整合與維運。"
        />

        <SectionBlock
            id="entries"
            title="三種入口"
            subtitle="Entries"
        >
            <div class="entries">
                <section
                    v-for="entry in entries"
                    :key="entry.title"
                    v-reveal="0"
                    class="soft-card entry"
                >
                    <h3 class="entry-title">
                        {{ entry.title }}
                    </h3>
                    <dl class="entry-facts">
                        <template
                            v-for="row in entry.rows"
                            :key="row.label"
                        >
                            <dt>{{ row.label }}</dt>
                            <dd>{{ row.value }}</dd>
                        </template>
                    </dl>
                    <v-btn
                        :to="localePath(entry.to)"
                        :variant="entry.primary ? 'flat' : 'outlined'"
                        :color="entry.primary ? 'secondary' : 'primary'"
                        class="text-none mt-auto align-self-start"
                        append-icon="mdi-arrow-right"
                    >
                        {{ entry.button }}
                    </v-btn>
                </section>
            </div>
        </SectionBlock>

        <SectionBlock
            id="process"
            title="專案怎麼進行"
            subtitle="Process"
        >
            <div class="tracks">
                <section
                    v-for="track in tracks"
                    :key="track.tag"
                    class="soft-card track"
                >
                    <p class="eyebrow text-secondary mb-1">
                        {{ track.tag }}
                    </p>
                    <h3 class="text-h6 font-weight-bold mb-4">
                        {{ track.title }}
                    </h3>
                    <ol class="track-steps">
                        <li
                            v-for="step in track.steps"
                            :key="step.title"
                        >
                            <strong>{{ step.title }}</strong>
                            <span>{{ step.desc }}</span>
                        </li>
                    </ol>
                </section>
            </div>
            <p class="text-body-2 text-lightgrey mt-6 mb-0">
                兩條路的共同原則：每步有交付物、範圍與驗收先講清楚、決策與取捨留紀錄。
            </p>
        </SectionBlock>

        <SectionBlock
            id="trust"
            title="為什麼可以長期合作"
            subtitle="Trust"
        >
            <ul class="trust">
                <li
                    v-for="item in trust"
                    :key="item.label"
                    class="soft-card"
                >
                    <strong>{{ item.label }}</strong>
                    <span>{{ item.desc }}</span>
                </li>
            </ul>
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
            <PageCta title="從哪裡開始都可以">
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
                    :to="localePath('/contact?type=project')"
                    color="primary"
                    variant="outlined"
                    size="large"
                    class="text-none"
                >
                    專案洽談
                </v-btn>
            </PageCta>
        </SectionBlock>
    </div>
</template>

<script setup lang="ts">
import SectionBlock from '~/views/layout/SectionBlock.vue';
import PageCta from '~/views/site/PageCta.vue';
import PageHero from '~/views/site/PageHero.vue';

const localePath = useLocalePath();

const entries = [
    {
        title: '企業流程健檢',
        rows: [
            {
                label: '適合誰', value: '還不確定哪些流程值得改、先做什麼的企業。',
            },
            {
                label: '做什麼', value: '一至兩週盤點一個部門、最多三條流程。',
            },
            {
                label: '交付物', value: '8–12 頁報告、90 天路線圖、60 分鐘說明會。',
            },
            {
                label: '時程量級', value: '7–10 個工作天。',
            },
            {
                label: '價格量級', value: 'NT$38,000 固定價。',
            },
        ],
        button: '看健檢內容',
        to: '/health-check',
        primary: true,
    },
    {
        title: 'Prototype／Pilot',
        rows: [
            {
                label: '適合誰', value: '已有明確流程，想用最小範圍驗證 AI 或自動化是否真的省時。',
            },
            {
                label: '做什麼', value: '單一流程、真實或去識別化資料、可操作原型或上線版本、人工核准關卡、驗證紀錄。',
            },
            {
                label: '交付物', value: '可操作系統、驗證結果與取捨紀錄、擴大或停損建議。',
            },
            {
                label: '價格量級', value: '依範圍報價。',
            },
        ],
        button: '專案洽談',
        to: '/contact?type=project',
        primary: false,
    },
    {
        title: '系統整合與維運',
        rows: [
            {
                label: '適合誰', value: '已有 ERP／CRM／LINE 等系統，要串接、補外圍流程或持續迭代。',
            },
            {
                label: '做什麼', value: 'API 與資料庫整合、權限與稽核、監控告警、文件與教育訓練。',
            },
            {
                label: '交付物', value: '上線系統、操作與維護文件、維護與迭代方式。',
            },
            {
                label: '價格量級', value: '依範圍報價。',
            },
        ],
        button: '看系統整合與維運',
        to: '/integration',
        primary: false,
    },
];

const tracks = [
    {
        tag: 'A',
        title: '需求明確',
        steps: [
            {
                title: '需求探索與現況盤點', desc: '訪談整理、現行流程盤點、問題與目標定義。',
            },
            {
                title: '方案與範圍設計', desc: '範圍與優先順序、方案與架構建議、里程碑與風險清單。',
            },
            {
                title: '開發與整合', desc: '可運作的系統，附測試與品質檢查。',
            },
            {
                title: '上線、驗收與交接', desc: '上線環境與監控、驗收清單、操作與維護文件、教育訓練。',
            },
        ],
    }, {
        tag: 'B',
        title: '只有想法',
        steps: [
            {
                title: '釐清假設', desc: '假設與驗證目標、最小可行範圍。',
            },
            {
                title: '最小 Prototype', desc: '只做最關鍵的一小塊，先能用。',
            },
            {
                title: '試用回饋迭代', desc: '實際使用、回饋紀錄、一次加一小塊並持續驗證。',
            },
            {
                title: '擴大為正式產品', desc: '補齊權限、稽核、監控與整合。',
            },
        ],
    },
];

const trust = [
    {
        label: '交付有文件與交接',
        desc: '架構、操作與維護方式都留下紀錄，不會只有我看得懂。',
    },
    {
        label: '決策與取捨有紀錄',
        desc: '案例頁會寫下考慮過的替代方案與取捨，你可以看到我怎麼判斷。',
    },
    {
        label: '誠實標示限制',
        desc: '沒有量測的成效就寫「尚未量測」，模擬資料就標示為模擬。',
    },
    {
        label: '上線後仍然在',
        desc: '長期合作的專案持續擴充與維護，問題可以直接找同一個人。',
    },
];

const faq = [
    {
        q: '怎麼報價？',
        a: '健檢固定價；Pilot 與整合在範圍確認後固定報價，不用時薪開空白支票。',
    },
    {
        q: '保密？',
        a: '可簽保密約定；申請內容只用於回覆與評估。',
    },
    {
        q: '目前可接案時間？',
        a: '目前接受健檢申請；專案排程請來信確認。',
    },
    {
        q: '服務方式？',
        a: '遠端為主；若需要到場，請在來信時說明，再確認安排。',
    },
];
</script>

<style scoped>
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
    padding: 26px;
}

.entry-title {
    margin: 0 0 12px;
    font-size: 1.25rem;
    font-weight: 700;
}

.entry-facts {
    margin: 0 0 20px;
}

.entry-facts dt {
    color: rgb(var(--v-theme-secondary));
    font-size: 0.8125rem;
    font-weight: 700;
    letter-spacing: 0.06em;
}

.entry-facts dd {
    margin: 2px 0 10px;
    font-size: 0.9375rem;
    line-height: 1.7;
}

.tracks {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
}

@media (min-width: 960px) {
    .tracks {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.track {
    padding: 26px;
}

.track-steps {
    margin: 0;
    padding-left: 1.5em;
}

.track-steps li {
    margin-bottom: 12px;
}

.track-steps strong,
.trust strong {
    display: block;
}

.track-steps span,
.trust span {
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.9375rem;
}

.trust {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
    margin: 0;
    padding: 0;
    list-style: none;
}

@media (min-width: 600px) {
    .trust {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.trust li {
    padding: 20px 22px;
}
</style>
