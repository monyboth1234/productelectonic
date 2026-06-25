<template>
  <div class="mt-24">

    <!-- HERO SLIDER -->
    <section class="relative overflow-hidden h-[80vh]">

      <!-- Background Image -->
      <div class="absolute inset-0 bg-cover bg-center transition-all duration-700"
        :style="{ backgroundImage: `url(${images[currentIndex]})` }"></div>

      <!-- Dark Overlay -->
      <div class="absolute inset-0 bg-black/60"></div>

      <!-- Content -->
      <div class="relative z-10 flex items-center justify-center h-full text-center text-white px-6">

        <div>
          <h1 class="text-5xl md:text-6xl font-extrabold">
            Building the Future of
            <span class="text-blue-400">Electronics</span>
          </h1>

          <p class="mt-6 text-gray-300 max-w-2xl mx-auto">
            Premium laptops, smartphones, gaming gear, and accessories with modern design and trusted quality.
          </p>

          <div class="mt-8 flex justify-center gap-4">
            <RouterLink to="/products"
              class="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl font-semibold transition">
              Shop Now
            </RouterLink>

            <RouterLink to="/contact" class="border border-white/30 hover:bg-white/10 px-8 py-3 rounded-xl transition">
              Contact Us
            </RouterLink>
          </div>
        </div>

      </div>

    </section>

    <!-- STATS -->
    <section class="bg-white py-16">
      <div class="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

        <div>
          <h2 class="text-4xl font-bold text-blue-600">500+</h2>
          <p class="text-gray-500 mt-2">Products</p>
        </div>

        <div>
          <h2 class="text-4xl font-bold text-green-600">10K+</h2>
          <p class="text-gray-500 mt-2">Customers</p>
        </div>

        <div>
          <h2 class="text-4xl font-bold text-purple-600">24/7</h2>
          <p class="text-gray-500 mt-2">Support</p>
        </div>

        <div>
          <h2 class="text-4xl font-bold text-red-600">99%</h2>
          <p class="text-gray-500 mt-2">Satisfaction</p>
        </div>

      </div>
    </section>

    <!-- WHO WE ARE -->
    <section class="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

      <img class="rounded-2xl shadow-2xl hover:scale-105 transition duration-500"
        src="https://i.pinimg.com/736x/76/86/f3/7686f3149caa39335864a0567f09df49.jpg" />

      <div>
        <h2 class="text-4xl font-bold text-gray-800 mb-4">
          Who We Are
        </h2>

        <p class="text-gray-600 leading-relaxed">
          We are a modern electronics store focused on laptops, smartphones, gaming gear,
          and accessories. Our mission is to bring high-quality technology at affordable prices.
        </p>

        <p class="text-gray-600 mt-4 leading-relaxed">
          Every product is carefully selected for performance, design, and reliability.
        </p>

      </div>

    </section>

    <!-- FEATURES -->
    <section class="bg-gray-50 py-20">
      <div class="max-w-6xl mx-auto px-6">

        <h2 class="text-4xl font-bold text-center mb-12">
          Why Choose Us
        </h2>

        <div class="grid md:grid-cols-3 gap-8">

          <div class="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition">
            <h3 class="text-xl font-bold mb-2">⚡ Fast Delivery</h3>
            <p class="text-gray-500">
              We deliver products quickly and safely.
            </p>
          </div>

          <div class="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition">
            <h3 class="text-xl font-bold mb-2">💎 Premium Quality</h3>
            <p class="text-gray-500">
              Only tested and trusted products.
            </p>
          </div>

          <div class="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition">
            <h3 class="text-xl font-bold mb-2">🔒 Secure Shopping</h3>
            <p class="text-gray-500">
              Safe payment and support 24/7.
            </p>
          </div>

        </div>

      </div>
    </section>

    <!-- CTA -->
    <section class="bg-black text-white text-center py-20">

      <h2 class="text-4xl font-bold">
        Ready to upgrade your tech?
      </h2>

      <p class="text-gray-400 mt-3">
        Discover premium electronics at the best price.
      </p>

      <RouterLink to="/products"
        class="inline-block mt-6 bg-blue-600 hover:bg-blue-700 transition px-10 py-3 rounded-xl font-semibold">
        Explore Products
      </RouterLink>

    </section>

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue"
import { RouterLink } from "vue-router"

const images = ref([
  "https://images.unsplash.com/photo-1518770660439-4636190af475",
  "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
  "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c"
])

const currentIndex = ref(0)

let interval = null

onMounted(() => {
  interval = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % images.value.length
  }, 1000) // change every 1 second
})

onUnmounted(() => {
  clearInterval(interval)
})
</script>