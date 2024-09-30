<script setup lang="ts">
import CardList from '../../src/components/CardList.vue';
import { locations } from '../../src/data/en/general/location';
</script>

# Location Plan

What is where?

<CardList :sites="locations" />
