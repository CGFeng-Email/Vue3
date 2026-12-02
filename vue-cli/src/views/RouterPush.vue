<template>
    <div>
        <button @click="jumpToPage">routerPage</button>

    </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
const route = useRoute();
const jumpToPage = () => {
    route.push({
        path: '/routerPage',
        query: {
            name: 'james',
            age: 18
        }
    })
}

// 前进
const forwardPage = () => {
    route.forward();
}

// 后退
const backPage = () => {
    route.back();
}

// 指定跳转页数
const jumpTo = () => {
    route.go(1); // 前进1页
    route.go(-1); // 后进1页
}
</script>

<style lang="scss" scoped></style>