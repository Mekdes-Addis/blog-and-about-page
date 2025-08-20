<script setup lang="ts">
import { inject } from 'vue'
import { cn } from '@/lib/utils'

const props = defineProps<{ class?: string }>()
const updateSelectValue = inject('updateSelectValue') as (val: string) => void
</script>

<template>
  <div
    data-slot="select-content"
    class="absolute z-50 mt-1 w-full rounded-md border bg-popover shadow-md overflow-auto max-h-60"
    :class="props.class"
  >
    <slot :select="updateSelectValue" />
  </div>
</template>