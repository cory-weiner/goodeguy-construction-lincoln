import { u as useHead, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, ref, computed, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrRenderComponent } from 'vue/server-renderer';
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
  __name: "gallery",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Project Gallery",
      meta: [
        { name: "description", content: "View completed projects by GoodeGuy Construction in Lincoln, NE. Kitchen remodels, bathroom renovations, home additions, and basement finishes." }
      ]
    });
    const activeCategory = ref("All");
    const categories = ["All", "Kitchens", "Bathrooms", "Living Spaces"];
    const photos = [
      { src: "/images/kitchen-remodel-wide.jpg", alt: "Open concept kitchen with island and wood floors", category: "Kitchens" },
      { src: "/images/kitchen-remodel-angle.jpg", alt: "Kitchen remodel with custom range hood", category: "Kitchens" },
      { src: "/images/kitchen-island.jpg", alt: "Modern kitchen island with pendant lighting", category: "Kitchens" },
      { src: "/images/dark-wood-kitchen.jpg", alt: "Dark wood kitchen with black pendant lights", category: "Kitchens" },
      { src: "/images/farmhouse-kitchen.jpg", alt: "Farmhouse kitchen with white island", category: "Kitchens" },
      { src: "/images/grey-kitchen.jpg", alt: "Grey kitchen with quartz countertops", category: "Kitchens" },
      { src: "/images/kitchen-backsplash.jpg", alt: "Kitchen with herringbone tile backsplash", category: "Kitchens" },
      { src: "/images/kitchen-granite.jpg", alt: "Kitchen with granite countertops", category: "Kitchens" },
      { src: "/images/kitchen-sink-detail.jpg", alt: "Farmhouse sink with herringbone backsplash", category: "Kitchens" },
      { src: "/images/white-kitchen.jpg", alt: "White and grey galley kitchen remodel", category: "Kitchens" },
      { src: "/images/bathroom-shiplap.jpg", alt: "Bathroom with shiplap walls and hex tile", category: "Bathrooms" },
      { src: "/images/living-room-fireplace.jpg", alt: "Living room with custom stone fireplace", category: "Living Spaces" },
      { src: "/images/stone-fireplace.jpg", alt: "Corner stone fireplace renovation", category: "Living Spaces" },
      { src: "/images/hero-screened-porch.jpg", alt: "Screened porch with vaulted wood ceiling", category: "Living Spaces" },
      { src: "/images/basement-framing.jpg", alt: "Basement framing and construction", category: "Living Spaces" }
    ];
    const filteredPhotos = computed(
      () => activeCategory.value === "All" ? photos : photos.filter((p) => p.category === activeCategory.value)
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="bg-hunter-700"><div class="max-w-7xl mx-auto px-4 py-12"><p class="font-body text-sand-400 text-sm uppercase tracking-widest">Our Work</p><h1 class="font-heading text-5xl md:text-6xl text-white mt-1">Project Gallery</h1><p class="font-body text-gray-300 mt-3 max-w-2xl">Browse photos of our completed projects. Every kitchen, bathroom, and living space reflects our commitment to quality craftsmanship.</p></div></section><section class="max-w-7xl mx-auto px-4 pt-10"><div class="flex flex-wrap gap-2"><!--[-->`);
      ssrRenderList(categories, (cat) => {
        _push(`<button class="${ssrRenderClass([unref(activeCategory) === cat ? "bg-hunter-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200", "font-body text-sm font-medium px-4 py-2 transition-colors"])}">${ssrInterpolate(cat)}</button>`);
      });
      _push(`<!--]--></div></section><section class="max-w-7xl mx-auto px-4 py-8"><div class="grid grid-cols-2 md:grid-cols-3 gap-3"><!--[-->`);
      ssrRenderList(unref(filteredPhotos), (photo, i) => {
        _push(`<div class="group relative overflow-hidden"><img${ssrRenderAttr("src", photo.src)}${ssrRenderAttr("alt", photo.alt)} class="w-full h-56 md:h-64 object-cover group-hover:scale-105 transition-transform duration-300" width="400" height="300" loading="lazy"><div class="absolute inset-0 bg-hunter-700/0 group-hover:bg-hunter-700/40 transition-colors flex items-end"><p class="font-body text-sm text-white p-3 opacity-0 group-hover:opacity-100 transition-opacity">${ssrInterpolate(photo.alt)}</p></div></div>`);
      });
      _push(`<!--]--></div></section><section class="bg-sand-50"><div class="max-w-7xl mx-auto px-4 py-10 text-center"><h2 class="font-heading text-4xl text-hunter-600">Want Results Like These?</h2><p class="font-body text-gray-600 mt-2">Contact us to discuss your project and get a free estimate.</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn-primary mt-4"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Get Started`);
          } else {
            return [
              createTextVNode("Get Started")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/gallery.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=gallery-CgesQDmi.mjs.map
