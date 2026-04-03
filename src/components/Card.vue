<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import type { Card } from '@/types/card';
import PicoStyle from './PicoStyle.vue';
import Star from './Star.vue';
import TrashIcon from './TrashIcon.vue';
import dragIndicatorBlack from '@/assets/drag-indicator-black.svg';
import dragIndicatorWhite from '@/assets/drag-indicator-white.svg';
import { useData } from 'vitepress';
import { useI18n } from '@/composables/useI18n';

const { i18n } = useI18n();

const props = defineProps<Card>();

const headingId = props.header.toLowerCase().replaceAll(' ', '-');

const headingLevel = ref<string>('');

const { isDark } = useData();

const dragIconMapping = {
  light: dragIndicatorBlack,
  dark: dragIndicatorWhite,
};

const activeDragIcon = computed(() => {
  if (isDark.value) return dragIconMapping.dark;
  return dragIconMapping.light;
});

onMounted(() => {
  const h2 = document.querySelector('h2');
  headingLevel.value = h2 ? 'h3' : 'h2';
});

const isCustomLink = computed(() => props.id.startsWith('custom-'));

const responsibility = computed(() => `${i18n.value.responsible}: ${props.responsible}`);
</script>

<template>
  <PicoStyle>
    <article class="project-card">
      <header class="project-header-wrapper">
        <div class="project-header">
          <div class="header-left">
            <component
              :id="headingId"
              :is="headingLevel"
              class="heading"
            >
              {{ header }}
            </component>
            <div class="icons-left">
              <Star :id />
              <Badge
                v-if="responsible"
                :alt="responsibility"
                :data-tooltip="responsibility"
                class="responsibility-badge"
                type="info"
                >👤</Badge
              >
            </div>
          </div>
          <p>
            <slot></slot>
          </p>
        </div>
        <div class="controls-right">
          <TrashIcon
            v-if="isCustomLink"
            :link-id="id"
          />
          <img
            :alt="i18n.dragHandleAlt"
            :src="activeDragIcon"
            class="handle"
          />
        </div>
      </header>
      <div class="project-desc-wrapper">
        <p class="project-desc">
          {{ body }}
        </p>
      </div>
    </article>
  </PicoStyle>
</template>

<style scoped lang="scss">
.project-card {
  margin-block-end: 2rem;

  .project-desc {
    white-space: pre-line;
  }

  .project-header-wrapper {
    display: flex;
    gap: 0.5rem;
    justify-content: space-between;

    .controls-right {
      display: flex;
    }

    .handle {
      cursor: grab;
      opacity: 0.8;
      min-width: 1rem;

      &:active {
        cursor: grabbing;
      }
    }

    .project-header {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0 1rem;
      flex-grow: 1;

      .header-left {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 0.5rem;

        .icons-left {
          display: flex;
          gap: 0.5rem;

          .responsibility-badge {
            border: none;
          }
        }
      }

      .heading {
        font-weight: 600;
        font-size: 1.25rem;
        padding: 0;
        border: none;
      }

      * {
        margin: 0;
      }
    }
  }
}
</style>
