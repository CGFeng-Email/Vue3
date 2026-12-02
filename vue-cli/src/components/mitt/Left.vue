<template>
    <div>
        <h4>Left组件</h4>
        <button @click="leftBtn">Left</button>
    </div>
</template>

<script>
    import mitter from './utils/mitt';

    export default {
        methods: {
            leftBtn() {
                console.log('Left组件发生点击');
                // 发射点击事件
                mitter.emit('leftFn', {name: 'kebo', age: 18, height: 1.8})
            }
        }
    }
</script>

<style lang="scss" scoped>

</style>