import type {
    Note, NoteBodyNode, TocLink,
} from '~/types';

export type NoteGroup = 'freelance' | 'frontend' | 'backend' | 'architecture' | 'project' | 'other';

// 文章 category 很零碎（12 種），列表篩選與相關文章以這 5 組為準；沒列到的 category 歸「其他」
export const NOTE_GROUPS: ReadonlyArray<{
    key: NoteGroup; label: string;
}> = [
    {
        key: 'freelance', label: '接案與心法',
    },
    {
        key: 'frontend', label: '前端',
    },
    {
        key: 'backend', label: '後端與維運',
    },
    {
        key: 'architecture', label: '系統設計',
    },
    {
        key: 'project', label: '專案實作',
    },
    {
        key: 'other', label: '其他',
    },
];

const CATEGORY_GROUP = new Map<string, NoteGroup>([
    ['接案心得', 'freelance'],
    ['心法', 'freelance'],
    ['AI 思維', 'freelance'],
    ['JavaScript', 'frontend'],
    ['TypeScript', 'frontend'],
    ['Framework', 'frontend'],
    ['Web', 'frontend'],
    ['Node.js', 'backend'],
    ['Linux', 'backend'],
    ['Git', 'backend'],
    ['DevOps', 'backend'],
    ['System Design', 'architecture'],
    ['Project', 'project'],
]);

// 列表分兩層：實作筆記（流程、產品判斷、接案、專案）在前；學習筆記（早期技術學習紀錄）收進存檔
export type NoteLayer = 'practice' | 'learning';

const PRACTICE_GROUPS: ReadonlyArray<NoteGroup> = [
    'freelance',
    'architecture',
    'project',
];

export const NOTE_LAYERS: ReadonlyArray<{
    key: NoteLayer; label: string;
}> = [
    {
        key: 'practice', label: '實作筆記',
    }, {
        key: 'learning', label: '學習存檔',
    },
];

export const noteLayerOf = (category: string): NoteLayer => (PRACTICE_GROUPS.includes(noteGroupOf(category)) ? 'practice' : 'learning');

export const noteGroupOf = (category: string): NoteGroup => CATEGORY_GROUP.get(category) ?? 'other';

// 同組別的其他文章（輸入需已依日期新到舊排序）
export const pickRelatedNotes = (
    current: Note, all: Note[], limit = 3,
): Note[] => {
    const group = noteGroupOf(current.category);

    return all
        .filter(note => note.slug !== current.slug && noteGroupOf(note.category) === group)
        .slice(0, limit);
};

const CHARS_PER_MINUTE = 400; // 中文技術文章的粗估閱讀速度

const textLength = (node: NoteBodyNode): number => {
    if (node.type === 'text') return node.value?.length ?? 0;

    return (node.children ?? []).reduce((sum, child) => sum + textLength(child), 0);
};

export const readingMinutes = (children: NoteBodyNode[]): number => {
    const total = children.reduce((sum, child) => sum + textLength(child), 0);

    return Math.max(1, Math.ceil(total / CHARS_PER_MINUTE));
};

// 目錄至少要有這麼多個標題才值得顯示
export const MIN_TOC_LINKS = 3;

export const countTocLinks = (links: TocLink[]): number => links.reduce(
    (sum, link) => sum + 1 + countTocLinks(link.children ?? []),
    0,
);
