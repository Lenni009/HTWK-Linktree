<script setup lang="ts">
import type { Link, Website } from '@/types/card';
import { customEntriesKey, idKey } from '@/variables/localStorageKeys';
import { useLocalStorage } from '@vueuse/core';
import { ref } from 'vue';

const customLinkModal = ref<HTMLDialogElement | null>(null);

const openModal = () => customLinkModal.value?.showModal();
const closeModal = () => customLinkModal.value?.close();

const customEntries = useLocalStorage<Website[]>(customEntriesKey, []);
const id = useLocalStorage<number>(idKey, 0);

const linkUrl = ref('');
const linkText = ref('');
const linkHeader = ref('');
const linkBody = ref('');
const links = ref<Link[]>([]);

function clearInputs() {
  linkUrl.value = '';
  linkText.value = '';
  linkHeader.value = '';
  linkBody.value = '';
  links.value = [];
}

function addLink() {
  const newLink: Link = {
    link: linkUrl.value,
    text: linkText.value,
  };
  links.value.push(newLink);
  linkUrl.value = '';
  linkText.value = '';
}

function addEntry() {
  const newWebsite: Website = {
    id: `custom-${id.value++}`,
    header: linkHeader.value,
    body: linkBody.value,
    links: links.value,
  };
  customEntries.value.push(newWebsite);
  closeModal();
  clearInputs();
}

function removeLink(link: Link) {
  links.value = links.value.filter((item) => item !== link);
}
</script>

<template>
  <button
    class="dialog-btn"
    title="Add Link"
    @click="openModal"
  >
    +
  </button>
  <dialog
    ref="customLinkModal"
    @click.self="closeModal"
  >
    <article>
      <header>
        <button
          aria-label="Close"
          class="close"
          form="add-close-form"
        ></button>
        <p class="dialog-heading">Add Link</p>
      </header>

      <form @submit.prevent>
        <p>
          Hier hinzugefügte Links sind nicht für Andere Sichtbar. Nutze dafür bitte das
          <a
            href="https://forms.gle/YP2f5McjCNdSzZED6"
            rel="noopener noreferrer"
            target="_blank"
            >Formular</a
          >.
        </p>
        <input
          v-model.trim="linkHeader"
          placeholder="Title"
        />
        <textarea
          v-model.trim="linkBody"
          placeholder="Description"
        ></textarea>
        <fieldset role="group">
          <input
            v-model.trim="linkText"
            type="text"
            placeholder="Name"
          />
          <input
            v-model.trim="linkUrl"
            type="url"
            placeholder="Address"
          />
          <button
            :disabled="!linkUrl || !linkText"
            @click="addLink"
          >
            Add&nbsp;Link
          </button>
        </fieldset>
      </form>

      <div class="badge-list">
        <div
          v-for="link in links"
          class="badge-wrapper"
        >
          <Badge type="tip">{{ link.text }}<br />{{ link.link }}</Badge>
          <button
            class="delete-btn"
            @click="removeLink(link)"
          >
            x
          </button>
        </div>
      </div>

      <form
        class="confirm-options"
        id="add-close-form"
        method="dialog"
      >
        <button
          :disabled="!links.length || !linkHeader"
          @click="addEntry"
        >
          Add
        </button>
        <button
          class="secondary"
          @click="clearInputs"
        >
          Cancel
        </button>
      </form>
    </article>
  </dialog>
</template>

<style scoped lang="scss">
.dialog-btn {
  border-radius: 50%;
  aspect-ratio: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.dialog-heading {
  font-weight: bold;
}

.badge-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;

  .badge-wrapper {
    width: fit-content;
    position: relative;

    .delete-btn {
      all: unset;
      color: red;
      position: absolute;
      top: 0;
      right: 0.5rem;
      cursor: pointer;
      opacity: 0.7;
      transition: opacity var(--pico-transition);
      z-index: 2;

      &:hover {
        opacity: 1;
      }
    }
  }
}

.confirm-options {
  display: flex;
  gap: 1rem;
  margin-block-start: 1rem;

  button {
    margin-block-end: 0;
    flex: 1;
  }
}
</style>
