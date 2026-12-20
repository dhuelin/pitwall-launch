// src/scripts/scroll.ts: one requestAnimationFrame loop for the whole page.
// Lenis advances first, then each pinned section reads its own progress and
// writes styles straight onto its elements. Reduced motion keeps the mapping
// (the visitor still drives it with the scrollbar) but drops the smoothing.
import Lenis from 'lenis'

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
/** Where v sits between a and b, clamped to 0–1. */
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a))
export const smoothstep = (t: number) => t * t * (3 - 2 * t)
export const easeOutCubic = (t: number) => 1 - (1 - t) ** 3

type Frame = (time: number) => void
const subscribers = new Set<Frame>()
let lenis: Lenis | null = null
let started = false

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function startScroll() {
  if (started) return
  started = true
  if (!reducedMotion()) lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 })
  const loop = (time: number) => {
    lenis?.raf(time)
    subscribers.forEach((fn) => fn(time))
    requestAnimationFrame(loop)
  }
  requestAnimationFrame(loop)

  // In-page links glide through Lenis instead of jumping.
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
    if (!a || !lenis) return
    const target = document.querySelector(a.getAttribute('href') ?? '')
    if (!target) return
    e.preventDefault()
    lenis.scrollTo(target as HTMLElement, { duration: 1.6 })
  })
}

/** Progress through a tall section whose child is position: sticky. */
function pinProgress(el: HTMLElement) {
  const rect = el.getBoundingClientRect()
  const vh = window.innerHeight
  return { p: clamp(-rect.top / Math.max(1, rect.height - vh)), rect, vh }
}

/** Run render(p) for one pinned section, only while it is on screen and only when p moved. */
export function drive(section: HTMLElement, render: (p: number) => void) {
  let last = -1
  const fn: Frame = () => {
    const { p, rect, vh } = pinProgress(section)
    if (rect.bottom < 0 || rect.top > vh) return
    if (Math.abs(p - last) < 0.00005) return
    last = p
    render(p)
  }
  subscribers.add(fn)
  return () => subscribers.delete(fn)
}

/** Marks [data-reveal] elements .is-in the first time they are seen. */
export function watchReveals(root: ParentNode = document) {
  const targets = root.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)')
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('is-in')
        io.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  )
  targets.forEach((el) => io.observe(el))
}

/** Sizes a one-line wordmark to run exactly edge to edge of its parent. */
export function fitText(el: HTMLElement) {
  const parent = el.parentElement
  if (!parent) return
  const PROBE = 100
  const fit = () => {
    el.style.fontSize = `${PROBE}px`
    const cs = getComputedStyle(parent)
    const available = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
    const natural = el.offsetWidth
    if (natural > 0) el.style.fontSize = `${(PROBE * available) / natural}px`
  }
  fit()
  document.fonts?.ready.then(fit)
  new ResizeObserver(fit).observe(parent)
}
