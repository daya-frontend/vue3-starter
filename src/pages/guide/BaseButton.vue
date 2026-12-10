<script setup lang="ts">
import Button from '@/components/common/Button.vue'

const handleClick = (event: MouseEvent) => {
  if (event.currentTarget instanceof HTMLElement) {
    console.log('클릭됨', event.currentTarget.innerText)
  }
}
</script>

<template>
  <div class="flex flex--col gap-18">
    <div class="flex gap-12">
      <Button color="primary" size="small" @click="handleClick">Click primary button</Button>
      <Button color="secondary" size="medium" @click="handleClick">Click secondary button</Button>
      <Button color="tertiary" size="large" @click="handleClick">Click tertiary button</Button>
    </div>
  </div>
</template>
