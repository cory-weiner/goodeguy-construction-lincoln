<template>
  <div>
    <!-- Hero -->
    <section class="relative bg-hunter-700 overflow-hidden">
      <img src="/images/kitchen-remodel-wide.jpg" alt="Beautiful kitchen remodel by GoodeGuy Construction in Lincoln NE" class="absolute inset-0 w-full h-full object-cover opacity-30" width="800" height="533" loading="eager" />
      <div class="relative max-w-7xl mx-auto px-4 py-16 md:py-20">
        <p class="font-body text-sand-400 text-sm uppercase tracking-widest mb-2">Lincoln, NE Home Remodeling</p>
        <h1 class="font-heading text-5xl md:text-7xl text-white leading-none">No Games. No Gimmicks.<br/>No "Gotchas."</h1>
        <p class="font-body text-gray-200 text-lg mt-4 max-w-xl">Over 35 years of expert home remodeling. Transform your living space into something amazing without having to move.</p>
        <div class="flex flex-wrap gap-3 mt-6">
          <NuxtLink to="/contact" class="btn-primary">Get a Free Quote</NuxtLink>
          <NuxtLink to="/services" class="btn-secondary border-white text-white hover:bg-white hover:text-hunter-700">Our Services</NuxtLink>
        </div>
      </div>
    </section>

    <!-- Trust Badges -->
    <section class="bg-sand-50 border-b border-sand-100">
      <div class="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div v-for="badge in badges" :key="badge.label">
          <p class="font-heading text-3xl text-hunter-600">{{ badge.value }}</p>
          <p class="font-body text-sm text-gray-600 mt-1">{{ badge.label }}</p>
        </div>
      </div>
    </section>

    <!-- Services Overview -->
    <section class="max-w-7xl mx-auto px-4 py-14">
      <h2 class="section-heading text-center">Our Specialties</h2>
      <p class="section-subheading text-center mx-auto">From kitchens to basements, we handle every aspect of your remodeling project with precision and care.</p>
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
        <NuxtLink v-for="service in services" :key="service.slug" :to="`/services/${service.slug}`"
          class="group bg-white border border-gray-100 hover:border-hunter-600 transition-colors">
          <img :src="service.image" :alt="service.title + ' in Lincoln NE'" class="w-full h-48 object-cover" width="400" height="300" loading="lazy" />
          <div class="p-5">
            <h3 class="font-heading text-2xl text-hunter-600 group-hover:text-hunter-700">{{ service.title }}</h3>
            <p class="font-body text-sm text-gray-600 mt-2">{{ service.excerpt }}</p>
            <span class="inline-block mt-3 font-body text-xs font-semibold text-sand-500 uppercase tracking-wider">Learn More →</span>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- About Teaser -->
    <section class="bg-hunter-600">
      <div class="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 class="font-heading text-4xl md:text-5xl text-white">Your Trusted Partner in Lincoln, NE</h2>
          <p class="font-body text-gray-200 mt-4 leading-relaxed">At GoodeGuy Construction, we bring craftsmanship, reliability, and dedication to every project. We specialize in delivering exceptional residential construction services tailored to your needs. From home renovations to custom builds, we work hard to bring your vision to life with precision and care.</p>
          <div class="grid grid-cols-2 gap-4 mt-6">
            <div v-for="point in trustPoints" :key="point.title" class="bg-hunter-700/50 p-4">
              <h3 class="font-heading text-lg text-sand-400">{{ point.title }}</h3>
              <p class="font-body text-xs text-gray-300 mt-1">{{ point.desc }}</p>
            </div>
          </div>
        </div>
        <img src="/images/living-room-fireplace.jpg" alt="Stone fireplace living room remodel by GoodeGuy Construction" class="w-full h-80 object-cover" width="600" height="400" loading="lazy" />
      </div>
    </section>

    <!-- Gallery Preview -->
    <section class="max-w-7xl mx-auto px-4 py-14">
      <h2 class="section-heading text-center">Recent Projects</h2>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-3 mt-8">
        <img v-for="(img, i) in galleryPreview" :key="i" :src="img.src" :alt="img.alt"
          class="w-full h-52 object-cover hover:opacity-90 transition-opacity" width="400" height="300" loading="lazy" />
      </div>
      <div class="text-center mt-8">
        <NuxtLink to="/gallery" class="btn-primary">View Full Gallery</NuxtLink>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-sand-400">
      <div class="max-w-7xl mx-auto px-4 py-12 text-center">
        <h2 class="font-heading text-4xl md:text-5xl text-hunter-700">Let's Bring Your Project to Life</h2>
        <p class="font-body text-hunter-800 mt-3 max-w-xl mx-auto">Ready to start your next construction project? Contact us today for a free consultation.</p>
        <div class="flex flex-wrap justify-center gap-3 mt-6">
          <a href="tel:4024356893" class="btn-primary bg-hunter-700 hover:bg-hunter-800">Call (402) 435-6893</a>
          <NuxtLink to="/contact" class="btn-secondary border-hunter-700 text-hunter-700 hover:bg-hunter-700 hover:text-white">Request a Quote</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Home Remodeling & General Contracting in Lincoln, NE',
  meta: [
    { name: 'description', content: 'GoodeGuy Construction offers expert home remodeling & general contracting in Lincoln, NE. Kitchen, bathroom, basement remodeling & home additions. 35+ years experience. Call (402) 435-6893.' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: 'GoodeGuy Construction',
        description: 'Expert home remodeling and general contracting in Lincoln, NE.',
        telephone: '(402) 435-6893',
        email: 'sgoode@goodeguyconstruction.com',
        address: { '@type': 'PostalAddress', addressLocality: 'Lincoln', addressRegion: 'NE', addressCountry: 'US' },
        openingHours: 'Mo-Fr 08:00-17:00',
        areaServed: ['Lincoln', 'Syracuse', 'South Bend', 'Milford', 'Seward', 'Waverly', 'Eagle', 'Wahoo'],
      }),
    },
  ],
})

