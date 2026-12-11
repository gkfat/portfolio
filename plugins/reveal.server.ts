// SSR 不做動畫：註冊空的 v-reveal，避免模板解析不到指令
export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.vueApp.directive('reveal', {});
});
