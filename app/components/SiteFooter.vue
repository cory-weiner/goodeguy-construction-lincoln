<template>
  <footer class="bg-hunter-700 text-white">
    <div class="max-w-7xl mx-auto px-4 py-12">
      <div class="grid md:grid-cols-4 gap-8">
        <!-- Brand -->
        <div>
          <div class="flex items-center gap-2 mb-4">
            <div class="w-10 h-10 bg-sand-400 flex items-center justify-center">
              <span class="text-hunter-700 font-heading text-xl">GG</span>
            </div>
            <div>
              <span class="font-heading text-2xl leading-none block">GoodeGuy</span>
              <span class="text-xs text-sand-300 uppercase tracking-widest">Construction</span>
            </div>
          </div>
          <p class="text-sm text-gray-300 leading-relaxed">
            No Games. No Gimmicks. No "Gotchas." Over 35 years of quality home remodeling in Lincoln, NE.
          </p>
        </div>
        <!-- Services -->
        <div>
          <h3 class="font-heading text-xl text-sand-400 mb-4">Services</h3>
          <ul class="space-y-2 text-sm text-gray-300">
            <li><NuxtLink to="/services/kitchen-remodeling" class="hover:text-white transition-colors">Kitchen Remodeling</NuxtLink></li>
            <li><NuxtLink to="/services/bathroom-remodeling" class="hover:text-white transition-colors">Bathroom Remodeling</NuxtLink></li>
            <li><NuxtLink to="/services/home-additions" class="hover:text-white transition-colors">Home Additions</NuxtLink></li>
            <li><NuxtLink to="/services/basement-remodeling" class="hover:text-white transition-colors">Basement Remodeling</NuxtLink></li>
          </ul>
        </div>
        <!-- Contact -->
        <div>
          <h3 class="font-heading text-xl text-sand-400 mb-4">Contact</h3>
          <ul class="space-y-2 text-sm text-gray-300">
            <li><a href="tel:4024356893" class="hover:text-white transition-colors">(402) 435-6893</a></li>
            <li><a href="mailto:sgoode@goodeguyconstruction.com" class="hover:text-white transition-colors">sgoode@goodeguyconstruction.com</a></li>
            <li>Lincoln, NE</li>
          </ul>
        </div>
        <!-- Hours -->
        <div>
          <h3 class="font-heading text-xl text-sand-400 mb-4">Business Hours</h3>
          <ul class="space-y-2 text-sm text-gray-300">
            <li>Monday–Friday: 8AM–5PM</li>
            <li>Saturday–Sunday: Closed</li>
          </ul>
          <NuxtLink to="/contact" class="inline-block mt-4 border border-sand-400 text-sand-400 px-4 py-2 text-xs uppercase tracking-wider font-semibold hover:bg-sand-400 hover:text-hunter-700 transition-colors">
            Get a Free Quote
          </NuxtLink>
        </div>
      </div>
      <div class="border-t border-hunter-600 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
        <p>&copy; {{ new Date().getFullYear() }} GoodeGuy Construction. All rights reserved.</p>
        <NuxtLink to="/privacy-policy" class="hover:text-white transition-colors">Privacy Policy</NuxtLink>
      </div>
    </div>
  </footer>
</template>
