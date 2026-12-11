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
            title: '線上購票',
            actors: '乘客 → 售票機介面 → BFF 後端 → 硬體裝置',
            steps: [
                {
                    title: '選行程',
                    desc: '選擇行程類型與起訖站',
                },
                {
                    title: '填乘客',
                    desc: '選擇票種並輸入乘客資料',
                },
                {
                    title: '選班次',
                    desc: '選擇日期與班次',
                },
                {
                    title: '付款',
                    desc: '確認明細後，以現金或刷卡付款',
                },
                {
                    title: '出票',
                    desc: '逐張出票，異常時進入處理流程',
                },
            ],
        },
        {
            no: '流程二',
            title: '取票',
            actors: '乘客 → 售票機介面 → BFF 後端 → 硬體裝置',
            steps: [
                {
                    title: '輸入',
                    desc: '輸入取票所需資料',
                },
                {
                    title: '確認',
                    desc: '確認取票明細',
                },
                {
                    title: '出票',
                    desc: '必要時付款，之後出票',
                },
            ],
        },
        {
            no: '流程三',
            title: '離線購票',
            actors: '售票機介面 → 地端 OSS API → 硬體裝置',
            steps: [
                {
                    title: '偵測',
                    desc: 'BFF 無法連線時，判定為斷線',
                },
                {
                    title: '切換',
                    desc: '下一筆交易開始時，改走地端服務',
                },
                {
                    title: '購票',
                    desc: '完成單程購票、付款與出票',
                },
                {
                    title: '恢復',
                    desc: '連線恢復後補傳資料，回到線上',
                },
            ],
        },
        {
            no: '流程四',
            title: '語音購票',
            actors: '乘客 → 售票機介面 → BFF 後端',
            steps: [
                {
                    title: '喚醒',
                    desc: '以喚醒詞開始語音操作',
                },
                {
                    title: '說話',
                    desc: '在各頁面以語音說出選擇',
                },
                {
                    title: '分析',
                    desc: '後端分析語意，帶入對應欄位',
                },
                {
                    title: '確認',
                    desc: '觸控與語音並存，乘客確認後繼續流程',
                },
            ],
        },
    ] as Flow[],
};

const en: typeof zh = {
    flows: [
        {
            no: 'Flow 1',
            title: 'Online ticket purchase',
            actors: 'Passenger → ticket machine UI → BFF backend → hardware',
            steps: [
                {
                    title: 'Trip',
                    desc: 'Choose the trip type and origin/destination',
                },
                {
                    title: 'Passengers',
                    desc: 'Choose ticket types and enter passenger details',
                },
                {
                    title: 'Departure',
                    desc: 'Choose the date and departure',
                },
                {
                    title: 'Pay',
                    desc: 'Confirm the details, then pay by cash or card',
                },
                {
                    title: 'Print',
                    desc: 'Tickets are printed one by one, and errors go into a handling flow',
                },
            ],
        },
        {
            no: 'Flow 2',
            title: 'Ticket collection',
            actors: 'Passenger → ticket machine UI → BFF backend → hardware',
            steps: [
                {
                    title: 'Enter',
                    desc: 'Enter the details needed to collect tickets',
                },
                {
                    title: 'Confirm',
                    desc: 'Confirm the ticket details',
                },
                {
                    title: 'Print',
                    desc: 'Pay if needed, then print',
                },
            ],
        },
        {
            no: 'Flow 3',
            title: 'Offline purchase',
            actors: 'Ticket machine UI → on-prem OSS API → hardware',
            steps: [
                {
                    title: 'Detect',
                    desc: 'When the BFF cannot be reached, the machine is judged offline',
                },
                {
                    title: 'Switch',
                    desc: 'From the next transaction, requests go to the on-prem service',
                },
                {
                    title: 'Purchase',
                    desc: 'Complete one-way purchase, payment and printing',
                },
                {
                    title: 'Recover',
                    desc: 'When the connection returns, data is uploaded and the machine goes back online',
                },
            ],
        },
        {
            no: 'Flow 4',
            title: 'Voice purchase',
            actors: 'Passenger → ticket machine UI → BFF backend',
            steps: [
                {
                    title: 'Wake',
                    desc: 'Start voice control with a wake word',
                },
                {
                    title: 'Speak',
                    desc: 'Say a choice aloud on any page',
                },
                {
                    title: 'Analyze',
                    desc: 'The backend interprets the speech and fills in the matching fields',
                },
                {
                    title: 'Confirm',
                    desc: 'Touch and voice work together, and the passenger confirms before continuing',
                },
            ],
        },
    ],
};

const t = computed(() => (locale.value === 'en' ? en : zh));
</script>
