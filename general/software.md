<script setup lang="ts">
import CardList from '../src/components/CardList.vue';
import { software } from '../src/data/de/general/software';
</script>

# Software

Studierende können bestimmte Software kostenlos bekommen.

<CardList :sites="software" />
