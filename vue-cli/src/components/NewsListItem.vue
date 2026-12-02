<template>
    <h4>一次性赋值</h4>
    <div class="item" v-for="item in vegeTbaleData" :key="item">
        {{ item }}
    </div>
    <div>数组长度：{{ vegeTbaleData.length }}</div>

    <h4>计算属性绑定</h4>
     <div class="item" v-for="item in vegeTableComputed" :key="item">
        {{ item }}
    </div>
    <div>数组长度：{{ vegeTableComputed.length }}</div>
</template>

<script>
    export default {
        inject: ['vegeTbaleData', 'vegeTableComputed']
    }
</script>

<style lang="scss" scoped>

</style>