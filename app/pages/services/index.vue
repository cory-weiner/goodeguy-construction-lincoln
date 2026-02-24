<template>
  <div>
    <!-- Hero -->
    <section class="bg-hunter-700">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <p class="font-body text-sand-400 text-sm uppercase tracking-widest">Our Services</p>
        <h1 class="font-heading text-5xl md:text-6xl text-white mt-1">Comprehensive Remodeling Solutions</h1>
        <p class="font-body text-gray-300 mt-3 max-w-2xl">Whether you're renovating your kitchen, updating a bathroom, adding living space, or finishing a basement — we do it all with expert craftsmanship.</p>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="max-w-7xl mx-auto px-4 py-14">
      <div class="space-y-12">
        <div v-for="(service, i) in services" :key="service.slug" class="grid md:grid-cols-2 gap-8 items-center" :class="{ 'md:[direction:rtl]': i % 2 === 1 }">
          <img :src="service.image" :alt="service.title + ' services in Lincoln NE'" class="w-full h-72 object-cover" :class="{ 'md:[direction:ltr]': i % 2 === 1 }" width="600" height="400" loading="lazy" />
          <div :class="{ 'md:[direction:ltr]': i % 2 === 1 }">
            <h2 class="font-heading text-4xl text-hunter-600">{{ service.title }}</h2>
            <p class="font-body text-gray-600 mt-3 leading-relaxed">{{ service.description }}</p>
            <NuxtLink :to="`/services/${service.slug}`" class="btn-primary mt-4">Learn More</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Full-service callout -->
    <section class="bg-sand-50">
      <div class="max-w-7xl mx-auto px-4 py-12 text-center">
        <h2 class="section-heading">Full-Service Remodeling</h2>
        <p class="section-subheading mx-auto text-center">We handle every aspect of your project — from demolition and structural work to the final coat of paint. One team, one vision, exceptional results.</p>
        <NuxtLink to="/contact" class="btn-primary mt-6">Get Your Free Estimate</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Services',
  meta: [
    { name: 'description', content: 'GoodeGuy Construction offers kitchen remodeling, bathroom remodeling, home additions, and basement remodeling in Lincoln, NE. 35+ years of expert craftsmanship.' },
  ],
})

const services = [
  {
    slug: 'kitchen-remodeling',
    title: 'Kitchen Remodeling',
    image: '/images/kitchen-remodel-wide.jpg',
    description: 'The kitchen is the heart of your home. Our expert team transforms outdated kitchens into beautiful, functional spaces with custom cabinetry, premium countertops, modern appliances, and thoughtful layouts designed for how you actually live.',
  },
  {
    slug: 'bathroom-remodeling',
    title: 'Bathroom Remodeling',
    image: '/images/bathroom-shiplap.jpg',
    description: 'From quick updates to complete overhauls, we create bathrooms that combine style and function. Custom tile work, modern vanities, walk-in showers, soaking tubs — we bring your vision to life with attention to every detail.',
  },
  {
    slug: 'home-additions',
    title: 'Home Additions',
    image: '/images/hero-screened-porch.jpg',
    description: 'Need more room? Our home additions are built to seamlessly integrate with your existing structure. Screened porches, extra bedrooms, expanded living areas — we add the space you need without compromising your home\'s character.',
  },
  {
    slug: 'basement-remodeling',
    title: 'Basement Remodeling',
    image: '/images/basement-framing.jpg',
    description: 'Unlock the full potential of your basement with a professional finish. We handle framing, insulation, drywall, flooring, electrical, and plumbing to transform your unused space into a family room, home theater, or guest suite.',
  },
]
</script>
