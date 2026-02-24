<template>
  <div>
    <section class="bg-hunter-700">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <p class="font-body text-sand-400 text-sm uppercase tracking-widest">Services</p>
        <h1 class="font-heading text-5xl md:text-6xl text-white mt-1">Home Additions</h1>
        <p class="font-body text-gray-300 mt-3 max-w-2xl">Expand your living space with expertly built additions that blend seamlessly with your existing home.</p>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-start">
      <div>
        <h2 class="section-heading">More Space, Same Home</h2>
        <p class="font-body text-gray-600 mt-4 leading-relaxed">You don't have to move to get your dream home. Whether your family is growing, you need a dedicated home office, or you've always wanted a screened-in porch, GoodeGuy Construction can make it happen.</p>
        <p class="font-body text-gray-600 mt-3 leading-relaxed">Our experienced team manages every phase of your addition — from permits and foundation work to framing, finishing, and final inspection. We ensure your new space integrates perfectly with your home's existing architecture and systems.</p>
        <h3 class="font-heading text-2xl text-hunter-600 mt-8">Addition Types</h3>
        <ul class="mt-3 space-y-2">
          <li v-for="item in types" :key="item" class="flex items-start gap-2 font-body text-sm text-gray-700">
            <span class="text-hunter-600 font-bold mt-0.5">✓</span>{{ item }}
          </li>
        </ul>
        <NuxtLink to="/contact" class="btn-primary mt-8">Discuss Your Addition</NuxtLink>
      </div>
      <div>
        <img src="/images/hero-screened-porch.jpg" alt="Screened porch addition with vaulted ceiling" class="w-full h-96 object-cover" width="600" height="500" loading="lazy" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Home Additions',
  meta: [
    { name: 'description', content: 'Home additions in Lincoln, NE by GoodeGuy Construction. Screened porches, extra bedrooms, expanded living areas. 35+ years experience. Call (402) 435-6893.' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Service', name: 'Home Additions', description: 'Custom home additions in Lincoln, NE.', provider: { '@type': 'LocalBusiness', name: 'GoodeGuy Construction' }, areaServed: { '@type': 'City', name: 'Lincoln, NE' } }),
    },
  ],
})

const types = [
  'Screened and covered porches',
  'Extra bedrooms and bathrooms',
  'Expanded living and family rooms',
  'Sunrooms and four-season rooms',
  'Home office additions',
  'Garage conversions and expansions',
  'Second-story additions',
  'In-law suites and guest quarters',
]
</script>
