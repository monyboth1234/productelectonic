<template>
   <div class="min-h-screen flex items-center justify-center bg-gray-100">
        <div class="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
            <h2 class="text-2xl font-bold text-center text-gray-800 mb-6">
                Login
            </h2>
            <form @submit.prevent="handleLogin" class="space-y-5">

                <div>
                    <label class="block text-sm font-medium text-gray-600 mb-1">
                        Email
                    </label>
                    <input v-model="email" type="email" placeholder="Enter your email"
                        class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-600 mb-1">
                        Password
                    </label>
                    <input v-model="password" type="password" placeholder="Enter your password"
                        class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <RouterLink to="/"
                    class="block w-full text-center bg-blue-500 text-white py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 transition duration-300">
                    Login
                </RouterLink>
            </form>
            <p class="text-sm text-center text-gray-500 mt-4">
                Don't have an account?
                <RouterLink to="Register" class="text-blue-600 hover:underline">Register</RouterLink>
            </p>
        </div>
    </div>
</template>

<script>
import { ref } from "vue"

const email = ref("")
const password = ref("")

const handleLogin = () => {
    console.log("Email:", email.value)
    console.log("Password:", password.value)

}
</script>

<style lang="scss" scoped>

</style>