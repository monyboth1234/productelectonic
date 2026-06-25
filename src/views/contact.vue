<template>
    <div class="mt-24 max-w-6xl mx-auto px-6 py-10">

        <!-- HEADER -->
        <div class="text-center mb-14">
            <h1 class="text-5xl font-extrabold text-gray-800">
               If you have any questions, feel free to reach out to us!
            </h1>
            <p class="text-gray-500 mt-3 text-lg">
                We usually reply within minutes ⚡
            </p>
        </div>

        <!-- TOP CARDS -->
        <div class="grid md:grid-cols-3 gap-6">

            <!-- PHONE -->
            <div class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
                <h2 class="text-xl font-bold mb-2">📞 Call Us</h2>
                <p class="text-gray-600 text-lg">+855 011 888 136</p>

                <a href="tel:+855011888136" class="inline-block mt-4 text-blue-600 font-semibold hover:underline">
                    Call Now →
                </a>
            </div>

            <!-- LOCATION -->
            <div class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
                <h2 class="text-xl font-bold mb-2">📍 Location</h2>
                <p class="text-gray-600">Phnom Penh, Cambodia</p>

                <a href="https://maps.google.com" target="_blank"
                    class="inline-block mt-4 text-blue-600 font-semibold hover:underline">
                    Open Map →
                </a>
            </div>

            <!-- WHATSAPP -->
            <div class="bg-green-50 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
                <h2 class="text-xl font-bold mb-2"> Telegram</h2>
                <p class="text-gray-600">Chat with us instantly</p>

                <a href="https://t.me/Iam_smos" target="_blank"
                    class="inline-block mt-4 bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition">
                    Message Now
                </a>
            </div>

        </div>

        <!-- MAIN SECTION -->
        <div class="grid md:grid-cols-2 gap-10 mt-12">

            <!-- FORM -->
            <div class="bg-white rounded-2xl shadow-xl p-8">

                <h2 class="text-2xl font-bold mb-6">Send Message</h2>

                <div class="space-y-4">

                    <input type="text" placeholder="Your Name"
                        class="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400" />

                    <input type="email" placeholder="Your Email"
                        class="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400" />

                    <textarea placeholder="Your Message..."
                        class="w-full p-3 border rounded-xl h-32 focus:outline-none focus:ring-2 focus:ring-blue-400"></textarea>

                    <button
                        class="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
                        Send Message 🚀
                    </button>

                </div>

            </div>

            <!-- QR SECTION -->
            <div class="bg-gradient-to-br from-black to-gray-800 text-white rounded-2xl shadow-xl p-8 text-center">

                <h2 class="text-2xl font-bold mb-3">Scan & Connect</h2>

                <p class="text-gray-300 mb-6">
                    Scan QR code to contact us instantly
                </p>

                <div class="flex justify-center">
                    <img class="w-56 h-56 bg-white p-2 rounded-xl hover:scale-105 transition duration-300"
                        src="https://scontent.fpnh18-4.fna.fbcdn.net/v/t1.15752-9/728618196_1371338878249989_6160274361190115527_n.jpg?stp=dst-jpg_tt6&cstp=mx883x806&ctp=s883x806&_nc_cat=105&ccb=1-7&_nc_sid=9f807c&_nc_eui2=AeHD6quPXDsneVfgRI01xpY0WIIz--xLjVRYgjP77EuNVMtj3excg8vEe-lTMegYhWbm0Bkzgg1GTUv8fPc2SI8Q&_nc_ohc=Eiikcsi3AxgQ7kNvwH7DmQq&_nc_oc=AdoBiURmxHEVWbEpAOuV-TfquTqOUTVXh1b41ZA6eRD6DXB8o0Ojw8k6LROi__5LD_c&_nc_zt=23&_nc_ht=scontent.fpnh18-4.fna&_nc_ss=7b2a8&oh=03_Q7cD5gH6UYX_8EjxGA9LMltDhDxDKpofLgm3FuapEUBXXzzrpQ&oe=6A63727A" />
                </div>

                <p class="text-gray-400 mt-4 text-sm">
                    Telegram Direct Chat
                </p>

            </div>

        </div>

    </div>
</template>

<script setup>
</script>