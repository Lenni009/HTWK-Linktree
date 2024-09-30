<script setup lang="ts">
import CardList from '../src/components/CardList.vue';
import { mensa } from '../src/data/de/general/mensa';
</script>

# Mensa

Speisepläne der Mensa im Lipsiusbau.

<CardList :sites="mensa" />
