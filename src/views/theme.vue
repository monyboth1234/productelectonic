<template>

</template>

<script setup>

import { ref, onMounted } from 'vue'

const bgColor = ref('bg-white')

onMounted(() => {
    bgColor.value = localStorage.getItem('theme') || 'bg-white'
})

const changeTheme = (color) => {
    bgColor.value = color
    localStorage.setItem('theme', color)
}
</script>
