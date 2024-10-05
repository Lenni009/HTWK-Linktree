<script setup lang="ts">
import { useAllItems } from '@/composables/useAllItems';
import { ref, computed } from 'vue';
import CardList from './CardList.vue';
import PicoStyle from './PicoStyle.vue';
import { useLocalStorage } from '@vueuse/core';
import { customEntriesKey, favouriteKey } from '@/variables/localStorageKeys';
import { mapIds } from '@/helpers/mapping';
import type { Website } from '@/types/card';
import { useData } from 'vitepress';
import CustomLinkBtn from './CustomLinkBtn.vue';

const favourites = useLocalStorage<string[]>(favouriteKey, []);
const customs = useLocalStorage<Website[]>(customEntriesKey, []);

const { allLinks } = useAllItems();

const { lang } = useData();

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

interface LocData {
  [lang: string]: {
    favouritesHeader: string;
    customHeader: string;
    otherHeader: string;
    noResults: string;
    noFavourites: string;
    noCustoms: string;
  };
}

const locData: LocData = {
  de: {
    favouritesHeader: 'Favoriten',
    customHeader: 'Eigene Seiten',
    otherHeader: 'Alle Seiten',
    noResults: 'Keine Ergebnisse',
    noFavourites: 'Noch keine Favoriten markiert',
    noCustoms: 'Noch keine eigenen Seiten hinzugefügt',
  },
  en: {
    favouritesHeader: 'Favourites',
    customHeader: 'Custom Sites',
    otherHeader: 'All Sites',
    noResults: 'No results',
    noFavourites: 'No favourites marked yet',
    noCustoms: 'No custom sites added',
  },
};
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
      <h2>{{ locData[lang].favouritesHeader }}</h2>
      <CardList
        v-if="favouriteLinks.length"
        :sites="favouriteLinks"
      />
      <p v-else>{{ favourites.length ? locData[lang].noResults : locData[lang].noFavourites }}</p>
    </section>

    <section v-if="customs.length || !searchTerm">
      <h2>{{ locData[lang].customHeader }}</h2>
      <CardList
        v-if="customLinks.length"
        :sites="customLinks"
      />
      <p v-else>{{ customLinks.length ? locData[lang].noResults : locData[lang].noCustoms }}</p>
    </section>

    <section>
      <h2>{{ locData[lang].otherHeader }}</h2>
      <CardList
        v-if="otherLinks.length"
        :sites="otherLinks"
      />
      <p v-else>{{ locData[lang].noResults }}</p>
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
