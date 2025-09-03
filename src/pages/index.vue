<template>
  <main class="page-index">
    <Header />
    <Thietkewebsite />
    <Posts />
    <Movies />
    <section class="wrapper">
      <div class="container py-5">
        <div v-if="homesPending">Đang tải nội dung…</div>
        <div v-else-if="homesError" class="alert alert-danger">
          Lỗi: {{ homesError.message }}
        </div>
        <template v-else>
          <HomeSections :sections="featured" title="Nổi bật" />
          <HomeSections :sections="latest" title="Mới nhất" />
        </template>
      </div>
    </section>

    <Whatwedo />
    <Ourstrategy />
    <Whychooseus />
    <Companyfacts />
    <Happycustomers />
    <Faq />
    <Contact />
  </main>
</template>

<script setup lang="ts">
import Header from "@/components/Header.vue";
import Whatwedo from "@/components/Whatwedo.vue";
import Contact from "~/components/Contact.vue";
import Posts from "~/components/Posts.vue";
import Movies from "~/components/Movies.vue";
import Thietkewebsite from "~/components/Thietkewebsite.vue";
import HomeSections from "~/components/HomeSections.vue";
import Ourstrategy from "@/components/Ourstrategy.vue";
import Whychooseus from "@/components/Whychooseus.vue";
import Companyfacts from "@/components/Companyfacts.vue";
import Happycustomers from "@/components/Happycustomers.vue";
import Faq from "@/components/Faq.vue";

import { useHomes } from "@/plugins/supabase";

const {
  pending: homesPending,
  error: homesError,
  featured,
  latest,
} = await useHomes();
</script>
