<script setup>
import { ref } from 'vue'
import { useInView } from '../composables/useInView'
import guests from '../assets/guests.json'
import RevealText from './RevealText.vue'

const { el: sectionRef, isVisible } = useInView()

// Pre-fill from URL guest param
const guestId   = new URLSearchParams(window.location.search).get('id')
const guestData = guestId ? guests[guestId] : null

const formRef = ref(null)
const submitted = ref(false)
const loading = ref(false)
const showDrinkError = ref(false)

const drinks = [
  { value: 'Игристое',          label: 'Игристое',          icon: 'mdi-glass-flute' },
  { value: 'Пиво',              label: 'Пиво',              icon: 'mdi-beer-outline' },
  { value: 'Вино',              label: 'Вино',              icon: 'mdi-glass-wine' },
  { value: 'Крепкий алкоголь', label: 'Крепкий алкоголь', icon: 'mdi-glass-cocktail' },
  { value: 'Безалкогольное',   label: 'Я за ЗОЖ',         icon: 'mdi-leaf' },
]

const form = ref({
  name: guestData?.displayName || '',
  attendance: '',
  drinks: [],
  drinkComment: '',
  comment: '',
})

const requiredRule = [v => !!v || 'Это поле обязательно']

function launchConfetti() {
  const colors = ['#8E9B82', '#C9B7A5', '#b5945b', '#d4c5a9', '#6E7A65', '#f0e6d3']
  const count = window.innerWidth < 768 ? 50 : 110
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el = document.createElement('div')
      const size = 5 + Math.random() * 8
      const isCircle = Math.random() > 0.4
      Object.assign(el.style, {
        position: 'fixed',
        top: '-20px',
        left: Math.random() * window.innerWidth + 'px',
        width: size + 'px',
        height: (isCircle ? size : size * 0.35) + 'px',
        background: colors[Math.floor(Math.random() * colors.length)],
        borderRadius: isCircle ? '50%' : '2px',
        pointerEvents: 'none',
        zIndex: '9999',
      })
      document.body.appendChild(el)
      const duration = 2000 + Math.random() * 2000
      const drift = (Math.random() - 0.5) * 300
      const rotation = (Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 360)
      el.animate([
        { transform: `translateY(0) translateX(0) rotate(0deg)`, opacity: 1 },
        { transform: `translateY(100vh) translateX(${drift}px) rotate(${rotation}deg)`, opacity: 0 },
      ], { duration, easing: 'ease-in', fill: 'forwards' })
      setTimeout(() => el.remove(), duration + 100)
    }, Math.random() * 900)
  }
}

const needsDrinkComment = () =>
  form.value.drinks.some(d => ['Вино', 'Крепкий алкоголь'].includes(d))

