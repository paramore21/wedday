<template>
  <footer class="footer">
    <div class="footer__deco">
      <span /><span class="footer__gem">◆</span><span />
    </div>
    <p class="footer__text">
      Мы создали группу в Telegram для оперативного обмена информацией.
      Все вопросы можно задать там.
    </p>
    <v-btn
      href="https://t.me/+5DmoB9xUFI03ZmQy"
      target="_blank"
      rel="noopener noreferrer"
      color="primary"
      rounded="pill"
      prepend-icon="mdi-send"
    >
      Присоединиться
    </v-btn>
    <p class="footer__sign">С любовью, Ильнура &amp; Сократ</p>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1.25rem;
  padding: 4rem 1.5rem 5rem;
  color: var(--text-secondary);

  &__deco {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    color: var(--primary);
    opacity: 0.45;

    span:not(.footer__gem) {
      display: block;
      width: 48px;
      height: 1px;
      background: currentColor;
    }
  }

  &__gem {
    font-size: 0.38rem;
  }

  &__text {
    font-size: 0.92rem;
    line-height: 1.7;
    max-width: 420px;
    margin: 0;
  }

  &__sign {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 1.1rem;
    color: var(--primary-dark);
    margin: 0;
  }
}
</style>
