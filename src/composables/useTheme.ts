import { computed } from 'vue';
import { useData } from 'vitepress';

export function useTheme() {
  const { isDark } = useData();

  const theme = computed(() => (isDark.value ? 'dark' : 'light'));

  return { theme };
}
