import { u as useHead, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderList, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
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
  __name: "about",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "About Us",
      meta: [
        { name: "description", content: "GoodeGuy Construction has served Lincoln, NE for over 35 years. Our experienced team delivers kitchen, bathroom, basement remodeling and home additions with quality you can trust." }
      ]
    });
    const values = [
      { title: "Experienced Professionals", desc: "Over 35 years of expertise in delivering top-notch construction solutions, backed by a team committed to quality, precision, and exceptional craftsmanship in every project." },
      { title: "Quality You Can Trust", desc: "We use premium materials and cutting-edge techniques to deliver exceptional durability, style, and lasting value in every project we take on." },
      { title: "Customer-Centric Approach", desc: "Your satisfaction is our priority. We ensure open communication throughout the project to keep you informed and engaged every step of the way." },
      { title: "Local Experts", desc: "Proudly serving Lincoln, NE, with a deep understanding of the area's unique needs. We tailor our services to address local challenges and preferences." }
    ];
    const capabilities = [
      "Removing old appliances and installing new ones",
      "Demolishing walls to make more room",
      "Drywall installation",
      "Brand-new flooring of any type",
      "Interior painting",
      "Custom cabinetry and countertops",
      "Tile and backsplash installation",
      "Plumbing and fixture upgrades",
      "Electrical work and lighting",
      "Structural modifications and load-bearing walls",
      "Custom built-in shelving and storage",
      "Window and door installation"
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="bg-hunter-700"><div class="max-w-7xl mx-auto px-4 py-12"><p class="font-body text-sand-400 text-sm uppercase tracking-widest">About Us</p><h1 class="font-heading text-5xl md:text-6xl text-white mt-1">Building Trust Since 1989</h1><p class="font-body text-gray-300 mt-3 max-w-2xl">Over 35 years of transforming Lincoln homes with craftsmanship, reliability, and a commitment to doing things the right way.</p></div></section><section class="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-center"><div><h2 class="section-heading">No Games. No Gimmicks. No &quot;Gotchas.&quot;</h2><p class="font-body text-gray-600 mt-4 leading-relaxed">At GoodeGuy Construction, we bring craftsmanship, reliability, and dedication to every project. Based in Lincoln, NE, we specialize in delivering exceptional residential construction services tailored to your needs.</p><p class="font-body text-gray-600 mt-3 leading-relaxed">From home renovations to custom builds, we work hard to bring your vision to life with precision and care. Our remodeling contractors are prepared to help with home additions, kitchen remodeling, bathroom remodeling, and general interior remodeling.</p><p class="font-body text-gray-600 mt-3 leading-relaxed">We can assess your needs, provide you with access to high-quality products, and do everything in our power to make sure that you get fantastic results.</p></div><img${ssrRenderAttr("src", _imports_0)} alt="Screened porch addition by GoodeGuy Construction" class="w-full h-80 object-cover" width="600" height="400" loading="lazy"></section><section class="bg-sand-50"><div class="max-w-7xl mx-auto px-4 py-14"><h2 class="section-heading text-center">Why Choose GoodeGuy</h2><div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10"><!--[-->`);
      ssrRenderList(values, (value) => {
        _push(`<div class="bg-white p-6 border-t-4 border-hunter-600"><h3 class="font-heading text-xl text-hunter-600">${ssrInterpolate(value.title)}</h3><p class="font-body text-sm text-gray-600 mt-2 leading-relaxed">${ssrInterpolate(value.desc)}</p></div>`);
      });
      _push(`<!--]--></div></div></section><section class="max-w-7xl mx-auto px-4 py-14"><h2 class="section-heading text-center">Let Us Handle Every Aspect of Your Project</h2><p class="section-subheading text-center mx-auto">We can handle every aspect of your remodel, from demolition to the finishing touches.</p><ul class="grid md:grid-cols-2 lg:grid-cols-3 gap-3 mt-8"><!--[-->`);
      ssrRenderList(capabilities, (item) => {
        _push(`<li class="flex items-start gap-2 font-body text-sm text-gray-700"><span class="text-hunter-600 font-bold mt-0.5">✓</span> ${ssrInterpolate(item)}</li>`);
      });
      _push(`<!--]--></ul></section><section class="bg-hunter-600"><div class="max-w-7xl mx-auto px-4 py-10 text-center"><h2 class="font-heading text-4xl text-white">Ready to Transform Your Home?</h2><p class="font-body text-gray-200 mt-2">Give us a call or request a free quote today.</p><div class="flex flex-wrap justify-center gap-3 mt-5"><a href="tel:4024356893" class="btn-primary bg-sand-400 text-hunter-700 hover:bg-sand-300">Call (402) 435-6893</a>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn-secondary border-white text-white hover:bg-white hover:text-hunter-700"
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=about-BFUGAwC-.mjs.map
