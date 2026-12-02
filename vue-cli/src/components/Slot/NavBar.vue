<template>
    <div class="navBar">
        <div class="left">
            <slot name="left">
                <span>left</span>
            </slot>
        </div>
        <div class="center">
            <slot name="center">
                <span>center</span>
            </slot>
        </div>
        <div class="right">
            <slot name="right">
                <span>right</span>
            </slot>
        </div>
    </div>
</template>

<script>
    export default {
        
    }
</script>

<style lang="scss" scoped>
.navBar {
    display: flex;
}

.left,.center,.right {
    height: 44px;
    line-height: 44px;
    color: #fff;
    text-align: center;
}

.left,.right {
    width: 80px;
    background: red;
}

.center {
    background: blue;
    flex: 1;
}
</style>