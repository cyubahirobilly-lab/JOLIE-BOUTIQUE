<template>
  <div class="flex min-h-screen bg-[#f8f2eb]">
    <aside class="hidden w-72 flex-col justify-between border-r border-rose/10 bg-charcoal p-6 text-white lg:flex">
      <div>
        <div class="text-2xl font-semibold">Jolie Boutique</div>
        <p class="mt-2 text-sm text-white/70">Style Meets Elegance</p>
        <nav class="mt-8 space-y-2">
          <router-link to="/dashboard" class="block rounded-xl px-4 py-3 transition hover:bg-white/10">Dashboard</router-link>
          <router-link to="/products" class="block rounded-xl px-4 py-3 transition hover:bg-white/10">Products</router-link>
          <router-link to="/inventory" class="block rounded-xl px-4 py-3 transition hover:bg-white/10">Inventory</router-link>
          <router-link to="/pos" class="block rounded-xl px-4 py-3 transition hover:bg-white/10">POS</router-link>
          <router-link to="/customers" class="block rounded-xl px-4 py-3 transition hover:bg-white/10">Customers</router-link>
          <router-link to="/suppliers" class="block rounded-xl px-4 py-3 transition hover:bg-white/10">Suppliers</router-link>
          <router-link to="/employees" class="block rounded-xl px-4 py-3 transition hover:bg-white/10">Employees</router-link>
          <router-link to="/orders" class="block rounded-xl px-4 py-3 transition hover:bg-white/10">Orders</router-link>
          <router-link to="/reports" class="block rounded-xl px-4 py-3 transition hover:bg-white/10">Reports</router-link>
          <router-link to="/notifications" class="block rounded-xl px-4 py-3 transition hover:bg-white/10">Notifications</router-link>
          <router-link to="/settings" class="block rounded-xl px-4 py-3 transition hover:bg-white/10">Settings</router-link>
          <router-link to="/profile" class="block rounded-xl px-4 py-3 transition hover:bg-white/10">Profile</router-link>
        </nav>
      </div>
      <button class="rounded-xl bg-rose px-4 py-3 font-semibold text-white" @click="logout">Logout</button>
    </aside>

    <main class="flex-1">
      <header class="border-b border-rose/10 bg-white/80 p-4 backdrop-blur">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm uppercase tracking-[0.3em] text-rose">Premium Retail</p>
            <h2 class="text-xl font-semibold">Jolie Boutique Control Center</h2>
          </div>
          <div class="flex items-center gap-3">
            <button class="rounded-xl border border-gray-200 px-3 py-2">Search</button>
            <button class="rounded-xl bg-rose px-3 py-2 text-white">New Order</button>
          </div>
        </div>
      </header>
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();
const logout = () => {
  localStorage.removeItem('token');
  router.push('/login');
};
</script>