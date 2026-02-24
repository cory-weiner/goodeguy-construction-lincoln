import { defineComponent, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { u as useHead } from './server.mjs';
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
  __name: "areas-we-serve",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Areas We Serve",
      meta: [
        { name: "description", content: "GoodeGuy Construction serves Lincoln, Syracuse, South Bend, Milford, Dwight, Seward, Waverly, Eagle, and Wahoo, NE. Quality home remodeling across Southeast Nebraska." }
      ]
    });
    const areas = [
      "Lincoln",
      "Syracuse",
      "South Bend",
      "Milford",
      "Dwight",
      "Seward",
      "Waverly",
      "Eagle",
      "Wahoo"
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="bg-hunter-700"><div class="max-w-7xl mx-auto px-4 py-12"><p class="font-body text-sand-400 text-sm uppercase tracking-widest">Service Area</p><h1 class="font-heading text-5xl md:text-6xl text-white mt-1">Areas We Serve</h1><p class="font-body text-gray-300 mt-3 max-w-2xl">GoodeGuy Construction proudly serves Lincoln and surrounding communities across Southeast Nebraska.</p></div></section><section class="max-w-7xl mx-auto px-4 py-14"><div class="grid md:grid-cols-2 gap-10"><div><h2 class="section-heading">Serving Southeast Nebraska</h2><p class="font-body text-gray-600 mt-4 leading-relaxed">Based in Lincoln, NE, our team travels throughout the surrounding region to deliver the same quality craftsmanship our customers have trusted for over 35 years. No matter where you are in our service area, you&#39;ll get the same hands-on attention and professional results.</p><div class="grid grid-cols-2 gap-3 mt-8"><!--[-->`);
      ssrRenderList(areas, (area) => {
        _push(`<div class="bg-sand-50 p-4 border-l-4 border-hunter-600"><span class="font-heading text-lg text-hunter-600">${ssrInterpolate(area)}</span></div>`);
      });
      _push(`<!--]--></div></div><div class="bg-gray-100 flex items-center justify-center p-8"><div class="text-center"><p class="font-heading text-6xl text-hunter-600">9</p><p class="font-body text-gray-600 mt-2">Communities Served</p><p class="font-body text-sm text-gray-500 mt-4 max-w-xs">Don&#39;t see your town listed? Give us a call — we may still be able to help with your project.</p><a href="tel:4024356893" class="btn-primary mt-4">Call (402) 435-6893</a></div></div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/areas-we-serve.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=areas-we-serve-1hl6a-xu.mjs.map
