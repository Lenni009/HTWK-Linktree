import { computed } from 'vue';
import { i18n } from '@/variables/i18n';
import { useData } from 'vitepress';

export function useI18n() {
  const { lang } = useData();
  const activeI18nObj = computed(() => i18n[lang.value]);
  return { i18n: activeI18nObj };
}
