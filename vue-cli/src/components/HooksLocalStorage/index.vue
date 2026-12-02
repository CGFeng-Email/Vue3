<template>
    <div class="localstorage_dom">
        <div class="box">
            <div>获取</div>
            <div>
                key：<input type="text" v-model="getKey">
            </div>
            <div>
                key：{{ getKey }}
            </div>
            <div>
                value：{{ getValue }}
            </div>
            <button @click="getSubmit">提交</button>
        </div>

        <div class="box">
            <div>存储</div>
            <div>
                key：<input type="text" v-model="setKey">
            </div>
            <div>
                value：<input type="text" v-model="setValue">
            </div>
            <button @click="setSubmit">提交</button>
        </div>

         <div class="box">
            <div>修改</div>
            <div>
                key：<input type="text" v-model="editKey">
            </div>
            <div>
                value：<input type="text" v-model="editValue">
            </div>
            <button @click="editSubmit">提交</button>
        </div>
    </div>
</template>

<script>
import { ref } from 'vue';
import useLocalStorage from './useLocalStorage';

export default {
    setup() {
        const getKey = ref('');
        const getValue = ref('');
        const setKey = ref('');
        const setValue = ref('');
        const editKey = ref('');
        const editValue = ref('');

        // 取值：const res = useLocalStorage('key');
        // 存储：useLocalStorage('key', value);

        // 存值
        useLocalStorage('info', { name: 'kobe', age: 18 });

        // 获取
        const getSubmit = () => {
            const res = useLocalStorage(getKey.value);
            getValue.value = res.value
        }

        // 存储
        const setSubmit = () => {
            useLocalStorage(setKey.value, setValue.value);
        }

        // 修改
        const editSubmit = () => {
            useLocalStorage(editKey.value, editValue.value);
        }

        return {
            getKey,
            getValue,
            setKey,
            setValue,
            editKey,
            editValue,
            getSubmit,
            setSubmit,
            editSubmit
        }
    }
}
</script>

<style lang="scss" scoped>
.localstorage_dom {
    display: flex;

    .box {
        padding: 12px;
    }
}
</style>