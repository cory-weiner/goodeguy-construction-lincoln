<template>
  <div>
    <section class="bg-hunter-700">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <p class="font-body text-sand-400 text-sm uppercase tracking-widest">Our Work</p>
        <h1 class="font-heading text-5xl md:text-6xl text-white mt-1">Project Gallery</h1>
        <p class="font-body text-gray-300 mt-3 max-w-2xl">Browse photos of our completed projects. Every kitchen, bathroom, and living space reflects our commitment to quality craftsmanship.</p>
      </div>
    </section>

    <!-- Filter -->
    <section class="max-w-7xl mx-auto px-4 pt-10">
      <div class="flex flex-wrap gap-2">
        <button v-for="cat in categories" :key="cat" @click="activeCategory = cat"
          class="font-body text-sm font-medium px-4 py-2 transition-colors"
          :class="activeCategory === cat ? 'bg-hunter-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'">
          {{ cat }}
        </button>
      </div>
    </section>

    <!-- Gallery Grid -->
    <section class="max-w-7xl mx-auto px-4 py-8">
      <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
        <div v-for="(photo, i) in filteredPhotos" :key="i" class="group relative overflow-hidden">
          <img :src="photo.src" :alt="photo.alt" class="w-full h-56 md:h-64 object-cover group-hover:scale-105 transition-transform duration-300" width="400" height="300" loading="lazy" />
          <div class="absolute inset-0 bg-hunter-700/0 group-hover:bg-hunter-700/40 transition-colors flex items-end">
            <p class="font-body text-sm text-white p-3 opacity-0 group-hover:opacity-100 transition-opacity">{{ photo.alt }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-sand-50">
      <div class="max-w-7xl mx-auto px-4 py-10 text-center">
        <h2 class="font-heading text-4xl text-hunter-600">Want Results Like These?</h2>
        <p class="font-body text-gray-600 mt-2">Contact us to discuss your project and get a free estimate.</p>
        <NuxtLink to="/contact" class="btn-primary mt-4">Get Started</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Project Gallery',
  meta: [
    { name: 'description', content: 'View completed projects by GoodeGuy Construction in Lincoln, NE. Kitchen remodels, bathroom renovations, home additions, and basement finishes.' },
  ],
})

const activeCategory = ref('All')
const categories = ['All', 'Kitchens', 'Bathrooms', 'Living Spaces']

const photos = [
  { src: '/images/kitchen-remodel-wide.jpg', alt: 'Open concept kitchen with island and wood floors', category: 'Kitchens' },
  { src: '/images/kitchen-remodel-angle.jpg', alt: 'Kitchen remodel with custom range hood', category: 'Kitchens' },
  { src: '/images/kitchen-island.jpg', alt: 'Modern kitchen island with pendant lighting', category: 'Kitchens' },
  { src: '/images/dark-wood-kitchen.jpg', alt: 'Dark wood kitchen with black pendant lights', category: 'Kitchens' },
  { src: '/images/farmhouse-kitchen.jpg', alt: 'Farmhouse kitchen with white island', category: 'Kitchens' },
  { src: '/images/grey-kitchen.jpg', alt: 'Grey kitchen with quartz countertops', category: 'Kitchens' },
  { src: '/images/kitchen-backsplash.jpg', alt: 'Kitchen with herringbone tile backsplash', category: 'Kitchens' },
  { src: '/images/kitchen-granite.jpg', alt: 'Kitchen with granite countertops', category: 'Kitchens' },
  { src: '/images/kitchen-sink-detail.jpg', alt: 'Farmhouse sink with herringbone backsplash', category: 'Kitchens' },
  { src: '/images/white-kitchen.jpg', alt: 'White and grey galley kitchen remodel', category: 'Kitchens' },
  { src: '/images/bathroom-shiplap.jpg', alt: 'Bathroom with shiplap walls and hex tile', category: 'Bathrooms' },
  { src: '/images/living-room-fireplace.jpg', alt: 'Living room with custom stone fireplace', category: 'Living Spaces' },
  { src: '/images/stone-fireplace.jpg', alt: 'Corner stone fireplace renovation', category: 'Living Spaces' },
  { src: '/images/hero-screened-porch.jpg', alt: 'Screened porch with vaulted wood ceiling', category: 'Living Spaces' },
  { src: '/images/basement-framing.jpg', alt: 'Basement framing and construction', category: 'Living Spaces' },
]

const filteredPhotos = computed(() =>
  activeCategory.value === 'All' ? photos : photos.filter(p => p.category === activeCategory.value)
)
</script>
