<template>
  <section class="container section-pad">
    <div class="page-intro"><span class="eyebrow">THE COLLECTION</span><h1>Shop all products</h1><p>Find your next favourite piece.</p></div>
    <div class="catalog-toolbar"><div class="filter-pills"><button v-for="c in categories" :key="c" @click="category=c" :class="{active:category===c}">{{ c }}</button></div><input v-model="search" class="form-control search-input" placeholder="Search products..." /></div>
    <div v-if="filtered.length" class="row g-4"><div v-for="p in filtered" :key="p.id" class="col-6 col-lg-3"><ProductCard :product="p"/></div></div>
    <div v-else class="empty-state"><i class="bi bi-search"></i><h3>No products found</h3><p>Try another search or category.</p></div>
  </section>
</template>
<script setup>
import { computed, onMounted, ref } from 'vue'
import { useStore } from 'vuex'
import { useRoute } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'
const store=useStore(), route=useRoute(), search=ref(''), category=ref(route.query.category || 'All')
const categories=['All','Shoes','Clothing']
const filtered=computed(()=>store.state.products.filter(p=>(category.value==='All'||String(p.category||'').toLowerCase()===category.value.toLowerCase()) && String(p.title||p.name||'').toLowerCase().includes(search.value.toLowerCase())))
onMounted(()=>store.dispatch('fetchProducts'))
</script>
