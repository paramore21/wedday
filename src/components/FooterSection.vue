<template>
  <footer class="footer">
    <p>Мы создали группу для оперативного обмена информацией. Все интересующие вопросы можно задать там)</p>
    <v-btn
    href="https://t.me/+1J0g3k5j4YQ2YjYy"
    target="_blank"
    rel="noopener noreferrer"
    color="primary"
    size="small"
    rounded="pill"
    >Присоединиться</v-btn>
    <h4>С любовью, Ильнура & Сократ</h4>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 2rem 1.5rem 3rem;
  color: var(--text-secondary);
  font-size: 0.95rem;

  a {
    color: var(--primary-dark);
    text-decoration: none;
  }
}

@media (max-width: 680px) {
  .footer {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
