<template>
  <div class="min-h-screen bg-[#f8f2eb] p-6">
    <div class="mx-auto max-w-7xl rounded-[28px] border border-gray-100 bg-white p-6 shadow-sm">
      <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p class="text-sm uppercase tracking-[0.3em] text-rose">Products</p>
          <h1 class="text-2xl font-semibold">Product Management</h1>
        </div>
        <button class="rounded-xl bg-rose px-4 py-2 text-white">+ Add Product</button>
      </div>

      <div class="mt-6 overflow-hidden rounded-2xl border border-gray-100">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-[#fbf5ef] text-gray-600">
            <tr>
              <th class="px-4 py-3">Name</th>
              <th class="px-4 py-3">Category</th>
              <th class="px-4 py-3">SKU</th>
              <th class="px-4 py-3">Qty</th>
              <th class="px-4 py-3">Price</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in products" :key="product._id" class="border-t border-gray-100">
              <td class="px-4 py-3">{{ product.name }}</td>
              <td class="px-4 py-3">{{ product.category }}</td>
              <td class="px-4 py-3">{{ product.sku }}</td>
              <td class="px-4 py-3" :class="product.quantity < 5 ? 'text-red-600 font-semibold' : ''">{{ product.quantity }}</td>
              <td class="px-4 py-3">${{ product.sellingPrice }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import axios from 'axios';

const products = ref([]);

onMounted(async () => {
  const { data } = await axios.get('/api/products', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
  products.value = data;
});
</script>