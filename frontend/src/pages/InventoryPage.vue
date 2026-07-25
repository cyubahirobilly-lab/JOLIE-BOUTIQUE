<template>
  <div class="min-h-screen bg-[#f8f2eb] p-6">
    <div class="mx-auto max-w-7xl rounded-[28px] border border-gray-100 bg-white p-6 shadow-sm">
      <h1 class="text-2xl font-semibold">Inventory Management</h1>
      <p class="mt-2 text-sm text-gray-500">Real-time stock tracking with alerts and adjustment controls.</p>
      <div class="mt-6 grid gap-4 md:grid-cols-2">
        <div v-for="item in inventory" :key="item._id" class="rounded-2xl border p-4" :class="item.quantity < 5 ? 'border-red-300 bg-red-50' : item.quantity < 10 ? 'border-amber-300 bg-amber-50' : 'border-gray-100'">
          <div class="flex items-center justify-between">
            <h2 class="font-semibold">{{ item.productName }}</h2>
            <span class="rounded-full px-3 py-1 text-sm" :class="item.quantity < 5 ? 'bg-red-600 text-white' : item.quantity < 10 ? 'bg-amber-500 text-white' : 'bg-emerald-600 text-white'">{{ item.status }}</span>
          </div>
          <p class="mt-2 text-sm text-gray-500">Quantity: {{ item.quantity }}</p>
          <p class="mt-2 text-sm text-gray-500">Last updated: {{ item.lastUpdated }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import axios from 'axios';

const inventory = ref([]);

onMounted(async () => {
  const { data } = await axios.get('/api/inventory', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
  inventory.value = data;
});
</script>