<template>
    <div>
        <p>counter：{{ $store.state.counter }}</p>
        <p>counter：{{ counter }}</p>
        <p>counter：{{ sCounter }}</p>
        <p>counter：{{ name }}</p>
        <p>counter：{{ sName }}</p>
        <p>counter：{{ age }}</p>
        <p>counter：{{ height }}</p>
        <button @click="decrement">-1</button>
        <button @click="increment">+1</button>
    </div>
</template>

<script>
import { mapState } from 'vuex';
export default {
    computed: {
        // ...mapState(['counter', 'name', 'age', 'height'])
        ...mapState({
            sCounter: state => state.counter,
            sName: state => state.name
        })
    },
    methods: {
        increment() {
            this.$store.commit('increment')
        },
        decrement() {
            this.$store.commit('decrement')
        }
    }
}
</script>

<style lang="scss" scoped></style>