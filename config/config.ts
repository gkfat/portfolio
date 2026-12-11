// 網站基本資訊
export const siteConfig = {
    siteName: 'Gk Wang',
    domain: 'https://portfolio-cbf.pages.dev',
    // 預設 OG 圖依語系（zh-TW 為中文版，其餘為英文版）
    defaultImage: '/og-image.png',
    defaultImageZh: '/og-image-zh.png',
} as const;

// 聯絡資訊
export const contactInfo = {
    email: 'gkgkdesign@gmail.com',
  
    // 社群媒體
    socialLinks: {
        github: {
            icon: 'mdi-github',
            name: 'GitHub',
            url: 'https://github.com/gkfat',
        },
        linkedin: {
            icon: 'mdi-linkedin',
            name: 'LinkedIn',
            url: 'https://www.linkedin.com/in/gkgkwang',
        },
    },
} as const;
