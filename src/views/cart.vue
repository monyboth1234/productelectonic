<template>
    <div class="container px-25 py-5 mt-18">

        <h2 class="font-bold text-3xl">
            Product in Cart
        </h2>

        <!-- CART ITEMS -->
        <div class="border mt-4 w-full rounded-2xl p-2">

            <div v-for="item in items" :key="item.id" class="border-b items-center flex">

                <img :src="item.image" class="w-50 h-50 object-contain bg-gray-200 rounded-lg p-2 my-3 me-3" />

                <div class="flex-1 flex flex-col gap-16">
                    <h3 class="font-sans text-2xl">
                        {{ item.title }}
                    </h3>

                    <p class="text-red-500 font-bold">
                        ${{ item.price }} x {{ item.quantity }}
                    </p>
                </div>

                <!-- QUANTITY -->
                <div class="flex gap-3 border rounded-lg bg-gray-100 p-2">

                    <button @click="cartstore.decresment(item.id)">
                        -
                    </button>

                    <span>{{ item.quantity }}</span>

                    <button @click="cartstore.incresmentItem(item.id)">
                        +
                    </button>

                </div>

                <!-- DELETE -->
                <button @click="cartstore.removeItem(item.id)" class="text-red-500 ml-4">
                    <Trash2 />
                </button>

            </div>

        </div>

        <!-- TOTAL -->
        <h1 class="font-bold text-2xl mt-5 mb-5">
            Total Price: ${{ cartstore.totalprice }}
        </h1>

        <!-- BUY BUTTON -->
        <button @click="showQR = true"
            class="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
            Buy Now
        </button>
        <!-- QR MODAL -->
        <div v-if="showQR" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <div class="bg-white p-6 rounded-2xl text-center shadow-xl w-80">

                <h2 class="text-2xl font-bold mb-2">
                    Scan to Pay
                </h2>

                <p class="text-gray-500 mb-4">
                    Total: ${{ cartstore.totalprice }}
                </p>

                <!-- QR IMAGE -->
                <img class="w-80 h-90 " :src="qrCode" />

                <!-- CONFIRM -->
                <button @click="payNow" class="mt-5 bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700">
                    Confirm Payment
                </button>

                <!-- CLOSE -->
                <button @click="showQR = false" class="mt-3 text-red-500 block mx-auto">
                    Close
                </button>

            </div>
        </div>

    </div>
</template>

<script setup>
import { useCartStore } from "@/stores/cartstore"
import { storeToRefs } from "pinia"
import { Trash2 } from "lucide-vue-next"
import { ref, computed } from "vue"

const cartstore = useCartStore()
const { items } = storeToRefs(cartstore)

/* QR MODAL */
const showQR = ref(false)

/* QR CODE GENERATOR */
const qrCode = computed(() => {
    return `https://scontent.fpnh18-1.fna.fbcdn.net/v/t1.15752-9/728882370_1781876366159859_8923557126313288494_n.jpg?stp=dst-jpg_tt6&cstp=mx1284x1814&ctp=s1284x1814&_nc_cat=100&ccb=1-7&_nc_sid=9f807c&_nc_eui2=AeEkSoVjsLpz3KFev9zyALPHnR_sD0b4wFCdH-wPRvjAUFWCqFX-TKpc8pOhGxxI-6SLDBkXHdt7oiyoQOo4C74r&_nc_ohc=KGIGCCCcA-UQ7kNvwGBxrW6&_nc_oc=AdpLUdhSQCeWNGJfkdvNb3NAYDcOeo1tyHp2SMbvfedgXLGF7PHvVYNHm6OVyIpEozQ&_nc_zt=23&_nc_ht=scontent.fpnh18-1.fna&_nc_ss=7b2a8&oh=03_Q7cD5gFeemVBd4O4oy6k_xx4Tqrh1QyiwfQ-B3yR3Ndcwi150Q&oe=6A637E0A`
})

/* PAYMENT ACTION */
const payNow = () => {
    alert("Payment successful!")
    cartstore.clearCart()
    showQR.value = false
}
</script>