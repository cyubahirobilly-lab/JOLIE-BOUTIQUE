<template>
  <div class="min-h-screen bg-[#f8f2eb] p-6">
    <div class="mx-auto max-w-7xl space-y-6">
      <div class="rounded-[28px] border border-gray-100 bg-white p-6 shadow-sm">
        <p class="text-sm uppercase tracking-[0.3em] text-rose">Employee Workspace</p>
        <h1 class="mt-2 text-3xl font-semibold">Welcome, {{ userName }}</h1>
        <p class="mt-2 text-sm text-gray-500">You can manage inventory updates and store activity from here.</p>
      </div>

      <div class="grid gap-4 md:grid-cols-3">
        <div class="rounded-[24px] border border-gray-100 bg-white p-5 shadow-sm">
          <h2 class="font-semibold">Inventory Tasks</h2>
          <p class="mt-2 text-sm text-gray-500">Review stock levels and update product availability.</p>
        </div>
        <div class="rounded-[24px] border border-gray-100 bg-white p-5 shadow-sm">
          <h2 class="font-semibold">POS Support</h2>
          <p class="mt-2 text-sm text-gray-500">Assist with quick sales and customer checkout.</p>
        </div>
        <div class="rounded-[24px] border border-gray-100 bg-white p-5 shadow-sm">
          <h2 class="font-semibold">Notifications</h2>
          <p class="mt-2 text-sm text-gray-500">Stay updated on low stock and daily store alerts.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const user = JSON.parse(localStorage.getItem('user') || '{}');
const userName = computed(() => user.fullName || 'Employee');
</script>
