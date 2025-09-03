<template>
  <div class="card h-100 shadow-sm border-0">
    <img
      v-if="movie.poster_url"
      :src="movie.poster_url"
      class="card-img-top"
      :alt="movie.title"
      loading="lazy"
    />
    <div class="card-body">
      <h5 class="card-title mb-2">{{ movie.title }}</h5>
      <p class="card-text text-muted small mb-3">
        {{ movie.overview ? movie.overview.slice(0, 120) + (movie.overview.length > 120 ? '…' : '') : '—' }}
      </p>
      <div class="d-flex align-items-center justify-content-between small text-muted">
        <span>Rating: <strong>{{ movie.rating ?? '—' }}</strong></span>
        <span>{{ movie.release_date || '—' }}</span>
      </div>
    </div>
    <div class="card-footer bg-transparent border-0 pt-0">
      <NuxtLink :to="`/movies/${movie.id}`" class="btn btn-sm btn-primary w-100">Xem chi tiết</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Movie } from '@/plugins/supabase'
defineProps<{ movie: Movie }>()
</script>
