import { createRouter, createWebHistory, createWebHashHistory } from "vue-router";

// 组件与路由的映射
const routes = [{
    path: '/',
    redirect: '/home'
}, {
    path: '/home',
    name: 'home',
    component: () => import('../views/Home.vue'),
    children: [
        {
            path: '', // 地址保持/home 直接渲染 message
            redirect: '/home/message'
        },
        {
            path: 'message',
            component: () => import('../views/HomeMessage.vue')
        },
        {
            path: 'goods',
            component: () => import('../views/HomeGoods.vue')
        }
    ]
}, {
    path: '/about',
    component: () => import('../views/About.vue'),
    name: 'about',
    children: [
        {
            path: '',
            redirect: '/about/news'
        },
        {
            path: 'news',
            component: () => import('../views/AboutNews.vue')
        },
        {
            path: 'contact',
            component: () => import('../views/AboutContact.vue')
        }
    ]
}, {
    path: '/:pathMatch(.*)',
    component: () => import('../views/NotFound.vue')
}]



// 路由对象
const router = createRouter({
    routes: routes,
    history: createWebHistory()
})

// 动态添加路由
const categoryRouter = {
    path: '/category',
    component: () => import('../views/Category.vue')
}

// 动态添加二级路由
const HomeMomentRouter = {
    path: '/moment',
    name: 'moment',
    component: () => import('../views/HomeMoment.vue')
}

router.addRoute(categoryRouter)

// 接受两个参数，第一个参数：往那个路由里面添加。第二个参数：路由对象
router.addRoute('home', HomeMomentRouter);

// 动态删除路由
router.removeRoute('moment')

// 检查路由存不存在, 传入路由name
const isHome = router.hasRoute('home');
console.log('isHome', isHome);

// 获取所有路由记录的数组
const getRoutes = router.getRoutes();
console.log('getRoutes',getRoutes);

export default router