<script setup lang="ts">
import type { Card } from '@/types/card';
import PicoStyle from './PicoStyle.vue';
import { ref, onMounted, computed } from 'vue';
import Star from './Star.vue';
import dragIndicatorBlack from '@/assets/drag-indicator-black.svg';
import dragIndicatorWhite from '@/assets/drag-indicator-white.svg';
import { useData } from 'vitepress';
import TrashIcon from './TrashIcon.vue';

const props = defineProps<Card & { reverseHeaderOnMobile?: boolean }>();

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
</script>

<template>
  <PicoStyle>
    <article class="project-card">
      <header class="project-header-wrapper">
        <div
          :class="{ 'reverse-wrap': reverseHeaderOnMobile }"
          class="project-header"
        >
          <div class="header-left">
            <!-- this <component> needs to be wrapped in <ClientOnly>, otherwise the build step fails -->
            <ClientOnly>
              <component
                :id="headingId"
                :is="headingLevel"
                class="heading"
              >
                {{ header }}
              </component>
              <Star :id />
            </ClientOnly>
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
          <ClientOnly>
            <img
              :src="activeDragIcon"
              alt="Drag card"
              class="handle"
            />
          </ClientOnly>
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

      &.reverse-wrap {
        flex-wrap: wrap-reverse;
      }

      .header-left {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 0.5rem;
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
