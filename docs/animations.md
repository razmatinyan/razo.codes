# animations

## overview

| piece | file | role |
| --- | --- | --- |
| gsap plugin | `app/plugins/gsap.client.ts` | registers `ScrollTrigger` and `SplitText`, disables lag smoothing, provides `$gsap` and `$ScrollTrigger` |
| reveals | `app/composables/useReveal.ts` | scroll reveals driven by `data-reveal` attributes, run by every `PageSection` |
| `useGsap` | `app/composables/useGsap.ts` | gsap access plus a scoped `gsap.context` that is reverted on unmount; lazy plugin loading |
| smooth scroll | `app/components/AppSmoothScroll.vue` | root lenis instance; `autoRaf: false`, driven by `gsap.ticker` |
| page transitions | `app/composables/usePageTransition.ts` | js transition hooks for `NuxtPage`, animated with gsap |

## lenis and gsap sync

Lenis runs with `autoRaf: false`. Its `raf` is called from `gsap.ticker`, so lenis and every gsap tween share a single animation frame loop. Each lenis `scroll` event calls `ScrollTrigger.update`, so scroll-driven animations stay in sync with the smoothed scroll position. `gsap.ticker.lagSmoothing(0)` prevents gsap from skipping time after a dropped frame, which would desync it from lenis.

After every page transition (`page:transition:finish`), lenis recalculates its dimensions and `ScrollTrigger.refresh()` runs.

Access the lenis instance anywhere with the auto-imported `useLenis()`:

```ts
const lenis = useLenis()
lenis.value?.scrollTo('#contact')
```

Subscribe to scroll updates:

```ts
useLenis(({ scroll, velocity, progress }) => {})
```

## writing animations

Always use `useGsap(setup, scope)` in components. The setup runs in `onMounted` inside a `gsap.context` scoped to the given element. Every tween, timeline and scrolltrigger created inside it is reverted in `onBeforeUnmount`.

```vue
<script setup lang="ts">
const root = useTemplateRef('root')

useGsap(() => {
  gsap.from('.item', { autoAlpha: 0, y: 24, stagger: 0.08 })
}, root)
</script>

<template>
  <section ref="root">
    <div class="item" />
  </section>
</template>
```

`useGsap()` also returns `{ gsap, ScrollTrigger, loadPlugin, context }`:

```ts
const { gsap, loadPlugin } = useGsap()
const SplitText = await loadPlugin('SplitText')
```

Every gsap plugin is free since gsap 3.13. Load rarely used plugins lazily with `loadPlugin` instead of registering them globally.

## reveals

Every `PageSection` calls `useReveal` on its root, and `AppHeader` calls it on the header. It finds elements marked with `data-reveal` and animates them once, the first time they reach 85% of the viewport height. Mark elements in the template; never write reveal tweens by hand.

| attribute | effect |
| --- | --- |
| `data-reveal="lines"` | splits the element into lines with `SplitText` (no masks). Each line rises 60% of its height, fades in and un-blurs (`blur(8px)`), 0.9s, `power3.out`, 0.06s between lines, so lines overlap |
| `data-reveal="item"` | the element itself rises 32px, fades in and un-blurs (`blur(12px)`), 1s, as one step of the line cascade; used for the header pill, the intro photo and the work and blog page covers |
| `data-reveal="stagger"` | direct children rise 32px from transparent and `blur(12px)`, 1s, 0.1s apart; used for the work cards |

`lines` and `item` elements that enter together are batched with `ScrollTrigger.batch` and cascade across the whole batch in dom order, one 0.06s step per line or item. After a `lines` reveal completes, the split is reverted, so the original markup and line breaks come back.

On the home page, only the header, the intro (photo and text) and the work section (label and cards) are revealed. Work and blog pages reveal their cover, title, description, meta and first body paragraph, and the index pages their title and cards. The cover sits in its own `PageSection`, so its reveal starts together with the title rather than before it. When the cover arrives by the card cover flight (`isCoverFlightActive()` in `app/utils/coverFlight.ts`), `useReveal` skips its reveal and only marks it ready, so the flight alone brings it in. Section labels are static by default; pass `reveal` to `PageSection` to reveal its label (only the work section does).

Details:

- Reveals start after `document.fonts.ready`, so lines are measured with Inter. `autoSplit` re-splits on resize and font loads until the reveal finishes.
- `main.css` hides unrevealed elements (`visibility: hidden`) until the script adds `data-reveal-ready`. A `<noscript>` style in `nuxt.config.ts` keeps text visible without javascript.
- Under `prefers-reduced-motion: reduce` nothing is hidden and no reveal runs.
- `SplitText` restores the original markup with `innerHTML`, which drops vue event listeners on descendants. Put `data-reveal="lines"` on the element that owns the text, and never on a parent of an internal `NuxtLink`. Putting it on the link itself is fine, because the `<a>` element is kept. External links are not affected.
- Do not put `data-reveal` inside flex or grid containers that need their children to stay separate items. Mark each child instead.

## page transitions

