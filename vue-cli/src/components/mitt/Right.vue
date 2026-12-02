<template>
    <div>
        <h4>Right组件</h4>
    </div>
</template>

<script>
    import mitter from './utils/mitt';

    export default {
        created() {
            // 监听事件
            mitter.on('leftFn', event => {
                console.log('Right组件', event);
            })
        }
    }
</script>

<style lang="scss" scoped>

</style>