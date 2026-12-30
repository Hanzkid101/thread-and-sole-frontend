import { createStore } from 'vuex'
import api, { endpoints as ep } from '../services/api'

const sampleProducts = [
  { id: 1, title: 'Classic White Sneakers', category: 'Shoes', price: 28500, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900', description: 'Clean everyday sneakers designed for comfort and versatile styling.' },
  { id: 2, title: 'Minimal Leather Trainers', category: 'Shoes', price: 42000, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=900', description: 'A refined pair of trainers for casual and smart-casual outfits.' },
  { id: 3, title: 'Everyday Denim Jacket', category: 'Clothing', price: 36500, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900', description: 'A timeless denim layer that works across seasons.' },
  { id: 4, title: 'Neutral Streetwear Hoodie', category: 'Clothing', price: 24000, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900', description: 'A relaxed-fit hoodie for an easy everyday look.' },
  { id: 5, title: 'Running Performance Shoes', category: 'Shoes', price: 51000, image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=900', description: 'Lightweight shoes for training, movement and daily wear.' },
  { id: 6, title: 'Classic Casual Shirt', category: 'Clothing', price: 19500, image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=900', description: 'An easy-to-style wardrobe essential.' }
]

export default createStore({
  state: {
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    products: sampleProducts,
    cart: JSON.parse(localStorage.getItem('cart') || '[]'),
    wishlist: JSON.parse(localStorage.getItem('wishlist') || '[]'),
    orders: [],
    vendorProducts: [],
    vendorOrders: [],
    loading: false,
    notice: ''
  },
  getters: {
    isLoggedIn: state => !!state.user,
    cartCount: state => state.cart.reduce((n, item) => n + Number(item.quantity || 1), 0),
    cartTotal: state => state.cart.reduce((n, item) => n + Number(item.price || 0) * Number(item.quantity || 1), 0)
  },
  mutations: {
    SET_USER(state, user) { state.user = user; user ? localStorage.setItem('user', JSON.stringify(user)) : localStorage.removeItem('user') },
    SET_PRODUCTS(state, products) { state.products = Array.isArray(products) ? products : [] },
    SET_CART(state, cart) { state.cart = cart; localStorage.setItem('cart', JSON.stringify(cart)) },
    SET_WISHLIST(state, list) { state.wishlist = list; localStorage.setItem('wishlist', JSON.stringify(list)) },
    SET_ORDERS(state, orders) { state.orders = orders || [] },
    SET_VENDOR_PRODUCTS(state, rows) { state.vendorProducts = rows || [] },
    SET_VENDOR_ORDERS(state, rows) { state.vendorOrders = rows || [] },
    SET_LOADING(state, value) { state.loading = value },
    SET_NOTICE(state, value) { state.notice = value }
  },
  actions: {
    async fetchProducts({ commit }) {
      try {
        const { data } = await api.get(ep.products)
        const rows = Array.isArray(data) ? data : (data.products || data.rows || [])
        if (rows.length) commit('SET_PRODUCTS', rows)
      } catch (e) { console.warn('Using sample products; product API unavailable.', e.message) }
    },
    async login({ commit }, credentials) {
      const { data } = await api.post(ep.login, credentials)
      const user = data.user || data
      if (data.token) localStorage.setItem('token', data.token)
      commit('SET_USER', user)
      return data
    },
    async register(_, details) { return (await api.post(ep.register, details)).data },
    async logout({ commit }) {
      try { await api.post(ep.logout) } catch (_) {}
      localStorage.removeItem('token'); commit('SET_USER', null); commit('SET_CART', [])
    },
    async fetchCart({ commit, state }) {
      if (!state.user) return
      try {
        const { data } = await api.get(ep.cart)
        commit('SET_CART', Array.isArray(data) ? data : (data.cart || data.rows || []))
      } catch (e) { console.warn('Cart could not be loaded from API.', e.message) }
    },
    async addToCart({ commit, state }, product) {
      const found = state.cart.find(x => String(x.id || x.product_id) === String(product.id))
      const cart = found
        ? state.cart.map(x => String(x.id || x.product_id) === String(product.id) ? { ...x, quantity: Number(x.quantity || 1) + 1 } : x)
        : [...state.cart, { ...product, quantity: 1 }]
      commit('SET_CART', cart)
      try { await api.post(ep.addCart, { product_id: product.id, product, quantity: 1 }) } catch (e) { console.warn('Cart saved locally; API request failed.', e.message) }
    },
    async updateCart({ commit, state }, { id, quantity }) {
      const q = Math.max(1, Number(quantity))
      commit('SET_CART', state.cart.map(x => String(x.id || x.product_id) === String(id) ? { ...x, quantity: q } : x))
      try { await api.post(ep.updateCart, { product_id: id, quantity: q }) } catch (e) { console.warn(e.message) }
    },
    async removeFromCart({ commit, state }, id) {
      commit('SET_CART', state.cart.filter(x => String(x.id || x.product_id) !== String(id)))
      try { await api.post(ep.removeCart, { product_id: id }) } catch (e) { console.warn(e.message) }
    },
    toggleWishlist({ commit, state }, product) {
      const exists = state.wishlist.some(x => String(x.id) === String(product.id))
      commit('SET_WISHLIST', exists ? state.wishlist.filter(x => String(x.id) !== String(product.id)) : [...state.wishlist, product])
    },
    async checkout({ state }, details) {
      return (await api.post(ep.checkout, { ...details, cartItems: state.cart })).data
    },
    async fetchOrders({ commit }) {
      const { data } = await api.get(ep.orders)
      commit('SET_ORDERS', Array.isArray(data) ? data : (data.orders || []))
    },
    async becomeVendor({ commit, state }, details) {
  const { data } = await api.post(ep.vendorRegister, details)

  commit('SET_USER', {
    ...state.user,
    is_vendor: true
  })

  return data
},
    async fetchVendorProducts({ commit }) {
      const { data } = await api.get(ep.vendorProducts)
      commit('SET_VENDOR_PRODUCTS', Array.isArray(data) ? data : (data.products || []))
    },
    async addProduct(_, product) { return (await api.post(ep.addProduct, product)).data },
    async deleteProduct({ dispatch }, id) { await api.post(ep.deleteProduct, { id }); await dispatch('fetchVendorProducts') },
    async fetchVendorOrders({ commit }) {
      const { data } = await api.get(ep.vendorOrders)
      commit('SET_VENDOR_ORDERS', Array.isArray(data) ? data : (data.orders || []))
    },
    async updateVendorOrder(_, payload) { return (await api.post(ep.updateVendorOrder, payload)).data }
  }
})
