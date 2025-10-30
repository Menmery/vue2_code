<template>
  <div>
    <h1 v-color="color1">指令的值1测试</h1>
    <h1 v-color="color2">指令的值2测试</h1>
  </div>
</template>

<script>
export default {
  data() {
    return {
      color1: 'red',
      color2: 'blue'
    }
  },
  directives: {
    color: {
      inserted(el, binding) {
        // binding.value就是指令被赋予的值
        el.style.color = binding.value
      },
      // 指令值变化时会触发此函数
      update(el, binding) {
        el.style.color = binding.value
      }
    }
  }
}
</script>

<style></style>