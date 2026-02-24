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
  __name: "privacy-policy",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Privacy Policy",
      meta: [
        { name: "description", content: "Privacy policy for GoodeGuy Construction. Learn how we collect, use, and protect your personal information." }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="bg-hunter-700"><div class="max-w-7xl mx-auto px-4 py-12"><h1 class="font-heading text-5xl text-white">Privacy Policy</h1></div></section><section class="max-w-3xl mx-auto px-4 py-14"><div class="prose font-body text-gray-700 space-y-6"><p>GoodeGuy Construction (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting your privacy. This privacy policy explains how we collect, use, and safeguard your personal information when you visit our website or use our services.</p><h2 class="font-heading text-2xl text-hunter-600">Information We Collect</h2><p>We may collect personal information that you voluntarily provide to us when you contact us through our website, including your name, email address, phone number, and details about your project.</p><h2 class="font-heading text-2xl text-hunter-600">How We Use Your Information</h2><p>We use the information we collect to respond to your inquiries, provide estimates and consultations, communicate with you about our services, and improve our website and customer experience.</p><h2 class="font-heading text-2xl text-hunter-600">Information Sharing</h2><p>We do not sell, trade, or otherwise transfer your personal information to third parties. We may share information with trusted service providers who assist us in operating our website or conducting our business, as long as those parties agree to keep this information confidential.</p><h2 class="font-heading text-2xl text-hunter-600">Data Security</h2><p>We implement reasonable security measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure.</p><h2 class="font-heading text-2xl text-hunter-600">Contact Us</h2><p>If you have questions about this privacy policy, please contact us at <a href="mailto:sgoode@goodeguyconstruction.com" class="text-hunter-600 hover:underline">sgoode@goodeguyconstruction.com</a> or call <a href="tel:4024356893" class="text-hunter-600 hover:underline">(402) 435-6893</a>.</p></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/privacy-policy.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=privacy-policy-DHFix-P_.mjs.map
