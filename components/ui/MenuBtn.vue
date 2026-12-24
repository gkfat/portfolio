<template>
    <div 
        class="hamburger-menu position-relative d-flex justify-center align-center flex-column cursor-pointer" 
        @click="toggleMobileMenu"
    >
        <input 
            type="checkbox" 
            :checked="drawer"
            class="position-absolute top-0 left-0 right-0 bottom-0 opacity-0 cursor-pointer"
            readonly
        >
        <span class="bg-primary" />
        <span class="bg-primary" />
        <span class="bg-primary" />
    </div>
</template>

<script lang="ts" setup>
const {
    drawer, toggleMobileMenu, 
} = useNavigator();

</script>

<style lang="scss" scoped>
.hamburger-menu {
    width: 40px;
    height: 40px;
    gap: 5px;

    span {
        width: 22px;
        height: 2px;
        transition: all 0.3s ease;
        border-radius: 2px;
    }

    input:checked {
        ~ span {
            &:nth-child(2) {
                transform: translateY(7px) rotate(45deg);
            }
            &:nth-child(3) {
                opacity: 0;
            }
            &:nth-child(4) {
                transform: translateY(-7px) rotate(-45deg);
            }
        }
    }
}

</style>