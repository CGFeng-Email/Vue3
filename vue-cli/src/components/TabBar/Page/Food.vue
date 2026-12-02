<template>
    <div class="list">
        <div v-for="(item, index) in FoodListData" :key="item">
            <Item :item="item" name="Food" :index="index"></Item>
        </div>

        <div class="order">订单总金额：￥{{ foodListPrice }}</div>
    </div>
</template>

<script>
import Item from './Item.vue';

export default {
    components: {
        Item
    },
    props: {
        FoodListData: {
            type: Array,
            default: () => []
        },
        foodListPrice: {
            type: Number,
            default: 0
        }
    },
}
</script>

<style lang="scss" scoped></style>