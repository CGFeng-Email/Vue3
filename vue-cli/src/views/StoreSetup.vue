<template>
    <div>
        <p>counter: {{ counter }}</p>
        <button @click="decrement">-1</button>
        <button @click="increment">+1</button>
        <p>name: {{ name }}</p>
        <p>age: {{ age }}</p>
        <p>height: {{ height }}</p>
        <table border="1">
            <tbody>
                <tr v-for="item in $store.state.books" v-key="item.name">
                    <td>{{ item.name }}</td>
                    <td>{{ item.counter }}</td>
                    <td>￥{{ item.price }}</td>
                </tr>
            </tbody>
        </table>
        <p>总价格：{{ $store.getters.totalBooksPrice }}</p>
        <p>总价打9折：{{ $store.getters.dircountBooksPrice }}</p>
        <p>计算价格大于10的总价：{{ $store.getters.computedPriceN(10) }}</p>
    </div>
</template>

<script setup>
import { useStore } from 'vuex';
import { computed } from 'vue';
const store = useStore();
const counter = computed(() => store.state.counter)
const name = computed(() => store.state.name)
const age = computed(() => store.state.age)
const height = computed(() => store.state.height)

const decrement = () => {
    store.commit('decrement')
}

const increment = () => {
    store.commit('increment')
}
</script>

<style lang="scss" scoped></style>