<template>
  <div :class="bgColor">
    <Narbar />
    <RouterView></RouterView>
  </div>  
</template>

<script setup>
import Narbar from './components/narbar.vue';




</script>

<style scoped>
html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-height: 100vh;
}</style>