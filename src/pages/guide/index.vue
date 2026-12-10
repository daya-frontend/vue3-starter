<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="guide">
    <nav class="guide__nav">
      <RouterLink to="/guide/BaseButton">Button</RouterLink>
      <RouterLink to="/guide/Form">Form</RouterLink>
    </nav>
    <main class="guide__content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped lang="scss">
.guide {
  display: flex;
  min-height: 100vh;

  &__nav {
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    gap: 8px;
    width: 220px;
    padding: 20px;
    border-right: 1px solid $color-gray-900;

    .router-link-active {
      font-weight: 700;
    }
  }

  &__content {
    flex: 1;
    min-width: 0;
    padding: 20px;
  }
}
</style>
