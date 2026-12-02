<template>
    <div>
        <div>counter: {{ counter }}</div>
        <div>counter * 2: {{ doubleCounter }}</div>
        <button @click="inCrement">增加</button>
        <button @click="deCrement">减少</button>
    </div>
</template>

<script>
import hooks from './js/hooks.js';
export default {
    setup() {
        const { counter, doubleCounter, inCrement, deCrement } = hooks();

        return {
            counter,
            doubleCounter,
            inCrement,
            deCrement
        }
    }
}
</script>

