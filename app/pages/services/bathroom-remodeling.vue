<template>
  <div>
    <section class="bg-hunter-700">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <p class="font-body text-sand-400 text-sm uppercase tracking-widest">Services</p>
        <h1 class="font-heading text-5xl md:text-6xl text-white mt-1">Bathroom Remodeling</h1>
        <p class="font-body text-gray-300 mt-3 max-w-2xl">Create a relaxing retreat with updated fixtures, tile work, and thoughtful design.</p>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-start">
      <div>
        <h2 class="section-heading">Your Personal Retreat</h2>
        <p class="font-body text-gray-600 mt-4 leading-relaxed">A well-designed bathroom is one of the most impactful upgrades you can make to your home. Whether you're refreshing a guest bath or completely reimagining your master suite, GoodeGuy Construction delivers beautiful, functional results.</p>
        <p class="font-body text-gray-600 mt-3 leading-relaxed">Our team handles everything from plumbing rough-ins to the final grout line. We work with you to select the perfect tile, vanity, fixtures, and finishes that match your style and budget.</p>
        <h3 class="font-heading text-2xl text-hunter-600 mt-8">What We Offer</h3>
        <ul class="mt-3 space-y-2">
          <li v-for="item in capabilities" :key="item" class="flex items-start gap-2 font-body text-sm text-gray-700">
            <span class="text-hunter-600 font-bold mt-0.5">✓</span>{{ item }}
          </li>
        </ul>
        <NuxtLink to="/contact" class="btn-primary mt-8">Get a Free Bathroom Estimate</NuxtLink>
      </div>
      <div>
        <img src="/images/bathroom-shiplap.jpg" alt="Bathroom remodel with shiplap walls and hex tile" class="w-full h-96 object-cover" width="600" height="500" loading="lazy" />
      </div>
    </section>

    <section class="bg-sand-50">
      <div class="max-w-7xl mx-auto px-4 py-10 text-center">
        <h2 class="font-heading text-4xl text-hunter-600">Ready to Upgrade Your Bathroom?</h2>
        <p class="font-body text-gray-600 mt-2">Contact us for a free consultation and estimate.</p>
        <a href="tel:4024356893" class="btn-primary mt-4">Call (402) 435-6893</a>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Bathroom Remodeling',
  meta: [
    { name: 'description', content: 'Professional bathroom remodeling in Lincoln, NE. Custom tile, vanities, walk-in showers, and complete bath renovations by GoodeGuy Construction. Call (402) 435-6893.' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Service', name: 'Bathroom Remodeling', description: 'Professional bathroom remodeling services in Lincoln, NE.', provider: { '@type': 'LocalBusiness', name: 'GoodeGuy Construction' }, areaServed: { '@type': 'City', name: 'Lincoln, NE' } }),
    },
  ],
})

const capabilities = [
  'Custom tile and stone work',
  'Walk-in shower conversions',
  'Soaking tub installation',
  'Modern vanity and mirror installation',
  'Shiplap and accent walls',
  'Heated flooring systems',
  'Plumbing fixture upgrades',
  'Ventilation and exhaust improvements',
  'ADA-accessible modifications',
  'Custom storage and linen closets',
]
</script>
