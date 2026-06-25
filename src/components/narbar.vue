<template>
    <nav class="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md shadow-lg">
        <div class="max-w-7xl mx-auto px-8">
            <div class="h-20 flex items-center justify-between">

                <!-- Logo -->
                <h1 class="text-3xl font-bold text-white">My Web</h1>

                <!-- Navigation -->
                <div class="flex gap-8 text-white">
                    <RouterLink to="/" class=" inline-block text-center  hover:border-b transition duration-150 hover:scale-105">Home</RouterLink>
                    <RouterLink to="/products" class=" inline-block text-center  hover:border-b transition duration-150 hover:scale-105" >Product</RouterLink>
                    <RouterLink to="/about" class="inline-block text-center  hover:border-b transition duration-150 hover:scale-105">About</RouterLink>
                    <RouterLink to="/contact" class="inline-block text-center hover:border-b transition duration-150 hover:scale-105">Contact</RouterLink>
                </div>

                <!-- Right Side -->
                <div class="flex items-center gap-4">

                    <!-- SEARCH -->
                    <div class="flex">
                        <input v-model="search" @keyup.enter="emitSearch" type="text" placeholder="Search products..."
                            class="w-64 px-4 py-2 rounded-l-xl bg-white text-black outline-none" />

                        <button @click="emitSearch" class="bg-white px-5 py-2 rounded-r-xl text-black font-semibold">
                            <Search />
                        </button>
                    </div>

                    <!-- THEME -->
                    <select v-model="theme" @change="saveTheme"
                        class="px-3 py-2 rounded-xl bg-white text-black font-medium">
                        <option value="light">Light</option>
                        <option value="dark">Dark</option>
                        <option value="green">Green</option>
                        <option value="blue">Blue</option>
                    </select>

                    <!-- LOGIN -->
                    <RouterLink to="/login" class="bg-white text-black px-6 py-2 rounded-xl font-semibold">
                        Login
                    </RouterLink>
                    <RouterLink
  to="/cart"
  class="bg-white text-black px-6 py-2 rounded-xl font-semibold flex items-center gap-2"
>
  <Van />
  {{ items.length }}
</RouterLink>

                </div>
            </div>
        </div>
    </nav>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { Router, Search ,Van} from "lucide-vue-next"

const search = ref("")
const theme = ref("light")

// SEARCH EVENT
const emitSearch = () => {
    window.dispatchEvent(
        new CustomEvent("search-product", {
            detail: search.value
        })
    )
}

// THEME CHANGE
const saveTheme = () => {
    localStorage.setItem("theme", theme.value)

    const body = document.body
    body.className = ""

    if (theme.value === "dark") {
        body.classList.add("bg-black", "text-white")
    }
    else if (theme.value === "light") {
        body.classList.add("bg-white", "text-black")
    }
    else if (theme.value === "green") {
        body.classList.add("bg-green-100")
    }
    else if (theme.value === "blue") {
        body.classList.add("bg-blue-100")
    }
}

// LOAD THEME ON START
onMounted(() => {
    theme.value = localStorage.getItem("theme") || "light"
    saveTheme()
})

import { useCartStore } from "@/stores/cartstore"
import { storeToRefs } from "pinia"

const cartstore = useCartStore()
const { items } = storeToRefs(cartstore)
</script>