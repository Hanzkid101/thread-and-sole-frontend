<template>
  <section class="container section-pad"><div class="page-intro"><span class="eyebrow">STORE MANAGEMENT</span><h1>Vendor orders</h1></div><div class="vendor-nav"><router-link to="/vendor">Products</router-link><router-link to="/vendor/orders">Orders</router-link></div><div class="vendor-panel"><div class="d-flex justify-content-between"><h3>Incoming orders</h3><button class="btn btn-outline-dark btn-sm" @click="load">Refresh</button></div><div v-if="orders.length" class="table-responsive mt-3"><table class="table align-middle"><thead><tr><th>Product</th><th>Customer</th><th>Quantity</th><th>Total</th><th>Status</th><th>Action</th></tr></thead><tbody><tr v-for="o in orders" :key="o.id"><td>{{ o.product_title || o.title }}</td><td>{{ o.user_email || o.customer_email }}</td><td>{{ o.quantity }}</td><td>{{ money(o.total_price) }}</td><td><span class="status-pill" :class="String(o.status||'pending').toLowerCase()">{{ o.status || 'pending' }}</span></td><td><select class="form-select form-select-sm" :value="o.status||'pending'" @change="update(o,$event.target.value)">
  <option value="pending">Pending</option>
  <option value="accepted">Accepted</option>
  <option value="declined">Declined</option>
  <option value="processing">Processing</option>
  <option value="shipped">Shipped</option>
  <option value="delivered">Delivered</option>
</select></td></tr></tbody></table></div><div v-else class="empty-inline">No vendor orders found, or the vendor orders API is not connected.</div></div></section>
</template>
<script setup>
import {computed,onMounted} from 'vue'
import {useStore} from 'vuex'
const store=useStore(),orders=computed(()=>store.state.vendorOrders)
onMounted(load)
async function load(){try{await store.dispatch('fetchVendorOrders')}catch(e){console.warn(e)}}
function money(v){return `₦${Number(v||0).toLocaleString('en-NG')}`}
async function update(order,status){try{await store.dispatch('updateVendorOrder',{id:order.id,status});await load()}catch(e){alert('Unable to update order status. Check your API route.')}}
</script>
