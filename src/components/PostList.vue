<script setup lang="ts">
interface Post {
  userId?: number
  id?: number
  title: string
  body: string
}
defineProps<{ posts: Post[]; title?: string }>()

</script>

<template>
  <section class="container py-5">
    <h2 v-if="title" class="mb-3">{{ title }}</h2>
    <div v-if="!posts?.length" class="text-muted">Không có bài viết.</div>
    <div v-else class="row g-3">
      <div class="col-md-6 col-lg-4" v-for="p in posts" :key="p.id">
        <PostCard :post="p" />
      </div>
    </div>
  </section>
</template>