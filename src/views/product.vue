<template>
  <div v-if="product" class="container mx-auto p-10 mt-20">

    <div class="grid md:grid-cols-2 gap-10">

      <img :src="product.image" class="w-full object-contain" />

      <div>
        <h1 class="text-3xl font-bold">
          {{ product.title }}
        </h1>

        <p class="mt-5">
          {{ product.description }}
        </p>

        <h2 class="text-red-600 text-2xl font-bold mt-5">
          ${{ product.price }}
        </h2>

        <button
          @click="addToCart"
          class="mt-5 bg-black text-white px-6 py-3 rounded-lg transition duration-300 hover:bg-gray-800 hover:scale-105"
        >
          Add To Cart
        </button>

      </div>

    </div>

  </div>
</template>

<script setup>
import axios from "axios";
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useCartStore } from "@/stores/cartstore";

const route = useRoute();
const cartstore = useCartStore();

const product = ref(null);

const addToCart = () => {
  cartstore.addToCart(product.value);
};

onMounted(async () => {
  const res = await axios.get("/product.json");

  product.value = res.data.find(
    (p) => p.id == route.params.id
  );
});
</script>