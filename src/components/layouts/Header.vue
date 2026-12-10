<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <header class="header">
    <div class="header__inner">
      <div class="header__logo">
        <h1><RouterLink to="/">My Data</RouterLink></h1>
      </div>
      <nav class="header__nav">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/guide">Guide</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.header {
  position: sticky;
  top: 0;
  right: 0;
  left: 0;
  background: $color-primary;
  color: $color-white;
  white-space: nowrap;
  &__inner {
    padding: $spacing-24 $spacing-16;
  }
}

.header__logo {
  display: block;
  margin: 0 auto 2rem;
}

.header__nav {
  display: flex;
  justify-content: flex-end;
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
  a {
    display: inline-block;
    padding: 0 1rem;
    border-left: 1px solid var(--color-border);
  }
}

@include desktop {
  .header {
    background: $color-black;
    &__inner {
      display: flex;
      place-items: center;
      justify-content: space-between;
      @include layout-center;
      padding-inline: 0;
    }
    &__logo {
      margin: 0;
    }
    &__nav {
      margin-top: 0;
      a {
        border-left: none;
        padding: 0 1rem;
      }
    }
  }
}
</style>
