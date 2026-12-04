<template>
  <div>
    <h3>父组件传递属性给子组件</h3>
    <HeadPortrait :HeadPortraitSrc="HeadPortraitSrc"></HeadPortrait>

    <h3>组件的嵌套和父传递数据给子组件</h3>
    <ParentList :list="list"></ParentList>

    <h3>子组件传递数据给父组件</h3>
    <List></List>

    <h3>非父子组件传递数据 父组件-Provide：传递数据 子组件-inject：接收</h3>
    <NewsList></NewsList>
    <div>
      新增菜系：<input type="text" v-model="vageTableKey"> <button @click="addVegeTable">确定</button>
    </div>

    <h3>Mitt 事件总线 兄弟组件之间的数据传递</h3>
    <Left></Left>
    <Right></Right>

    <h3>插槽SLOT</h3>
    <div class="slotContent">
      <!-- 显示插槽默认内容 -->
      <Child></Child>
      <!-- 传入内容 -->
      <Child>传入内容</Child>
    </div>

    <h3>具名插槽</h3>
    <NavBar>
      <template v-slot:left>
        <div>
          <span>返回</span>
        </div>
      </template>
      <template v-slot:center>
        <div>标题</div>
      </template>
      <!-- 缩写，语法糖 -->
      <template #right>
        <div>菜单</div>
      </template>
    </NavBar>

    <h3>动态绑定具名插槽</h3>
    <NewChild :slotName="slotName">
      <template v-slot:[slotName]>
        <span>标题</span>
      </template>
    </NewChild>

    <h3>作用域插槽</h3>
    <!-- 作用域插槽，修改子组件渲染的元素 -->
    <SoltList :soltListData="soltListData">
      <!-- soltProps 可以拿到插槽传递出来的属性值。soltProps这个属性名可以自定义 -->
      <template v-slot="soltProps">
        <button>{{ soltProps.index }} - {{ soltProps.item }}</button>
      </template>
    </SoltList>

    <!-- 缩写：如果slot是具名插槽就不可以使用缩写的形式，必须得使用template来编写 -->
    <SoltList :soltListData="soltListData" v-slot="soltProps">
      <div>{{ soltProps.index }} - {{ soltProps.item }}</div>
    </SoltList>

    <h3>动态组件的渲染切换</h3>
    <Home :tabbarHeader="tabbarHeader" :IphoneListData="IphoneListData" :FoodListData="FoodListData"
      :outDoorListData="outDoorListData" :phoneListPrice="phoneListPrice" :outDoorListPrice="outDoorListPrice"
      :foodListPrice="foodListPrice"></Home>

    <h3>分包：想要首屏加载快的时候，使用分包的方式可以增加加载速度</h3>
    <!-- 1、异步组件，加载首屏时不会加载不相关的组件 -->
    <Categort></Categort>

    <h3>component组件切换+transition动画</h3>
    <div>
      <button @click="isComponent">切换组件</button>
    </div>
    <transition mode="out-in" appear>
      <component :is="transitionShow ? 'TransitionHome' : 'TransitionAbout'" />
    </transition>

    <h3>transition动画 使用插件 animate.css</h3>
    <transition name="animate" mode="out-in" appear>
      <component :is="transitionShow ? 'TransitionHome' : 'TransitionAbout'" />
    </transition>

    <!-- 动画案例 -->
    <GsapNumber></GsapNumber>
    <AnimateList></AnimateList>

    <h3>Hooks 抽取</h3>
    <Hooks></Hooks>

    <h3>封装自定义页面标题</h3>
    <PageTitle></PageTitle>

    <h3>鼠标滑动显示坐标案例</h3>
    <PageXY></PageXY>

    <h3>localstorage案例</h3>
    <HooksLocalStorage></HooksLocalStorage>

    <h3>父子组件之间的通信</h3>
    <Communication></Communication>

    <h3>自定义指令</h3>
    <div v-format-time>1788249901</div>
    <div v-format-time="'YYYY/MM/DD'">1788249901</div>
    <div v-format-time="'YYYY-MM-DD HH:mm:ss'">1788249901</div>

    <h3>插件的使用</h3>
    <Plugins></Plugins>

    <h3>router路由的使用</h3>
    <div class="router_box">
      <router-link to="/home">
        <button>home</button>
      </router-link>

      <router-link :to="{ path: '/about', query: { id: 10 } }" v-slot="props">
        <Button title="about"></Button>
        <!-- 跳转的路由链接 -->
        <button>{{ props.href }}</button>
        <!-- 跳转的导航函数 -->
        <button @click="props.navigate">跳转</button>
        <!-- 是否处于活跃状态 -->
        <button>{{ props.isActive }}</button>
      </router-link>

      <!-- 动态添加路由 -->
      <router-link to="/category" v-if="true">
         <Button title="category"></Button>
      </router-link>

      <!-- 动态添加二级路由 -->
       <router-link to="/moment">
          <Button title="moment"></Button>
       </router-link>
    </div>

    <router-view v-slot="props">
      <transition name="animaterRouterView">
        <keep-alive>
          <component :is="props.Component" />
        </keep-alive>
      </transition>
    </router-view>

    <h3>Vuex状态管理</h3>
    <Store></Store>
    <h4>StoreSetup</h4>
    <StoreSetup></StoreSetup>
  </div>
