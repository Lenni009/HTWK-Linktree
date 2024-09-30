<script setup lang="ts">
import CardList from '../src/components/CardList.vue';
import { websites } from '../src/data/de/general/websites';
</script>

# Webseiten

Webseiten, die für alle Studierenden der HTWK Leipzig relevant sind.

Der Login erfolgt mit dem HTWK Kürzel und dem HTWK Passwort.

<CardList :sites="websites" />
