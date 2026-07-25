<template>
  <div class="min-h-screen bg-[#f8f2eb] p-6">
    <div class="mx-auto max-w-7xl rounded-[28px] border border-gray-100 bg-white p-6 shadow-sm">
      <h1 class="text-2xl font-semibold">Customers</h1>
      <p class="mt-2 text-sm text-gray-500">Manage VIP customers, loyalty points, and purchase history.</p>
      <div class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="customer in customers" :key="customer._id" class="rounded-2xl border border-gray-100 p-4">
          <div class="flex items-center justify-between">
            <h2 class="font-semibold">{{ customer.fullName }}</h2>
            <span v-if="customer.vip" class="rounded-full bg-rose px-3 py-1 text-xs text-white">VIP</span>
          </div>
          <p class="mt-2 text-sm text-gray-500">{{ customer.email }}</p>
          <p class="mt-1 text-sm text-gray-500">Points: {{ customer.loyaltyPoints }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import axios from 'axios';

const customers = ref([]);

onMounted(async () => {
  const { data } = await axios.get('/api/customers', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
  customers.value = data;
});
</script>