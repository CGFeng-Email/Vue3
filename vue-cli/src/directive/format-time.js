import dayjs from 'dayjs';

// 自定义指令-时间格式
export default function (app) {
    // 默认格式
    let format = 'YYYY-MM-DD HH:mm:ss';

    app.directive('format-time', {
        created(el, bindings) {

        },
        mounted(el, bindings) {
            if (bindings.value) {
                format = bindings.value;
            }

            // 拿到指令内容
            const textContent = el.textContent;
            
            // parseInt 把字符串转化成整数
            let numberParseint = parseInt(textContent);

            // 10:秒数、13位:毫秒
            if (textContent.length == 10) {
                // 转化成毫秒
                numberParseint = numberParseint * 1000;
            }

            // 设置
            el.textContent = dayjs(numberParseint).format(format);
        },
    })
}  