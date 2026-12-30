
<template>
  <section class="container py-5">
    <div class="mb-4">
      <span class="text-muted small">YOUR ACCOUNT</span>
      <h1 class="fw-bold">My Orders</h1>
      <p class="text-muted">Track and manage your purchases.</p>
    </div>

    <div v-if="loading" class="text-center py-5">
      Loading your orders...
    </div>

    <div v-else-if="error" class="alert alert-danger">
      {{ error }}
    </div>

    <div v-else-if="orders.length === 0" class="text-center py-5">
      <h4>No orders yet</h4>
      <p class="text-muted">Your purchases will appear here.</p>
      <router-link to="/products" class="btn btn-dark mt-2">
        Start shopping
      </router-link>
    </div>

    <div v-else class="row g-4">
      <div
        v-for="order in orders"
        :key="order.id"
        class="col-12"
      >
        <div class="card border-0 shadow-sm p-3">
          <div class="d-flex justify-content-between flex-wrap gap-2 mb-3">
            <div>
              <strong>Order #{{ order.order_id }}</strong>
              <div class="text-muted small">
                {{ formatDate(order.created_at) }}
              </div>
            </div>

            <span class="badge bg-secondary align-self-start">
              {{ order.status || 'Pending' }}
            </span>
          </div>

          <div class="d-flex align-items-center gap-3">
            <img
              :src="order.image"
              :alt="order.product_title"
              class="product-image"
            />

            <div class="flex-grow-1">
              <h6 class="mb-1">{{ order.product_title }}</h6>
              <p class="text-muted small mb-1">
                Vendor: {{ order.vendor_name }}
              </p>
              <p class="text-muted small mb-0">
                Quantity: {{ order.quantity }}
              </p>
            </div>

            <strong>
              {{ formatPrice(order.total_price) }}
            </strong>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const orders = ref([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    await store.dispatch('fetchOrders')
    orders.value = store.state.orders
  } catch (e) {
    error.value = e.response?.data?.message ||
      'Unable to load your orders.'
  } finally {
    loading.value = false
  }
})

function formatPrice(value) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 2
  }).format(Number(value || 0))
}

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}
</script>

<style scoped>
.product-image {
  width: 85px;
  height: 85px;
  object-fit: cover;
  border-radius: 8px;
}

.card {
  border-radius: 12px;
}

.badge {
  text-transform: capitalize;
  padding: 8px 12px;
}
</style>
