<template>
    <div>
        <template v-for="(item, index) in soltListData" :key="item">
            <!-- slot插槽 把属性传递出去给 soltProps -->
            <slot :item="item" :index="index"></slot>
        </template>
    </div>
</template>

<script>
export default {
    props: {
        soltListData: {
            type: Array,
            default: () => []
        }
    }
}
</script>

<style lang="scss" scoped></style>