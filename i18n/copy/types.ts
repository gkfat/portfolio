// 各語系頁面文案的共同型別：任一語系少寫欄位，型別檢查就會報錯
export type Lens = 'PM' | 'RD';

export type ProcessStep = {
    title: string;
    desc: string;
    lenses: Lens[];
    deliverables: string[];
    // 連續標記 loop 的步驟會被圈成「反覆進行」的迴圈框
    loop?: boolean;
};

export type ProcessTrack = {
    key: string;
    tag: string;
    title: string;
    desc: string;
    steps: ProcessStep[];
};

export type Copy = {
    // 站內導覽（錨點相同，名稱依語系）
    nav: { label: string; anchor: string }[];
    header: {
        allWorks: string; // 導向 /works 的連結
        cta: string; // 導覽列唯一的實心主要按鈕，捲到聯絡區
        notes?: string; // 導向 /notes 的連結；未提供的語系（沒有文章）不顯示
        // 提供時改為「Logo＋漢堡」精簡 header，點開為全螢幕分組選單
        menu?: {
            tagline: string;
            groups: { heading: string; items: { label: string; to: string }[] }[];
        };
        ctaTo?: string; // 主要按鈕的站內連結；未提供時捲到 #contact
        themeToLight: string;
        themeToDark: string;
        languageLabel: string;
        logoAlt: string;
    };
    footer: {
        lead: string;
        cta: string;
        ctaTo?: string; // 未提供時為 mailto
        tagline: string;
        sitemapHeading: string;
        linksHeading: string;
        sitemap: { label: string; to: string }[];
        rights: string;
    };
    sections: {
        solutions: { title: string; subtitle: string };
        process: { title: string; subtitle: string };
        cases: { title: string; subtitle: string };
        capabilities: { title: string; subtitle: string };
        about: { title: string; subtitle: string };
        contact: { title: string; subtitle: string };
    };
    hero: {
        eyebrow: string;
        titleLead: string;
        titleAccent: string;
        paragraph: string;
        ctaPrimary: string;
        ctaSecondary: string;
        availability: string;
    };
    heroFlow: {
        ariaLabel: string;
        caption: string;
        steps: { title: string; desc: string; lens?: Lens }[];
    };
    dualLens: {
        lenses: { tag: string; title: string; points: { label: string; desc: string }[] }[];
        note: string;
    };
    problems: {
        caseLinkPrefix: string;
        items: { title: string; desc: string; withOrderflowCase?: boolean }[];
        orderflowTitle: string;
    };
    process: {
        intro: string;
        tracks: ProcessTrack[];
        loopLabel: string;
        trustTitle: string;
        trust: { label: string; desc: string }[];
        startTitle: string;
        startSteps: string[];
    };
    cases: {
        problem: string;
        role: string;
        outcome: string;
        detailButton: string;
        allButton: string;
        workTypes: { work: string; poc: string; side_project: string };
    };
    capabilities: {
        experimentTag: string;
        groups: { title: string; items: string[]; experiments?: string[] }[];
    };
    about: {
        lead: string;
        background: string;
        avatarAlt: string;
        skillsHeading: string;
    };
    contact: {
        heading: string;
        lead: string;
        primaryButton: string;
        needsHeading: string;
        needs: string[];
        inquiryHeading: string;
        inquiryFields: string[];
        replyNote: string;
        mailSubject: string;
    };
    // 共用 UI 元件文案；含 {alt} / {title} / {index} 佔位符者由元件以 replace 套入
    ui: {
        imagesHeading: string;
        desktopAlt: string;
        mobileAlt: string;
        noteValue: string;
        gallery: {
            defaultTitle: string;
            screenshot: string;
            screenshotN: string;
            zoom: string;
            previewLabel: string;
            close: string;
            prev: string;
            next: string;
        };
    };
    works: {
        eyebrow: string;
        title: string;
        lead: string;
        filters: { work: string; poc: string; side_project: string };
        websiteAria: string; // 「{title} 網站」
        detail: {
            back: string;
            projectType: string;
            period: string;
            year: string;
            industry: string;
            role: string;
            builtWith: string;
            website: string;
            github: string;
            related: string;
        };
    };
};