const badges = [
  { value: '35+', label: 'Years of Experience' },
  { value: '9', label: 'Communities Served' },
  { value: '100%', label: 'Customer Focused' },
  { value: '4', label: 'Core Specialties' },
]

const services = [
  { slug: 'kitchen-remodeling', title: 'Kitchen Remodeling', image: '/images/kitchen-island.jpg', excerpt: 'Transform your kitchen with custom cabinetry, countertops, and modern layouts.' },
  { slug: 'bathroom-remodeling', title: 'Bathroom Remodeling', image: '/images/bathroom-shiplap.jpg', excerpt: 'Create a relaxing retreat with updated fixtures, tile, and custom vanities.' },
  { slug: 'home-additions', title: 'Home Additions', image: '/images/hero-screened-porch.jpg', excerpt: 'Expand your living space with expertly built additions that blend seamlessly.' },
  { slug: 'basement-remodeling', title: 'Basement Remodeling', image: '/images/basement-framing.jpg', excerpt: 'Unlock your basement\'s potential with a fully finished living space.' },
]

const trustPoints = [
  { title: 'Experienced Pros', desc: 'Over 35 years of expertise in top-notch construction solutions.' },
  { title: 'Quality You Trust', desc: 'Premium materials and cutting-edge techniques for lasting value.' },
  { title: 'Customer-Centric', desc: 'Open communication throughout your project, every step of the way.' },
  { title: 'Local Experts', desc: 'Proudly serving Lincoln, NE with deep understanding of local needs.' },
]

const galleryPreview = [
  { src: '/images/dark-wood-kitchen.jpg', alt: 'Dark wood kitchen remodel' },
  { src: '/images/farmhouse-kitchen.jpg', alt: 'Farmhouse style kitchen' },
  { src: '/images/stone-fireplace.jpg', alt: 'Custom stone fireplace' },
  { src: '/images/grey-kitchen.jpg', alt: 'Modern grey kitchen remodel' },
  { src: '/images/kitchen-sink-detail.jpg', alt: 'Kitchen sink with herringbone backsplash' },
  { src: '/images/white-kitchen.jpg', alt: 'White and grey kitchen renovation' },
]
</script>
