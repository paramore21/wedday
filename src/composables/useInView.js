import { ref, onMounted, onUnmounted } from 'vue'

export function useInView(options = {}) {
  const el = ref(null)
  const isVisible = ref(false)
  let observer

  onMounted(() => {
    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        isVisible.value = true
        observer.unobserve(entry.target)
      }
    }, {
      threshold: 0.2,
      rootMargin: '0px 0px -15% 0px',
      ...options
    })

    if (el.value) observer.observe(el.value)
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  return { el, isVisible }
}