<template>
    <div>
        <h3 class="display-title mb-6" :style="{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }">
            {{ copy.contact.heading }}
        </h3>
        <p class="text-h6 font-weight-regular text-lightgrey mb-8" :style="{ maxWidth: '640px', lineHeight: 1.7 }">
            {{ copy.contact.lead }}
        </p>

        <!-- 適合洽談的需求 -->
        <v-row class="mb-8">
            <v-col
                cols="12"
                sm="6"
            >
                <p class="eyebrow text-secondary rule-top pt-4 mb-2">
                    {{ copy.contact.needsHeading }}
                </p>
                <ul class="list">
                    <li
                        v-for="item in copy.contact.needs"
                        :key="item"
                    >
                        {{ item }}
                    </li>
                </ul>
            </v-col>
            <v-col
                cols="12"
                sm="6"
            >
                <p class="eyebrow text-secondary rule-top pt-4 mb-2">
                    {{ copy.contact.inquiryHeading }}
                </p>
                <ul class="list">
                    <li
                        v-for="item in copy.contact.inquiryFields"
                        :key="item"
                    >
                        {{ item }}
                    </li>
                </ul>
            </v-col>
        </v-row>

        <div class="d-flex flex-wrap align-center ga-3 mb-6">
            <v-btn
                variant="outlined"
                size="x-large"
                class="text-none"
                color="secondary"
                :href="mailtoHref"
            >
                {{ copy.contact.primaryButton }}
            </v-btn>
            <v-btn
                v-for="link in socialLinks"
                :key="link.name"
                variant="outlined"
                size="x-large"
                class="text-none"
                target="_blank"
                :prepend-icon="link.icon"
                :href="link.url"
            >
                {{ link.name }}
            </v-btn>
        </div>
        <p class="text-body-2 text-lightgrey">
            <v-icon
                icon="mdi-circle"
                color="success"
                size="10"
                class="me-2"
            />{{ copy.contact.replyNote }}
        </p>
    </div>
</template>

<script setup lang="ts">
import { contactInfo } from '~/config/config';

const socialLinks = Object.values(contactInfo.socialLinks);

const copy = useCopy();
const { locale } = useI18n();

// mailto 預先帶入詢問欄位，降低來信門檻
const mailtoHref = computed(() => {
    const {
        mailSubject, inquiryFields, 
    } = copy.value.contact;
    const separator = locale.value === 'en' ? ':' : '：';
    const body = inquiryFields.map(field => `${field}${separator}\n`).join('\n');

    return `mailto:${contactInfo.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`;
});
</script>

<style scoped>
.list {
    margin: 0;
    padding-left: 1.25em;
    color: rgb(var(--v-theme-primary));
    line-height: 1.9;
}
</style>
