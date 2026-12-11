import { useTheme } from 'vuetify';

type ThemeMode = 'light' | 'dark';

// 切換淺色／深色，並以 cookie 記住選擇（plugins/vuetify.ts 在 SSR 讀取同一個 cookie）
export function useThemeMode() {
    const theme = useTheme();
    const cookie = useCookie<ThemeMode>('theme', { sameSite: 'lax' });

    const isDark = computed(() => theme.global.name.value === 'dark');

    const toggleTheme = () => {
        const next: ThemeMode = isDark.value ? 'light' : 'dark';

        theme.global.name.value = next;
        cookie.value = next;
    };

    return {
        isDark,
        toggleTheme,
    };
}
