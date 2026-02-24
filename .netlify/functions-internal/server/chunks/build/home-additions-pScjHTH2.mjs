import { u as useHead, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderComponent, ssrRenderAttr } from 'vue/server-renderer';
import { _ as _imports_0 } from './virtual_public-BmzfAnkk.mjs';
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
  __name: "home-additions",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Home Additions",
      meta: [
        { name: "description", content: "Home additions in Lincoln, NE by GoodeGuy Construction. Screened porches, extra bedrooms, expanded living areas. 35+ years experience. Call (402) 435-6893." }
      ],
      script: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify({ "@context": "https://schema.org", "@type": "Service", name: "Home Additions", description: "Custom home additions in Lincoln, NE.", provider: { "@type": "LocalBusiness", name: "GoodeGuy Construction" }, areaServed: { "@type": "City", name: "Lincoln, NE" } })
        }
      ]
    });
    const types = [
      "Screened and covered porches",
      "Extra bedrooms and bathrooms",
      "Expanded living and family rooms",
      "Sunrooms and four-season rooms",
      "Home office additions",
      "Garage conversions and expansions",
      "Second-story additions",
      "In-law suites and guest quarters"
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="bg-hunter-700"><div class="max-w-7xl mx-auto px-4 py-12"><p class="font-body text-sand-400 text-sm uppercase tracking-widest">Services</p><h1 class="font-heading text-5xl md:text-6xl text-white mt-1">Home Additions</h1><p class="font-body text-gray-300 mt-3 max-w-2xl">Expand your living space with expertly built additions that blend seamlessly with your existing home.</p></div></section><section class="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-start"><div><h2 class="section-heading">More Space, Same Home</h2><p class="font-body text-gray-600 mt-4 leading-relaxed">You don&#39;t have to move to get your dream home. Whether your family is growing, you need a dedicated home office, or you&#39;ve always wanted a screened-in porch, GoodeGuy Construction can make it happen.</p><p class="font-body text-gray-600 mt-3 leading-relaxed">Our experienced team manages every phase of your addition — from permits and foundation work to framing, finishing, and final inspection. We ensure your new space integrates perfectly with your home&#39;s existing architecture and systems.</p><h3 class="font-heading text-2xl text-hunter-600 mt-8">Addition Types</h3><ul class="mt-3 space-y-2"><!--[-->`);
      ssrRenderList(types, (item) => {
        _push(`<li class="flex items-start gap-2 font-body text-sm text-gray-700"><span class="text-hunter-600 font-bold mt-0.5">✓</span>${ssrInterpolate(item)}</li>`);
      });
      _push(`<!--]--></ul>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn-primary mt-8"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Discuss Your Addition`);
          } else {
            return [
              createTextVNode("Discuss Your Addition")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div><img${ssrRenderAttr("src", _imports_0)} alt="Screened porch addition with vaulted ceiling" class="w-full h-96 object-cover" width="600" height="500" loading="lazy"></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services/home-additions.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=home-additions-pScjHTH2.mjs.map
