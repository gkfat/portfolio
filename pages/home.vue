<template>
    <div>
        <!-- Hero -->
        <SectionBlock :id="'hero'">
            <HeroView />
        </SectionBlock>

        <!-- What I Solve -->
        <SectionBlock
            :id="'solutions'"
            :title="copy.sections.solutions.title"
            :subtitle="copy.sections.solutions.subtitle"
        >
            <ProblemsView />
        </SectionBlock>

        <!-- How I Work + Engineering Principles -->
        <SectionBlock
            :id="'process'"
            :title="copy.sections.process.title"
            :subtitle="copy.sections.process.subtitle"
        >
            <HowIWorkView />
        </SectionBlock>

        <!-- Featured Case Studies -->
        <SectionBlock
            :id="'cases'"
            :title="copy.sections.cases.title"
            :subtitle="copy.sections.cases.subtitle"
        >
            <CaseStudiesView />
        </SectionBlock>

        <!-- Capabilities -->
        <SectionBlock
            :id="'capabilities'"
            :title="copy.sections.capabilities.title"
            :subtitle="copy.sections.capabilities.subtitle"
        >
            <CapabilitiesView />
        </SectionBlock>

        <!-- About -->
        <SectionBlock
            :id="'about'"
            :title="copy.sections.about.title"
            :subtitle="copy.sections.about.subtitle"
        >
            <AboutView />
        </SectionBlock>

        <!-- Contact -->
        <SectionBlock
            :id="'contact'"
            :title="copy.sections.contact.title"
            :subtitle="copy.sections.contact.subtitle"
        >
            <ContactView />
        </SectionBlock>
    </div>
</template>

<script setup lang="ts">
import ContactView from '~/views/home/ContactView.vue';
import ProblemsView from '~/views/home/ProblemsView.vue';
import CaseStudiesView from '~/views/home/CaseStudiesView.vue';
import HowIWorkView from '~/views/home/HowIWorkView.vue';
import CapabilitiesView from '~/views/home/CapabilitiesView.vue';
import HeroView from '~/views/home/HeroView.vue';
import SectionBlock from '~/views/layout/SectionBlock.vue';
import AboutView from '~/views/home/AboutView.vue';

const copy = useCopy();

// SEO 設定
useSeo({ key: 'home' });
</script>
