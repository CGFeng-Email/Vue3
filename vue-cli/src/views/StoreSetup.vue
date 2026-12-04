<template>
    <div>
        <p>counter: {{ counter }}</p>
        <button @click="decrement">-1</button>
        <button @click="increment">+1</button>
        <p>name: {{ name }}</p>
        <p>age: {{ age }}</p>
        <p>height: {{ height }}</p>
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