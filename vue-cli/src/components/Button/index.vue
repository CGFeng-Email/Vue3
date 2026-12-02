<template>
    <div>
        <button>{{ title }}</button>
    </div>
</template>

<script>
    export default {
        props: {
            title: {
                type: String,
                default: () => {
                    return 'Button'
                }
            }
        }
    }
</script>

<style lang="scss" scoped>

</style>