<script setup lang="ts">
import Website from '../src/components/Website.vue';
import { groups } from '../src/data/de/general/groups';
</script>

# Hochschulgruppen

Webseiten für Gruppen, die sich außerhalb der Studienzeiten treffen.

<Website
  v-for="group in groups"
  :body="group.body"
  :header="group.header"
  :links="group.links"
/>
