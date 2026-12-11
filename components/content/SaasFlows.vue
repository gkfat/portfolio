<template>
    <FlowCards :flows="t.flows" />
</template>

<script lang="ts" setup>
import FlowCards, { type Flow } from '~/components/ui/FlowCards.vue';

const { locale } = useI18n();

const zh = {
    flows: [
        {
            no: '流程一',
            title: '會員開通與登入',
            actors: 'LINE 會員卡 → API Server，由 LINE 提供身分驗證',
            steps: [
                {
                    title: '開啟',
                    desc: '在 LINE 內開啟會員卡',
                },
                {
                    title: '登入',
                    desc: '以 LINE 身分驗證，不需另外註冊帳號密碼',
                },
                {
                    title: '開通',
                    desc: '自動建立會員資料與會員卡',
                },
                {
                    title: '使用',
                    desc: '查看等級、點數與優惠券',
                },
            ],
        },
        {
            no: '流程二',
            title: '優惠券',
            actors: '管理後台 → LINE 會員卡 → 店家掃碼',
            steps: [
                {
                    title: '建立',
                    desc: '管理員建立優惠券',
                },
                {
                    title: '發放',
                    desc: '發放給指定會員',
                },
                {
                    title: '領用',
                    desc: '會員在會員卡查看自己的優惠券',
                },
                {
                    title: '核銷',
                    desc: '結帳時出示 QR Code，店家掃碼核銷',
                },
            ],
        },
        {
            no: '流程三',
            title: '線上預約',
            actors: '管理後台 → LINE 會員卡',
            steps: [
                {
                    title: '設定',
                    desc: '管理員設定服務項目、提供者與時段',
                },
                {
                    title: '預約',
                    desc: '會員選擇服務與時段進行預約',
                },
                {
                    title: '確認',
                    desc: '依審核模式自動確認，或交由管理員審核',
                },
                {
                    title: '取消',
                    desc: '會員可自行取消預約',
                },
            ],
        },
        {
            no: '流程四',
            title: '點數與等級',
            actors: '管理後台 → LINE 會員卡，並由系統排程定期評估',
            steps: [
                {
                    title: '設定',
                    desc: '設定點數折抵比例與等級門檻',
                },
                {
                    title: '發放',
                    desc: '管理員發放或調整會員點數',
                },
                {
                    title: '累積',
                    desc: '會員在會員卡查詢點數紀錄',
                },
                {
                    title: '升等',
                    desc: '系統依期間評估，自動計算會員等級',
                },
            ],
        },
    ] as Flow[],
};

const en: typeof zh = {
    flows: [
        {
            no: 'Flow 1',
            title: 'Member activation and sign-in',
            actors: 'LINE member card → API server, with identity verification by LINE',
            steps: [
                {
                    title: 'Open',
                    desc: 'Open the member card inside LINE',
                },
                {
                    title: 'Sign in',
                    desc: 'Verify identity with LINE, with no separate account or password',
                },
                {
                    title: 'Activate',
                    desc: 'Member profile and card are created automatically',
                },
                {
                    title: 'Use',
                    desc: 'View tier, points and coupons',
                },
            ],
        },
        {
            no: 'Flow 2',
            title: 'Coupons',
            actors: 'Admin console → LINE member card → store scan',
            steps: [
                {
                    title: 'Create',
                    desc: 'Admins create a coupon',
                },
                {
                    title: 'Issue',
                    desc: 'Issue it to selected members',
                },
                {
                    title: 'Claim',
                    desc: 'Members see their coupons on the member card',
                },
                {
                    title: 'Redeem',
                    desc: 'Show the QR code at checkout and the store scans it to redeem',
                },
            ],
        },
        {
            no: 'Flow 3',
            title: 'Online booking',
            actors: 'Admin console → LINE member card',
            steps: [
                {
                    title: 'Configure',
                    desc: 'Admins set services, providers and time slots',
                },
                {
                    title: 'Book',
                    desc: 'Members choose a service and slot to book',
                },
                {
                    title: 'Confirm',
                    desc: 'Confirmed automatically or sent to an admin, depending on the review mode',
                },
                {
                    title: 'Cancel',
                    desc: 'Members can cancel their own bookings',
                },
            ],
        },
        {
            no: 'Flow 4',
            title: 'Points and tiers',
            actors: 'Admin console → LINE member card, evaluated periodically by a scheduler',
            steps: [
                {
                    title: 'Configure',
                    desc: 'Set the points redemption ratio and tier thresholds',
                },
                {
                    title: 'Issue',
                    desc: 'Admins issue or adjust member points',
                },
                {
                    title: 'Accrue',
                    desc: 'Members check their points history on the member card',
                },
                {
                    title: 'Upgrade',
                    desc: 'The system evaluates each period and calculates member tiers automatically',
                },
            ],
        },
    ],
};

const t = computed(() => (locale.value === 'en' ? en : zh));
</script>
