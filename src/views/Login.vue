<template>
  <section class="auth-wrap"><form class="auth-card" @submit.prevent="submit"><span class="eyebrow">WELCOME BACK</span><h1>Log in</h1><p>Sign in to continue shopping.</p><label class="form-label">Email address</label><input v-model="form.email" type="email" required class="form-control mb-3"/><label class="form-label">Password</label><input v-model="form.password" type="password" required class="form-control mb-3"/><p v-if="error" class="form-error">{{ error }}</p><button class="btn btn-dark w-100" :disabled="busy">{{ busy?'Signing in...':'Log in' }}</button><div class="auth-switch">New here? <router-link to="/register">Create an account</router-link></div></form></section>
</template>
<script setup>
import { reactive,ref } from 'vue'
import { useStore } from 'vuex'
import { useRoute,useRouter } from 'vue-router'
const store=useStore(),router=useRouter(),route=useRoute(),form=reactive({email:'',password:''}),error=ref(''),busy=ref(false)
async function submit(){busy.value=true;error.value='';try{await store.dispatch('login',form);router.push(route.query.redirect||'/')}catch(e){error.value=e.response?.data?.error||'Login failed. Check your details and API connection.'}finally{busy.value=false}}
</script>
