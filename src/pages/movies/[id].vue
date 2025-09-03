<script setup lang="ts">
import { onMounted, watch, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useMovieStore } from '~/plugins/supabase'

const route = useRoute()
const store = useMovieStore()
const idParam = computed(() => route.params.id as string | string[] | undefined)

function load(v: string | string[] | undefined) {
  const s = Array.isArray(v) ? v[0] : v
  if (typeof s === 'string' && s.length > 0) {
    store.fetchById(s)
  }
}

onMounted(() => load(idParam.value))

watch(idParam, (v) => {
  load(v)
})

useHead(() => ({
  title: store.current ? `Chi tiết phim ${store.current.title}` : 'Chi tiết phim',
  meta: [{ name: 'description', content: store.current?.overview || 'Thông tin chi tiết phim' }]
}))
</script>


<template>
  <main>
    <section class="wrapper bg-light">
      <div class="container py-5">
        <NuxtLink to="/" class="btn btn-link p-0 mb-3">← Quay lại</NuxtLink>
        <h1 class="display-6 mb-1">{{ store.current?.title || 'Chi tiết phim' }}</h1>
        <p class="text-muted mb-0">{{ store.current?.release_date || '—' }}</p>
      </div>
    </section>

    <section class="wrapper">
      <div class="container py-5">
        <div v-if="store.loading">Đang tải…</div>
        <div v-else-if="store.error" class="alert alert-danger">{{ store.error }}</div>

        <article v-else-if="store.current" class="row g-4">
          <div class="col-md-4">
            <img
              v-if="store.current.poster_url"
              :src="store.current.poster_url"
              :alt="store.current.title"
              class="img-fluid rounded"
            />
          </div>
          <div class="col-md-8">
            <h2 class="h4">Tổng quan</h2>
            <p class="lead">{{ store.current.overview || '—' }}</p>

            <ul class="list-unstyled small text-muted mb-0">
              <li><strong>Ngày phát hành:</strong> {{ store.current.release_date || '—' }}</li>
              <li><strong>Rating:</strong> {{ store.current.rating ?? '—' }}</li>
              <li><strong>Thể loại:</strong> {{ (store.current.genres || []).join(', ') || '—' }}</li>
              <li><strong>Trạng thái:</strong> {{ store.current.status || '—' }}</li>
            </ul>
          </div>
        </article>
      </div>
    </section>
  </main>
</template>
