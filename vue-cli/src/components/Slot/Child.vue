<template>
   <div class="child">
        <div>组件开始</div>
        <slot>
            <span>普通插槽默认显示的数据</span>
        </slot>
        <div>组件结束</div>
   </div>
</template>

<script>
    export default {
        
    }
</script>

<style lang="scss" scoped>
.child {
    padding: 10px;
}
</style>