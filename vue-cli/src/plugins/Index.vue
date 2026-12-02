<template>

</template>

<script>
    export default {
        mounted() {
            console.log(this.$name);
        }
    }
</script>
<script setup>
    // 组件实例
    import { getCurrentInstance } from 'vue';
    const instance = getCurrentInstance();
    const name = instance.appContext.config.globalProperties.$name;
    console.log(name);
</script>