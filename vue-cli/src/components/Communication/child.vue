<template>
    <div>
        <div>
            数量：{{ counter }}
        </div>
        <button @click="decrement">-1</button>
        <button @click="increment">+1</button>
    </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
    counter: {
        type: Number,
        default: 0
    }
})

const emit = defineEmits(['decrement', 'increment']);

const decrement = () => {
    emit('decrement', { counter: '--' })
}

const increment = () => {
    emit('increment', { counter: '++' })
}
</script>

<style lang="scss" scoped></style>