<script setup>
import { useInView } from '../composables/useInView'

const { el: boyRef,  isVisible: boyVisible  } = useInView()
const { el: girlRef, isVisible: girlVisible } = useInView()
const { el: usRef,   isVisible: usVisible   } = useInView()

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function applyTilt(e, el) {
  if (reduced || !el) return
  el.style.transition = 'filter 0.4s ease, clip-path 0.9s cubic-bezier(0.25,0.46,0.45,0.94)'
  const r = el.getBoundingClientRect()
  const dx = (e.clientX - r.left - r.width  / 2) / (r.width  / 2)
  const dy = (e.clientY - r.top  - r.height / 2) / (r.height / 2)
  el.style.transform = `perspective(700px) rotateY(${dx * 10}deg) rotateX(${-dy * 10}deg) scale(1.04)`
}

function resetTilt(el) {
  if (!el) return
  el.style.transition = 'transform 0.55s ease-out, filter 0.4s ease, clip-path 0.9s cubic-bezier(0.25,0.46,0.45,0.94)'
  el.style.transform = ''
  const done = () => { el.style.transition = ''; el.removeEventListener('transitionend', done) }
  el.addEventListener('transitionend', done)
}
</script>

<template>
  <section id="story" class="story">
    <div
      class="story__card boy"
      ref="boyRef"
      :class="{ 'is-visible': boyVisible }"
      @mousemove="e => applyTilt(e, e.currentTarget)"
      @mouseleave="e => resetTilt(e.currentTarget)"
    >
      <img src="../assets/img/Socrat.jpg" alt="Сократ в детстве" />
      <div class="story__caption">
        <h3>Сократ</h3>
        <p>Маленький мальчик, который ещё не знал, какое чудо его ждёт.</p>
      </div>
    </div>

    <div
      class="story__card girl"
      ref="girlRef"
      :class="{ 'is-visible': girlVisible }"
      @mousemove="e => applyTilt(e, e.currentTarget)"
      @mouseleave="e => resetTilt(e.currentTarget)"
    >
      <img src="../assets/img/girl.JPG" alt="Ильнура в детстве" />
      <div class="story__caption">
        <h3>Ильнура</h3>
        <p>Маленькая девочка, которая мечтала встретить любовь.</p>
      </div>
    </div>

    <div
      class="story__card us"
      ref="usRef"
      :class="{ 'is-visible': usVisible }"
      @mousemove="e => applyTilt(e, e.currentTarget)"
      @mouseleave="e => resetTilt(e.currentTarget)"
    >
      <img src="../assets/img/us-first.jpg" alt="Первая совместная фотография" />
      <div class="story__caption">
        <h3>А потом мы встретились</h3>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.story {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  padding: 4rem 1.5rem;

  &__card {
    width: min(72vw, 260px);
    text-align: center;
    clip-path: inset(0 0 100% 0);
    transition: clip-path 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94),
                filter 0.4s ease;
    will-change: transform;

    &.is-visible {
      clip-path: inset(0 0 0% 0);
    }

    img {
      width: 100%;
      height: min(72vw, 260px);
      object-fit: cover;
      border-radius: 1.5rem;
      box-shadow: 0 16px 44px rgba(77, 74, 70, 0.08);
    }
  }

  /* focus: dim & blur siblings when one card is hovered — desktop only */
  @media (hover: hover) {
    &:has(.story__card:hover) .story__card:not(:hover) {
      filter: blur(2.5px) brightness(0.8);
      transform: scale(0.97);
      transition: filter 0.35s ease, transform 0.35s ease,
                  clip-path 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }
  }

  &__caption {
    margin-top: 1rem;

    h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.25rem;
      color: var(--primary-dark);
      margin-bottom: 0.3rem;
    }

    p {
      font-size: 0.88rem;
      color: var(--text-secondary);
      line-height: 1.6;
    }
  }

  .boy  { align-self: flex-start; transition-delay: 0s;    }
  .girl { align-self: flex-end;   transition-delay: 0.12s; }
  .us   { align-self: center;     transition-delay: 0.22s; }

  @media (min-width: 900px) {
    display: grid;
    grid-template-columns: repeat(3, 250px);
    grid-template-rows: 350px 450px 400px;
    gap: 2rem;
    height: 100vh;
    padding: 2rem 4rem;
    align-items: center;
    justify-content: center;

    &__card {
      width: 250px;
      img { height: 250px; }
    }

    .boy  { grid-column: 1; grid-row: 1; align-self: unset; }
    .girl { grid-column: 3; grid-row: 2; align-self: unset; }
    .us   { grid-column: 2; grid-row: 3; align-self: unset; }
  }

  @media (prefers-reduced-motion: reduce) {
    &__card {
      clip-path: none;
      transition: none;
    }
  }
}
</style>
