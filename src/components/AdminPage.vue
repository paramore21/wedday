<script setup>
import guests from '../assets/guests.json'
import { computed } from 'vue'

const base = import.meta.env.BASE_URL

const list = computed(() => Object.values(guests))

function guestUrl(id) {
  return `${base}?id=${id}`
}
</script>

<template>
  <div class="admin">
    <h1>Гости</h1>
    <ul>
      <li v-for="g in list" :key="g.id">
        <a :href="guestUrl(g.id)" target="_blank">
          <span class="name">{{ g.displayName }}</span>
          <span class="count">{{ g.count }} чел.</span>
        </a>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.admin {
  max-width: 600px;
  margin: 40px auto;
  padding: 0 16px;
  font-family: sans-serif;
}

h1 {
  font-size: 1.4rem;
  margin-bottom: 20px;
  color: #333;
}

ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

li {
  border-bottom: 1px solid #eee;
}

a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 8px;
  text-decoration: none;
  color: #222;
  gap: 12px;
}

a:hover {
  background: #f5f5f5;
}

.name {
  font-size: 1rem;
}

.count {
  font-size: 0.85rem;
  color: #888;
  white-space: nowrap;
}
</style>
