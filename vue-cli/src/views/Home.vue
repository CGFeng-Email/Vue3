<template>
    <div>
        Home

        <h3>路由与组件的嵌套</h3>
        <button>
            <router-link to="/home/message">
                消息
            </router-link>
        </button>
        <button>
            <router-link to="/home/goods">
                商品
            </router-link>
        </button>
        <!-- 占位 -->
        <router-view></router-view>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped></style>