<template>
  <header class="bg-white border-b border-gray-100 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4">
      <!-- Top bar -->
      <div class="hidden md:flex items-center justify-end gap-6 py-2 text-sm text-gray-500 border-b border-gray-100">
        <a href="tel:4024356893" class="hover:text-hunter-600 transition-colors">(402) 435-6893</a>
        <span>Mon–Fri: 8AM–5PM</span>
        <span>Lincoln, NE</span>
      </div>
      <!-- Main nav -->
      <div class="flex items-center justify-between py-3">
        <NuxtLink to="/" class="flex items-center gap-2">
          <div class="w-10 h-10 bg-hunter-600 flex items-center justify-center">
            <span class="text-white font-heading text-xl">GG</span>
          </div>
          <div>
            <span class="font-heading text-2xl text-hunter-600 leading-none block">GoodeGuy</span>
            <span class="font-body text-xs text-sand-500 uppercase tracking-widest">Construction</span>
          </div>
        </NuxtLink>
        <nav class="hidden lg:flex items-center gap-1">
          <NuxtLink v-for="item in navItems" :key="item.to" :to="item.to"
            class="font-body text-sm font-medium text-gray-700 px-3 py-2 hover:text-hunter-600 transition-colors"
            active-class="text-hunter-600">
            {{ item.label }}
          </NuxtLink>
          <NuxtLink to="/contact" class="btn-primary ml-3 text-xs py-2 px-4">Free Quote</NuxtLink>
        </nav>
        <button @click="mobileOpen = !mobileOpen" class="lg:hidden p-2 text-gray-700" aria-label="Toggle menu">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path v-if="!mobileOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
    </div>
    <!-- Mobile menu -->
    <div v-if="mobileOpen" class="lg:hidden bg-white border-t border-gray-100">
      <nav class="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
        <NuxtLink v-for="item in navItems" :key="item.to" :to="item.to"
          class="font-body text-sm font-medium text-gray-700 px-3 py-2 hover:text-hunter-600 hover:bg-gray-50 transition-colors"
          @click="mobileOpen = false">
          {{ item.label }}
        </NuxtLink>
        <a href="tel:4024356893" class="font-body text-sm font-semibold text-hunter-600 px-3 py-2 mt-2">(402) 435-6893</a>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
const mobileOpen = ref(false)
const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Areas We Serve', to: '/areas-we-serve' },
  { label: 'Contact', to: '/contact' },
]
</script>
