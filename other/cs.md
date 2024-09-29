<script setup lang="ts">
import Website from '../src/components/Website.vue';
import { cs } from '../src/data/de/studies/cs';
</script>

# Informatik

Der Inhalt dieser Seite gilt auch für andere Informatikstudiengänge, z. B. Medieninformatik.

<Website
  v-for="website in cs"
  :body="website.body"
  :header="website.header"
  :links="website.links"
/>
