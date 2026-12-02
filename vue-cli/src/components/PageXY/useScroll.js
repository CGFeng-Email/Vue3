import { ref } from 'vue';

export default function () {
    const scrollX = ref(0);
    const scrollY = ref(0);

    document.addEventListener('mousemove', function (e) {
        scrollX.value = e.pageX;
        scrollY.value = e.pageY;
    })

    return {
        scrollX,
        scrollY
    }
}