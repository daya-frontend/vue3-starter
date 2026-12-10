<script setup lang="ts">
import Header from '@/components/layouts/Header.vue'
import Footer from '@/components/layouts/Footer.vue'
import { RouterView } from 'vue-router'
</script>
<template>
  <div class="wrap">
    <Header />
    <div class="container">
      <div class="contents">
        <RouterView />
      </div>
      <Footer />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.wrap {
  display: flex;
  flex-direction: column;
  position: relative;
  height: 100vh;
}
.container {
  display: flex;
  flex-direction: column;
  overflow: auto;
  flex: 1;
  width: 100%;
}
.contents {
  flex: 1;
  padding: $spacing-24 $spacing-16;
  @include desktop {
    width: 100%;
    @include layout-center;
    padding: 0;
  }
}
</style>
