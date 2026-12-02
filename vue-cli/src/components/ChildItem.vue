<template>
    <div>
        <button :disabled="counter <= 0" @click="deCrement">-1</button>
        <button @click="inCrement">+1</button>
        <div>
            自定义数量：<input type="text" v-model.number="editCounter">
            <button @click="editCounterBtn">确定</button>
        </div>
    </div>
</template>

<script>
    export default {
        data() {
            return {
                editCounter: null
            }
        },
        props: ['counter', 'index'],
        emits: ['deCrement', 'inCrement', 'editCounterBtn'],
        methods: {
            deCrement() {
                this.$emit('deCrement', this.index);
            },
            inCrement() {
                this.$emit('inCrement', this.index);
            },
            editCounterBtn() {
                this.$emit('editCounterBtn', this.index, this.editCounter);
            }
        }
    }
</script>

<style lang="scss" scoped>

</style>