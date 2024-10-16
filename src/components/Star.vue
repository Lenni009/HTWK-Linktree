<script setup lang="ts">
import { rawUserObj, userKey } from '@/variables/localStorage';
import { useElementHover, useLocalStorage } from '@vueuse/core';
import { useData } from 'vitepress';
import { ref, computed, watch } from 'vue';
import starYellow from '@/assets/star-yellow.svg';
import starBlack from '@/assets/star-black.svg';
import starWhite from '@/assets/star-white.svg';
import starFilled from '@/assets/star-filled.svg';
import { useI18n } from '@/composables/useI18n';
import type { UserLocalStorage } from '@/types/localStorage';

const props = defineProps<{
  id: string;
}>();

const state = useLocalStorage<UserLocalStorage>(userKey, structuredClone(rawUserObj));

const isFavourite = ref(state.value.favourites.includes(props.id));

watch(isFavourite, (newVal) => {
  if (newVal) {
    state.value.favourites.push(props.id);
  } else {
    state.value = { ...state.value, favourites: state.value.favourites.filter((item) => item !== props.id) };
  }
});

watch(state, (newState) => (isFavourite.value = newState.favourites.includes(props.id)));

const hoverElement = ref<HTMLButtonElement | null>(null);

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

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 var(--pico-outline-width) var(--pico-primary-focus);
  }
}
</style>
