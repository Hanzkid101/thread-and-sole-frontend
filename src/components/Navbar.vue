<template>
  <nav class="navbar navbar-expand-lg site-nav">
    <div class="container">
      <router-link class="navbar-brand brand" to="/">THREAD<span>&</span>SOLE</router-link>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav"><span class="navbar-toggler-icon"></span></button>
      <div id="mainNav" class="collapse navbar-collapse">
        <div class="navbar-nav mx-auto">
          <router-link class="nav-link" to="/">Home</router-link>
          <router-link class="nav-link" to="/products">Shop</router-link>
          <router-link class="nav-link" to="/my-orders">My Orders</router-link>
          <router-link class="nav-link" to="/vendors">Buy from Vendors</router-link>
        </div>
        <div class="nav-actions">
          <router-link class="icon-link" to="/wishlist" aria-label="Wishlist"><i class="bi bi-heart"></i></router-link>
          <router-link class="icon-link cart-link" to="/cart" aria-label="Cart"><i class="bi bi-bag"></i><span>{{ cartCount }}</span></router-link>
          <template v-if="user">
            <router-link class="nav-link account-link" to="/vendor">My account</router-link>
            <button class="btn btn-dark btn-sm" @click="signOut">Logout</button>
          </template>
          <template v-else>
            <router-link class="nav-link account-link" to="/login">Login</router-link>
            <router-link class="btn btn-dark btn-sm" to="/register">Sign up</router-link>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>
<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
const store = useStore(), router = useRouter()
const cartCount = computed(() => store.getters.cartCount)
const user = computed(() => store.state.user)
async function signOut() { await store.dispatch('logout'); router.push('/') }
</script>
