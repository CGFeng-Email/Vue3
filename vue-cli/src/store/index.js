import { createStore } from "vuex";

const store = createStore({
    state() {
        return {
            counter: 100,
            name: 'jumes',
            age: 18,
            height: 1.8,
            books: [
                {
                    name: '深入学习Vue3',
                    counter: 6,
                    price: 10
                },
                {
                    name: '深入学习React',
                    counter: 4,
                    price: 20
                },
                {
                    name: '深入学习Node.js',
                    counter: 2,
                    price: 30
                }
            ]
        }
    },
    mutations: {
        increment(state) {
            state.counter++;
        },
        decrement(state) {
            state.counter--;
        }
    },
    // 某些数据需要经过计算后才使用的
    getters: {
        // 总价
        totalBooksPrice(state) {
            let total = 0;
            for (const item of state.books) {
                total += item.counter * item.price;
            }
            return total
        },
        // 折扣 getters：兄弟函数
        dircountBooksPrice(state, getters) {
            return getters.totalBooksPrice * 0.9;
        },
        // 传惨，计算价格大于10的书籍总价
        computedPriceN(state) {
            // n：传递过来的参数
            return function(n) {
                let total = 0;
                for(const item of state.books) {
                    // 跳过这一步循环，执行下一次循环
                    if(item.price <= n) continue;
                    total += item.counter * item.price;
                }
                return total;
            }
        }
    }
});

export default store;