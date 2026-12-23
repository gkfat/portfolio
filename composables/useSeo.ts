/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    contactInfo, siteConfig, 
} from '~/config/config';
import { seoI18n } from '~/seo/i18n';
import { pageSeoMap } from '~/seo/pages';

type SeoLocale = keyof typeof seoI18n;
// 中文版有獨立頁面（健檢、合作方式…），英文版沒有對應字典，取用時可能為 undefined
type SeoKey = keyof typeof seoI18n['zh-TW'];
type SeoEntry = { title: string; description: string; keywords?: string };

interface SeoOptions {
  key?: SeoKey;
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  type?: 'website' | 'article'; // og:type；文章頁用 article
  publishedTime?: string; // article:published_time（YYYY-MM-DD）
  contentData?: any; // 從 markdown 或其他來源取得的內容資料
}

export function useSeo(options: SeoOptions = {}) {
    const route = useRoute();
    const { locale: currentLocale } = useI18n();
    const locale = computed<SeoLocale>(() => (currentLocale.value in seoI18n ? currentLocale.value as SeoLocale : 'zh-TW'));

    // 語系前綴（/en）不參與頁面對應
    const barePath = route.path.replace(/^\/en(?=\/|$)/, '') || '/';

    // 獲取 SEO key，支援動態路由
    const getSeoKey = (): SeoKey => {
        if (options.key) return options.key;
        
        // 靜態頁面路由對應
        const staticKey = pageSeoMap[barePath as keyof typeof pageSeoMap];
        if (staticKey) return staticKey;
        
        // 動態路由處理
        if (barePath.startsWith('/works/') && barePath !== '/works') {
            return 'work'; // 單一作品頁面
        }
        
        // 默認回 home
        return 'home';
    };

    const seoKey = getSeoKey();
    const dict = (seoI18n[locale.value] as Partial<Record<SeoKey, SeoEntry>>)[seoKey];

    // 支援模板字串替換的函數
    const replacePlaceholders = (template: string, data: any): string => {
        if (!data) return template;
        
        return template.replace(/\{(\w+)\}/g, (match, key) => {
            if (key === 'tech' && Array.isArray(data.tech)) {
                return data.tech.join(', ');
            }
            return data[key] || match;
        });
    };

    // 從內容資料或自訂選項中取得 SEO 資訊
    const getSeoData = () => {
        const contentData = options.contentData;
        
        // 如果有內容資料且包含 SEO 設定，優先使用
        if (contentData?.seo) {
            return {
                title: contentData.seo.title || contentData.title,
                description: contentData.seo.description || contentData.description,
                keywords: contentData.seo.keywords || (Array.isArray(contentData.tech) ? contentData.tech.join(', ') : ''),
                image: contentData.image || contentData.images?.[0],
            };
        }

        // 使用字典模板並替換佔位符
        if (dict) {
            return {
                title: replacePlaceholders(dict.title, contentData),
                description: replacePlaceholders(dict.description, contentData),
                keywords: replacePlaceholders(dict.keywords || '', contentData),
                image: contentData?.images?.[0],
            };
        }

        return null;
    };

    const seoData = getSeoData();
    
    // 最終的 SEO 內容
    const title = options.title ?? seoData?.title ?? siteConfig.siteName;
    const description = options.description ?? seoData?.description ?? '';
    const keywords = options.keywords ?? seoData?.keywords ?? '';
    const localeImage = locale.value === 'zh-TW' ? siteConfig.defaultImageZh : siteConfig.defaultImage;
    const image = options.image ?? seoData?.image ?? localeImage;
    
    // 確保圖片 URL 是完整的
    const fullImageUrl = image?.startsWith('http') ? image : `${siteConfig.domain}${image}`;

    useHead({
        title,
        meta: [
            // 基本 SEO
            {
                name: 'description', content: description, 
            },
            // 沒有關鍵字就不輸出空的 meta
            ...(keywords ? [
                {
                    name: 'keywords', content: keywords,
                },
            ] : []),
            
            // Open Graph
            {
                property: 'og:title', content: title, 
            },
            {
                property: 'og:description', content: description, 
            },
            {
                property: 'og:image', content: fullImageUrl, 
            },
            {
                property: 'og:url', content: `${siteConfig.domain}${route.path}`, 
            },
            {
                property: 'og:type', content: options.type ?? 'website',
            },
            ...(options.publishedTime ? [
                {
                    property: 'article:published_time', content: options.publishedTime,
                },
            ] : []),
            {
                property: 'og:site_name', content: siteConfig.siteName, 
            },
            
            // Twitter Card
            {
                name: 'twitter:card', content: 'summary_large_image', 
            },
            {
                name: 'twitter:title', content: title, 
            },
            {
                name: 'twitter:description', content: description, 
            },
            {
                name: 'twitter:image', content: fullImageUrl, 
            },
            
            // 額外 meta
            {
                name: 'author', content: siteConfig.siteName, 
            },
            {
                name: 'robots', content: 'index, follow', 
            },
        ],
        link: [
            {
                rel: 'canonical', href: `${siteConfig.domain}${route.path}`, 
            },
        ],
    });

    // 結構化資料：首頁為 ProfessionalService，案例頁為 CreativeWork（皆帶 inLanguage）
    const inLanguage = locale.value === 'zh-TW' ? 'zh-TW' : 'en-US';
    if (seoKey === 'home') {
        useSchemaOrg([
            {
                '@type': 'ProfessionalService',
                '@id': `${siteConfig.domain}/#service`,
                name: siteConfig.siteName,
                description,
                url: `${siteConfig.domain}${route.path}`,
                image: fullImageUrl,
                inLanguage,
                areaServed: 'Worldwide',
                address: {
                    '@type': 'PostalAddress', addressCountry: 'TW', 
                },
                email: contactInfo.email,
                sameAs: Object.values(contactInfo.socialLinks).map((link) => link.url),
            },
        ]);
    }
    if (seoKey === 'work' && options.contentData) {
        const work = options.contentData;
        useSchemaOrg([
            {
                '@type': 'CreativeWork',
                name: work.title,
                description: work.description,
                url: `${siteConfig.domain}${route.path}`,
                image: fullImageUrl,
                inLanguage,
                dateCreated: work.year ? String(work.year) : undefined,
                keywords: Array.isArray(work.tech) ? work.tech.join(', ') : undefined,
                author: {
                    '@type': 'Person', name: siteConfig.siteName, 
                },
            },
        ]);
    }

    // 返回最終的 SEO 資料，方便調試
    return {
        title,
        description,
        keywords,
        image: fullImageUrl,
        seoKey,
        locale: locale.value,
    };
}
