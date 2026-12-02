// 自定义指令-时间格式
import formatTime from './format-time';

// 注册所有自定义指令
export default function registerDirectave(app) {
    // 调用
    formatTime(app);
}