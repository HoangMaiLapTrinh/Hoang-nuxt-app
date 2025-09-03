<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { usePostDetail } from '~/plugins/supabase'

const route = useRoute()
const id = computed(() => Number(route.params.id))
const { post, error, pending, refresh } = await usePostDetail(id.value)

watch(id, () => refresh())

useHead({
  title: post?.value ? `${post.value.title}` : 'Bài viết',
  meta: [{ name: 'description', content: post?.value?.body || 'Chi tiết bài viết' }]
})
</script>

<template>
  <main>
    <section class="container py-5">
      <NuxtLink to="/" class="btn btn-link p-0 mb-3">← Quay lại</NuxtLink>

      <div v-if="pending">Đang tải…</div>
      <div v-else-if="error" class="alert alert-danger">Lỗi: {{ error.message || error }}</div>

      <article v-else-if="post" class="col-lg-8">
        <h1 class="mb-3">{{ post.title }}</h1>
        <p class="lead">{{ post.body }}</p>
      </article>
    </section>
  </main>
</template>