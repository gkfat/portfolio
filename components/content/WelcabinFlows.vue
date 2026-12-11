<template>
    <FlowCards
        :flows="t.flows"
        :intro="t.intro"
    />
</template>

<script lang="ts" setup>
import FlowCards, { type Flow } from '~/components/ui/FlowCards.vue';

const { locale } = useI18n();

const zh = {
    intro: '同一個前端專案支援長照與復康兩條產品線，並可由多個營運單位共用。以下是各系統的四條核心流程。',
    flows: [
        {
            no: '流程一',
            title: '長照叫車訂單',
            actors: '乘客 LIFF → 管理後台 → 司機 LIFF，並串接外部車資估價系統',
            steps: [
                {
                    title: '建單',
                    desc: '多管道進件，建單時自動套用受理規則',
                },
                {
                    title: '估價',
                    desc: '串接外部系統取得車資，確認訂單',
                },
                {
                    title: '派車',
                    desc: '調度員指派司機，也可改派或退單',
                },
                {
                    title: '接送',
                    desc: '司機於 LIFF 查看任務，全程狀態即時更新',
                },
                {
                    title: '結案',
                    desc: '從收款、司機分帳到補助申請，帳務完整結案',
                },
            ],
        },
        {
            no: '流程二',
            title: 'AI 排班',
            actors: '管理後台',
            steps: [
                {
                    title: '匯入',
                    desc: '匯入訂單，或快速生成測試資料',
                },
                {
                    title: '設定',
                    desc: '依需求設定車種與預約優先級',
                },
                {
                    title: '排班',
                    desc: '自動排出各車路線',
                },
                {
                    title: '檢視',
                    desc: '以地圖與時間軸檢視結果，找出未服務的訂單',
                },
                {
                    title: '下載',
                    desc: '下載班表供現場使用',
                },
            ],
        },
        {
            no: '流程三',
            title: '復康訂車',
            actors: '客服後台、乘客 Web、乘客 LIFF',
            steps: [
                {
                    title: '查詢',
                    desc: '查詢乘客與歷史訂單',
                },
                {
                    title: '選時段',
                    desc: '依即時容量選擇乘車時段',
                },
                {
                    title: '劃位',
                    desc: '暫時保留名額，避免重複預約',
                },
                {
                    title: '確認',
                    desc: '填寫乘車資訊並送出訂單',
                },
                {
                    title: '派車',
                    desc: '排入班表，帶出車輛與駕駛',
                },
            ],
        },
        {
            no: '流程四',
            title: '乘客簽到與家屬追蹤',
            actors: '乘客掃碼頁 → 家屬追蹤頁',
            steps: [
                {
                    title: '掃碼',
                    desc: '乘客掃描 QR Code，免註冊即可進入',
                },
                {
                    title: '驗證',
                    desc: '輸入簡易資料確認身分',
                },
                {
                    title: '同意',
                    desc: '確認行程並完成知情同意',
                },
                {
                    title: '完成',
                    desc: '完成簽到',
                },
                {
                    title: '追蹤',
                    desc: '家屬取得連結，隨時查看行程進度',
                },
            ],
        },
    ] as Flow[],
};

const en: typeof zh = {
    intro: 'One frontend project supports both the long-term-care and rehabilitation product lines and can be shared by several operating units. These are the four core flows of each system.',
    flows: [
        {
            no: 'Flow 1',
            title: 'Long-term-care ride orders',
            actors: 'Passenger LIFF → admin console → driver LIFF, linked to an external fare-estimate system',
            steps: [
                {
                    title: 'Create',
                    desc: 'Orders arrive from several channels and intake rules apply automatically when created',
                },
                {
                    title: 'Estimate',
                    desc: 'Fetch the fare from an external system and confirm the order',
                },
                {
                    title: 'Dispatch',
                    desc: 'Dispatchers assign a driver, and can reassign or cancel',
                },
                {
                    title: 'Ride',
                    desc: 'Drivers see the task in LIFF, with live status all the way',
                },
                {
                    title: 'Close',
                    desc: 'From payment and driver settlement to subsidy claims, the books close completely',
                },
            ],
        },
        {
            no: 'Flow 2',
            title: 'AI scheduling',
            actors: 'Admin console',
            steps: [
                {
                    title: 'Import',
                    desc: 'Import orders, or generate test data quickly',
                },
                {
                    title: 'Configure',
                    desc: 'Set vehicle types and booking priority as needed',
                },
                {
                    title: 'Schedule',
                    desc: 'Routes for each vehicle are planned automatically',
                },
                {
                    title: 'Review',
                    desc: 'Review results on a map and timeline to find unserved orders',
                },
                {
                    title: 'Download',
                    desc: 'Download the schedule for field use',
                },
            ],
        },
        {
            no: 'Flow 3',
            title: 'Rehabilitation-ride booking',
            actors: 'Service desk console, passenger web, passenger LIFF',
            steps: [
                {
                    title: 'Look up',
                    desc: 'Look up the passenger and past orders',
                },
                {
                    title: 'Pick a slot',
                    desc: 'Choose a ride slot based on live capacity',
                },
                {
                    title: 'Hold a seat',
                    desc: 'Temporarily hold the seat to avoid double booking',
                },
                {
                    title: 'Confirm',
                    desc: 'Fill in ride details and submit the order',
                },
                {
                    title: 'Dispatch',
                    desc: 'Place it in the schedule with the vehicle and driver filled in',
                },
            ],
        },
        {
            no: 'Flow 4',
            title: 'Passenger check-in and family tracking',
            actors: 'Passenger scan page → family tracking page',
            steps: [
                {
                    title: 'Scan',
                    desc: 'Passengers scan a QR code and get in without registering',
                },
                {
                    title: 'Verify',
                    desc: 'Enter basic details to confirm identity',
                },
                {
                    title: 'Consent',
                    desc: 'Confirm the trip and give informed consent',
                },
                {
                    title: 'Done',
                    desc: 'Check-in is complete',
                },
                {
                    title: 'Track',
                    desc: 'Family receive a link and can follow the trip at any time',
                },
            ],
        },
    ],
};

const t = computed(() => (locale.value === 'en' ? en : zh));
</script>
