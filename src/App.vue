<script setup>
import Hero from './components/Hero.vue'
import Greeting from './components/Greeting.vue'
import Story from './components/Story.vue'
import Location from './components/Location.vue'
import GuestNotes from './components/GuestNotes.vue'
import Rsvp from './components/Rsvp.vue'
import FooterSection from './components/FooterSection.vue'
</script>

<template>
  <v-app>
    <v-main class="page-shell">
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

<style scoped lang="scss">
.page-shell {
  background: linear-gradient(180deg, #f7f4ef 0%, #f2ebdf 100%);
}
</style>
