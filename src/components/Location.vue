<script setup>
import { ref, onMounted } from 'vue'
import { animate } from 'motion'

const locationRef = ref(null)

onMounted(() => {
  if (locationRef.value) {
    animate(locationRef.value, { opacity: [0, 1], y: [24, 0] }, { duration: 0.8, delay: 0.15, easing: 'ease-out' })
  }
})
</script>

<template>
  <section class="location" ref="locationRef">
    <div class="location__image" />
    <div class="location__content">
      <p class="eyebrow">Локация</p>
      <h2>Ресторан Santini</h2>
      <p class="location__address">Ташкент, ул. Каранкул, 88</p>
      <p class="location__address">Сбор гостей в 18:00</p>
      <div class="location__actions">
        <a
          class="btn"
          href="https://yandex.uz/maps/-/CTe-uHz4"
          target="_blank"
          rel="noopener"
        >
          Построить маршрут
        </a>
        <a
          class="btn btn--ghost"
          href="https://taxi.yandex.uz/order?gfrom=,&gto=41.356172,69.303084&tariff=business&lang=ru&utm_source=yamaps&utm_medium=2334692&ref=2334692"
          target="_blank"
          rel="noopener"
        >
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

  &__image {
    min-height: 420px;
    border-radius: 2rem;
    background: linear-gradient(135deg, rgba(142, 155, 130, 0.4), rgba(201, 183, 165, 0.1)),
      url('https://avatars.mds.yandex.net/get-altay/14599414/2a00000198eb0501f88fdbeeb9ed8af582e4/XXXL') center/cover;
    box-shadow: 0 20px 50px rgba(77, 74, 70, 0.1);
  }

  &__content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 2rem 0;
  }

  h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2rem, 3.3vw, 2.8rem);
    margin: 0.5rem 0 1rem;
    color: var(--primary-dark);
  }

  .eyebrow {
    text-transform: uppercase;
    letter-spacing: 0.35em;
    font-size: 0.8rem;
    color: var(--primary);
    margin-bottom: 0.25rem;
  }

  &__address {
    font-size: 1.05rem;
    margin-bottom: 1.5rem;
    color: var(--text-secondary);
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.9rem;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.85rem 1.2rem;
    border-radius: 999px;
    text-decoration: none;
    background: var(--primary);
    color: white;
    transition: transform 0.25s ease, box-shadow 0.25s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 14px 24px rgba(109, 122, 101, 0.18);
    }
  }

  .btn--ghost {
    background: transparent;
    color: var(--primary-dark);
    border: 1px solid rgba(109, 122, 101, 0.28);
  }
}

@media (max-width: 900px) {
  .location {
    grid-template-columns: 1fr;
  }
}
</style>
