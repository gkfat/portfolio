<template>
    <v-row no-gutters class="pt-md-6 align-center">
        <v-col
            cols="12"
            lg="7"
            class="pe-lg-10"
        >
            <p class="eyebrow text-secondary mb-6">
                {{ copy.hero.eyebrow }}
            </p>
            <h1 class="display-title mb-8">
                {{ copy.hero.titleLead }}
                <span class="text-secondary d-inline-block">{{ copy.hero.titleAccent }}</span>
            </h1>
            <p class="text-h6 font-weight-regular text-lightgrey mb-10" :style="{ maxWidth: '640px', lineHeight: 1.8 }">
                {{ copy.hero.paragraph }}
            </p>
            <div class="d-flex flex-wrap ga-3 mb-8">
                <v-btn
                    color="secondary"
                    size="x-large"
                    variant="flat"
                    class="text-none"
                    @click="onNavClick('#process')"
                >
                    {{ copy.hero.ctaPrimary }}
                </v-btn>
                <v-btn
                    color="primary"
                    size="x-large"
                    variant="outlined"
                    class="text-none"
                    @click="onNavClick('#contact')"
                >
                    {{ copy.hero.ctaSecondary }}
                </v-btn>
            </div>
            <p class="text-body-2 text-lightgrey">
                <v-icon
                    icon="mdi-circle"
                    color="success"
                    size="10"
                    class="me-2"
                />{{ copy.hero.availability }}
            </p>
        </v-col>

        <v-col
            cols="12"
            lg="5"
            class="mt-12 mt-lg-0"
        >
            <HeroFlow />
        </v-col>
    </v-row>

    <div class="mt-16">
        <DualLens />
    </div>
</template>
<script lang="ts" setup>
import HeroFlow from '~/views/home/HeroFlow.vue';
import DualLens from '~/views/home/DualLens.vue';

const { onNavClick } = useNavigator();
const copy = useCopy();
</script>
