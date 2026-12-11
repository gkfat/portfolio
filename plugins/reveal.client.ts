// v-reveal：元素進入視窗時淡入上移。
// 首屏內的元素不處理（避免 hydration 後閃一下）；偏好減少動態時完全不處理。
export default defineNuxtPlugin((nuxtApp) => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = reduceMotion || !('IntersectionObserver' in window)
        ? null
        : new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.remove('reveal-pending');
                observer?.unobserve(entry.target);
            });
        }, { rootMargin: '0px 0px -8% 0px' });

    nuxtApp.vueApp.directive('reveal', {
        mounted(el: HTMLElement, binding: { value?: number }) {
            if (!observer || el.getBoundingClientRect().top < window.innerHeight) {
                return;
            }

            // 每張卡片的延遲不超過 80ms，避免排隊感
            el.style.setProperty('--reveal-delay', `${Math.min(binding.value ?? 0, 80)}ms`);
            el.classList.add('reveal-pending', 'reveal-active');
            observer.observe(el);
        },
        unmounted(el: HTMLElement) {
            observer?.unobserve(el);
        },
    });
});
