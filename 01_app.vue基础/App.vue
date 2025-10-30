<!-- 结构 -->
<template>
  <div class="app">
    <div class="box" @click="fn"></div>
  </div>
</template>

<!-- 行为 -->
<script>
export default {
  methods: {
    fn() {
      alert('fuck u')
    }
  }
}
</script>

<!-- 样式 -->
<!-- 让style支持less -->
<!-- 给style加 lang="less" -->
<!-- npm i less less-loader -D -->
<style lang="less">
.app {
  width: 400px;
  height: 400px;
  background-color: blue;

  .box {
    width: 100px;
    height: 100px;
    background-color: pink;
  }
}
</style>
