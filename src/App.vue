<template>
  <div id="app">
    <LoadingBar />
    <router-view />
    <ChatWidget />
  </div>
</template>

<script setup>
import LoadingBar from '@/components/LoadingBar.vue'
import ChatWidget from '@/components/ChatWidget.vue'
</script>

<style scoped>
#app {
  min-height: 100vh;
}
</style>

