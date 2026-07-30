<script setup>
import { useInView } from '../composables/useInView'

const { el: boyRef, isVisible: boyVisible } = useInView()
const { el: girlRef, isVisible: girlVisible } = useInView()
const { el: usRef, isVisible: usVisible } = useInView()
</script>

<template>
  <section id="story" class="story">
    <div class="story__card boy" ref="boyRef" :class="{ 'is-visible': boyVisible }">
      <img src="../assets/img/Socrat.jpg" alt="Сократ в детстве" />
      <div class="story__caption">
        <h3>Сократ</h3>
        <p>Маленький мальчик, который ещё не знал, какое чудо его ждёт.</p>
      </div>
    </div>

    <div class="story__card girl" ref="girlRef" :class="{ 'is-visible': girlVisible }">
      <img src="../assets/img/girl.jpg" alt="Ильнура в детстве" />
      <div class="story__caption">
        <h3>Ильнура</h3>
        <p>Маленькая девочка, которая мечтала встретить любовь.</p>
      </div>
    </div>

    <div class="story__card us" ref="usRef" :class="{ 'is-visible': usVisible }">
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
    transform: translateY(28px);
    transition: opacity 0.8s ease-out, transform 0.8s ease-out;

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

  .boy {
    align-self: flex-start;
    transition-delay: 0s;
  }

  .girl {
    align-self: flex-end;
    transition-delay: 0.1s;
  }

  .us {
    align-self: center;
    transition-delay: 0.18s;
  }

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
      transition: none;
      opacity: 1;
      transform: none;
    }
  }
}
</style>
