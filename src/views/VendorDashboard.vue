<template>
  <section class="container section-pad"><div class="page-intro"><span class="eyebrow">SELL WITH US</span><h1>Vendor dashboard</h1><p>Manage your product catalogue and store activity.</p></div>
    <div class="vendor-nav"><router-link to="/vendor">Products</router-link><router-link to="/vendor/orders">Orders</router-link></div>
    <div class="vendor-panel"><div class="d-flex justify-content-between align-items-center flex-wrap gap-3"><h3>Your products</h3><button class="btn btn-dark" @click="showForm=!showForm"><i class="bi bi-plus-lg"></i> Add product</button></div>
      <form v-if="showForm" class="vendor-add-form" @submit.prevent="add"><div class="row g-3"><div class="col-md-6"><label class="form-label">Product name</label><input v-model="form.title" required class="form-control"/></div><div class="col-md-3"><label class="form-label">Category</label><select v-model="form.category" class="form-select"><option>Shoes</option><option>Clothing</option></select></div><div class="col-md-3"><label class="form-label">Price (₦)</label><input v-model.number="form.price" type="number" min="1" required class="form-control"/></div><div class="col-12"><label class="form-label">Image URL</label><input v-model="form.image" class="form-control" placeholder="https://..."/></div><div class="col-12"><label class="form-label">Description</label><textarea v-model="form.description" rows="2" class="form-control"></textarea></div></div><button class="btn btn-dark mt-3">Save product</button></form>
      <p v-if="message" class="success-message">{{ message }}</p><div v-if="products.length" class="table-responsive mt-4"><table class="table align-middle"><thead><tr><th>Product</th><th>Category</th><th>Price</th><th></th></tr></thead><tbody><tr v-for="p in products" :key="p.id"><td>{{ p.title || p.product_title || p.name }}</td><td>{{ p.category }}</td><td>{{ money(p.price) }}</td><td class="text-end"><button class="btn btn-sm btn-outline-danger" @click="remove(p.id)">Delete</button></td></tr></tbody></table></div><div v-else class="empty-inline">No products loaded yet. Add a product or check your vendor API.</div>
    </div>
  </section>
</template>
<script setup>
import { computed,onMounted,reactive,ref } from 'vue'
import { useStore } from 'vuex'
const store=useStore(),products=computed(()=>store.state.vendorProducts),showForm=ref(false),message=ref('')
const form=reactive({title:'',category:'Shoes',price:'',image:'',description:''})
onMounted(()=>store.dispatch('fetchVendorProducts').catch(e=>console.warn(e)))
function money(v){return `₦${Number(v||0).toLocaleString('en-NG')}`}
async function add(){try{await store.dispatch('addProduct',form);await store.dispatch('fetchVendorProducts');Object.assign(form,{title:'',category:'Shoes',price:'',image:'',description:''});showForm.value=false;message.value='Product added.'}catch(e){message.value=e.response?.data?.error||'Could not add product. Check the API route.'}}
async function remove(id){if(!confirm('Delete this product?'))return;try{await store.dispatch('deleteProduct',id);message.value='Product deleted.'}catch(e){message.value='Could not delete product.'}}
</script>
