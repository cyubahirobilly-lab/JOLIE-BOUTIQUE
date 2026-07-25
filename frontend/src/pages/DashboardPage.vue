<template>
  <div class="min-h-screen bg-[#f8f2eb] p-6">
    <div class="mx-auto max-w-7xl">
      <div class="mb-6 flex flex-col gap-4 rounded-[28px] border border-rose/20 bg-white p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p class="text-sm uppercase tracking-[0.3em] text-rose">Jolie Boutique</p>
          <h1 class="text-3xl font-semibold">Executive Dashboard</h1>
          <p class="mt-2 text-sm text-gray-500">Luxury inventory and sales overview for your fashion house.</p>
        </div>
        <div class="flex gap-3">
          <button class="rounded-xl border border-gray-200 px-4 py-2">Export</button>
          <button class="rounded-xl bg-rose px-4 py-2 text-white">+ New Sale</button>
        </div>
      </div>

      <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Products" :value="summary.products" />
        <StatCard title="Total Revenue" :value="`$${summary.revenue.toLocaleString()}`" />
        <StatCard title="Today Sales" :value="summary.orders" />
        <StatCard title="Low Stock" :value="summary.lowStock" />
      </div>

      <div class="mt-6 grid gap-6 xl:grid-cols-3">
        <div class="rounded-[24px] border border-gray-100 bg-white p-6 shadow-sm xl:col-span-2">
          <h2 class="text-lg font-semibold">Monthly Sales</h2>
          <canvas ref="salesChart" class="mt-4 h-64"></canvas>
        </div>
        <div class="rounded-[24px] border border-gray-100 bg-white p-6 shadow-sm">
          <h2 class="text-lg font-semibold">Inventory Status</h2>
          <canvas ref="inventoryChart" class="mt-4 h-64"></canvas>
        </div>
      </div>

      <div class="mt-6 grid gap-6 xl:grid-cols-2">
        <div class="rounded-[24px] border border-gray-100 bg-white p-6 shadow-sm">
          <h2 class="text-lg font-semibold">Top Categories</h2>
          <canvas ref="categoryChart" class="mt-4 h-64"></canvas>
        </div>
        <div class="rounded-[24px] border border-gray-100 bg-white p-6 shadow-sm">
          <h2 class="text-lg font-semibold">Recent Transactions</h2>
          <ul class="mt-4 space-y-3">
            <li v-for="item in transactions" :key="item.id" class="flex items-center justify-between rounded-xl bg-[#fbf5ef] px-4 py-3">
              <span>{{ item.label }}</span>
              <span class="font-semibold text-rose">{{ item.value }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import axios from 'axios';
import Chart from 'chart.js/auto';

const summary = ref({ revenue: 0, orders: 0, products: 0, lowStock: 0 });
const transactions = ref([
  { id: 1, label: 'Customer purchase', value: '$480' },
  { id: 2, label: 'Supplier restock', value: '$1,250' },
  { id: 3, label: 'Refund processed', value: '$90' },
]);
const salesChart = ref(null);
const inventoryChart = ref(null);
const categoryChart = ref(null);

const fetchSummary = async () => {
  const { data } = await axios.get('/api/reports/summary', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
  summary.value = data;
};

onMounted(async () => {
  await fetchSummary();
  new Chart(salesChart.value, { type: 'line', data: { labels: ['Jan','Feb','Mar','Apr','May','Jun'], datasets: [{ label: 'Sales', data: [180, 220, 310, 260, 340, 420], borderColor: '#c98f72', tension: 0.4 }] } });
  new Chart(inventoryChart.value, { type: 'doughnut', data: { labels: ['Available','Low Stock','Unavailable'], datasets: [{ data: [60, 25, 15], backgroundColor: ['#c98f72', '#f3d8c4', '#1f1f1f'] }] } });
  new Chart(categoryChart.value, { type: 'bar', data: { labels: ['Dresses','Shoes','Bags','Accessories'], datasets: [{ label: 'Units', data: [24, 17, 13, 9], backgroundColor: ['#c98f72', '#f3d8c4', '#1f1f1f', '#e7c5aa'] }] } });
});
</script>

<script>
export default {
  components: {
    StatCard: {
      props: ['title', 'value'],
      template: '<div class="rounded-[24px] border border-gray-100 bg-white p-5 shadow-sm"><p class="text-sm text-gray-500">{{ title }}</p><p class="mt-2 text-2xl font-semibold">{{ value }}</p></div>'
    }
  }
};
</script>