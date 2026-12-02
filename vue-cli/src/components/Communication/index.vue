<template>
    <div>
        <Child :counter="counter" @decrement="decrement" @increment="increment"></Child>
    </div>
</template>

<script setup>
import { ref } from 'vue';
const counter = ref(100);
import Child from './child.vue';

const decrement = (res) => {
    counter.value--
}

const increment = (res) => {
    counter.value++
}
</script>

