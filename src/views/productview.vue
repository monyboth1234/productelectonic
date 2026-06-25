<template>
    <div class="mt-24 px-6 py-10 max-w-7xl mx-auto">

        <h1 class="text-4xl font-bold mb-6 text-gray-800">
            All Products
        </h1>

        <div class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

            <div v-for="item in products" :key="item.id"
                class="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 hover:-translate-y-1">

                <!-- Image -->
                <div class="h-60 flex items-center justify-center bg-gray-50 p-3">
                    <img :src="item.image" class="h-full object-contain hover:scale-110 transition" />
                </div>

                <!-- Content -->
                <div class="p-4">

                    <h2 class="font-semibold text-gray-800 line-clamp-1">
                        {{ item.title }}
                    </h2>

                    <p class="text-sm text-gray-500 line-clamp-2 mt-1">
                        {{ item.description }}
                    </p>

                    <!-- Price + Status -->
                    <div class="mt-3 flex justify-between items-center">

                        <span class="text-green-600 font-bold text-lg">
                            ${{ item.price }}
                        </span>

                        <span class="text-xs px-2 py-1 rounded-full" :class="{
                            'bg-green-100 text-green-700': item.status === 'available',
                            'bg-red-100 text-red-700': item.status === 'sold-out',
                            'bg-gray-200 text-gray-700': item.status === 'out-of-stock'
                        }">
                            {{
                                item.status === 'available'
                                    ? 'Available'
                                    : item.status === 'sold-out'
                                        ? 'Sold Out'
                                        : 'Not in Stock'
                            }}
                        </span>

                    </div>

                    <!-- Buttons -->
                    <div class="mt-4 flex gap-2">

                        <router-link :to="`/product/${item.id}`"
                            class="flex-1 text-center bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition">
                            View
                        </router-link>

                        <button @click="addToCart(item)" :disabled="item.status !== 'available'" :class="[
                            'flex-1 text-white py-2 rounded-xl transition',
                            item.status === 'available'
                                ? 'bg-green-600 hover:bg-green-700'
                                : 'bg-gray-400 cursor-not-allowed'
                        ]">
                            Add
                        </button>

                    </div>

                </div>

            </div>

        </div>
    </div>
</template>

<script setup>
import axios from 'axios'
import { onMounted, ref } from 'vue'
import { useCartStore } from '@/stores/cartstore'

const cartstore = useCartStore()
const products = ref([])

const addToCart = (product) => {
    if (product.status !== 'available') return
    cartstore.addToCart(product)
}

const FetchAPIproduct = async () => {
    try {
        const response = await axios.get('/products.json')

        products.value = response.data.map((item) => {
            let status = 'available'

            if (item.id >= 15 && item.id <= 20) {
                status = 'sold-out'
            } else if (item.id >= 21 && item.id <= 30) {
                status = 'out-of-stock'
            }

            return {
                ...item,
                status
            }
        })

    } catch (error) {
        console.log(error)
    }
}

onMounted(() => {
    FetchAPIproduct()
})
</script>