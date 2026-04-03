<script setup lang="ts">
import { computed, ref, useTemplateRef, watch } from 'vue';
import { rawUserObj, userKey } from '@/variables/localStorage';
import { useElementHover, useLocalStorage } from '@vueuse/core';
import type { UserLocalStorage } from '@/types/localStorage';
import starBlack from '@/assets/star-black.svg';
import starFilled from '@/assets/star-filled.svg';
import starWhite from '@/assets/star-white.svg';
import starYellow from '@/assets/star-yellow.svg';
import { useData } from 'vitepress';
import { useI18n } from '@/composables/useI18n';

const props = defineProps<{
  id: string;
}>();

const state = useLocalStorage<UserLocalStorage>(userKey, structuredClone(rawUserObj));

const isFavourite = ref(state.value.favourites.includes(props.id));

watch(isFavourite, (newVal) => {
  if (newVal) {
    state.value.favourites.push(props.id);
  } else {
    state.value.favourites = state.value.favourites.filter((item) => item !== props.id);
  }
});

watch(state, (newState) => {
  isFavourite.value = newState.favourites.includes(props.id);
});

const hoverElement = useTemplateRef('hoverElement');

const isHovered = useElementHover(hoverElement);

const { isDark } = useData();
const { i18n } = useI18n();

const svgType = computed(() => {
  if (isFavourite.value) return starFilled;
  if (isHovered.value) return starYellow;
  if (isDark.value) return starWhite;
  return starBlack;
});

const title = computed(() => {
  if (isFavourite.value) return i18n.value.removeFav;
  return i18n.value.addFav;
});
</script>

<template>
  <button
    :title
    class="star-wrapper"
    ref="hoverElement"
    type="button"
    @click="isFavourite = !isFavourite"
  >
    <img
      :alt="title"
      :src="svgType"
    />
  </button>
</template>

<style scoped lang="scss">
button.star-wrapper {
  all: unset;
  align-self: baseline;
  cursor: pointer;
  min-width: 1.5rem;

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 var(--pico-outline-width) var(--pico-primary-focus);
  }
}
</style>
