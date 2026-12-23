<template>
    <div class="about">
        <!-- 自我介紹 + 照片 -->
        <v-row
            no-gutters
            class="align-start"
        >
            <v-col
                cols="12"
                md="8"
                class="pe-md-10"
            >
                <p class="lead text-primary mb-5">
                    {{ copy.about.lead }}
                </p>
                <p class="text-body-1 text-lightgrey mb-0">
                    {{ copy.about.background }}
                </p>
            </v-col>

            <v-col
                cols="12"
                md="4"
                class="mt-8 mt-md-0"
            >
                <v-img
                    :alt="copy.about.avatarAlt"
                    :src="AvatarImg"
                    aspect-ratio="1"
                    cover
                    :max-width="220"
                    class="avatar-photo ms-md-auto"
                />
            </v-col>
        </v-row>

        <!-- 技能 -->
        <section class="mt-10">
            <p class="eyebrow text-secondary rule-top pt-4 mb-4">
                {{ copy.about.skillsHeading }}
            </p>
            <div class="d-flex flex-wrap ga-2">
                <v-chip
                    v-for="skill in skills"
                    :key="skill"
                    variant="outlined"
                >
                    {{ skill }}
                </v-chip>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
import AvatarImg from '~/public/avatar.jpg';

const copy = useCopy();

const skills = [
    'JavaScript(ES6+)',
    'TypeScript',
    'Vue(3+)',
    'Angular(19+)',
    'React',
    'Node.js',
    'Claude',
];
</script>

<style scoped>
.lead {
    font-size: 1.375rem;
    font-weight: 500;
    line-height: 1.7;
}

@media (max-width: 599px) {
    .lead {
        font-size: 1.1875rem;
    }
}
</style>
