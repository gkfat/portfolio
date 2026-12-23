<template>
    <div>
        <PageHero
            eyebrow="Website"
            title="網站建置"
            lead="企業官網、活動網站到客製化網站，從需求釐清、設計規劃到開發上線，由同一個人負責。網站完成後附使用說明與交接文件，之後可以自己維護，也可以請我持續協助。"
        >
            <v-btn
                :to="localePath('/contact?type=project')"
                color="secondary"
                variant="flat"
                size="x-large"
                class="text-none mt-8"
            >
                聊聊你的網站
            </v-btn>
        </PageHero>

        <SectionBlock
            id="services"
            title="服務項目"
            subtitle="Services"
        >
            <div class="cards">
                <section
                    v-for="item in services"
                    :key="item.title"
                    v-reveal="0"
                    class="soft-card card"
                >
                    <h3 class="card-title">
                        {{ item.title }}
                    </h3>
                    <p class="card-en">
                        {{ item.en }}
                    </p>
                    <p class="text-body-2 mb-3">
                        {{ item.desc }}
                    </p>
                    <p class="text-body-2 text-lightgrey mb-0">
                        {{ item.example }}
                    </p>
                </section>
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
                    :key="step.title"
                    class="soft-card step"
                >
                    <strong>{{ step.title }}</strong>
                    <span>{{ step.desc }}</span>
                </li>
            </ol>
        </SectionBlock>

        <SectionBlock
            id="skills"
            title="專業能力"
            subtitle="Skills"
        >
            <div class="cards">
                <section
                    v-for="group in skills"
                    :key="group.title"
                    class="soft-card card"
                >
                    <h3 class="card-title">
                        {{ group.title }}
                    </h3>
                    <dl class="skill-rows">
                        <template
                            v-for="row in group.rows"
                            :key="row.label"
                        >
                            <dt>{{ row.label }}</dt>
                            <dd>{{ row.value }}</dd>
                        </template>
                    </dl>
                </section>
            </div>
        </SectionBlock>

        <SectionBlock
            id="cases"
            title="合作案例"
            subtitle="Cases"
        >
            <CaseList :slugs="CASE_SLUGS" />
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
        </SectionBlock>

        <SectionBlock id="apply">
            <PageCta
                title="有網站要做？"
                lead="簡單說明你的行業、目標與時程，我會回覆可行性與建議的做法。通常 24 小時內回覆。"
            >
                <v-btn
                    :to="localePath('/contact?type=project')"
                    color="secondary"
                    variant="flat"
                    size="large"
                    class="text-none"
                >
                    聊聊你的網站
                </v-btn>
                <v-btn
                    :to="localePath('/collaboration')"
                    color="primary"
                    variant="outlined"
                    size="large"
                    class="text-none"
                >
                    看合作方式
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
    '2022-thlk',
    '2021-tsmc',
    '2024-circlewe-life',
    '2021-ikea',
    '2021-cpf-edm',
    '2019-atrustek-web',
] as const;

const services = [
    {
        title: '企業官方網站',
        en: 'Company Website',
        desc: '為企業建立專業、符合品牌形象的官方網站，內容架構、版面與搜尋能見度一併規劃。',
        example: '合作經驗：貿易公司形象網站、企業基金會藝文活動網站。',
    },
    {
        title: '活動與行銷網站',
        en: 'Campaign Website',
        desc: '配合活動檔期的網站與頁面：版面切版、電子報模板，重視載入速度與各種裝置上的呈現。',
        example: '合作經驗：零售品牌活動網頁、非營利組織電子報。',
    },
    {
        title: '客製化網站／系統',
        en: 'Custom Website & System',
        desc: '需要會員、管理後台、預約或串接外部服務的網站，連同資料與權限一起設計。',
        example: '合作經驗：心理健康活動與課程網站、金融科技網站。',
    },
];

const steps = [
    {
        title: '需求釐清', desc: '目標、受眾、內容與預算，先講清楚範圍與驗收方式。',
    },
    {
        title: '設計與規劃', desc: '資訊架構、版面與關鍵功能的取捨。',
    },
    {
        title: '開發與測試', desc: '響應式切版、功能開發，在各裝置上確認呈現。',
    },
    {
        title: '上線與交接', desc: '部署上線，附使用說明與交接文件。',
    },
    {
        title: '後續維護', desc: '可自行維護，也可請我持續協助更新與擴充。',
    },
];

const skills = [
    {
        title: '核心',
        rows: [
            {
                label: '程式語言', value: 'HTML、CSS、JavaScript、TypeScript',
            },
            {
                label: '響應式', value: 'RWD、跨瀏覽器相容',
            },
            {
                label: '網路', value: 'HTTP、RESTful API',
            },
        ],
    },
    {
        title: '框架與介面',
        rows: [
            {
                label: '框架', value: 'Vue 3、Nuxt、Angular、React',
            },
            {
                label: 'UI', value: 'Vuetify、SCSS',
            },
            {
                label: '資料', value: 'Firebase、PostgreSQL',
            },
        ],
    },
    {
        title: '上線與維運',
        rows: [
            {
                label: '部署', value: 'Cloudflare Pages、雲端部署',
            },
            {
                label: '搜尋', value: 'SEO meta、OG、Sitemap',
            },
            {
                label: '版本控制', value: 'Git、自動化部署',
            },
        ],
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
}

.card {
    padding: 24px 26px;
}

.card-title {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 700;
}

.card-en {
    margin: 2px 0 12px;
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.9375rem;
}

.steps {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
    margin: 0;
    padding: 0;
    list-style: none;
}

@media (min-width: 600px) {
    .steps {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (min-width: 960px) {
    .steps {
        grid-template-columns: repeat(5, minmax(0, 1fr));
    }
}

.step {
    padding: 18px 20px;
}

.step strong {
    display: block;
    margin-bottom: 4px;
}

.step span {
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.9375rem;
}

.skill-rows {
    margin: 12px 0 0;
}

.skill-rows dt {
    margin-top: 12px;
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.8125rem;
}

.skill-rows dd {
    margin: 2px 0 0;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--hairline);
    font-size: 0.9375rem;
}

.skill-rows dd:last-child {
    border-bottom: 0;
}
</style>
