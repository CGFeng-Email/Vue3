<template>
    <div class="item">
        <img class="cover" :src="item.src" alt="">
        <div class="title">{{ item.title }}</div>
        <div class="price">￥{{ item.price }}</div>
        <div class="counter">
            <button :disabled="item.counter == 0" @click="deCrement">-</button>
            <span class="count">{{ item.counter }}</span>
            <button @click="inCrement">+</button>
        </div>
    </div>
</template>

<script>

import mitter from '../../mitt/utils/mitt.js';

export default {
    props: {
        item: {
            type: Object,
            default: () => { }
        },
        index: {
            type: Number,
            default: 0
        },
        name: {
            type: String,
            default: ''
        }
    },
    methods: {
        deCrement() {
            mitter.emit('deCrement', {
                name: this.name,
                index: this.index
            })
        },
        inCrement() {
             mitter.emit('inCrement', {
                name: this.name,
                index: this.index
            })
        }
    }
}
</script>

<style lang="scss" scoped>
.item {
    border: 1px solid rgba(0, 0, 0, .3);
    padding: 10px;
    margin-bottom: 14px;

    .cover {
        width: 120px;
    }

    .count {
        padding: 0 7px;
    }
}
</style>