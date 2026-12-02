<template>
    <div class="list">
        <div v-for="(item, index) in outDoorListData" :key="item">
            <Item :item="item" name="outDoor" :index="index"></Item>
        </div>

        <div class="order">订单总金额：￥{{ outDoorListPrice }}</div>
    </div>
</template>

<script>
import Item from './Item.vue';

export default {
    components: {
        Item
    },
    props: {
        outDoorListData: {
            type: Array,
            default: () => []
        },
        outDoorListPrice: {
            type: Number,
            default: 0
        }
    },
}
</script>

<style lang="scss" scoped></style>