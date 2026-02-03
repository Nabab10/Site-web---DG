<template>
  <div id="app">
    <LoadingBar />
    <router-view />
    <ScrollToTop />
    <ChatWidget />
    <CookieBanner />
  </div>
</template>

<script setup>
import LoadingBar from '@/components/LoadingBar.vue'
import ChatWidget from '@/components/ChatWidget.vue'
import CookieBanner from '@/components/CookieBanner.vue'
import ScrollToTop from '@/components/ScrollToTop.vue'
</script>

<style scoped>
#app {
  min-height: 100vh;
}
</style>

