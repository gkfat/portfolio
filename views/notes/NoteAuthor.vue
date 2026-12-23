<template>
    <aside class="note-author soft-card mt-10 pa-5 d-flex ga-4 align-center" aria-label="作者">
        <v-avatar size="56" class="flex-none">
            <v-img src="/icon-512.png" :alt="siteConfig.siteName" />
        </v-avatar>
        <div>
            <p class="font-weight-bold mb-0">
                {{ siteConfig.siteName }}
            </p>
            <p class="text-body-2 text-lightgrey mb-0">
                {{ copy.footer.tagline }}
            </p>
            <p class="text-body-2 text-lightgrey mb-2">
                這裡記錄做需求拆解、系統開發與接案時想通的事。
            </p>
            <div class="d-flex flex-wrap ga-4 text-body-2">
                <NuxtLink :to="localePath('/')" class="author-link">
                    關於我
                </NuxtLink>
                <a
                    v-for="social in socialLinks"
                    :key="social.name"
                    :href="social.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="author-link"
                >{{ social.name }}</a>
            </div>
        </div>
    </aside>
</template>

<script setup lang="ts">
import {
    contactInfo, siteConfig,
} from '~/config/config';

const socialLinks = Object.values(contactInfo.socialLinks);

const copy = useCopy();
const localePath = useLocalePath();
</script>

<style scoped>
.author-link {
    color: rgb(var(--v-theme-secondary));
    text-decoration: none;
}

.author-link:hover {
    text-decoration: underline;
}
</style>