const submit = async () => {
  showDrinkError.value = false

  const { valid } = await formRef.value.validate()
  if (!valid) return

  if (form.value.drinks.length === 0) {
    showDrinkError.value = true
    return
  }

  loading.value = true

  try {
    const body = new URLSearchParams()
    body.append('entry.1588348215', form.value.name)
    body.append('entry.400723106', form.value.attendance)
    form.value.drinks.forEach(d => body.append('entry.1276549762', d))
    if (form.value.drinkComment) body.append('entry.600676566', form.value.drinkComment)
    if (form.value.comment) body.append('entry.1314860388', form.value.comment)

    await fetch(
      'https://docs.google.com/forms/d/e/1FAIpQLSd1JVUOxK1TLCPRog5jeQEpx8wmvmaUGY_6BGNLVBY1fTjeUQ/formResponse',
      { method: 'POST', mode: 'no-cors', body }
    )

    submitted.value = true
    if (form.value.attendance === 'Конечно да!') launchConfetti()
  } catch (e) {
    console.error(e)
    alert('Не удалось отправить форму.')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="rsvp" ref="sectionRef" :class="{ 'is-visible': isVisible }">
    <VCard max-width="700" rounded="xl" elevation="0" class="rsvp__card">
      <VCardText class="pa-8 pa-sm-6">

        <RevealText
          tag="h2"
          text="Мы будем очень рады видеть вас"
          class="rsvp__title text-center mb-2"
        />
        <p class="rsvp__sub text-center mb-8">
          Пожалуйста, подтвердите ваше присутствие и расскажите о предпочтениях.
        </p>

        <VForm v-if="!submitted" ref="formRef" @submit.prevent="submit" class="d-flex flex-column ga-5">

          <VTextField
            v-model="form.name"
            label="Имя"
            placeholder="Ваше имя"
            variant="outlined"
            density="comfortable"
            rounded="lg"
            :rules="requiredRule"
          />

          <VSelect
            v-model="form.attendance"
            label="Будете присутствовать?"
            :items="[
              { title: 'Конечно да!',        value: 'Конечно да!' },
              { title: 'К сожалению нет',    value: 'К сожалению нет' },
            ]"
            item-title="title"
            item-value="value"
            variant="outlined"
            density="comfortable"
            rounded="lg"
            :rules="requiredRule"
          >
            <template #prepend-inner>
              <VIcon icon="mdi-heart-outline" size="small" class="mr-1" />
            </template>
          </VSelect>

          <div>
            <p class="rsvp__label mb-3">Какие напитки вы предпочитаете?</p>

            <div class="drinks">
              <label
                v-for="drink in drinks"
                :key="drink.value"
                class="drink-item"
                :class="{ 'drink-item--checked': form.drinks.includes(drink.value) }"
              >
                <VCheckbox
                  v-model="form.drinks"
                  :value="drink.value"
                  hide-details
                  color="primary"
                  density="compact"
                  class="drink-checkbox"
                />
                <VIcon :icon="drink.icon" size="18" class="drink-icon" />
                <span class="drink-label">{{ drink.label }}</span>
              </label>
            </div>

            <VExpandTransition>
              <VTextField
                v-if="needsDrinkComment()"
                v-model="form.drinkComment"
                label="Уточните предпочтения"
                placeholder="Например: красное сухое, коньяк, джин"
                variant="outlined"
                density="comfortable"
                rounded="lg"
                class="mt-4"
              />
            </VExpandTransition>

            <p v-if="showDrinkError" class="text-error text-caption mt-2">
              Выберите хотя бы один вариант.
            </p>
          </div>

          <VTextarea
            v-model="form.comment"
            label="Пожелания"
            placeholder="Пожелания по рассадке, аллергии или диета"
            variant="outlined"
            rows="3"
            auto-grow
            rounded="lg"
          />

          <VBtn
            type="submit"
            color="primary"
            size="large"
            rounded="pill"
            block
            :loading="loading"
          >
            Отправить
          </VBtn>

        </VForm>

        <div v-else class="text-center py-10">
          <VIcon icon="mdi-heart" color="primary" size="48" class="mb-4" />
          <h3 class="rsvp__thanks-title mb-2">Спасибо!</h3>
          <p class="rsvp__sub">Увидимся на свадьбе.</p>
        </div>

      </VCardText>
    </VCard>
  </section>
</template>

<style scoped lang="scss">
.rsvp {
  min-height: 100vh;
  padding: 7rem 1.5rem 8rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.8s ease-out, transform 0.8s ease-out;

  &.is-visible {
    opacity: 1;
    transform: none;
  }

  &__card {
    width: 100%;
    background: rgba(255, 255, 255, 0.6) !important;
    border: 1px solid rgba(109, 122, 101, 0.12);
    backdrop-filter: blur(8px);
  }

  &__title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.8rem, 3vw, 2.4rem);
    color: var(--primary-dark);
  }

  &__sub {
    font-size: 0.9rem;
    color: var(--text-secondary);
    line-height: 1.7;
  }

  &__label {
    font-size: 0.9rem;
    color: var(--text-secondary);
  }

  &__thanks-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 2rem;
    color: var(--primary-dark);
  }

  @media (max-width: 480px) {
    padding: 5rem 1rem 6rem;

    :deep(.pa-8) { padding: 1.5rem !important; }
  }
}

.drinks {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.drink-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 1rem;
  border: 1px solid rgba(109, 122, 101, 0.18);
  border-radius: 12px;
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease;

  &:hover {
    border-color: var(--primary);
    background: rgba(142, 155, 130, 0.04);
  }

  &--checked {
    border-color: var(--primary);
    background: rgba(142, 155, 130, 0.07);
  }
}

.drink-checkbox {
  flex-shrink: 0;
  :deep(.v-selection-control) { min-height: unset; }
}

.drink-icon {
  color: var(--primary);
  flex-shrink: 0;
}

.drink-label {
  font-size: 0.95rem;
  color: var(--text);
}
</style>
