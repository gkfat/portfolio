// 頁面文案以型別化的 TS 模組管理（見 i18n/copy/），這裡只放 vue-i18n 的全域設定
export default defineI18nConfig(() => ({
    legacy: false,
    fallbackLocale: 'zh-TW',
}));
