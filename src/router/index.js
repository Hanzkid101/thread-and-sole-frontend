import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import ProductList from '../views/ProductList.vue'
import ProductDetails from '../views/ProductDetails.vue'
import Cart from '../views/Cart.vue'
import Checkout from '../views/Checkout.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Wishlist from '../views/Wishlist.vue'
import VendorDashboard from '../views/VendorDashboard.vue'
import VendorOrders from '../views/VendorOrders.vue'
import BuyFromVendors from '../views/BuyFromVendors.vue'
import OrderConfirmation from '../views/OrderConfirmation.vue'
import MyOrders from '../views/MyOrders.vue'

const routes = [
  { path: '/', component: HomePage },
  { path: '/products', component: ProductList },
  { path: '/products/:id', component: ProductDetails },
  { path: '/cart', component: Cart },
  { path: '/checkout', component: Checkout, meta: { auth: true } },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/wishlist', component: Wishlist },
{ path: '/vendor', component: VendorDashboard, meta: { auth: true, vendor: true } },
{ path: '/vendor/orders', component: VendorOrders, meta: { auth: true, vendor: true } },
  { path: '/vendors', component: BuyFromVendors },
  { path: '/order-confirmation', component: OrderConfirmation },
  { path: '/my-orders', component: MyOrders, meta: { auth: true } },
]
const router = createRouter({ history: createWebHistory(), routes, scrollBehavior: () => ({ top: 0 }) })
router.beforeEach((to) => {
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const isLoggedIn = !!localStorage.getItem('token')

  if (to.meta.auth && !isLoggedIn) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }

  if (to.meta.vendor && !user?.is_vendor) {
    return { path: '/' }
  }
})
export default router
