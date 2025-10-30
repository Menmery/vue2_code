<template>
  <div>
    <!-- 2.在组件标签内填入内容 -->
    <MyDialog>fuck u</MyDialog>
    <MyDialog>yo</MyDialog>
  </div>
</template>

<script>
import MyDialog from "./components/MyDialog.vue"
export default {
  data() {
    return {}
  },
  components: {
    MyDialog,
  },
}
</script>

<style>
body {
  background-color: #b3b3b3;
}
</style>