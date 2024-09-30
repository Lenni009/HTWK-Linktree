<script setup lang="ts">
import CardList from '../src/components/CardList.vue';
import { locations } from '../src/data/de/general/location';
</script>

# Lageplan

Wo ist was?

<CardList :sites="locations" />
