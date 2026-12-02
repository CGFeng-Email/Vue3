<template>
    <div class="pageXY">
        <div>scrollX：{{ scrollX }}</div>
        <div>scrollY：{{ scrollY }}</div>
    </div>
</template>

<script>
import useScroll from './useScroll';
export default {
    setup() {
        const { scrollX, scrollY } = useScroll();

        return {
            scrollX,
            scrollY
        }
    }
}
</script>

<style lang="scss" scoped>
.pageXY {
    position: fixed;
    bottom: 5%;
    right: 5%;
    width: 120px;
    background: #ccc;
    padding: 6px;
}
</style>