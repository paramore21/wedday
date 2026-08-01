<script setup>
import { useInView } from '../composables/useInView'

const { el: sectionRef, isVisible } = useInView()

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function applyTilt(e, el) {
  if (reduced || !el) return
  const r = el.getBoundingClientRect()
  const dx = (e.clientX - r.left - r.width  / 2) / (r.width  / 2)
  const dy = (e.clientY - r.top  - r.height / 2) / (r.height / 2)
  el.style.transform = `perspective(700px) rotateY(${dx * 10}deg) rotateX(${-dy * 10}deg) scale(1.04)`
}

function resetTilt(el) {
  if (!el) return
  el.style.transition = 'transform 0.55s ease-out, opacity 0.75s ease-out, filter 0.4s ease'
  el.style.transform = ''
  const done = () => { el.style.transition = ''; el.removeEventListener('transitionend', done) }
  el.addEventListener('transitionend', done)
}
</script>

<template>
  <section id="story" class="story" ref="sectionRef">
    <div
      class="story__card boy"
      :class="{ 'is-visible': isVisible }"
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
      :class="{ 'is-visible': isVisible }"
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
      :class="{ 'is-visible': isVisible }"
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
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 1.1s ease-out, transform 1.1s ease-out, filter 0.4s ease;
    will-change: transform, opacity;

    &.is-visible {
      opacity: 1;
      transform: none;
    }

    img {
      width: 100%;
      height: min(72vw, 260px);
      object-fit: cover;
      border-radius: 1.5rem;
      box-shadow: 0 16px 44px rgba(77, 74, 70, 0.08);
    }
  }

  /* dim & blur siblings on hover — desktop only */
  @media (hover: hover) {
    &:has(.story__card:hover) .story__card:not(:hover) {
      filter: blur(2.5px) brightness(0.8);
      transform: scale(0.97);
      transition: filter 0.35s ease, transform 0.35s ease;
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
  .girl { align-self: flex-end;   transition-delay: 0.18s; }
  .us   { align-self: center;     transition-delay: 0.36s; }

  @media (min-width: 900px) {
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 3rem;
    min-height: 100vh;
    padding: 6rem 4rem;

    &__card {
      width: 230px;
      img { height: 290px; }
    }

    .boy  { align-self: flex-start; }
    .girl { align-self: flex-end;   }
    .us   { align-self: center;     }
  }

  @media (prefers-reduced-motion: reduce) {
    &__card {
      opacity: 1;
      transform: none;
      transition: none;
    }
  }
}
</style>
