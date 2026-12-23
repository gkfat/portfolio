import type { Copy } from './types';

export const zhTW: Copy = {
    // 中文版改為獨立頁面導覽（見 header.links），不再使用首頁錨點
    nav: [],
    header: {
        allWorks: '案例',
        cta: '申請健檢',
        ctaTo: '/contact?type=health-check',
        notes: '筆記',
        menu: {
            tagline: '外部 PM＋工程師\n把複雜的需求變成能運作的系統',
            groups: [
                {
                    heading: '服務',
                    items: [
                        {
                            label: '企業流程健檢', to: '/health-check',
                        },
                        {
                            label: '網站建置', to: '/website',
                        },
                        {
                            label: '系統整合與維運', to: '/integration',
                        },
                    ],
                },
                {
                    heading: '內容',
                    items: [
                        {
                            label: '案例', to: '/works',
                        }, {
                            label: '筆記', to: '/notes',
                        },
                    ],
                },
                {
                    heading: '更多',
                    items: [
                        {
                            label: '首頁', to: '/',
                        },
                        {
                            label: '合作方式', to: '/collaboration',
                        },
                        {
                            label: '關於', to: '/about',
                        },
                        {
                            label: '聯絡', to: '/contact',
                        },
                    ],
                },
            ],
        },
        themeToLight: '切換為淺色主題',
        themeToDark: '切換為深色主題',
        languageLabel: '切換語言',
        logoAlt: 'Gk Wang Logo',
    },
    footer: {
        lead: '有想解決的流程問題？',
        cta: '申請健檢',
        ctaTo: '/contact?type=health-check',
        tagline: 'Gk Wang — 外部 PM＋工程師，把複雜的需求變成能運作的系統。',
        sitemapHeading: '網站',
        linksHeading: '聯絡',
        sitemap: [
            {
                label: '流程健檢', to: '/health-check',
            },
            {
                label: '網站建置', to: '/website',
            },
            {
                label: '系統整合與維運', to: '/integration',
            },
            {
                label: '合作方式', to: '/collaboration',
            },
            {
                label: '案例', to: '/works',
            },
            {
                label: '筆記', to: '/notes',
            },
            {
                label: '關於', to: '/about',
            },
            {
                label: '聯絡', to: '/contact',
            },
        ],
        rights: 'Gk All rights reserved.',
    },
    sections: {
        solutions: {
            title: '服務', subtitle: 'Services',
        },
        process: {
            title: '合作方式', subtitle: 'Process',
        },
        cases: {
            title: '案例', subtitle: 'Cases',
        },
        capabilities: {
            title: '能力', subtitle: 'Skills',
        },
        about: {
            title: '關於', subtitle: 'About',
        },
        contact: {
            title: '聯絡', subtitle: 'Contact',
        },
    },
    hero: {
        eyebrow: 'AI Solutions Engineer · 台灣',
        titleLead: '你的外部 PM',
        titleAccent: '+ 工程團隊。',
        paragraph: '我用 PM 的思維，把錯綜複雜的需求拆解、分析、排出優先順序；再用 RD 的思維，規劃適合的解決方案，並親自開發、導入與維護。一個窗口，從問題釐清到長期營運，做你值得信任的長期合作夥伴。',
        ctaPrimary: '看我怎麼合作',
        ctaSecondary: '洽談專案',
        availability: '歡迎長期合作：AI 導入、流程自動化與系統整合。',
    },
    heroFlow: {
        ariaLabel: '合作流程：錯綜複雜的需求，經 PM 思維拆解、RD 思維規劃，到開發導入與長期維護',
        caption: '一個窗口，從問題釐清到長期營運',
        steps: [
            {
                title: '錯綜複雜的需求',
                desc: '散在信件、會議、Excel 與不同部門的想法',
            },
            {
                title: '拆解與分析',
                lens: 'PM',
                desc: '釐清真正的問題、範圍、優先順序與里程碑',
            },
            {
                title: '規劃與交付',
                lens: 'RD',
                desc: '選擇適合的方案，開發、整合、部署並交接文件',
            },
            {
                title: '長期維護',
                desc: '上線後持續監控、維護與迭代',
            },
        ],
    },
    dualLens: {
        lenses: [
            {
                tag: 'PM 思維',
                title: '把需求講清楚',
                points: [
                    {
                        label: '拆解需求',
                        desc: '從散落的想法與現行流程，找出真正要解決的問題。',
                    },
                    {
                        label: '定義範圍',
                        desc: '決定先做什麼、不做什麼，以及怎麼驗收。',
                    },
                    {
                        label: '規劃里程碑',
                        desc: '排出優先順序、時程與風險，讓進度看得見。',
                    },
                ],
            }, {
                tag: 'RD 思維',
                title: '把方案做得穩',
                points: [
                    {
                        label: '選對技術',
                        desc: '不為了用 AI 而用 AI，優先選擇簡單、可維護的方案。',
                    },
                    {
                        label: '設計架構',
                        desc: '整合既有系統與資料，兼顧權限、稽核與錯誤處理。',
                    },
                    {
                        label: '親自交付',
                        desc: '開發、測試、部署，並附文件與知識移轉。',
                    },
                ],
            },
        ],
        note: 'PM 與 RD 是同一個人：需求在分析時就帶著技術可行性，方案在規劃時就帶著範圍與優先順序，中間不會有「傳話」的落差。',
    },
    problems: {
        caseLinkPrefix: '看案例：',
        orderflowTitle: 'Orderflow：AI 輔助詢價報價工作流程',
        items: [
            {
                title: '需求釐清與方案規劃',
                desc: '把散在各部門的想法拆解成範圍、優先順序與里程碑，講清楚做什麼、不做什麼、怎麼驗收。',
            },
            {
                title: '流程自動化',
                desc: '將重複、跨系統的人工流程轉換成可追蹤的自動化工作流。',
                withOrderflowCase: true,
            },
            {
                title: 'AI 導入與整合',
                desc: '讓 AI 負責整理與草擬，價格、核准等關鍵決定交由規則與人員確認；評估、監控與錯誤處理一併規劃。',
            },
            {
                title: '系統整合與長期維運',
                desc: '整合 API、資料庫、CRM、ERP、LINE、Email 等既有系統，交付文件並持續維護、迭代。',
            },
        ],
    },
    process: {
        intro: '依你手上的起點，選一條路：需求明確就走完整流程；只有想法就從最小的 Prototype 開始。',
        loopLabel: '↻ 反覆進行，直到可以擴大',
        tracks: [
            {
                key: 'defined',
                tag: 'A',
                title: '需求明確',
                desc: '已經知道要做什麼：依序走完整流程，每步都有交付物。',
                steps: [
                    {
                        title: '需求探索',
                        desc: '訪談需求、盤點現行流程',
                        lenses: ['PM'],
                        deliverables: [
                            '需求訪談整理',
                            '現行流程盤點',
                            '問題與目標定義',
                        ],
                    },
                    {
                        title: '方案設計',
                        desc: '範圍、方案與架構設計',
                        lenses: ['PM', 'RD'],
                        deliverables: [
                            '範圍與優先順序',
                            '方案與架構建議',
                            '里程碑與風險清單',
                        ],
                    },
                    {
                        title: '原型驗證',
                        desc: '快速驗證關鍵假設',
                        lenses: ['RD'],
                        deliverables: ['可操作的 Prototype', '驗證結果與取捨紀錄'],
                    },
                    {
                        title: '正式開發',
                        desc: '正式開發與系統整合',
                        lenses: ['RD'],
                        deliverables: ['可運作的系統', '測試與品質檢查'],
                    },
                    {
                        title: '部署上線',
                        desc: '部署、監控與驗收',
                        lenses: ['RD', 'PM'],
                        deliverables: ['上線環境與監控', '驗收項目清單'],
                    },
                    {
                        title: '交接維護',
                        desc: '文件、教育訓練與維護',
                        lenses: ['PM', 'RD'],
                        deliverables: [
                            '操作與維護文件',
                            '教育訓練',
                            '後續維護與迭代方式',
                        ],
                    },
                ],
            }, {
                key: 'idea',
                tag: 'B',
                title: '只有想法',
                desc: '想先試試看：從最小的 Prototype 開始，邊用邊加，長成完整產品。',
                steps: [
                    {
                        title: '釐清想法',
                        desc: '把想法變成要驗證的假設',
                        lenses: ['PM'],
                        deliverables: ['假設與驗證目標', '最小可行範圍'],
                    },
                    {
                        title: '最小可行 Prototype',
                        desc: '只做最關鍵的一小塊，先能用',
                        lenses: ['RD'],
                        deliverables: ['可操作的 Prototype'],
                    },
                    {
                        title: '試用與回饋',
                        desc: '實際使用，決定下一步要加什麼',
                        lenses: ['PM', 'RD'],
                        deliverables: ['回饋紀錄', '功能優先順序'],
                        loop: true,
                    },
                    {
                        title: '迭代新功能',
                        desc: '一次加一小塊，持續上線驗證',
                        lenses: ['RD'],
                        deliverables: ['每一輪可用的新版本', '變更紀錄'],
                        loop: true,
                    },
                    {
                        title: '擴大為完整產品',
                        desc: '補齊權限、稽核、監控與整合',
                        lenses: ['PM', 'RD'],
                        deliverables: ['正式環境與監控', '驗收項目清單'],
                    },
                    {
                        title: '交接與長期維運',
                        desc: '文件、教育訓練與持續迭代',
                        lenses: ['PM', 'RD'],
                        deliverables: [
                            '操作與維護文件',
                            '教育訓練',
                            '持續維護與迭代',
                        ],
                    },
                ],
            },
        ],
        trustTitle: '為什麼可以長期合作',
        trust: [
            {
                label: '交付一定有文件與交接',
                desc: '架構、操作與維護方式都留下紀錄，不會只有我看得懂。',
            },
            {
                label: '決策與取捨有紀錄',
                desc: '案例頁會寫下考慮過的替代方案與取捨，你可以看到我怎麼判斷。',
            },
            {
                label: '誠實標示限制',
                desc: '沒有量測的成效就寫「尚未量測」，模擬資料就標示為模擬。',
            },
            {
                label: '上線後仍然在',
                desc: '長期合作的專案持續擴充與維護，問題可以直接找同一個人。',
            },
        ],
        startTitle: '怎麼開始',
        startSteps: [
            '來信說明你遇到的問題或想法，以及目前的做法',
            '一起釐清目標與範圍，決定走 A 或 B',
            '確認時程後開始',
        ],
    },
    cases: {
        problem: '問題',
        role: '我負責',
        outcome: '成果與驗證狀態',
        detailButton: '查看案例詳情',
        allButton: '查看全部案例',
        workTypes: {
            work: '合作案例', poc: 'POC', side_project: '個人專案',
        },
    },
    capabilities: {
        experimentTag: '實驗中',
        groups: [
            {
                title: 'AI 工程',
                items: [
                    'AI 輔助開發（SDD 規格驅動開發）',
                    'LLM API 整合（Structured Outputs）',
                    'LLM 評估（評估資料集與自動評分）',
                ],
                experiments: ['RAG / Embedding', 'Function Calling'],
            },
            {
                title: '後端與系統整合',
                items: [
                    'RESTful API',
                    '身分驗證 / RBAC',
                    '第三方登入（Google / LINE / OTP）',
                    'Firebase / Firestore',
                    'PostgreSQL（Drizzle、交易與併發控制）',
                ],
            },
            {
                title: '前端與產品',
                items: [
                    'Vue / Nuxt / TypeScript',
                    '管理後台',
                    'SaaS 架構（Monorepo）',
                    'LINE LIFF',
                ],
            },
            {
                title: '部署與維運',
                items: ['雲端部署', '自動化部署設定'],
            },
        ],
    },
    about: {
        lead: '我是 Gk Wang。我把 PM 的需求拆解與 RD 的方案規劃放在同一個人身上，陪企業從問題釐清走到上線，也走過上線之後。',
        background: '我從設計、行銷、文案到軟體開發，橫跨產品打造的多個角色，能理解需求、規劃流程、設計系統，也能和不同角色順暢溝通。我重視可追蹤、可交接的做法，希望成為你長期信任的合作夥伴，而不只是一次性的外包。',
        avatarAlt: 'Gk Wang 個人照片',
        skillsHeading: '近期較常使用的技能',
    },
    contact: {
        heading: '有想解決的問題嗎？',
        lead: '無論是 AI 應用、流程自動化或系統整合，不論需求已經明確，或只有一個想像，歡迎先來聊聊，讓我們把想法變成可運作的解決方案。',
        primaryButton: '洽談專案',
        needsHeading: '適合洽談的需求',
        needs: [
            '需求盤點與方案規劃',
            'Prototype / PoC 驗證',
            'AI 輔助流程 / Workflow 開發',
            '既有系統整合',
            '長期合作與維運',
        ],
        inquiryHeading: '來信時可以先告訴我',
        inquiryFields: [
            '公司／產業',
            '目前遇到的問題',
            '使用中的系統',
            '希望改善的流程',
            '預計時程',
        ],
        replyNote: '通常在 24 小時內回覆',
        mailSubject: '專案洽詢',
    },
    ui: {
        imagesHeading: '圖片列表',
        desktopAlt: '{alt} 桌面版畫面',
        mobileAlt: '{alt} 手機版畫面',
        noteValue: '價值',
        gallery: {
            defaultTitle: '專案',
            screenshot: '{title} 截圖',
            screenshotN: '{title} 截圖 {index}',
            zoom: '放大檢視：{alt}',
            previewLabel: '{title} 截圖預覽',
            close: '關閉預覽',
            prev: '上一張',
            next: '下一張',
        },
    },
    works: {
        eyebrow: 'Cases',
        title: '案例',
        lead: '我協助企業解決的實際問題：從流程自動化、系統整合到客製軟體。合作專案與個人專案分開標示，模擬情境會註明。',
        filters: {
            work: '合作專案', poc: 'POC', side_project: '個人專案',
        },
        websiteAria: '網站',
        detail: {
            back: '案例',
            projectType: 'Project Type',
            period: 'Period',
            year: 'Year',
            industry: 'Industry',
            role: 'My Role',
            builtWith: 'Built with',
            website: 'Website',
            github: 'GitHub',
            related: '相關案例',
        },
    },
};
