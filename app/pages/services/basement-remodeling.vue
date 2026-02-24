<template>
  <div>
    <section class="bg-hunter-700">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <p class="font-body text-sand-400 text-sm uppercase tracking-widest">Services</p>
        <h1 class="font-heading text-5xl md:text-6xl text-white mt-1">Basement Remodeling</h1>
        <p class="font-body text-gray-300 mt-3 max-w-2xl">Unlock the full potential of your basement with a professionally finished living space.</p>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-start">
      <div>
        <h2 class="section-heading">Transform Your Basement</h2>
        <p class="font-body text-gray-600 mt-4 leading-relaxed">Your unfinished basement represents hundreds of square feet of untapped potential. GoodeGuy Construction specializes in turning these raw spaces into comfortable, functional areas your family will love.</p>
        <p class="font-body text-gray-600 mt-3 leading-relaxed">From initial framing and insulation to drywall, flooring, electrical, and plumbing, our team handles every step of the process. We address moisture concerns, ensure proper ventilation, and build to code so your finished basement is safe, dry, and beautiful for years to come.</p>
        <h3 class="font-heading text-2xl text-hunter-600 mt-8">Basement Options</h3>
        <ul class="mt-3 space-y-2">
          <li v-for="item in options" :key="item" class="flex items-start gap-2 font-body text-sm text-gray-700">
            <span class="text-hunter-600 font-bold mt-0.5">✓</span>{{ item }}
          </li>
        </ul>
        <NuxtLink to="/contact" class="btn-primary mt-8">Get a Basement Estimate</NuxtLink>
      </div>
      <div class="space-y-4">
        <img src="/images/basement-framing.jpg" alt="Basement framing and construction" class="w-full h-64 object-cover" width="600" height="400" loading="lazy" />
        <img src="/images/living-room-fireplace.jpg" alt="Finished basement living room with stone fireplace" class="w-full h-64 object-cover" width="600" height="400" loading="lazy" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Basement Remodeling',
  meta: [
    { name: 'description', content: 'Professional basement remodeling in Lincoln, NE. Family rooms, home theaters, guest suites, and more. GoodeGuy Construction — 35+ years experience. Call (402) 435-6893.' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Service', name: 'Basement Remodeling', description: 'Professional basement remodeling and finishing services in Lincoln, NE.', provider: { '@type': 'LocalBusiness', name: 'GoodeGuy Construction' }, areaServed: { '@type': 'City', name: 'Lincoln, NE' } }),
    },
  ],
})

const options = [
  'Family and recreation rooms',
  'Home theater and media rooms',
  'Guest bedrooms with egress windows',
  'Home gym and fitness areas',
  'Wet bars and kitchenettes',
  'Home office and study areas',
  'Laundry room upgrades',
  'Bathroom installations',
  'Custom storage solutions',
]
</script>
