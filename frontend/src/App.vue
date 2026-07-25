<template>
  <div class="min-h-screen bg-[#f8f2eb] text-charcoal">
    <MainLayout v-if="route.path !== '/login'" />
    <router-view v-else />
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
import MainLayout from './layouts/MainLayout.vue';

const route = useRoute();
</script>
