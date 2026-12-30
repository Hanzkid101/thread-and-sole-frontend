<template>
  <section class="container section-pad">
    <div class="page-intro"><span class="eyebrow">YOUR SELECTION</span><h1>Shopping bag</h1></div>
    <div v-if="cart.length" class="cart-layout"><div class="cart-items">
      <article v-for="item in cart" :key="item.id || item.product_id" class="cart-row">
        <img :src="item.image || item.image_url" :alt="item.title || item.name"/>
        <div class="cart-description"><router-link :to="`/products/${item.id || item.product_id}`">{{ item.title || item.name || item.product_title }}</router-link><small>{{ item.category || 'Product' }}</small><button class="remove-link" @click="store.dispatch('removeFromCart', item.id || item.product_id)">Remove</button></div>
        <div class="quantity-control"><button @click="change(item,-1)">−</button><span>{{ item.quantity || 1 }}</span><button @click="change(item,1)">+</button></div>
        <strong>{{ money(Number(item.price||0)*Number(item.quantity||1)) }}</strong>
      </article>
    </div><aside class="order-summary"><h3>Order summary</h3><div><span>Subtotal</span><strong>{{ money(total) }}</strong></div><div><span>Delivery</span><span>Calculated at checkout</span></div><hr/><div class="summary-total"><span>Total</span><strong>{{ money(total) }}</strong></div><router-link to="/checkout" class="btn btn-dark w-100">Continue to checkout</router-link><router-link to="/products" class="continue-link">Continue shopping</router-link></aside></div>
    <div v-else class="empty-state"><i class="bi bi-bag"></i><h3>Your bag is empty</h3><p>Looks like you haven't added anything yet.</p><router-link to="/products" class="btn btn-dark">Explore products</router-link></div>
  </section>
</template>
<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
const store=useStore(), cart=computed(()=>store.state.cart), total=computed(()=>store.getters.cartTotal)
function change(item,delta){store.dispatch('updateCart',{id:item.id||item.product_id,quantity:Number(item.quantity||1)+delta})}
function money(v){return `₦${Number(v||0).toLocaleString('en-NG')}`}
</script>
