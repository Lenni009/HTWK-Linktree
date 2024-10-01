import type { Website } from '@/types/card';
import { useData } from 'vitepress';
import { computed } from 'vue';

export function useAllItems() {
  const { lang } = useData();

  const deData = import.meta.glob('/src/data/de/**/*.ts', { eager: true, import: 'default' });
  const enData = import.meta.glob('/src/data/en/**/*.ts', { eager: true, import: 'default' });

  const mappedData: Record<string, unknown> = {
    de: deData,
    en: enData,
  };

  const validateDataFormat = (data: unknown): data is Website =>
    typeof data === 'object' && !!data && 'id' in data && 'header' in data && 'body' in data && 'links' in data;

  const usedDataSet = computed(() => mappedData[lang.value]);
  const websiteArray = computed(() => {
    if (typeof usedDataSet.value !== 'object' || !usedDataSet.value) return [];
    const flattenedWebsites = Object.values(usedDataSet.value).flat();
    if (!Array.isArray(flattenedWebsites)) return [];
    const websiteObjects = flattenedWebsites.filter(validateDataFormat);
    const sortedWebsiteObjects = websiteObjects.toSorted((a, b) => (a.header < b.header ? -1 : 1));
    return sortedWebsiteObjects;
  });

  return { allLinks: websiteArray };
}
