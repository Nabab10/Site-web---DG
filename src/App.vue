<template>
  <div id="app">
    <LoadingBar />
    <router-view />
  </div>
</template>

<script setup>
import LoadingBar from '@/components/LoadingBar.vue'
</script>

<style scoped>
#app {
  min-height: 100vh;
}
</style>

