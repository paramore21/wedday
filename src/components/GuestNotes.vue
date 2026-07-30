<script setup>
import { useInView } from '../composables/useInView'

const { el: sectionRef, isVisible } = useInView()
</script>

<template>
  <section class="guest-notes" ref="sectionRef" :class="{ 'is-visible': isVisible }">
    <div class="guest-notes__content">
      <p class="eyebrow">Пожелания гостям</p>
      <h2>Делитесь с нами моментами этого дня</h2>
      <p class="guest-notes__text">
        Мы будем особенно благодарны, если вы сохраните и отправите нам фотографии,
        которые сделаете в этот вечер. Это станет для нас маленьким сокровищем.
      </p>
      <div class="guest-notes__qr">
        <div class="guest-notes__qr-box">
          <VIcon icon="mdi-qrcode" size="40" color="white" />
        </div>
        <p class="guest-notes__qr-text">Скоро здесь появится сервис для загрузки фотографий.</p>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.guest-notes {
  min-height: 100vh;
  padding: 7rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.8s ease-out, transform 0.8s ease-out;

  &.is-visible {
    opacity: 1;
    transform: none;
  }

  &__content {
    max-width: 720px;
    width: 100%;
    padding: 3rem 2.5rem;
    border-radius: 2rem;
    background: rgba(255, 255, 255, 0.58);
    border: 1px solid rgba(109, 122, 101, 0.13);
    box-shadow: 0 16px 44px rgba(77, 74, 70, 0.06);
  }

  h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.8rem, 3vw, 2.4rem);
    margin: 0.4rem 0 1rem;
    color: var(--primary-dark);
  }

  .eyebrow {
    text-transform: uppercase;
    letter-spacing: 0.38em;
    font-size: 0.78rem;
    color: var(--primary);
  }

  &__text {
    font-size: 0.97rem;
    line-height: 1.8;
    color: var(--text-secondary);
    margin-bottom: 0;
  }

  &__qr {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    margin-top: 1.75rem;
    padding-top: 1.75rem;
    border-top: 1px solid rgba(109, 122, 101, 0.12);
  }

  &__qr-box {
    flex-shrink: 0;
    width: 90px;
    height: 90px;
    border-radius: 1rem;
    display: grid;
    place-items: center;
    background: linear-gradient(135deg, var(--primary), var(--accent));
  }

  &__qr-text {
    font-size: 0.9rem;
    color: var(--text-secondary);
    line-height: 1.6;
    margin: 0;
  }

  @media (max-width: 600px) {
    min-height: auto;
    padding: 4rem 1rem;

    &__content {
      padding: 2rem 1.25rem;
    }

    &__qr {
      flex-direction: column;
      align-items: flex-start;
    }
  }
}
</style>
