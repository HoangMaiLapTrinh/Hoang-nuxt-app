import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { computed } from 'vue'
import { defineStore } from 'pinia'
import { ref } from 'vue'

interface HomeSection { id: string|number; title?: string; created_at?: string }
interface PostApi { userId?: number; id?: number; title: string; body: string }

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()

  // Try runtimeConfig first
  let url = (config.public as any)?.supabaseUrl as string | undefined
  let key = (config.public as any)?.supabaseKey as string | undefined

  // Fallback to import.meta.env (Vite) if runtimeConfig missing
  if (!url) url = (import.meta as any).env?.NUXT_PUBLIC_SUPABASE_URL as string | undefined
  if (!key) key = (import.meta as any).env?.NUXT_PUBLIC_SUPABASE_KEY as string | undefined

  if (process.client) {
    console.log('[Supabase] URL:', url)
    console.log('[Supabase] KEY present:', Boolean(key))
  }

  if (!url || !key) {
    return
  }

  const client: SupabaseClient = createClient(url, key)
  return { provide: { supabase: client } }
})


export const useApi = () => {
  const { $axios } = useNuxtApp()
  const $api = async <T>(url: string, config?: any): Promise<T> => {
    const res = await $axios.request<T>({ url, method: 'GET', ...(config || {}) })
    return res.data
  }
  return { $axios, $api }
}

export async function useHomes() {
  const { $supabase } = useNuxtApp()
  const supabase = $supabase as SupabaseClient
  const { data, pending, error, refresh } = await useAsyncData<HomeSection[]>(
    'homes',
    async () => {
      const { data, error } = await supabase
        .from('homepage_sections')
        .select('id,title,created_at')
        .order('created_at', { ascending: false })
      if (error) throw error
      return data ?? []
    },
    { default: () => [] }
  )
  const all = computed(() => data.value ?? [])
  const featured = computed(() => all.value.slice(0, 5))
  const latest = computed(() => all.value.slice(5, 10))
  return { pending, error, refresh, all, featured, latest }
}

export async function usePostsData() {
  const nuxt = useNuxtApp() as any

  const fetchPosts = async (): Promise<PostApi[]> => {
    if (process.server) {
      return await $fetch<PostApi[]>('https://jsonplaceholder.typicode.com/posts')
    }

    if (nuxt.$api) {
      const list = await nuxt.$api('/posts') as PostApi[]
      return list ?? []
    }

    if (nuxt.$axios) {
      const r = await nuxt.$axios.get('/posts')
      return (r?.data ?? []) as PostApi[]
    }

    throw new Error('No $api/$axios plugin found')
  }

  const { data, pending, error, refresh } = await useAsyncData<PostApi[]>(
    'posts',
    fetchPosts,
    { default: () => [] }
  )

  const all = computed(() => data.value ?? [])
  const featured = computed(() => all.value.slice(0, 6))
  const latest = computed(() => all.value.slice(6, 12))
  return { pending, error, refresh, all, featured, latest }
}

export async function usePostDetail(id: number) {
  const nuxt = useNuxtApp() as any

  const fetchOne = async (): Promise<PostApi | null> => {
    if (!id || Number.isNaN(id)) return null

    if (process.server) {
      return await $fetch<PostApi>(`https://jsonplaceholder.typicode.com/posts/${id}`)
    }
    if (nuxt.$api) {
      const item = await nuxt.$api(`/posts/${id}`) as PostApi
      return item ?? null
    }
    if (nuxt.$axios) {
      const r = await nuxt.$axios.get(`/posts/${id}`)
      return (r?.data ?? null) as PostApi | null
    }
    throw new Error('No $api/$axios plugin found')
  }

  const { data: post, error, pending, refresh } = await useAsyncData<PostApi | null>(
    () => `post-${id}`,
    fetchOne,
    { default: () => null, watch: [() => id] }
  )

  return { post, error, pending, refresh }
}


function createListStore<T extends Record<string, any>>() {
  const items   = ref<T[]>([])
  const current = ref<T | null>(null)
  const loading = ref(false)
  const error   = ref<string | null>(null)

  async function loadAll(fetcher: () => Promise<T[]>) {
    loading.value = true; error.value = null
    try {
      items.value = await fetcher()
    } catch (e: any) {
      error.value = e?.message || 'Failed to load items'
    } finally {
      loading.value = false
    }
  }

  async function loadOne(fetcher: () => Promise<T | null>) {
    loading.value = true; error.value = null; current.value = null
    try {
      current.value = await fetcher()
    } catch (e: any) {
      error.value = e?.message || 'Failed to load item'
    } finally {
      loading.value = false
    }
  }

  return { items, current, loading, error, loadAll, loadOne }
}

export interface Post {
  userId?: number
  id?: number
  title: string
  body: string
}

export const usePostStore = defineStore('posts', () => {
  const base = createListStore<Post>()
  const { $api } = useApi()

  async function fetchAll() {
    await base.loadAll(async () => {
      const data = await $api<Post[]>('/posts')
      return data ?? []
    })
  }

  async function fetchById(id: number) {
    await base.loadOne(async () => {
      if (!id || Number.isNaN(id)) return null
      return await $api<Post>(`/posts/${id}`)
    })
  }

  return {
    ...base,
    fetchAll,
    fetchById,
  }
})

export interface Movie {
  id: string | number
  title: string
  overview?: string
  slug?: string
  poster_url?: string
  backdrop_url?: string
  release_date?: string
  rating?: number
  genres?: string[]
  status?: 'draft' | 'published'
  created_at?: string
  updated_at?: string
}

export const useMovieStore = defineStore('movies', () => {
  const base = createListStore<Movie>()
  const { $supabase } = useNuxtApp()
  const client = $supabase as SupabaseClient | undefined

  async function fetchAll(table = 'movies') {
    await base.loadAll(async () => {
      if (!client) throw new Error('Supabase client unavailable. Check plugin & .env')
      const { data, error } = await client
        .from(table)
        .select('*')
        .order('created_at', { ascending: false })
      if (error) throw error
      return (data ?? []) as Movie[]
    })
  }

  async function fetchById(id: string | number, table = 'movies') {
    await base.loadOne(async () => {
      if (!client) throw new Error('Supabase client unavailable. Check plugin & .env')
      const { data, error } = await client
        .from(table)
        .select('*')
        .eq('id', id)
        .single()
      if (error) throw error
      return (data ?? null) as Movie | null
    })
  }

  return {
    ...base,
    fetchAll,
    fetchById,
  }
})
