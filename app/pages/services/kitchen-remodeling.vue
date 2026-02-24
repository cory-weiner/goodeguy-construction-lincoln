<template>
  <div>
    <section class="bg-hunter-700">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <p class="font-body text-sand-400 text-sm uppercase tracking-widest">Services</p>
        <h1 class="font-heading text-5xl md:text-6xl text-white mt-1">Kitchen Remodeling</h1>
        <p class="font-body text-gray-300 mt-3 max-w-2xl">Transform your kitchen into the heart of your home with expert craftsmanship and premium materials.</p>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-start">
      <div>
        <h2 class="section-heading">Create Your Dream Kitchen</h2>
        <p class="font-body text-gray-600 mt-4 leading-relaxed">Your kitchen is where meals are prepared, families gather, and memories are made. At GoodeGuy Construction, we understand the importance of a well-designed kitchen that balances aesthetics with functionality.</p>
        <p class="font-body text-gray-600 mt-3 leading-relaxed">Our experienced team works closely with you to design a kitchen that reflects your style and meets your needs. Whether you're looking for a modern open-concept layout, a classic farmhouse feel, or something uniquely yours, we bring your vision to life.</p>
        <h3 class="font-heading text-2xl text-hunter-600 mt-8">What We Handle</h3>
        <ul class="mt-3 space-y-2">
          <li v-for="item in capabilities" :key="item" class="flex items-start gap-2 font-body text-sm text-gray-700">
            <span class="text-hunter-600 font-bold mt-0.5">✓</span>{{ item }}
          </li>
        </ul>
        <NuxtLink to="/contact" class="btn-primary mt-8">Get a Free Kitchen Estimate</NuxtLink>
      </div>
      <div class="space-y-4">
        <img src="/images/kitchen-remodel-wide.jpg" alt="Open concept kitchen remodel with island" class="w-full h-64 object-cover" width="600" height="400" loading="lazy" />
        <img src="/images/kitchen-remodel-angle.jpg" alt="Kitchen remodel with wood range hood" class="w-full h-64 object-cover" width="600" height="400" loading="lazy" />
        <img src="/images/dark-wood-kitchen.jpg" alt="Dark wood kitchen with pendant lights" class="w-full h-64 object-cover" width="600" height="400" loading="lazy" />
      </div>
    </section>

    <!-- Tips / Blog-style content -->
    <section class="bg-sand-50">
      <div class="max-w-7xl mx-auto px-4 py-14">
        <h2 class="section-heading text-center">Kitchen Remodeling Tips</h2>
        <p class="section-subheading text-center mx-auto">Expert insights to help you plan your kitchen renovation.</p>
        <div class="grid md:grid-cols-3 gap-6 mt-8">
          <div v-for="tip in tips" :key="tip.title" class="bg-white p-6">
            <h3 class="font-heading text-xl text-hunter-600">{{ tip.title }}</h3>
            <p class="font-body text-sm text-gray-600 mt-2 leading-relaxed">{{ tip.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Kitchen Remodeling',
  meta: [
    { name: 'description', content: 'Expert kitchen remodeling in Lincoln, NE by GoodeGuy Construction. Custom cabinetry, countertops, modern layouts. 35+ years experience. Free estimates. Call (402) 435-6893.' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Service', name: 'Kitchen Remodeling', description: 'Expert kitchen remodeling services in Lincoln, NE.', provider: { '@type': 'LocalBusiness', name: 'GoodeGuy Construction' }, areaServed: { '@type': 'City', name: 'Lincoln, NE' } }),
    },
  ],
})

const capabilities = [
  'Custom cabinetry design and installation',
  'Premium countertop selection and fitting',
  'Removing old appliances and installing new ones',
  'Demolishing walls to create open-concept layouts',
  'Tile backsplash installation',
  'Hardwood, tile, and luxury vinyl flooring',
  'Plumbing and fixture upgrades',
  'Electrical work and recessed lighting',
  'Island and breakfast bar construction',
  'Pantry design and organization',
]

const tips = [
  { title: 'Plan Your Layout', desc: 'The work triangle between your sink, stove, and refrigerator is key to an efficient kitchen. Consider how you move through the space while cooking.' },
  { title: 'Invest in Storage', desc: 'Maximize your cabinet space with pull-out shelves, lazy Susans, and custom organizers. A well-organized kitchen makes daily life easier.' },
  { title: 'Choose Durable Materials', desc: 'Select countertops and flooring that can withstand daily use. Quartz, granite, and quality hardwood offer both beauty and longevity.' },
]
</script>
