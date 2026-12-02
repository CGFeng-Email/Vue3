<template>
    <div>
        <h3>transition搭配gsap实现数字改变动画</h3>
        <input type="number" v-model="counter">
        <div>
            数量：{{ computedCounter }}
        </div>
    </div>
</template>

<script>
import gsap from 'gsap';

export default {
    data: () => {
        return {
            counter: 0,
            gsapCounter: 0
        }
    },
    computed: {
        computedCounter() {
            // .toFixed() 去除小数
            if (this.gsapCounter) {
                return this.gsapCounter.toFixed();
            }
        }
    },
    watch: {
        counter(newVal) {
            gsap.to(this, {
                direction: 1,
                gsapCounter: newVal
            })
        }
    }
}
</script>
