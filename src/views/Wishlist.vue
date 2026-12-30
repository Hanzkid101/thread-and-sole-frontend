<template>
  <section class="container section-pad"><div class="page-intro"><span class="eyebrow">SAVED FOR LATER</span><h1>Your wishlist</h1></div><div v-if="items.length" class="row g-4"><div v-for="p in items" :key="p.id" class="col-6 col-lg-3"><ProductCard :product="p"/></div></div><div v-else class="empty-state"><i class="bi bi-heart"></i><h3>Your wishlist is empty</h3><p>Save the pieces you love and find them here.</p><router-link to="/products" class="btn btn-dark">Explore products</router-link></div></section>
</template>
<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
import ProductCard from '../components/ProductCard.vue'
const store=useStore(),items=computed(()=>store.state.wishlist)
</script>
