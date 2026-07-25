<script setup>
import { ref, onMounted } from 'vue'
import { animate } from 'motion'

const notesRef = ref(null)

onMounted(() => {
  if (notesRef.value) {
    animate(notesRef.value, { opacity: [0, 1], y: [24, 0] }, { duration: 0.8, delay: 0.15, easing: 'ease-out' })
  }
})
</script>

<template>
  <section class="guest-notes" ref="notesRef">
    <div class="guest-notes__content">
      <p class="eyebrow">Пожелания гостям</p>
      <h2>Делитесь с нами моментами этого дня</h2>
      <p>
        Мы будем особенно благодарны, если вы сохраните и отправите нам фотографии,
        которые сделаете в этот вечер. Это станет для нас маленьким сокровищем.
      </p>
      <div class="guest-notes__qr">
        <div class="guest-notes__qr-box">QR</div>
        <p>Скоро здесь будет сервис для загрузки фотографий в облако.</p>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.guest-notes {
  min-height: 100vh;
  padding: 7rem 1.5rem;

  &__content {
    max-width: 780px;
    margin: 0 auto;
    padding: 2.5rem;
    border-radius: 2rem;
    background: rgba(255,255,255,0.6);
    border: 1px solid rgba(109, 122, 101, 0.16);
    box-shadow: 0 16px 44px rgba(77, 74, 70, 0.06);
  }

  h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2rem, 3.2vw, 2.6rem);
    margin: 0.5rem 0 1rem;
    color: var(--primary-dark);
  }

  p {
    line-height: 1.75;
  }

  .eyebrow {
    text-transform: uppercase;
    letter-spacing: 0.35em;
    font-size: 0.8rem;
    color: var(--primary);
    margin-bottom: 0.25rem;
  }

  &__qr {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-top: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(109, 122, 101, 0.14);
  }

  &__qr-box {
    width: 96px;
    height: 96px;
    border-radius: 1rem;
    display: grid;
    place-items: center;
    background: linear-gradient(135deg, var(--primary), var(--accent));
    color: white;
    font-weight: 600;
    letter-spacing: 0.2em;
  }
}
</style>
