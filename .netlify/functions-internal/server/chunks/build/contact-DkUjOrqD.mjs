import { defineComponent, useSSRContext } from 'vue';
import { ssrRenderAttrs } from 'vue/server-renderer';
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
  __name: "contact",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Contact",
      meta: [
        { name: "description", content: "Contact GoodeGuy Construction for a free remodeling estimate in Lincoln, NE. Call (402) 435-6893 or fill out our online form. Kitchen, bathroom, basement, and home additions." }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="bg-hunter-700"><div class="max-w-7xl mx-auto px-4 py-12"><p class="font-body text-sand-400 text-sm uppercase tracking-widest">Get in Touch</p><h1 class="font-heading text-5xl md:text-6xl text-white mt-1">Contact Us</h1><p class="font-body text-gray-300 mt-3 max-w-2xl">Ready to start your remodeling project? Reach out for a free consultation and estimate.</p></div></section><section class="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10"><div><h2 class="section-heading">Let&#39;s Talk About Your Project</h2><p class="font-body text-gray-600 mt-4 leading-relaxed">Whether you have a clear vision or are just starting to explore ideas, we&#39;d love to hear from you. Give us a call, send an email, or fill out the form and we&#39;ll get back to you promptly.</p><div class="mt-8 space-y-6"><div><h3 class="font-heading text-xl text-hunter-600">Phone</h3><a href="tel:4024356893" class="font-body text-lg text-gray-700 hover:text-hunter-600 transition-colors">(402) 435-6893</a></div><div><h3 class="font-heading text-xl text-hunter-600">Email</h3><a href="mailto:sgoode@goodeguyconstruction.com" class="font-body text-gray-700 hover:text-hunter-600 transition-colors">sgoode@goodeguyconstruction.com</a></div><div><h3 class="font-heading text-xl text-hunter-600">Location</h3><p class="font-body text-gray-700">Lincoln, NE</p></div><div><h3 class="font-heading text-xl text-hunter-600">Business Hours</h3><p class="font-body text-gray-700">Monday–Friday: 8AM–5PM</p><p class="font-body text-gray-700">Saturday–Sunday: Closed</p></div></div></div><div class="bg-sand-50 p-6 md:p-8"><h3 class="font-heading text-2xl text-hunter-600">Request a Free Quote</h3><form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" class="mt-4 space-y-4"><input type="hidden" name="form-name" value="contact"><p class="hidden"><label>Don&#39;t fill this out: <input name="bot-field"></label></p><div><label class="font-body text-sm font-medium text-gray-700 block mb-1">Name *</label><input type="text" name="name" required class="w-full border border-gray-300 px-3 py-2 font-body text-sm focus:border-hunter-600 focus:outline-none"></div><div><label class="font-body text-sm font-medium text-gray-700 block mb-1">Email *</label><input type="email" name="email" required class="w-full border border-gray-300 px-3 py-2 font-body text-sm focus:border-hunter-600 focus:outline-none"></div><div><label class="font-body text-sm font-medium text-gray-700 block mb-1">Phone</label><input type="tel" name="phone" class="w-full border border-gray-300 px-3 py-2 font-body text-sm focus:border-hunter-600 focus:outline-none"></div><div><label class="font-body text-sm font-medium text-gray-700 block mb-1">Service Interested In</label><select name="service" class="w-full border border-gray-300 px-3 py-2 font-body text-sm focus:border-hunter-600 focus:outline-none bg-white"><option value="">Select a service...</option><option>Kitchen Remodeling</option><option>Bathroom Remodeling</option><option>Home Additions</option><option>Basement Remodeling</option><option>Other</option></select></div><div><label class="font-body text-sm font-medium text-gray-700 block mb-1">Tell Us About Your Project *</label><textarea name="message" rows="4" required class="w-full border border-gray-300 px-3 py-2 font-body text-sm focus:border-hunter-600 focus:outline-none resize-none"></textarea></div><button type="submit" class="btn-primary w-full text-center">Submit Request</button></form></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/contact.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=contact-DkUjOrqD.mjs.map
