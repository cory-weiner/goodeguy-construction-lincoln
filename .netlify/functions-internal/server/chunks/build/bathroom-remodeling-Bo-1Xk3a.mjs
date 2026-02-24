import { u as useHead, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderComponent, ssrRenderAttr } from 'vue/server-renderer';
import { p as publicAssetsURL } from '../routes/renderer.mjs';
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
import 'vue-router';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';

const _imports_0 = publicAssetsURL("/images/bathroom-shiplap.jpg");
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "bathroom-remodeling",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Bathroom Remodeling",
      meta: [
        { name: "description", content: "Professional bathroom remodeling in Lincoln, NE. Custom tile, vanities, walk-in showers, and complete bath renovations by GoodeGuy Construction. Call (402) 435-6893." }
      ],
      script: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify({ "@context": "https://schema.org", "@type": "Service", name: "Bathroom Remodeling", description: "Professional bathroom remodeling services in Lincoln, NE.", provider: { "@type": "LocalBusiness", name: "GoodeGuy Construction" }, areaServed: { "@type": "City", name: "Lincoln, NE" } })
        }
      ]
    });
    const capabilities = [
      "Custom tile and stone work",
      "Walk-in shower conversions",
      "Soaking tub installation",
      "Modern vanity and mirror installation",
      "Shiplap and accent walls",
      "Heated flooring systems",
      "Plumbing fixture upgrades",
      "Ventilation and exhaust improvements",
      "ADA-accessible modifications",
      "Custom storage and linen closets"
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="bg-hunter-700"><div class="max-w-7xl mx-auto px-4 py-12"><p class="font-body text-sand-400 text-sm uppercase tracking-widest">Services</p><h1 class="font-heading text-5xl md:text-6xl text-white mt-1">Bathroom Remodeling</h1><p class="font-body text-gray-300 mt-3 max-w-2xl">Create a relaxing retreat with updated fixtures, tile work, and thoughtful design.</p></div></section><section class="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-start"><div><h2 class="section-heading">Your Personal Retreat</h2><p class="font-body text-gray-600 mt-4 leading-relaxed">A well-designed bathroom is one of the most impactful upgrades you can make to your home. Whether you&#39;re refreshing a guest bath or completely reimagining your master suite, GoodeGuy Construction delivers beautiful, functional results.</p><p class="font-body text-gray-600 mt-3 leading-relaxed">Our team handles everything from plumbing rough-ins to the final grout line. We work with you to select the perfect tile, vanity, fixtures, and finishes that match your style and budget.</p><h3 class="font-heading text-2xl text-hunter-600 mt-8">What We Offer</h3><ul class="mt-3 space-y-2"><!--[-->`);
      ssrRenderList(capabilities, (item) => {
        _push(`<li class="flex items-start gap-2 font-body text-sm text-gray-700"><span class="text-hunter-600 font-bold mt-0.5">✓</span>${ssrInterpolate(item)}</li>`);
      });
      _push(`<!--]--></ul>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn-primary mt-8"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Get a Free Bathroom Estimate`);
          } else {
            return [
              createTextVNode("Get a Free Bathroom Estimate")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div><img${ssrRenderAttr("src", _imports_0)} alt="Bathroom remodel with shiplap walls and hex tile" class="w-full h-96 object-cover" width="600" height="500" loading="lazy"></div></section><section class="bg-sand-50"><div class="max-w-7xl mx-auto px-4 py-10 text-center"><h2 class="font-heading text-4xl text-hunter-600">Ready to Upgrade Your Bathroom?</h2><p class="font-body text-gray-600 mt-2">Contact us for a free consultation and estimate.</p><a href="tel:4024356893" class="btn-primary mt-4">Call (402) 435-6893</a></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services/bathroom-remodeling.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=bathroom-remodeling-Bo-1Xk3a.mjs.map
