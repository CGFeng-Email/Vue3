import { createApp } from 'vue'
import App from './App.vue'
import 'animate.css';
import registerDirective from './directive/index.js';
import pluginsObject from './plugins/plugins_Object.js';
import router from './router/index.js';
import store from './store/index.js';

const app = createApp(App);

registerDirective(app);
app.use(pluginsObject);
app.use(router);
app.use(store);

app.mount('#app');
