<template>
  <section class="mt-25 px-20 overflow-hidden">

    <div
      class="flex transition-transform duration-700 ease-in-out"
      :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
    >

      <div
        v-for="(img, index) in slide"
        :key="index"
        class="w-full flex-shrink-0 px-3"
      >
        <img
          :src="img"
          class="w-full h-170 object-cover rounded-xl"
        >
      </div>

    </div>

  </section>
</template>
<script setup>
import { ref, onMounted } from 'vue'

const slide = [
    "https://dlcdnwebimgs.asus.com/gain/FFBFB6EE-EEA2-43D4-80FF-7AC93FD4D09C/fwebp/fwebp",
    "https://dlcdnwebimgs.asus.com/gain/6F97E38F-79AE-4638-9E82-003B40BE7185/fwebp/fwebp",
    "https://storage-asset.msi.com/global/picture/banner/banner_1779344939834036c07e87080f574984e23173bcb4.jpeg",
]

const currentIndex = ref(0)

onMounted(() => {
  setInterval(() => {

    // move RIGHT direction (visually right effect)
    currentIndex.value++

    // loop back smoothly
    if (currentIndex.value >= slide.length) {
      currentIndex.value = 0
    }

  }, 3000)
})
</script>