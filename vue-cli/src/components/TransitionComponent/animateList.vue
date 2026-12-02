<template>
    <div>
        <h3>对数组标签进行新增、删除动画</h3>
        <div>
            <button @click="add">添加</button>
            <button @click="remov">删除</button>
            <button @click="random">随机重组</button>
        </div>
        <transition-group tag="ul" appear mode="out-in">
            <li v-for="(item, index) in list" :key="item">{{ item }}</li>
        </transition-group>
    </div>
</template>

<script>
// 重组插件
import _ from 'lodash';

export default {
    data: () => {
        return {
            list: [1, 2, 3, 4, 5, 6, 7, 8, 9]
        }
    },
    methods: {
        add() {
            this.list.splice(this.randomIndex(), 0, this.list.length)
        },
        remov() {
            this.list.splice(this.randomIndex(), 1)
        },
        random() {
            this.list = _.shuffle(this.list);
        },
        // 生成随机数
        randomIndex() {
            // Math.floor() 整数
            // Math.random() 0~1的小数
            return Math.floor(Math.random() * this.list.length)
        }
    }
}
</script>

<style lang="scss" scoped>
ul,
li {
    list-style: none;
    display: inline-block;
    margin: 0;
    padding: 4px;
    font-size: 18px;
}

.v-enter-active {
    animation: fadeInUp .5s ease;
}

.v-leave-active {
    animation: fadeInUp .5s ease reverse;
}

.v-move {
    transition: all .5s ease;
}

.v-leave-active {
    position: absolute;
}
</style>