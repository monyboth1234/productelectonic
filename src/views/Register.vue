<template>
    <div class="min-h-screen flex items-center justify-center bg-gray-100 px-4">

        <!-- Card -->
        <div class="w-full max-w-lg bg-white rounded-2xl shadow-lg p-4">

            <!-- Title -->
            <div class="text-center mb-8">
                <h2 class="text-3xl font-bold text-gray-800">
                    Register
                </h2>
                <p class="text-gray-500 mt-2">
                    Create your account to continue
                </p>
            </div>

            <!-- Form -->
            <form @submit.prevent="handleRegister" class="space-y-5">

                <!-- Name -->
                <div>
                    <label class="block text-sm font-medium text-gray-600 mb-1">
                        Full Name
                    </label>
                    <input v-model="name" type="text" placeholder="Enter your name"
                        class="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
                </div>

                <!-- Email -->
                <div>
                    <label class="block text-sm font-medium text-gray-600 mb-1">
                        Email
                    </label>
                    <input v-model="email" type="email" placeholder="Enter your email"
                        class="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
                </div>

                <!-- Password -->
                <div>
                    <label class="block text-sm font-medium text-gray-600 mb-1">
                        Password
                    </label>
                    <input v-model="password" type="password" placeholder="Enter your password"
                        class="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
                </div>

                <!-- Confirm Password -->
                <div>
                    <label class="block text-sm font-medium text-gray-600 mb-1">
                        Confirm Password
                    </label>
                    <input v-model="confirmPassword" type="password" placeholder="Confirm your password"
                        class="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
                </div>

                <!-- Button -->
                <button type="submit"
                    class="w-full bg-blue-500 text-white py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 hover:scale-105 transition duration-300">
                    Register
                </button>

            </form>

            <!-- Login link -->
            <p class="text-sm text-center text-gray-500 mt-6">
                Already have an account?
                <RouterLink to="/login" class="text-blue-600 font-semibold hover:underline">
                    Login
                </RouterLink>
            </p>

        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const name = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");

const handleRegister = () => {
    if (password.value !== confirmPassword.value) {
        alert("Passwords do not match!");
        return;
    }

    console.log({
        name: name.value,
        email: email.value,
        password: password.value
    });

    alert("Registered successfully!");
};
</script>