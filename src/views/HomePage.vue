<template>
  <div>
    <section class="hero">
      <div class="container hero-inner">
        <div class="hero-copy"><span class="eyebrow">THE NEW SEASON EDIT</span><h1>Find your<br/><em>everyday</em> style.</h1><p>Fresh footwear and clothing for the moments that make up your day.</p><router-link to="/products" class="btn btn-light btn-lg">Explore collection <i class="bi bi-arrow-up-right"></i></router-link></div>
        <div class="hero-visual"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200" alt="Fashion collection"/></div>
      </div>
    </section>
    <section class="container section-pad">
      <div class="section-heading"><div><span class="eyebrow">CURATED FOR YOU</span><h2>Shop the collection</h2></div><router-link to="/products" class="text-link">View all products <i class="bi bi-arrow-up-right"></i></router-link></div>
      <div class="row g-4"><div v-for="p in products.slice(0,4)" :key="p.id" class="col-6 col-lg-3"><ProductCard :product="p"/></div></div>
    </section>
    <section class="category-band">
      <div class="container category-grid">
        <router-link to="/products?category=Shoes" class="category-tile shoes"><span>01 / FOOTWEAR</span><strong>Step out<br/>in style.</strong><i class="bi bi-arrow-up-right"></i></router-link>
        <router-link to="/products?category=Clothing" class="category-tile clothing"><span>02 / CLOTHING</span><strong>Make it<br/>your look.</strong><i class="bi bi-arrow-up-right"></i></router-link>
      </div>
    </section>
    <section class="container seller-cta"><div><span class="eyebrow">GROW WITH US</span><h2>Have products to sell?</h2><p>Join our vendor community and showcase your collection.</p></div><button class="btn btn-dark" @click="becomeVendor">Become a vendor <i class="bi bi-arrow-up-right"></i></button></section>
  </div>
</template>
<script setup>
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'
const store = useStore(), router = useRouter()
const products = computed(() => store.state.products)
onMounted(() => store.dispatch('fetchProducts'))
async function becomeVendor() {
  if (!store.state.user) {
    router.push('/login')
    return
  }

  if (store.state.user.is_vendor) {
    router.push('/vendor')
    return
  }

  try {
    await store.dispatch('becomeVendor')
    alert('Your vendor account has been activated!')
    router.push('/vendor')
  } catch (error) {
    console.error(error)
    alert(error.response?.data?.message || 'Unable to activate vendor account.')
  }
}
</script>
