import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' }
})

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const endpoints = {
  products: '/get-products',
  product: id => `/get-product/${id}`,
  register: '/register',
  login: '/login',
  logout: '/logout',
  cart: '/get-cart',
  addCart: '/add-cart',
  updateCart: '/update-cart',
  removeCart: '/remove-cart',
  wishlist: '/wishlist',
  checkout: '/checkout',
  orders: '/get-orders',
  vendorRegister: '/become-vendor',
  vendorProducts: '/get-vendor-products',
  addProduct: '/add-product',
  deleteProduct: '/delete-product',
  vendorOrders: '/vendor-orders',
  updateVendorOrder: '/update-vendor-order'
}
export default api
