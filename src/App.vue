<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import Hero from './components/Hero.vue'
import Greeting from './components/Greeting.vue'
import Story from './components/Story.vue'
import Location from './components/Location.vue'
import GuestNotes from './components/GuestNotes.vue'
import Rsvp from './components/Rsvp.vue'
import FooterSection from './components/FooterSection.vue'
import AdminPage from './components/AdminPage.vue'
import FloatingPetals from './components/FloatingPetals.vue'

const isAdmin = computed(() => window.location.hash === '#my-papaya-admin-page')

// ── Scroll-linked gradient ─────────────────────────────
const scrollProg = ref(0)

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight
  scrollProg.value = max > 0 ? Math.min(window.scrollY / max, 1) : 0
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))

function lerp(a, b, t) { return a + (b - a) * t }

const shellStyle = computed(() => {
  const p = scrollProg.value
  // Top: hsl(40,33%,96%) → hsl(38,28%,91%)
  // Bot: hsl(38,33%,93%) → hsl(34,26%,87%)
  const tH = lerp(40, 38, p), tS = lerp(33, 28, p), tL = lerp(96, 91, p)
  const bH = lerp(38, 34, p), bS = lerp(33, 26, p), bL = lerp(93, 87, p)
  return {
    background: `linear-gradient(180deg,hsl(${tH},${tS}%,${tL}%) 0%,hsl(${bH},${bS}%,${bL}%) 100%)`
  }
})
</script>

<template>
  <AdminPage v-if="isAdmin" />
  <template v-else>
    <FloatingPetals />
    <v-app>
      <v-main class="page-shell" :style="shellStyle">
        <Hero />
        <Greeting />
        <Story />
        <Location />
        <GuestNotes />
        <Rsvp />
        <FooterSection />
      </v-main>
    </v-app>
  </template>
</template>

<style scoped lang="scss">
.page-shell {
  /* fallback before JS runs */
  background: linear-gradient(180deg, #f7f4ef 0%, #f2ebdf 100%);
}
</style>
