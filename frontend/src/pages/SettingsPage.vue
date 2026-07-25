<template>
  <div class="min-h-screen bg-[#f8f2eb] p-6">
    <div class="mx-auto max-w-7xl rounded-[28px] border border-gray-100 bg-white p-6 shadow-sm">
      <h1 class="text-2xl font-semibold">Settings</h1>
      <p class="mt-2 text-sm text-gray-500">Configure security, localization, and theme preferences.</p>
      <div class="mt-6 grid gap-4 md:grid-cols-2">
        <div class="rounded-2xl border border-gray-100 p-4">
          <h2 class="font-semibold">Localization</h2>
          <p class="mt-2 text-sm text-gray-500">English, French, and Kinyarwanda support included.</p>
        </div>
        <div class="rounded-2xl border border-gray-100 p-4">
          <h2 class="font-semibold">Security</h2>
          <p class="mt-2 text-sm text-gray-500">JWT-based auth, rate limiting, and password hashing enabled.</p>
        </div>
      </div>
    </div>
  </div>
</template>