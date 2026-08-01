<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const phase      = ref(0)
const typedText  = ref('')
const doneTyping = ref(false)
const fullText   = 'Ильнура & Сократ'
const bgRef      = ref(null)

// ── Countdown ──────────────────────────────────────────
const weddingDate = new Date('2026-09-05T18:00:00')
const countdown   = ref({ days: 0, hours: 0, minutes: 0, seconds: 0 })

function updateCountdown() {
  const diff = weddingDate - Date.now()
  if (diff <= 0) { countdown.value = { days: 0, hours: 0, minutes: 0, seconds: 0 }; return }
  countdown.value = {
    days:    Math.floor(diff / 86400000),
    hours:   Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  }
}

// ── Parallax ───────────────────────────────────────────
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0

function onScroll() {
  if (bgRef.value && !prefersReducedMotion && !isTouch) {
    bgRef.value.style.transform = `translateY(${-window.scrollY * 0.25}px)`
  }
}

let countdownInterval = null

onMounted(() => {
  setTimeout(() => {
    phase.value = 1
    let i = 0
    const timer = setInterval(() => {
      typedText.value = fullText.slice(0, ++i)
      if (i >= fullText.length) { clearInterval(timer); doneTyping.value = true }
    }, 85)
  }, 2700)

  updateCountdown()
  countdownInterval = setInterval(updateCountdown, 1000)

  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  clearInterval(countdownInterval)
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <section class="hero">
    <div class="hero__bg" ref="bgRef" />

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

          <Transition name="fade-up">
            <div v-if="doneTyping" class="countdown">
              <div class="countdown__item">
                <span class="countdown__num">{{ countdown.days }}</span>
                <span class="countdown__label">дней</span>
              </div>
              <span class="countdown__sep">·</span>
              <div class="countdown__item">
                <span class="countdown__num">{{ String(countdown.hours).padStart(2, '0') }}</span>
                <span class="countdown__label">часов</span>
              </div>
              <span class="countdown__sep">·</span>
              <div class="countdown__item">
                <span class="countdown__num">{{ String(countdown.minutes).padStart(2, '0') }}</span>
                <span class="countdown__label">минут</span>
              </div>
              <span class="countdown__sep">·</span>
              <div class="countdown__item">
                <span class="countdown__num">{{ String(countdown.seconds).padStart(2, '0') }}</span>
                <span class="countdown__label">секунд</span>
              </div>
            </div>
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
  height: 100svh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  &__bg {
    position: absolute;
    top: -15%;
    left: 0;
    right: 0;
    height: 130%;
    will-change: transform;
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
    min-height: 1.2em;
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

/* ── Countdown ── */
.countdown {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  margin-top: 1.6rem;
  animation-delay: 0.3s;

  &__item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
    min-width: 2.5ch;
  }

  &__num {
    font-family: 'Cormorant Garamond', serif;
    font-weight: 400;
    font-size: clamp(1.5rem, 3.5vw, 2.2rem);
    line-height: 1;
    color: var(--primary-dark);
    text-align: center;
  }

  &__label {
    font-family: 'Manrope', sans-serif;
    font-weight: 300;
    font-size: 0.58rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--text-secondary);
  }

  &__sep {
    color: var(--primary);
    opacity: 0.35;
    font-size: 1.1rem;
    line-height: 1;
    margin-top: 0.35rem;
  }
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
  .countdown { gap: 0.4rem; }
  .countdown__num { font-size: clamp(1.2rem, 6vw, 1.6rem); }
}
</style>
