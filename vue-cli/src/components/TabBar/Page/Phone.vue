<template>
    <div class="list">
        <div v-for="(item, index) in IphoneListData" :key="item">
            <Item :item="item" name="Phone" :index="index"></Item>
        </div>

        <div class="order">订单总金额：￥{{ phoneListPrice }}</div>
    </div>
</template>

<script>
import Item from './Item.vue';

export default {
    components: {
        Item
    },
    props: {
        IphoneListData: {
            type: Array,
            default: () => []
        },
        phoneListPrice: {
            type: Number,
            default: 0
        }
    },
}
</script>

<style lang="scss" scoped></style>