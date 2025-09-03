<script setup lang="ts">
import PostList from './PostList.vue'
import { usePostsData } from '@/plugins/supabase'
const { pending, error, featured, latest } = await usePostsData()
</script>

<template>
  <main>
    <section class="wrapper bg-light">
      <div class="container py-5">
        <h1 class="mb-0">Bài viết</h1>
      </div>
    </section>

    <section class="wrapper">
      <div class="container py-4">
        <div v-if="pending">Đang tải…</div>
        <div v-else-if="error" class="alert alert-danger">Lỗi: {{ error.message || error }}</div>
        <template v-else>
          <PostList :posts="featured" title="Nổi bật" />
          <PostList :posts="latest"   title="Mới nhất" />
        </template>
      </div>
    </section>
  </main>
</template>