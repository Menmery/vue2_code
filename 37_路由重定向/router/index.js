import Home from '@/views/Home'
import Search from '@/views/Search'
import Vue from 'vue'
import VueRouter from 'vue-router'
Vue.use(VueRouter) // VueRouter插件初始化

// 创建了一个路由对象
const router = new VueRouter({
  routes: [
    { path: '/', redirect: '/home' }, //匹配到path路径后，重定位到redirect路径
    { path: '/home', component: Home },
    { path: '/search/:words?', component: Search }
  ]
})

export default router