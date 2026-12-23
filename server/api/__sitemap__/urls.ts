import { serverQueryContent } from '#content/server';

// 作品詳細頁為動態路由，sitemap 無法自動發現，由 Content 取得 slug 補上
// 只列繁中版並交給 sitemap 的 i18n 轉換展開各語系網址（兩語系 slug 相同且一一對應）
export default defineSitemapEventHandler(async (event) => {
    const works = await serverQueryContent<{ slug?: string }>(event, '/works')
        .where({ _locale: 'zh-TW' })
        .only(['slug'])
        .find();

    // 文章只有中文版，不做語系展開
    const notes = await serverQueryContent<{ slug?: string; date?: string }>(event, '/notes')
        .where({ _locale: 'zh-TW' })
        .only(['slug', 'date'])
        .find();

    return [
        ...works
            .filter(work => Boolean(work.slug))
            .map(work => ({
                loc: `/works/${work.slug}`,
                _i18nTransform: true,
            })), ...notes
            .filter(note => Boolean(note.slug))
            .map(note => ({
                loc: `/notes/${note.slug}`,
                lastmod: note.date,
            })),
    ];
});
