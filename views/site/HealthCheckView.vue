<template>
    <div>
        <PageHero
            eyebrow="Process Health Check"
            title="企業流程健檢"
            lead="用一至兩週盤點一個部門、最多三條流程，告訴你哪裡真的在浪費人力、哪些適合 AI 工作流或小工具、哪些先不要做。交付一份可以拿去內部決策、也可以找其他廠商報價的報告——就算最後決定不找我建置，也沒關係。"
        >
            <ul class="key-facts mt-8 mb-8">
                <li
                    v-for="fact in keyFacts"
                    :key="fact"
                >
                    {{ fact }}
                </li>
            </ul>
            <v-btn
                :to="applyTo"
                color="secondary"
                variant="flat"
                size="x-large"
                class="text-none"
            >
                申請健檢
            </v-btn>
        </PageHero>

        <SectionBlock
            id="compare"
            title="免費通話 vs 企業流程健檢"
            subtitle="Compare"
        >
            <p class="text-body-1 text-lightgrey mb-6" :style="{ maxWidth: '720px' }">
                <strong>免費通話給你方向，健檢給你證據。</strong>只想知道先做什麼，免費的就夠；要內部拍板、編預算或比價，才需要這份報告。
            </p>
            <div class="compare-wrap">
                <table class="compare soft-card">
                    <thead>
                        <tr>
                            <th scope="col" />
                            <th scope="col">
                                免費通話
                            </th>
                            <th scope="col" class="is-health">
                                企業流程健檢
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="row in compareRows"
                            :key="row.label"
                        >
                            <th scope="row">
                                {{ row.label }}
                            </th>
                            <td>{{ row.free }}</td>
                            <td class="is-health">
                                {{ row.paid }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p class="text-body-2 text-lightgrey mt-4 mb-0">
                不確定該選哪一種，直接來信聊，我會直說。
            </p>
        </SectionBlock>

        <SectionBlock
            id="fit"
            title="適合與不適合"
            subtitle="Fit"
        >
            <v-row>
                <v-col
                    cols="12"
                    md="6"
                >
                    <h3 class="text-h6 font-weight-bold mb-3">
                        適合
                    </h3>
                    <ul class="list">
                        <li
                            v-for="item in fit"
                            :key="item"
                        >
                            {{ item }}
                        </li>
                    </ul>
                </v-col>
                <v-col
                    cols="12"
                    md="6"
                >
                    <h3 class="text-h6 font-weight-bold mb-3">
                        不適合（直說）
                    </h3>
                    <ul class="list">
                        <li
                            v-for="item in notFit"
                            :key="item"
                        >
                            {{ item }}
                        </li>
                    </ul>
                </v-col>
            </v-row>
        </SectionBlock>

        <SectionBlock
            id="checks"
            title="健檢看什麼"
            subtitle="Checks"
        >
            <ol class="checks">
                <li
                    v-for="(check, i) in checks"
                    :key="check.title"
                    v-reveal="i * 40"
                    class="soft-card check"
                >
                    <p class="eyebrow text-secondary mb-1">
                        {{ String(i + 1).padStart(2, '0') }}
                    </p>
                    <h3 class="text-subtitle-1 font-weight-bold mb-1">
                        {{ check.title }}
                    </h3>
                    <p class="text-body-2 text-lightgrey mb-0">
                        {{ check.desc }}
                    </p>
                </li>
            </ol>
        </SectionBlock>

        <SectionBlock
            id="deliverables"
            title="你會拿到什麼"
            subtitle="Deliverables"
        >
            <p class="text-body-1 text-lightgrey mb-6" :style="{ maxWidth: '720px' }">
                8–12 頁 PDF 報告，目錄如下：
            </p>
            <ol class="deliverables">
                <li
                    v-for="item in deliverables"
                    :key="item.title"
                >
                    <strong>{{ item.title }}</strong>：{{ item.desc }}
                </li>
            </ol>

            <!-- 範例報告：先在頁面上展示兩頁，不下載就看得到深度；完整 4 頁 PDF 另開分頁或下載 -->
            <div id="sample" class="sample soft-card mt-10">
                <p class="eyebrow text-secondary mb-2">
                    Sample Report
                </p>
                <h3 class="text-h6 font-weight-bold mb-2">
                    看一份範例報告
                </h3>
                <p class="sample-notice mb-5">
                    <v-icon
                        icon="mdi-alert-circle-outline"
                        size="20"
                        class="me-2"
                    />虛構範例：公司、人員與數字皆為示意，不是客戶成果。這是製造業詢價流程，只是其中一種流程的範例，實際健檢會依你的流程調整。
                </p>
                <div class="sample-pages mb-6">
                    <figure
                        v-for="page in samplePages"
                        :key="page.src"
                        class="sample-figure"
                    >
                        <a
                            :href="SAMPLE_REPORT_URL"
                            target="_blank"
                            rel="noopener"
                            class="sample-page"
                            :aria-label="`預覽完整範例報告（另開分頁）：${page.caption}`"
                        >
                            <img
                                :src="page.src"
                                :alt="page.alt"
                                loading="lazy"
                            >
                        </a>
                        <figcaption>
                            <strong>{{ page.caption }}</strong>
                            <span>{{ page.desc }}</span>
                        </figcaption>
                    </figure>
                </div>
                <div class="d-flex flex-wrap ga-3">
                    <v-btn
                        :href="SAMPLE_REPORT_URL"
                        target="_blank"
                        rel="noopener"
                        color="secondary"
                        variant="flat"
                        class="text-none"
                        prepend-icon="mdi-open-in-new"
                    >
                        預覽完整 4 頁範例
                    </v-btn>
                    <v-btn
                        :href="SAMPLE_REPORT_URL"
                        download="企業流程健檢報告-範例.pdf"
                        color="primary"
                        variant="outlined"
                        class="text-none"
                        prepend-icon="mdi-download"
                    >
                        下載 PDF
                    </v-btn>
                </div>
            </div>
        </SectionBlock>

        <SectionBlock
            id="process"
            title="進行方式"
            subtitle="Process"
        >
            <ol class="steps">
                <li
                    v-for="step in steps"
                    :key="step"
                >
                    {{ step }}
                </li>
            </ol>
            <p class="text-body-2 text-lightgrey mt-6 mb-0">
                你的投入：窗口約 3–4 小時（申請、訪談、說明會），操作者每人約 1 小時。
            </p>
        </SectionBlock>

        <SectionBlock
            id="pricing"
            title="價格與條件"
            subtitle="Pricing"
        >
            <ul class="list">
                <li
                    v-for="item in terms"
                    :key="item"
                >
                    {{ item }}
                </li>
            </ul>
        </SectionBlock>

        <SectionBlock
            id="faq"
            title="常見問題"
            subtitle="FAQ"
        >
            <div class="faq">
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
            <PageCta title="準備好了嗎？">
                <v-btn
                    :to="applyTo"
                    color="secondary"
                    variant="flat"
                    size="large"
                    class="text-none"
                >
                    申請健檢
                </v-btn>
                <v-btn
                    :to="localePath('/collaboration')"
                    color="primary"
                    variant="outlined"
                    size="large"
                    class="text-none"
                >
                    還不確定？先看合作方式
                </v-btn>
            </PageCta>
        </SectionBlock>
    </div>
</template>

<script setup lang="ts">
import SectionBlock from '~/views/layout/SectionBlock.vue';
import PageCta from '~/views/site/PageCta.vue';
import PageHero from '~/views/site/PageHero.vue';

const SAMPLE_REPORT_URL = '/downloads/health-check-sample-report.pdf';

const localePath = useLocalePath();
const applyTo = computed(() => localePath('/contact?type=health-check'));

const samplePages = [
    {
        src: '/images/health-check/sample-summary.jpg',
        alt: '範例報告：結論摘要頁',
        caption: '結論摘要',
        desc: '一句話結論、三個主要發現、建議順序，以及「不做的代價」。',
    }, {
        src: '/images/health-check/sample-ranking.jpg',
        alt: '範例報告：機會清單與排名頁',
        caption: '機會清單與排名',
        desc: '頻率、耗時、錯誤成本等評分，以及哪些機會不建議做。',
    },
];

const compareRows = [
    {
        label: '價格', free: '免費', paid: 'NT$38,000 固定價',
    },
    {
        label: '進行方式', free: '一次線上通話', paid: '適配確認、樣本與訪談、分析、說明會',
    },
    {
        label: '需要的資料', free: '講得出哪裡最煩就夠', paid: '流程樣本（可去識別化）＋最多 4 人訪談',
    },
    {
        label: '你拿到什麼', free: '口頭方向與建議', paid: '8–12 頁報告：流程圖、問題證據、機會排名、成本區間、90 天路線圖、規格摘要',
    },
    {
        label: '判斷依據', free: '依你的描述', paid: '依樣本統計與實際操作者的訪談',
    },
    {
        label: '適合', free: '問題還模糊，想先聽方向', paid: '要拿去內部決策，或找其他廠商比價',
    },
];

const keyFacts = [
    'NT$38,000 固定價',
    '7–10 個工作天',
    '8–12 頁報告＋60 分鐘說明會',
    '不綁後續合作',
];

const fit = [
    '約 20–200 人，ERP、Excel、LINE、Email 混用中的製造、批發或服務業。',
    '有一條每週重複、跨人或跨部門交接的流程（詢價報價、工單回報、簽核、派工、對帳……）。',
    '有一位能拍板或能把報告往上帶的窗口。',
    '想導入 AI，但不確定先做哪裡，怕買錯工具或做錯系統。',
];

const notFit = [
    '只想上 AI 工具課程，或要全公司 AI 策略簡報。',
    '沒有流程負責人，無法安排訪談或提供樣本。',
    '期待健檢同時完成開發、資安稽核或財務法遵審查。',
    '流程量極低，人工一年也花不了幾小時——這種情況初談我會直接勸退，不收費。',
];

const checks = [
    {
        title: '交接點', desc: '資料在誰與誰之間、用什麼形式傳遞，哪裡會遺失或延遲。',
    },
    {
        title: '重複輸入', desc: '同一筆資料被打幾次、抄幾次。',
    },
    {
        title: '靠記憶的判斷', desc: '哪些決定只存在資深同事腦中，新人接不了。',
    },
    {
        title: '等待與追蹤', desc: '誰在等誰、靠什麼催、卡住多久才有人知道。',
    },
    {
        title: '資料與權限', desc: '欄位是否一致、誰能看什麼、錯誤如何被發現。',
    },
];

const deliverables = [
    {
        title: '現況流程圖', desc: '誰在何時做什麼、資料從哪來、交給誰。',
    },
    {
        title: '問題證據', desc: '逐項對應訪談與樣本，不下無根據的診斷。',
    },
    {
        title: '機會清單與排名', desc: '頻率、耗時、錯誤成本、資料就緒度、風險、建置難度。',
    },
    {
        title: '分類建議', desc: '立即做小工具／AI 草擬＋人核准／規則自動化不用 AI／先修資料與權限／不建議做。',
    },
    {
        title: '效益估算', desc: '可節省工時區間與假設條件，不保證 ROI。',
    },
    {
        title: '成本區間', desc: '自建、現成工具、找我或找其他廠商的量級與維運成本。',
    },
    {
        title: '90 天路線圖', desc: '先做哪項、誰負責、怎麼驗收、何時停損。',
    },
    {
        title: '下一步規格摘要', desc: '足以向其他廠商詢價的範圍描述。',
    },
];

const steps = [
    '填申請表（約 1 分鐘）：公司規模、最痛的一條流程、目前工具。部門、時程與樣本清單，等確認適合後再補。',
    '20 分鐘適配確認：只判斷適不適合健檢，不在通話中免費診斷；不適合就直說。',
    '確認範圍與排程：簽保密約定、確認付款方式。',
    '你準備樣本、安排訪談：單據、試算表欄位、系統截圖皆可去識別化，不需要交出完整客戶資料。',
    '訪談（最多 4 人，每人 45–60 分鐘）與分析。',
    '交付報告＋60 分鐘說明會。後續建置另行報價，不綁約。',
];

const terms = [
    'NT$38,000 固定價，範圍如上；超出（更多部門、流程或訪談人數）另行報價。',
    '報告歸你所有，可內部使用或提供其他廠商報價。',
    '健檢不含開發、資安滲透測試、財務／稅務／法遵審查。',
    '資料只用於本次健檢；可簽保密約定，樣本可去識別化。',
];

const faq = [
    {
        q: '跟免費診斷差在哪？',
        a: '免費通話給你方向，健檢給你證據。只想知道先做什麼，免費的就夠；要內部拍板、編預算或比價，才需要這份報告。',
    },
    {
        q: '不找你做可以嗎？',
        a: '可以。報告就是設計成能獨立使用的，含找其他廠商報價所需的規格摘要。',
    },
    {
        q: '資料要給多少？',
        a: '給流程樣本就好：幾份典型單據、試算表欄位、系統截圖，可去識別化。不需要 ERP 帳號或完整資料庫。',
    },
    {
        q: '多久拿到報告？',
        a: '資料與訪談排定後 7–10 個工作天。',
    },
    {
        q: '需要到場嗎？',
        a: '訪談可線上進行；若需要到場，請在申請時說明，我們再確認安排。',
    },
    {
        q: '健檢後一定要做嗎？',
        a: '不用。報告可能建議不做、自己用現成工具做，或找別人做。',
    },
];
</script>

<style scoped>
.compare-wrap {
    overflow-x: auto;
}

.compare {
    width: 100%;
    min-width: 640px;
    border-collapse: separate;
    border-spacing: 0;
    overflow: hidden;
    text-align: left;
}

.compare th,
.compare td {
    padding: 14px 18px;
    border-bottom: 1px solid var(--hairline);
    font-size: 0.9375rem;
    line-height: 1.7;
    vertical-align: top;
}

.compare tbody tr:last-child th,
.compare tbody tr:last-child td {
    border-bottom: 0;
}

.compare thead th {
    font-weight: 700;
}

.compare tbody th {
    width: 14%;
    color: rgb(var(--v-theme-lightgrey));
    font-weight: 600;
    white-space: nowrap;
}

.compare td:nth-child(2) {
    width: 30%;
    color: rgb(var(--v-theme-lightgrey));
}

.compare .is-health {
    background: rgba(var(--v-theme-secondary), 0.07);
}

.compare thead .is-health {
    color: rgb(var(--v-theme-secondary));
}

.key-facts {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 24px;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 1rem;
    font-weight: 600;
}

.list {
    margin: 0;
    padding-left: 1.25em;
    line-height: 1.9;
}

.list li {
    margin-bottom: 6px;
}

.checks {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
    margin: 0;
    padding: 0;
    list-style: none;
}

@media (min-width: 600px) {
    .checks {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (min-width: 960px) {
    .checks {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}

.check {
    padding: 20px 22px;
}

.deliverables,
.steps {
    margin: 0;
    padding-left: 1.5em;
    line-height: 1.9;
}

.deliverables li,
.steps li {
    margin-bottom: 8px;
}

.sample {
    padding: 28px;
}

.sample-notice {
    display: flex;
    align-items: flex-start;
    padding: 12px 16px;
    border: 1px solid rgb(var(--v-theme-secondary));
    border-radius: 10px;
    background: rgba(var(--v-theme-secondary), 0.08);
    font-size: 0.9375rem;
    font-weight: 600;
    line-height: 1.7;
}

.sample-pages {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
}

@media (min-width: 760px) {
    .sample-pages {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.sample-figure {
    margin: 0;
}

.sample-figure figcaption {
    margin-top: 10px;
}

.sample-figure figcaption strong {
    display: block;
}

.sample-figure figcaption span {
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.9375rem;
}

.sample-page {
    display: block;
    overflow: hidden;
    border: 1px solid var(--hairline);
    border-radius: 8px;
    box-shadow: var(--shadow-card);
    transition: box-shadow 0.2s, border-color 0.2s;
}

.sample-page:hover {
    border-color: rgb(var(--v-theme-secondary));
    box-shadow: var(--shadow-card-hover);
}

.sample-page img {
    display: block;
    width: 100%;
    height: auto;
}
</style>
