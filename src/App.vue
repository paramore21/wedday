<script setup>
import { computed } from 'vue'
import Hero from './components/Hero.vue'
import Greeting from './components/Greeting.vue'
import Story from './components/Story.vue'
import Location from './components/Location.vue'
import GuestNotes from './components/GuestNotes.vue'
import Rsvp from './components/Rsvp.vue'
import FooterSection from './components/FooterSection.vue'
import AdminPage from './components/AdminPage.vue'

const isAdmin = computed(() => window.location.hash === '#my-papaya-admin-page')
</script>

<template>
  <AdminPage v-if="isAdmin" />
  <v-app v-else>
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
