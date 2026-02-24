<template>
  <div>
    <!-- Hero -->
    <section class="bg-hunter-700">
      <div class="max-w-7xl mx-auto px-4 py-12">
        <p class="font-body text-sand-400 text-sm uppercase tracking-widest">About Us</p>
        <h1 class="font-heading text-5xl md:text-6xl text-white mt-1">Building Trust Since 1989</h1>
        <p class="font-body text-gray-300 mt-3 max-w-2xl">Over 35 years of transforming Lincoln homes with craftsmanship, reliability, and a commitment to doing things the right way.</p>
      </div>
    </section>

    <!-- Story -->
    <section class="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 class="section-heading">No Games. No Gimmicks. No "Gotchas."</h2>
        <p class="font-body text-gray-600 mt-4 leading-relaxed">At GoodeGuy Construction, we bring craftsmanship, reliability, and dedication to every project. Based in Lincoln, NE, we specialize in delivering exceptional residential construction services tailored to your needs.</p>
        <p class="font-body text-gray-600 mt-3 leading-relaxed">From home renovations to custom builds, we work hard to bring your vision to life with precision and care. Our remodeling contractors are prepared to help with home additions, kitchen remodeling, bathroom remodeling, and general interior remodeling.</p>
        <p class="font-body text-gray-600 mt-3 leading-relaxed">We can assess your needs, provide you with access to high-quality products, and do everything in our power to make sure that you get fantastic results.</p>
      </div>
      <img src="/images/hero-screened-porch.jpg" alt="Screened porch addition by GoodeGuy Construction" class="w-full h-80 object-cover" width="600" height="400" loading="lazy" />
    </section>

    <!-- Values -->
    <section class="bg-sand-50">
      <div class="max-w-7xl mx-auto px-4 py-14">
        <h2 class="section-heading text-center">Why Choose GoodeGuy</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          <div v-for="value in values" :key="value.title" class="bg-white p-6 border-t-4 border-hunter-600">
            <h3 class="font-heading text-xl text-hunter-600">{{ value.title }}</h3>
            <p class="font-body text-sm text-gray-600 mt-2 leading-relaxed">{{ value.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Full-service -->
    <section class="max-w-7xl mx-auto px-4 py-14">
      <h2 class="section-heading text-center">Let Us Handle Every Aspect of Your Project</h2>
      <p class="section-subheading text-center mx-auto">We can handle every aspect of your remodel, from demolition to the finishing touches.</p>
      <ul class="grid md:grid-cols-2 lg:grid-cols-3 gap-3 mt-8">
        <li v-for="item in capabilities" :key="item" class="flex items-start gap-2 font-body text-sm text-gray-700">
          <span class="text-hunter-600 font-bold mt-0.5">✓</span>
          {{ item }}
        </li>
      </ul>
    </section>

    <!-- CTA -->
    <section class="bg-hunter-600">
      <div class="max-w-7xl mx-auto px-4 py-10 text-center">
        <h2 class="font-heading text-4xl text-white">Ready to Transform Your Home?</h2>
        <p class="font-body text-gray-200 mt-2">Give us a call or request a free quote today.</p>
        <div class="flex flex-wrap justify-center gap-3 mt-5">
          <a href="tel:4024356893" class="btn-primary bg-sand-400 text-hunter-700 hover:bg-sand-300">Call (402) 435-6893</a>
          <NuxtLink to="/contact" class="btn-secondary border-white text-white hover:bg-white hover:text-hunter-700">Request a Quote</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'About Us',
  meta: [
    { name: 'description', content: 'GoodeGuy Construction has served Lincoln, NE for over 35 years. Our experienced team delivers kitchen, bathroom, basement remodeling and home additions with quality you can trust.' },
  ],
})

const values = [
  { title: 'Experienced Professionals', desc: 'Over 35 years of expertise in delivering top-notch construction solutions, backed by a team committed to quality, precision, and exceptional craftsmanship in every project.' },
  { title: 'Quality You Can Trust', desc: 'We use premium materials and cutting-edge techniques to deliver exceptional durability, style, and lasting value in every project we take on.' },
  { title: 'Customer-Centric Approach', desc: 'Your satisfaction is our priority. We ensure open communication throughout the project to keep you informed and engaged every step of the way.' },
  { title: 'Local Experts', desc: 'Proudly serving Lincoln, NE, with a deep understanding of the area\'s unique needs. We tailor our services to address local challenges and preferences.' },
]

const capabilities = [
  'Removing old appliances and installing new ones',
  'Demolishing walls to make more room',
  'Drywall installation',
  'Brand-new flooring of any type',
  'Interior painting',
  'Custom cabinetry and countertops',
  'Tile and backsplash installation',
  'Plumbing and fixture upgrades',
  'Electrical work and lighting',
  'Structural modifications and load-bearing walls',
  'Custom built-in shelving and storage',
  'Window and door installation',
]
</script>
