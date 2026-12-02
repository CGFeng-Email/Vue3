<template>
    <div class="list">
        <div class="item" v-for="(item, index) in list" :key="item.name">
            <div class="title">{{ item.name }}</div>
            <div class="price">价格：{{ item.price }}</div>
            <div class="counter">数量：{{ item.counter }}</div>
            <ChildItem :counter="item.counter" :index="index" @deCrement="deCrement" @inCrement="inCrement" @editCounterBtn="editCounterBtn"></ChildItem>
        </div>
    </div>
    <h3>总价格：￥{{ computePrice }}</h3>
</template>

<script>
    import ChildItem from './ChildItem.vue';

    export default {
        components: {
            ChildItem
        },
        data() {
            return {
                list: [
                    {
                        name: '西红柿',
                        counter: 0,
                        price: 1
                    },
                    {
                        name: '土豆',
                        counter: 0,
                        price: 2,
                    },
                    {
                        name: '玉米',
                        counter: 0,
                        price: 3
                    },
                ]
            }
        },
        computed: {
            computePrice() {
               let num = 0;
               this.list.map(item => {
                    num += item.price * item.counter;
               })
               return num;
            }
        },
        methods: {
            deCrement(index) {
                this.list[index].counter-=1;
            },
            inCrement(index) {
                this.list[index].counter+=1;
            },
            editCounterBtn(index, counter) {
                this.list[index].counter = counter;
            }
        }
    }
</script>

<style lang="scss" scoped>
.item {
    padding: 10px;
}
</style>