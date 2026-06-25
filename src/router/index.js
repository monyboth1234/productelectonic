import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import login from '@/views/login.vue'
import Register from '@/views/Register.vue'
import Theme from '@/views/theme.vue'
import Product from '@/views/product.vue'
import Cart from '@/views/cart.vue'
import productview from '@/views/productview.vue'
import AboutView from '@/views/AboutView.vue'
import Contact from '@/views/contact.vue'
import Buy from '@/views/buy.vue'



const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/login',
      name: 'login',
      component: login,
    },
    {
      path: '/register',
      name: 'register',
      component: Register,
    },
    {
      path: '/theme',
      name: 'theme',
      component: Theme,
    },
    {
      path: '/product/:id',
      name: 'product',
      component: Product,
    },
    {
      path: '/products',
      name: 'products',
      component:  productview,
    },
    {
      path: '/contact',
      name: 'contact',
      component:  Contact,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
    },
    {
      path: '/cart',
      name: 'cart',
      component: Cart,
    },
    {
      path: '/buy',
      name: 'buy',
      component: Buy,
    },
  ],
})

export default router
