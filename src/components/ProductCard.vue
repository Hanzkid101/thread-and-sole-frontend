<template>
  <article class="product-card">
    <div class="product-image-wrap">
      <router-link :to="`/products/${product.id}`"><img :src="image" :alt="product.title || product.name" /></router-link>
      <button class="wish-btn" @click="$store.dispatch('toggleWishlist', product)" :aria-label="'Toggle wishlist'"><i class="bi" :class="isSaved ? 'bi-heart-fill' : 'bi-heart'"></i></button>
    </div>
    <div class="product-info">
      <small>{{ product.category || 'New arrival' }}</small>
      <router-link class="product-title" :to="`/products/${product.id}`">{{ product.title || product.name }}</router-link>
      <div class="product-bottom"><strong>{{ money(product.price) }}</strong><button @click="$store.dispatch('addToCart', product)" class="add-btn" aria-label="Add to cart"><i class="bi bi-plus-lg"></i></button></div>
    </div>
  </article>
</template>
<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
const props = defineProps({ product: { type: Object, required: true } })
const store = useStore()
const image = computed(() => props.product.image || props.product.image_url || 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=900')
const isSaved = computed(() => store.state.wishlist.some(x => String(x.id) === String(props.product.id)))
function money(value) { return `₦${Number(value || 0).toLocaleString('en-NG')}` }
</script>
