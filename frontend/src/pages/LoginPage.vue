<template>
  <div class="min-h-screen flex items-center justify-center bg-[radial-gradient(circle_at_top,_#f6e7dc,_#ffffff)] p-6">
    <div class="w-full max-w-6xl overflow-hidden rounded-[32px] border border-rose/20 bg-white shadow-[0_30px_80px_rgba(201,143,114,0.2)]">
      <div class="grid md:grid-cols-[1.1fr_0.9fr]">
        <div class="bg-charcoal p-8 text-white sm:p-10">
          <p class="text-rose font-semibold uppercase tracking-[0.3em]">Jolie Boutique</p>
          <h1 class="mt-4 text-3xl font-semibold sm:text-4xl">Style Meets Elegance</h1>
          <p class="mt-4 text-sm text-white/70">Luxury retail management built for premium fashion operations.</p>
          <div class="mt-8 rounded-2xl border border-white/10 bg-white/10 p-5">
            <p class="text-lg font-medium">Secure access for your team</p>
            <ul class="mt-4 space-y-2 text-sm text-white/70">
              <li>• JWT authentication</li>
              <li>• Role-based permissions</li>
              <li>• Real-time alerts</li>
            </ul>
          </div>
        </div>

        <div class="p-8 sm:p-10">
          <h2 class="text-2xl font-semibold">Welcome back</h2>
          <p class="mt-2 text-sm text-gray-500">Sign in to manage stock, sales, and customers.</p>

          <form class="mt-6 space-y-4" @submit.prevent="login">
            <input v-model="email" type="email" placeholder="Email" class="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-rose" />
            <input v-model="password" type="password" placeholder="Password" class="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-rose" />
            <button class="w-full rounded-xl bg-rose py-3 font-semibold text-white transition hover:opacity-90">Login</button>
          </form>

          <div class="mt-6 rounded-2xl border border-rose/20 bg-[#fcf5ef] p-4 text-sm text-gray-700">
            <p class="font-semibold text-charcoal">Default credentials</p>
            <div class="mt-3 space-y-2">
              <div class="rounded-xl bg-white p-3">
                <p class="font-semibold text-rose">Admin</p>
                <p>Email: admin@jolie.com</p>
                <p>Password: password123</p>
              </div>
              <div class="rounded-xl bg-white p-3">
                <p class="font-semibold text-rose">Employee</p>
                <p>Email: employee@jolie.com</p>
                <p>Password: password123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const router = useRouter();
const email = ref('admin@jolie.com');
const password = ref('password123');

const login = async () => {
  try {
    const { data } = await axios.post('/api/auth/login', { email: email.value, password: password.value });
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    if (data.user.role === 'Super Admin' || data.user.role === 'Store Manager') {
      router.push('/dashboard');
    } else {
      router.push('/employee-dashboard');
    }
  } catch (error) {
    alert('Login failed. Please use the default credentials shown above.');
  }
};
</script>