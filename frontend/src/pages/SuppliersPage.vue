<template>
  <div class="min-h-screen bg-[#f8f2eb] p-6">
    <div class="mx-auto max-w-7xl rounded-[28px] border border-gray-100 bg-white p-6 shadow-sm">
      <h1 class="text-2xl font-semibold">Suppliers</h1>
      <p class="mt-2 text-sm text-gray-500">Coordinate partner vendors for premium inventory sourcing.</p>
      <div class="mt-6 grid gap-4 md:grid-cols-2">
        <div v-for="supplier in suppliers" :key="supplier._id" class="rounded-2xl border border-gray-100 p-4">
          <h2 class="font-semibold">{{ supplier.name }}</h2>
          <p class="mt-2 text-sm text-gray-500">Contact: {{ supplier.contactPerson }}</p>
          <p class="mt-1 text-sm text-gray-500">Phone: {{ supplier.phone }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import axios from 'axios';

const suppliers = ref([]);

onMounted(async () => {
  const { data } = await axios.get('/api/suppliers', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
  suppliers.value = data;
});
</script>