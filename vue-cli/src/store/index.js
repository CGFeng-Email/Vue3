import { createStore } from "vuex";

const store = createStore({
    state() {
        return {
            counter: 100,
            name: 'jumes',
            age: 18,
            height: 1.8
        }
    },
    mutations: {
        increment(state) {
            state.counter++;
        },
        decrement(state) {
            state.counter--;
        }
    }
});

export default store;