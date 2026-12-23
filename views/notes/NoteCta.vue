<template>
    <aside class="note-cta soft-card mt-14 pa-6" aria-labelledby="note-cta-heading">
        <h2 id="note-cta-heading" class="text-h6 font-weight-bold mb-2">
            {{ variant.heading }}
        </h2>
        <p class="text-body-2 text-lightgrey mb-5">
            {{ variant.lead }}
        </p>
        <div class="d-flex flex-wrap ga-3">
            <v-btn
                v-for="(action, index) in actions"
                :key="action.label"
                class="text-none"
                :color="index === 0 ? 'secondary' : 'primary'"
                :variant="index === 0 ? 'flat' : 'outlined'"
                :href="action.href"
                :to="action.to"
            >
                {{ action.label }}
            </v-btn>
        </div>
    </aside>
</template>

<script setup lang="ts">
import { contactInfo } from '~/config/config';

const props = defineProps<{ group: NoteGroup }>();

const copy = useCopy();
const localePath = useLocalePath();
const { locale } = useI18n();

// 接案、專案、架構類文章的讀者多半在評估合作；技術類文章先導向案例建立信任
const CONSULTING_GROUPS: ReadonlyArray<NoteGroup> = [
    'freelance',
    'project',
    'architecture',
];
const isConsulting = computed(() => CONSULTING_GROUPS.includes(props.group));

const variant = computed(() => (isConsulting.value
    ? {
        heading: '正在評估要不要找外部團隊？',
        lead: '把需求丟給我，我會先回覆可行性與建議的切入點，通常在 24 小時內。',
    }
    : {
        heading: '這類問題，我也在客戶專案裡處理',
        lead: '看看類似的技術怎麼落在真實的合作案例，再決定要不要聊聊。',
    }));

type Action = {
    label: string; href?: string; to?: string;
};

const isZh = computed(() => locale.value === 'zh-TW');

// 中文版導向健檢申請；英文版沒有健檢頁，維持直接來信
const contactAction = computed<Action>(() => (isZh.value
    ? {
        label: '申請企業流程健檢', to: localePath('/contact?type=health-check'),
    }
    : {
        label: '聊聊你的專案',
        href: `mailto:${contactInfo.email}?subject=${encodeURIComponent(copy.value.contact.mailSubject)}`,
    }));

const worksAction = computed<Action>(() => ({
    label: '看案例', to: localePath('/works'),
}));

const actions = computed<Action[]>(() => (isConsulting.value
    ? [contactAction.value, worksAction.value]
    : [worksAction.value, contactAction.value]));
</script>
