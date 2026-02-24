import { u as useHead, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, withCtx, createTextVNode, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { _ as _imports_0 } from './virtual_public-B_np-iUn.mjs';
import { _ as _imports_1 } from './virtual_public-ChB__i34.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'consola';
import 'fast-xml-parser';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Home Remodeling & General Contracting in Lincoln, NE",
      meta: [
        { name: "description", content: "GoodeGuy Construction offers expert home remodeling & general contracting in Lincoln, NE. Kitchen, bathroom, basement remodeling & home additions. 35+ years experience. Call (402) 435-6893." }
      ],
      script: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "GoodeGuy Construction",
            description: "Expert home remodeling and general contracting in Lincoln, NE.",
            telephone: "(402) 435-6893",
            email: "sgoode@goodeguyconstruction.com",
            address: { "@type": "PostalAddress", addressLocality: "Lincoln", addressRegion: "NE", addressCountry: "US" },
            openingHours: "Mo-Fr 08:00-17:00",
            areaServed: ["Lincoln", "Syracuse", "South Bend", "Milford", "Seward", "Waverly", "Eagle", "Wahoo"]
          })
        }
      ]
    });
    const badges = [
      { value: "35+", label: "Years of Experience" },
      { value: "9", label: "Communities Served" },
      { value: "100%", label: "Customer Focused" },
      { value: "4", label: "Core Specialties" }
    ];
    const services = [
      { slug: "kitchen-remodeling", title: "Kitchen Remodeling", image: "/images/kitchen-island.jpg", excerpt: "Transform your kitchen with custom cabinetry, countertops, and modern layouts." },
      { slug: "bathroom-remodeling", title: "Bathroom Remodeling", image: "/images/bathroom-shiplap.jpg", excerpt: "Create a relaxing retreat with updated fixtures, tile, and custom vanities." },
      { slug: "home-additions", title: "Home Additions", image: "/images/hero-screened-porch.jpg", excerpt: "Expand your living space with expertly built additions that blend seamlessly." },
      { slug: "basement-remodeling", title: "Basement Remodeling", image: "/images/basement-framing.jpg", excerpt: "Unlock your basement's potential with a fully finished living space." }
    ];
    const trustPoints = [
      { title: "Experienced Pros", desc: "Over 35 years of expertise in top-notch construction solutions." },
      { title: "Quality You Trust", desc: "Premium materials and cutting-edge techniques for lasting value." },
      { title: "Customer-Centric", desc: "Open communication throughout your project, every step of the way." },
      { title: "Local Experts", desc: "Proudly serving Lincoln, NE with deep understanding of local needs." }
    ];
    const galleryPreview = [
      { src: "/images/dark-wood-kitchen.jpg", alt: "Dark wood kitchen remodel" },
      { src: "/images/farmhouse-kitchen.jpg", alt: "Farmhouse style kitchen" },
      { src: "/images/stone-fireplace.jpg", alt: "Custom stone fireplace" },
      { src: "/images/grey-kitchen.jpg", alt: "Modern grey kitchen remodel" },
      { src: "/images/kitchen-sink-detail.jpg", alt: "Kitchen sink with herringbone backsplash" },
      { src: "/images/white-kitchen.jpg", alt: "White and grey kitchen renovation" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="relative bg-hunter-700 overflow-hidden"><img${ssrRenderAttr("src", _imports_0)} alt="Beautiful kitchen remodel by GoodeGuy Construction in Lincoln NE" class="absolute inset-0 w-full h-full object-cover opacity-30" width="800" height="533" loading="eager"><div class="relative max-w-7xl mx-auto px-4 py-16 md:py-20"><p class="font-body text-sand-400 text-sm uppercase tracking-widest mb-2">Lincoln, NE Home Remodeling</p><h1 class="font-heading text-5xl md:text-7xl text-white leading-none">No Games. No Gimmicks.<br>No &quot;Gotchas.&quot;</h1><p class="font-body text-gray-200 text-lg mt-4 max-w-xl">Over 35 years of expert home remodeling. Transform your living space into something amazing without having to move.</p><div class="flex flex-wrap gap-3 mt-6">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn-primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Get a Free Quote`);
          } else {
            return [
              createTextVNode("Get a Free Quote")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/services",
        class: "btn-secondary border-white text-white hover:bg-white hover:text-hunter-700"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Our Services`);
          } else {
            return [
              createTextVNode("Our Services")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></section><section class="bg-sand-50 border-b border-sand-100"><div class="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"><!--[-->`);
      ssrRenderList(badges, (badge) => {
        _push(`<div><p class="font-heading text-3xl text-hunter-600">${ssrInterpolate(badge.value)}</p><p class="font-body text-sm text-gray-600 mt-1">${ssrInterpolate(badge.label)}</p></div>`);
      });
      _push(`<!--]--></div></section><section class="max-w-7xl mx-auto px-4 py-14"><h2 class="section-heading text-center">Our Specialties</h2><p class="section-subheading text-center mx-auto">From kitchens to basements, we handle every aspect of your remodeling project with precision and care.</p><div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10"><!--[-->`);
      ssrRenderList(services, (service) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: service.slug,
          to: `/services/${service.slug}`,
          class: "group bg-white border border-gray-100 hover:border-hunter-600 transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<img${ssrRenderAttr("src", service.image)}${ssrRenderAttr("alt", service.title + " in Lincoln NE")} class="w-full h-48 object-cover" width="400" height="300" loading="lazy"${_scopeId}><div class="p-5"${_scopeId}><h3 class="font-heading text-2xl text-hunter-600 group-hover:text-hunter-700"${_scopeId}>${ssrInterpolate(service.title)}</h3><p class="font-body text-sm text-gray-600 mt-2"${_scopeId}>${ssrInterpolate(service.excerpt)}</p><span class="inline-block mt-3 font-body text-xs font-semibold text-sand-500 uppercase tracking-wider"${_scopeId}>Learn More →</span></div>`);
            } else {
              return [
                createVNode("img", {
                  src: service.image,
                  alt: service.title + " in Lincoln NE",
                  class: "w-full h-48 object-cover",
                  width: "400",
                  height: "300",
                  loading: "lazy"
                }, null, 8, ["src", "alt"]),
                createVNode("div", { class: "p-5" }, [
                  createVNode("h3", { class: "font-heading text-2xl text-hunter-600 group-hover:text-hunter-700" }, toDisplayString(service.title), 1),
                  createVNode("p", { class: "font-body text-sm text-gray-600 mt-2" }, toDisplayString(service.excerpt), 1),
                  createVNode("span", { class: "inline-block mt-3 font-body text-xs font-semibold text-sand-500 uppercase tracking-wider" }, "Learn More →")
                ])
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></section><section class="bg-hunter-600"><div class="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-center"><div><h2 class="font-heading text-4xl md:text-5xl text-white">Your Trusted Partner in Lincoln, NE</h2><p class="font-body text-gray-200 mt-4 leading-relaxed">At GoodeGuy Construction, we bring craftsmanship, reliability, and dedication to every project. We specialize in delivering exceptional residential construction services tailored to your needs. From home renovations to custom builds, we work hard to bring your vision to life with precision and care.</p><div class="grid grid-cols-2 gap-4 mt-6"><!--[-->`);
      ssrRenderList(trustPoints, (point) => {
        _push(`<div class="bg-hunter-700/50 p-4"><h3 class="font-heading text-lg text-sand-400">${ssrInterpolate(point.title)}</h3><p class="font-body text-xs text-gray-300 mt-1">${ssrInterpolate(point.desc)}</p></div>`);
      });
      _push(`<!--]--></div></div><img${ssrRenderAttr("src", _imports_1)} alt="Stone fireplace living room remodel by GoodeGuy Construction" class="w-full h-80 object-cover" width="600" height="400" loading="lazy"></div></section><section class="max-w-7xl mx-auto px-4 py-14"><h2 class="section-heading text-center">Recent Projects</h2><div class="grid grid-cols-2 md:grid-cols-3 gap-3 mt-8"><!--[-->`);
      ssrRenderList(galleryPreview, (img, i) => {
        _push(`<img${ssrRenderAttr("src", img.src)}${ssrRenderAttr("alt", img.alt)} class="w-full h-52 object-cover hover:opacity-90 transition-opacity" width="400" height="300" loading="lazy">`);
      });
      _push(`<!--]--></div><div class="text-center mt-8">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/gallery",
        class: "btn-primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`View Full Gallery`);
          } else {
            return [
              createTextVNode("View Full Gallery")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></section><section class="bg-sand-400"><div class="max-w-7xl mx-auto px-4 py-12 text-center"><h2 class="font-heading text-4xl md:text-5xl text-hunter-700">Let&#39;s Bring Your Project to Life</h2><p class="font-body text-hunter-800 mt-3 max-w-xl mx-auto">Ready to start your next construction project? Contact us today for a free consultation.</p><div class="flex flex-wrap justify-center gap-3 mt-6"><a href="tel:4024356893" class="btn-primary bg-hunter-700 hover:bg-hunter-800">Call (402) 435-6893</a>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn-secondary border-hunter-700 text-hunter-700 hover:bg-hunter-700 hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Request a Quote`);
          } else {
            return [
              createTextVNode("Request a Quote")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-D9TA7wlf.mjs.map
