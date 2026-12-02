<template>
    <div>
        <button @click="login">登录</button>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();
const login = () => {
    window.localStorage.setItem('vueToken', 'loginToken');
    router.push({
        path: '/home'
    })
}
</script>

<style lang="scss" scoped></style>