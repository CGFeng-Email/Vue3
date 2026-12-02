import { ref, computed } from 'vue';

export default function () {
    const counter = ref(0);

    let doubleCounter = computed(() => counter.value * 2);

    const inCrement = () => {
        counter.value++
    }

    const deCrement = () => {
        counter.value--
    }

    return {
        counter,
        doubleCounter,
        inCrement,
        deCrement
    }
}