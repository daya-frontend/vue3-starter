<template>
  <footer class="footer">
    <div class="footer__inner">footer</div>
  </footer>
</template>

<style lang="scss" scoped>
.footer {
  position: relative;
  background: $color-gray-500;
  &__inner {
    @include layout-center;
  }
}
</style>