</template>

<script>
// 头像组件
import HeadPortrait from './components/headPortrait.vue';
import ParentList from './components/parentList.vue';
import List from './components/List.vue';
import NewsList from './components/NewsList.vue';
import Left from './components/mitt/Left.vue';
import Right from './components/mitt/Right.vue';
import Child from './components/Slot/Child.vue';
import NavBar from './components/Slot/NavBar.vue';
import NewChild from './components/Slot/NewChild.vue';
import SoltList from './components/Slot/SoltList.vue';
import Home from './components/TabBar/Home.vue';
import Loading from './components/Loading/index.vue';
import TransitionHome from './components/TransitionComponent/Home.vue';
import TransitionAbout from './components/TransitionComponent/About.vue';
import GsapNumber from './components/TransitionComponent/GsapNumber.vue';
import AnimateList from './components/TransitionComponent/animateList.vue';
import Hooks from './components/Hooks/index.vue';
import PageTitle from './components/PageTitle/index.vue';
import PageXY from './components/PageXY/index.vue';
import HooksLocalStorage from './components/HooksLocalStorage/index.vue';
import Communication from './components/Communication/index.vue';
import Plugins from './plugins/Index.vue';
import Button from './components/Button';
import Store from './views/Store.vue';
import StoreSetup from './views/StoreSetup.vue';

// 异步组件函数
import { defineAsyncComponent } from 'vue';
// const Categort = defineAsyncComponent(() => import('./components/Category/index.vue'));
const Categort = defineAsyncComponent({
  loader: () => import('./components/Category/index.vue'),
  loadingComponent: Loading,
})

import { computed } from 'vue';
import mitter from './components/mitt/utils/mitt.js';

