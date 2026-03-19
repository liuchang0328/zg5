<template>
  <div>
    <Loading :loading="loading" text="加载中..." />
    <h1>注销</h1>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Loading from '../../components/common/Loading.vue';

const loading = ref(false);
</script>

<style scoped>
</style>
