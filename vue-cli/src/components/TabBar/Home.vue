<template>
    <div class="tabbar">
        <div class="tabbar-header">
            <button :class="{ active: tabBarIndex == index }" v-for="(item, index) in tabbarHeader" :key="item"
                @click="tabBarHeaderItemClick(index)">{{ item
                }}</button>
        </div>

        <!-- 动态组件切换 -->
        <!-- keep-alive：在其内的子组件就算被切换了，重新切换回来，里面的页面数据也会被缓存，不会被销毁 -->
        <!-- component is 组件：给is动态赋值切换的组件名称 -->
        <keep-alive>
            <component :is="isComponent" :IphoneListData="IphoneListData" :FoodListData="FoodListData" :outDoorListData="outDoorListData" :phoneListPrice="phoneListPrice" :foodListPrice="foodListPrice" :outDoorListPrice="outDoorListPrice" />
        </keep-alive>
    </div>
</template>

<script>
import Phone from './Page/Phone.vue';
import Food from './Page/Food.vue';
import OutDoor from './Page/OutDoor.vue';

export default {
    components: {
        Phone,
        Food,
        OutDoor
    },
    props: {
        tabbarHeader: {
            type: Array,
            default: () => []
        },
        IphoneListData: {
            type: Array,
            default: () => []
        },
        FoodListData: {
            type: Array,
            default: () => []
        },
        outDoorListData: {
            type: Array,
            default: () => []
        },
        phoneListPrice: {
            type: Number,
            default: 0
        },
        foodListPrice: {
            type: Number,
            default: 0
        },
        outDoorListPrice: {
            type: Number,
            default: 0
        }
    },
    data() {
        return {
            tabBarIndex: 0,
        }
    },
    computed: {
        isComponent() {
            let name = '';
            if (this.tabBarIndex == 0) {
                name = 'Phone'
            } else if (this.tabBarIndex == 1) {
                name = 'Food'
            } else {
                name = 'OutDoor'
            }
            return name;
        },
    },
    methods: {
        tabBarHeaderItemClick(index) {
            this.tabBarIndex = index
        }
    }
}
</script>

<style lang="scss" scoped>
.active {
    color: red;
}
</style>