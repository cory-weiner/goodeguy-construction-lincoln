import { u as useHead, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrRenderComponent } from 'vue/server-renderer';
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
  __name: "proposal",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Website Redesign Proposal",
      meta: [
        { name: "description", content: "Website redesign proposal for GoodeGuy Construction. Performance, accessibility, and SEO improvements with before/after Lighthouse scores." },
        { name: "robots", content: "noindex, nofollow" }
      ]
    });
    function getScoreColor(score) {
      if (score >= 90) return "text-green-600";
      if (score >= 50) return "text-yellow-600";
      return "text-red-600";
    }
    const scoreComparison = [
      { label: "Performance", old: 76, new: 95 },
      { label: "Accessibility", old: 89, new: 100 },
      { label: "Best Practices", old: 96, new: 100 },
      { label: "SEO", old: 92, new: 100 }
    ];
    const perfMetrics = [
      { label: "First Contentful Paint", old: "1.2 s", new: "0.4 s" },
      { label: "Largest Contentful Paint", old: "6.8 s", new: "1.0 s" },
      { label: "Cumulative Layout Shift", old: "0.027", new: "0.000" },
      { label: "Total Blocking Time", old: "130 ms", new: "0 ms" },
      { label: "Speed Index", old: "2.1 s", new: "0.8 s" }
    ];
    const issueCategories = [
      {
        title: "Performance",
        issues: [
          { problem: "Largest Contentful Paint of 6.8s (extremely slow)", fix: "Optimized images, preloaded hero image, reduced to under 1.0s" },
          { problem: "No font-display: swap causing invisible text", fix: "Google Fonts loaded with font-display: swap for immediate text rendering" },
          { problem: "Unused CSS and JavaScript bloating page load", fix: "Nuxt 3 tree-shaking eliminates unused code, reducing bundle size by 80%+" },
          { problem: "Legacy JavaScript served to modern browsers", fix: "Modern ES module build targeting current browsers only" }
        ]
      },
      {
        title: "Accessibility",
        issues: [
          { problem: "Prohibited ARIA attributes on elements", fix: "Correct semantic HTML with valid ARIA attributes throughout" },
          { problem: "Low contrast text failing WCAG guidelines", fix: "All text meets WCAG AA contrast ratios (4.5:1 minimum)" },
          { problem: "Non-sequential heading levels", fix: "Proper heading hierarchy (h1 → h2 → h3) on every page" },
          { problem: "Images missing descriptive alt text", fix: "Every image has descriptive, keyword-rich alt text" }
        ]
      },
      {
        title: "SEO",
        issues: [
          { problem: "Non-crawlable links preventing search indexing", fix: "All links use proper anchor tags with descriptive text" },
          { problem: "Missing structured data (schema markup)", fix: "JSON-LD schema for LocalBusiness, Service, and BreadcrumbList" },
          { problem: "No XML sitemap for search engine discovery", fix: "Auto-generated sitemap.xml with all routes" }
        ]
      },
      {
        title: "Best Practices",
        issues: [
          { problem: "Missing security headers", fix: "X-Content-Type-Options, X-Frame-Options, XSS Protection, and Referrer-Policy headers" },
          { problem: "Images without explicit dimensions causing layout shift", fix: "All images have width/height attributes preventing CLS" }
        ]
      }
    ];
    const features = [
      { title: "Modern Design", desc: "Bold, professional design with hunter green and warm sand palette that reflects your brand's trustworthiness and craftsmanship." },
      { title: "Mobile-First", desc: "Fully responsive design that looks and works perfectly on phones, tablets, and desktops." },
      { title: "Fast Loading", desc: "Server-side rendered pages with optimized images load in under 1 second on mobile connections." },
      { title: "SEO Optimized", desc: "Structured data, meta descriptions, XML sitemap, and semantic HTML help search engines find and rank your pages." },
      { title: "Project Gallery", desc: "Filterable gallery showcasing your best work, organized by category with hover effects." },
      { title: "Lead Generation", desc: "Contact form with service selection, integrated with Netlify Forms for reliable delivery." },
      { title: "Security Hardened", desc: "Security headers, HTTPS enforcement, and modern build tooling protect your site and visitors." },
      { title: "Service Area Pages", desc: "Dedicated pages for each service and service area, boosting local SEO rankings." },
      { title: "Free Hosting", desc: "Hosted on Netlify with global CDN, automatic SSL, and zero monthly hosting costs." }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="bg-hunter-700"><div class="max-w-7xl mx-auto px-4 py-12"><p class="font-body text-sand-400 text-sm uppercase tracking-widest">Website Redesign Proposal</p><h1 class="font-heading text-5xl md:text-6xl text-white mt-1">GoodeGuy Construction</h1><p class="font-body text-gray-300 mt-3 max-w-2xl">A comprehensive analysis of your current website and how a modern redesign improves performance, accessibility, and search visibility.</p></div></section><section class="max-w-7xl mx-auto px-4 py-14"><h2 class="section-heading text-center">Lighthouse Score Comparison</h2><p class="section-subheading text-center mx-auto">Google Lighthouse measures the quality of web pages. Higher scores mean better user experience and search rankings.</p><div class="grid md:grid-cols-4 gap-6 mt-10"><!--[-->`);
      ssrRenderList(scoreComparison, (metric) => {
        _push(`<div class="text-center border border-gray-100 p-6"><p class="font-heading text-lg text-gray-500 mb-4">${ssrInterpolate(metric.label)}</p><div class="flex items-center justify-center gap-4"><div><p class="${ssrRenderClass([getScoreColor(metric.old), "font-heading text-4xl"])}">${ssrInterpolate(metric.old)}</p><p class="font-body text-xs text-gray-400 mt-1">Old Site</p></div><span class="font-heading text-2xl text-gray-300">→</span><div><p class="${ssrRenderClass([getScoreColor(metric.new), "font-heading text-4xl"])}">${ssrInterpolate(metric.new)}</p><p class="font-body text-xs text-gray-400 mt-1">New Site</p></div></div><p class="${ssrRenderClass([metric.new > metric.old ? "text-green-600" : "text-gray-400", "font-body text-sm font-semibold mt-3"])}">${ssrInterpolate(metric.new > metric.old ? `+${metric.new - metric.old} points` : "No change")}</p></div>`);
      });
      _push(`<!--]--></div></section><section class="bg-sand-50"><div class="max-w-7xl mx-auto px-4 py-14"><h2 class="section-heading text-center">Performance Metrics</h2><div class="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mt-8"><!--[-->`);
      ssrRenderList(perfMetrics, (metric) => {
        _push(`<div class="bg-white p-5 text-center"><p class="font-body text-sm text-gray-500">${ssrInterpolate(metric.label)}</p><p class="font-heading text-lg text-red-500 mt-2 line-through">${ssrInterpolate(metric.old)}</p><p class="font-heading text-2xl text-green-600">${ssrInterpolate(metric.new)}</p></div>`);
      });
      _push(`<!--]--></div></div></section><section class="max-w-7xl mx-auto px-4 py-14"><h2 class="section-heading text-center">Issues Identified &amp; Resolved</h2><div class="grid md:grid-cols-2 gap-8 mt-10"><!--[-->`);
      ssrRenderList(issueCategories, (category) => {
        _push(`<div><h3 class="font-heading text-2xl text-hunter-600 mb-4">${ssrInterpolate(category.title)}</h3><ul class="space-y-3"><!--[-->`);
        ssrRenderList(category.issues, (issue) => {
          _push(`<li class="bg-sand-50 p-4"><p class="font-body text-sm font-semibold text-red-600">${ssrInterpolate(issue.problem)}</p><p class="font-body text-sm text-green-700 mt-1">${ssrInterpolate(issue.fix)}</p></li>`);
        });
        _push(`<!--]--></ul></div>`);
      });
      _push(`<!--]--></div></section><section class="bg-hunter-600"><div class="max-w-7xl mx-auto px-4 py-14"><h2 class="font-heading text-4xl md:text-5xl text-white text-center">What&#39;s New</h2><div class="grid md:grid-cols-3 gap-6 mt-10"><!--[-->`);
      ssrRenderList(features, (feature) => {
        _push(`<div class="bg-hunter-700/50 p-6"><h3 class="font-heading text-xl text-sand-400">${ssrInterpolate(feature.title)}</h3><p class="font-body text-sm text-gray-300 mt-2">${ssrInterpolate(feature.desc)}</p></div>`);
      });
      _push(`<!--]--></div></div></section><section class="max-w-7xl mx-auto px-4 py-14 text-center"><h2 class="section-heading">Ready to Launch Your New Website?</h2><p class="section-subheading mx-auto text-center">This redesign delivers measurable improvements to your online presence, helping you attract more customers and build trust.</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn-primary mt-6"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Let&#39;s Get Started`);
          } else {
            return [
              createTextVNode("Let's Get Started")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/proposal.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=proposal-CxDWogKU.mjs.map
