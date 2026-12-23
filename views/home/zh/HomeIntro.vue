<template>
    <v-row no-gutters class="pt-md-6 align-center">
        <v-col
            cols="12"
            md="7"
            class="pe-md-10"
        >
            <p class="eyebrow text-secondary mb-6">
                GK WANG · 台灣
            </p>
            <h1 class="display-title mb-8" :style="{ fontSize: 'clamp(2rem, 4.4vw, 3.5rem)' }">
                把複雜的需求，<span class="text-secondary d-inline-block">變成能運作的系統。</span>
            </h1>
            <p class="text-h6 font-weight-regular text-lightgrey mb-10" :style="{ maxWidth: '640px', lineHeight: 1.8 }">
                我是 Gk Wang，一位外部 PM＋工程師。從設計、行銷、文案走到軟體開發，我橫跨產品打造的多個角色：先陪你把問題講清楚、排好優先順序，再親自規劃、開發、導入與維護。需求在分析時就帶著技術可行性，方案在規劃時就帶著範圍與取捨，中間沒有傳話落差。
            </p>
            <div class="d-flex flex-wrap ga-3 mb-8">
                <v-btn
                    color="secondary"
                    size="x-large"
                    variant="flat"
                    class="text-none"
                    @click="scrollToAnchor('#cases')"
                >
                    看我做過什麼
                </v-btn>
                <v-btn
                    color="primary"
                    size="x-large"
                    variant="outlined"
                    class="text-none"
                    :to="localePath('/contact')"
                >
                    聊聊你的問題
                </v-btn>
            </div>
            <p class="text-body-2 text-lightgrey">
                做過製造現場、長照派車、企業簽核與 AI 詢價報價等跨部門系統
            </p>
        </v-col>

        <v-col
            cols="12"
            md="5"
            class="mt-12 mt-md-0"
        >
            <v-img
                alt="Gk Wang 個人照片"
                :src="AvatarImg"
                aspect-ratio="1"
                cover
                :max-width="320"
                class="avatar-photo mx-auto ms-md-auto"
            />
        </v-col>
    </v-row>
</template>

<script setup lang="ts">
import AvatarImg from '~/public/avatar.jpg';

const { scrollToAnchor } = useNavigator();
const localePath = useLocalePath();
</script>
