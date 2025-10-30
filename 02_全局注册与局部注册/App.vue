<template>
  <div class="App">
    <!-- 头部组件 -->
    <HmHeader></HmHeader>
    <!-- 主题组件 -->
    <HmMain></HmMain>
    <!-- 底部组件 -->
    <HmFooter></HmFooter>
  </div>
</template>

<script>
// 导入
import HmHeader from './components/HmHeader.vue'
import HmFooter from './components/HmFooter.vue'
import HmMain from './components/HmMain.vue'
export default {
  // 局部注册 注册的组件之能在当前组件范围内使用
  components: {
    // 组件名：组件对象
    HmHeader: HmHeader,
    HmFooter,
    HmMain
  }
}
</script>

<style>
.App {
  width: 600px;
  height: 700px;
  background-color: #87ceeb;
  margin: 0 auto;
  padding: 20px;
}
</style>