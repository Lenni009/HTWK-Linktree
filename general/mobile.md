<script setup lang="ts">
import Website from '../src/components/Website.vue';
import { mobileApps } from '../src/data/de/general/mobile';
</script>

# Mobile Apps

Apps für Smartphone und Tablet.

<Website
  v-for="app in mobileApps"
  :body="app.body"
  :header="app.header"
  :links="app.links"
/>
