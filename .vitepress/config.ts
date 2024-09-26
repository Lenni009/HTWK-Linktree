import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "HTWK Quicklinks",
  description: "Oft gebrauchte HTWK Links",
  // base: '/htwk-quicklinks/',
  cleanUrls: true,
  lang: "de-DE",
  markdown: {
    image: {
      lazyLoading: true,
    },
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    docFooter: {
      prev: "Vorherige Seite",
      next: "Nächste Seite",
    },
    outline: {
      level: [2, 3], // NoSonar this says to include h2 and h3 headings in the TOC
      label: "Auf dieser Seite",
    },
    darkModeSwitchLabel: "Aussehen",
    lightModeSwitchTitle: "Zum hellen Modus wechseln",
    darkModeSwitchTitle: "Zum dunklen Modus wechseln",
    sidebarMenuLabel: "Menü",
    returnToTopLabel: "Zurück zum Anfang",

    search: {
      provider: "local",
    },
  },
});
