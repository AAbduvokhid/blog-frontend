<script setup>
import {ref} from 'vue';
import {useRouter} from 'vue-router';

const router = useRouter();
const email = ref('');
const password = ref('');
const error = ref("");

async function login() {
  error.value = "";
  try {
    const response = await fetch("http://127.0.0.1:8000/api/login", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({email: email.value, password: password.value}),
    });

    const json = await response.json();

    if (!response.ok) {
      error.value = json.message ?? 'Login failed.';
      return;
    }

    localStorage.setItem('token', json.token);
    router.push("/");

  } catch (err) {
    console.log(err);
    error.value = 'Could not reach the server. Is Laravel running?';
  }
}
</script>

<template>
  <form @submit.prevent="login">
    <input type="email" v-model="email" name="email" placeholder="Email"/>
    <input type="password" v-model="password" name="password" placeholder="Password"/>
    <button type="submit">Login</button>
  </form>
  <p v-if="error">{{ error}}</p>
</template>

<style scoped>

</style>