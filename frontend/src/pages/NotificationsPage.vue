<template>
  <div class="min-h-screen bg-[#f8f2eb] p-6">
    <div class="mx-auto max-w-7xl rounded-[28px] border border-gray-100 bg-white p-6 shadow-sm">
      <h1 class="text-2xl font-semibold">Notifications</h1>
      <p class="mt-2 text-sm text-gray-500">Low stock, sales alerts, and order updates.</p>
      <div class="mt-6 space-y-3">
        <div v-for="notification in notifications" :key="notification._id" class="rounded-2xl border border-gray-100 p-4">
          <h2 class="font-semibold">{{ notification.title }}</h2>
          <p class="mt-1 text-sm text-gray-500">{{ notification.message }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import axios from 'axios';

const notifications = ref([]);

onMounted(async () => {
  const { data } = await axios.get('/api/notifications', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
  notifications.value = data;
});
</script>