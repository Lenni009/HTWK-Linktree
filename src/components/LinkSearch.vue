<script setup lang="ts">
import { useAllItems } from '@/composables/useAllItems';
import { ref, computed } from 'vue';
import CardList from './CardList.vue';
import PicoStyle from './PicoStyle.vue';
import { useLocalStorage } from '@vueuse/core';
import { customEntriesKey, favouriteKey } from '@/variables/localStorageKeys';
import { mapIds } from '@/helpers/mapping';
import type { Website } from '@/types/card';
import CustomLinkBtn from './CustomLinkBtn.vue';
import { useI18n } from '@/composables/useI18n';

const favourites = useLocalStorage<string[]>(favouriteKey, []);
const customs = useLocalStorage<Website[]>(customEntriesKey, []);

const { allLinks } = useAllItems();

const { i18n } = useI18n();

const searchTerm = ref('');

const favouriteLinks = computed(() =>
  mapIds(favourites.value, [...allLinks.value, ...customs.value]).filter((item) =>
    isItemSearched(item, searchTerm.value)
  )
);
const customLinks = computed(() =>
  customs.value.filter((item) => !favourites.value.includes(item.id) && isItemSearched(item, searchTerm.value))
);
const otherLinks = computed(() =>
  allLinks.value.filter((item) => !favourites.value.includes(item.id) && isItemSearched(item, searchTerm.value))
);

function isItemSearched(websiteObj: Website, searchTerm: string) {
  const lowerCaseSearchTerm = searchTerm.toLowerCase();
  const headerHasSearchTerm = websiteObj.header.toLowerCase().includes(lowerCaseSearchTerm);
  const bodyHasSearchTerm = websiteObj.body.toLowerCase().includes(lowerCaseSearchTerm);
  return headerHasSearchTerm || bodyHasSearchTerm;
}
</script>

<template>
  <PicoStyle>
    <div class="input-wrapper">
      <search class="search-wrapper">
        <input
          v-model="searchTerm"
          type="search"
          autofocus
        />
      </search>
      <CustomLinkBtn />
    </div>

    <section v-if="favourites.length || !searchTerm">
      <h2>{{ i18n.favouritesHeader }}</h2>
      <CardList
        v-if="favouriteLinks.length"
        :sites="favouriteLinks"
      />
      <p v-else>{{ favourites.length ? i18n.noResults : i18n.noFavourites }}</p>
    </section>

    <section v-if="customs.length || !searchTerm">
      <h2>{{ i18n.customHeader }}</h2>
      <CardList
        v-if="customLinks.length"
        :sites="customLinks"
      />
      <p v-else>{{ customLinks.length ? i18n.noResults : i18n.noCustoms }}</p>
    </section>

    <section>
      <h2>{{ i18n.otherHeader }}</h2>
      <CardList
        v-if="otherLinks.length"
        :sites="otherLinks"
      />
      <p v-else>{{ i18n.noResults }}</p>
    </section>
  </PicoStyle>
</template>

<style scoped lang="scss">
.input-wrapper {
  display: flex;
  justify-content: center;
  align-items: baseline;
  gap: 1rem;

  .search-wrapper {
    display: flex;
    justify-content: center;

    input {
      max-width: 300px;
    }
  }
}
</style>
