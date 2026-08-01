<script setup>
import { ref, onMounted } from 'vue'

const phase = ref(0) // 0 = tagline visible, 1 = names typing
const typedText = ref('')
const doneTyping = ref(false)
const fullText = 'Ильнура & Сократ'

onMounted(() => {
  setTimeout(() => {
    phase.value = 1

    let i = 0
    const timer = setInterval(() => {
      typedText.value = fullText.slice(0, ++i)
      if (i >= fullText.length) {
        clearInterval(timer)
        doneTyping.value = true
      }
    }, 85)
  }, 2700)
})
</script>

<template>
  <section class="hero">
    <div class="hero__bg" />

    <div class="hero__stage">
      <!-- Phase 1: "this IS love" -->
      <div class="tagline" :class="{ 'tagline--out': phase >= 1 }">
        <span class="t-word t-this">this</span>
        <span class="t-is my-5">IS</span>
        <span class="t-word t-love">love</span>
      </div>

      <!-- Phase 2: typewriter names -->
      <Transition name="reveal">
        <div v-if="phase >= 1" class="names">
          <div class="names__deco">
            <span class="names__line" />
            <span class="names__gem">◆</span>
            <span class="names__line" />
          </div>

          <h1 class="names__h1">
            {{ typedText }}<span v-if="!doneTyping" class="cursor">|</span>
          </h1>

          <Transition name="fade-up">
            <p v-if="doneTyping" class="names__date">05 сентября 2026</p>
          </Transition>
        </div>
      </Transition>
    </div>
  </section>
</template>

<style scoped lang="scss">
@keyframes t-in {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: none; }
}

@keyframes blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}

.hero {
  position: relative;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  &__bg {
    position: absolute;
    inset: 0;
    background: url('../assets/img/leaves.avif') center / cover no-repeat;

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(
        160deg,
        rgba(247, 244, 239, 0.80) 0%,
        rgba(242, 235, 223, 0.70) 55%,
        rgba(247, 244, 239, 0.85) 100%
      );
    }
  }

  &__stage {
    position: relative;
    z-index: 1;
    display: grid;
    place-items: center;
    padding: 2rem 1.5rem;
    width: 100%;

    > * { grid-area: 1 / 1; }
  }
}

/* ── Tagline phase ── */
.tagline {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: opacity 0.65s ease, transform 0.65s ease;

  &--out {
    opacity: 0;
    transform: translateY(-10px);
    pointer-events: none;
  }
}

.t-word {
  font-family: 'Manrope', sans-serif;
  font-weight: 300;
  font-size: clamp(0.85rem, 1.8vw, 1.1rem);
  letter-spacing: 0.5em;
  text-transform: uppercase;
  color: var(--text-secondary);
  opacity: 0;
  animation: t-in 0.55s ease-out both;
}

.t-this { animation-delay: 0.3s; }
.t-love { animation-delay: 1.1s; }

.t-is {
  font-family: 'Great Vibes', cursive;
  font-size: clamp(7rem, 20vw, 13rem);
  line-height: 0.9;
  color: var(--primary-dark);
  opacity: 0;
  animation: t-in 0.9s ease-out 0.7s both;
}

/* ── Names / typewriter phase ── */
.names {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;

  &__deco {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    color: var(--primary);
    opacity: 0.5;
    margin-bottom: 1rem;
  }

  &__line {
    display: block;
    width: clamp(32px, 6vw, 64px);
    height: 1px;
    background: currentColor;
  }

  &__gem { font-size: 0.38rem; }

  &__h1 {
    font-family: 'Cormorant Garamond', serif;
    font-weight: 400;
    font-size: clamp(2.8rem, 7vw, 5rem);
    line-height: 1.1;
    color: var(--primary-dark);
    margin: 0;
    min-height: 1.2em; /* prevent layout jump while typing */
  }

  &__date {
    font-family: 'Manrope', sans-serif;
    font-weight: 300;
    font-size: clamp(0.75rem, 1.4vw, 0.88rem);
    letter-spacing: 0.38em;
    text-transform: uppercase;
    color: var(--text-secondary);
    margin-top: 0.9rem;
  }
}

.cursor {
  font-weight: 300;
  color: var(--primary);
  animation: blink 0.75s step-end infinite;
}

/* ── Transitions ── */
.reveal-enter-active {
  transition: opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s;
}
.reveal-enter-from {
  opacity: 0;
  transform: translateY(16px);
}

.fade-up-enter-active {
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.fade-up-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

/* ── Mobile ── */
@media (max-width: 480px) {
  .t-is { font-size: clamp(5rem, 24vw, 7.5rem); }
  .names__h1 { font-size: clamp(2.2rem, 9vw, 3rem); }
}
</style>
