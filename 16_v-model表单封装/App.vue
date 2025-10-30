<template>
  <div class="app">
    <!-- 应写为 -->
    <!-- <BaseSelect :value="selectId" @input="selectId=$event"></BaseSelect> -->
    <!-- 但是v-model是语法糖 是:value 和 @input 的简写 -->
    <BaseSelect v-model="selectId"></BaseSelect>
  </div>
</template>

<script>
import BaseSelect from './components/BaseSelect.vue'
export default {
  data() {
    return {
      selectId: '102',
    }
  },
  components: {
    BaseSelect,
  },
}
</script>

<style></style>