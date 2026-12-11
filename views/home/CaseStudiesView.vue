<template>
    <div class="cases">
        <article
            v-for="work in caseStudies"
            :key="work.slug"
            v-reveal="0"
            class="case soft-card"
        >
            <v-row no-gutters class="align-center">
                <v-col
                    cols="12"
                    md="5"
                    class="pe-md-10 mb-8 mb-md-0"
                >
                    <p class="eyebrow text-secondary mb-3">
                        {{ workTypeLabel(work.type) }}<template v-if="work.industry">
                            · {{ work.industry }}
                        </template>
                    </p>
                    <h3 class="case-title">
                        {{ splitTitle(work.title).main }}
                    </h3>
                    <p
                        v-if="splitTitle(work.title).sub"
                        class="case-subtitle"
                    >
                        {{ splitTitle(work.title).sub }}
                    </p>
                    <dl class="case-facts">
                        <dt>{{ copy.cases.problem }}</dt>
                        <dd>{{ work.featured.problem }}</dd>
                        <template v-if="work.roles?.length">
                            <dt>{{ copy.cases.role }}</dt>
                            <dd>{{ work.roles.join(' · ') }}</dd>
                        </template>
                        <dt>{{ copy.cases.outcome }}</dt>
                        <dd>{{ work.featured.outcome }}</dd>
                    </dl>
                    <div class="d-flex flex-wrap ga-2 mb-7">
                        <v-chip
                            v-for="capability in work.featured.capabilities.slice(0, 3)"
                            :key="capability"
                            size="small"
                            variant="tonal"
                            color="secondary"
                            label
                        >
                            {{ capability }}
                        </v-chip>
                    </div>
                    <v-btn
                        :to="localePath(`/works/${work.slug}`)"
                        variant="outlined"
                        color="primary"
                        class="text-none"
                        append-icon="mdi-arrow-right"
                    >
                        {{ copy.cases.detailButton }}
                    </v-btn>
                </v-col>

                <v-col
                    cols="12"
                    md="7"
                >
                    <DeviceMockup
                        :desktop-src="work.featured.mockup.desktop"
                        :mobile-src="work.featured.mockup.mobile"
                        :alt="work.title"
                    />
                </v-col>
            </v-row>
        </article>

        <div class="text-center pt-4">
            <v-btn
                :to="localePath('/works')"
                color="primary"
                size="large"
                variant="outlined"
                class="text-none"
                append-icon="mdi-arrow-right"
            >
                {{ copy.cases.allButton }}
            </v-btn>
        </div>
    </div>
</template>

<script lang="ts" setup>
import DeviceMockup from '~/components/ui/DeviceMockup.vue';
import type {
    FeaturedCase, Work, WorkType,
} from '~/types';

type FeaturedWork = Work & { featured: FeaturedCase };

const copy = useCopy();
const localePath = useLocalePath();

const workTypeLabel = (type?: WorkType): string | undefined => (type ? copy.value.cases.workTypes[type] : undefined);

// 「主標：副標」（英文為「Main: sub」）拆成主標與灰色副標；沒有冒號就只有主標
const splitTitle = (title: string): { main: string; sub?: string } => {
    const match = /^(.+?)(?:：|:\s)(.+)$/.exec(title);

    return match ? {
        main: match[1], sub: match[2],
    } : { main: title };
};

const isFeaturedWork = (work: Work): work is FeaturedWork => Boolean(work.featured);

// 首頁案例由各作品 front matter 的 featured 欄位決定，依 featured.order 排序
const { locale } = useI18n();

const { data: caseStudies } = await useAsyncData(`featured-case-studies-${locale.value}`, async () => {
    const works = await queryContent<Work>('/works')
        .where({
            _locale: locale.value, featured: { $exists: true },
        })
        .find();

    return works
        .filter(isFeaturedWork)
        .sort((a, b) => a.featured.order - b.featured.order);
});
</script>

<style scoped>
.cases {
    display: grid;
    gap: 32px;
}

.case {
    padding: 28px;
}

@media (min-width: 960px) {
    .case {
        padding: 40px;
    }
}

.case-title {
    margin: 0;
    font-size: clamp(1.5rem, 2.6vw, 2rem);
    font-weight: 700;
    line-height: 1.3;
}

.case-subtitle {
    margin: 4px 0 0;
    color: rgb(var(--v-theme-lightgrey));
    font-size: 1.0625rem;
    font-weight: 500;
}

.case-facts {
    margin: 18px 0 20px;
}

.case-facts dt {
    color: rgb(var(--v-theme-secondary));
    font-size: 0.8125rem;
    font-weight: 700;
    letter-spacing: 0.06em;
}

.case-facts dd {
    margin: 2px 0 12px;
    font-size: 0.9375rem;
    line-height: 1.7;
}
</style>
