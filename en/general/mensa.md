<script setup lang="ts">
import CardList from '../../src/components/CardList.vue';
import { mensa } from '../../src/data/en/general/mensa';
</script>

# Canteen

Menus of the canteen in the Lipsius building.

<CardList :sites="mensa" />
