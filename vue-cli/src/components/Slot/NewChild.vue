<template>
    <div> 
        <slot :name="slotName">
            <span>动态绑定的插槽，默认标题</span>
        </slot>
    </div>
</template>

<script>
    export default {
        props: {
            slotName: {
                type: String
            }
        }
    }
</script>

<style lang="scss" scoped>

</style>