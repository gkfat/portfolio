<template>
    <v-footer class="app-footer">
        <v-container :max-width="1200" class="px-6 px-md-16 pt-12 pb-10">
            <div class="text-center mb-14">
                <p class="footer-lead">
                    {{ copy.footer.lead }}
                </p>
                <v-btn
                    color="secondary"
                    variant="flat"
                    size="x-large"
                    class="text-none footer-cta"
                    v-bind="ctaProps"
                >
                    {{ copy.footer.cta }}
                </v-btn>
            </div>

            <v-row no-gutters class="rule-top pt-10 gr-8">
                <v-col
                    cols="12"
                    md="5"
                >
                    <p class="footer-name">
                        Gk Wang
                    </p>
                    <p class="text-body-2 text-lightgrey mb-0">
                        {{ copy.footer.tagline }}
                    </p>
                </v-col>

                <v-col
                    cols="6"
                    md="3"
                >
                    <p class="footer-heading">
                        {{ copy.footer.sitemapHeading }}
                    </p>
                    <ul class="footer-list">
                        <li
                            v-for="item in copy.footer.sitemap"
                            :key="item.label"
                        >
                            <NuxtLink :to="localePath(item.to)">
                                {{ item.label }}
                            </NuxtLink>
                        </li>
                    </ul>
                </v-col>

                <v-col
                    cols="6"
                    md="4"
                >
                    <p class="footer-heading">
                        {{ copy.footer.linksHeading }}
                    </p>
                    <ul class="footer-list">
                        <li
                            v-for="social in socialLinks"
                            :key="social.name"
                        >
                            <a
                                :href="social.url"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {{ social.name }}
                            </a>
                        </li>
                        <li>
                            <a :href="`mailto:${contactInfo.email}`">
                                {{ contactInfo.email }}
                            </a>
                        </li>
                    </ul>
                </v-col>
            </v-row>

            <p class="text-body-2 text-lightgrey text-center mt-12 mb-0">
                {{ currentYear }} {{ copy.footer.rights }}
            </p>
        </v-container>
    </v-footer>
</template>

<script setup lang="ts">
import { contactInfo } from '~/config/config';

const { socialLinks } = contactInfo;

const currentYear = computed(() => createDate().year());

const copy = useCopy();
const localePath = useLocalePath();

const ctaProps = computed(() => (copy.value.footer.ctaTo
    ? { to: localePath(copy.value.footer.ctaTo) }
    : { href: `mailto:${contactInfo.email}` }));
</script>

<style scoped>
.app-footer {
    display: block;
    margin-top: 96px;
    border-top: 1px solid var(--hairline);
    background: rgb(var(--v-theme-dark)) !important;
    color: rgb(var(--v-theme-primary));
}

.footer-lead {
    margin: 0 0 20px;
    font-size: clamp(1.25rem, 2.4vw, 1.75rem);
    font-weight: 700;
}

.footer-cta {
    min-width: 200px;
    box-shadow: 0 8px 20px rgba(47, 95, 134, 0.28) !important;
}

.footer-name {
    margin: 0 0 4px;
    font-size: 1.25rem;
    font-weight: 700;
}

.footer-heading {
    margin: 0 0 10px;
    color: rgb(var(--v-theme-lightgrey));
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.1em;
}

.footer-list {
    margin: 0;
    padding: 0;
    list-style: none;
}

.footer-list li {
    padding: 3px 0;
}

.footer-list a {
    color: inherit;
    text-decoration: none;
}

.footer-list a:hover {
    color: rgb(var(--v-theme-secondary));
    text-decoration: underline;
}
</style>
