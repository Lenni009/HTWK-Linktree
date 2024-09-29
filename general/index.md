<script setup lang="ts">
import Website from '../src/components/Website.vue';
import { websites } from '../src/data/de/general/websites';
</script>

# Webseiten

Webseiten, die für alle Studierenden der HTWK Leipzig relevant sind.

Sofern nicht anders angegeben erfolgt der Login mit dem HTWK Kürzel und dem HTWK Passwort.

<Website
  v-for="website in websites"
  :body="website.body"
  :header="website.header"
  :links="website.links"
/>
