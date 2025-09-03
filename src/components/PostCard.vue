<script setup lang="ts">
interface Post {
  userId?: number
  id?: number
  title: string
  body: string
}
defineProps<{ post: Post }>()
</script>

<template>
  <div class="card h-100 shadow-sm">
    <div class="card-body">
      <h5 class="card-title">{{ post.title }}</h5>
      <p class="card-text text-muted">{{ (post.body || '').slice(0, 120) }}<span v-if="(post.body || '').length > 120">…</span></p>
      <NuxtLink class="btn btn-primary btn-sm" :to="`/posts/${post.id}`">Xem chi tiết</NuxtLink>
    </div>
  </div>
</template>