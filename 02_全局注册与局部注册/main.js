// main.js核心作用： 导入app.vue 基于app.vue 创建结构渲染index.html

// 导入vue核心包
import Vue from 'vue'
// 导入app.vue核心组件
import App from './App.vue'
// 导入全局组件
import HmButton from './components/HmButton.vue'

// 当前处于什么环境（生产环境 false /开发环境 true ）
Vue.config.productionTip = false

// 全局注册 (在所有的组件范围内都能直接使用)
// Vue.component(组件名，组件对象)
Vue.component('HmButton',HmButton)


new Vue({
  render: h => h(App),
}).$mount('#app') //指定 vue 管理的容器 (el)
