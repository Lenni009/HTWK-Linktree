<script setup lang="ts">
import { useElementHover, useLocalStorage } from '@vueuse/core';
import { ref, computed } from 'vue';
import trashCan from '@/assets/trash_red.svg';
import trashCanFilled from '@/assets/trash_red_fill.svg';
import type { Website } from '@/types/card';
import { userKey } from '@/variables/localStorage';

defineProps<{
  linkId: string;
}>();

const hoverElement = ref<HTMLButtonElement | null>(null);

const isHovered = useElementHover(hoverElement);

const icon = computed(() => (isHovered.value ? trashCanFilled : trashCan));

const confirmDeleteModal = ref<HTMLDialogElement | null>(null);

const openModal = () => confirmDeleteModal.value?.showModal();
const closeModal = () => confirmDeleteModal.value?.close();

const userData = useLocalStorage<{ favourites: string[]; customSites: Website[] }>(userKey, {
  favourites: [],
  customSites: [],
});

// FIXME: Only the first statement is executed, not both -> use one single localstorage property for both items ( {favourites: [], customEntries: []} )
function removeSite(siteId: string) {
  const newFavourites = userData.value.favourites.filter((id) => id !== siteId);
  const newCustomSites = userData.value.customSites.filter(({ id }) => id !== siteId);

  userData.value = { favourites: newFavourites, customSites: newCustomSites };
}
</script>

<template>
  <button
    class="delete-btn"
    ref="hoverElement"
    title="Delete"
    @click="openModal"
  >
    <img
      :src="icon"
      alt="Delete"
    />
  </button>

  <dialog
    ref="confirmDeleteModal"
    @click.self="closeModal"
  >
    <article class="delete-confirm">
      <header>
        <button
          aria-label="Close"
          class="close"
          form="confirm-delete-form"
        ></button>
        <p class="font-weight-bold">Delete Link?</p>
      </header>
      <form
        class="modal-buttons"
        id="confirm-delete-form"
        method="dialog"
      >
        <button @click="removeSite(linkId)">Delete</button>
        <button class="secondary">Cancel</button>
      </form>
    </article>
  </dialog>
</template>

<style scoped lang="scss">
.delete-btn {
  all: unset;
  cursor: pointer;
}

.delete-confirm {
  max-width: 300px;
}

.modal-buttons {
  display: flex;
  gap: 1rem;

  button {
    flex: 1;
  }
}
</style>
