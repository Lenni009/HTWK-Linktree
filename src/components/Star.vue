<script setup lang="ts">
import { favouriteKey } from '../variables/localStorageKeys';
import { useElementHover, useLocalStorage } from '@vueuse/core';
import { useData } from 'vitepress';
import { ref, computed, watch } from 'vue';

interface LanguageOption {
  add: string;
  remove: string;
}

const props = defineProps<{
  id: string;
}>();

const state = useLocalStorage<string[]>(favouriteKey, []);

const isFavourite = ref(state.value.includes(props.id));

watch(isFavourite, (newVal) => {
  if (newVal) {
    state.value.push(props.id);
  } else {
    state.value = state.value.filter((item) => item !== props.id);
  }
});

const hoverElement = ref<HTMLButtonElement | null>(null);

const isHovered = useElementHover(hoverElement);

const { isDark, lang } = useData();

const languageOptions: Record<string, LanguageOption> = {
  de: {
    add: 'Als Favorit markieren',
    remove: 'Von Favoriten entfernen',
  },
  en: {
    add: 'Mark as Favourite',
    remove: 'Remove from Favourites',
  },
};

const svgType = computed(() => {
  if (isFavourite.value) return 'filled';
  if (isHovered.value) return 'yellow';
  if (isDark.value) return 'white';
  return 'black';
});

const title = computed(() => {
  if (isFavourite.value) return languageOptions[lang.value].remove;
  return languageOptions[lang.value].add;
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
      :src="`/src/assets/star-${svgType}.svg`"
    />
  </button>
</template>

<style scoped lang="scss">
.star-wrapper {
  all: unset;
  align-self: baseline;
  cursor: pointer;

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 var(--pico-outline-width) var(--pico-primary-focus);
  }
}
</style>
