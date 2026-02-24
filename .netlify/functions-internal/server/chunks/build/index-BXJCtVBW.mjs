import { u as useHead, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrRenderAttr, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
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
      title: "Services",
      meta: [
        { name: "description", content: "GoodeGuy Construction offers kitchen remodeling, bathroom remodeling, home additions, and basement remodeling in Lincoln, NE. 35+ years of expert craftsmanship." }
      ]
    });
    const services = [
      {
        slug: "kitchen-remodeling",
        title: "Kitchen Remodeling",
        image: "/images/kitchen-remodel-wide.jpg",
        description: "The kitchen is the heart of your home. Our expert team transforms outdated kitchens into beautiful, functional spaces with custom cabinetry, premium countertops, modern appliances, and thoughtful layouts designed for how you actually live."
      },
      {
        slug: "bathroom-remodeling",
        title: "Bathroom Remodeling",
        image: "/images/bathroom-shiplap.jpg",
        description: "From quick updates to complete overhauls, we create bathrooms that combine style and function. Custom tile work, modern vanities, walk-in showers, soaking tubs — we bring your vision to life with attention to every detail."
      },
      {
        slug: "home-additions",
        title: "Home Additions",
        image: "/images/hero-screened-porch.jpg",
        description: "Need more room? Our home additions are built to seamlessly integrate with your existing structure. Screened porches, extra bedrooms, expanded living areas — we add the space you need without compromising your home's character."
      },
      {
        slug: "basement-remodeling",
        title: "Basement Remodeling",
        image: "/images/basement-framing.jpg",
        description: "Unlock the full potential of your basement with a professional finish. We handle framing, insulation, drywall, flooring, electrical, and plumbing to transform your unused space into a family room, home theater, or guest suite."
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="bg-hunter-700"><div class="max-w-7xl mx-auto px-4 py-12"><p class="font-body text-sand-400 text-sm uppercase tracking-widest">Our Services</p><h1 class="font-heading text-5xl md:text-6xl text-white mt-1">Comprehensive Remodeling Solutions</h1><p class="font-body text-gray-300 mt-3 max-w-2xl">Whether you&#39;re renovating your kitchen, updating a bathroom, adding living space, or finishing a basement — we do it all with expert craftsmanship.</p></div></section><section class="max-w-7xl mx-auto px-4 py-14"><div class="space-y-12"><!--[-->`);
      ssrRenderList(services, (service, i) => {
        _push(`<div class="${ssrRenderClass([{ "md:[direction:rtl]": i % 2 === 1 }, "grid md:grid-cols-2 gap-8 items-center"])}"><img${ssrRenderAttr("src", service.image)}${ssrRenderAttr("alt", service.title + " services in Lincoln NE")} class="${ssrRenderClass([{ "md:[direction:ltr]": i % 2 === 1 }, "w-full h-72 object-cover"])}" width="600" height="400" loading="lazy"><div class="${ssrRenderClass({ "md:[direction:ltr]": i % 2 === 1 })}"><h2 class="font-heading text-4xl text-hunter-600">${ssrInterpolate(service.title)}</h2><p class="font-body text-gray-600 mt-3 leading-relaxed">${ssrInterpolate(service.description)}</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: `/services/${service.slug}`,
          class: "btn-primary mt-4"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Learn More`);
            } else {
              return [
                createTextVNode("Learn More")
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</div></div>`);
      });
      _push(`<!--]--></div></section><section class="bg-sand-50"><div class="max-w-7xl mx-auto px-4 py-12 text-center"><h2 class="section-heading">Full-Service Remodeling</h2><p class="section-subheading mx-auto text-center">We handle every aspect of your project — from demolition and structural work to the final coat of paint. One team, one vision, exceptional results.</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn-primary mt-6"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Get Your Free Estimate`);
          } else {
            return [
              createTextVNode("Get Your Free Estimate")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BXJCtVBW.mjs.map
