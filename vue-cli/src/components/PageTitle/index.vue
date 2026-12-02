<template>
    <div>

    </div>
</template>

<script>
import useTitle from './useTitle';
export default {
    setup() {
        // 调用函数
        const titleRef = useTitle();

        setTimeout(() => {
            titleRef.value = '更新标题'
        }, 2000)
    }
}
</script>
