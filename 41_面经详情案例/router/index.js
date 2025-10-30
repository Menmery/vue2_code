import Vue from 'vue'
import VueRouter from "vue-router";
import Layout from '@/views/Layout.vue';
import ArticleDetail from '@/views/ArticleDetail.vue';
import Article from '@/views/Article.vue';
import Collect from '@/views/Collect.vue';
import Like from '@/views/Like.vue';
import User from '@/views/User.vue';
Vue.use(VueRouter)

const router = new VueRouter({
  routes: [
    // 首页
    {
      path: '/',
      component: Layout,
      redirect: '/article',
      // 配置嵌套子路由
      // 1.配置
      // 2.在父级中配置出口
      children: [
        {
          path: '/article',
          component: Article
        },
        {
          path: '/collect',
          component: Collect
        },
        {
          path: '/like',
          component: Like
        },
        {
          path: '/user',
          component: User
        },
      ]
    },
    // 面经详情
    {
      path: '/detail/:id', //动态路由传参
      component: ArticleDetail
    }
  ]
})

export default router