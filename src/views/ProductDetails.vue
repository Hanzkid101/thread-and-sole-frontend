<template>
  <section class="container section-pad" v-if="product">
    <div class="detail-grid"><div class="detail-image"><img :src="product.image || product.image_url" :alt="product.title || product.name"/></div><div class="detail-copy"><span class="eyebrow">{{ product.category || 'COLLECTION' }}</span><h1>{{ product.title || product.name }}</h1><div class="detail-price">{{ money(product.price) }}</div><p>{{ product.description || 'A considered everyday essential, selected for comfort, quality and easy styling.' }}</p><div class="detail-actions"><button class="btn btn-dark btn-lg" @click="add">Add to cart <i class="bi bi-bag-plus"></i></button><button class="btn btn-outline-dark btn-lg" @click="store.dispatch('toggleWishlist', product)"><i class="bi bi-heart"></i></button></div><div class="detail-note"><i class="bi bi-truck"></i> Delivery options available at checkout</div><div class="detail-note"><i class="bi bi-arrow-repeat"></i> Contact the seller for return information</div></div></div>
  </section>
  <section v-else class="container section-pad"><div class="empty-state"><h3>Product not found</h3><router-link to="/products" class="btn btn-dark">Back to shop</router-link></div></section>
</template>
<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStore } from 'vuex'
const route=useRoute(), router=useRouter(), store=useStore()
const product=computed(()=>store.state.products.find(p=>String(p.id)===String(route.params.id)))
onMounted(()=>store.dispatch('fetchProducts'))
function money(v){return `₦${Number(v||0).toLocaleString('en-NG')}`}
function add(){store.dispatch('addToCart',product.value);router.push('/cart')}
</script>
