---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: HTWK Linktree
  tagline: Links zu HTWK Apps und Webseiten
  image:
    src: /linktree_icon.webp
    alt: HTWK Linktree
  actions:
    - theme: brand
      text: Allgemein
      link: /general/
    - theme: alt
      text: Spezielle Studiengänge
      link: /other/
---

<script setup lang="ts">
import LinkSearch from '/src/components/LinkSearch.vue';
</script>

<hr>

<LinkSearch />

[![Logo des Fachschaftsrats Informatik und Medien](./src/assets/Logo_FSRIM_Transparent.png#fsr-logo)](https://fsrim.htwk-leipzig.de/der-fachschaftsrat)