`app.vue` passes `usePageTransition()` to `<NuxtPage :transition>`. It is a vue `TransitionProps` object with `mode: 'out-in'`, `css: false` and gsap hooks:

- `onLeave`: animates the outgoing page out.
- `onAfterLeave`: scrolls lenis to the top immediately, while no page is visible.
- `onEnter`: animates the incoming page in.

Every page fades out (0.3s, `power2.in`) and in (0.3s, `power2.out`).

### cover flight

Clicking a home work card flies its cover image to the work page cover. The logic lives in `app/utils/coverFlight.ts`:

1. `WorkCard` calls `queueCoverFlight(image, path)` on a plain left click (no modifier keys). Nothing is queued under `prefers-reduced-motion`.
2. `onLeave` calls `launchCoverFlight(path)`. If the queued path matches the new route, a fixed copy of the card image is placed over the card on `document.body` (z-index 40, below the header). The card image is hidden and home fades out underneath it as usual.
3. The flight starts immediately: one 1s `power3.inOut` tween of a `progress` value, interpolating position, size and corner radius from the card to the target. The copy moves with `x`, `y`, `scaleX` and `scaleY` only. The radius is divided by the scale, so the visible corners stay constant.
4. The target is first estimated from the work page layout (`max-w-264`, `px-6`, `pt-28`, 3:2). Once the work page mounts, `landCoverFlight(el)` in `onEnter` finds `[data-cover-flight]`, hides it and measures it every frame, so the flight lands exactly even if the estimate was off.
5. As soon as the real cover has decoded, the copy swaps its `src` to the real cover's `currentSrc` (dropping `srcset` and `sizes`) and decodes it, so it is already sharp before landing. When the tween ends, the real cover is shown and the copy removed. `onEnter` calls `done` only then, so `page:transition:finish` (lenis resize, scrolltrigger refresh) runs after the landing.

The work page header reveals during the flight: title and description as `lines`, the details row and the stack badges as `item`. The first paragraph of the content also reveals as `lines`: `revealFirstParagraph` (`app/utils/workBody.ts`) adds `data-reveal` to the first top-level `p` of the markdown body before `ContentRenderer` renders it, so keep internal links out of that paragraph (see the `SplitText` note above). The rest of the page comes in with the page fade. Every other navigation keeps the fade, and the work page header reveal runs on every visit.

If the layout of the work page cover changes, update `workCoverLayout` in `coverFlight.ts` so the estimate stays close.

A single page can override the transition with `definePageMeta({ pageTransition: { ... } })`.

## work card hover

`WorkCard` shows a slideshow of the work's screenshots on hover. `HomeWork` builds the list from the markdown body (`collectWorkImages`) inside the `useAsyncData` transform, so only the image paths reach the payload. A work with no `work-image` nodes (Nuxt email) has no slideshow.

- Only for mouse pointers and when `prefers-reduced-motion` is not set.
- Hover scales the cover to 0.96 and fades it out while the slide layer fades in (0.5s, `power2.out`). Slides sit inset 5% and uncropped, like the work page image cards, and cross-fade (0.5s) every 1.5s in a loop. Leaving reverses it and resets the slideshow.
- Slide images are not rendered until the first hover. Then the first two render, and each shown slide renders the next one. The slideshow starts once the first image has loaded. Their urls are added to the prerender list with `prerenderWorkImages`, so the static build contains them.
- A click kills the hover tweens and clears the cover's inline styles before `queueCoverFlight`, so the cover flight clones a clean image.

## header indicator

`AppHeader.vue` animates one absolutely positioned indicator behind the nav items. Its target is the hovered item, falling back to the active section. Tweens run through `context().add()` of the header's `useGsap` context, use `overwrite: true` so fast hovers never stack, and become instant under `prefers-reduced-motion`. The indicator snaps into place on resize and once web fonts load.

## scrollbar

The native scrollbar is hidden on fine pointers and replaced by `AppScrollbar.vue`. The thumb height and position are recalculated on every lenis scroll event, on resize and when the body size changes. Dragging maps pointer movement to scroll position and jumps there immediately, bypassing lenis smoothing, which is what caused the lag with the native scrollbar.

## guidelines

- Animate `transform` and `opacity` (`x`, `y`, `scale`, `autoAlpha`), never layout properties.
- Use `gsap.matchMedia()` for responsive and `prefers-reduced-motion` variants.
- Never create animations in `setup` directly. The dom does not exist yet, and the code would also run during ssr.

## webgl components

`GradientAscii` and `SpecularButton` come from vue bits and run their own `requestAnimationFrame` loops with raw webgl2, outside gsap and lenis. `AppCta` renders them as `LazyGradientAscii` and `LazySpecularButton` with `hydrate-on-visible`, so the webgl setup waits until the call to action nears the viewport. Both pause when off screen (intersection observer) or when the tab is hidden, honour `prefers-reduced-motion`, and release their webgl resources on unmount. Their styles are unlayered css, so position them through a wrapper element instead of tailwind classes on the component.
