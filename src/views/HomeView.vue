<template>
  <div>
    <Slide />

    <div class="p-5">
      <h1 class="text-3xl font-bold text-center mb-6">
        Product Fake Store API
      </h1>

      <div class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">

        <div v-for="item in filteredProducts" :key="item.id"
          class="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300 hover:-translate-y-2 border border-gray-100">

          <div class="relative overflow-hidden">
            <img :src="item.image" class="h-80 w-full object-contain group-hover:scale-110 transition duration-500" />

            <span class="absolute top-3 right-3 bg-white text-xs px-3 py-1 rounded-full shadow text-red-500">
              ${{ item.price }}
            </span>
          </div>

          <div class="p-4">
            <h2 class="font-semibold text-gray-800 line-clamp-1">
              {{ item.title }}
            </h2>

            <p class="text-gray-500 text-sm mt-1 line-clamp-1">
              {{ item.description }}
            </p>
            <!-- BUTTON HERE -->
            <router-link :to="`/product/${item.id}`"
              class="block w-full text-center bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-black transition">
              View Product
            </router-link>
          </div>

        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import Slide from '@/components/slide.vue'
import axios from 'axios'
import { onMounted, ref, computed } from 'vue'
import { useCartStore } from '@/stores/cartstore'

const cartstore = useCartStore()

const products = ref([])
const search = ref('')

const addToCart = (product) => {
  cartstore.addToCart(product)
}

const FetchAPIproduct = async () => {
  try {
    const response = await axios.get('/product.json')
    products.value = response.data
  } catch (error) {
    console.log(error)
  }
}

onMounted(() => {
  FetchAPIproduct()

  window.addEventListener('search-product', (event) => {
    search.value = event.detail
  })
})

const filteredProducts = computed(() => {
  return products.value.filter(item =>
    item.title.toLowerCase().includes(search.value.toLowerCase())
  )
})
</script>