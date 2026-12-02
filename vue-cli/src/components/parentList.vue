<template>
    <div class="list">
        <Item v-for="item in list" :key="item.title" :title="item.title" :thumb="item.thumb"></Item>
    </div>
</template>

<script>

import Item from './Item.vue';
export default {
    components: {
        Item
    },
    // 当props是Objects形式时可以定义传递过来的参数格式，否则就会爆出警告
    props: {
        // list: Array, 简短写法
        // 如果type是object时，default必须是函数返回值
        list: {
            type: Array,
            required: true, // 必传属性，不传就会出现警告
            default: []
        }
    },
    created() {
        console.log(this.list);
    }
}
</script>

<style lang="scss" scoped></style>