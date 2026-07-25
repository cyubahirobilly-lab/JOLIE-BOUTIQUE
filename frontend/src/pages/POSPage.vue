<template>
  <div class="min-h-screen bg-[#f8f2eb] p-6">
    <div class="mx-auto max-w-7xl rounded-[28px] border border-gray-100 bg-white p-6 shadow-sm">
      <h1 class="text-2xl font-semibold">Point of Sale</h1>
      <p class="mt-2 text-sm text-gray-500">Fast checkout with cart, discounts, and payment methods.</p>
      <div class="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div class="rounded-2xl border border-gray-100 p-4">
          <div class="flex gap-3">
            <input class="w-full rounded-xl border border-gray-200 px-3 py-2" placeholder="Scan barcode or search item" />
            <button class="rounded-xl bg-rose px-4 py-2 text-white">Add</button>
          </div>
          <div class="mt-4 space-y-3">
            <div class="flex items-center justify-between rounded-xl bg-[#fbf5ef] px-4 py-3">
              <span>Elegant Dress</span>
              <span>$180</span>
            </div>
            <div class="flex items-center justify-between rounded-xl bg-[#fbf5ef] px-4 py-3">
              <span>Leather Bag</span>
              <span>$240</span>
            </div>
          </div>
        </div>
        <div class="rounded-2xl border border-gray-100 p-4">
          <h2 class="font-semibold">Current Cart</h2>
          <div class="mt-4 space-y-3">
            <div class="flex items-center justify-between text-sm">
              <span>Elegant Dress x1</span>
              <span>$180</span>
            </div>
            <div class="flex items-center justify-between text-sm">
              <span>Leather Bag x1</span>
              <span>$240</span>
            </div>
          </div>
          <div class="mt-6 rounded-2xl bg-[#fbf5ef] p-4">
            <p class="text-sm text-gray-500">Subtotal</p>
            <p class="text-2xl font-semibold">$420</p>
            <button class="mt-4 w-full rounded-xl bg-charcoal px-4 py-2 text-white">Checkout</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>