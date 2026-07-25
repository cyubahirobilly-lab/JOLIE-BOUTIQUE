<template>
  <div class="min-h-screen bg-[#f8f2eb] p-6">
    <div class="mx-auto max-w-7xl rounded-[28px] border border-gray-100 bg-white p-6 shadow-sm">
      <h1 class="text-2xl font-semibold">Orders</h1>
      <p class="mt-2 text-sm text-gray-500">Track pending, completed, cancelled, and returned orders.</p>
      <div class="mt-6 grid gap-4">
        <div v-for="order in orders" :key="order._id" class="flex items-center justify-between rounded-2xl border border-gray-100 p-4">
          <div>
            <h2 class="font-semibold">{{ order.orderId }}</h2>
            <p class="text-sm text-gray-500">Customer: {{ order.customerName }}</p>
          </div>
          <div class="text-right">
            <p class="font-semibold">${{ order.total }}</p>
            <p class="text-sm text-rose">{{ order.status }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import axios from 'axios';

const orders = ref([]);

onMounted(async () => {
  const { data } = await axios.get('/api/orders', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
  orders.value = data;
});
</script>