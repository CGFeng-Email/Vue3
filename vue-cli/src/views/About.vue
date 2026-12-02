<template>
    <div>
        about

        <h3>路由与组件的嵌套</h3>
         <button>
            <router-link to="/about/news">
                新闻
            </router-link>
        </button>
        <button>
            <router-link to="/about/contact">
                联系我们
            </router-link>
        </button>
        <!-- 占位 -->
        <router-view></router-view>
    </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
const router = useRoute();

console.log('router', router);

</script>

<style lang="scss" scoped>

</style>