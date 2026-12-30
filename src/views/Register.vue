<template>
  <section class="auth-wrap"><form class="auth-card" @submit.prevent="submit"><span class="eyebrow">JOIN THREAD & SOLE</span><h1>Create account</h1><p>Set up your account to start shopping.</p><label class="form-label">Full name</label><input v-model="form.name" required class="form-control mb-3"/><label class="form-label">Email address</label><input v-model="form.email" type="email" required class="form-control mb-3"/><label class="form-label">Password</label><input v-model="form.password" type="password" minlength="6" required class="form-control mb-3"/><p v-if="error" class="form-error">{{ error }}</p><button class="btn btn-dark w-100" :disabled="busy">{{ busy?'Creating account...':'Create account' }}</button><div class="auth-switch">Already registered? <router-link to="/login">Log in</router-link></div></form></section>
</template>
<script setup>
import { reactive,ref } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
const store=useStore(),router=useRouter(),form=reactive({name:'',email:'',password:''}),error=ref(''),busy=ref(false)
async function submit(){busy.value=true;error.value='';try{await store.dispatch('register',form);await store.dispatch('login',{email:form.email,password:form.password});router.push('/')}catch(e){error.value=e.response?.data?.error||'Registration failed. Check your backend connection.'}finally{busy.value=false}}
</script>
