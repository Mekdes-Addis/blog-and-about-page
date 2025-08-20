<script setup lang="ts">
import { ref, provide } from 'vue'

const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits(['update:modelValue'])

const selected = ref(props.modelValue)
provide('selectValue', selected)
provide('updateSelectValue', (val: string) => emit('update:modelValue', val))
</script>

<template>
  <div data-slot="select" class="relative w-full">
    <slot />
  </div>
</template>