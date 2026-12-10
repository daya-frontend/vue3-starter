<script lang="ts" setup>
import { computed } from 'vue'

// const SIZE_CLASS: Record<'small' | 'medium', string> = {
//   small: 'sm',
//   medium: 'md',
// }

const {
  type = 'button',
  disabled = false,
  shape = 'basic',
  color,
  size,
} = defineProps<{
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  shape?: 'basic' | 'round'
  color?: 'primary' | 'secondary' | 'tertiary' | 'white' | 'light' | 'dark'
  size?: 'small' | 'medium' | 'large'
}>()

const classes = computed(() => {
  return ['btn', `btn-${shape}`, color && `btn--${color}`, size && `btn--${size}`]
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()
</script>

<template>
  <button :type="type" :disabled="disabled" :class="classes" @click="emit('click', $event)">
    <slot />
  </button>
</template>
