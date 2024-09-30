<script setup lang="ts">
import Website from '../../src/components/Website.vue';
import { mobileApps } from '../../src/data/en/general/mobile';
</script>

# Mobile Apps

Apps for smartphone and tablet.

<Website
  v-for="app in mobileApps"
  :body="app.body"
  :header="app.header"
  :links="app.links"
/>
