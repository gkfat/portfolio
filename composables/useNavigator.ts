import type { NavigationItem } from '~/types/index';

export function useNavigator() {
    const drawer = useState('nav-drawer', () => false);
    const route = useRoute();
    const router = useRouter();

    const copy = useCopy();
    const localePath = useLocalePath();

    // 導航項目配置（錨點固定，名稱依語系）
    const navigation = computed<NavigationItem[]>(() => copy.value.nav.map(item => ({
        name: item.label,
        anchor: item.anchor,
    })));

    // 切換 mobile menu
    const toggleMobileMenu = (which?: boolean) => {
        if (typeof which === 'boolean') {
            drawer.value = which;
        } else {
            drawer.value = !drawer.value;
        }
    };

    // 滾動到指定錨點
    const scrollToAnchor = (anchor: string) => {
        const target = document.querySelector(anchor);

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }
    };

    // 導航點擊處理 - 支援跨頁面導航
    const onNavClick = async (anchor: string) => {
        // 立即關閉 mobile drawer
        drawer.value = false;
        
        const homePath = localePath('/');

        // 根路徑是所有路徑的前綴，須完整比對（忽略尾隨斜線）
        const withoutSlash = (path: string) => path.replace(/\/$/, '');

        if (withoutSlash(route.path) !== withoutSlash(homePath)) {
            // 跳轉到首頁
            await router.push(homePath);
            // 等待 DOM 更新
            await nextTick();
        }
            
        // 使用 setTimeout 確保頁面完全載入後再滾動
        setTimeout(() => {
            scrollToAnchor(anchor);
        }, 150);
    };

    return {
        // 狀態
        drawer: readonly(drawer),
        navigation,
        
        // 方法
        toggleMobileMenu,
        scrollToAnchor,
        onNavClick,
    };
};