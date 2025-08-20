<script setup lang="ts">
import { inject } from 'vue'
import { CheckIcon } from 'lucide-vue-next'
import { cn } from '@/lib/cn.ts'

const props = defineProps<{ value: string; class?: string }>()
const selectValue = inject('selectValue') as Ref<string>
const updateSelectValue = inject('updateSelectValue') as (val: string) => void
</script>

<template>
  <div
    data-slot="select-item"
    :class="cn(
      'relative flex w-full cursor-pointer items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm select-none',
      props.class
    )"
    @click="updateSelectValue(props.value)"
  >
    <span>{{ props.value }}</span>
    <span
      v-if="selectValue === props.value"
      class="absolute right-2 flex size-3.5 items-center justify-center"
    >
      <CheckIcon class="size-4" />
    </span>
  </div>
</template>