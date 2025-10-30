<template>
  <div>
    <MyDialog>
      <!-- 2.配合template 和 v-slot:名字 来分发对应标签 -->
      <!-- v-slot: 简写 => # -->
      <template v-slot:head>
        标题
      </template>
      <template v-slot:content>
        内容
      </template>
      <template #footer>
        <button>取消</button>
      </template>
    </MyDialog>
  </div>
</template>

<script>
import MyDialog from './components/MyDialog.vue'
export default {
  data() {
    return {

    }
  },
  components: {
    MyDialog
  }
}
</script>

<style>
body {
  background-color: #b3b3b3;
}
</style>