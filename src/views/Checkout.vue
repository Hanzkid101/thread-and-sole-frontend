<template>
  <section class="container section-pad">
    <div class="page-intro"><span class="eyebrow">ALMOST YOURS</span><h1>Checkout</h1></div>
    <div class="checkout-grid"><form class="checkout-form" @submit.prevent="placeOrder"><h3>Delivery details</h3><div class="row g-3"><div class="col-md-6"><label class="form-label">Full name</label><input v-model="form.full_name" required class="form-control"/></div><div class="col-md-6"><label class="form-label">Email address</label><input v-model="form.email" type="email" required class="form-control"/></div><div class="col-12"><label class="form-label">Phone number</label><input v-model="form.phone" required class="form-control"/></div><div class="col-12"><label class="form-label">Delivery address</label><textarea v-model="form.address" required rows="3" class="form-control"></textarea></div><div class="col-md-6"><label class="form-label">City</label><input v-model="form.city" required class="form-control"/></div><div class="col-md-6"><label class="form-label">State</label><input v-model="form.state" required class="form-control"/></div></div><p v-if="error" class="form-error">{{ error }}</p><button class="btn btn-dark btn-lg mt-4" :disabled="busy">{{ busy?'Placing order...':'Place order' }}</button><p class="checkout-disclaimer">Payment processing must be connected to your backend/payment provider.</p></form>
    <aside class="order-summary"><h3>Your order</h3><div v-for="item in cart" :key="item.id"><span>{{ item.title || item.name }} × {{ item.quantity }}</span><strong>{{ money(item.price*item.quantity) }}</strong></div><hr/><div class="summary-total"><span>Total</span><strong>{{ money(total) }}</strong></div></aside></div>
  </section>
</template>
<script setup>
import { computed, reactive, ref } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
const store=useStore(),router=useRouter(),cart=computed(()=>store.state.cart),total=computed(()=>store.getters.cartTotal)
const form=reactive({full_name:store.state.user?.name||'',email:store.state.user?.email||'',phone:'',address:'',city:'',state:''})
const busy=ref(false),error=ref('')
function money(v){return `₦${Number(v||0).toLocaleString('en-NG')}`}
async function placeOrder(){if(!cart.value.length){error.value='Your cart is empty.';return}busy.value=true;error.value='';try{await store.dispatch('checkout',form);store.commit('SET_CART',[]);router.push('/order-confirmation')}catch(e){error.value=e.response?.data?.error||'Unable to place the order. Check your backend connection and try again.'}finally{busy.value=false}}
</script>
