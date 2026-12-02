export default {
    // 对象类型，一个对象，必须包含一个install(){}函数，use安装时会调用
    install(app) {
        app.config.globalProperties.$name = '我是自定义插件';
    }
}