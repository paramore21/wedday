<script setup>
import { ref, onMounted } from 'vue'
import { animate } from 'motion'

const formRef = ref(null)
const submitted = ref(false)
const loading = ref(false)
const showDrinkError = ref(false)

const drinks = [
  {
    value: '🍾 Игристое',
  },
  {
    value: '🍺 Пиво',
  },
  {
    value: '🍷 Вино',
  },
  {
    value: '🥃 Крепкий алкоголь',
  },
  {
    value: '🏋️ Я за ЗОЖ и безалкогольные напитки'
  }
]

const form = ref({
  name: '',
  attendance: '',
  drinks: [],
  wineComment: '',
  strongComment: '',
  allergies: '',
  comment: ''
})

const requiredRule = [
  v => !!v || 'Это поле обязательно'
]

const submit = async () => {
  showDrinkError.value = false

  if (form.value.drinks.length === 0) {
    showDrinkError.value = true
    return
  }

  loading.value = true

  const drinks = []


  try {
    const body = new URLSearchParams()
    body.append('entry.1588348215', form.value.name)
    body.append('entry.400723106', form.value.attendance)
    form.value.drinks.forEach(drink => {
        body.append('entry.1276549762', drink)
    })
        body.append('entry.600676566', form.value.drinkComment || '')

1314860388

        body.append('entry.1314860388', form.value.comment || '')


    await fetch(
      'https://docs.google.com/forms/d/e/1FAIpQLSd1JVUOxK1TLCPRog5jeQEpx8wmvmaUGY_6BGNLVBY1fTjeUQ/formResponse',
      {
        method: 'POST',
        mode: 'no-cors',
        body,
      }
    )

    submitted.value = true
  } catch (e) {
    console.error(e)
    alert('Не удалось отправить форму.')
  } finally {
    loading.value = false
  }
}
onMounted(() => {
  if (formRef.value) {
    animate(formRef.value, { opacity: [0, 1], y: [18, 0] }, { duration: 0.8, delay: 0.1, easing: 'ease-out' })
  }
})
</script>

<template>
    <section class="rsvp">
        <VCard
        ref="formRef"
        max-width="760"
        rounded="xl"
        elevation="3"
        color="rgba(255,255,255,.6)"
        >
        <VCardText class="pa-8">

            <h2 class="text-center mb-8">
            Мы будем очень рады видеть вас на нашей свадьбе!
            </h2>

            <h4 class="eyebrow text-center mb-6">
             Нам бы хотелось знать, сможете ли вы присутствовать и какие напитки предпочитаете.
            </h4>

            <VForm
            v-if="!submitted"
            @submit.prevent="submit"
            class="d-flex flex-column ga-6"
            >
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
                { title: '💕 Конечно да!', value: '💕 Конечно да!' },
                { title: 'К сожалению нет', value: 'К сожалению нет' }
                ]"
                item-title="title"
                item-value="value"
                variant="outlined"
                density="comfortable"
                rounded="lg"
                :rules="requiredRule"
            />

            <div>
                <div class="text-subtitle-1 mb-3">
                Какие напитки вы предпочитаете?
                </div>

                <div class="drinks">
                    <VCard
                        v-for="drink in drinks"
                        :key="drink.value"
                        variant="outlined"
                        rounded="lg"
                        class="pa-3"
                    >
                        <VCheckbox
                        v-model="form.drinks"
                        :value="drink.value"
                        :label="drink.value"
                        hide-details
                        color="primary"
                        />

                        <VExpandTransition>
                            <VTextField
                                v-if="form.drinks.some(drink =>
                                ['🍷 Вино', '🥃 Крепкий алкоголь'].includes(drink)
                                )"
                                v-model="form.drinkComment"
                                label="Уточнение"
                                placeholder="Например: красное сухое, коньяк, джин"
                                variant="outlined"
                                density="comfortable"
                                rounded="lg"
                                class="mt-4"
                            />
                        </VExpandTransition>
                    </VCard>
                    <div class="text-error text-caption mt-2" v-if="showDrinkError">
                    Выберите хотя бы один вариант.
                    </div>
                </div>
            </div>

            <VTextarea
                v-model="form.comment"
                label="Есть ли пожелания?"
                placeholder="Например, пожелания по рассадке, аллергии или диета"
                variant="outlined"
                rows="4"
                auto-grow
                rounded="lg"
            />

            <VBtn
                type="submit"
                color="primary"
                size="large"
                rounded="pill"
                block
            >
                Отправить
            </VBtn>

            </VForm>

            <div
            v-else
            class="text-center py-8"
            >
            <h3 class="text-h4 mb-3">
                Спасибо ❤️
            </h3>

            <p class="text-body-1">
                Увидимся на свадьбе!
            </p>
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

  h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2rem, 3.2vw, 2.6rem);
    margin: 0.5rem 0 1.2rem;
    color: var(--primary-dark);
  }

  .eyebrow {
    text-transform: uppercase;
    letter-spacing: 0.35em;
    font-size: 0.8rem;
    color: var(--primary);
    margin-bottom: 0.25rem;
  }

  &__form {
    display: grid;
    gap: 1rem;

    label {
      display: grid;
      gap: 0.45rem;
      font-size: 0.95rem;
      color: var(--text-secondary);
    }

    input,
    select {
      width: 100%;
      padding: 0.9rem 1rem;
      border: 1px solid rgba(109, 122, 101, 0.22);
      border-radius: 0.9rem;
      background: rgba(247, 244, 239, 0.9);
      color: var(--text);
      font: inherit;
      outline: none;

      &:focus {
        border-color: var(--primary);
      }
    }

    button {
      margin-top: 0.5rem;
      border: none;
      padding: 0.9rem 1.3rem;
      border-radius: 999px;
      background: var(--primary);
      color: white;
      font: inherit;
      cursor: pointer;
      transition: transform 0.25s ease;

      &:hover {
        transform: translateY(-2px);
      }
    }
  }

  &__thanks {
    padding: 1.2rem 0 0.2rem;

    h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.7rem;
      margin-bottom: 0.6rem;
      color: var(--primary-dark);
    }
  }
}
.drinks {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.drink {
  padding: 1rem 1.25rem;
  border: 1px solid rgba(109, 122, 101, .16);
  border-radius: 18px;
  background: rgba(255,255,255,.65);
  transition: all .25s ease;

  &:hover {
    border-color: var(--primary);
    background: rgba(142,155,130,.05);
  }

  &__comment {
    margin: .25rem 0 .25rem 2.8rem;
  }
}
</style>
