<template>
    <div class="mt-24 max-w-4xl mx-auto px-6 text-center">

        <h1 class="text-4xl font-bold text-gray-800 mb-4">
            Complete Your Payment
        </h1>

        <p class="text-gray-500 mb-8">
            Scan QR code below to pay
        </p>

        <!-- TOTAL -->
        <div class="bg-white shadow-lg rounded-2xl p-6 mb-10">
            <h2 class="text-2xl font-bold">
                Total: ${{ cartstore.totalprice }}
            </h2>
        </div>

        <!-- QR CODE -->
        <div class="flex justify-center">

            <div class="bg-white p-6 rounded-2xl shadow-xl">
                <img class="w-64 h-64" :src="qrCode" />

                <p class="text-gray-500 mt-4">
                    Scan to pay securely
                </p>
            </div>

        </div>

        <!-- BUTTON -->
        <button @click="payNow"
            class="mt-10 bg-green-600 text-white px-8 py-3 rounded-xl hover:bg-green-700 transition">
            Confirm Payment
        </button>

    </div>
</template>

<script setup>
import { useCartStore } from "@/stores/cartstore"
import { computed } from "vue"

const cartstore = useCartStore()

// 🔥 QR CODE (you can replace link)
const qrCode = computed(() => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=PAY-$${cartstore.totalprice}`
})

// PAYMENT ACTION
const payNow = () => {
    alert("Payment successful!")

    // clear cart after payment
    cartstore.clearCart()
}
</script>