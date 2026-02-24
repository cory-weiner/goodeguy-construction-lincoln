import { u as useHead, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderComponent, ssrRenderAttr } from 'vue/server-renderer';
import { p as publicAssetsURL } from '../routes/renderer.mjs';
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
import 'vue-router';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';

const _imports_0 = publicAssetsURL("/images/basement-framing.jpg");
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "basement-remodeling",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Basement Remodeling",
      meta: [
        { name: "description", content: "Professional basement remodeling in Lincoln, NE. Family rooms, home theaters, guest suites, and more. GoodeGuy Construction — 35+ years experience. Call (402) 435-6893." }
      ],
      script: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify({ "@context": "https://schema.org", "@type": "Service", name: "Basement Remodeling", description: "Professional basement remodeling and finishing services in Lincoln, NE.", provider: { "@type": "LocalBusiness", name: "GoodeGuy Construction" }, areaServed: { "@type": "City", name: "Lincoln, NE" } })
        }
      ]
    });
    const options = [
      "Family and recreation rooms",
      "Home theater and media rooms",
      "Guest bedrooms with egress windows",
      "Home gym and fitness areas",
      "Wet bars and kitchenettes",
      "Home office and study areas",
      "Laundry room upgrades",
      "Bathroom installations",
      "Custom storage solutions"
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="bg-hunter-700"><div class="max-w-7xl mx-auto px-4 py-12"><p class="font-body text-sand-400 text-sm uppercase tracking-widest">Services</p><h1 class="font-heading text-5xl md:text-6xl text-white mt-1">Basement Remodeling</h1><p class="font-body text-gray-300 mt-3 max-w-2xl">Unlock the full potential of your basement with a professionally finished living space.</p></div></section><section class="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-start"><div><h2 class="section-heading">Transform Your Basement</h2><p class="font-body text-gray-600 mt-4 leading-relaxed">Your unfinished basement represents hundreds of square feet of untapped potential. GoodeGuy Construction specializes in turning these raw spaces into comfortable, functional areas your family will love.</p><p class="font-body text-gray-600 mt-3 leading-relaxed">From initial framing and insulation to drywall, flooring, electrical, and plumbing, our team handles every step of the process. We address moisture concerns, ensure proper ventilation, and build to code so your finished basement is safe, dry, and beautiful for years to come.</p><h3 class="font-heading text-2xl text-hunter-600 mt-8">Basement Options</h3><ul class="mt-3 space-y-2"><!--[-->`);
      ssrRenderList(options, (item) => {
        _push(`<li class="flex items-start gap-2 font-body text-sm text-gray-700"><span class="text-hunter-600 font-bold mt-0.5">✓</span>${ssrInterpolate(item)}</li>`);
      });
      _push(`<!--]--></ul>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn-primary mt-8"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Get a Basement Estimate`);
          } else {
            return [
              createTextVNode("Get a Basement Estimate")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="space-y-4"><img${ssrRenderAttr("src", _imports_0)} alt="Basement framing and construction" class="w-full h-64 object-cover" width="600" height="400" loading="lazy"><img${ssrRenderAttr("src", _imports_1)} alt="Finished basement living room with stone fireplace" class="w-full h-64 object-cover" width="600" height="400" loading="lazy"></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services/basement-remodeling.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=basement-remodeling-BSzwCEXw.mjs.map
