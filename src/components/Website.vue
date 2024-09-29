<script setup lang="ts">
import Card from './Card.vue';
import type { Website } from '../types/card';

defineProps<Website>();
</script>

<template>
  <Card
    :body
    :header
  >
    <template v-for="(item, index) in links">
      <template v-if="index"> | </template>
      <a
        :href="item.link"
        >{{ item.text }}</a
      >
    </template>
  </Card>
</template>
