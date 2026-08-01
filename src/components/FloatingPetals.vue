<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const container = ref(null)
const anims = []

onMounted(() => {
  if (!container.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const colors = ['#8E9B82', '#9aab8e', '#C9B7A5', '#b5a090', '#b5945b']
  const count = window.innerWidth < 768 ? 5 : 12

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div')
    const size = 7 + Math.random() * 9
    const drift = (Math.random() - 0.5) * 220
    const rotation = (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 300)
    const opacity = 0.13 + Math.random() * 0.17
    const duration = 22000 + Math.random() * 20000
    const delay = Math.random() * 28000

    Object.assign(el.style, {
      position: 'absolute',
      top: '-30px',
      left: `${Math.random() * 100}%`,
      width: `${size}px`,
      height: `${size * 1.5}px`,
      borderRadius: '50% 0 50% 0',
      background: colors[Math.floor(Math.random() * colors.length)],
      pointerEvents: 'none',
    })

    container.value.appendChild(el)

    const anim = el.animate([
      { transform: 'translateY(0) translateX(0) rotate(0deg)', opacity: 0 },
      { transform: `translateY(15vh) translateX(${drift * 0.2}px) rotate(${rotation * 0.15}deg)`, opacity, offset: 0.07 },
      { transform: `translateY(85vh) translateX(${drift * 0.85}px) rotate(${rotation * 0.85}deg)`, opacity, offset: 0.93 },
      { transform: `translateY(110vh) translateX(${drift}px) rotate(${rotation}deg)`, opacity: 0 },
    ], { duration, delay, iterations: Infinity, easing: 'linear' })

    anims.push(anim)
  }
})

onUnmounted(() => anims.forEach(a => a.cancel()))
</script>

<template>
  <div ref="container" class="petals" aria-hidden="true" />
</template>

<style scoped>
.petals {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}
</style>