export default {
  components: {
    HeadPortrait,
    ParentList,
    List,
    NewsList,
    Left,
    Right,
    Child,
    NavBar,
    NewChild,
    SoltList,
    Home,
    Categort,
    TransitionHome,
    TransitionAbout,
    GsapNumber,
    AnimateList,
    Hooks,
    PageTitle,
    PageXY,
    HooksLocalStorage,
    Communication,
    Plugins,
    Button,
    Store,
    StoreSetup
  },
  data: () => {
    return {
      HeadPortraitSrc: 'https://avatars.githubusercontent.com/u/44657046?v=4&size=64',
      list: [
        {
          title: "列表左侧带略缩图",
          thumb: "https://vkceyugu.cdn.bspapp.com/VKCEYUGU-dc-site/460d46d0-4fcc-11eb-8ff1-d5dcf8779628.png"
        },
        {
          title: "列表左侧带略缩图",
          thumb: "https://vkceyugu.cdn.bspapp.com/VKCEYUGU-dc-site/460d46d0-4fcc-11eb-8ff1-d5dcf8779628.png"
        },
        {
          title: "列表左侧带略缩图",
          thumb: "https://vkceyugu.cdn.bspapp.com/VKCEYUGU-dc-site/460d46d0-4fcc-11eb-8ff1-d5dcf8779628.png"
        },
      ],
      vegeTable: ['土豆', '胡萝卜', '芹菜'],
      vageTableKey: '',
      slotName: 'newSlotName',
      soltListData: ['红楼梦', '三国演义', '西游记', '水浒传'],
      tabbarHeader: ['手机通信', '食品酒饮', '户外运动'],
      IphoneListData: [
        {
          src: 'https://img10.360buyimg.com/pcpubliccms/s1440x1440_jfs/t1/436142/19/3062/117654/6a044830Fc131d5ca/00833203200c5fcc.jpg.avif',
          title: '适用华为Mate80/80Pro手机壳Mate80pro素皮保护套真皮手感防摔款保护壳',
          price: 59.8,
          counter: 0
        },
        {
          src: 'https://img10.360buyimg.com/pcpubliccms/s1440x1440_jfs/t1/418692/31/12007/67025/69e04dbfFbed9a322/0083320320f7bcb7.jpg.avif',
          title: '小米（MI）【3C认证】自带线超薄充电宝 5000 22.5W 夜影灰 可上飞机/火车 可充手机平板笔记本',
          price: 87.12,
          counter: 0
        }
      ],
      FoodListData: [
        {
          src: 'https://img10.360buyimg.com/pcpubliccms/s1440x1440_jfs/t1/434434/23/3465/189591/6a02f2dfFdc3f09d1/0083320320b00182.jpg.avif',
          title: '蒸笼头五谷丰登馒头200g*2袋+原制奶酪馒头300g*2袋 儿童营养速食早餐',
          price: 79,
          counter: 0
        },
        {
          src: 'https://img10.360buyimg.com/pcpubliccms/s1440x1440_jfs/t1/98490/28/23632/481604/6231bbc2Ecd3ee3c6/0bffde23b048ba09.jpg.avif',
          title: '可口可乐（Coca-Cola）汽水饮料 可乐*4+雪碧*4+零度*4 200ml*12迷你罐',
          price: 18.9,
          counter: 0
        },
      ],
      outDoorListData: [
        {
          src: 'https://img10.360buyimg.com/pcpubliccms/s1440x1440_jfs/t1/282208/16/8904/160102/67e3c8b2F19752bf6/a4d317a98eb96516.jpg.avif',
          title: '回力女鞋运动鞋女夏季网面透气中考跳绳鞋学生轻质软底减震跑步鞋子女 白紫色 37',
          price: 82.9,
          counter: 0
        },
        {
          src: 'https://img10.360buyimg.com/pcpubliccms/s1440x1440_jfs/t1/430030/16/18660/2545369/6a02ecfeFf68651d8/00835dc5dc290eb9.png.avif',
          title: '喜德盛（xds）山地自行车成人英雄280铝合金车架24速油碟27.5轮径大学生男士 哑光黑 17.5英寸|推荐身高175~190厘米',
          price: 1299,
          counter: 0
        },
      ],
      transitionShow: true
    }
  },
  // 非父子组件传递数据
  provide() {
    return {
      vegeTbaleData: this.vegeTable,  // 这种是一次性赋值，vegeTable如果后面发生改变传递过去的数据也不会改变
      vegeTableComputed: computed(() => this.vegeTable), // 计算属性绑定，data里面的值发生改变会重新赋值
    }
  },
  computed: {
    phoneListPrice() {
      let num = 0;
      this.IphoneListData.forEach(item => {
        num += item.price * item.counter
      })

      return num
    },
    outDoorListPrice() {
      let num = 0;
      this.outDoorListData.forEach(item => {
        num += item.price * item.counter
      })

      return num
    },
    foodListPrice() {
      let num = 0;
      this.FoodListData.forEach(item => {
        num += item.price * item.counter
      })

      return num
    },
  },
  created() {
    mitter.on('deCrement', event => {
      if (event.name == 'Phone') {
        this.IphoneListData[event.index].counter--;
      } else if (event.name == 'outDoor') {
        this.outDoorListData[event.index].counter--;
      } else {
        this.FoodListData[event.index].counter--;
      }
    })

    mitter.on('inCrement', event => {
      if (event.name == 'Phone') {
        this.IphoneListData[event.index].counter++;
      } else if (event.name == 'outDoor') {
        this.outDoorListData[event.index].counter++;
      } else {
        this.FoodListData[event.index].counter++;
      }
    })
  },
  mounted() {
    console.log(this.$name);
  },
  methods: {
    addVegeTable() {
      this.vegeTable.push(this.vageTableKey)
    },
    isComponent() {
      this.transitionShow = !this.transitionShow;
    },
  }
}
</script>

<style>
h3 {
  color: red;
}

.slotContent {
  display: flex;
}

.v-enter-active {
  animation: bounce 1s ease;
}

.v-leave-active {
  animation: bounce 1s ease reverse;
}

@keyframes bounce {
  0% {
    transform: scale(0);
  }

  50% {
    transform: scale(1.2);
  }

  100% {
    transform: scale(1);
  }
}

.animate-enter-active {
  animation: fadeInUp 1s ease;
}

.animate-leave-active {
  animation: fadeInUp 1s ease reverse;
}

.router_box {
  display: flex;

  button {
    margin: 4px;
  }
}

.animaterRouterView-center-from,
.animaterRouterView-leave-to {
  opacity: 0;
}

.animaterRouterView-center-active,
.animaterRouterView-leave-active {
  transition: opacity 1s ease;
}
</style>
