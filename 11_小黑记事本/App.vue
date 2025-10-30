<template>
  <!-- 主体区域 -->
  <section id="app">
    <TodoHeader @add="handleAdd"></TodoHeader>
    <TodoMain @del="handleDel" :list="list"></TodoMain>
    <TodoFooter @clear="handleClear" :list="list"></TodoFooter>
  </section>
</template>

<script>
import TodoHeader from './components/TodoHeader.vue';
import TodoMain from './components/TodoMain.vue';
import TodoFooter from './components/TodoFooter.vue';

// 渲染功能
// 1.数据记录在父组件 App.vue中
// 2.通过父传子 提供给TodoMain
// 3.v-for渲染

// 添加功能
// 1.收集表单数据 v-model
// 2.监听事件(回车，点击)
// 3.子传父
// 4.进行添加 unshift

// 删除功能
// 1.监听事件 携带id
// 2.子传父 将id传递给父亲
// 3.删除 filter

// 底部合计
// 1.父传子 list

// 清空功能
// 1.子传父 通知清空
// 2.父组件清空

// 本地存储
// 1.watch监听
// 2.进入页面 优先读取本地
export default {
  data() {
    return {
      list: JSON.parse(localStorage.getItem('list')) || [
        { id: 1, name: '打篮球' },
        { id: 2, name: '唱' },
        { id: 3, name: 'rap' },
        { id: 4, name: '跳' },
      ]
    }
  },
  methods: {
    handleAdd(todoName) {
      this.list.unshift({
        id: +new Date(),
        name: todoName
      })
    },
    handleDel(id) {
      this.list = this.list.filter(item => item.id !== id)
    },
    handleClear() {
      this.list = []
    }
  },
  watch: {
    list: {
      deep: true,
      handler(newValue) {
        // newValue 为新的数组
        localStorage.setItem('list', JSON.stringify(newValue))
      }
    }
  },
  components: {
    TodoHeader,
    TodoMain,
    TodoFooter,
  }
}
</script>

<style></style>
