<template>
  <section class="hero">
    <div class="hero_bg">
    <div class="hero__frame">
      <div class="hero__octagon hero__octagon--1"></div>
      <div class="hero__octagon hero__octagon--2"></div>
      <div class="hero__octagon hero__octagon--3"></div>
      <div class="hero__octagon hero__octagon--4"></div>
      <div class="hero__octagon hero__octagon--5"></div>

      <div class="hero__content">
        <h1>Ильнура <br>&amp; <br>Сократ</h1>
        <p class="hero__date">05 сентября 2026</p>
      </div>
    </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@keyframes hero-grow-in {
  from {
    opacity: 0;
    scale: 0.8;
  }
  to {
    opacity: 1;
    scale: 1;
  }
}

.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem 1.5rem;
  overflow: hidden;

  .hero_bg {
    background-image: url('../assets/img/leaves.avif');
    background-size: cover;
    background-position: center;
    animation: hero-grow-in 0.9s ease-out 0.55s both;
  }
  &__frame {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    height: 50vh;
    animation: hero-grow-in 0.9s ease-out 0.55s both;
  }

  &__octagon {
    position: absolute;
    inset: 0;
    z-index: 1;
    background: transparent;
    pointer-events: none;
    opacity: 0;
    animation: hero-grow-in 0.9s ease-out both;

    &--1 {
      inset: -0.1rem;
      border: 2.5px solid #c1d1b2;
      opacity: 0.45;
      transform: rotate(0deg);
      animation-delay: 0.1s;
    }

    &--2 {
      inset: clamp(-0.8rem, -3vw, -0.7rem);
      border: 2.5px solid var(--accent);
      opacity: 0.35;
      transform: rotate(6deg);
      animation-delay: 0.18s;
    }

    &--3 {
      inset: clamp(-2.7rem, -4vw, -1rem);
      border: 2.5px solid #d6b88a;
      opacity: 0.3;
      transform: rotate(8deg);
      animation-delay: 0.26s;
    }

    &--4 {
      inset: clamp(-2rem, -3.5vw, -0.8rem);
      border: 2.5px solid var(--primary);
      opacity: 0.3;
      transform: rotate(353deg);
      animation-delay: 0.34s;
    }

    &--5 {
      inset: clamp(-3rem, -4.5vw, -1.1rem);
      border: 2.5px solid var(--accent);
      opacity: 0.3;
      transform: rotate(178deg);
      animation-delay: 0.42s;
    }
  }

  &__content {
    align-self: center;
    position: relative;
    z-index: 2;
    width: clamp(260px, 82vw, 760px);
    padding: 1.2rem 2.2rem;
    border-radius: 2rem;
    box-sizing: border-box;
    opacity: 0;
    animation: hero-grow-in 0.9s ease-out 0.55s both;
  }

  h1 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2.8rem, 5vw, 4.2rem);
    line-height: 1.05;
    margin: 11.25rem 0 0.8rem;
    color: var(--primary-dark);
    opacity: 0;
    animation: hero-grow-in 0.8s ease-out 0.7s both;
  }

  .eyebrow {
    text-transform: uppercase;
    letter-spacing: 0.35em;
    font-size: 0.8rem;
    color: var(--primary);
    margin-bottom: 0.4rem;
  }

  &__date {
    font-size: 1.1rem;
    color: var(--text-secondary);
    margin-bottom: 1.4rem;
    opacity: 0;
    animation: hero-grow-in 0.8s ease-out 0.85s both;
  }

  &__button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.9rem 1.25rem;
    border-radius: 999px;
    text-decoration: none;
    background: var(--primary);
    color: white;
    transition: transform 0.25s ease, box-shadow 0.25s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 24px rgba(109, 122, 101, 0.18);
    }
  }

  @media (max-width: 640px) {
    padding: 1.5rem 1rem;

    &__content {
      padding: 1rem 1.4rem;
    }

    &__octagon {
      border-width: 1.5px;
    }
  }

  @media (max-width: 420px) {
    padding: 1.25rem 0.75rem;

    &__content {
      width: clamp(240px, 88vw, 480px);
      padding: 0.9rem 1.1rem;
    }

    h1 {
      font-size: clamp(2.1rem, 9vw, 2.8rem);
    }

    &__octagon--4,
    &__octagon--5 {
      display: none;
    }

    &__octagon--2 {
      inset: -0.5rem;
    }

    &__octagon--3 {
      inset: -0.85rem;
    }
  }
}
</style>
