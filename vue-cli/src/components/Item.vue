<template>
    <div class="item">
        <img class="cover" :src="thumb" alt="">
        <div class="name">{{ title }}</div>
    </div>
</template>

<script>
    export default {
        props: {
            title: {
                type: String,
                default: '' 
            },
            thumb: {
                type: String,
                default: ''
            }
        }
    }
</script>

<style lang="scss" scoped>
.cover {
    width: 100px;
}
</style>