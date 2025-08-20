<script setup lang="ts">
import { inject, ref } from 'vue'
import { ChevronDownIcon } from 'lucide-vue-next'
import { cn } from '@/lib/cn.ts'

const props = defineProps<{ class?: string; size?: 'sm' | 'default' }>()
const selectValue = inject('selectValue') as Ref<string>
const open = ref(false)

defineExpose({ open })
</script>

<template>
  <button
    data-slot="select-trigger"
    :data-size="props.size || 'default'"
    :class="cn(
      'border-input flex w-full items-center justify-between gap-2 rounded-md border bg-input-background px-3 py-2 text-sm transition outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50',
      props.size === 'sm' ? 'h-8' : 'h-9',
      props.class
    )"
    @click="open = !open"
  >
    <span data-slot="select-value" class="line-clamp-1 flex items-center gap-2">
      {{ selectValue }}
    </span>
    <ChevronDownIcon class="size-4 opacity-50 pointer-events-none shrink-0" />
  </button>
</template>