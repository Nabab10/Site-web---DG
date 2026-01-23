<template>
  <div id="app">
    <LoadingBar />
    <router-view />
    <ChatWidget />
    <CookieBanner />
  </div>
</template>

<script setup>
import LoadingBar from '@/components/LoadingBar.vue'
import ChatWidget from '@/components/ChatWidget.vue'
import CookieBanner from '@/components/CookieBanner.vue'
</script>

<style scoped>
#app {
  min-height: 100vh;
}
</style>

