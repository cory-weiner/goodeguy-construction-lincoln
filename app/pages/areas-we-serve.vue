<template>
  <div>
    <section class="bg-hunter-700">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <p class="font-body text-sand-400 text-sm uppercase tracking-widest">Service Area</p>
        <h1 class="font-heading text-5xl md:text-6xl text-white mt-1">Areas We Serve</h1>
        <p class="font-body text-gray-300 mt-3 max-w-2xl">GoodeGuy Construction proudly serves Lincoln and surrounding communities across Southeast Nebraska.</p>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 py-14">
      <div class="grid md:grid-cols-2 gap-10">
        <div>
          <h2 class="section-heading">Serving Southeast Nebraska</h2>
          <p class="font-body text-gray-600 mt-4 leading-relaxed">Based in Lincoln, NE, our team travels throughout the surrounding region to deliver the same quality craftsmanship our customers have trusted for over 35 years. No matter where you are in our service area, you'll get the same hands-on attention and professional results.</p>
          <div class="grid grid-cols-2 gap-3 mt-8">
            <div v-for="area in areas" :key="area" class="bg-sand-50 p-4 border-l-4 border-hunter-600">
              <span class="font-heading text-lg text-hunter-600">{{ area }}</span>
            </div>
          </div>
        </div>
        <div class="bg-gray-100 flex items-center justify-center p-8">
          <div class="text-center">
            <p class="font-heading text-6xl text-hunter-600">9</p>
            <p class="font-body text-gray-600 mt-2">Communities Served</p>
            <p class="font-body text-sm text-gray-500 mt-4 max-w-xs">Don't see your town listed? Give us a call — we may still be able to help with your project.</p>
            <a href="tel:4024356893" class="btn-primary mt-4">Call (402) 435-6893</a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Areas We Serve',
  meta: [
    { name: 'description', content: 'GoodeGuy Construction serves Lincoln, Syracuse, South Bend, Milford, Dwight, Seward, Waverly, Eagle, and Wahoo, NE. Quality home remodeling across Southeast Nebraska.' },
  ],
})

const areas = [
  'Lincoln', 'Syracuse', 'South Bend', 'Milford',
  'Dwight', 'Seward', 'Waverly', 'Eagle', 'Wahoo',
]
</script>
