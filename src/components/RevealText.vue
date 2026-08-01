<script setup>
import { computed } from 'vue'
import { useInView } from '../composables/useInView'

const props = defineProps({
  tag:   { type: String, default: 'h2' },
  text:  { type: String, required: true },
  delay: { type: Number, default: 0 },
})

const { el, isVisible } = useInView({ threshold: 0.4 })
const words = computed(() => props.text.split(' '))
</script>

<template>
  <component :is="tag" ref="el" class="reveal-words">
    <span
      v-for="(word, i) in words"
      :key="i"
      class="rw"
      :class="{ 'rw--in': isVisible }"
      :style="{ transitionDelay: isVisible ? `${props.delay + i * 0.09}s` : '0s' }"
    >{{ word }}{{ i < words.length - 1 ? ' ' : '' }}</span>
  </component>
</template>

<style scoped>
.reveal-words {
  display: block;
}

.rw {
  display: inline-block;
  opacity: 0;
  transform: translateY(0.45em);
  transition: opacity 0.65s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.rw--in {
  opacity: 1;
  transform: none;
}
</style>
