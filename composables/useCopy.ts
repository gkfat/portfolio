import { en } from '~/i18n/copy/en';
import type { Copy } from '~/i18n/copy/types';
import { zhTW } from '~/i18n/copy/zh-TW';

type CopyLocale = 'zh-TW' | 'en';

const copies: Record<CopyLocale, Copy> = {
    'zh-TW': zhTW,
    en,
};

const isCopyLocale = (locale: string): locale is CopyLocale => locale in copies;

// 依目前語系回傳頁面文案；未知語系退回預設語系
export function useCopy() {
    const { locale } = useI18n();

    return computed<Copy>(() => (isCopyLocale(locale.value) ? copies[locale.value] : zhTW));
}
