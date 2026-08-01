<script setup>
import { useInView } from '../composables/useInView'
import RevealText from './RevealText.vue'

const { el: sectionRef, isVisible } = useInView()
</script>

<template>
  <section class="location" ref="sectionRef" :class="{ 'is-visible': isVisible }">
    <div class="location__image" />
    <div class="location__content">
      <p class="eyebrow">Локация</p>
      <RevealText tag="h2" text="Ресторан Santini" />
      <p class="location__address">
        <VIcon icon="mdi-map-marker-outline" size="16" class="mr-1" />
        Ташкент, ул. Каранкул, 88
      </p>
      <p class="location__address">
        <VIcon icon="mdi-clock-outline" size="16" class="mr-1" />
        Сбор гостей в 18:00
      </p>
      <div class="location__actions">
        <a
          class="btn"
          href="https://yandex.uz/maps/-/CTe-uHz4"
          target="_blank"
          rel="noopener"
        >
          <VIcon icon="mdi-navigation-variant-outline" size="16" class="mr-2" />
          Построить маршрут
        </a>
        <a
          class="btn btn--ghost"
          href="https://taxi.yandex.uz/order?gfrom=,&gto=41.356172,69.303084&tariff=business&lang=ru&utm_source=yamaps&utm_medium=2334692&ref=2334692"
          target="_blank"
          rel="noopener"
        >
          <VIcon icon="mdi-car-outline" size="16" class="mr-2" />
          Вызвать такси
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.location {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 2rem;
  align-items: center;
  padding: 7rem 1.5rem;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.8s ease-out, transform 0.8s ease-out;

  &.is-visible {
    opacity: 1;
    transform: none;
  }

  &__image {
    min-height: 420px;
    border-radius: 2rem;
    background:
      linear-gradient(135deg, rgba(142, 155, 130, 0.35), rgba(201, 183, 165, 0.08)),
      url('https://avatars.mds.yandex.net/get-altay/14599414/2a00000198eb0501f88fdbeeb9ed8af582e4/XXXL') center / cover;
    box-shadow: 0 24px 56px rgba(77, 74, 70, 0.1);
  }

  &__content {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 2rem 0;
    gap: 0.1rem;
  }

  h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2rem, 3.3vw, 2.8rem);
    margin: 0.4rem 0 0.8rem;
    color: var(--primary-dark);
  }

  .eyebrow {
    text-transform: uppercase;
    letter-spacing: 0.38em;
    font-size: 0.78rem;
    color: var(--primary);
  }

  &__address {
    display: flex;
    align-items: center;
    font-size: 1rem;
    margin-bottom: 0.5rem;
    color: var(--text-secondary);
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-top: 1rem;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    padding: 0.8rem 1.2rem;
    border-radius: 999px;
    text-decoration: none;
    font-size: 0.9rem;
    background: var(--primary);
    color: white;
    transition: transform 0.25s ease, box-shadow 0.25s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 14px 24px rgba(109, 122, 101, 0.2);
    }
  }

  .btn--ghost {
    background: transparent;
    color: var(--primary-dark);
    border: 1px solid rgba(109, 122, 101, 0.28);
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    min-height: auto;
    padding: 5rem 1.5rem;

    &__image { min-height: 280px; }
    &__content { align-items: center; text-align: center; }
    &__address { justify-content: center; }
  }

  @media (max-width: 480px) {
    padding: 4rem 1rem;
    .btn { font-size: 0.85rem; padding: 0.7rem 1rem; }
  }
}
</style>
