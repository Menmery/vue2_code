<template>
  <div class="my-tag">
    <input v-if="isEdit" ref="inp" v-focus @blur="isEdit = false" class="input" type="text" :value="value"
      placeholder="输入标签" @keyup.enter="handleEnter" />
    <div v-else class="text" @dblclick="handleClick">
      {{ value }}
    </div>
  </div>
</template>

<script>
export default {
  props: {
    value: String
  },
  data() {
    return {
      isEdit: false
    }
  },
  methods: {
    handleClick() {
      // 双击后，切换显示状态
      this.isEdit = true

      // // 等dom更新完，再获取焦点
      // this.$nextTick(() => {
      //   this.$refs.inp.focus()
      // })
    },
    handleEnter(e) {
      // 非空判断
      if (e.target.value.trim() === '') return alert('fk u')
      // 子传父
      this.$emit('input', e.target.value)
      //关闭输入框
      this.isEdit = false
    }
  }
}
</script>

<style lang="less" scoped>
.my-tag {
  cursor: pointer;

  .input {
    appearance: none;
    outline: none;
    border: 1px solid #ccc;
    width: 100px;
    height: 40px;
    box-sizing: border-box;
    padding: 10px;
    color: #666;

    &::placeholder {
      color: #666;
    }
  }
}
</style>