<script setup lang="ts">
import { onMounted } from 'vue'
import { useMovieStore } from '@/plugins/supabase'
import MovieCard from '@/components/MovieCard.vue'

const store = useMovieStore()

onMounted(() => {
  store.fetchAll()
})
</script>

<template>
  <main>
    <section class="wrapper bg-light">
      <div class="container py-6 py-md-8">
        <div class="row">
          <div class="col-lg-10">
            <h1 class="display-5 mb-3">Movies</h1>
            <p class="lead text-muted mb-0">
              Danh sách phim từ Supabase. Nhấn vào từng phim để xem chi tiết.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="wrapper">
      <div class="container pb-8 pb-md-10">
        <div v-if="store.loading" class="text-center py-5">Đang tải…</div>
        <div v-else-if="store.error" class="alert alert-danger">{{ store.error }}</div>

        <div v-else>
          <div v-if="!store.items.length" class="text-muted">Chưa có phim.</div>

          <div v-else class="row gy-4 gx-4">
            <div v-for="m in store.items" :key="m.id" class="col-12 col-sm-6 col-lg-4 col-xl-3">
              <MovieCard :movie="m" />
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
