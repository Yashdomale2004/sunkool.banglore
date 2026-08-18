(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/ScrollAnimations.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ScrollAnimations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
function ScrollAnimations() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollAnimations.useEffect": ()=>{
            const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (prefersReducedMotion) return;
            const ctx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "ScrollAnimations.useEffect.ctx": ()=>{
                    // Hero: sequenced entrance on page load (the hero is already in view,
                    // so this plays immediately rather than waiting on scroll position).
                    if (document.querySelector(".hero-reveal")) {
                        const heroTl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                            delay: 0.15
                        });
                        heroTl.fromTo(".hero-headline", {
                            opacity: 0,
                            y: 32
                        }, {
                            opacity: 1,
                            y: 0,
                            duration: 0.9,
                            ease: "power2.out",
                            clearProps: "transform"
                        }).fromTo(".hero-subtext", {
                            opacity: 0,
                            y: 20
                        }, {
                            opacity: 1,
                            y: 0,
                            duration: 0.8,
                            ease: "power2.out",
                            clearProps: "transform"
                        }, "-=0.55");
                    }
                    // Individual elements: fade in + slide up (plays once, then hands the
                    // element back to plain CSS so hover effects aren't fighting a leftover
                    // inline transform from the reveal animation).
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray(".reveal-fade-up").forEach({
                        "ScrollAnimations.useEffect.ctx": (el)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(el, {
                                opacity: 0,
                                y: 40
                            }, {
                                opacity: 1,
                                y: 0,
                                duration: 0.9,
                                ease: "power2.out",
                                clearProps: "transform",
                                scrollTrigger: {
                                    trigger: el,
                                    start: "top 88%",
                                    toggleActions: "play none none none",
                                    once: true
                                }
                            });
                        }
                    }["ScrollAnimations.useEffect.ctx"]);
                    // Groups of items (cards, pills, table rows, footer columns): staggered fade + slide
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray(".reveal-stagger").forEach({
                        "ScrollAnimations.useEffect.ctx": (group)=>{
                            const items = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray(group.children);
                            if (!items.length) return;
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(items, {
                                opacity: 0,
                                y: 24
                            }, {
                                opacity: 1,
                                y: 0,
                                duration: 0.5,
                                ease: "power2.out",
                                stagger: 0.12,
                                clearProps: "transform",
                                scrollTrigger: {
                                    trigger: group,
                                    start: "top 85%",
                                    toggleActions: "play none none none",
                                    once: true
                                }
                            });
                        }
                    }["ScrollAnimations.useEffect.ctx"]);
                    // Background images: very subtle slow scale as the section scrolls through view
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray(".reveal-image").forEach({
                        "ScrollAnimations.useEffect.ctx": (el)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(el, {
                                scale: 1.08
                            }, {
                                scale: 1,
                                ease: "none",
                                scrollTrigger: {
                                    trigger: el,
                                    start: "top bottom",
                                    end: "bottom top",
                                    scrub: 1
                                }
                            });
                        }
                    }["ScrollAnimations.useEffect.ctx"]);
                }
            }["ScrollAnimations.useEffect.ctx"]);
            // Recalculate trigger positions once layout (fonts/images) has settled.
            const refresh = {
                "ScrollAnimations.useEffect.refresh": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].refresh()
            }["ScrollAnimations.useEffect.refresh"];
            if (document.readyState === "complete") {
                // The "load" event may have already fired before this effect ran
                // (common once hydration finishes after all assets are in) — in that
                // case the listener below would never call back, leaving trigger
                // positions calculated from an unsettled layout and some elements
                // stuck at opacity 0 forever. Catch that case immediately.
                refresh();
            } else {
                window.addEventListener("load", refresh);
            }
            // Content below the fold (video posters, lazy images, tab switches) can
            // shift page height after the initial calculation, leaving trigger
            // positions stale — elements past the stale point never fire and stay
            // stuck at opacity 0. Re-measure whenever the document's height changes.
            let resizeTimeout;
            const resizeObserver = new ResizeObserver({
                "ScrollAnimations.useEffect": ()=>{
                    clearTimeout(resizeTimeout);
                    resizeTimeout = setTimeout(refresh, 150);
                }
            }["ScrollAnimations.useEffect"]);
            resizeObserver.observe(document.body);
            return ({
                "ScrollAnimations.useEffect": ()=>{
                    window.removeEventListener("load", refresh);
                    clearTimeout(resizeTimeout);
                    resizeObserver.disconnect();
                    ctx.revert();
                }
            })["ScrollAnimations.useEffect"];
        }
    }["ScrollAnimations.useEffect"], []);
    return null;
}
_s(ScrollAnimations, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = ScrollAnimations;
var _c;
__turbopack_context__.k.register(_c, "ScrollAnimations");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/SmoothScroll.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SmoothScroll
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lenis/dist/lenis.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
function SmoothScroll() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SmoothScroll.useEffect": ()=>{
            const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (prefersReducedMotion) return;
            const lenis = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
                duration: 1.1,
                easing: {
                    "SmoothScroll.useEffect": (t)=>1 - Math.pow(1 - t, 3)
                }["SmoothScroll.useEffect"],
                smoothWheel: true
            });
            lenis.on("scroll", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].update);
            const update = {
                "SmoothScroll.useEffect.update": (time)=>{
                    lenis.raf(time * 1000);
                }
            }["SmoothScroll.useEffect.update"];
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.add(update);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.lagSmoothing(0);
            return ({
                "SmoothScroll.useEffect": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.remove(update);
                    lenis.destroy();
                }
            })["SmoothScroll.useEffect"];
        }
    }["SmoothScroll.useEffect"], []);
    return null;
}
_s(SmoothScroll, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = SmoothScroll;
var _c;
__turbopack_context__.k.register(_c, "SmoothScroll");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=components_0b1vce9._.js.map