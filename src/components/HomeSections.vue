<script setup lang="ts">
interface HomeSection {
  id: string | number
  title?: string
  created_at?: string
}

const props = withDefaults(
  defineProps<{
    sections?: HomeSection[]
    title?: string
  }>(),
  {
    sections: () => []
  }
)
</script>

<template>
  <section class="container py-4">
    <h2 class="mb-3">{{ props.title || 'Homes' }}</h2>

    <ul v-if="props.sections?.length">
      <li v-for="item in props.sections" :key="item.id">
        {{ item.title }}
      </li>
    </ul>

    <div v-else class="text-muted">Không có dữ liệu</div>
  </section>
</template>
