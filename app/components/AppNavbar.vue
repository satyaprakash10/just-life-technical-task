<script setup lang="ts">
import { NEWS_CATEGORIES } from '~/config/site'

const route = useRoute()

const navItems = computed(() => [
  { to: '/', label: 'Home' },
  ...NEWS_CATEGORIES.map(c => ({
    to: `/category/${c.slug}`,
    label: c.label,
  })),
])

const menuOpen = ref(false)

function closeMenu() {
  menuOpen.value = false
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

watch(
  () => route.fullPath,
  () => {
    closeMenu()
  },
)

watch(menuOpen, (open) => {
  if (!import.meta.client) {
    return
  }
  document.body.style.overflow = open ? 'hidden' : ''
})

function onEscape(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    closeMenu()
  }
}

onMounted(() => {
  if (import.meta.client) {
    window.addEventListener('keydown', onEscape)
  }
})

onUnmounted(() => {
  if (import.meta.client) {
    window.removeEventListener('keydown', onEscape)
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <header class="navbar">
    <a href="#main-content" class="navbar__skip">Skip to content</a>

    <div class="navbar__inner">
      <NuxtLink to="/" class="navbar__brand" @click="closeMenu">
        <span class="navbar__brand-icon" aria-hidden="true">N</span>
        <span class="navbar__brand-text">NewsHub</span>
      </NuxtLink>

      <nav class="navbar__nav navbar__nav--wide" aria-label="Primary">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="navbar__link"
          active-class="navbar__link--active"
          :class="{ 'navbar__link--topic': item.to !== '/' }"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <button
        type="button"
        class="navbar__menu-toggle"
        :aria-expanded="menuOpen"
        aria-controls="navbar-mobile-panel"
        @click="toggleMenu"
      >
        <span class="navbar__menu-toggle-bar" aria-hidden="true" />
        <span class="navbar__menu-toggle-bar" aria-hidden="true" />
        <span class="navbar__menu-toggle-bar" aria-hidden="true" />
        <span class="visually-hidden">{{ menuOpen ? 'Close menu' : 'Open menu' }}</span>
      </button>
    </div>

    <Teleport to="body">
      <div
        v-show="menuOpen"
        class="navbar__mobile-root"
        aria-hidden="true"
      >
        <Transition name="navbar-fade">
          <button
            v-if="menuOpen"
            type="button"
            class="navbar__backdrop"
            aria-label="Close menu"
            @click="closeMenu"
          />
        </Transition>

        <Transition name="navbar-drawer">
          <nav
            v-if="menuOpen"
            id="navbar-mobile-panel"
            class="navbar__drawer"
            aria-label="Primary"
          >
            <div class="navbar__drawer-head">
              <span class="navbar__drawer-title">Menu</span>
              <button
                type="button"
                class="navbar__drawer-close"
                aria-label="Close menu"
                @click="closeMenu"
              >
                ×
              </button>
            </div>
            <ul class="navbar__drawer-list">
              <li
                v-for="item in navItems"
                :key="item.to"
                class="navbar__drawer-item"
              >
                <NuxtLink
                  :to="item.to"
                  class="navbar__drawer-link"
                  active-class="navbar__drawer-link--active"
                  @click="closeMenu"
                >
                  {{ item.label }}
                </NuxtLink>
              </li>
            </ul>
          </nav>
        </Transition>
      </div>
    </Teleport>
  </header>
</template>

<style lang="scss" scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: var(--z-navbar);
  background-color: #1a1a2e;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.navbar__skip {
  position: absolute;
  left: -9999px;
  top: 8px;
  z-index: calc(var(--z-navbar) + 100);
  padding: 8px 16px;
  background: #ffffff;
  color: #1a1a2e;
  border-radius: 6px;
  font-weight: 600;

  &:focus {
    left: 16px;
  }
}

.navbar__inner {
  max-width: var(--layout-max-width);
  margin: 0 auto;
  min-height: 64px;
  padding: 8px 16px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.navbar__brand {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.navbar__brand-icon {
  width: 32px;
  height: 32px;
  background-color: #e94560;
  color: #ffffff;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.125rem;
}

.navbar__brand-text {
  color: #ffffff;
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.navbar__nav--wide {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1;
  overflow-x: auto;
  padding: 4px 0;
  scrollbar-width: thin;

  &::-webkit-scrollbar {
    height: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 999px;
  }

  @media (max-width: 959px) {
    display: none;
  }
}

.navbar__link {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.8125rem;
  font-weight: 500;
  padding: 6px 10px;
  border-radius: 6px;
  transition:
    color var(--nav-transition-duration) var(--nav-transition-ease),
    background-color var(--nav-transition-duration) var(--nav-transition-ease);
  white-space: nowrap;

  &:hover {
    color: #ffffff;
    background-color: rgba(255, 255, 255, 0.1);
  }

  &--active {
    color: #ffffff;
    background-color: rgba(255, 255, 255, 0.12);
  }

  &--topic {
    font-size: 0.75rem;
  }
}

.navbar__menu-toggle {
  display: none;
  margin-left: auto;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 44px;
  height: 44px;
  padding: 10px;
  border-radius: 6px;
  transition: background-color var(--nav-transition-duration) var(--nav-transition-ease);

  @media (max-width: 959px) {
    display: flex;
  }

  &:hover {
    background-color: rgba(255, 255, 255, 0.08);
  }
}

.navbar__menu-toggle-bar {
  display: block;
  height: 2px;
  border-radius: 1px;
  background-color: #ffffff;
  transition: transform var(--nav-transition-duration) var(--nav-transition-ease);
}

.navbar__mobile-root {
  position: fixed;
  inset: 0;
  z-index: var(--z-nav-backdrop);
  pointer-events: none;
}

.navbar__backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
  border: none;
  padding: 0;
  margin: 0;
  background: rgba(0, 0, 0, 0.45);
  cursor: pointer;
  pointer-events: auto;
  appearance: none;
}

.navbar__drawer {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 1;
  width: min(20rem, 88vw);
  max-height: 100%;
  overflow-y: auto;
  background: #1a1a2e;
  box-shadow: -8px 0 24px rgba(0, 0, 0, 0.25);
  pointer-events: auto;
  display: flex;
  flex-direction: column;
}

.navbar__drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 16px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

.navbar__drawer-title {
  color: #ffffff;
  font-weight: 700;
  font-size: 1rem;
}

.navbar__drawer-close {
  width: 40px;
  height: 40px;
  border-radius: 6px;
  color: rgba(255, 255, 255, 0.85);
  font-size: 1.5rem;
  line-height: 1;
  transition: background-color var(--nav-transition-duration) var(--nav-transition-ease);

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
}

.navbar__drawer-list {
  padding: 8px 0 24px;
}

.navbar__drawer-item {
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.navbar__drawer-link {
  display: block;
  padding: 14px 16px;
  color: rgba(255, 255, 255, 0.82);
  font-size: 0.9375rem;
  font-weight: 500;
  transition:
    color var(--nav-transition-duration) var(--nav-transition-ease),
    background-color var(--nav-transition-duration) var(--nav-transition-ease);

  &:hover,
  &:focus-visible {
    color: #ffffff;
    background-color: rgba(255, 255, 255, 0.08);
  }

  &--active {
    color: #ffffff;
    border-left: 3px solid #e94560;
    padding-left: 13px;
    background-color: rgba(233, 69, 96, 0.12);
  }
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Vue transition classes — backdrop */
.navbar-fade-enter-active,
.navbar-fade-leave-active {
  transition: opacity var(--nav-transition-duration) var(--nav-transition-ease);
}

.navbar-fade-enter-from,
.navbar-fade-leave-to {
  opacity: 0;
}

/* Drawer slide */
.navbar-drawer-enter-active,
.navbar-drawer-leave-active {
  transition: transform var(--nav-transition-duration) var(--nav-transition-ease);
}

.navbar-drawer-enter-from,
.navbar-drawer-leave-to {
  transform: translateX(100%);
}

@media (prefers-reduced-motion: reduce) {
  .navbar__link,
  .navbar__menu-toggle,
  .navbar__menu-toggle-bar,
  .navbar__drawer-link,
  .navbar__drawer-close,
  .navbar__menu-toggle {
    transition-duration: 0.01ms;
  }

  .navbar-fade-enter-active,
  .navbar-fade-leave-active,
  .navbar-drawer-enter-active,
  .navbar-drawer-leave-active {
    transition-duration: 0.01ms;
  }
}
</style>
