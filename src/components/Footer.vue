<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div><router-link to="/" class="brand footer-brand">THREAD<span>&</span>SOLE</router-link><p>Everyday style. Thoughtfully selected.</p></div>
      <div><strong>Explore</strong><router-link to="/products">Shop all</router-link><router-link to="/vendors">Vendors</router-link></div>
      <div><strong>Customer care</strong><router-link to="/cart">Your cart</router-link><router-link to="/wishlist">Wishlist</router-link></div>
      <div><strong>Join our community</strong><p>Discover new arrivals and everyday essentials.</p></div>
    </div>
    <div class="container copyright">© {{ new Date().getFullYear() }} Thread & Sole. E-commerce project frontend.</div>
  </footer>
</template>
