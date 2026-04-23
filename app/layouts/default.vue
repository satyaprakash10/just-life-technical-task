<template>
  <div class="app-layout">
    <AppNavbar />
    <main id="main-content" class="main-content" tabindex="-1">
      <slot />
    </main>
  </div>
</template>

<style lang="scss" scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  max-width: var(--layout-max-width);
  margin: 0 auto;
  width: 100%;
  padding: 40px 16px;

  @media (max-width: 959px) {
    padding: 24px 16px;
  }

  &:focus {
    outline: none;
  }
}
</style>
