---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: HTWK Linktree
  tagline: Links to HTWK Apps and Websites
  image:
    src: /linktree_icon.webp
    alt: HTWK Linktree
  actions:
    - theme: brand
      text: General
      link: /en/general/
    - theme: alt
      text: Specific Studies
      link: /en/other/
---

<script setup lang="ts">
import LinkSearch from '/src/components/LinkSearch.vue';
</script>

<hr>

<LinkSearch />

[![Fachschaftsrat Informatik und Medien Logo](../src/assets/Logo_FSRIM_Transparent.png#fsr-logo)](https://fsrim.htwk-leipzig.de/der-fachschaftsrat)
