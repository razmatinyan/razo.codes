# animations

## overview

| piece | file | role |
| --- | --- | --- |
| gsap plugin | `app/plugins/gsap.client.ts` | registers `ScrollTrigger`, disables lag smoothing, provides `$gsap` and `$ScrollTrigger` |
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

## page transitions

`app.vue` passes `usePageTransition()` to `<NuxtPage :transition>`. It is a vue `TransitionProps` object with `mode: 'out-in'`, `css: false` and gsap hooks:

- `onLeave`: animates the outgoing page out.
- `onAfterLeave`: scrolls lenis to the top immediately, while no page is visible.
- `onEnter`: animates the incoming page in.

The current animation is a neutral placeholder fade. The real transition design, including the project page transition, will be defined later with the owner.

A single page can override the transition with `definePageMeta({ pageTransition: { ... } })`.

## header indicator

`AppHeader.vue` animates one absolutely positioned indicator behind the nav items. Its target is the hovered item, falling back to the active section. Tweens run through `context().add()` of the header's `useGsap` context, use `overwrite: true` so fast hovers never stack, and become instant under `prefers-reduced-motion`. The indicator snaps into place on resize and once web fonts load.

## scrollbar

The native scrollbar is hidden on fine pointers and replaced by `AppScrollbar.vue`. The thumb height and position are recalculated on every lenis scroll event, on resize and when the body size changes. Dragging maps pointer movement to scroll position and jumps there immediately, bypassing lenis smoothing, which is what caused the lag with the native scrollbar.

## guidelines

- Animate `transform` and `opacity` (`x`, `y`, `scale`, `autoAlpha`), never layout properties.
- Use `gsap.matchMedia()` for responsive and `prefers-reduced-motion` variants.
- Never create animations in `setup` directly. The dom does not exist yet, and the code would also run during ssr.
