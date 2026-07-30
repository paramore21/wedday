<script setup>
import { useInView } from '../composables/useInView'
import guests from '../assets/guests.json'

const params    = new URLSearchParams(window.location.search)
const guestId   = params.get('id')
const guest     = guestId ? guests[guestId] : null

const { el, isVisible } = useInView()
</script>

<template>
  <section v-if="guest" class="greeting" ref="el" :class="{ 'is-visible': isVisible }">
    <div class="greeting__card">
      <p class="greeting__salutation">{{ guest.greeting }},</p>
      <p class="greeting__text">
        мы с особой радостью приглашаем
        {{ guest.count > 1 ? 'вас' : 'тебя' }}
        разделить с нами один из самых тёплых
        и важных дней нашей жизни.
        {{ guest.count > 1 ? 'Ваше' : 'Твоё' }} присутствие будет для нас настоящим подарком.
      </p>
      <p class="greeting__from">С любовью, Ильнура &amp; Сократ</p>
    </div>
  </section>
</template>

<style scoped lang="scss">
.greeting {
  padding: 5rem 1.5rem;
  display: flex;
  justify-content: center;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.8s ease-out, transform 0.8s ease-out;

  &.is-visible {
    opacity: 1;
    transform: none;
  }

  &__card {
    max-width: 600px;
    text-align: center;
    padding: 2.5rem 2rem;
    background: rgba(255, 255, 255, 0.55);
    border: 1px solid rgba(109, 122, 101, 0.14);
    border-radius: 1.75rem;
    box-shadow: 0 16px 44px rgba(77, 74, 70, 0.05);
  }

  &__salutation {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: clamp(1.6rem, 3.5vw, 2.2rem);
    color: var(--primary-dark);
    margin-bottom: 1rem;
  }

  &__text {
    font-size: 1rem;
    line-height: 1.85;
    color: var(--text-secondary);
    margin-bottom: 1.5rem;
  }

  &__from {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 1.05rem;
    color: var(--primary);
  }

  @media (max-width: 480px) {
    padding: 3.5rem 1rem;
    &__card { padding: 2rem 1.25rem; }
  }
}
</style>
